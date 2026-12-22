# Platforms

## Web

Copy `assets/nothing.css` and `assets/tick-dots.woff2` together, and load fonts from foundations.md. It follows the system theme;
`data-theme="dark"` or `"light"` on `<html>` forces one. Add
`<meta name="color-scheme" content="dark light">`. All classes and variables start with
`nd-`, so it can live beside existing CSS. Set `lang` correctly: `lang="ru"` switches
`.nd-dot` to Handjet, while `.nd-num` uses Tick Dots for digits in every language.

## React and Tailwind

Import `nothing.css` before use, then expose tokens to Tailwind v4:

```css
@import "tailwindcss";
@import "./nothing.css";
@theme inline {
  --color-bg: var(--nd-bg);
  --color-surface: var(--nd-surface);
  --color-raised: var(--nd-raised);
  --color-line: var(--nd-line);
  --color-outline: var(--nd-outline);
  --color-strong: var(--nd-text-strong);
  --color-ink: var(--nd-text);
  --color-muted: var(--nd-text-muted);
  --color-signal: var(--nd-accent);
  --color-signal-ink: var(--nd-accent-text);
  --font-sans: var(--nd-sans);
  --font-mono: var(--nd-mono);
  --font-dot: var(--nd-dot-num);
  --radius-tile: var(--nd-r-tile);
}
```

Tailwind v3: put the same `var()` values under `theme.extend`. With shadcn/ui, map
`--background`, `--card`, `--primary`, `--border`, `--input`, `--ring`, `--destructive` to
these tokens and remove `shadow-*` from components. In Next.js use `next/font/google`, with
`subsets: ["latin", "cyrillic"]` for Geist, Geist Mono and Handjet, and `axes: ["ROND"]`
for Doto. Import `glyph-matrix.js` in a client component only.

## Jetpack Compose

Bundle the fonts in `res/font`; for numerals copy `assets/tick-dots.ttf` as
`tick_dots.ttf`. Turn dynamic colour off for Classic.

```kotlin
val NothingDark = darkColorScheme(
    background = Color(0xFF000000), onBackground = Color(0xFFE8E8E8),
    surface = Color(0xFF111111), onSurface = Color(0xFFE8E8E8),
    surfaceVariant = Color(0xFF1A1A1A), onSurfaceVariant = Color(0xFF999999),
    primary = Color.White, onPrimary = Color.Black,
    outline = Color(0xFF6E6E6E), outlineVariant = Color(0xFF2A2A2A),
    error = Color(0xFFF0444A), onError = Color.Black,
    surfaceTint = Color.Transparent,
)
val NothingLight = lightColorScheme(
    background = Color(0xFFF5F5F5), onBackground = Color(0xFF1A1A1A),
    surface = Color.White, onSurface = Color(0xFF1A1A1A),
    surfaceVariant = Color(0xFFF0F0F0), onSurfaceVariant = Color(0xFF666666),
    primary = Color.Black, onPrimary = Color.White,
    outline = Color(0xFF808080), outlineVariant = Color(0xFFDEDEDE),
    error = Color(0xFFC4161D), onError = Color.White,
    surfaceTint = Color.Transparent,
)

val TickDots = FontFamily(Font(R.font.tick_dots)) // numerals

@OptIn(ExperimentalTextApi::class) // Latin dot words
val Doto = FontFamily(Font(R.font.doto_variable, variationSettings =
    FontVariation.Settings(FontVariation.weight(800), FontVariation.Setting("ROND", 100f))))
```

Also set the `surfaceContainer*` roles, or Material defaults leak a purple tint. Variable
font settings need API 26. Set elevation to 0. Replace springs with
`tween(150, easing = CubicBezierEasing(.2f, 0f, 0f, 1f))`. Home screen widgets: Glance, with
the dot numeral rendered to a bitmap because Glance has no custom fonts; give it a
`contentDescription`.

## SwiftUI

Add fonts to the target and `UIAppFonts`, with `assets/tick-dots.ttf` for numerals. Put
colours in the asset catalog with Any and Dark variants, using the foundations table. Scale with Dynamic Type:

```swift
Text("04:27")
    .font(.custom("TickDots-Regular", size: 96, relativeTo: .largeTitle))
    .monospacedDigit()
    .minimumScaleFactor(0.6)
    .lineLimit(1)
```

The PostScript name differs per file; list `UIFont.fontNames(forFamilyName:)` to confirm.
For Doto set `ROND` through `kCTFontVariationAttribute`, or ship a static instance. Use
`.buttonStyle(.plain)` with your own shapes, `.easeOut(duration: 0.15)`, and check
`accessibilityReduceMotion` and `accessibilityReduceTransparency`.

## Glyph Matrix (Nothing hardware)

For real toys, read the current [developer kit](https://github.com/Nothing-Developer-Programme/GlyphMatrix-Developer-Kit)
before coding; the API changes. Known at the time of writing:

- Phone (3), `Glyph.DEVICE_23112`: 25x25, all toy types. Phone (4a) Pro,
  `Glyph.DEVICE_25111p`: 13x13, always-on toys only, no Glyph Touch. Read the size with
  `Common.getDeviceMatrixLength()`; do not hard-code it.
- Brightness 0-255. Up to three layers per frame (`addTop`, `addMid`, `addLow`), then
  `render()` returns the `int[]` for `setMatrixFrame`. Inside an app use `setAppMatrixFrame`.
- Short press moves to the next toy, long press sends `"change"` if enabled in the
  manifest. An always-on toy updates once a minute.
- Turn the matrix off and stop timers when the service unbinds.

Design for it: one idea per toy, strokes at least 2 LEDs wide on 25x25, 1 on 13x13. Keep
content away from the corners, because the grid is a circle. Use 3-4 brightness levels at
most. It must read at arm's length in one second. Prototype with `<glyph-matrix>`.
