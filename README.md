# Signal Path

An accessible design system for tools and pages about music production, audio engineering and live sound, with playable simulators of real mixing consoles. Designed and directed by David Petry.

**Open it: https://davidpetry-cloud.github.io/signal-path/**

> **Status: draft (version 0.1).** This will change. It is checked with automated tests in Chromium, including simulated touch, and with automated accessibility scans. It has not yet been tested on a real phone or tablet, or with a screen reader.

## What's here

| Part | What it is |
|---|---|
| [Components](https://davidpetry-cloud.github.io/signal-path/) | Buttons, meters, faders, knobs and a channel strip, each running live, with a quiet test tone to try them on |
| [Qu-5 simulator](https://davidpetry-cloud.github.io/signal-path/library/qu-5.html) | A digital console with a band playing through real processing, guided lessons, a scored gig mode, captions, a desk summary and a 3D view with a labeled back panel |
| [MixWizard WZ4 16:2](https://davidpetry-cloud.github.io/signal-path/library/wz4-16-2.html) | The analog front panel, with pink noise, a bass note or your own recording to hear the high-pass filter and EQ as you turn them |
| [MixWizard WZ3 16:2](https://davidpetry-cloud.github.io/signal-path/library/wz3-16-2.html) | 16 channel strips; pick one and follow its signal path to the main mix |
| `tokens.json` | Colors, type and spacing for three themes: Studio, Daylight and High contrast |
| The rest of this page | The design guidelines |

The simulators are unofficial. They are not made or endorsed by Allen & Heath. See [References](#references) and [License](#license).

**Private by design.** No accounts, tracking or cookies, and nothing leaves your browser: your theme and lesson progress are saved on your own device. Sound starts only when you press a button.

## Use it in a project

Load the tokens, then `components/bundle.css`, then `components/bundle.js`. The components need React 18 on the page and appear as `window.SignalPath`. `components/index.d.ts` has the types.

To build and check the site yourself, with Node and nothing to install:

```sh
node scripts/check.mjs
node scripts/build-site.mjs _site
```

The site is published by `.github/workflows/pages.yml` on every push to `main` (Settings → Pages → Source: GitHub Actions).

## Design guidelines

Signal Path is the visual language for tools and pages about music production, audio engineering and live sound: DAW companions, mixing and mastering services, monitor-mix apps, venue tech riders, studio booking. It is dark-first like the gear, built to stay legible in a dim control room or at front-of-house under stage wash. It treats every number as something an engineer will act on.

### Content fundamentals

- Write like a good engineer talks on comms: short, specific, calm. "Ch 4 is clipping. Pull the gain 6 dB." Never "Oops! Something went wrong."
- Address the reader as *you*; the product doesn't say *I*.
- Use sentence case for headings and buttons ("Arm track", "Save scene"). UPPERCASE only through the `label` style, for control labels.
- Lead with the verb on actions: "Record", "Bounce mix", "Send to FOH".
- Always give numbers their unit, with a space: `-18 dBFS`, `120 BPM`, `48 kHz`, `2.5 ms`. Use a real minus sign (−) in display, and give signed values a sign (`+3 dB`).
- Prefer the trade's terms and explain them once: gain staging, headroom, pre/post-fader, FOH, wedges, IEMs. Don't invent cute replacements.
- A little warmth is welcome in empty states ("Nothing armed. The room is quiet."). In errors and live states it isn't: be direct.
- Write in American English. A mock-up of a real console keeps the maker's own spelling on its printed labels.
- No emoji in the interface.

### Color

- Put pages on `console` and raised panels, channel strips and cards on `rack`. Divide with `hairline`.
- Set text in `ink`, and secondary text and units in `muted`. Both read at better than 7:1 on `console` and `rack`.
- `signal` (amber) is the brand and the one primary action per view: record-arm, "Book session", "Save scene". Text on it is `on-signal`, never white.
- `cue` (cyan) means *listen here / you are here*: solo, cue, selection, links and the focus ring.
- `clip` (red) means over-level, error or ON AIR. It is only 1.5:1 from `signal`, so **never rely on hue to tell them apart**: a clip state always carries the word CLIP, an icon, or a filled vs. outlined difference.
- Borders on anything you can operate (inputs, buttons, knobs, faders) use `edge`, which meets the 3:1 non-text floor on both surfaces. `hairline` is decorative only.
- Status colors run cyan → amber → red, never green → red, so color-blind users can still read them by brightness and position.

### Themes

Set the theme with `data-theme` on the root element. Studio is the default.

- `studio`: dark. For control rooms, front-of-house and late sessions.
- `daylight`: light, warm paper with white panels. For bright rooms, outdoor stages and phones in sunlight. `signal` deepens to amber-brown so it still reads on a light page; its text is `on-signal` (white).
- `high-contrast`: true black, white borders, bright accents. Every text color is 7:1 or better (AAA) and every control has a visible border of at least 3:1. Focus rings are 3px and control borders 2px. It is an added theme, not a re-tint of the brand's own.

Choose by the person's settings first, then by place: `prefers-contrast: more` selects `high-contrast`, `prefers-color-scheme: light` selects `daylight`, otherwise `studio`. Always let the person switch by hand, and remember their choice.

In every theme `signal` and `clip` are only 1.2 to 1.5:1 apart, so the word-or-icon rule for clip states holds everywhere.

### Meters and levels

- Meters fill bottom-to-top (or left-to-right) in `radius-sm` segments separated by `space-1`. Unlit segments are `hairline`.
- Use these zones: `cue` below −12 dBFS (nominal), `signal` from −12 to −3 dBFS (hot), `clip` from −3 dBFS to 0 (over). Keep a peak-hold readout in the `readout` style beside every meter. The number is the truth and the color is the hint.
- A clip indicator latches until clicked and is labeled CLIP.

### Type

- Archivo for words, IBM Plex Mono for numbers. Both ship as files in `fonts/` (latin subset).
- `display` once per view; `heading` for sections; `title` for panels and channel names; `body` for running text; `caption` in `muted` for metadata.
- `label` is the console-engraving voice: 12px, 600 weight, tracked +0.08em, uppercase through CSS. Keep it to one to three words.
- Use `readout` (mono, tabular) for every value that can change: levels, frequency, tempo, timecode, latency. That way digits don't dance while a fader moves.

### Spacing, radius, depth

- Lay out on a 4px base: `space-1` (4), `space-2` (8), `space-4` (16), `space-8` (32). Pad panels with `space-4` and separate sections with `space-8`.
- Corners: `radius-sm` for meters, fader slots and tags; `radius-md` for buttons, inputs and panels; `radius-pill` for knobs, LEDs and toggles.
- Show depth with surface steps (`console` → `rack`) and `hairline` borders, not drop shadows. Gear is flat-panel.

### States and focus

- Keyboard focus: a solid 2px `cue` ring, offset 2px. It is at least 5.8:1 on every surface in every theme (3px in High contrast). Never remove it.
- Hover lightens the border to `ink`. Pressed or engaged (mute on, solo on) fills the control: `signal` for arm/record, `cue` for solo/cue, `clip` for mute or ON AIR, with `on-signal` text.
- Disabled controls drop to `muted` text and a `hairline` border, with a reason in a tooltip or caption.

### Motion

- Motion follows the signal and is never decorative. Meters respond in real time with ballistic decay, and other transitions run 120–200ms ease-out.
- Under `prefers-reduced-motion`, meters still update but drop smoothing and peak-fall animation. Nothing slides or bounces.

### Accessibility across the senses

Audio work is sensory work, so design for every channel a person uses.

- **Sight**: text 4.5:1 minimum (every pair here reaches 4.9:1 or more in every theme; High contrast reaches 7:1), controls 3:1. Never use color as the only cue. Readouts sit beside meters.
- **Hearing**: anything the product *plays* (metronome, talkback, alert tones, previews) has a visible counterpart: a flashing beat indicator, a toast, a caption. Tutorials and previews with speech have captions. Never assume the person can hear the output. They may be wearing IEMs, in a loud venue, or Deaf or hard of hearing.
- **Touch**: hit targets at least 44 × 44px, wider on stage-side tablets where hands are cold or gloved. Faders and knobs also take arrow keys (fine) and Shift+arrow (coarse), and a value can always be typed in. Where devices support haptics, give a light tick at unity gain (0 dB) and at detents.
- **Hearing safety**: show level warnings in words, not just red. The limit to design around is 85 dBA averaged over 8 hours, NIOSH's recommended exposure limit (see [References](#references)).

### Iconography

- No icon set is chosen yet. Until one is, use a single-weight 1.5px stroke set on a 24px grid, drawn in `ink` or `muted`. Record is a filled circle, mute is a speaker with a slash, solo is a capital S in a rounded square.
- There is no logo yet: set the name "Signal Path" in Archivo 800 in `ink`.

### Components

- `Button`: quiet by default, one `signal` primary per view.
- `ToggleButton`: arm, solo, mute and on-air; state is fill + LED + `aria-pressed`.
- `Meter`: 20-segment dBFS meter, peak readout, latching CLIP.
- `Fader`: −∞ to +10 dB with a 0 dB unity mark and a typed readout.
- `Knob`: rotary trim control with a typed readout.
- `ChannelStrip`: the above composed into one console channel.
- Hear it: the Live strip card (Console group) plays a quiet test tone through a `ChannelStrip`, so you can hear gain, fader and mute change and watch the meter follow. Start with your volume low.

Every continuous control takes pointer, keyboard (arrows fine, Shift+arrows coarse, Home/End) and typed input, and has a 44px or larger target.

## Library

Mock-ups of real gear and working layouts live in `library/`, one folder each, and are published on the web page's Library, with search and filters by kind and tag. There are three so far:

- [`library/qu-5/`](library/qu-5/README.md): Qu-5 digital mixer simulator.
- [`library/wz4-16-2/`](library/wz4-16-2/README.md): MixWizard WZ4 16:2 front panel.
- [`library/wz3-16-2/`](library/wz3-16-2/README.md): MixWizard WZ3 16:2 desk.

Each channel in the [Live Sound EQ SOP](https://davidpetry-cloud.github.io/live-sound-eq-sop/) can open on the WZ4 or the Qu-5 with its EQ starting point loaded.

Every entry has three files:

- `entry.json`: title, summary, kind, tags, where the figures come from, the date they were verified, status (`draft`, `reviewed` or `retired`), the date added, and `basedOn` (the product and maker, or `null`).
- `preview.html`: the page, built only from Signal Path's components and tokens.
- `README.md`: what it shows, which figures are verified and which are illustrative.

To add one, copy `library/_template/` to `library/<short-name>/` and run `node scripts/check.mjs`. The check fails if a field is missing, a date is malformed, or a mock-up of a real product doesn't say it is unofficial ("Not made or endorsed by <maker>"). Mock-ups use no maker's logo, colors or panel styling.

## References

**Consoles.** Figures come from the maker's own documents. Each Library entry's README says which figures are verified and which are illustrative. No text, artwork, photo or logo from these documents is included here.

| Source | Used for |
|---|---|
| Allen & Heath, [Qu-5/6/7 User Guide](https://support.allen-heath.com/hc/en-gb/articles/48348136594449-Qu-5-6-7-Introduction), online edition for firmware 1.2 (read 2026-12-19) | Qu-5: controls, screens, colors and procedures |
| Allen & Heath, *Qu-5 / Qu-5D Technical Datasheet*, Issue 1. [Issue 2](https://www.allen-heath.com/content/uploads/2026/10/Qu-5_Qu-5D_TechnicalDatasheet_Iss2.pdf) has since been published and has not been compared yet | Qu-5: ranges, level scale, size |
| Allen & Heath, [Qu Add-ons](https://support.allen-heath.com/hc/en-gb/articles/48350982217489-Qu-Add-ons) (read 2026-12-20) | Qu-5: the list of optional add-ons, shown under generic names |
| Allen & Heath, *Qu Mixer Getting Started Guide*, AP10025 Issue 2 (firmware 1.9, the earlier Qu range) | Qu-5: pressing a lit mix key again |
| Allen & Heath, *MixWizard WZ4 16:2 and 12:2 User Guide*, AP8665 Issue 2 | WZ4: layout, legends, ranges |
| Allen & Heath, *WZ3 16:2 / 12:2 User Guide*, AP5331 | WZ3: channel strip figures |
| Photographs of a Qu-5 | Qu-5: proportions and positions in the desk and 3D view. Measured only, not included |
| David Petry, [Live Sound EQ SOP](https://github.com/davidpetry-cloud/live-sound-eq-sop) (MIT License) | EQ starting points |

**Standards and methods**

- W3C, [Web Content Accessibility Guidelines (WCAG) 2.2](https://www.w3.org/TR/WCAG22/): the contrast, keyboard and label rules used throughout.
- W3C, [Audio EQ Cookbook](https://www.w3.org/TR/audio-eq-cookbook/) (Working Group Note, 2021), adapted from Robert Bristow-Johnson's text: the filter math behind the Qu-5's EQ graphs.
- NIOSH, [Understand Noise Exposure](https://www.cdc.gov/niosh/noise/prevent/understand.html): the 85 dBA, 8-hour recommended exposure limit.

## License

© 2026 David Petry. Built with the help of AI tools (Claude).

**Free for noncommercial use, with credit.** Commercial use is by paid license, on request.

| Part | License |
|---|---|
| Code and tokens | [PolyForm Noncommercial 1.0.0](LICENSES/PolyForm-Noncommercial-1.0.0.txt). Keep the `Required Notice` line |
| Words and visual design | [CC BY-NC 4.0](LICENSES/CC-BY-NC-4.0.txt) |
| Archivo and IBM Plex Mono fonts | SIL Open Font License 1.1: [Archivo](fonts/OFL-archivo.txt), [IBM Plex Mono](fonts/OFL-ibm-plex-mono.txt) |
| React 18 | MIT: see [third-party notices](THIRD-PARTY-NOTICES.md) |

[`LICENSE`](LICENSE) has the full terms, how to credit David Petry and how to ask about commercial use. `templates/COMMERCIAL-LICENSE-TEMPLATE.md` is a draft with blanks. It is not an offer, and no lawyer has reviewed it.

**Product names.** Allen & Heath, Qu and MixWizard belong to their owner and are used here only to say which console a mock-up is based on. Neither license covers them.
