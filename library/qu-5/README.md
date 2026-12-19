# Qu-5 digital mixer simulator (Library mock-up, Phase 2)

This is a training simulator matched to the Allen & Heath Qu-5 and built from the Signal Path components. It follows the Qu user guide for firmware 1.1 and the Qu-5 / Qu-5D technical datasheet (issue 1). It is unofficial and is not made or endorsed by Allen & Heath. It copies no logo, photo, panel artwork or text from the guide.

Sound starts only when a person presses **Start sound**. A short band, synthesised in the browser, plays into inputs 1 to 11, 6 dB below full level so the default mix stays clear of the Pk point. Every processing block and FX unit on the page really processes that sound. The headphones (the PAFL bus) start at −12 dB and pass through a safety limiter.

## What Phase 1 covers

- **Surface.** There are 16 + 1 faders on four layers, A to D. Each strip has SEL, PAFL and MUTE keys, a meter and a Pk indicator. A layer key shows "PEAK" when a channel on a hidden layer is peaking. The master strip follows the mix you select.
- **Mix keys.** These are LR, Mix 1–12 and FX 1–4. With a mix selected, the input faders show each channel's send to that mix, marked PRE, POST, GROUP or NOT ASSIGNED.
- **Hold keys.** COPY, PASTE, RESET, ASSIGN and PRE FADE work with SEL keys, IN keys, mix keys and the on-screen blocks, as the guide describes. RESET plus a fader move snaps the fader to 0 dB or −∞. CH TO ALL MIX spreads one channel's 16 sends across the strips. VIEW cycles what the strip displays show.
- **Dedicated controls.** The panel left of the screen has Gain or Trim, polarity, the HPF, the gate threshold, the PEQ band select (freq, width, gain), the compressor threshold and ratio, and pan. Each block has an IN key and a Pk indicator.
- **Processing screen.** It has these blocks:
  - Source: 48V with a confirm step, standing in for press-and-hold; pad; gain (0 to +60 dB in 1 dB steps); trim; polarity; stereo image and width on stereo inputs; Gain Assistant Auto Set; and the Tube Stage add-on.
  - Gate: threshold, depth, attack, hold and release, with a live open or closed readout.
  - EQ: the HPF (20 Hz–2 kHz at 12, 18 or 24 dB/oct) and a 4-band PEQ. LF can be Shelf, Bell or HPF; HF can be Shelf, Bell or LPF. The graph has draggable bands and an optional RTA.
  - Compressor: RMS or Peak, hard or soft knee, threshold, ratio, attack, release, gain, the parallel path with dry and wet levels in dB, a transfer curve and a gain-reduction meter.
  - Delay: up to 341 ms on inputs and 682 ms on mixes, shown in ms, m, ft or samples, with a temperature setting.

  A touchscreen rotary edits whichever value you touch.
- **Routing screen.** For inputs it covers the direct out level and the global direct-out settings (seven source points, from post-preamp to post-delay), Main LR assign, level and pan, sends to Mix 1–12 and FX 1–4 (assign, pre/post, level, pan), and DCA and mute group membership. For mixes it covers output balance, All On/Off, All Pre/Post, the source point, Aux/Group mode and mono/stereo. For DCAs it covers members and DCA spill.
- **DCAs, mute groups and PAFL.** DCAs move and mute their members. Soft keys 1–8 mute mute groups 1–8. PAFL can be exclusive or additive. With nothing on PAFL, the LR mix goes to the headphones. A dual 12-segment LED meter (left and right) shows what you hear.
- **Home screen.** It has Shut Down, which stops the sound, and Lock.

## What Phase 2 adds

- **FX screen.** There are 6 FX units, each with a key showing its type, and a Global Tap key that sets the tempo for any delay set to follow it.
  - Front panel: the unit's main settings, which change with its type.
  - Back panel: the unit's input source: an FX send, a mix, or none.
  - Return PEQ: the 4-band PEQ of the unit's FX return.
  - Library: factory and user presets. A unit changes type by recalling a preset, as on the desk. You can store the current unit as a user preset.
  - The 8 types: SMR Reverb (Classic, Hall, Room, EMT), Stereo Tap Delay, Gated Reverb (with Panned and Powerbox), Double Tracker (Double and Quad), Classic Chorus (Blue), Symphonic Chorus, Electric Flange (Ambient, Vintage, Wild) and 12 Stage Phaser. All 8 make sound.
  - Send and return: each unit's FX send level, mute and PAFL, and its return level and balance. The 6 FX returns have PEQ, pan, fader, mute and routing, and an FX return can't be sent back into the unit that feeds it.
