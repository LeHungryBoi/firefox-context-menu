# Firefox Context Menu Editor

A static web page that lets you visually edit Firefox's page right-click menu
(`#contentAreaContextMenu`): hide/restore items, assign SVG icons, add small
text or icon labels to separator lines, and tune separator spacing. Deployment
is done by copying a generated PowerShell script into any PowerShell window
and restarting Firefox.

No runtime, server or extension is required. The only build step is bundling
the modular source and inlining it, together with the HTML shell, into one
self-contained `dist/index.html` with esbuild.

## Quick start

```sh
npm install
npm run build
# open dist/index.html in Firefox
```

Or use the watch loop while editing source:

```sh
npm run watch
```

The built `dist/index.html` is self-contained (all CSS and JS inlined), so
you can double-click it directly, copy it anywhere, or attach it to a GitHub
release without shipping the repo.

## How deployment works

Clicking **Copy PowerShell deploy** generates a script that embeds the current
`userChrome.css` and copies it to the clipboard. Paste it into PowerShell and
press Enter:

1. It locates the default Firefox profile(s) from `%APPDATA%\Mozilla\Firefox\installs.ini`
   (falling back to `profiles.ini`).
2. It writes `<profile>\chrome\userChrome.css`.
3. It appends `toolkit.legacyUserProfileCustomizations.stylesheets = true` to
   `<profile>\user.js` if it is not already present.
4. Restart Firefox manually to load the stylesheet.

The page also offers **Copy CSS** and **Download userChrome.css** for manual use.
Editor settings are stored in `localStorage`; nothing is sent anywhere.

## Architecture

```text
src/
  index.html          page shell: toolbar, preview stage, inspector, deploy dialog
                      (template; build.mjs inlines app.js/app.css into it)
  main.js             bootstrap + controller wiring + toolbar/dialog events
  state.js            persisted editor state, defaults, localStorage, selection
  menu-model.js       indexes MENU_DATA nodes by id, helpers (getNode, isCheckLike)
  data/menu.js        generated Firefox 162 page context-menu tree (ids, labels, contexts)
  preview.js          renders the simulated menu + interactions (hide, select)
  inspector.js        selection inspector + separator style controls
  dom.js              DOM helpers, SVG preview rendering
  icons.js            built-in preset SVG icons + nav row preview icons
  css.js              pure CSS generator (userChrome.css text)
  powershell.js       PowerShell deploy script generator
  clipboard.js        clipboard copy, download, toast
  styles/
    app.css           imports all partials
    base.css          theme variables, resets, buttons, inputs
    layout.css        top bar, layout, preview pane, CSS output, responsive
    preview.css       simulated context menu, rows, icons, separators
    inspector.css     inspector cards, icon presets, style controls
    dialog.css        deploy dialog and toast
scripts/
  build.mjs           esbuild bundle -> single self-contained dist/index.html
                      (--watch supported)
  extract-menu-data.py  regenerates src/data/menu.js from a local Firefox install
```

### Data flow

```text
             +----------------------+
             |  state.js (local)    |<--- localStorage
             |  { scenario, hidden, |
             |    icons, sepLabels, |
             |    sepStyle }        |
             +----+-----------+-----+
                  |           |
        preview.js|           |css.js
                  v           v
   preview DOM (#menu)   userChrome.css text (#css-output)
                              |
                              v
                       powershell.js
                              |
                              v
                  deploy dialog + clipboard
```

`main.js` builds a small controller (`ctl`) and passes it to the rendering
modules. Modules read state through `state.js` getters and mutate it only
through controller methods (`toggleHidden`, `setItemIcon`, `setSepLabel`,
`select`, `updateMenuAndCSS`). That keeps `preview.js`, `inspector.js` and
`css.js` free of cross-imports and makes the CSS generator a pure function of
state (`generateCSS(state)`).

### Menu data model

`src/data/menu.js` is generated from Firefox's own `browser.xhtml` markup and
`en-US` Fluent strings. Each node is one of:

```js
{ type: "group", id, contexts, children }        // navigation icon row
{ type: "separator", id, contexts }              // null id = anonymous submenu separator
{ type: "item" | "menu", id, label, contexts, kind?, iconic?, builtinIcon?, children? }
```

`contexts` lists the preview scenarios (`page`, `link`, `image`, `video`,
`selection`, `editable`, plus `all` which shows everything including submenu
children) in which the item is shown. Firefox's real visibility logic is
context- and user-data-dependent; the preview collapses adjacent/edge
separators and keeps the first of a run, which approximates the real menu.
The editor still lets you target every separator via the **All items** preview.

To update the menu tree for a new Firefox release:

```sh
python scripts/extract-menu-data.py
```

The script reads `omni.ja` / `browser/omni.ja` directly with the Python standard
library (it contains a tiny `OmniJa` reader because Firefox's optimized archives
put the central directory at the start), reuses the context rules in the script,
and rewrites `src/data/menu.js`. Update labels/context rules there if Firefox
adds new items or changes visibility.

### Generated `userChrome.css`

`css.js` emits only the sections that are configured:

- **Hidden items/separators**: `#contentAreaContextMenu #id { display: none !important; }`.
  `!important` is needed because Firefox's theme stylesheet would otherwise win
  over user-origin rules for the same property.
- **Vector icons**: non-iconic items get a 16px icon gutter via `.menu-icon`.
  Instead of `content: url(svg)` with `context-fill` (which Firefox only allows
  for `chrome://`/`resource://` URLs, so data URIs render black), icons are
  rendered as CSS masks:

  ```css
  .menu-icon { background-color: currentColor; mask-image: var(--ctx-icon); ... }
  ```

  The SVG's color is irrelevant; alpha defines the shape, and `currentColor`
  makes icons follow menu text color, hover and disabled states. Raw SVG input
  has `context-fill`/`context-stroke` normalized to `currentColor` before
  encoding. Built-in iconic items (navigation row etc.) get a more specific
  override rule if you assign them a custom icon. Checkbox/radio items are
  skipped because Firefox draws their checkmarks in the same icon slot.
- **Separators**: `menuseparator` becomes a flex row. `::before` holds an
  optional label/icon (`--ctx-sep-label`), `::after` draws the line across the
  remaining width. Text labels use a plain CSS string. Icon labels use the same
  mask approach on `::before` (`--ctx-sep-mask`, `--ctx-sep-bg: currentColor`,
  12px box). Style options (gap, thickness, row padding, font size, uppercase)
  are emitted directly into the rules.

### Preview vs. real menu

The preview is an approximation for iterating quickly:

- It mirrors Firefox's item order, icons gutter behaviour, separator layout,
  label position/gap/thickness and hidden states.
- It does not simulate Firefox's page-state visibility (e.g. spell suggestions,
  media controls, login fields); use the context selector to switch scenarios.
- Clicking an item toggles its hidden state; clicking the icon slot (once any
  icon exists) selects the item without hiding; clicking a separator selects it.
- Hidden items remain visible in the preview as dimmed, struck-through ghosts so
  they can be restored by clicking again or via the inspector.

### Limitations

- Changes require a Firefox restart; userChrome.css is loaded at startup.
- Targets Firefox 162's markup; ids can change in future releases (rerun the
  extractor and check diff).
- Not a WebExtension: standard extensions cannot restyle browser chrome menus.
  The page is intentionally a static local HTML tool plus clipboard PowerShell.
- Checkbox/radio menu items cannot take custom icons.
- If you later want a different apply mechanism (e.g. transient AutoConfig live
  preview), the `css.js` / `state.js` modules can be reused as the shared core.
