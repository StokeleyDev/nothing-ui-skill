---
name: nothing-design
description: >-
  Designs, builds, restyles and reviews interfaces in the visual language of Nothing
  (Nothing Phone, Nothing OS, Glyph Matrix): monochrome, dot-matrix, instrument-like.
  Use only when the user explicitly asks for it, e.g. "Nothing style", "Nothing design",
  "Nothing OS look", "like Nothing Phone", "/nothing-design", "в стиле Nothing",
  "дизайн как у Nothing Phone". Covers web, React/Tailwind, Jetpack Compose, SwiftUI and
  Glyph Matrix toys, including Cyrillic interfaces. Do not use for generic UI or design
  requests that never mention Nothing.
metadata:
  version: "4.4.0"
---

# Nothing Design

Build interfaces that feel like a well-made instrument: quiet, exact, a little playful.
All paths below are relative to this file's folder.

## Workflow

1. **Read the situation.** If the project already has UI, find its framework, tokens and
   components first, and restyle through them. Do not add a second styling system.
2. **Pick an edition** (next section). Take it from the request; otherwise use Classic.
   Support dark and light unless told otherwise. Do not stop to ask about either: state
   the choice in one line and continue.
3. **Check the script of the copy.** Cyrillic, Greek or any non-Latin text changes the
   fonts. Doto, Space Grotesk and Space Mono have **no Cyrillic**. See
   [foundations](references/foundations.md#type). For Russian copy also read
   [russian](references/russian.md): short terms and how to make text fit.
4. **Write the screen's sentence** before code: "The user comes here to ___, so the first
   thing they see is ___, and the one Nothing moment is ___." If you cannot fill it in,
   the design is not ready.
5. **Build** from [assets/nothing.css](assets/nothing.css) on the web (copy it in, or map
   its tokens), or from [platforms](references/platforms.md) elsewhere. Read
   [components](references/components.md) for the parts you use and
   [patterns](references/patterns.md) for the screen type.
   Derive the layout from the sentence in step 4. Open an example only to check finish or
   markup. If your page has the same blocks in the same order as an example, change the
   arrangement, unless the task really is that screen.
6. **Verify** with the gate at the end. Fix what fails before you present it.

For a **review**, skip building: run the gate on the existing UI and report findings in
order of impact, each with its location and the fix.

## Editions

| | Classic (default) | OS 5 | Store |
|---|---|---|---|
| Reference | Nothing OS 1-4, widgets | Nothing OS 5.0 | nothing.tech |
| Fits | Apps, dashboards, widgets, tools | Layered, personal or content-rich apps | Landing and product pages |
| Surfaces | Flat, separated by tone | Frosted translucent layers above content | White canvas, hairlines |
| Dot-matrix | One hero moment per screen | Rarer: one numeral or one glyph | Product names only |
| Colour | Mono plus red signal | Mono plus one hue taken from user content | Mono; photography brings the colour |
| Shape | Circles, pills, 16-28px tiles | Same | 6px controls, 8px cards, 0px photos |

Do not mix editions on one screen. On the web, set `data-edition="os5"` or
`data-edition="store"` on the root; Classic needs nothing. Store is a light design: add
`data-theme="light"` unless the user asks for dark.

## The laws

1. **One primary.** One element wins at a squint. Make it far larger than feels safe
   (at least 3x body size) and leave it unboxed or alone in its tile.
2. **One Nothing moment.** A dot-matrix numeral, a glyph, a circular control or a live red
   dot: choose one per view. It must carry information. Dots used as wallpaper everywhere
   are costume, not design.
3. **Monochrome does the work.** Rank by size, then space, then grey. Three readable greys
   at most.
4. **Red means now.** Recording, live, over the limit, destructive. One red element at a
   time. If nothing is happening now, the screen has no red.
5. **Controls look operable.** A switch is a switch, a dial has ticks, a pressed key looks
   pressed. Widgets are controls, not decoration.
6. **Show the real number.** Pair every bar, ring or glyph with its value and unit. Use
   believable content; never invent metrics to fill a grid.
7. **Mechanical motion.** Short, stepped or crisply eased, caused by the user or by data.
   No bounce, no ambient loops, no scroll theatre.
8. **Readability beats style.** Dot-matrix is never body text. Mono capitals are for short
   labels (up to about 3 words), never sentences.

## What gives it away as fake

These are the usual results of "make it Nothing". Replace them:

| Cliché | Do instead |
|---|---|
| Dot grid behind the whole page | Plain background; dots only where they encode something |
| Every label in mono capitals, with `[BRACKETS]` or `//` | Sentence-case sans for most text; mono for data and short labels |
| Row of identical stat cards | One lead tile plus smaller, differently shaped ones |
| Red buttons, red headings, red hover | Red only for a live or critical state |
| Fake telemetry: `SYS.OK`, `v2.4.1`, coordinates | Delete it, or show something true and useful |
| Tiny 10-11px grey text everywhere | 12px minimum, AA contrast |
| Doto for a Russian headline (silently falls back) | Handjet for words, Tick Dots for digits |
| Nothing's logo or name on someone else's product | The user's own brand; borrow the language, not the identity |

## Hard limits

- No drop shadows, glows, decorative gradients, emoji icons or illustrated mascots.
- Blur only in the OS 5 edition, only on a layer that floats over content, always with an
  opaque fallback.
- Text contrast at least 4.5:1 (3:1 from 24px, or 19px bold). Control outlines and
  meaningful graphics at least 3:1.
- Touch targets at least 44px on web and iOS, 48dp on Android. Keyboard focus always visible.
- Never signal state by colour alone. Honour reduced motion and reduced transparency.
- Ndot, NType 82 and Lettera Mono are proprietary. Use them only if the project already
  has licensed files; never fetch them.

## The gate

1. For web files, run the checker, where `<skill>` is this folder:
   `node <skill>/scripts/check.mjs <files or folders>`
   It finds missing Cyrillic glyphs, weak contrast, shadows, tiny text, lost focus rings
   and more. Fix every ERROR; judge each WARN. If Node is missing, check these by hand.
2. Render it and **look**: about 375px and 1280px wide, dark and light. No horizontal
   scroll, clipped text or fallback fonts.
3. Squint: is there one primary, and is it the thing in your sentence?
4. Count: Nothing moments (1), red elements (0 or 1), text sizes (about 4).
5. Cover the style: if all dots and red went away, would the layout still be good? If not,
   fix the layout, not the styling.
6. Exercise states that exist: empty, loading, error, long text, 200% zoom, keyboard only.

If you could not render or run something, say so. When you present, give the edition, the
fonts to load, and the Nothing moment in a sentence or two.

## Files

- [references/foundations.md](references/foundations.md): type and scripts, colour, space, shape, material, motion, icons, provenance
- [references/components.md](references/components.md): controls, data display, overlays, states
- [references/patterns.md](references/patterns.md): layouts per screen type, copy
- [references/russian.md](references/russian.md): short interface terms, shortening rules, plurals
- [references/platforms.md](references/platforms.md): web, Tailwind, Compose, SwiftUI, Glyph Matrix SDK
- [assets/nothing.css](assets/nothing.css): tokens and components, all editions, dark and light
- `assets/tick-dots.woff2`, `.ttf`: the dot-matrix digit font, original and free to ship
- [assets/glyph-matrix.js](assets/glyph-matrix.js): dependency-free `<glyph-matrix>` element
- `agents/openai.yaml`, `assets/icon.svg`: how the skill appears in Codex; not needed for design work
- Examples, one per kind of screen. They show the level of finish, **not a layout to reuse**:
  - [examples/recorder.html](examples/recorder.html): instrument, Classic, Russian
  - [examples/dashboard.html](examples/dashboard.html): tiles with actions, Classic
  - [examples/product.html](examples/product.html): landing page, Store
