# MixWizard WZ3 16:2 desk (Library mock-up)

A concept layout matched to the channel strip of the Allen & Heath MixWizard WZ3 16:2, the console the Live Sound EQ SOP is written for, built only from the system's own components. Strip figures follow the WZ3 16:2 / 12:2 User Guide (publication AP5331), as verified in that SOP; fader, aux and pan scales are illustrative. It is unofficial, not made or endorsed by Allen & Heath, uses no maker's logo or styling, and processes no audio: the meters show demo levels so a person can follow the signal.

- **Strips**: each channel has a select button, a Meter (after the fader), a Fader, and mute and solo toggles. The strips scroll sideways inside their own box, so the page never does.
- **Selected channel**: one panel shows the whole signal path of the selected channel, in order: input (gain +10 to +60 dB, 20 dB pad, 48 V, polarity), a fixed 80 Hz high-pass (12 dB per octave, in or out), the insert, a 4-band EQ (HF shelf 12 kHz, HM 500 Hz–15 kHz, LM 35 Hz–1 kHz, LF shelf 80 Hz, ±15 dB, Q 1.8 on the mids), six aux sends (1–2 pre-fade, 3–4 switchable, 5–6 post-fade and feeding the effects engine), and pan. A numbered row above the desk names the stages.
- **Main L/R**: two meters, a fader and a mute. The main meters sum the pan-weighted channels with an equal-power pan law.
- **Solo** is pre-fade listen: the panel says so in text, and the main mix is unchanged.
- **Demo levels** can be paused at any time, so nothing on the page moves unless the person wants it to.

- Do: keep the select button's state in its LED and fill as well as `aria-pressed`, like ToggleButton.
- Do: keep the strip figures in step with the SOP; if the SOP's console facts change, change them here too.
- Don't: add a maker's logo, colours or panel styling, or present the illustrative scales as the console's own.
