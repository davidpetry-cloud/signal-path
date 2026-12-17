# Name of the mock-up

Copy this folder to `library/<short-name>/` (lowercase, hyphens) and fill in all three files.

- **`entry.json`**: title, summary, kind, tags, source, the date the figures were verified, status (`draft`, `reviewed` or `retired`) and the date added. For a real product, set `basedOn` to `{ "product": "…", "maker": "…" }`; the page must then say "Not made or endorsed by <maker>".
- **`preview.html`**: the page. Signal Path components and tokens only, no literal colours, controls at least 44px, sound off until a person asks.
- **`README.md`**: what it shows, which figures are verified and which are illustrative, and Do / Don't notes.

`node scripts/check.mjs` checks the entry, and `node scripts/build-site.mjs` adds it to the Library page. Folders that start with `_` are not published.
