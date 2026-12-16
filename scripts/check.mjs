// Checks that keep Signal Path's promises from silently breaking.
// Plain Node, no packages: run with `node scripts/check.mjs`.
import { readFileSync, readdirSync, existsSync, statSync, mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { execFileSync } from "node:child_process";
import { join } from "node:path";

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

// 3. Licences travel with the code and the fonts.
for (const f of [
  "LICENSE", "LICENSES/PolyForm-Noncommercial-1.0.0.txt", "LICENSES/CC-BY-NC-4.0.txt",
  "fonts/OFL-archivo.txt", "fonts/OFL-ibm-plex-mono.txt",
  "THIRD-PARTY-NOTICES.md", "vendor/react/LICENSE-react.txt", "vendor/react/LICENSE-react-dom.txt",
]) check(`${f} is present`, existsSync(f));
const lic = readFileSync("LICENSE", "utf8");
check("LICENSE keeps the Required Notice line", lic.includes("Required Notice: Copyright (c) 2026 David Petry"));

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
