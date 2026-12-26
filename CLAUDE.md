# Instructions for working on Signal Path

Signal Path is a design system for music production, audio engineering and
live sound: tokens, components with previews, a Library of mock-ups in
`library/`, and the guidelines in `README.md`.

## Working notes

- Colors live in `tokens.json`, one value per theme (Studio, Daylight, High
  contrast). Components read them as CSS variables; never paint a pair with
  a literal color in `components/` or a preview.
- Changing a color: say what the old and new contrast figures are, check
  them (Wolfram or `node scripts/check.mjs`), and update the token's usage
  note so the numbers in it stay true. Text needs 4.5:1; borders of things
  you operate also keep 4.5:1.
- Store every mock-up in `library/` with an `entry.json` naming its source,
  verification date and status; mock-ups of real products say they are
  unofficial. Start from `library/_template/`.
- Mock-ups of real desks print the panel's legends as the manual draws
  them: the frequencies round every sweep knob (for example HM 500Hz to
  15k, LM 35Hz to 1k), each at the angle its pointer reaches, with a tick at
  each printed value, and the scale marks on gain, aux and fader controls.
- Write docs, page text and pull requests in American English. Labels copied
  from a real desk keep the maker's spelling, such as "Name/Colour".
- `node scripts/check.mjs` is the repository's check (also run by the
  Checks workflow on every pull request). Add a check when you add a promise
  the system makes, so it can't silently disappear.
- The web page is built by `node scripts/build-site.mjs` from `site/`,
  `tokens.json`, `components/`, `library/` and `fonts/`, and published by
  `.github/workflows/pages.yml`. It follows a strict Content-Security-Policy
  (`script-src 'self'; style-src 'self'`): no inline scripts, `<style>`
  blocks or `style=""` attributes, and the build writes each preview's script
  to its own file. React 18 is self-hosted in `vendor/react/`, pinned by
  `SHA256SUMS`; if you change it, update the sums and `THIRD-PARTY-NOTICES.md`.
- Accessibility: every state shown by color also has a shape or text, and
  controls are at least 44px tall. Keep sound off until a real user action,
  and keep any audio demo quiet by default with a limiter.
- Licensing (see `LICENSE`): code and tokens are PolyForm Noncommercial
  1.0.0, content is CC BY-NC 4.0, both crediting David Petry; commercial use
  is by paid license. Keep the `Required Notice` line intact. The fonts keep
  their own OFL texts in `fonts/`. Don't add third-party code or assets
  without recording their license.
- `templates/COMMERCIAL-LICENSE-TEMPLATE.md` is a draft with blanks, not an
  offer. Don't send it to anyone before a lawyer has reviewed it.

## Model choice

- At the start of each task, say in one line which Claude model and effort
  level fit it best, and why: Haiku (low) for quick one-line jobs, Sonnet
  (medium) for everyday edits, merges and checklist updates, Opus (high)
  for research-heavy writing, new components and security reviews. If the
  current model is heavier or lighter than the task needs, suggest
  switching.

## Process and security

- Every change goes on a branch with a draft pull request. Nothing merges
  without David's clear yes. Tools and sessions get least-privilege access.
- Never commit secrets or personal data. Commits use the GitHub noreply
  address.
- No sensitive information in code, docs, comments, commit messages or pull
  request text: no personal emails, phone numbers or home addresses; no
  secrets, tokens or passwords; no local file paths or environment details;
  no debug output or stack traces; no Claude Code session links.
- Keep the repository's checks green, and add no unreviewed third-party code.
- Before merging anything user-facing, run the accessibility-review and
  security-review skills and fix what they find.
