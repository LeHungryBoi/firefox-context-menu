# Firefox Context Menu Editor

A static web page that lets you visually edit three Firefox right-click menus —
the page context menu (`#contentAreaContextMenu`), the tab context menu
(`#tabContextMenu`) and the empty vertical-tabs strip menu
(`#toolbar-context-menu`): hide/restore items, assign SVG icons, add small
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
`userChrome.css`, Base64-encodes it and copies a single-line
`powershell -NoProfile -ExecutionPolicy Bypass -EncodedCommand …` call to the
clipboard (multi-line pastes into the PowerShell console can stay stuck in the
`>>` continuation editor; a single line always runs on Enter). Paste it into
PowerShell and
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
  menu-model.js       indexes MENU_DATA nodes by id across menus, helpers (getNode, getMenu, getScenario, labelFor, nodeSelector, isCheckLike)
  separators.js       Firefox separator-cleanup model: native layout per scenario + leftover separators per menu
  data/menu.js        generated Firefox 162 menu trees (page, tab, tab strip): ids, labels, contexts
  data/default-profile.js  personal default configuration loaded as the initial/reset state
  preview.js          renders the simulated menu + interactions (hide, select)
  inspector.js        selection inspector + separator style controls
  dom.js              DOM helpers, SVG preview rendering
  icons.js            built-in preset SVG icons + nav row preview icons
  css.js              pure CSS generator (userChrome.css text)
  powershell.js       PowerShell deploy script + single-line EncodedCommand generator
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

`src/data/menu.js` is generated from Firefox's own `browser.xhtml` markup,
`tab-context-menu.js` / `ToolbarContextMenu.sys.mjs` visibility logic and
`en-US` Fluent strings. Top-level shape:

```js
MENU_DATA = {
  firefox, menus: [{
    id, label, rootId, selector,   // e.g. "tab", "Tab context menu", "#tabContextMenu"
    scenarios: [{ id, label, all? }],
    nodes: [...]
  }],
  scenarios: [{ id, label, menu, all? }]   // flat list for the preview picker
}
```

Each node is one of:

```js
{ type: "group", id, contexts, children }        // navigation icon row
{ type: "separator", id, contexts }              // null id = anonymous submenu separator
{ type: "item" | "menu", id, label, contexts, labelMulti?, selector?, dynamic?, kind?, iconic?, builtinIcon?, children? }
```

`contexts` lists the preview scenarios in which the item is shown:

- Page menu: `page`, `link`, `image`, `video`, `selection`, `editable`, plus
  `all` which shows everything including submenu children.
- Tab menu: `tab` (single tab), `tab-multi` (multiple tabs selected),
  `tab-all` (everything, including runtime/pref-gated items and submenu
  children). Labels follow the classic layout (the default
  `browser.tabs.contextmenu.altstructure.enabled = false`) with vertical-tabs
  wording (`New Tab Below`, `Close Tabs Above/Below`, …); `labelMulti` holds
  the multi-selection wording (`Close 2 Tabs`, `Open in Split View`, …).
- Tab strip menu (`#toolbar-context-menu` as opened on the empty vertical-tabs
  sidebar): `tabstrip` and `tabstrip-multi` for single/multiple selected tabs.

