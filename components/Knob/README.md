# Knob

A 56px rotary control with a value arc and a typed readout. Drag up or down (Shift for fine), use arrow keys (step), Shift+arrows or PageUp/PageDown (a tenth of the range), Home and End, or type a value; double-click resets to the default. It is an ARIA slider with spoken values like "34 dB".

Consumer provides: `label` (visible, and the accessible name unless `aria-label` is given); `min`, `max`, `step`; `unit` ("dB", "Hz"); `signed` for pan-style values; `value` + `onChange` or `defaultValue`.

- Do: use a knob for trim-like values (gain, pan, filter frequency); use a Fader for channel level.
- Don't: omit the unit, or show a value without the readout.

On touch, a swipe that starts on it scrolls the page. A tap opens a bar with − and + buttons, Reset where there is a default, and Done; holding for a moment and then dragging moves it. A page that draws its own control gets the same behaviour from `SignalPath.useTouch` and `SignalPath.AdjustBar`.
