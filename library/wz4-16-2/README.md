# MixWizard WZ4 16:2 (Library mock-up)

A mock-up matched to the front panel of the Allen & Heath MixWizard WZ4 16:2, from the MixWizard WZ4 16:2 and 12:2 User Guide (publication AP8665, Issue 2). It follows the guide's front panel drawing for layout, legends and the colour coding of the caps, and the guide's text and specifications for what each control does. It is unofficial and is not made or endorsed by Allen & Heath. It copies no logo, photo or panel artwork. No audio plays: the meters show demo levels, and the controls change them the way the guide describes.

The older [WZ3 16:2 desk concept](../wz3-16-2/) stays as it is, because the Live Sound EQ SOP is written for the WZ3. The channel EQ is the same on both.

## How it looks
- **Panel:** navy with white legends in the Studio and Daylight themes, black in High contrast. The new `panel*` tokens keep legends at 12.9:1 or more, and the focus ring at 10:1.
- **Caps, coded by job as on the desk:**
  - red: gain and master levels;
  - pale blue: EQ gain;
  - green: sweep frequency;
  - grey: aux 1–2;
  - blue: aux 3–4;
  - yellow: aux 5–6, the effects sends;
  - brown: pan.

  Every cap sits in a light skirt (`cap-skirt`, 5.7:1 on the panel) and has a text label, so colour is never the only cue.
- **Knob markings:** the sweep knobs carry the printed frequencies (HM 500Hz to 15k, LM 35Hz to 1k), each at the angle its pointer reaches, with a tick at each. The EQ gain knobs carry the panel's three triangles: the cut and boost limits and the 0 dB centre.
- **Faders:** 100 mm on the panel's own scale (10 to ∞). Caps are white on the channels, yellow on L and R, and black on M.
- **LEDs and meters:** PK and SIG per channel, 12-segment master meters from −30 to +16, POWER, PFL, MUTE, FX MUTE and TO LR. Each one's state is also in text.

## What works
- **Channel strip, top to bottom:** +48V, PAD (line), GAIN (+10 to +60 dB, or −10 to +40 with the pad), HPF, HF, HM, LM, LF, EQ IN, aux 1–6 with PRE on 3–4, PAN, MUTE, PK/SIG, PFL and the fader.
- **Metering:**
  - SIG lights at −12 and PK at +16, 5 dB before clipping. PK half-lights while PFL is on.
  - The main meters show PFL first, then the highest key pressed in the monitor bank (aux pairs pressed together show as a stereo pair), else the LR mix.
- **FX:**
  - The display and the wheel: turn to choose one of the 20 effects printed on the panel, or off. Press to switch between the Aux 5 and Aux 6 effects.
  - Hold TAP and turn to edit the parameter (P0–P9). Tap to set the tempo; tap effects flash the decimal point.
  - ST1 / FX level, FX MUTE, and the FX return to aux 1–4.
- **Master:**
  - ST2 / USB level and TO LR.
  - Aux masters. The aux 5 and 6 masters don't change what feeds the effects.
  - The AB output mode and level.
  - The M output mode (L + R mono, or the Aux 6 mix for aux-fed subs) and the L, R and M faders.
- **Keyboard:**
  - Every knob and fader is a slider. Arrows move it a little, Page keys a lot, Home and End go to the ends. Double-click resets a knob.
  - On the FX wheel, Enter presses it and Shift + arrows edits the parameter.
- **Moving meters:** they start paused for people who ask their system for less motion, and can be paused at any time.

## Not simulated
The inserts, direct outputs, internal jumper options, lamp, footswitch and the effects crossfeed. The level numbers are illustrative.

- Do: keep the panel facts in step with AP8665; if a later issue changes them, change them here too.
- Don't: add the maker's logo, panel photos or artwork, or present the demo levels as measurements.
