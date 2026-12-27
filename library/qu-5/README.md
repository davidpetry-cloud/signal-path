# Qu-5 digital mixer simulator (Library mock-up)

This is a training simulator matched to the Allen & Heath Qu-5 and built from the Signal Path components. It follows the online Qu user guide, which covers firmware 1.2 (read 2026-12-19), and the Qu-5 / Qu-5D technical datasheet (issue 1). It is unofficial and is not made or endorsed by Allen & Heath. It copies no logo, photo, panel artwork or text from the guide.

Sound starts only when a person presses **Start sound**. A band plays into inputs 1 to 11, 6 dB below full level so the default mix stays clear of the Pk point. It plays an original 16-bar song, 8 bars of verse and 8 of chorus, with drums, bass, guitar, electric piano, pad, shaker, and simple "ah" and "oo" voices for the lead and backing vocals. Every sound is worked out in the browser when sound first starts, which usually takes under a second (longer on an older phone) and shows "Getting the band ready…"; there are no recordings or samples. It has problems worth fixing: stage rumble in the lead vocal mic, a guitar that is harsh near 3 kHz, a boxy kick near 380 Hz, a ring in the snare near 900 Hz, and drum bleed in the kit and vocal mics. It is still a synthetic band, not a recording. Every processing block and FX unit on the page really processes that sound. The headphones (the PAFL bus) start at −12 dB and pass through a safety limiter.

## What Phase 1 covers

- **Surface.** There are 16 + 1 faders on four layers, A to D. Each strip has SEL, PAFL and MUTE keys, a meter and a Pk indicator. A layer key shows "PEAK" when a channel on a hidden layer is peaking. The master strip follows the mix you select.
- **Mix keys.** These are LR, Mix 1–12 and FX 1–4. With a mix selected, the input faders show each channel's send to that mix, marked PRE, POST, GROUP or NOT ASSIGNED.
- **Hold keys.** COPY, PASTE, RESET, ASSIGN and PRE FADE work with SEL keys, IN keys, mix keys and the on-screen blocks, as the guide describes. Hold one and it stays on for as many presses as you like. A quick press arms it for one action instead, for one finger, a mouse, a switch or a screen reader; press again to cancel. On a touchscreen, hold with one finger and press with another. With a mouse, turn on Shortcuts in Sound and access and hold a letter: Q, W, E, A or F.
  - COPY, PASTE and RESET also work on a DCA's SEL key (its members) and on the scenes in the All Scenes list. Overwriting or deleting a scene asks for a second press while Confirm Scene Operations is on.
  - RESET and a nudge of a fader snaps it to 0 dB or −∞. One drag counts as one nudge.
  - CH TO ALL MIX (or T) spreads one channel's 16 sends across the strips while held; a quick press keeps them there. With ASSIGN or PRE FADE, a strip's SEL key changes that one send.
  - VIEW (or V) cycles what the strip displays show. Hold it to see the soft keys on the screen.
- **Mix keys.** Pressing a lit mix or FX key turns it off and brings the main mix back. The Qu-5 guide doesn't say what a second press does; Allen & Heath's Getting Started guide for the earlier Qu desks describes turning the mix key off to return to the main mix.
- **Flashing keys.** MUTE flashes while a DCA or mute group mutes the channel, and stays lit longer if the channel is muted too. PAFL flashes on the members of a DCA that is on PAFL, and the spilled DCA's SEL and spill keys flash. The flash is once every 1.2 seconds. Steady lights, in Sound and access, keeps the keys lit instead, and they never flash when the device asks for less motion.
- **Dedicated controls.** Left of the screen are PREAMP Gain (Trim on channels without a preamp), HPF Freq, GATE Thresh, COMP Thresh and a PEQ with its own Width, Freq and Gain knobs for each of LF, LM, HM and HF, then soft keys 1 to 6 and PAN. The gate and compressor have GR lights and each section its IN key. Polarity and compressor ratio are on the Processing screen, as on the desk.
- **Processing screen.** It is laid out like the desk's. Every tab along the top shows a live picture of its block (its curve, or its gain reduction while it works), an In/Out light and the level after that block. Input tabs also show pan or balance above Delay. The blocks are:
  - Source: 48V by touch and hold, or two presses; pad; gain (0 to +60 dB in 1 dB steps); trim; polarity; stereo image (8 choices) and width on stereo inputs; Auto Set; Auto Gain, which turns the preamp down as it nears clipping; and the Tube Stage add-on.
  - Gate: threshold, depth, attack, hold and release, a side chain, and a live open or closed readout.
  - EQ: the HPF (20 Hz–2 kHz at 12, 18 or 24 dB/oct) and a 4-band PEQ. LF can be Shelf, Bell or HPF; HF can be Shelf, Bell or LPF. The graph has a draggable point for each band and the HPF, and an optional RTA.
  - Compressor: RMS or Peak, hard or soft knee, threshold, ratio, attack, release, gain, a side chain, and the parallel path with dry and wet levels in dB. On the gate and compressor graphs, each ring is a setting you can drag. An add-on compressor has a front panel of its own, drawn for this simulator.
  - Ducker mode: recall **Ducker Mode** from the Compressor Library on any input or mix, then choose the Key source. While that channel is over the threshold, this one drops by the depth. Attack, Hold and Release set how it goes down and comes back. The left meter shows the side chain's level, and a line of text says when it is ducking and because of which channel.
  - Delay: up to 341 ms on inputs and 682 ms on mixes, shown in ms, m, ft or samples, with a temperature in °C or °F and an In key.

  A touchscreen rotary edits whichever value you touch.
- **Routing screen.** Laid out like the desk's, with small level bars on the tabs. Sends are columns: Pre (green) or Post (magenta), On or Off, pan and level.
  - Inputs: Direct Out, with the global settings for every direct out (seven source points, from post-preamp to post-delay); DCA and mute group cards, with Assign and View; Main LR; Mix 1–12; and FX 1–4.
  - Mixes: output balance, the source point, All On/Off, All Pre/Post, DCA and mute group cards, and matrix sends. Aux or group, and mono or stereo, are set in SETUP > Config.
  - Matrices: their 13 sources, from Main LR and Mix 1–12.
  - DCAs: members and DCA spill.
