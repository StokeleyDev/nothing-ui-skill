# Patterns

Starting points, not templates. Change the arrangement to fit the content.

## Choosing the moment

| The screen is about | Primary | Nothing moment |
|---|---|---|
| One live quantity (timer, speed, battery) | Huge dot numeral | The numeral itself |
| A process (charging, upload, workout) | Value with segmented meter | The meter or a glyph matrix |
| A state (locked, recording, connected) | Large control | Circular control, or the red dot |
| Many items (files, messages, orders) | The list | One dot count, or nothing |
| Reading or writing | The text | None, or a small glyph at the end |
| A product | Photograph or render | Dot-matrix product name |

## Screens

**Dashboard.** Lead tile 2x2 with the number that prompts action, then tiles of different
form: a toggle, a trend, a short list. Do not give each metric the same card. 5-7 tiles at
most before a scroll. State the period once, at the top.

**Instrument** (player, recorder, timer, thermostat). Primary in the upper half, controls in
thumb reach, history below or in a second pane. Controls keep their place in every state.

**Home or widget board.** 2-column tile grid on phones, circles and pills mixed. Every widget
answers a question or performs an action without opening the app.

**Settings.** Plain rows in groups with sentence-case headings. Quick tiles for the 2-4 most
used switches. No dot-matrix beyond the title, if there.

**Lists and detail.** Dense rows, strong first line, muted second. On desktop, list and
detail side by side. Selected row: raised surface and a mark.

**Onboarding, sign-in.** One question per screen, left-aligned, primary button at the
bottom. Emptiness is the style here.

**Landing page (Store).** Full-bleed product image, dot-matrix name, one line, one button.
Then alternate image bands with specific claims and real specs. Avoid the
three-icon-card row, logo strip and testimonial carousel unless the content exists. If no
imagery exists, show the actual product UI; do not fake a photo with CSS shapes.

**Data report.** Finding as the headline, chart as evidence, table for reference. Print
sizes and light theme matter more than dark.

**Terminal UI.** Default background, bold and dim for hierarchy, `●○` and block characters
for meters, red only for live or failure. Respect `NO_COLOR`.

**Slides, posters.** One idea each. The dot-matrix word or number takes half the canvas, the
remaining text is small and at an edge.

## Responsive

- Phone: one column of tiles, two at most. Primary first, controls at the bottom.
- Desktop: add a pane or whitespace. Do not stretch tiles into wide empty bars.
- Pointer and keyboard users get visible shortcuts where the action repeats.

## Copy

Short, literal, slightly dry. "Recording", not "Capturing your brilliance". Sentence case.
No exclamation marks or system roleplay. Buttons say what happens. Write in the user's
language and typography: Russian uses « », an en or em dash with spaces, and ё if the
product does.

## Restyling an existing product

1. Map its tokens to this palette; keep names if other code depends on them.
2. Remove: shadows, gradients, extra hues, redundant boxes and dividers.
3. Fix hierarchy: enlarge the primary, quiet the rest.
4. Change controls and shape. Then add the one moment.
5. Keep behaviour, routes, copy meaning, analytics hooks and test ids. Report anything you
   could not carry over, such as a brand colour with a legal or product meaning.
