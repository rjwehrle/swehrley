# swehrley.css
[![npm version](https://img.shields.io/npm/v/swehrley.svg)](https://www.npmjs.com/package/swehrley)
[![npm downloads](https://img.shields.io/npm/dm/swehrley.svg)](https://www.npmjs.com/package/swehrley)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)

## Description
SwehrleyCSS is an AI-native, zero-class CSS framework inspired by classic 90s workstation interfaces. Write pure semantic HTML5 and theme the entire UI with a single `--accent` CSS variable.

### Features
* **Zero classes** — Styles raw HTML5 elements (`<article>`, `<nav>`, `<menu>`, `<search>`, `<hgroup>`, `<table>`, `<dialog>`, `<details>`, `<progress>`, `<meter>`, `<fieldset>`, `<figure>`) out of the box
* **One color variable** — Override `--accent` (default `#1e548e`) to automatically derive surfaces, bevels, borders, links, and hover states
* **Margin-free layout** — Predictable `padding` + `gap` spacing with responsive mobile and `@media print` support
* **AI-ready** — Bundles [`ai-instructions.md`](ai-instructions.md) and a CLI initializer for coding agents

## Installation

Use the package manager [npm](https://www.npmjs.com) to install `swehrley`.

```bash
npm install swehrley
```

Or load via CDN:

```html
<link rel="stylesheet" href="https://unpkg.com/swehrley@1/swehrley.css">
```

## Demo

**[Try the Interactive Demo](https://rjwehrle.github.io/swehrley/)** — Explore all styled HTML5 components and test custom `--accent` themes live.

## Usage

Import the stylesheet in your CSS or JS entry point:

```css
@import "swehrley";
```

Override `--accent` to re-theme the entire page (any medium-dark color):

```css
:root {
  --accent: #2c5947; /* e.g. #1e548e, #2c5947, #0066cc, #5b2b7a, #8a3b12, #2e3438 */
}
```

### AI Assistant Setup

Extract [`ai-instructions.md`](ai-instructions.md) into your project root:

```bash
npx swehrley init
```

Reference it in chat (`@ai-instructions.md`) or link it from `AGENTS.md`, `CLAUDE.md`, `.cursor/rules`, or `.github/copilot-instructions.md`.

### Badge

Add the classic `88×31` 90s badge to your site footer:

![Built with swehrley](badge.svg)

```html
<a href="https://github.com/rjwehrle/swehrley">
  <img src="https://unpkg.com/swehrley@1/badge.svg" alt="Built with swehrley" width="88" height="31">
</a>
```

## Support
For issue submission please visit [GitHub](https://github.com/rjwehrle/swehrley/issues).

## Roadmap
* Optional automatic dark mode (`prefers-color-scheme: dark`) derived from `--accent`
* Minified stylesheet distribution (`swehrley.min.css`)
* Expanded semantic HTML5 component coverage (`popover`, `<datalist>`)

## Contributing

Pull requests are welcome for bug resolution. Please open an issue prior to initiating a pull request.

## License

[MIT](LICENSE) — Bundled IBM Plex Mono font files in `fonts/` are licensed under the [SIL Open Font License 1.1](fonts/OFL.txt).
