// Checks that keep Signal Path's promises from silently breaking.
// Plain Node, no packages: run with `node scripts/check.mjs`.
import { readFileSync, readdirSync, existsSync, statSync, mkdtempSync, rmSync } from "node:fs";
import { createContext, runInContext } from "node:vm";
import { tmpdir } from "node:os";
import { execFileSync } from "node:child_process";
import { join } from "node:path";
import { checkSimulator } from "./label-in-name.mjs";

let failed = 0;
const check = (name, ok, detail = "") => {
  if (!ok) failed++;
  console.log(`${ok ? "pass" : "FAIL"}  ${name}${ok ? "" : detail ? "  (" + detail + ")" : ""}`);
};

// WCAG 2.1 contrast ratio between two #rrggbb colours.
const lin = (c) => (c /= 255) <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
const lum = (h) => {
  const n = parseInt(h.slice(1), 16);
  return 0.2126 * lin(n >> 16) + 0.7152 * lin((n >> 8) & 255) + 0.0722 * lin(n & 255);
};
const ratio = (a, b) => {
  const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p);
  return (x + 0.05) / (y + 0.05);
};

// 1. The tokens parse, and the border colour stays readable.
let tokens;
try {
  tokens = JSON.parse(readFileSync("tokens.json", "utf8"));
  check("tokens.json is valid JSON", true);
} catch (e) {
  check("tokens.json is valid JSON", false, e.message);
}
if (tokens) {
  const byName = Object.fromEntries(tokens.color.tokens.map((t) => [t.name, t.value]));
  for (const theme of ["studio", "daylight", "high-contrast"]) {
    for (const ground of ["console", "rack"]) {
      const r = ratio(byName.edge[theme], byName[ground][theme]);
      // Studio and Daylight clear 4.5:1; High contrast must be at least that too.
      check(`edge on ${ground} in ${theme} is at least 4.5:1`, r >= 4.5, r.toFixed(2) + ":1");
    }
    // Desk LED fills: on-led text at 4.5:1 (7:1 in High contrast), and the fill at 3:1 against both grounds.
    for (const led of ["led-green", "led-yellow", "led-blue", "led-magenta", "led-violet"]) {
      const need = theme === "high-contrast" ? 7 : 4.5, tr = ratio(byName["on-led"][theme], byName[led][theme]);
      check(`on-led on ${led} in ${theme} is at least ${need}:1`, tr >= need, tr.toFixed(2) + ":1");
      for (const ground of ["console", "rack"]) {
        const r = ratio(byName[led][theme], byName[ground][theme]);
        check(`${led} against ${ground} in ${theme} is at least 3:1`, r >= 3, r.toFixed(2) + ":1");
      }
    }
    // Hardware panel tokens: legends and lit LEDs readable on the navy panel, every knob skirt and the focus ring at 3:1.
    if (byName.panel) {
      const need = theme === "high-contrast" ? 7 : 4.5;
      for (const [fg, bg, min] of [["on-panel", "panel", need], ["panel-muted", "panel", 4.5], ["on-display", "panel-display", 4.5], ["cap-skirt", "panel", 3], ["panel-focus", "panel", 3],
        ["panel-led-green", "panel", 3], ["panel-led-yellow", "panel", 3], ["panel-led-red", "panel", 3], ["panel-led-blue", "panel", 3]]) {
        const r = ratio(byName[fg][theme], byName[bg][theme]);
        check(`${fg} on ${bg} in ${theme} is at least ${min}:1`, r >= min, r.toFixed(2) + ":1");
      }
    }
    for (const t of ["ink", "muted"]) {
      for (const ground of ["console", "rack"]) {
        const r = ratio(byName[t][theme], byName[ground][theme]);
        check(`${t} on ${ground} in ${theme} is at least 4.5:1`, r >= 4.5, r.toFixed(2) + ":1");
      }
    }
  }
}

// 2. The component bundle parses, and every component has a preview.
try {
  execFileSync(process.execPath, ["--check", "components/bundle.js"], { stdio: "pipe" });
  check("components/bundle.js has no syntax errors", true);
} catch (e) {
  check("components/bundle.js has no syntax errors", false, String(e.stderr || e.message).split("\n")[0]);
}
const comps = readdirSync("components").filter((d) => statSync(join("components", d)).isDirectory());
for (const c of comps) check(`${c} has a preview`, existsSync(join("components", c, "preview.html")));

