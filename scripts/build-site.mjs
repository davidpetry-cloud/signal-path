// Builds the Signal Path web page into a folder (default: _site).
// Plain Node, no packages: `node scripts/build-site.mjs [outDir]`.
//
// The page follows a strict Content-Security-Policy: no inline scripts, no
// <style> blocks and no style="" attributes, so each preview's script (and the
// Cover's styles) is written to its own file here.
import { readFileSync, writeFileSync, mkdirSync, readdirSync, statSync, cpSync, rmSync, existsSync } from "node:fs";
import { createHash } from "node:crypto";
import { join } from "node:path";

const out = process.argv[2] || "_site";
const read = (p) => readFileSync(p, "utf8");
const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

const CSP = "default-src 'none'; script-src 'self'; style-src 'self'; img-src 'self' data:; font-src 'self'; connect-src 'none'; object-src 'none'; base-uri 'none'; form-action 'none'; upgrade-insecure-requests";

// The pinned third-party files must be exactly what was reviewed.
for (const line of read("vendor/react/SHA256SUMS").trim().split("\n")) {
  const [sum, file] = line.trim().split(/\s+/);
  const actual = createHash("sha256").update(readFileSync(join("vendor/react", file))).digest("hex");
  if (actual !== sum) throw new Error(`vendor/react/${file} does not match SHA256SUMS`);
}

rmSync(out, { recursive: true, force: true });
mkdirSync(join(out, "previews"), { recursive: true });

// tokens.css: the variables the components read, from tokens.json.
const t = JSON.parse(read("tokens.json"));
const themeVars = (id) => t.color.tokens.map((c) => `  --${c.name}: ${c.value[id]};`).join("\n");
const fonts = t.type.fonts.map((f) =>
  `@font-face { font-family: "${f.family}"; src: url("${f.file}") format("woff2"); font-weight: ${f.weight}; font-style: normal; font-display: swap; }`).join("\n");
const shared = [
  `  --font-sans: ${t.type.families.sans};`,
  `  --font-mono: ${t.type.families.mono};`,
  ...t.spacing.tokens.map((s) => `  --${s.name}: ${s.value};`),
  ...t.radius.tokens.map((r) => `  --${r.name}: ${r.value};`),
].join("\n");
writeFileSync(join(out, "tokens.css"), [
  "/* Generated from tokens.json by scripts/build-site.mjs. Do not edit. */",
  fonts,
  `:root, [data-theme="studio"] {\n  color-scheme: dark;\n${themeVars("studio")}\n${shared}\n}`,
  `[data-theme="daylight"] {\n  color-scheme: light;\n${themeVars("daylight")}\n}`,
  `[data-theme="high-contrast"] {\n  color-scheme: dark;\n${themeVars("high-contrast")}\n}`,
].join("\n\n") + "\n");

// Copy what the pages serve.
cpSync("components/bundle.css", join(out, "components/bundle.css"), { recursive: true });
cpSync("components/bundle.js", join(out, "components/bundle.js"));
cpSync("fonts", join(out, "fonts"), { recursive: true });
cpSync("vendor/react", join(out, "vendor/react"), { recursive: true });
for (const f of ["LICENSE", "LICENSES", "THIRD-PARTY-NOTICES.md", "README.md"]) cpSync(f, join(out, f), { recursive: true });
for (const f of ["site.css", "site.js"]) cpSync(join("site", f), join(out, f));

// One page per component preview.
const nav = (home) => `<nav class="site-nav" aria-label="Site">
  <a href="../index.html">${home}</a>
  <div class="theme-switch" role="group" aria-label="Theme">
    <span class="sp-label">Theme</span>
    <button type="button" data-choose="studio" aria-pressed="true">Studio</button>
    <button type="button" data-choose="daylight" aria-pressed="false">Daylight</button>
    <button type="button" data-choose="high-contrast" aria-pressed="false">High contrast</button>
  </div>
</nav>
<p id="theme-status" class="sp-sr" role="status"></p>`;

const cards = [];
const names = readdirSync("components").filter((d) => statSync(join("components", d)).isDirectory()).sort();
for (const name of names) {
  const src = read(join("components", name, "preview.html"));
  const meta = /<!--\s*@dsCard\s+([^>]*?)-->/.exec(src);
  const attr = (k) => (new RegExp(`${k}="([^"]*)"`).exec(meta ? meta[1] : "") || [])[1] || "";
  const group = attr("group") || (name === "Cover" ? "Overview" : "Component");
  const sub = attr("subtitle") || (name === "Cover" ? "The system at a glance: name, themes and what is inside" : "");

  const styles = [...src.matchAll(/<style>([\s\S]*?)<\/style>/g)].map((m) => m[1].trim());
  const scripts = [...src.matchAll(/<script>([\s\S]*?)<\/script>/g)].map((m) => m[1].trim());
  const body = /<body>([\s\S]*?)<\/body>/.exec(src)[1]
    .replace(/<script>[\s\S]*?<\/script>/g, "").replace(/<style>[\s\S]*?<\/style>/g, "").trim();

  if (styles.length) writeFileSync(join(out, "previews", `${name}.css`), styles.join("\n\n") + "\n");
  writeFileSync(join(out, "previews", `${name}.js`), scripts.join("\n\n") + "\n");

  writeFileSync(join(out, "previews", `${name}.html`), `<!doctype html>
<html lang="en" data-theme="studio">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta http-equiv="Content-Security-Policy" content="${CSP}">
<title>${esc(name)}: Signal Path</title>
<link rel="stylesheet" href="../tokens.css">
<link rel="stylesheet" href="../components/bundle.css">
<link rel="stylesheet" href="../site.css">${styles.length ? `\n<link rel="stylesheet" href="${name}.css">` : ""}
<script src="../site.js"></script>
</head>
<body>
${nav("← Signal Path")}
<main id="main" class="site-preview">
${body}
</main>
<script src="../vendor/react/react.production.min.js"></script>
<script src="../vendor/react/react-dom.production.min.js"></script>
<script src="../components/bundle.js"></script>
<script src="${name}.js"></script>
</body>
</html>
`);
  cards.push(`    <li><a class="site-card" href="previews/${name}.html"><span class="sp-label">${esc(group || "Component")}</span><strong>${esc(name === "Cover" ? "Cover" : name)}</strong><span class="site-sub">${esc(sub)}</span></a></li>`);
}

const swatches = t.color.tokens.map((c) => {
  const cell = (id) => `<td class="mono">${esc(c.value[id])}</td>`;
  return `      <tr><th scope="row"><span class="chip chip-${esc(c.name)}" aria-hidden="true"></span>${esc(c.name)}</th>${cell("studio")}${cell("daylight")}${cell("high-contrast")}</tr>`;
}).join("\n");

writeFileSync(join(out, "index.html"), read("site/index.html").replace("<!--CARDS-->", cards.join("\n")).replace("<!--SWATCHES-->", swatches));

if (!existsSync(join(out, "index.html"))) throw new Error("build failed");
console.log(`Built ${names.length} previews into ${out}`);
