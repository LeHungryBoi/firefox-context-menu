# Firefox Context Menu Editor

A single-file web app for visually editing three Firefox right-click menus —
the page context menu (`#contentAreaContextMenu`), the tab context menu
(`#tabContextMenu`) and the empty vertical-tabs strip menu
(`#toolbar-context-menu`): hide/restore items, assign SVG icons, label
separator lines, and tune separator spacing. It generates `userChrome.css`
and a copyable single-line PowerShell deploy command.

## How do I open this project?

The app is deployed to GitHub Pages on every push to `main`:

**https://lehungryboi.github.io/firefox-context-menu/**

(First deploy: enable Pages once in the repo settings — Settings → Pages →
Source: "GitHub Actions".)

The final product is **one file**: `dist/index.html` (~142 KB with all CSS and
JS inlined). Double-click it in any browser — no server, no install, no
network access needed.

```sh
# Windows
start dist/index.html
```

The file is self-contained, so you can copy it anywhere or attach it to a
GitHub release as-is:

```sh
cp dist/index.html Firefox-Context-Menu-Editor.html
```

## Project layout

Everything you can edit lives in `src/`, everything generated lives in
`dist/` — which contains exactly one built file, `index.html`.

- `src/index.html` is the page shell (toolbar, preview stage, inspector,
  deploy dialog). The build inlines the bundled CSS and JS into it.
- `src/data/default-profile.js` holds the personal default configuration
  (hidden items, icons, separator labels/style). The editor loads it as its
  initial state and **Reset changes** restores it; its shape matches the
  `state` object of an Export JSON file.
- The logic lives as modular ES modules under `src/`; esbuild bundles them
  into `dist/app.js` / `dist/app.css` **in memory only** and injects both
  into the shell, so the output is a single HTML file with no external
  references.
- `dist/` is git-ignored build output. To ship it, build once and upload the
  file (e.g. as a GitHub release asset).

## Editing the source (development)

```sh
npm install
npm run build    # one-off rebuild of dist/index.html
npm run watch    # rebuild automatically on every src/ change
```

Reload `dist/index.html` in the browser after each build/watch output.

## Verifying the generated CSS in real Firefox

`userChrome.css` only loads at Firefox startup, so restart Firefox after
deploying before judging the result. Two helpers exist for the verify loop:

```sh
# Print the visible menu sequence per menu and scenario for src/data/default-profile.js
node scripts/simulate.mjs

# Write the generated userChrome.css to stdout (deploy without the GUI)
node scripts/simulate.mjs --css > "<profile>/chrome/userChrome.css"
```

`test-page.html` is a minimal right-click target page (plain text, link,
image, text input, fake `<video>` — no media file needed, Firefox still
opens the full media menu with real separators) for manually checking each
context menu after a restart.
Keep in mind: the separator between the builtin menu block and installed
extensions (e.g. SingleFile) is intentional and must stay.

## Using the editor

1. Open `dist/index.html` in a browser (Firefox or Chrome both work; the
   preview follows Firefox 162's own visibility rules per menu and scenario).
2. Pick a **Preview** entry, grouped by menu: page contexts (`page`, `link`,
   `image`, `video`, `selection`, `editable`, `all`), tab menu scenarios
   (`Single tab`, `Multiple tabs`, `All items`) and tab strip scenarios
   (`Empty tab strip (single tab)`, `Empty tab strip (multiple tabs)`).
3. **Search menu items…** lists matches while you type; picking one scrolls
   the item into view and highlights it.
4. **Left-click** an item to select it (click again to deselect),
   **right-click** to hide / restore it (hidden items stay visible as dimmed
   ghosts), click an icon slot to assign an SVG icon, click a separator to
   give it a label, and use the **Separator style** card for spacing.
   Clicking an already-active icon preset clears the icon again.
5. Click **Copy PowerShell deploy**, paste the single-line command into an
   *elevated* PowerShell window, press Enter (it runs immediately — no
   multi-line paste editor), then restart Firefox.

Settings are auto-saved in `localStorage` (per browser, nothing leaves your
machine); **Export** / **Import** in the toolbar move a configuration between
browsers or machines as a JSON file.

Hiding items with CSS bypasses Firefox's own separator cleanup, which would
leave leading, trailing or stacked separators behind. The generated CSS
re-runs that cleanup at runtime with position-independent `:has()` rules
(they keep working when extensions inject their own items), and the preview
shows the auto-hidden separators as ghosts with a tooltip.

The copied command is the deploy script Base64-encoded and run via
`powershell -EncodedCommand`, so it pastes and executes in one go (the CSS is
gzip-packed inside the script to keep the line short; the dialog shows the
readable script for reference). It writes `chrome/userChrome.css` into your Firefox
profile(s), enables `toolkit.legacyUserProfileCustomizations.stylesheets`
via `user.js`, and asks you to restart Firefox. **Copy CSS** /
**Download userChrome.css** are available for manual deployment instead.

For the full architecture, data model, and CSS-generation details, see
[index.md](index.md).