// 2b. Every Library entry is complete and says where its figures come from.
//     Folders that start with "_" (the template) are checked but not published.
const libDirs = readdirSync("library").filter((d) => statSync(join("library", d)).isDirectory());
const published = libDirs.filter((d) => !d.startsWith("_"));
check("the Library has its template", libDirs.includes("_template"));
const ISO = /^\d{4}-\d{2}-\d{2}$/;
for (const d of libDirs) {
  const dir = join("library", d);
  const missing = ["entry.json", "preview.html", "README.md"].filter((f) => !existsSync(join(dir, f)));
  if (missing.length) { check(`library/${d} has entry.json, preview.html and README.md`, false, "missing " + missing.join(", ")); continue; }
  let e;
  try { e = JSON.parse(readFileSync(join(dir, "entry.json"), "utf8")); } catch (err) { check(`library/${d}/entry.json is valid JSON`, false, err.message); continue; }
  const probs = [];
  for (const k of ["title", "summary", "kind", "source"]) if (typeof e[k] !== "string" || !e[k].trim()) probs.push(`no ${k}`);
  if (!Array.isArray(e.tags) || !e.tags.length || !e.tags.every((t) => typeof t === "string" && t.trim())) probs.push("tags must be a non-empty list");
  if (!["draft", "reviewed", "retired"].includes(e.status)) probs.push("status must be draft, reviewed or retired");
  if (d.startsWith("_")) {
    if (e.basedOn !== null) probs.push("the template's basedOn should be null");
  } else {
    for (const k of ["verified", "added"]) if (!ISO.test(e[k] || "") || isNaN(Date.parse(e[k]))) probs.push(`${k} must be a YYYY-MM-DD date`);
    if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(d)) probs.push("folder name must be lowercase with hyphens");
    if (e.basedOn !== null) {
      if (!e.basedOn || !e.basedOn.product || !e.basedOn.maker) probs.push("basedOn needs product and maker, or null");
      else if (!readFileSync(join(dir, "preview.html"), "utf8").includes(`Not made or endorsed by ${e.basedOn.maker}`)) probs.push(`the page must say "Not made or endorsed by ${e.basedOn.maker}"`);
    }
  }
  check(`library/${d} entry is complete${e.basedOn ? " and says it is unofficial" : ""}`, probs.length === 0, probs.join("; "));
}

// 2c. Nothing that redraws with the meters is a live region: a screen reader would announce it many times a second.
{
  const noisy = [];
  let metered = 0;
  for (const d of libDirs) {
    const src = readFileSync(join("library", d, "preview.html"), "utf8");
    // Top-level functions start at the left margin, so each part is one component.
    for (const part of src.split(/^(?=function )/m)) {
      const name = /^function (\w+)/.exec(part)?.[1];
      if (!name || name === "useMeters" || !/\buseMeters\(\)/.test(part)) continue;
      metered++;
      if (/role:\s*["'](status|alert|log)["']|["']aria-live["']:\s*["'](polite|assertive)["']/.test(part)) noisy.push(`library/${d}: ${name}`);
    }
  }
  check("no component that follows the meters is a live region", metered > 0 && noisy.length === 0, noisy.join(", ") || "no metered components found");
}

// 2d. The Qu-5 simulator: every control's accessible name contains the text printed on it (WCAG 2.5.3),
//     and dimmed small text stays readable on the fills it sits on.
try {
  const q = checkSimulator("library/qu-5/preview.html");
  check("the Qu-5 label check opened every screen and pressed its controls", q.views > 200 && q.controls > 1500 && q.pressed > 500, `${q.views} views, ${q.controls} controls, ${q.pressed} pressed`);
  check("every Qu-5 control's name contains its visible text", q.wrong.length === 0, `${q.wrong.length} wrong: ${q.wrong.slice(0, 3).join("; ")}`);
  check("every Qu-5 lesson's \"Show me\" finds its control", q.lost.length === 0, q.lost.slice(0, 3).join("; "));
} catch (e) {
  check("the Qu-5 label check runs", false, e.message);
}
if (tokens) {
  const css = readFileSync("library/qu-5/preview.html", "utf8");
  const val = Object.fromEntries(tokens.color.tokens.map((t) => [t.name, t.value]));
  const opacity = (sel) => { const at = css.indexOf("\n" + sel + " {"), m = at < 0 ? null : css.slice(at, css.indexOf("}", at)).match(/opacity: ([\d.]+)/); return m ? +m[1] : null; };
  const hex = (h, i) => parseInt(h.slice(1 + 2 * i, 3 + 2 * i), 16);
  const mix = (fg, bg, a) => "#" + [0, 1, 2].map((i) => Math.round(hex(fg, i) * a + hex(bg, i) * (1 - a)).toString(16).padStart(2, "0")).join("");
  const sub = opacity(".qk .sub");
  for (const theme of ["studio", "daylight", "high-contrast"]) {
    for (const [what, fg, bg, a] of [
      ["small text on an armed key", "on-signal", "signal", opacity(".qk.is-arm .sub") ?? sub],
      ["small text on a pressed key", "on-signal", "cue", sub],
      ["the text of an empty strip", "muted", "rack", opacity(".qs-strip.is-empty")],
    ]) {
      const r = ratio(mix(val[fg][theme], val[bg][theme], a ?? 1), val[bg][theme]);
      check(`Qu-5: ${what} in ${theme} is at least 4.5:1`, r >= 4.5, r.toFixed(2) + ":1");
    }
  }
}