- **DCAs, mute groups and PAFL.** DCAs move and mute their members. Soft keys 1–8 mute mute groups 1–8. PAFL can be exclusive or additive. With nothing on PAFL, the LR mix goes to the headphones. A dual 12-segment LED meter (left and right) shows what you hear.
- **Home screen.** It has Shut Down, which stops the sound, and Lock.

## What Phase 2 adds

- **FX screen.** It is laid out like the desk's: 6 unit tabs with nameplates along the top, a Front/Back Panel key on the left, Global Tap on the right (it sets the tempo for any delay set to follow it), the panel in the middle, and the unit's send, PEQ and return along the bottom.
  - Front panel: the unit's main settings, which change with its type.
  - Back panel: choose **Mix → Return** and what feeds the unit (an FX send, a mix, or nothing), or **Insert** and a channel from the Input, Mix or Matrix list. Nothing changes until Apply; Cancel drops it. A new insert starts Out.
  - Bottom bar: send PAFL, level, mute and meter; the return's PEQ curve, which opens the PEQ and closes it again; and return PAFL, level, mute and meter. Return balance is on the PAN knob or ROUTING with the return selected. While a unit is inserted, the bar shows Dry/Wet and In/Out instead.
  - Library: a pop-up with the effect types, their factory and user presets, and Recall, Overwrite, Store New, Rename and Delete. A unit changes type by recalling a preset, as on the desk.
  - The 8 types: SMR Reverb (Classic, Hall, Room, EMT), Stereo Tap Delay, Gated Reverb (classic nonlinear, panner, powerbox), Double Tracker (Double and Quad), Classic Chorus (Blue), Symphonic Chorus, Electric Flange (Ambient, Vintage, Wild) and 12 Stage Phaser. All 8 make sound.
  - Panels drawn after the desk's: all 15 effect types have the controls the guide pictures, in much the same places, with its printed numbers. Nameplates and drawings are original. Every control changes the sound. Touch a knob or value to put it on the touchscreen rotary; a switch moves on one step each time you touch it, and keys with their own lamps pick one setting each.
    - The gated reverb's attack, hold and release share 500 ms.
    - The multiband compressors draw their bands, the gain you set (white) and the gain right now (yellow), with the difference between them in red. Two bands show at a time; the arrow key shows the others.
    - The dynamic EQ draws how far each band may move as a line, and what it is doing now as a filled shape. **Thresh** and **Filter** choose which settings its band cards show.
    - The delay with note values (BBD) can be tapped on its panel, from a soft key or from Global Tap.
    - The subharmonic synth's Infra Bass makes 18 to 36 Hz, which can damage speakers. The panel says so, and it starts Off in the insert preset. An octave below this band's kick falls in that range, so the kick needs Infra Bass; the bass guitar doesn't.
- **Meters screen.** Laid out like the desk's: Overview, Inputs, FX, Mixes, USB/SD, Layers and Channel Meters. Overview shows every meter at once, and the Inputs, FX, Mixes and Layer keys open the larger pages. On the larger pages the scale runs from −40 to +10 dB with PK above, and when the meters don't all fit, a small picture of the whole row has a blue window you drag, or move with the arrow keys. Red beside a meter is gain reduction. The small light is the gate: a ring when it is closing the channel. The input meter source is Post Preamp, Post PEQ, Post Compressor or Post Delay, and the strip meters follow it. The mix meter source is Post Fader or Pre Fader. Channel Meters sets the level, color and intensity of each state of the one light per strip, with the guide's defaults. Screen readers hear the levels as text.
- **Scenes screen.** Laid out like the desk's, with the list on the left and the Recall and Modify keys on the right. There are 300 scene slots, shown as All Scenes or as the Cue List. Go recalls the selected scene and, with Auto Increment on, moves to the next one. While Confirm Scene Operations is on (it starts on), Go and Overwrite ask for a second press. Also here: Store New, Overwrite, Rename (the pencil), Delete, a Recall Filter for the scene, and Recall Defaults, which you hold.
  - Recall filters: a global filter and one per scene, on four pages (Input/FX, Grp/Aux, Main/Matrix and Other). The global filter wins. A page with a blocked item is marked in red and says so.
  - Channel Safes: a safe channel is left alone by every recall. Input 12 starts safe.
  - Cue List Editor: scenes on the left, cues on the right, and Add, Remove, Remove All, Up, Down and Renumber, with cue numbers to two decimal places.
  - Confirm Scene Operations: when on, Overwrite, Delete and Recall Defaults ask for a second press within 4 seconds.
  - Two starting scenes: 001 Band, and 002 Interval: talk only, which mutes the band and the effects except the vocal plate.

## What Phase 3a adds

- **Insert.** Every input and mix has an insert point: after the gate on inputs, before the FBA/GEQ on mixes. Send and return can be one of the 6 FX units (they pair up automatically) or an output socket, with operating level Digital, Analogue (+4 dBu) or −10 dBV, plus In/Out and Unassign. Nothing is patched until Apply; Cancel drops the change. An inserted FX unit's return channel goes quiet, and the unit's back panel shows where it is inserted. A socket return is silent, because nothing is plugged in.
- **FBA/GEQ.** Main LR, the 12 mixes and the 4 matrices each have one block, either a GEQ or the Feedback Assistant (FBA). You switch it from the Library (GEQ or FBA Reset) or SETUP > Config > FBA/GEQ.
  - GEQ: 28 faders on the screen, ±12 dB each, with an RTA behind them and In/Out. With RTA on, the loudest band turns red, gets an outline and is named in text. GEQ FADER FLIP puts the bands on the faders in two pages; with RTA on, each strip's light follows its band and Pk marks the loudest one.
  - FBA Detect page: detection on or off (at most 8 detectors at once), a Config pop-up that turns detectors on and off for every mix, Auto Apply Fixed or Live, Live Response, and Live Recovery (which can be Off).
  - FBA Adjust page: 16 filters, each marked ■ Fixed or ● Live, with width (Q 6 to 640), cut (0 to 18 dB), type and Remove, plus width and cut for all filters at once.
  - A **room feedback simulation** (off by default) makes the wedges and Main LR ring when the vocal mics are loud in them, so the detector has something to catch.
  - COPY, PASTE and RESET held with GEQ FADER FLIP copy, paste and reset the block.
