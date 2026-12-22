# Nothing UI Skill

An agent skill for designing, building and reviewing interfaces in the visual language of
Nothing: monochrome, dot-matrix, instrument-like. Works with Claude Code, Google
Antigravity and other agents that read `SKILL.md`.

![Voice recorder example: dark theme, large dot-matrix timer, Russian interface](preview.png)

## What is inside

- **Three editions**: Classic (Nothing OS 1-4), OS 5 (frosted layers) and Store (nothing.tech).
- **Cyrillic that works**: Geist and Geist Mono for text, Handjet for dot-matrix words, Doto for digits.
- **CSS kit**: tokens and components, dark and light, with contrast checked against WCAG AA.
- **`<glyph-matrix>`**: a dependency-free circular dot display, 25x25 or 13x13.
- **Checker**: finds weak contrast, shadows, tiny text, fonts without Cyrillic and more.
- **Platform notes**: web, React and Tailwind, Jetpack Compose, SwiftUI, Glyph Matrix SDK.

The web kit has been tested in a browser. The Compose, SwiftUI and Tailwind snippets have
not been compiled yet; reports are welcome.

## Install

Copy the `nothing-design` folder into your agent's skills folder:

| Agent | All projects | One project |
|---|---|---|
| Claude Code | `~/.claude/skills/` | `.claude/skills/` |
| Antigravity | `~/.gemini/config/skills/` | `.agents/skills/` |

Then start a new chat and ask for it by name: "make this in Nothing style" or
"сделай в стиле Nothing". It does not activate for generic design requests.

## Checker

Needs Node.js, no packages:

```sh
node nothing-design/scripts/check.mjs path/to/your/ui
```

## Example

Open [`nothing-design/examples/recorder.html`](nothing-design/examples/recorder.html) in a browser.

## Credits

Started from [nothing-design-skill](https://github.com/dominikmartn/nothing-design-skill)
by Dominik Martin (MIT). Version 4 is a rewrite that keeps part of the original palette and
ideas.

Not affiliated with or endorsed by Nothing Technology Limited. Nothing's proprietary fonts
and logos are not included. Colours, sizes and timings are not official values.

## License

[MIT](LICENSE)
