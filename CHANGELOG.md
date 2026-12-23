# Changelog

Versions follow `metadata.version` in [SKILL.md](nothing-design/SKILL.md).

## 4.4.0 (2026-12-23)

### Added
- Codex support: a name, description, icon and starter prompt in `agents/openai.yaml`, and
  install steps in the README. The skill itself is the same for every agent.

## 4.3.0 (2026-12-23)

### Added
- [Russian interface copy](nothing-design/references/russian.md): 43 entries of short terms,
  four steps for shortening anything else, and plural forms. Measured in the skill's own
  button, the short terms average 12% wider than the English; the long wordings they replace
  are almost twice as wide.

## 4.2.2 (2026-12-22)

### Changed
- The guide now says that the one-dot `°` in Tick Dots is intentional, so agents do not
  "repair" it.

## 4.2.1 (2026-12-22)

### Fixed
- The degree sign in Tick Dots is a single dot. It was a 2x2 square and read as four stray dots.

## 4.2.0 (2026-12-22)

### Added
- Two example pages: a [product page](nothing-design/examples/product.html) and a
  [café dashboard](nothing-design/examples/dashboard.html).
- A rule to derive the layout from the task instead of repeating an example.

### Changed
- `glyph-matrix.js` is now a plain script. Load it with `<script src>` or
  `import "./glyph-matrix.js"`. It no longer exports `GlyphMatrix` by name.

### Fixed
- `<glyph-matrix>` works when a page is opened directly from disk.
- The comma in Tick Dots no longer sticks to the next digit.

## 4.1.2 (2026-12-22)

### Fixed
- The `hidden` attribute now hides buttons, tiles, rows and other components.

## 4.1.1 (2026-12-22)

### Fixed
- The checker no longer reports `box-shadow: none` as a shadow.
- `<glyph-matrix>` progress fills whole rows and leaves no lone dot.

## 4.1.0 (2026-12-22)

### Added
- Tick Dots, an original 5x7 dot-matrix font for digits, bundled with the skill.

## 4.0.0 (2026-12-22)

First release in this repository. A rewrite that started from
[nothing-design-skill](https://github.com/dominikmartn/nothing-design-skill) by Dominik Martin.

### Added
- Three editions: Classic, OS 5 and Store, each in dark and light.
- A CSS kit, the `<glyph-matrix>` element and a checker with no dependencies.
- Fonts that cover Cyrillic.
- Guides for web, Tailwind, Jetpack Compose, SwiftUI and the Glyph Matrix SDK.