- **Side chains and the Expander.** The gate and the compressor can be self keyed or keyed from another input, through an Off, HPF, BPF or LPF key filter, each with the datasheet's frequency range. The gate has an Expander type with a ratio.
- **Libraries.** LIBRARY opens a pop-up with the Channel library (the whole channel) or the Processing library (the block on screen: Preamp, Gate, PEQ, Compressor or FBA/GEQ). Each has Factory and User items, with Recall, Store New, Overwrite, Delete and Rename, and up to 128 user items. Channel recall can include the preamp and the name.
- **Matrices.** Matrices 1–4 are fed from Main LR and the 12 mixes. Each source and each matrix has a Matrix page on the Routing screen, where a send can be pre- or post-fade. Main LR feeds Matrix 1, "Stream", as a starting point.
- **AMM** (UTILITY screen): In/Out, and one strip per mono channel with On/Off, a priority fader (±15 dB) and a live gain bar. It listens only between 250 Hz and 5 kHz, so a kick drum or a hiss doesn't take the gain from a voice.
- **Gain Assist** (UTILITY screen): pick channels, then Auto Set listens to them all for 3 seconds and sets each preamp so it peaks near 0 dB on the meters. Auto Gain can be switched on for all of them together. The desk raises the gain slowly from 0 dB instead.
- **Touch.** A swipe scrolls, even when it starts on a knob, a fader, the EQ graph or a press-and-hold key such as TALK or a soft key. Tap a knob or fader for a bar with − and + buttons, Reset and Done, or hold it for a moment and then drag. Hold an EQ point to drag it.
- **Talkback** (SETUP > Audio, and the TALK key): 48V, gain, HPF, trim, a meter, a key for each mix and matrix, and Momentary + Latch (a quick press latches, holding talks only while held). It works with a pointer or the keyboard.
- **Signal generator** (SETUP > Audio > SigGen): Sine, White, Pink or Band Pass noise, frequency, level, mute, a meter, and a key for each mix and matrix. It starts muted and sent nowhere. Talkback has priority over it.
- **Scenes.** The Phase 3a recall filters now work: input AMM and insert, and each mix type's insert, FBA/GEQ and matrix sends. The Global Filter blocks FBA/GEQ by default, and a recall keeps the Live FBA filters that are on the mix now.

## What Phase 3b adds

- **I/O screen.** Laid out like the desk's: one key per channel or output socket, showing what it is patched to, with a stripe in the channel type's color. Touch a key to choose a source in a pop-up, then Apply.
  - Inputs: Local 1–16, ST1 and ST2, USB, SLink, talkback or the signal generator, Dante on the Qu-5D, or Unassign. What you patch is what the channel hears: move the kick to Local 2 and it plays the snare. Two channels on one socket share its preamp, and both say so.
  - Outputs: Local, SLink, ME (40 channels), USB and, on the Qu-5D, Dante.
  - **+1** patches the next channel to the next socket. **Quick Patch** patches a whole type in order, or goes back to the default. The LIBRARY key opens the Input Channel Patch Library.
  - Pick the model, Qu-5 or Qu-5D, under the keys. That switch belongs to the simulator, not the desk.
- **SETUP screen.** Six tabs in the desk's order.
  - **Audio:** PAFL (Sel Follow PAFL, PAFL Follow Mix, input override, the input source point, PFL trim, a monitor delay up to 682 ms, and the Listen bus with its level). The input source point changes what you hear: Post Preamp plays the channel before its EQ. Listen Fader Control gives the mix strip's fader to the Listen level, and the LR key lights red while it does. Also here: Talkback, SigGen, and Sync & USB (the clock source, the AES output rate, the USB mode and rate; a clock with no signal shows a cross).
  - **Surface:** Soft Keys (what each of the 8 does: mute groups, channel and DCA mute and PAFL, DCA spill, mix select, scene recall and stepping, AMM, MIDI and MMC, PAFL clear and more), Footswitch (tip and ring, each Momentary, Latching or Soft Latch, with two on-screen pedals to try them) and Surface Pref (confirm scene operations, screens that follow SEL, and brightness).
  - **Config:** Input Stereo, Mix Stereo and Bus Config, applied with Apply, and FBA/GEQ. A paired mix key is grayed out and says which mix it's paired with.
  - **Network:** DHCP or a fixed address, mask, gateway and unit name. A malformed address is refused with a message.
  - **Users:** Admin plus 10 users, each with an active switch, a scene range, a user scene, and permissions on three pages with a library of presets. The simulator stores permissions but doesn't lock its own controls with them.
  - **Strip Assign:** touch a channel and then a strip, or drag it there with a mouse. Drag a strip out, or pick it up and press Remove, to empty it. Works on all four layers.
- **UTILITY screen.**
  - **General:** Diagnostics, Calibration (a walk-through of the five fader positions), MIDI (MMC transport keys, the channel and the NRPN fader law) and Add-ons.
  - **Data:** store, overwrite, rename and recall Shows (the whole desk), and copy scenes and libraries between the desk and the drive.
  - **USB Utility:** insert and format the SD card or the USB-A drive.
  - **Qu Drive:** stereo record and play with a clock and the 4 GB limit, and multitrack record and play with its track count set by the sample rate, both with meters.
- **Scenes.** The I/O and SETUP recall filters now work: the Local, SLink, ME, USB and Dante output patches, input stereo config, strip assign and the footswitch. Recall Defaults resets them too.

MIDI strips and remote apps are not part of this simulator. Nothing patched to SLink, ME, USB or Dante leaves the page.

## What Phase 4 adds: guided lessons

**Lessons** at the top of the page opens a panel at the bottom right of the desk. On a phone it becomes a drawer along the bottom. The lessons teach with the desk itself: each step reads the desk, so it ticks off as soon as you do it.

