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

- **Page Layouts (Auto-Detected via Landmark Order)**:
  - All 6 page shells below work both directly inside `<body>` (plain HTML5) **and** inside SPA root mount containers (e.g., React `<div id="root">`, Vue `<div id="app">`, Next.js `<div id="__next"><div>`, Angular `<app-root>` or nested layout wrappers) as well as custom-element routed page wrappers directly inside `<main>` (e.g., `<app-overview-page>`).
  - **Angular note**: Add `router-outlet { display: none; }` in your app's global stylesheet so Angular's empty outlet marker does not create an extra flex/grid gap, and prefer attribute-on-tag selectors (`selector: 'aside[appSidebar]'`, `selector: 'article[appKpi]'`) when extracting landmarks or grid cards into components so the semantic tag remains a direct child of its shell or `<section>`.
  - **Single-Column Document (default)**: `<body>` (or your SPA root) with `<header>`, `<main>`, and `<footer>` renders as a centered `820px` reading, marketing, or tool column.
  - **Centered Focus Card (Auth / Onboarding Gate)**: Omit both `body > header` and `body > aside`, and place a single `<article>` or `<form>` inside `<main>` (`<body><main><article>...</article></main><footer>...</footer></body>`) to auto-center a `460px` sign-in or onboarding window.
  - **Workstation / Dashboard / Settings Shell**: Place `<aside>` containing a `<nav>` or `<menu>` directly inside `<body>` *before* `<main>` (`<body><aside><nav>...</nav></aside><header>...</header><main>...</main><footer>...</footer></body>`). Automatically unlocks a full-viewport (`100svh`) 2-column shell with a flush vertical sidebar rail, compact horizontal topbar `<header>`, scrollable `<main>`, and optional bottom OS status bar `<footer>`. Standalone form sections inside `<main>` automatically cap at a readable `760px` measure.
  - **Master-Detail Split Shell (Issue Tracker / Inbox)**: Place two adjacent direct `<aside>` elements before `<main>` (`<body><aside><nav>...</nav></aside><aside><nav>...</nav></aside><header>...</header><main>...</main><footer>...</footer></body>`) to unlock a 3-column triage shell (`210px` views rail, `310px` selectable queue list, fluid detail canvas).
  - **3-Pane IDE / Inspector Shell**: Add a second direct `<aside>` *after* `<main>` (`<body><aside><nav>...</nav></aside><header>...</header><main>...</main><aside>...</aside><footer>...</footer></body>`) to unlock a 3-column workbench (left nav/explorer, center workspace, right inspector).
  - **Two-Column Docs / Reading Shell (Right Rail)**: Place a direct `<aside>` *after* `<main>` with no left sidebar (`<body><header>...</header><main>...</main><aside>...</aside><footer>...</footer></body>`) for a centered wide two-column layout with a sticky right rail (e.g., table of contents or summary).
  - **Multi-Column Grids Inside `<main>`**: Any `<section>` containing two or more `<article>` children automatically arranges them in a responsive multi-column grid (compact `200px` min-width for plain `<article>` KPI/feature/pricing cards; wider `340px` min-width for framed `<article><header>` OS windows), while headings, toolbars, and standalone tables span full width.
  - **Custom Extensions (`@layer swehrley`)**: All framework rules live inside `@layer swehrley`, so if a project ever needs a custom asymmetric grid split, minimal unlayered CSS overrides cleanly without `!important`.
- **Navigation & Tabs**: Place bare `<a>` tags directly inside `<nav>` (or `[role="tab"]` inside `[role="tablist"]`)—they automatically render as a recessed horizontal deck of 3D keycaps (or a vertical rail inside a sidebar/right-rail `<aside>`). Use `aria-current="page"`, `aria-current="location"`, `aria-current="true"`, or `aria-selected="true"` for the active item (rendered in high-contrast `--accent` fill).
- **Command Toolbars & Vertical Action Menus (`<menu>`)**: Place `<button>`, `<a>`, `<output>`, `<small>`, or `<hr>` (rendered as a vertical etched divider in horizontal mode, or a horizontal etched groove in vertical mode)—bare or inside `<li>`—directly inside `<menu>`. Renders as a raised machined strip on open canvas and automatically drops its outer tray inside headers, footers, cards, dialogs, and sidebars. A leading or trailing `<output>`/`<small>` auto-splits to the opposite end of full-width horizontal toolbars. Automatically flips **vertical** inside landmark `body > aside` rails (and unlocks Workstation/IDE/Master-Detail shells just like `<nav>`), or anywhere using `<menu aria-orientation="vertical">`—with full-width left/right split items and `--accent` active styling via `aria-current="page"`.
- **Search & Filter Bars (`<search>`)**: Place `<input type="search">`, optional `<label>`, `<select>`, `<button>`, or `<form>` inside `<search>`. Renders as a recessed `--_plate` query bay on open canvas, strips outer chrome inside cards/dialogs/sidebars/topbars, locks controls to one baseline height, and stacks cleanly inside narrow `<aside>` rails.
- **Heading Lockups (`<hgroup>`)**: Wrap a heading (`<h1>`–`<h6>`) with an optional preceding eyebrow `<p>`/`<small>` and/or following subtitle `<p>`/`<small>`. Chrome-free tight vertical lockup that automatically inherits `section > hgroup:first-child`'s left accent bar, sidebar/card etched bottom grooves, and light `--_on-accent-muted` ink inside dark window titlebars.
- **Cards vs. Framed Windows (`<article>`)**:
  - Plain `<article>` with `<h3>` + content renders as a recessed hardware panel card.
  - `<article>` with a direct `<header>` (e.g., `<h3>Title</h3>` + optional `<small>STATUS</small>`) and optional `<footer>` renders as a framed window with a flat `--accent` titlebar and recessed status bar.
- **Tables (`<table>`)**: Use `<caption>` (flat `--accent` titlebar), `<thead>` (`<th>` column rail), `<tbody>` (use `<th>` for pinned left index columns and `<td>` for data cells), and `<tfoot>` (compact bold summary row).
- **Modals (`<dialog>`)**: Structure native dialogs with `<header>` (title + `<form method="dialog"><button aria-label="Close">&times;</button></form>`), a single body element (`<form>`, `<section>`, or `<p>`), and `<footer>` containing `<form method="dialog">` or `form="..."` action buttons. `<header>` and `<footer>` stay pinned while only the middle body scrolls.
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
