# ToggleButton

An on/off switch for arm, solo, mute or on-air. State is carried three ways, never by color alone: the fill, the LED (hollow when off, solid when on) and `aria-pressed`.

Consumer provides: `kind` (`arm` fills `signal`, `solo` fills `cue`, `mute` and `live` fill `clip`); `children` (a short visible label such as R, S, M or "On air"); `aria-label` whenever the visible label is an abbreviation; `pressed` + `onPressedChange` to control it, or `defaultPressed` to let it manage itself.

- Do: keep a 44px minimum target, even in dense strips.
- Don't: use `live` or `mute` red for anything that isn't over-level, muted or on air.