- **Learn** gives the steps one at a time. Each step has up to three hints: a nudge, then where the control is, then **Show me**, which moves focus to the control and outlines it. On a phone, Show me minimizes the drawer first so the control isn't covered. Steps you would hear also say what to listen for and what to look for, so the lesson works without sound too.
- **Challenge** gives only the goal. **Check my work** lists what is right and what isn't yet, and why. **Show the steps** switches to Learn.
- Starting a lesson sets up only the channels it uses and says what it changed. Finished lessons and the best gig score are saved on this device only (see Saved progress below); Reset desk doesn't clear them.
- Steps and results are announced to screen readers in the panel's status line. In lesson 1, once the gain has held for 2.5 seconds, the line also says whether the Kick is too hot or too quiet, once for each gain setting. Focus moves only when you start a lesson, go back to the list, close the panel or press Show me.

The lessons:

1. **First sound and gain.** Start the sound, select and PAFL the Kick, and set its gain so it peaks between −18 and −6 dBFS for 2.5 seconds without lighting Pk. A readout tells you where it sits.
2. **Clean up a vocal.** The Lead vox gets the lead vocal starting points from the Live Sound EQ SOP: the HPF in, a low-mid cut near 300–400 Hz, a presence lift near 4–4.5 kHz and a little HF shelf. The lesson links to the SOP.
3. **Build a wedge mix.** Put the faders on Wedge 1, give the Lead vox a strong send with the Backing vox and Keys under it, make the vocal sends pre-fade, PAFL the wedge and go back to LR.

4. **Ring out a wedge.** Put the Feedback Assistant on Wedge 1 with detection on and Auto apply Fixed, turn the room simulation on, and raise the Wedge 1 master until at least two rings are notched. Then turn detection and the room simulation off and go back to LR. Before anything rings, the setup says to turn your listening level down.
5. **Fix a patch, then mute the drums.** The setup patches the Backing vox to an empty socket. Find the problem by listening, patch it back to Local 10, put the four drum channels in MG1, and mute and unmute them with soft key 1.
6. **Scenes for a two-song set.** Store song 1, mute the Keys and store song 2 in a new slot, make the Talkback channel safe, then recall song 1 and hear the Keys come back. Scenes you stored before are kept.

## What Phase 5 adds: add-ons

On the desk, Allen & Heath sells optional add-ons. You buy each one for a single desk and switch it on with a 16-character key under UTILITY > General > Add-Ons. The extra compressor and GEQ models are then recalled from the Factory library. This simulator follows that layout. It doesn't imitate buying or key entry: each add-on has an on/off switch that only tries it here, and all of them start on. **Stock desk (all off)** shows the desk as it ships.

The simulator uses generic names. The desk names below come from Allen & Heath's Qu add-ons page, to show which add-on each one stands in for. They are Allen & Heath's product names, and this simulator is not endorsed by them.

| In the simulator | Stands in for (on the desk) | Where |
|---|---|---|
| Valve preamp stage | Tube Stage Preamp | Input Source tab (+ Add Tube Stage) |
| FET limiter, vintage and modern | Peak Limiter 76 | Comp library |
| VCA RMS compressor, tight | 16T Compressor Limiter | Comp library |
| VCA RMS compressor, classic | 16VU Compressor Limiter | Comp library |
| Transistor array compressor | Mighty Compressor | Comp library |
| Optical compressor | Opto Compressor | Comp library |
| Optical leveling amp with tube | OptTronik Compressor | Comp library |
| Bus compressor | Bus Compressor | Comp library |
| Proportional-Q GEQ | Proportional Q GEQ | FBA/GEQ library (mixes and Main LR) |
| Hybrid GEQ | Hybrid GEQ | FBA/GEQ library |
| Low-interaction GEQ | DiGi GEQ | FBA/GEQ library |
| 3-band multiband compressor | MultiBD3 Multiband Compressor | FX library (insert it) |
| 4-band multiband compressor | MultiBD4 Multiband Compressor | FX library (insert it) |
| 4-band dynamic EQ | DynEQ4 Dynamic EQ | FX library (insert it) |
| De-esser | De-Esser | FX library (insert it) |
| Analog-style delay (BBD) | Bucket Brigade Delay | FX library |
| Tape echo | Echo Tape Delay | FX library |
| Subharmonic synth | Hypabass Subharmonic Synthesiser | FX library |
| Dante 32×32 upgrade | Dante 32x32 Upgrade | I/O screen, Qu-5D only |

- The Comp tab names the model in use and has **Change model…**, which opens the Factory library.
  - The FET limiters step their ratio (4, 8, 12, 20:1 and All buttons), attack and release.
  - The bus compressor steps its ratio (2, 4, 10:1), attack and release, and has an Auto release.
  - The optical models have Threshold, Gain and a Compress/Limit mode, with a release that follows the music.
- If you switch off an add-on that a channel is using, that channel plays as the standard processing, and the screen says so. The library tags the item "Add-on off" and won't recall it.
- **FX add-ons (Phase 5b)** are FX unit types, recalled from the FX library. The dynamics ones (multiband, dynamic EQ, de-esser) and the subharmonic synth are meant to be inserted on a channel from its Insert tab, and the dynamics ones show their live gain reduction. If one of these add-ons is switched off, an inserted unit passes its signal straight through and a send-fed unit goes silent.
- **Dante 32×32 upgrade (Phase 5b):** on the Qu-5D it doubles the Dante patch lists, the quick patch and the Dante outputs from 16 to 32. Without it, a channel left on Dante 17–32 is listed as needing the upgrade. Dante carries no sound in this simulator.

## What Phase 6 adds: gig mode

A timed virtual show, opened from **Lessons > Gig mode**. It is a challenge that uses everything the lessons teach.

- **How it plays.** Starting a gig puts the desk back to the starting mix, then the band plays and 5 problems come up one at a time, drawn from 7. Each is something a real engineer meets, with a stage report in plain words. You find it, fix it with the real controls and the show moves on. Sound must be on; if it stops, the gig pauses.
- **The 7 problems.** The wedge starts ringing (the room simulation is switched on and Wedge 1 is run past the point where it rings); the lead vocal is muted; the kick clips at the preamp; the singer has no send in her wedge; stage rumble on the vocal because the high-pass filter is out; the whole drum kit goes quiet because a mute group is on; the keys are buried at the bottom of the fader travel.
- **Pace.** Relaxed (90 seconds per problem, the default), Standard (45) or Tour (25). Pause any time, and the panel pauses the clock if you close it.
- **Scoring.** Up to 20 points a problem, 100 for a clean show: 20 for a fix in the first third of the time, 14 in the second, 8 in the last, 0 if time runs out. One hint per problem costs 4 points. A missed problem is repaired by the crew so the next song starts clean. The rating is Headliner (85 or more), Solid show (60 or more) or Good rehearsal.
- **Debrief.** Every problem with how fast it was fixed, the idea behind it and the lesson to revisit. The best score is saved on this device only (see Saved progress below).
- **Checks.** Each fix is judged from the desk's own state (a mute is off, a gain is back in range, the loop gain at every room resonance is under 0 dB), so the result doesn't depend on timing. The ring and the Pk light are also real: with sound on, the wedge rings and the kick lights Pk.
- **Access.** Everything in the gig panel is text as well as color; the time left is written out and the progress bar is decoration; announcements go to the same polite status line as the lessons, and the countdown is not announced.

