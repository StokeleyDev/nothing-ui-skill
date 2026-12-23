# Foundations

Values live in `assets/nothing.css`. This file explains how to choose between them.

## Type

| Role | Font | Scripts | Notes |
|---|---|---|---|
| Text and UI | **Geist** 400/500 | Latin, Cyrillic | Nothing OS 5.0's system typeface |
| Data, short labels | **Geist Mono** 400/500 | Latin, Cyrillic | Tabular by nature |
| Dot numerals | **Tick Dots**, bundled in `assets` | Digits and `: . , - − % ° /` | This skill's own font: 5x7 grid, equal digit widths |
| Dot words in Latin | **Doto** 600-900, `ROND` 100 | Latin only | Set `ROND` to 100: round dots. The default is square pixels |
| Dot words in Cyrillic, Greek, Hebrew, Arabic, Armenian | **Handjet** 300 | Wide | Set `"ELSH" 8, "ELGR" 1` for round dots. From 400 up they merge into strokes |

Optional for a Latin-only Classic look: Space Grotesk with Space Mono. For scripts outside
this table (CJK, Devanagari, Thai...), use a Noto Sans face for text and keep dots for digits.

```html
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Doto:ROND,wght@100,400..900&family=Geist:wght@300..700&family=Geist+Mono:wght@400..600&family=Handjet:ELGR,ELSH,wght@1,8,300&display=swap">
```

Load only the families in use. Self-host for apps that work offline or must not contact
Google. Before using any other font, confirm it covers the copy's script.

**Scale**: use about four sizes per screen.

| Token | Size | Use |
|---|---|---|
| `--nd-hero` | clamp(72px, 18vw, 160px) | The one primary numeral or word |
| `--nd-title` | clamp(28px, 5vw, 40px) | Page title |
| `--nd-heading` | 20px | Section, tile value |
| `--nd-body` | 16px | Text, rows, buttons |
| `--nd-small` | 14px | Secondary text |
| `--nd-label` | 12px | Mono labels, +0.04em when uppercase |

- Tick Dots and Doto start at 32px, Handjet at 56px; below that the dots merge. Use Doto at
  700 or more so letters hold together. Tick Dots has one weight.
- Do not set times or numbers in Doto: its zero is a diamond and its colon is two crosses.
- Tight tracking suits large sans (-0.03em). Leave dot faces at 0, or the grid breaks.
- Use tabular figures for anything that changes. Reserve width so timers do not jitter.
- The Tick Dots `°` is one dot by design, at every size. It is not a rendering bug: do not
  replace it with a 2x2 square or an SVG. Beside a dot temperature write `9°`, without `C`,
  when the unit is shown elsewhere on the screen.
- Set units smaller and in the text face: `04:27`, `68 %`, `21.5 °C`. Use the locale's
  separators: Russian writes `21,5 °C` and `1 240 ₽` with non-breaking spaces.
- Russian runs 15-30% longer than English. Let labels wrap or shorten the wording; do not
  shrink the type. Short terms and shortening rules: [russian](russian.md).
- Expose dot-matrix text as real text. If it is drawn as graphics, give it an accessible name.

## Colour

Ratios are the lowest across the theme's three opaque surfaces (bg, surface, raised).

| Token | Dark | Light | Lowest ratio | Use |
|---|---|---|---|---|
| `--nd-bg` | #000000 | #F5F5F5 | | Page |
| `--nd-surface` | #111111 | #FFFFFF | | Tile |
| `--nd-raised` | #1A1A1A | #F0F0F0 | | Nested or pressed |
| `--nd-line` | #2A2A2A | #DEDEDE | decorative | Dividers only |
| `--nd-outline` | #6E6E6E | #808080 | 3.4 / 3.4 | Edges of controls |
| `--nd-text-strong` | #FFFFFF | #000000 | 17 / 18 | Primary element |
| `--nd-text` | #E8E8E8 | #1A1A1A | 14 / 15 | Text |
| `--nd-text-muted` | #999999 | #666666 | 6.1 / 5.0 | Labels, metadata |
| `--nd-text-disabled` | #666666 | #999999 | fails AA | Disabled controls only, never metadata |
| `--nd-accent` | #D71921 | #D71921 | 3.3 / 4.5 | Dots, fills, marks. White on it is 5.1 |
| `--nd-accent-text` | #F0444A | #C4161D | 4.6 / 5.2 | Red as text |
| `--nd-good` | #4A9E5C | #2E7A40 | 5.2 / 4.6 | Status value |
| `--nd-warn` | #D4A843 | #8A6410 | 7.8 / 4.7 | Status value |

