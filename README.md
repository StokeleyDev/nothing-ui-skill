# Nothing UI Skill

Teach your coding agent to design like Nothing: monochrome, dot-matrix, built like an
instrument. Works with Claude Code, Google Antigravity and other agents that read `SKILL.md`.

<picture>
  <source media="(prefers-color-scheme: light)" srcset="docs/board-light.png">
  <img src="docs/board-dark.png" alt="Widget board: dot-matrix clock, battery on a 489-dot matrix, heating dial, quick toggles, step meter, live recording and a sleep chart made of dots" width="100%">
</picture>

<sub>Built with the skill's own CSS and components. The picture follows your GitHub theme.
Source: [docs/board.html](docs/board.html)</sub>

[Install](#install) · [Three editions](#three-editions) · [Components](#components) · [Checker](#checker) · [Cyrillic](#cyrillic-that-works) · [Examples](#examples)

## Try asking

```text
Restyle this dashboard in Nothing style
Build a pomodoro timer, Nothing OS 5 look
Review this screen against the Nothing design skill
```

The agent picks an edition, decides what the screen is for, builds it in dark and light,
then checks its own work.

## Three editions

<img src="docs/editions.png" alt="Three screens side by side: a black focus timer, a music player on frosted glass over a grey landscape, and a white product page for a dot clock" width="100%">

| Classic | OS 5 | Store |
|---|---|---|
| Nothing OS 1-4. Flat black, dot numerals, red only for what is live | Nothing OS 5.0. Frosted layers over your content | nothing.tech. White canvas, small radii, mono capitals |
| Apps, dashboards, tools | Players, home screens, personal apps | Landing and product pages |

## Components

| Part | What you get |
|---|---|
| `<glyph-matrix>` | Circular dot display, 25x25 or 13x13: progress, digits, bitmaps or your own drawing function |
| `.nd-meter` | Segmented meter that fills in whole blocks |
| `.nd-tile` | Quick toggles as pills and circles |
| `.nd-num` | Tick Dots, an original dot-matrix digit font made for this skill |
| `.nd-dot` | Dot-matrix words: Doto for Latin, Handjet for Cyrillic and more |
| Controls | Buttons, switch, segmented control, text field, rows, frosted panel |

No dependencies. Focus rings, reduced motion and high-contrast mode are included.

```html
<glyph-matrix size="25" progress="0.68" label="Battery 68 %"></glyph-matrix>
```

There is also written guidance for React and Tailwind, Jetpack Compose, SwiftUI and real
Glyph Matrix toys. The web kit has been tested in a browser and the Tailwind snippet
builds with Tailwind 4.3. The Compose and SwiftUI snippets have not been compiled yet;
reports are welcome.

## Checker

Finds what usually goes wrong, before you do. Needs Node.js, no packages.

```sh
node nothing-design/scripts/check.mjs path/to/your/ui
```

```text
ERROR card.html:3  Shadow. Separate with tone or an outline.
ERROR card.html:4  Doto has no Cyrillic, but the interface does (card.html:6). Use Geist, Geist Mono and Handjet.
ERROR card.html:6  Icon button without an accessible name.
WARN  card.html:5  Text under 12px.
WARN  card.html:5  Text contrast 3.66:1, needs 4.5 (3 if large).

1 file(s): 3 error(s), 2 warning(s).
```

## Cyrillic that works

Doto, Space Grotesk and Space Mono have no Cyrillic letters, so Russian text silently drops
to a system font. The skill picks fonts that cover it, and the checker catches the mistake.

Russian labels also run long. The skill includes [short terms and shortening
rules](nothing-design/references/russian.md), so text fits its button and still reads clearly:
"Add to bag" becomes «В корзину», not «Добавить в корзину».

<picture>
  <source media="(prefers-color-scheme: light)" srcset="docs/cyrillic-light.png">
  <img src="docs/cyrillic-dark.png" alt="The same Russian word twice: in a heavy system font when only Doto is set, and in round dots with this skill" width="100%">
</picture>

## Examples

Complete pages with working controls. Open them in a browser, or read the source.

| [Product page](nothing-design/examples/product.html) | [Café dashboard](nothing-design/examples/dashboard.html) | [Voice recorder](nothing-design/examples/recorder.html) |
|---|---|---|
| ![White product page with a large round dot display showing the time](docs/example-product.png) | ![Black tile dashboard led by a dot-matrix sales number](docs/example-dashboard.png) | ![Russian voice recorder with a dot-matrix timer](docs/example-recorder.png) |
| Store. The clock face is live: time, timer, moon | Classic. Tiles you can act on | Classic, in Russian |

## Install

Download the zip from the [latest release](https://github.com/StokeleyDev/nothing-ui-skill/releases/latest),
or clone this repository. Copy the `nothing-design` folder into your agent's skills folder:

| Agent | All projects | One project |
|---|---|---|
| Claude Code | `~/.claude/skills/` | `.claude/skills/` |
| Antigravity | `~/.gemini/config/skills/` | `.agents/skills/` |
| Codex | `~/.agents/skills/` | `.agents/skills/` |

In Codex you can also ask the built-in installer, which uses `~/.codex/skills/`. Pick one of
the two folders, or the skill shows up twice:

```text
$skill-installer install https://github.com/StokeleyDev/nothing-ui-skill/tree/main/nothing-design
```

Then start a new chat and mention Nothing: "make this in Nothing style" or "сделай в стиле
Nothing". Generic design requests do not activate it. In Codex you can also call it by name:
`$nothing-design`.

What changed between versions: [CHANGELOG.md](CHANGELOG.md).

## Credits

Started from [nothing-design-skill](https://github.com/dominikmartn/nothing-design-skill)
by Dominik Martin (MIT). Version 4 is a rewrite that keeps part of the original palette and
ideas.

Not affiliated with or endorsed by Nothing Technology Limited. Nothing's proprietary fonts
and logos are not included; Tick Dots is inspired by that style and is not a Nothing font.
Colours, sizes and timings are not official values.

## License

[MIT](LICENSE)
