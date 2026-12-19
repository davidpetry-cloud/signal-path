// Builds the Signal Path web page into a folder (default: _site).
// Plain Node, no packages: `node scripts/build-site.mjs [outDir]`.
//
// Two kinds of page come from preview files: the components (components/<Name>/)
// and the Library of mock-ups (library/<short-name>/, each with an entry.json).
// Library folders that start with "_" (the template) are not published.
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
mkdirSync(join(out, "library"), { recursive: true });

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
for (const f of ["site.css", "site.js", "library.js"]) cpSync(join("site", f), join(out, f));

// Navigation shared by every page below the home page.
const nav = (href, text) => `<nav class="site-nav" aria-label="Site">
  <a href="${href}">${text}</a>
  <div class="theme-switch" role="group" aria-label="Theme">
    <span class="sp-label">Theme</span>
    <button type="button" data-choose="studio" aria-pressed="true">Studio</button>
    <button type="button" data-choose="daylight" aria-pressed="false">Daylight</button>
    <button type="button" data-choose="high-contrast" aria-pressed="false">High contrast</button>
  </div>
</nav>
<p id="theme-status" class="sp-sr" role="status"></p>`;

const head = (title, extraCss = "") => `<!doctype html>
<html lang="en" data-theme="studio">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta http-equiv="Content-Security-Policy" content="${CSP}">
<title>${esc(title)}: Signal Path</title>
<link rel="stylesheet" href="../tokens.css">
<link rel="stylesheet" href="../components/bundle.css">
<link rel="stylesheet" href="../site.css">${extraCss}
<script src="../site.js"></script>
</head>`;