## Panel layout

The desk is drawn from above, in the order shown in the user guide and photographs:

- **Top panel, left to right.** PREAMP, HPF, GATE and COMP over the four-band PEQ; soft keys 1 to 6 and PAN; the touchscreen; then LIBRARY, the main meter, TALK and the touchscreen rotary.
- **All 16 strips in view.** On a screen 1280 px wide or more, all 16 faders and the mix fader fit side by side, as on the desk. Below about 1700 px the strips narrow, and names may take two lines. Fader caps and keys stay at least 44 px. On smaller screens the row scrolls sideways.
- **On a phone or tablet.** Up to 950 px wide, a bar along the bottom jumps between the knobs, the touchscreen, the mix keys and the faders. It steps aside for the adjust bar and the lessons. Boxes and drop-downs use 16 px text, because an iPhone zooms the whole page when it focuses smaller text. If a call, a locked screen or another app pauses the sound, the page says so and a tap brings it back. On an iPhone, the page asks to play as media, so the silent switch shouldn't mute it.
- **In a background tab.** The band is planned further ahead, and notes missed while the tab slept are skipped instead of played all at once.
- **Faders.** VIEW, the hold keys, GEQ FADER FLIP and layers A to D are on the left. Then come 16 strips in groups of four, and the mix strip with LR at the top. Each strip runs display, MUTE, SEL, PAFL, lights, fader.
- **Right-hand edge.** Phones, FX 1 to 4, Mix 1 to 6, Mix 7 to 12, and soft keys 7 and 8.
- **Keys.** Each has its name printed above it. The shape follows the desk (square, oval or round). A lit key fills its light as well as changing color.
- **Smaller screens.** The same groups move into rows, and the strips scroll sideways.

The shading is made from the system's own color tokens. No logo, photo or panel artwork is copied.

## 3D view

**3D view**, at the top of the page, opens a drawing of the whole desk that turns, so you can see the top, sides and back.

