// Checks WCAG 2.5.3 (Label in Name) on the Qu-5 simulator without a browser.
// Plain Node, no packages. It draws the page with a tiny stand-in for React,
// opens every screen, tab and sub-tab, presses every control there, and
// compares each control's aria-label with the text printed on it, the way
// axe-core's `label-content-name-mismatch` rule does. It also checks that
// every "Show me" lookup in the lessons still finds a control.
import { readFileSync } from "node:fs";
import vm from "node:vm";

// Case, punctuation, symbols and anything in brackets don't count; the printed words must appear together, in order.
const words = (s) => {
  let t = s.normalize("NFKD"), was;
  do { was = t; t = t.replace(/\([^()]*\)/g, ""); } while (t !== was);
  return t.toLowerCase().replace(/[^\p{L}\p{N}]+/gu, " ").trim();
};
export const labelInName = (text, name) => (" " + words(name) + " ").includes(" " + words(text) + " ") || !words(text);

function load(file) {
  const flat = (c) => (c.length > 1 ? c : c[0]);
  const React = {
    createElement: (type, props, ...c) => ({ type, props: { ...props, ...(c.length ? { children: flat(c) } : {}) } }),
    useState: (v) => [typeof v === "function" ? v() : v, () => {}],
    useRef: (v) => ({ current: v }), useEffect() {}, useLayoutEffect() {}, useMemo: (f) => f(), useCallback: (f) => f, useId: () => "id", Fragment: "fragment",
  };
  const stub = { getElementById: () => null, querySelector: () => null, querySelectorAll: () => [], addEventListener() {}, removeEventListener() {} };
  const box = { React, ReactDOM: { createRoot: () => ({ render() {} }) }, document: stub, performance, console, setTimeout: () => 0, clearTimeout() {}, setInterval: () => 0, clearInterval() {}, requestAnimationFrame: () => 0, cancelAnimationFrame() {}, addEventListener() {}, removeEventListener() {}, innerWidth: 1440 };
  box.window = box;
  vm.createContext(box);
  vm.runInContext(readFileSync("components/bundle.js", "utf8"), box);
  vm.runInContext(readFileSync(file, "utf8").match(/<script>([\s\S]*)<\/script>/)[1], box);
  return (js) => vm.runInContext(js, box);
}

// Walks the drawn tree and lists the controls. Text of neighbouring elements is joined with nothing between, as axe does.
function draw(node, found, inLessons = false) {
  if (node == null || typeof node === "boolean") return "";
  if (typeof node !== "object") return String(node);
  if (Array.isArray(node)) return node.map((n) => draw(n, found, inLessons)).join("");
  const { type, props: p } = node;
  if (typeof type === "function") return draw(type(p), found, inLessons);
  const text = draw(p.children, found, inLessons || p.id === "qs-lessons");
  if (type === "button" || p.role === "slider") found.push({ text: text.trim(), name: p["aria-label"], knob: p.className === "sp-knob", press: p.disabled ? null : p.onClick, tab: p.role === "tab", inLessons });
  // A knob's printed legend sits beside it, hidden from screen readers.
  if (/^qr( |$)/.test(p.className || "")) { const k = found.findLast((f) => f.knob), l = [].concat(p.children).find((c) => c && c.props.className === "qr-lab"); if (k && l) k.text = String(l.props.children); }
  return p["aria-hidden"] === "true" ? "" : text;
}

