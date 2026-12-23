/* Separator layout model: mirrors Firefox's own separator cleanup
   (nsContextMenu.showHideSeparators) and finds the separators that become
   leftovers once userChrome.css hides items by id.

   Pure data helpers shared by the preview (ghost "auto-hidden" separators)
   and css.js (dynamic cleanup rules that re-run the cleanup at runtime). */

import { MENU_DATA } from "./data/menu.js";

const SCENARIOS = MENU_DATA.scenarios.map((s) => s.id).filter((id) => id !== "all");
const layoutCache = new Map();

/* Top-level nodes Firefox shows in a scenario, after its own separator pass:
   a separator survives only when a visible item followed it since the previous
   separator, and the last visible separator is dropped when nothing follows. */
export function nativeLayout(scenario) {
  if (layoutCache.has(scenario)) return layoutCache.get(scenario);
  const list = MENU_DATA.nodes.filter((node) => Array.isArray(node.contexts) && node.contexts.includes(scenario));
  const out = [];
  let count = 0;
  let lastSepIndex = -1;
  for (const node of list) {
    if (node.type === "separator") {
      if (count > 0) {
        out.push(node);
        lastSepIndex = out.length - 1;
      }
      count = 0;
    } else {
      out.push(node);
      count++;
    }
  }
  if (count === 0 && lastSepIndex >= 0) out.splice(lastSepIndex, 1);
  layoutCache.set(scenario, out);
  return out;
}

/* Leftover separators for one scenario once hiddenIds are removed.
   Returns:
   - autoHidden: Set of separator ids Firefox would hide if it re-ran its
     cleanup after our CSS hid the items (leading runs, extra separators in a
     run, trailing runs);
   - leadingKs: visible-sequence positions (1-based) of separators that can
     start the menu with no item before them;
   - adjacentKs: positions K where visible nodes K and K+1 can both be
     separators (the (K+1)th is then an extra to hide). */
export function analyzeScenario(scenario, hiddenIds) {
  const visible = nativeLayout(scenario).filter((node) => !(node.id && hiddenIds.has(node.id)));
  const autoHidden = new Set();
  const leadingKs = [];
  const adjacentKs = [];

  let leading = 0;
  while (leading < visible.length && visible[leading].type === "separator") leading++;
  for (let i = 0; i < leading; i++) {
    leadingKs.push(i + 1);
    if (visible[i].id) autoHidden.add(visible[i].id);
  }

  for (let i = 1; i < visible.length; i++) {
    if (visible[i - 1].type === "separator" && visible[i].type === "separator") {
      adjacentKs.push(i); /* positions i and i+1 (1-based) are both separators */
      if (visible[i].id) autoHidden.add(visible[i].id);
    }
  }

  let lastItemIndex = -1;
  for (let i = 0; i < visible.length; i++) {
    if (visible[i].type !== "separator") lastItemIndex = i;
  }
  for (let i = lastItemIndex + 1; i < visible.length; i++) {
    if (visible[i].id) autoHidden.add(visible[i].id);
  }

  return { autoHidden, leadingKs, adjacentKs };
}

/* Union across all scenarios for the CSS cleanup rules. */
export function analyzeSeparators(hiddenIds) {
  const autoHidden = new Set();
  const leadingKs = new Set();
  const adjacentKs = new Set();
  for (const scenario of SCENARIOS) {
    const result = analyzeScenario(scenario, hiddenIds);
    for (const id of result.autoHidden) autoHidden.add(id);
    for (const k of result.leadingKs) leadingKs.add(k);
    for (const k of result.adjacentKs) adjacentKs.add(k);
  }
  return {
    autoHidden,
    leadingKs: [...leadingKs].sort((a, b) => a - b),
    adjacentKs: [...adjacentKs].sort((a, b) => a - b),
  };
}