- **Meters screen.** Pages for Overview, Inputs, FX, Mixes, USB/SD and Layers. The input meter source steps through Post Preamp, Post PEQ, Post Compressor and Post Delay, and the strip meters follow it. The mix meter source is Post Fader or Pre Fader. Each meter shows a peak arrow, a filled or hollow square for a closed or open gate, and a gain-reduction bar while the compressor is in. Screen readers hear the same as text.
- **Scenes screen.** 300 scene slots, in All Scenes or Cue List mode. Go recalls the selected scene and, with Auto Increment on, moves to the next one. Also here: Store New, Overwrite, Rename, Delete and Recall Defaults.
  - Recall filters: a global filter and one per scene. The global filter wins. Items that arrive in Phase 3 are marked "Ph 3" and recall nothing yet.
  - Channel Safes: a safe channel is left alone by every recall. Input 12 starts safe.
  - Cue List Editor: Add, Remove, Remove All, Up, Down and Renumber, with cue numbers to two decimal places.
  - Confirm Scene Operations: when on, Overwrite, Delete and Recall Defaults ask for a second press within 4 seconds.
  - Two starting scenes: 001 Band, and 002 Interval: talk only, which mutes the band and the effects except the vocal plate.

The SETUP, UTILITY and I/O screens, the channel Library, inserts, GEQ and matrices say they arrive in Phase 3. Phase 3 adds setup, utility, I/O, MIDI, the Feedback Assistant and GEQ, AMM and the add-ons.

## Which figures are verified

These figures are verified against the user guide or the datasheet:

- The channel counts: 32 mono inputs and 3 stereo inputs (ST1, ST2, USB), 12 mixes (1–6 mono and pairable, 7–12 stereo), 4 FX sends, 6 FX returns, 4 matrices, 8 DCAs, 8 mute groups, and 16 + 1 faders on 4 layers.
- Preamp gain up to +60 dB, a fixed −20 dB pad on the TRS jack, and phantom power on the XLR only.
- Trim ±24 dB, PEQ gain ±15 dB, and GEQ ±12 dB (Phase 3).
- The LF/HF band types and the 8 stereo image modes.
- The parallel path, and that post-fade send level is the mix send plus the Main LR send.
- Direct-out source points, the PAFL behaviours, and Pk lighting at −3 dBFS.
- From the guide, for Phase 2: 6 FX units fed by 4 FX sends or a mix, 6 stereo FX returns with PEQ, the 8 FX types and their variants named above, Global Tap, an FX Library with factory and user presets, meters reading −40 to +10 dB with 0 dB at −18 dBFS and gain reduction to −30 dB, the four input meter source points, 300 scenes, All Scenes and Cue List modes, Auto Increment, global and per-scene recall filters with the global one taking precedence, Channel Safes, Confirm Scene Operations, and the Cue List Editor's actions.
- Delay units, 96 kHz and the −20 to +40 °C temperature range.
- From the datasheet: preamp 0 to +60 dB in 1 dB steps; HPF 20 Hz–2 kHz at 12, 18 or 24 dB/oct; gate threshold −72 to +18 dB, depth 0–60 dB, attack 50 µs–300 ms, hold 10 ms–5 s, release 10 ms–1 s; PEQ 20 Hz–20 kHz, ±15 dB, width 1.5 to 1/9 octave; compressor threshold −46 to +18 dB, attack 30 µs–300 ms, release 50 ms–2 s, makeup up to +18 dB; parallel dry and wet −∞ to 0 dB; input delay up to 341 ms and mix delay up to 682 ms; 8 soft keys; a dual 12-segment main meter that follows PAFL.

These are illustrative, because neither document states them, or the browser cannot match them:

- Default settings, Tube Stage mode names, and the dB marks on the LED meter segments.
- The strip meters, the Pk point and the main LED meter read dBFS. The Meters screen uses the desk's scale.
- Each FX type's settings, their ranges and the preset names. The sound of each effect is a simple browser model, not the desk's algorithm.
- The mix meter source choices (Post Fader or Pre Fader).
- The starting scenes, FX sends and FX return levels.
- The browser's compressor caps release at 1 second, so longer settings act as 1 second. The 18 dB/oct HPF is built from a second-order and a first-order filter.
- The default strip layout and the layout of the dedicated controls.
- Auto Set's target of −12 dBFS.
- In this simulator every pre-fade send is taken after delay, whatever source point is chosen.

## Do and Don't

- Do: keep every state readable as text or shape as well as colour. Keys use `aria-pressed` and an LED shape; peaks read "Pk" with an arrow and "PEAK".
- Do: when the desk's firmware changes, check the figures above against the new guide and update `verified` in `entry.json`.
- Don't: add the maker's logo, panel colours or screenshots, or present the illustrative ranges as the desk's own.
- Don't: start sound without a user action, or remove the safety limiter.
