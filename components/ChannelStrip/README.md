# ChannelStrip

One console channel: name and number, gain Knob (0–60 dB), record-arm / solo / mute toggles, a level Meter and a Fader. It composes the other components and adds no new rules.

Consumer provides: `name` (required, "Kick In"); `number`; `level` (dBFS, from the audio engine). Each control works on its own, or is controlled with `gain`/`onGainChange`, `fader`/`onFaderChange`, `armed`/`onArmedChange`, `solo`/`onSoloChange`, `muted`/`onMutedChange`. Defaults: `defaultGain` 24, `defaultFader` 0.

- Do: lay strips side by side with `space-4` between them, each 248px wide.
- Don't: show a muted strip as faded; keep text and controls at full contrast.
