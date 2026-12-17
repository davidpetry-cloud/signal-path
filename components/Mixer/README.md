# Mixer (desk concept)

A concept layout for a 16-channel, 2-bus desk, built only from the system's own components. It is an unofficial concept, not tied to any maker's product, and it processes no audio: the meters show demo levels so a person can follow the signal.

- **Strips**: each channel has a select button, a Meter (after the fader), a Fader, and mute and solo toggles. The strips scroll sideways inside their own box, so the page never does.
- **Selected channel**: one panel shows the whole signal path of the selected channel, in order: input (gain, pad, 48 V, polarity), high-pass, a 4-band EQ with two swept mids, six aux sends (1–2 pre-fade, 3–4 switchable, 5–6 post-fade), and pan. A numbered row above the desk names the stages.
- **Main L/R**: two meters, a fader and a mute. The main meters sum the pan-weighted channels with an equal-power pan law.
- **Solo** is pre-fade listen: the panel says so in text, and the main mix is unchanged.
- **Demo levels** can be paused at any time, so nothing on the page moves unless the person wants it to.

- Do: keep the select button's state in its LED and fill as well as `aria-pressed`, like ToggleButton.
- Don't: present ranges here as a real product's specification.