export function checkSimulator(file) {
  const run = load(file), wrong = new Map(), seen = new Set(), pressed = new Set();
  let views = 0;
  const q = JSON.stringify, ids = (v) => run(v + ".map(function (t) { return Array.isArray(t) ? t[0] : t; })");
  const list = [];
  const kinds = ["ip1", "st1", "fxr1", "fx1", "mx1", "mx7", "lr", "mtx1", "dca1"];
  const blocks = new Set(["TABS_IN", "TABS_MIX", "TABS_FXR", "TABS_FXS"].flatMap(ids));
  for (const id of kinds) {
    for (const t of blocks) list.push(`M.sel=${q(id)};M.screen='proc';M.procTab=${q(t)}`);
    for (const t of ["dout", "lr", "mix", "fx", "dcamg", "settings", "mtxs", "mtxsrc", "members"]) list.push(`M.sel=${q(id)};M.screen='route';M.routeTab=${q(t)}`);
  }
  for (const m of ["fba", "geq"]) for (const t of ["detect", "adjust"]) list.push(`M.sel='mx1';M.screen='proc';M.procTab='geq';C('mx1').geq.mode='${m}';M.fbaTab='${t}'`);
  list.push("M.sel='mx1';M.screen='proc';M.procTab='geq';M.fbaTab='adjust';C('mx1').geq.mode='fba';C('mx1').geq.fba.filters=[{f:1250,cut:6,w:0.1,mode:'fixed'},{f:315,cut:3,w:0.1,mode:'live'}]");
  for (const t of blocks) list.push(`M.sel='ip1';M.screen='proc';M.procTab=${q(t)};M.lib.open=true`);
  for (const t of ids("MTABS")) list.push(`M.screen='meters';M.meter.tab=${q(t)}`);
  for (const t of ids("FXORDER")) list.push(`M.screen='fx';M.fx[0].type=${q(t)};M.fx[0].p=clone(FXPRE[${q(t)}][0][1])`, `M.screen='fx';M.fxLib=true;M.fxLibType=${q(t)}`);
  for (const t of ["front", "back", "peq"]) list.push(`M.screen='fx';M.fxPanel='${t}'`);
  for (const t of ids("SCTABS")) for (const [f, s] of [["if", "in"], ["ga", "fx"], ["mm", "mix"], ["other", "mix"]]) list.push(`M.screen='scenes';M.scenes.tab=${q(t)};M.scenes.filtTab='${f}';M.scenes.safeTab='${s}'`);
  for (const t of run("SETG.reduce(function (a, g) { return a.concat(g[3].map(function (x) { return x[0]; })); }, [])")) list.push(`M.screen='setup';M.setupTab=${q(t)}`);
  for (const t of ["ip", "fx", "mix", "dca"]) list.push(`M.screen='setup';M.setupTab='strip';M.stripRail='${t}'`);
  list.push("M.screen='setup';M.setupTab='strip';M.stripPick='strip:0'", "M.screen='setup';M.setupTab='users';M.userSel=1;M.userTab='control';M.permOpen=true");
  for (const t of ["settings", ...run("Object.keys(PERMS)")]) list.push(`M.screen='setup';M.setupTab='users';M.userSel=1;M.userTab=${q(t)}`);
  list.push("M.model='Qu-5D';M.screen='setup';M.setupTab='net'");
  for (const t of ids("UTABS")) list.push(`M.screen='utility';M.utilTab=${q(t)}`);
  for (const t of ["diag", "cal", "midi", "addons"]) list.push(`M.screen='utility';M.utilTab='general';M.genTab='${t}'`);
  for (const t of ["stereo", "mt"]) list.push(`M.screen='utility';M.utilTab='drive';M.driveTab='${t}'`);
  for (const t of ["shows", "scenes", "libs"]) list.push(`M.screen='utility';M.utilTab='data';M.dataTab='${t}'`);
  for (const t of ["local", "slink", "me", "usb", "dante"]) list.push(`M.model='Qu-5D';M.screen='io';M.ioTab='out';M.ioOut='${t}'`);
  list.push("M.screen='io';M.ioTab='in'", "M.screen='io';M.ioLib=true", "M.screen='io';M.ioTab='in';openPatch({kind:'in',id:'ip1'})", "M.screen='io';M.ioTab='out';openPatch({kind:'out',tab:'local',k:0})", "M.screen='io';M.ioTab='in';M.ioQuick={k:'USB'}", "M.screen='io';M.ioTab='out';M.ioQuick={k:'do'}", "M.sel=null;M.screen='proc'", "M.locked=true");
  for (const m of ["copy", "paste", "reset", "assign", "pre"]) list.push(`M.sel='ip1';M.screen='proc';M.mod='${m}'`);
  for (const i of [0, 1, 2, 3]) list.push(`M.layer=${i}`);
  list.push("M.sel='ip1';M.chAll=true", "M.sel='mx1';M.mix='mx1';flipKey()", "M.spill=1", "C('mx1').type=C('mx2').type='grp';M.mix='mx1'", "L.open=true", "L.open=L.confirm=true", "L.open=L.gig=true", "L.open=L.cert=true");

  const look = (whole) => {
    const found = [];
    draw(run(whole ? "h(App)" : "h(Screen)"), found);
    for (const f of found) {
      seen.add(f.text + "|" + f.name);
      if (f.name != null && !labelInName(f.text, f.name)) wrong.set(f.text + "|" + f.name, `"${f.text}" is named "${f.name}"`);
    }
    return found;
  };
  for (const js of list) {
    const open = () => run(`M = clone(DEFAULT); defineTemps(); L.open = L.gig = L.cert = L.confirm = false; ${js}; M.param = null`);
    open(); views++; look(true);
    const keys = look(false);
    // Press each control twice from the same view, so both faces of an In/Out key are read. Once per distinct control.
    for (let i = 0; i < keys.length; i++) {
      const id = keys[i].text + "|" + keys[i].name + "|" + keys[i].press;
      if (!keys[i].press || keys[i].tab || pressed.has(id)) continue;
      pressed.add(id);
      open();
      for (let k = 0; k < 2; k++) {
        const b = look(false)[i];
        if (!b || !b.press) break;
        try { b.press({ preventDefault() {} }); } catch { break; } // a few need real sound or a real page
        look(false);
      }
    }
  }

  // Every "Show me" must find its control once the step's own `go` has opened the right page.
  const lost = [];
  run("var __real = byName, __re; byName = function (re) { __re = re; return null; };");
  const steps = run("LESSONS.map(function (l) { return l.steps.length; })");
  steps.forEach((n, l) => {
    for (let s = 0; s < n; s++) {
      run(`M = clone(DEFAULT); defineTemps(); L.gig = false; __re = null; startLesson(LESSONS[${l}].id, 'learn')`);
      run(`(function () { var s = LESSONS[${l}].steps[${s}]; if (s.go) s.go(); if (s.show) s.show(); })()`);
      const re = run("__re");
      if (!re) continue;
      // Earlier steps select a channel; here, try the ones the lessons use.
      const finds = (sel) => {
        const found = [];
        run(`${sel ? `M.sel = '${sel}'; M.mix = 'mx1';` : ""} (function (s) { if (s.go) s.go(); })(LESSONS[${l}].steps[${s}])`);
        draw(run("h(App)"), found);
        return found.some((f) => !f.inLessons && re.test((f.name || f.text).trim()));
      };
      if (!["", "ip1", "ip7", "ip8", "ip9", "mx1"].some(finds)) lost.push(`lesson ${l + 1} step ${s + 1}: ${re}`);
    }
  });
  return { views, controls: seen.size, pressed: pressed.size, wrong: [...wrong.values()], lost };
}