// 2e. The WZ4's sound keeps its promises: silent until Play, a quiet start, a hard ceiling, matching that only
//     turns things down, a curve that follows the desk's EQ, and nothing sent anywhere.
try {
  const src = readFileSync("library/wz4-16-2/preview.html", "utf8");
  const from = src.indexOf("/* sound maths: start"), to = src.indexOf("/* sound maths: end */");
  if (from < 0 || to < from) throw new Error("the sound maths part is missing");
  const m = createContext({});
  runInContext(src.slice(from, to), m);
  const flat = { hpf: false, hf: 0, hmF: 2500, hm: 0, lmF: 250, lm: 0, lf: 0 }, near = (x, y, tol = 0.1) => Math.abs(x - y) <= tol;
  const curve = m.ceilingCurve(), ceiling = 10 ** (-1 / 20);
  check("WZ4: nothing it plays goes over −1 dBFS", curve.every((v) => Math.abs(v) <= ceiling + 1e-6) && /vol\.connect\(ceil\); ceil\.connect\(an\); an\.connect\(ctx\.destination\)/.test(src) && src.match(/\.destination\b/g).length === 1);
  check("WZ4: sound starts at −30 dB and can't be set over −6 dB", m.VOL.start === -30 && m.VOL.max === -6);
  const g = m.matchGains({ mine: 6, start: -2, flat: 0 });
  check("WZ4: loudness matching only turns down", g.mine === -8 && g.start === 0 && g.flat === -2);
  check("WZ4: the curve follows the panel's EQ", near(m.eqDb({ ...flat, hpf: true }, 80), -3.01) && near(m.eqDb({ ...flat, hpf: true }, 20), -24.1, 0.2)
    && near(m.eqDb({ ...flat, lm: 9 }, 250), 9) && near(m.eqDb({ ...flat, hm: -6 }, 2500), -6) && near(m.eqDb({ ...flat, lf: 10 }, 80), 5) && near(m.eqDb({ ...flat, hf: 10 }, 12000), 5));
  const strip = { ...flat, hpf: true, hf: 5, hm: 5, lm: 5, lf: 5, eq: false };
  check("WZ4: EQ IN takes out the four bands and leaves the HPF", near(m.eqDb(m.heard(strip), 1000), 0) && near(m.eqDb(m.heard(strip), 80), -3.01));
  const makers = src.match(/\baudio\(\)/g).length, engine = src.match(/new AC\(/g).length;
  check("WZ4: the audio engine is only made by Play or by choosing a recording", makers === 3 && engine === 2 && /function playSound\(\) \{[^]*?if \(!audio\(\)\)/.test(src) && /function chooseFile\(file\) \{[^]*?if \(!audio\(\)\)/.test(src), `${makers} uses`);
  check("WZ4: a recording never leaves the page", !/\bfetch\(|XMLHttpRequest|WebSocket|sendBeacon|localStorage|sessionStorage|indexedDB|getUserMedia/.test(src));
} catch (e) {
  check("the WZ4 sound check runs", false, e.message);
}

// 2f. A link from the Live Sound EQ SOP can only set one strip's EQ, and one bad value refuses all of it. Both desks
//     know the same channels, so a button that works on one works on the other.
try {
  const src = readFileSync("library/wz4-16-2/preview.html", "utf8");
  const from = src.indexOf("/* sop link: start"), to = src.indexOf("/* sop link: end */");
  if (from < 0 || to < from) throw new Error("the SOP link part is missing");
  const m = createContext({});
  runInContext(src.slice(from, to), m);
  const good = "#sop=kick&st=attested&hpf=out&lf=3&lmf=350&lm=-4&hmf=3500&hm=3&hf=0", x = m.sopParse(good);
  check("WZ4: an SOP link loads the channel it names", x.ch.name === "Kick" && x.ch.i === 0 && x.v.hpf === false && x.v.lm === -4 && x.v.lmF === 350);
  const bad = [["sop=kick", "sop=nope"], ["sop=kick", "sop=__proto__"], ["sop=kick", "sop=constructor"], ["st=attested", "st=toString"], ["hpf=out", "hpf=1"], ["lf=3", "lf=16"], ["lm=-4", "lm=-15.5"], ["lmf=350", "lmf=20"],
    ["hmf=3500", "hmf=99999"], ["hm=3", "hm=NaN"], ["hf=0", "hf=1e1"], ["hf=0", "hf="], ["&hf=0", ""], ["hf=0", "hf=<b>"], ["hf=0", "hf=0&x=" + "a".repeat(200)]].filter(([a, b]) => !m.sopParse(good.replace(a, b)).bad);
  check("WZ4: one bad value refuses the whole SOP link", bad.length === 0 && m.sopParse("#wz-master") === null, bad.map((b) => b[1]).join(", "));
  const ids = (t) => [...t.slice(t.indexOf("var SOPCH"), t.indexOf("var SOPST")).matchAll(/\['([a-z0-9-]+)', '([^']+)'\]/g)].map((r) => r[1] + "=" + r[2]).sort();
  const a = ids(src), b = ids(readFileSync("library/qu-5/preview.html", "utf8"));
  check("both desks know the same SOP channels, each once", a.length > 40 && a.join() === b.join() && new Set(a).size === a.length, `${a.length} and ${b.length}`);
} catch (e) {
  check("the SOP link check runs", false, e.message);
}

// 2g. On a phone, a swipe that starts on a WZ4 knob or fader scrolls; it takes a hold or the adjust bar to change it.
{
  const src = readFileSync("library/wz4-16-2/preview.html", "utf8");
  check("WZ4: no control blocks a swipe from scrolling", !/touch-action:\s*none/.test(src));
  check("WZ4: knobs, faders and the FX wheel wait for a hold on touch", (src.match(/e\.pointerType !== 'mouse'\) return touch\.down\(e\)/g) || []).length === 3);
  check("WZ4: a tap offers − and + buttons", /className: 'wz-adj'/.test(src) && /turn down/.test(src) && /turn up/.test(src));
}

// 2h. The same for the shared knob and fader, and for everything on the Qu-5 that acts on a press.
{
  const css = readFileSync("components/bundle.css", "utf8"), js = readFileSync("components/bundle.js", "utf8"), qu = readFileSync("library/qu-5/preview.html", "utf8");
  const inOrder = (line, names) => { const l = (qu.match(line) || [""])[0]; let at = -1; return names.every((n) => { const i = l.indexOf(`'${n}'`, at + 1); const ok = i > at; at = i; return ok; }); };
  check("Qu-5: METERS, SETUP and UTILITY keep the desk's tabs in the desk's order", inOrder(/var MTABS = .*/, ["Overview", "Inputs", "FX", "Mixes", "USB/SD", "Layers", "Channel Meters"]) &&
    inOrder(/var SETG = [^;]*;/, ["Audio", "Surface", "Config", "Network", "Users", "Strip Assign"]) && inOrder(/var UTABS = .*/, ["General", "Data", "USB Utility", "Qu Drive", "AMM", "Gain Assist"]));
  check("Qu-5: what you can drag also works by touch or key (Strip Assign, the meter window)", /onClick: function \(\) \{ if \(pick\) return drop\(i, pick\);/.test(qu) && /ArrowRight: first \+ 1/.test(qu));
  check("Qu-5: a new patch waits for Apply, and ME has 40 outputs", /className: 'go', disabled: o\.v === o\.was, onClick: function \(\) \{ M\.ioPop = null; if \(c\) patchIn/.test(qu) && /me: range\(1, 40\)\.map\(none\)/.test(qu));
  const flows = readdirSync(".github/workflows").map((f) => readFileSync(join(".github/workflows", f), "utf8")).join("\n");
  check("every workflow action is pinned to an exact commit, and checkouts keep no token", (flows.match(/uses:.*/g) || []).every((u) => /@[0-9a-f]{40} # v/.test(u)) && (flows.match(/uses: actions\/checkout@/g) || []).length === (flows.match(/persist-credentials: false/g) || []).length);
  check("no knob, fader or graph blocks a swipe from scrolling", ![css, ...published.map((d) => readFileSync(join("library", d, "preview.html"), "utf8"))].some((t) => /touch-action:\s*none/.test(t)));
  check("the shared knob and fader wait for a hold on touch", (js.match(/if \(isTouch\(e\)\) return touch\.down\(e\)/g) || []).length === 2);
  check("Qu-5: its rotary and EQ points wait for a hold on touch", (qu.match(/if \(S\.isTouch\(e\)\) return touch\.down\(e/g) || []).length === 2);
  check("Qu-5: press-and-hold keys also answer a plain click, as screen readers send", /onClick: function \(\) \{ if \(byPointer\.current\)/.test(qu));
  check("Qu-5: every press-and-hold key ignores a swipe", (qu.match(/usePress\(start, end\)/g) || []).length === 3 && (qu.match(/usePress\(function/g) || []).length === 2 && (qu.match(/onPointerDown:/g) || []).length === 6 && qu.includes("onPointerDown: from('onPointerDown'") && /\.v3-stage \{[^}]*touch-action: pan-y/.test(qu) && /\.nav \{[^}]*touch-action: pan-y/.test(qu));
}

// 2i. The Qu-5's band is synthesised in the page: no recordings, and levels fixed by a table the gain lesson relies on.
{
  const qu = readFileSync("library/qu-5/preview.html", "utf8");
  check("Qu-5: the band uses no recordings", !/decodeAudioData|<audio|new Audio\b|data:audio/i.test(qu));
  check("Qu-5: the kick keeps the peak the gain lesson is set for", /var PEAK = \{ ip1: 0\.88,/.test(qu));
  check("Qu-5: the page says when the band is still being prepared", qu.includes("Getting the band ready"));
  check("Qu-5: a channel that has never peaked shows no peak light", /return t > 0 && performance\.now\(\) - t < 1500/.test(qu));
  check("Qu-5: the EQ bands keep the desk's colours (LF magenta, LM cyan, HM blue, HF red)", qu.includes("var BANDCOL = ['magenta', 'cyan', 'blue', 'red'];"));
  check("Qu-5: every light meter has the 12 marks printed on the desk", qu.includes("var MARKS = [15, 12, 6, 3, 0, -3, -6, -9, -12, -16, -20, -40];") && !/h\(S\.Meter, \{ level: (meterDb|clamp\(lv)/.test(qu));
  check("Qu-5: levels use the desk's scale (0 dB = -18 dBFS), and no reading goes above the digital ceiling",
    qu.includes("var REF = 18;") && qu.includes("sgn(Math.min(v, 0) + REF, d)"));
  check("Qu-5: thresholds cover the datasheet's ranges and stop at the digital ceiling",
    (qu.match(/'comp\.thr', (?:'Threshold', )?-64, 0, 1, thrTxt/g) || []).length === 2 && (qu.match(/'gate\.thr', (?:'Threshold', )?-90, 0, 1, thrTxt/g) || []).length === 2);
  check("Qu-5: the datasheet's limits hold (FBA cut and width, side chain filters, AMM, PAFL delay, talkback HPF)",
    qu.includes("var FBACUT = 18, FBAW = [0.002254, 0.2402], FBAAUTO = 0.08009;") && qu.includes("var KEYR = { hpf: [20, 5000], bpf: [120, 10000], lpf: [120, 20000] };") &&
    /n\.ahp\.frequency\.value = 250;.*n\.alp\.frequency\.value = 5000;/.test(qu) && qu.includes("'PAFL delay', 0, 682,") && qu.includes("'Talkback HPF Freq', 20, 20000,") && qu.includes("'Priority ' + C(id).name, -15, 15,"));
  check("Qu-5: Go asks for a second press while Confirm Scene Operations is on", /confirmOp\('go' \+ idx/.test(qu));
  check("Qu-5: the loudest RTA band is outlined and named, not only colored", qu.includes("Loudest band") && /\.gqh \.rp \{/.test(qu));
  check("Qu-5: all 16 strips fit from a 1280 px screen up", qu.includes("@container strips (min-width: 990px) and (max-width: 1371px)"));
  check("Qu-5: 0 on the meters is -18 dBFS, and Auto Set aims for it", /\bREF = 18\b/.test(qu) && qu.includes("var target = -REF,"));
  // The touchscreen: one frame for every screen, and an FX screen laid out like the desk's.
  check("Qu-5: Ducker mode is in the Compressor Library with its five settings, and the README says where they come from", qu.includes("['Ducker Mode', Object.assign(compDefault(), { on: true, model: 'duck'") && qu.includes("'comp.depth', 'Depth', 0, 60, 1") && qu.includes("'comp.hold', 'Hold', 10, 5000") && qu.includes("'comp.thr', 'Threshold', -90, 0, 1, thrTxt") && readFileSync("library/qu-5/README.md", "utf8").includes("published description for its SQ mixers"));
  check("Qu-5: on a phone, boxes have 16px text so the page doesn't zoom, and a bar jumps between the screen and the faders", /@media \(max-width: 950px\), \(pointer: coarse\) \{ \.qs\.qs\.qs :is\(select, textarea, input[^}]*font-size: 16px/.test(qu) && qu.includes("'aria-label': 'Jump to a part of the desk'") && qu.includes("html.sp-adjusting .qs-jump"));
  check("Qu-5: sound paused by the device is announced and brought back, and missed notes are skipped", qu.includes("addEventListener('statechange', stateSeen)") && qu.includes("Your device paused the sound. Tap anywhere to bring it back.") && qu.includes("if (late > SPB)"));
  check("Qu-5: every screen's tab bar has arrow-key movement, and all but the picture tabs come from one component", (qu.match(/h\(Tabs, \{/g) || []).length === 5 && qu.includes("role: 'tablist', 'aria-label': p.label, onKeyDown: tabKeys") && (qu.match(/role: 'tablist'/g) || []).length === (qu.match(/onKeyDown: tabKeys/g) || []).length);
  check("Qu-5: the FX screen has six units, a Front/Back key, Global Tap, and a send, PEQ and return bar", ["fxCable(i)", "'aria-label': 'FX units', onKeyDown: tabKeys", "'Global Tap '", "side(snd, ", "h(MiniEq, { c: ret })", "side(ret, "].every((t) => qu.includes(t)));
  check("Qu-5: every FX type has its own nameplate and color", (() => { const types = qu.match(/var FXORDER = \[([^\]]+)\]/)[1].match(/\w+/g); return types.length === 15 && types.every((t) => new RegExp(`\\b${t}: \\['`).test(qu.slice(qu.indexOf("var FXPLATE"))) && new RegExp(`\\.fx-${t}\\b`).test(qu)); })());
  check("Qu-5: a pop-up closes with Escape, and the page under it can't be reached", qu.includes("role: 'dialog'") && qu.includes("if (e.key === 'Escape') { e.stopPropagation(); p.onClose(); }") && qu.includes("inert: p.pop ? '' : undefined"));
  check("Qu-5: a key that grays out when used hands the keyboard focus to its pop-up or panel", (qu.match(/keep = useKeepFocus\(ref\)/g) || []).length === 3 && (qu.match(/onFocus: keep/g) || []).length === 3);
  // PROCESSING and ROUTING: the desk's pages, with a live picture on every tab.
  check("Qu-5: the processing tabs show each block's picture, its level after that block, and an In/Out light with words", ["h(DynThumb, { c: c, block: 'gate' })", "h(EqThumb, { c: c })", "h(GeqThumb, { c: c })", "h(StageVu, { key: 'm', id: c.id, at: 'comp' })", "p.on ? 'in' : 'out'"].every((t) => qu.includes(t)));
  check("Qu-5: each point of a channel that has a small meter is measured in the sound engine", ["pre: 'anPre'", "tube: 'anTube'", "gate: 'anGate'", "geq: 'anGeq'", "eq: 'anEq'", "comp: 'anComp'"].every((t) => qu.includes(t)) && /n\.anGate = mkAn/.test(qu) && /n\.anGeq = mkAn/.test(qu));
  check("Qu-5: every point on a graph and every GEQ fader also works from the keyboard, and waits for a hold on touch", (qu.match(/= useGraphDrag\(/g) || []).length === 3 && ["' ring on the graph'", "' band point on the graph'", "' band', 'aria-valuemin': -12"].every((t) => qu.includes(t)));
  check("Qu-5: the Tube Stage has the desk's six modes", qu.includes("['Pentode', 'Triode', 'Warm Pentode', 'Dual Pentode', 'Pentode Triode', 'Hi Drive']"));
  check("Qu-5: an insert changes only on Apply, and Cancel drops it", /function InsertBody\(p\)[\s\S]{0,4000}arm: dirty, disabled: !dirty, onClick: apply/.test(qu));
  check("Qu-5: sends show Pre in green and Post in magenta, in words too", qu.includes("col: s.pre ? 'green' : 'magenta'") && qu.includes("s.pre ? 'Pre' : 'Post')"));
  // FX front panels: the desk's controls, its printed numbers at the pointer's own angle, and safe limits.
  const panel = (t) => { const from = qu.indexOf(`\n  ${t}: function (i, p, set) {`); return from < 0 ? "" : qu.slice(from, qu.indexOf("\n  }", from)); };
  for (const [t, name, want] of [
    ["smr", "SMR reverb", ["LF Cut", "HF Cut", "Predelay", "Delay Time", "HF Decay", "HF Slope", "Expert", "Decay Texture", "Body Diffusion", "Tail Diffusion", "Mod Depth", "Mod Speed", "'Classic', 'Classic'", "'EMT', 'EMT'"]],
    ["tap", "tap delay", ["Input Filters", "Local Tap", "Global Tap", "'BPM', 'BPM'", "Feedback Filter", "'Frequency'", "'Slope'", "Scatter", "'Feedback'", "'Width'", "[150, '150']", "[1600, '1k6']", "[7000, '7k']"]],
    ["gated", "gated reverb", ["decay filters", "lo cut", "hi cut", "predelay", "attack", "hold", "release", "diffusion", "classic nonlinear", "panner", "powerbox", "mono", "stereo", "wide", "[2100, '2K1']", "[170, '170']", "500 ms max limit"]],
    ["adt", "double tracker", ["Double Track", "Quad Track", "Delay Separation", "Thickness", "'wide'", "Autopan Speed", "Autopan Depth"]],
    ["chorus", "chorus", ["Stereo Field", "LFO Split", "'Wide'", "Multi Voice", "'Rate'", "'Depth'", "'Sine', 'Sine'", "'Peaks', 'Peaks'", "Auto Panner", "Pan Speed", "Pan Depth"]],
    ["symph", "symphonic chorus", ["'Frequency'", "'Depth'"]],
    ["flange", "flanger", ["'Manual', 'Sine', 'Peaks', 'Dips', 'Triangle'", "'Speed'", "Stereo Split", "'Depth'", "Stereo Spread", "Regenerate", "Emulation Type", "'Ambient', 'Vintage', 'Wild'"]],
    ["phaser", "phaser", ["Phasing Stages", "Resonant Stages", "Mix Resonance", "Sweep", "Rate Hz", "[0.3, '.3']", "[10, '10']", "'Split'", "LFO Select", "Offset", "range(-5, 5)"]],
    ["deq4", "dynamic EQ", ["Cascade", "'Thresh'", "'Filter'", "'Fast', 'Medium', 'Slow'", "'Comp'", "'Exp'", "'Thres'", "'Above'", "'Below'", "Master Trim", "Bypass"]],
    ["deess", "de-esser", ["Auto threshold", "Filter Type", "'Classic'", "'Shelf'", "'Band Pass'", "[3000, '3k'], [5000, '5k'], [6000, '6k'], [8000, '8k']", "'Reduction'", "'Response'", "FxGrRow"]],
    ["bbd", "BBD delay", ["Lo Cut", "Hi Cut", "Delay Width", "'Link'", "'Tap'", "'Local'", "'Global'", "'BPM'", "'ms'", "Feedback", "'Dist'", "Lo Damp", "Hi Damp", "'Level'", "'12 dB cut'"]],
    ["tape", "tape echo", ["FxNeedle", "Input Gain", "'noise'", "Mode Selector", "'Bass'", "'Treble'", "Repeat Rate", "Intensity", "Echo Volume"]],
    ["sub", "subharmonic synth", ["LF Input", "'Out'", "'Boost'", "Infra Bass", "Lost Fundamental", "Infra Level", "Sub Level", "40 Hz", "Upper Freq Cut", "[63, '63'], [170, '170']", "can damage speakers"]]])
    check(`Qu-5: the ${name} panel has the desk's controls`, want.every((w) => panel(t).includes(w)), want.filter((w) => !panel(t).includes(w)).join(", "));
  check("Qu-5: the multiband panels have the desk's controls", ["'Slope ' + v", "'Auto Punch', 'Slow Auto', 'Manual'", "' Knee'", "'Attack'", "'Release'", "' crossover'", "label: 'Gain'", "label: 'Thres'", "label: 'Ratio'", "'Link'", "'Rel'", "Master trim", "'Bypass'"].every((w) => qu.slice(qu.indexOf("function mbPanel"), qu.indexOf("var MB_TIMES")).includes(w)) && qu.includes("mb3: mbPanel, mb4: mbPanel"));
  check("Qu-5: every FX type has its own drawn panel, and no feedback path can grow", !qu.includes("var FXP = {") && ["p.res * 0.09)", "clamp(p.int, 0, 10) * 0.095", "p.regen / 100 * k[1]", "Wild: [1.8, 0.96, 20000]"].every((w) => qu.includes(w)));
  check("Qu-5: infra bass starts off when the sub synth is inserted", qu.includes("['Insert: add sub to bass', { lf: 7, infra: false"));
  check("Qu-5: numbers round an FX knob sit where its pointer reaches that value", qu.includes("function ang(z) { return -135 + 270 * paramAt(d, z); }") && qu.includes("var a = ang(m[0]), q = at(a, 28)") && qu.includes("d: line(ang(v), 6, 15)"));
  check("Qu-5: the gated reverb stops at 500 ms and the delay's feedback always fades", qu.includes("Math.max(lo, 500 - rest)") && qu.includes("setP(x.fb.gain, clamp(p.fb, 0, 10) * 0.095)"));
  // Part 2: the desk is laid out as in the user guide and photographs.
  const strip = qu.slice(qu.indexOf("function Strip(p)"), qu.indexOf("function AllMixStrip"));
  const at = (t) => strip.indexOf(t);
  check("Qu-5: a strip runs display, MUTE, SEL, PAFL, lights, fader, as on the desk",
    at("'qs-scrib' }, h('span', { className: 't' }, c.name)") > 0 && at("}, 'MUTE')") > at("c.name)") && at("}, 'SEL')") > at("}, 'MUTE')") && at("}, 'PAFL')") > at("}, 'SEL')") && at("h(ChanLight") > at("}, 'PAFL')") && at("h(S.Fader") > at("h(ChanLight"));
  check("Qu-5: the panel has a WIDTH, FREQ and GAIN knob for each of the four EQ bands", ["Width', nm, b + '.w'", "Freq', nm, b + '.f'", "Gain', nm, b + '.g'"].every((t) => qu.includes("rot('" + t)) && qu.includes("var BANDS = ['LF', 'LM', 'HM', 'HF']"));
  check("Qu-5: the strip light changes at the guide's default levels", qu.includes("[[12, 'Orange'], [3, 'Orange/Yellow'], [-20, 'Green'], [-40, 'Green/Blue'], [-50, 'Blue']]"));
  check("Qu-5: the hold keys can be held, and each also works with a quick press", ["'pre'", "'assign'", "'copy'", "'paste'", "'reset'"].every((k) => qu.includes("fn(" + k + ",")) && qu.includes("h(HoldKey, { k: k,") && qu.includes("k: 'all'") && qu.includes("k: 'view'") && qu.includes("if (quick && !x.was) return;"));
  check("Qu-5: an interrupted press only lets go, and never latches or confirms", ["finish(true)", "held < 400 && !lost ? !was.current", "held < 400 && !lost ? !was :", "!fired.current && !lost", "function (lost) { holdUp(p.k, lost); }"].every((x) => qu.includes(x)));
  check("Qu-5: the 3D view turns without dragging, stays still under reduced motion and uses no outside code", ["slide('yaw', 'Turn'", "slide('tilt', 'Tilt'", "label: 'Find a socket on the back'", "V3.ease && !still"].every((x) => qu.includes(x)) && /prefers-reduced-motion: reduce\) \{ \.v3-m\.ease \{ transition: none/.test(qu) && !/three(\.min)?\.js|webgl/i.test(qu));
  check("Qu-5: pressing a lit mix or FX key turns it off", qu.includes("id !== 'lr' && M.mix === id && !M.chAll"));
  check("Qu-5: flashing keys hold still for reduced motion and Steady lights", /prefers-reduced-motion: reduce\) \{ \.qs \.qk\.hw\.fl \.cap \{ animation: none/.test(qu) && qu.includes(".still .qk.hw.fl .cap { animation: none; }"));
  check("Qu-5: a lit panel key also fills its light, so colour is never the only sign", /\.qk\.hw:is\(\[aria-pressed="true"\], \.lit, \.is-hot\) \.cap i \{ background:/.test(qu));
  check("Qu-5: every level fader carries the desk's printed scale", (qu.match(/min: -60, max: 10/g) || []).length === (qu.match(/min: -60, max: 10, scale: TAPER/g) || []).length);
}

// 3. Licences travel with the code and the fonts.
for (const f of [
  "LICENSE", "LICENSES/PolyForm-Noncommercial-1.0.0.txt", "LICENSES/CC-BY-NC-4.0.txt",
  "fonts/OFL-archivo.txt", "fonts/OFL-ibm-plex-mono.txt",
  "THIRD-PARTY-NOTICES.md", "vendor/react/LICENSE-react.txt", "vendor/react/LICENSE-react-dom.txt",
]) check(`${f} is present`, existsSync(f));
const lic = readFileSync("LICENSE", "utf8");
check("LICENSE keeps the Required Notice line", lic.includes("Required Notice: Copyright (c) 2026 David Petry"));
check("LICENSE and the notices say whose the console names are, and that the mock-ups are unofficial",
  [lic, readFileSync("THIRD-PARTY-NOTICES.md", "utf8")].every((t) => /Allen & Heath,\s+Qu\s+and\s+MixWizard/.test(t) && /unofficial/.test(t)));
const readme = readFileSync("README.md", "utf8");
check("the README links every published Library entry, and has References and License sections",
  published.every((d) => readme.includes(`library/${d}.html`) && readme.includes(`library/${d}/README.md`)) && /^## References$/m.test(readme) && /^## License$/m.test(readme));

const skip = new Set([".git", "node_modules", "vendor", "_site"]);
const walk = (d) => readdirSync(d).flatMap((n) => {
  if (skip.has(n)) return [];
  const p = join(d, n);
  return statSync(p).isDirectory() ? walk(p) : [p];
});
// 4. The web page builds, follows the strict Content-Security-Policy, and the
//    pinned third-party files are exactly the reviewed ones (the build refuses
//    to run if they differ from vendor/react/SHA256SUMS).
const outDir = mkdtempSync(join(tmpdir(), "signal-path-site-"));
try {
  execFileSync(process.execPath, ["scripts/build-site.mjs", outDir], { stdio: "pipe" });
  check("the web page builds (and vendor files match SHA256SUMS)", true);
  const pages = walk(outDir).filter((p) => p.endsWith(".html"));
  check("the web page has an index and a page for every component", existsSync(join(outDir, "index.html")) && comps.every((c) => existsSync(join(outDir, "previews", c + ".html"))));
  check("the web page has a Library index and a page for every published entry, and none for the template",
    existsSync(join(outDir, "library", "index.html")) && published.every((d) => existsSync(join(outDir, "library", d + ".html"))) && !existsSync(join(outDir, "library", "_template.html")));
  const problems = [];
  for (const p of pages) {
    const h = readFileSync(p, "utf8");
    const rel = p.slice(outDir.length + 1);
    if (!/http-equiv="Content-Security-Policy"[^>]*script-src 'self'; style-src 'self'/.test(h)) problems.push(rel + ": missing the strict CSP");
    if (/<script(?![^>]*\bsrc=)[^>]*>/i.test(h)) problems.push(rel + ": inline script");
    if (/<style[\s>]/i.test(h)) problems.push(rel + ": <style> block");
    if (/\sstyle\s*=/i.test(h)) problems.push(rel + ": style attribute");
    if (/\son[a-z]+\s*=/i.test(h)) problems.push(rel + ": inline event handler");
    for (const m of h.matchAll(/(?:src|href)="((?!https?:|#|mailto:)[^"]+)"/g)) {
      if (!existsSync(join(p, "..", m[1].split("#")[0]))) problems.push(rel + ": broken link " + m[1]);
    }
  }
  check("every page has the strict CSP, no inline code or styles, and no broken local links", problems.length === 0, problems.slice(0, 3).join("; "));
} catch (e) {
  const lines = String(e.stderr || e.message).split("\n");
  check("the web page builds (and vendor files match SHA256SUMS)", false, lines.find((l) => /Error/.test(l)) || lines[0]);
} finally {
  rmSync(outDir, { recursive: true, force: true });
}

// 5. Nothing sensitive in the files that are published.
const text = walk(".").filter((p) => /\.(md|txt|json|css|js|ts|html|yml|mjs)$/.test(p) && !p.startsWith("LICENSES"));
const bad = [
  [/claude\.ai\/code\/session/i, "a session link"],
  [/[\w.+-]+@(gmail|outlook|yahoo|hotmail|icloud)\.[a-z]+/i, "a personal email address"],
  [/\/home\/user|\/tmp\/claude/i, "a local path"],
  [/(api[_-]?key|secret|password)\s*[:=]\s*["'][^"']{6,}/i, "a secret-like value"],
];
for (const [re, what] of bad) {
  const hits = text.filter((p) => re.test(readFileSync(p, "utf8")));
  check(`the files contain no ${what.replace(/^(a|an) /, "")}`, hits.length === 0, hits.join(", "));
}

console.log(failed ? `\n${failed} check(s) failed` : "\nAll checks passed");
process.exit(failed ? 1 : 0);