- **Look, don't touch.** It shows the desk's live state (fader positions, lit keys, the selected channel's EQ, meters and channel lights) but works nothing. The front-on desk is where you mix, and stays the version for phones, keyboards and screen readers.
- **Turning it.** Six view buttons, Turn and Tilt sliders, and Smaller and Larger all work from the keyboard. You can also drag. On a touchscreen, drag sideways to turn; an up or down swipe still scrolls the page.
- **The back panel.** Every socket is labeled. Choose one from the list, or click it on the drawing, to read what it is for and what is patched to it now.
- **What is measured.** The outside size is the datasheet's, 440 × 476 × 213 mm including the controls. The body height without knobs (194 mm), the side profile and every position are measured from photographs, so they are close, not exact. Knob pointers stay upright and don't follow the settings. The approval marks and safety text on the real panel are left out.
- **Not shown.** The Qu-5D's Dante port, because its position isn't in the sources used. The ALT OUT A and B sockets are taken to be TRS outs 1 and 2 in the patch lists, which is an assumption.
- **How it's made.** CSS 3D and SVG in the page's own code: no 3D library, no photos, no logos. With reduced motion or Steady lights on, it moves between views without animating.

## Which keys latch and which are momentary

Checked against the Qu user guide (firmware 1.2). The guide doesn't describe every key; the ones marked † are this simulator's choice.

| Key | What it does |
|---|---|
| MUTE, PAFL, IN, GEQ FADER FLIP† | Latching: press for on, press again for off |
| SEL | Selects one channel. Pressing it again keeps it selected; PROCESSING or ROUTING, pressed again, deselects and shows Home |
| LR, MIX and FX keys | One at a time. Pressing a lit MIX or FX key returns to LR† |
| COPY, PASTE, RESET, ASSIGN, PRE FADE | Momentary: work while held. A quick press keeps one on for a single action†, for people who can't hold and press together |
| CH TO ALL MIX, VIEW | Hold to see it, let go to return. A quick press latches CH TO ALL MIX† and steps VIEW through the strip displays |
| TALK | Momentary while held. With Momentary + Latch on, a quick press toggles it |
| 48V, Recall Defaults | Touch and hold. Two presses also work† |
| Layer keys | One at a time. While a DCA is spilled they turn its pages, 15 members to a page |

- **Soft keys.** Mutes, PAFL, AMM, DCA spill and mute groups latch. TALK works like the TALK key. A MIDI note is on while its key is down. Scene, MIDI program, MMC and DAW keys act once and flash red once. Tap tempo keys flash at the tempo; above 150 BPM they flash on every second beat, so nothing flashes more than three times a second.
- **Spill On Sel.** Turning it off also ends the spill, as the guide says.
- **Footswitch.** Momentary follows the pedal; Latching and Soft Latch change on each press. In the simulator those two act the same, because its pedal buttons always spring back.
- **Interrupted presses.** If a press is cut short (a swipe takes over, the window loses focus or the surface locks), the key lets go and nothing latches. The talkback microphone can't be left open by accident.
- **Steady lights** (Sound and access) and the reduced motion setting stop all flashing. A tap key also gives its tempo in its name for screen readers.

## Key and screen colors

What lights, and in which color, follows the Qu user guide (firmware 1.2) and photographs of the desk:

- **Keys.** SEL is ringed teal and lights green. PAFL lights yellow, MUTE and mute groups red, LR, aux and FX mix keys blue, and group mix keys magenta. The open layer, the open screen's key and every IN key are green. PASTE and RESET have a red ring, CH TO ALL MIX blue and LIBRARY purple. PROCESSING and ROUTING have a teal ring while a channel is selected. A soft key takes the color the guide's table gives its function, such as red for a mute group, green for talk and yellow for tap tempo.
- **Channel and mix badges.** Inputs and FX returns are green, aux mixes and FX sends blue, groups and matrices magenta, Main LR yellow and DCAs red. The bar also shows the next scene.
- **Touchscreen.** In and On buttons are green, the open tab and assigned sends blue, Pre green and Post magenta, and blocked filter items red. The value on the touchscreen rotary has a yellow outline and the selected list row is amber.
- **Touchscreen frame.** Every screen shares the desk's frame: a badge at each end of the top bar with the channel's or mix's short name over its name, USB and SD marks, a tab bar with a blue line and icons, settings as a name over a value box with a bar for how far it is turned up, titled cards, and pop-ups over a dimmed page. The icons, nameplates and lettering are drawn for this simulator, and the desk's own artwork isn't copied.
- **EQ graph.** The PEQ curve is yellow and the HPF curve green. The bands are LF magenta, LM cyan, HM blue and HF red, each with its own share of the curve tinted. The selected band has a yellow ring.
- **Dynamics and feedback.** Threshold is green, depth red, ratio blue and make-up gain magenta. Gain reduction is red. Fixed feedback filters are blue squares and Live ones green circles; the selected one turns orange.
- **Level scale.** Meters, thresholds and level readings use Allen & Heath's own scale, where 0 dB is −18 dBFS (datasheet). Underneath, levels are digital: the ceiling, 0 dBFS, is +18 on this scale, and nothing reads above it. The simulator doesn't add the harsh distortion a real clip makes; a limiter on the output keeps it safe to listen to.
- **Light meters.** Every strip, the master and the PAFL meter have the desk's 12 segments at the marks printed beside its main meter: Pk (−3 dBFS), +12, +6, +3, 0, −3, −6, −9, −12, −16, −20 and −40. Pk is red, +3 to +12 yellow and the rest green. The real desk has one light per strip that changes color. That light is here too, above the full meter, which is this simulator's addition. It uses the guide's default levels: orange above +12, orange-yellow above +3, green above −20, green-blue above −40, blue above −50.
- **Meters screen.** −40 to +10 dB, as in the guide, with a line at 0.
- **Thresholds.** Compressor −46 to +18 and gate −72 to +18, as in the datasheet. It gives them in dBu, and +18 dBu is 0 dBFS, so they line up with the meters.
- **Gain Assistant.** Auto Set aims for peaks at 0 dB on the meters, which is −18 dBFS. The guide says around 0 dB.
- **Other printed numbers.** The faders carry the panel's 10, 5, 0, 5, 10, 20, 30, 40 and ∞ at the spacing measured from a photograph, and move along that scale. The phones knob is marked 0 and 10, and gain reduction 0 to −30 dB.

FX sends and groups in the badges follow the same rule as their mix keys, which is an assumption. The exact shades are Signal Path's own `led-` tokens, close to the desk's but checked for contrast in all three themes. Every colored state also has text or a shape, and keys have a pressed state, so no one relies on color alone.

## Which figures are verified

These figures are verified against the user guide or the datasheet:

- The channel counts: 32 mono inputs and 3 stereo inputs (ST1, ST2, USB), 12 mixes (1–6 mono and pairable, 7–12 stereo), 4 FX sends, 6 FX returns, 4 matrices, 8 DCAs, 8 mute groups, and 16 + 1 faders on 4 layers.
- Preamp gain up to +60 dB, a fixed −20 dB pad on the TRS jack, and phantom power on the XLR only.
- Trim ±24 dB, PEQ gain ±15 dB, and GEQ ±12 dB.
- The LF/HF band types and the 8 stereo image modes.
- The parallel path, and that post-fade send level is the mix send plus the Main LR send.
- Direct-out source points, the PAFL behaviors, and Pk lighting at −3 dBFS.
- From the guide, for Phase 2: 6 FX units fed by 4 FX sends or a mix, 6 stereo FX returns with PEQ, the 8 FX types and their variants named above, Global Tap, an FX Library with factory and user presets, meters reading −40 to +10 dB with 0 dB at −18 dBFS and gain reduction to −30 dB, the four input meter source points, 300 scenes, All Scenes and Cue List modes, Auto Increment, global and per-scene recall filters with the global one taking precedence, Channel Safes, Confirm Scene Operations, and the Cue List Editor's actions.
- From the guide, for Phase 3a: where the insert sits on inputs and on mixes; insert sends and returns to an FX unit or a socket, matched automatically for an FX unit; the three operating levels; one FBA/GEQ block per mix, switched from the Library or the setup screen; the FBA's 16 filters, Fixed and Live, how each may replace the other, Detect and Adjust settings and the limit of 8 detectors; that scene recall ignores Live filters and the Global Filter blocks FBA/GEQ by default; the COPY, PASTE and RESET shortcuts with GEQ FADER FLIP; gate, expander and compressor side chains with an Off, HPF, BPF or LPF filter; 4 matrices fed from Main LR, groups and auxes; AMM with per-channel On and priority; talkback assigns and Momentary + latch; the signal generator's four types; talkback's priority over the generator; and the Library actions, the 128-item user limit and what channel recall includes.
- From the guide, for Phase 3b: socket patching for inputs and outputs, with SLink, USB and the Qu-5D's 16 × 16 Dante port; the input patch library; soft key types; footswitch tip and ring, each Momentary, Latching or Soft Latch; strip assign to layers A–D; stereo pairs set in mixer config, with input stereo, mix stereo and soft keys blocked by the Global Filter by default; Internal, SLink and Dante clock sources; Stereo or Multitrack USB; Admin plus 10 users with passwords and permissions; DHCP or a fixed address; Qu Drive stereo and multitrack record and play, 16 tracks at 96 kHz or 32 at 48 kHz, each file up to 4 GB; Shows; and the MIDI channel.
- Delay units, 96 kHz and the −20 to +40 °C temperature range.
- From the datasheet: preamp 0 to +60 dB in 1 dB steps; HPF 20 Hz–2 kHz at 12, 18 or 24 dB/oct; gate threshold −72 to +18 dBu, depth 0–60 dB, attack 50 µs–300 ms, hold 10 ms–5 s, release 10 ms–1 s; PEQ 20 Hz–20 kHz, ±15 dB, width 1.5 to 1/9 octave; compressor threshold −46 to +18 dBu, attack 30 µs–300 ms, release 50 ms–2 s, makeup up to +18 dB; parallel dry and wet −∞ to 0 dB; input delay up to 341 ms and mix delay up to 682 ms; 8 soft keys; a dual 12-segment main meter that follows PAFL; a GEQ with 28 constant third-octave bands from 31 Hz to 16 kHz; FBA cut 0 to 18 dB, with filters from Q 6 to Q 640 set by hand and Q 18 to 116 when automatic; gate and compressor side chain filters (HPF 20 Hz–5 kHz, BPF 120 Hz–10 kHz with a Q of 1, LPF 120 Hz–20 kHz); AMM priority ±15 dB and its 250 Hz to 5 kHz listening range; PFL trim 0 to −24 dB and PAFL delay up to 682 ms; and the talkback HPF, 20 Hz to 20 kHz at 12 dB/oct.

Not simulated: MIDI strips and the remote apps.

These are illustrative, because neither document states them, or the browser cannot match them:

- Default settings.
- Each FX type's settings, their ranges and the preset names. The sound of each effect is a simple browser model, not the desk's algorithm.
- On the FX panels, the guide prints some ranges and the simulator keeps them. On the first four these are the delay's filters, Slope, Feedback and Width; and the gated reverb's filters, predelay, diffusion and 500 ms limit. The rest are the simulator's own: every range on the reverb and the double tracker, and the delay times. So are the names Low cut, High cut and Link L/R, which the delay shows as symbols; the values under the knobs; what HF Slope, diffusion, Scatter and Slope do to the sound; and where the model is chosen on the reverb. The reverb's Page button is left out because the guide doesn't say what it opens.
- On the other eleven FX panels:
  - Kept from the guide: the phaser's stages, Rate, Resonance, Depth and Offset scales; the de-esser's 3k to 8k, its reduction lights and its slow, medium and fast; the BBD's filter, damping and Level scales; ±15 on the tape echo's Input Gain and Echo Volume and its 7 modes; 63 to 170 Hz, 40 Hz and the light scale on the subharmonic synth; and the note values the guide pictures.
  - The simulator's own: every other range, all preset settings, the values under the knobs, and the names Sine, Peaks, Dips and Triangle for the four sweep shapes, which the desk shows only as pictures. Pictured but not explained, so our reading: **Manual** on the flanger and phaser stops the sweep; **Link** moves Thres, Gain and Ratio in every band together, and **Rel** keeps the differences between bands; **Auto Punch** and **Slow Auto** choose the attack and release; **Cascade** makes each dynamic EQ band listen after the bands before it; which tape heads each echo mode uses; the third damping position on the BBD as a cut; and what Lost Fundamental and the LF Input scale do.
  - Left out: parts of a panel that carry no setting, such as screws, power lights and handwriting.
- The mix meter source choices (Post Fader or Pre Fader).
- The starting scenes, FX sends and FX return levels.
- The browser's compressor caps release at 1 second, so longer settings act as 1 second. The 18 dB/oct HPF is built from a second-order and a first-order filter.
- The default strip layout, the exact sizes and spacing of the panel, and the values under each knob, which the real desk shows on its screen instead.
- In this simulator every pre-fade send is taken after delay, whatever source point is chosen.
- FX returns appear on the strips even when nothing is routed to them.
- A cue placed between two others gets a number halfway between them, such as 1.50. The guide says only that it's "a number between the two".
- Go asks for a second press. The guide says recalls are confirmed but not whether a soft key or a user login asks too, so here those recall at once.
- Phase 3a: the room resonances, how fast they ring, the detector's timing, and the 6 dB first cut and 3 dB steps of the FBA, whose automatic filters always start at Q 18; how long the RTA holds its loudest band (0.4 seconds); the AMM's −30 dB floor and smoothing; the factory library item names other than GEQ, FBA Reset and Tube Stage; the expander's ratio range; the talkback "voice", a synthesized tone pattern; and the 400 ms boundary between a quick press and a hold on TALK.
- Phase 3b: how many SLink channels are offered (32); the default input patch (Ip1–16 on Local 1–16, Ip17–32 on USB 17–32) and the default output patch; the factory permission presets; the address the desk takes when DHCP finds no server; the drive and SD sizes, the file names and the three sample recordings; how much brightness changes; and the firmware details.
- Phase 3b, simplified: Users show what a user may do but don't lock the screens, and no real password is ever asked for. Playback from the drive is silent, and only Local 1–11, talkback and the signal generator carry sound when patched. A matrix stereo pair changes labels only, so matrix sends have no pan.
- Phase 4a: every accepted range in the lessons is a starting point, not a rule: the −18 to −6 dBFS gain window and its 2.5 seconds, the 80–150 Hz HPF, the tolerances around the EQ SOP's figures (cut 1.5–6 dB at 250–500 Hz, lift 1.5–5 dB at 2.5–6 kHz, HF 0.5–4 dB), the −10 to 0 dB lead send and the 3 dB gap under it. The EQ figures themselves are David Petry's, from the Live Sound EQ SOP.
- Phase 5a: how every add-on model sounds is illustrative, built from the add-on descriptions and general engineering practice, not measured from the desk: the ratio, attack and release steps, the saturation amounts, the classic VCA's low-mid lift, the optical and Auto release timing, and the GEQ models' Q curves. The Tube Stage has the desk's 6 mode names, but how much drive each one adds is this simulator's own. So is how Auto Gain works: it turns the preamp down 1 to 6 dB at a time while the input is within 3 dB of clipping, and never turns it back up. The panels of the add-on compressors and GEQs are drawn for this simulator, not copied.
- Phase 6: the ranges that count as fixed (the gain within about −14 to +8 dB of the starting kick gain, the keys between −20 and +3 dB, a send between −20 and +8 dB, a high-pass filter of 70 to 200 Hz), the time limits and the point values are teaching choices, not rules from the guide.
- Phase 5b: the FX add-ons are simple Web Audio sketches of each kind of effect, not the desk's algorithms. Their controls follow the guide's pictures; ranges the guide doesn't print, and the preset names, are the simulator's own. The multiband crossovers add back up flat within about half a dB. The dynamic EQ, the de-esser and the subharmonic synth's pitch tracking run at control rate (every 15–25 ms), so they react more slowly than the desk.
- The Ducker. The datasheet lists Ducker mode for input and mix compressors, but neither it nor the firmware 1.2 guide says what its controls are. They follow Allen & Heath's published description for its SQ mixers: recalled from the Compressor Library, driven by the side chain, threshold −72 to +18, depth 0–60 dB, attack 50 µs–300 ms, hold 10 ms–5 s, release 10 ms–1 s. The page layout, the graph and the starting values (threshold −18, depth 20 dB, 10 ms, 500 ms, 500 ms) are this simulator's own.
- A compressor keyed from another channel, or through a key filter, runs at control rate (every 8 ms) in the browser, so its fastest attacks are slower than on the desk. Only inputs 1–12 carry sound, so only they are offered as key sources.

## Do and Don't

- Do: keep every state readable as text or shape as well as color. Keys use `aria-pressed` and an LED shape; peaks read "Pk" with an arrow and "PEAK".
- Do: when the desk's firmware changes, check the figures above against the new guide and update `verified` in `entry.json`.
- Don't: add the maker's logo, panel artwork or screenshots, or present the illustrative ranges as the desk's own.
- Don't: start sound without a user action, or remove the safety limiter.

## Saved progress

- **What is kept.** Which lessons you have finished in Learn and Challenge, and your best gig score. Nothing else: no desk settings, scenes or audio.
- **Where.** In this browser's local storage under one key (`signal-path.qu5.progress.v1`), on this device only. There is no account, no server and nothing is sent anywhere. A different browser or device starts at zero.
- **Safe to read back.** Stored data is checked field by field when the page loads, so a damaged or hand-edited entry is ignored instead of breaking the page, and a gig best is held between 0 and 100.
- **If the browser blocks storage** (private windows, some settings), nothing crashes. Progress still counts for the visit, and the picker says it will not be kept.
- **Two tabs open.** Each save adds to what the other tab saved instead of overwriting it.
- **Reset progress.** In the Lessons picker, behind a two-step confirm ("Yes, clear it" or "Keep it"). It clears the saved copy and the screen together and announces that it did.
- **Completion page.** A list of every lesson (learned, challenge passed or not done yet) and the best gig score, with today's date. Print gives a clean sheet: only the completion page, as dark text on white whichever theme is on. It says it comes from an unofficial training simulator and is not a qualification.
- **Tested.** Saving after each completion, restoring after a reload, a worse gig keeping the best, reset (kept and cleared), five kinds of damaged storage, blocked storage, the print view, keyboard reach, and axe WCAG 2.1 AA in the three themes at 1440 and 390 px wide with no overflow and every button at least 44 px tall.

## What Phase 7 adds: sound and access

Open **Sound and access** at the top of the page. These settings change how you use the page, not the desk, so Reset desk and scenes leave them alone. They are kept in this browser only (`signal-path.qu5.access.v1`) and all start off.

- **Captions.** Three fixed lines that stay in view: what you hear (main mix or PAFL, and how loud), warnings, and the selected channel's gate. Warnings are feedback with its rough pitch, peaks above -3 dBFS, and gate chatter. A warning shows at once and stays at least 2.5 seconds; the other lines change at most every 2 seconds, so nothing flickers. The panel keeps the last 8 warnings. Captions are not announced to screen readers, which would talk over the music; the Desk summary has the same facts.
- **Gate chatter** means the gate reopened within 60 ms of closing, three or more times in two seconds. Measured with the built-in band, with every gate at its starting threshold, a gate reopens that fast at most once in two seconds, while a threshold at the note's own level with no hold gives bursts of 3 to 20 ms.
- **Mono audio.** Adds left and right equally into both ears, after the desk's own meters, so the desk does not change.
- **Desk summary.** The state of the desk in a few sentences: what is playing, warnings, main level, layer, the selected channel and what is muted. Focus moves to it so it can be read at any pace. **Read aloud** appears when the device has its own English voice; voices that need a server are never used.
- **Keyboard shortcuts.** S sound, 1 to 4 layers, N and B next and previous channel, M mute, P PAFL, D desk summary, C captions, L lessons. Off by default, because single keys can clash with voice control (WCAG 2.1.4). They pause in text boxes and lists, and the locked desk ignores the keys that change it.
- **Limits.** Loudness words, the feedback pitch words and the chatter rule are this simulator's own, not Allen & Heath's. Text sizes are set in pixels, so use browser zoom for larger text; the layout holds at 400% zoom. The browser's separate font-size setting has no effect.

## From the Live Sound EQ SOP

Each channel in the [Live Sound EQ SOP](https://davidpetry-cloud.github.io/live-sound-eq-sop/) can open here with its starting point loaded.

- **What the link carries.** After the `#`, which browsers never send to a server: `sop` (channel ID), `st` (attested, proposed, expired or rejected), `hpf` (in or out), `lf`, `lm`, `hm`, `hf` (gains, -15 to 15 dB), `lmf` (35 to 1000 Hz) and `hmf` (500 to 15000 Hz).
- **What is accepted.** The ID and status must be in fixed lists in the page, and every number must be in range. One bad value refuses the whole link and the desk is not changed. Names come from the page's own list, so text in an address is never shown.
- **What it does not prove.** Anyone can write a link, so the page reports the status as what the link says and points to the SOP for the record. It never says a person signed off the numbers.
- **What it sets.** On one strip: the high-pass filter at 80 Hz, 12 dB per octave; shelves at 80 Hz and 12 kHz; bells 0.79 octave wide (the WZ3's Q of 1.8). The gate and compressor go out, because the SOP has no settings for them. Nothing plays until Start sound is pressed.
- **What you hear.** Where the band plays the instrument, the settings go on that strip. Otherwise the nearest sound stands in and the page says so. Playback and DJ rig channels go to the USB strip, which is silent here.
- **New SOP channels** need an entry in `SOPCH` here and on the MixWizard WZ4 page; until then their link is refused.
