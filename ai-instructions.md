# AI & LLM Instructions for swehrley.css

If you are an AI assistant (Gemini, Claude, Cursor, Copilot, Windsurf, etc.) generating UI for a project using `swehrley.css`, follow these rules strictly:

## 1. Zero-Class, Zero-Inline-Style Philosophy
- **NEVER generate utility classes** (Tailwind, Bootstrap) or custom class names (BEM, CSS Modules).
- **NEVER add `style="..."` inline attributes** to override layout, margins, colors, or borders.
- Rely **100% on pure semantic HTML5 tags**. `swehrley.css` uses a margin-free `padding` + `flex`/`grid` `gap` architecture to style and space naked HTML automatically.

## 2. Single-Variable Theming (`--accent`)
`swehrley.css` has **strictly ONE public CSS variable**: `--accent` (default `#1e548e` Steel Blue).

When the user asks to change the theme color, **do not rewrite component CSS and do not invent extra variables** (such as `--primary`, `--background`, `--surface`, `--text`, or private `--_*` tokens). Only override `--accent` on `:root` (or `body`) with a medium-dark to dark color (`>= 4.5:1` contrast against white):

```css
:root {
  --accent: #2c5947;
}
```

Good examples: `#1e548e` (Steel Blue), `#2c5947` (Hunter Green), `#0066cc` (Cobalt), `#5b2b7a` (Plum), `#8a3b12` (Rust Copper), `#2e3438` (Graphite Slate). All light surfaces, borders, bevels, hover states, links, buttons, titlebars, and progress fills derive automatically from `--accent`.

## 3. Semantic Patterns That Unlock Built-In Components
Use these exact HTML5 structures so `swehrley.css` applies the right workstation component automatically:

- **Page Structure**: Use `<header>` (top-level title `<h1>`, subtitle `<p>`, optional hero terminal badge `<code>`, and `<nav>`), `<main>` containing `<section>` blocks separated by `<hr>` where appropriate, and `<footer>`.
- **Navigation**: Place bare `<a>` tags directly inside `<nav>`—they automatically render as a recessed horizontal deck of 3D keycaps.
- **Cards vs. Framed Windows (`<article>`)**:
  - Plain `<article>` with `<h3>` + content renders as a recessed hardware panel card.
  - `<article>` with a direct `<header>` (e.g., `<h3>Title</h3>` + optional `<small>STATUS</small>`) and optional `<footer>` renders as a framed window with a flat `--accent` titlebar and recessed status bar.
- **Tables (`<table>`)**: Use `<caption>` (flat `--accent` titlebar), `<thead>` (`<th>` column rail), `<tbody>` (use `<th>` for pinned left index columns and `<td>` for data cells), and `<tfoot>` (compact bold summary row).
- **Modals (`<dialog>`)**: Structure native dialogs with `<header>` (title + `<form method="dialog"><button aria-label="Close">&times;</button></form>`), body `<p>`/content, and `<footer>` containing `<form method="dialog">` action buttons.
- **Media Figures (`<figure>`)**: Place an `<img>` or `<svg>` with a `<figcaption>` inside `<figure>` for a stacked 2-tier frame.
- **Forms & Buttons**:
  - Wrap related inputs in `<fieldset>` with a `<legend>` tab.
  - Place `<label for="...">` directly before its `<input>`, `<select>`, `<textarea>`, `<progress>`, or `<meter>`.
  - Wrap checkboxes and radios inside their label: `<label><input type="checkbox"> Option</label>`.
  - Use `<button type="submit">` (or `<input type="submit">`) for primary `--accent` actions, and `<button type="button">` / `<button type="reset">` for secondary actions. Direct-child buttons in `<form>` or `<fieldset>` automatically align in a horizontal button bar.
- **Interactive & Status Elements**:
  - Use `<details>` + `<summary>` for native accordions (styled with retro `+`/`−` square toggles).
  - Use `<progress max="100" value="70">` for segmented `--accent` progress bars, or omit `value` for an animated indeterminate bar.
  - Use `<meter value="..." min="..." max="..." low="..." high="..." optimum="...">` for health/capacity bars—Safe (green), Warning (ochre), and Critical (crimson hazard stripes) use built-in universal archival status colors automatically.
