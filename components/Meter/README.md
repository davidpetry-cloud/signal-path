# Meter

A 20-segment level meter from −60 to 0 dBFS in 3 dB steps. Cyan below −12, amber from −12 to −3, red above −3. Under it sit a peak-hold readout in dBFS and a latching **CLIP** button, filled when lit and outlined when not, so the state never depends on hue. It has `role="meter"` and announces clipping through a status region.

Consumer provides: `level` in dBFS, updated as often as the audio engine reports it (a number from −60 up to +6; above 0 the meter clips); `label` naming the channel ("Kick level"). Optional: `showScale={false}`.

- Do: let it update continuously. Under `prefers-reduced-motion` it still updates, but the peak stops falling and is held until reset.
- Don't: hide the numeric peak readout; the number is the truth and the color is the hint.
- Don't: reset the CLIP latch automatically. Only a person clears it.
