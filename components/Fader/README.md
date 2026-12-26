# Fader

A vertical level fader from −∞ to +10 dB with a 0 dB unity mark. Operate it by pointer (drag the cap or click the track), by keyboard (arrows ±0.5 dB, Shift+arrows or PageUp/PageDown ±3 dB, Home = −∞, End = +10), by typing into the readout (accepts "−6.5", "-6.5" or "-inf"), or by double-clicking for 0 dB. It is an ARIA slider with spoken values like "−6.5 decibels".

Consumer provides: `label` (the channel name, used as the accessible name); `value` + `onChange` to control it, or `defaultValue` (default 0) to let it manage itself; optional `min` (−60 stands for −∞) and `max`.

To match a real desk whose marks are not evenly spaced, pass `scale`: pairs of [dB, place], from the bottom (0) to the top (1). The marks, drag and click then follow it. Its numbers print without signs, as on a desk panel; the readout and the spoken value keep theirs.

- Do: keep the typed readout; it is the precise path for everyone, including switch and voice users.
- Don't: scale the fader with CSS transforms; keep the 44px cap.

On touch, a swipe that starts on it scrolls the page. A tap opens a bar with − and + buttons, Reset where there is a default, and Done; holding for a moment and then dragging moves it. A page that draws its own control gets the same behaviour from `SignalPath.useTouch` and `SignalPath.AdjustBar`.
