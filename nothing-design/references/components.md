# Components

Class names refer to `assets/nothing.css`. On other platforms keep the anatomy and states.
Use native elements first: `button`, `input`, `dialog`, `meter` semantics come for free.
Every control needs default, hover, pressed, focus and disabled states.

## Buttons `.nd-btn`

- Primary: solid text-strong with bg-coloured text. One per view. Secondary: 1px outline.
  Quiet: text only. Round `.nd-btn--round`: icon, 48px or larger.
- Sentence case, Geist 500, 16px, 48px high. Store edition: 12px mono capitals, 6px radius.
- Danger: outline and text in red, filled red only in the final confirmation.
- Hover changes tone, press moves to the raised tone. No scale, no lift.
- Busy: keep the width and label, add `aria-busy`, show a stepped dot indicator.

## Switch `.nd-switch`

Real `<input type="checkbox" role="switch">`. The knob moves, the track fills. Red only if
"on" means live or recording. Settings apply at once, without a Save button.

## Segmented control `.nd-segments`

Radio group of 2-4 options with short labels; the selected one inverts. For more options
use a list or select. For views of a page use tabs with arrow-key support.

## Quick tile `.nd-tile`

The signature Nothing part: a toggle that shows its state.
- 1x1 circle: icon only, named. 2x1 pill: icon, name, current value ("Wi-Fi", "Home 5G").
- On = inverted. Off = surface. Use `<button aria-pressed>`.
- A tile that opens something is a link and never looks "on".

## Text field `.nd-field`

Visible label above, 12px radius, outline colour at rest, text-strong when focused. Error:
`aria-invalid`, message below that names the fix, red text plus icon. Do not use the
placeholder as a label. Input text stays 16px or more, so iOS does not zoom.

## Rows `.nd-row`

Label left, value right, at least 56px high. Divide long uniform lists with hairlines, short
groups with space. A row that navigates has a chevron and is one link. Truncate the label
only after wrapping to two lines.

## Table

Text left, numbers right, tabular. Muted 12px header, hairline rows, no stripes. Keep units
in the header. On phones, turn it into rows or scroll it inside its own container.

## Segmented meter `.nd-meter`

Discrete blocks with 2-3px gaps, 10-30 segments. Fill whole segments only: round the value
to a segment, print the exact number beside it. Use `role="meter"` with
`aria-valuenow/min/max` and a label. Over the limit: segments past the limit turn red and
the text says by how much.

## Dial

Ticks around a circle, the current position as a dot or a longer tick, value in the centre.
Good for one bounded quantity: temperature, volume, timer. If it can be set, back it with
`<input type="range">` or `role="slider"` with arrow keys.

## Glyph matrix `<glyph-matrix>`

Load `assets/glyph-matrix.js` with a plain `<script src>`, or import it in a bundler.
Circular LED grid, 25x25 or 13x13. Best for level, countdown, progress, a small symbol.
- `<glyph-matrix size="25" progress="0.6" label="60 % charged">`
- `<glyph-matrix size="25" text="42" label="42 minutes">` for digits, `:`, `-` and `%`
- `el.draw((x, y, n) => 0..1)` for anything else, called once per LED
- `el.bitmap(["010", "111", "010"])` centres rows of brightness digits 0-9

Unlit LEDs stay faintly visible, which is what makes it look like hardware. Allow 120px or
more for 25x25. One per view. It never animates by itself: call `draw` at 10-20 fps while
data changes, and stop when hidden or under reduced motion.

## Charts

- Line 1.5-2px, or columns built of dots or blocks where one unit means a stated amount.
- Label lines directly, 3-4 gridlines at most, no area fill.
- Highlight one point, today or the peak, by lightness. Mark a threshold with a dashed line.
- Give the takeaway in text above the chart and provide the values in a table or labels.

## Overlays

- Dialog: `<dialog>` with `showModal()`, surface, outline, 24px radius, scrim at 60-70%.
  Name the action in the button ("Delete recording"), not "OK".
- Sheet: phones only, handle plus a visible close button.
- Menu: raised surface, outline, 48px items, check mark for the selected one.
- OS 5: these use `.nd-frost`.

## Feedback

- Put the result where the action happened: the button reads "Saved" for 2 seconds, with a
  `role="status"` region. Use a snackbar only when the source is gone, for example undo
  after delete.
- Loading: under 300ms show nothing. Then a stepped indicator with a verb, or segments if
  progress is known. Keep the space reserved so nothing jumps.
- Empty: one sentence on what will appear here and one action. No artwork needed.
- Error: what happened, what is safe, what to do. Offer retry. No codes unless support needs them.
- Offline or stale: keep the last values and state their time.