// Turns one preview file into a page in `dir`, with its script and styles in
// their own files. Returns the preview's card metadata.
function writePreview(srcFile, dir, name, back) {
  const src = read(srcFile);
  const meta = /<!--\s*@dsCard\s+([^>]*?)-->/.exec(src);
  const attr = (k) => (new RegExp(`${k}="([^"]*)"`).exec(meta ? meta[1] : "") || [])[1] || "";
  const styles = [...src.matchAll(/<style>([\s\S]*?)<\/style>/g)].map((m) => m[1].trim());
  const scripts = [...src.matchAll(/<script>([\s\S]*?)<\/script>/g)].map((m) => m[1].trim());
  const body = /<body>([\s\S]*?)<\/body>/.exec(src)[1]
    .replace(/<script>[\s\S]*?<\/script>/g, "").replace(/<style>[\s\S]*?<\/style>/g, "").trim();
  if (styles.length) writeFileSync(join(out, dir, `${name}.css`), styles.join("\n\n") + "\n");
  writeFileSync(join(out, dir, `${name}.js`), scripts.join("\n\n") + "\n");
  writeFileSync(join(out, dir, `${name}.html`), `${head(back.title, styles.length ? `\n<link rel="stylesheet" href="${name}.css">` : "")}
<body>
${nav(back.href, back.text)}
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
  return { group: attr("group"), sub: attr("subtitle") };
}

// One page per component preview.
const cards = [];
const names = readdirSync("components").filter((d) => statSync(join("components", d)).isDirectory()).sort();
for (const name of names) {
  const m = writePreview(join("components", name, "preview.html"), "previews", name, { href: "../index.html", text: "← Signal Path", title: name });
  const group = m.group || (name === "Cover" ? "Overview" : "Component");
  const sub = m.sub || (name === "Cover" ? "The system at a glance: name, themes and what is inside" : "");
  cards.push(`    <li><a class="site-card" href="previews/${name}.html"><span class="sp-label">${esc(group)}</span><strong>${esc(name)}</strong><span class="site-sub">${esc(sub)}</span></a></li>`);
}

// The Library: one page per mock-up, and an index with search and filters.
const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const day = (iso) => { const [y, m, d] = iso.split("-").map(Number); return `${d} ${MONTHS[m - 1]} ${y}`; };
const STATUS = { draft: "Draft", reviewed: "Reviewed", retired: "Retired" };
const entries = readdirSync("library")
  .filter((d) => !d.startsWith("_") && statSync(join("library", d)).isDirectory())
  .map((slug) => ({ slug, ...JSON.parse(read(join("library", slug, "entry.json"))) }))
  .sort((a, b) => (b.added || "").localeCompare(a.added || "") || a.title.localeCompare(b.title));
const libCard = (e, href, level) => {
  const id = `lib-${e.slug}`;
  const filters = [e.kind, ...e.tags];
  const based = e.basedOn ? `Based on the ${esc(e.basedOn.product)}. Unofficial, not made or endorsed by ${esc(e.basedOn.maker)}.` : "Not based on a specific product.";
  const words = [e.title, e.summary, e.kind, ...e.tags, e.basedOn ? e.basedOn.product : "", e.source].join(" ").toLowerCase();
  return `    <li data-filters="${esc(filters.join("|"))}" data-text="${esc(words)}"><a class="site-card lib-card" href="${href}" aria-labelledby="${id}-t" aria-describedby="${id}-k ${id}-s ${id}-m">
      <span class="sp-label" id="${id}-k">${esc(e.kind)} · ${esc(STATUS[e.status])}</span>
      <h${level} class="lib-title" id="${id}-t">${esc(e.title)}</h${level}>
      <span class="site-sub" id="${id}-s">${esc(e.summary)}</span>
      <span class="lib-meta" id="${id}-m">${based} Figures: ${esc(e.source)}, checked ${esc(day(e.verified))}.</span>
      <span class="lib-tags">${e.tags.map((t) => `<span class="lib-tag">${esc(t)}</span>`).join(" ")}</span>
    </a></li>`;
};
for (const e of entries) {
  writePreview(join("library", e.slug, "preview.html"), "library", e.slug, { href: "index.html", text: "← Library", title: e.title });
}
const allFilters = [...new Set(entries.flatMap((e) => [e.kind, ...e.tags]))].sort((a, b) => a.localeCompare(b));
const filterButtons = allFilters.map((f) => `      <button type="button" class="lib-filter" data-filter="${esc(f)}" aria-pressed="false">${esc(f)}</button>`).join("\n");
writeFileSync(join(out, "library", "index.html"), read("site/library.html")
  .replace("<!--HEAD-->", head("Library"))
  .replace("<!--NAV-->", nav("../index.html", "← Signal Path"))
  .replace("<!--COUNT-->", entries.length === 1 ? "1 mock-up" : `${entries.length} mock-ups`)
  .replace("<!--FILTERS-->", filterButtons)
  .replace("<!--ENTRIES-->", entries.map((e) => libCard(e, `${e.slug}.html`, 2)).join("\n")));
const libraryHome = entries.slice(0, 3).map((e) => libCard(e, `library/${e.slug}.html`, 3)).join("\n");

const swatches = t.color.tokens.map((c) => {
  const cell = (id) => `<td class="mono">${esc(c.value[id])}</td>`;
  return `      <tr><th scope="row"><span class="chip chip-${esc(c.name)}" aria-hidden="true"></span>${esc(c.name)}</th>${cell("studio")}${cell("daylight")}${cell("high-contrast")}</tr>`;
}).join("\n");

writeFileSync(join(out, "index.html"), read("site/index.html").replace("<!--CARDS-->", cards.join("\n")).replace("<!--SWATCHES-->", swatches)
  .replace("<!--LIBRARY-->", libraryHome).replace("<!--LIBRARY-COUNT-->", entries.length === 1 ? "1 mock-up" : `${entries.length} mock-ups`));

if (!existsSync(join(out, "index.html"))) throw new Error("build failed");
console.log(`Built ${names.length} component previews and ${entries.length} Library ${entries.length === 1 ? "entry" : "entries"} into ${out}`);