- Brand red as small text on black is only 4.0:1. That is why `accent-text` exists.
- Links are underlined text, not blue.
- Good and warn colour only a value whose status matters, next to a word or icon. In a
  healthy system most values are plain.
- Series in a chart: vary lightness, then dash or dot pattern. Colour comes last.
- **OS 5 hue**: take one hue from user content (wallpaper, cover art) and set
  `--nd-tint`. Use it on fills of active widgets and icons. Check the text on top of it.
  Keep red for signals, so avoid a red tint.

## Space and grid

Steps: 4, 8, 12, 16, 24, 32, 48, 64, 96. Inside a group 4-12, between groups 24-32,
around the primary 48-96. The gap outside a group must exceed the gaps inside it.

- Tile grids: 2 columns on phones, 4 on tablets, 4-6 on desktop, 8-12px gaps. Tiles are
  1x1, 2x1 or 2x2. This is Nothing's home screen rhythm.
- Align to edges. Put weight on one side and leave the other quiet. Centre only
  dials, single-purpose screens and dialogs.
- On wide screens, give extra width to emptiness or a second pane, not to longer lines
  (65 characters at most).

## Shape

- Circle: single-action controls, dials, 1x1 toggles. Pill: buttons, switches, 2x1 toggles.
- Tiles 24px, small tiles 16px, inputs 12px. Nested radius = outer radius minus padding.
- Store edition: 6px controls, 8px cards, square photos, no pills.
- One shape contrast is enough: a circle among rectangles is a strong moment.

## Material (OS 5 only)

Frosted, not glossy: about 70% opaque surface colour, 24px blur, hairline edge. Use it on
bars, sheets, menus and widgets that really sit above content or wallpaper. On an empty
background it does nothing, so use a flat surface. One frosted layer at a time. Text on it
must pass contrast over the brightest and darkest content that can scroll beneath, so avoid
muted grey and coloured text there. `.nd-frost` includes the fallbacks and promotes muted
text to the main text colour.

## Motion

| Kind | Time | Curve |
|---|---|---|
| Press, toggle | 100-150ms | `cubic-bezier(.2,0,0,1)` |
| Panel, sheet, page | 200-300ms | same |
| Dot-matrix, segments, counters | 30-60ms per step | `steps()` |

Dots switch, they do not glide. Prefer opacity and small translations (up to 8px). Under
reduced motion, jump to the final state. A blinking live dot is slower than once a second,
and stops under reduced motion.

## Icons

Monoline, 1.5px stroke on a 24px box, round caps, current text colour. Lucide or Phosphor
Light fit; use the project's set if it has one. A dot-matrix icon can be the Nothing
moment, drawn on an exact grid with `<glyph-matrix>`. Icon-only buttons need a name.

## Sound and haptics

If the platform has them: dry clicks and ticks, one per detent, never melodies. Off by default on the web.

## Provenance

- Stated by Nothing: Geist as OS 5.0 system typeface, the frosted transparent material,
  more intentional use of dot-matrix, colour drawn from wallpaper over a mostly monochrome
  base, widgets as controls ([Nothing OS Evolution, Aug 2026](https://nothing.community/d/61774-nothing-os-evolution)).
  Matrix sizes and SDK: [developer kit](https://github.com/Nothing-Developer-Programme/GlyphMatrix-Developer-Kit).
- Third-party capture of nothing.tech: Store edition radii, white canvas, hairlines.
- This skill's own choices: exact hex values, blur amount, timings and scale. Nothing has
  not published them; do not present them as official.