Firefox's real visibility logic is context- and user-data-dependent; the
preview collapses adjacent/edge separators and keeps the first of a run, which
approximates the real menu. Some items are created at runtime instead of being
present in `browser.xhtml` (e.g. the tab menu's Share submenu) and carry a
`selector` instead of relying on an id: the generated CSS targets them with
that selector (`.share-tab-url-item`). The editor still lets you target every
separator via the **All items** preview.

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

- **Hidden items/separators**: `#contentAreaContextMenu #id { display: none !important; }`,
  grouped per menu root (`#tabContextMenu`, `#toolbar-context-menu`). Runtime
  items use their class selector instead of an id. `!important` is needed
  because Firefox's theme stylesheet would otherwise win over user-origin
  rules for the same property.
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
- **Separators**: `menuseparator` becomes a flex row, scoped to all managed
  menu roots. `::before` holds an optional label/icon (`--ctx-sep-label`),
  `::after` draws the line across the remaining width. Text labels use a plain
  CSS string. Icon labels use the same mask approach on `::before`
  (`--ctx-sep-mask`, `--ctx-sep-bg: currentColor`, 12px box). Style options
  (gap, thickness, row padding, font size, uppercase) are emitted directly
  into the rules.

### Preview vs. real menu

The preview mirrors the visibility rules of Firefox's own `nsContextMenu.sys.mjs`
for default prefs, per context scenario, and the same idea for the tab menus:

- Each page context (page, link, image, video, selection, editable) shows
  exactly the items Firefox shows there with shipping prefs — e.g. an idle
  plain page shows Back/Forward/Reload/Bookmark, Save Page As…, Select All,
  Take Screenshot, Move Section to Mini Window (with its Beta badge), Ask an
  AI Chatbot, View Page Source, Inspect Accessibility Properties and Inspect.
  Items that only appear under runtime or pref-gated conditions (PDF viewer,
  view-source, mailto/tel links, container/split-view, saved logins, DRM
  media, sync, design mode) live only in the "All items" context.
- The tab menu scenarios mirror `TabContextMenu.updateContextMenu()` for
  default prefs (classic layout, vertical tabs, no tab groups, no sync, tab
  notes off, content sharing off, container tabs/split view/unload on):
  "Single tab" matches the menu shown when right-clicking a tab, "Multiple
  tabs" matches the multi-selection variant, and "All items" lists everything
  including pref-gated twins (pinned, split-view, AI items, Sync, fullscreen,
  submenu contents). The tab strip scenarios mirror the empty-area menu on
  the vertical-tabs sidebar (`ToolbarContextMenu`), including the singular /
  plural twin swap when multiple tabs are selected.
- WebExtension items appended at runtime (SingleFile, other extensions) are
  not part of the generated data, same as the page menu preview.
- Hidden separators are ghosts too — including separators Firefox will hide
  automatically because there are no visible items around them left
  (leading / trailing / stacked runs after your hidden items disappear). The
  inspector explains this for the selected separator.
- The generated `userChrome.css` re-runs Firefox's separator cleanup at
  runtime with position-independent rules (`:has()` sibling checks against
  `[hidden]` and the hidden ids, so extension-injected items such as
  SingleFile at the bottom of the menu do not break them): a trailing rule,
  per-separator leading rules, and `keep`/`extra` duplicate rules that hide
  `extra` only while `keep` is visible with no visible item between them.
  Rule generation is conservative about runtime-conditional items
  (`contexts` in the menu's all-items scenario only: Sync's Send to Device,
  prefs, extensions, …): they may appear or vanish at runtime, so
  `keep`/`extra` pairs are emitted for every combination that could leave a
  duplicate. Each context therefore keeps exactly the separators it still
  needs. Rules are emitted per menu root (`#contentAreaContextMenu`,
  `#tabContextMenu`, `#toolbar-context-menu`).
- Left-clicking an item selects it (clicking the selected item again
  deselects); right-clicking hides or restores it (the native context menu is
  intercepted). Clicking a separator selects it; right-clicking hides it.
- Clicking an item's icon slot selects the item and focuses the icon editor.
- The search box lists matching items while you type; picking a result
  switches the context if needed, smoothly scrolls the item into view and
  pulses a highlight on it.
- Hidden items remain visible in the preview as dimmed, struck-through ghosts so
  they can be restored by right-clicking again or via the inspector.
- Settings are auto-saved to `localStorage`; Export/Import in the toolbar move
  a configuration between browsers or machines as a JSON file.

### Limitations

- Changes require a Firefox restart; userChrome.css is loaded at startup.
- Targets Firefox 162's markup; ids can change in future releases (rerun the
  extractor and check diff).
- Not a WebExtension: standard extensions cannot restyle browser chrome menus.
  The page is intentionally a static local HTML tool plus clipboard PowerShell.
- Checkbox/radio menu items cannot take custom icons.
- `#toolbar-context-menu` is shared with other right-click targets (toolbar
  buttons, sidebar tools, customization mode). Hiding one of its collected
  items by id (or selector) affects every place that item can appear.
- If you later want a different apply mechanism (e.g. transient AutoConfig live
  preview), the `css.js` / `state.js` modules can be reused as the shared core.
