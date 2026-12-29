/* Separator layout model: mirrors Firefox's own separator cleanup
   (nsContextMenu.showHideSeparators) and finds the separators that become
   leftovers once userChrome.css hides items by id.

   Pure data helpers shared by the preview (ghost "auto-hidden" separators)
   and css.js (dynamic cleanup rules that re-run the cleanup at runtime).
   The CSS rules are position-independent so extension-injected items
   (e.g. SingleFile at the bottom of the menu) do not break them. */

import { getMenu, getScenario, MENU_DATA, nodeSelector } from "./menu-model.js";

const SCENARIOS = MENU_DATA.scenarios.filter((s) => !s.all).map((s) => s.id);
const layoutCache = new Map();

/* Top-level nodes Firefox shows in a scenario, after its own separator pass:
   a separator survives only when a visible item followed it since the previous
   separator, and the last visible separator is dropped when nothing follows. */
export function nativeLayout(scenarioId) {
  if (layoutCache.has(scenarioId)) return layoutCache.get(scenarioId);
  const scenario = getScenario(scenarioId);
  const menu = scenario ? getMenu(scenario.menu) : null;
  const nodes = menu ? menu.nodes : [];
  const list = nodes.filter((node) => Array.isArray(node.contexts) && node.contexts.includes(scenarioId));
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

/* Leftover separators for one scenario once hiddenIds are removed. Returns:
   - autoHidden: Set of separator ids Firefox would hide if it re-ran its
     cleanup after our CSS hid the items (preview ghosts);
   - leading: separator ids at the very start with no item before them;
   - pairs: { keep, extra } separator id pairs for runs of consecutive
     separators — `keep` is the first of the run, `extra` duplicates it. */
export function analyzeScenario(scenario, hiddenIds) {
  const visible = nativeLayout(scenario).filter((node) => !(node.id && hiddenIds.has(node.id)));
  const autoHidden = new Set();
  const leading = [];
  const pairs = [];

  const firstItemIndex = visible.findIndex((node) => node.type !== "separator");
  const leadingEnd = firstItemIndex === -1 ? visible.length : firstItemIndex;
  for (let i = 0; i < leadingEnd; i++) {
    if (visible[i].id) {
      autoHidden.add(visible[i].id);
      leading.push(visible[i].id);
    }
  }

  let lastItemIndex = -1;
  for (let i = 0; i < visible.length; i++) {
    if (visible[i].type !== "separator") lastItemIndex = i;
  }
  for (let i = lastItemIndex + 1; i < visible.length; i++) {
    if (visible[i].id) autoHidden.add(visible[i].id);
  }

  let i = 0;
  while (i < visible.length) {
    if (visible[i].type !== "separator") {
      i++;
      continue;
    }
    let end = i;
    while (end < visible.length && visible[end].type === "separator") end++;
    /* Every ordered pair in the run: if the earlier separator is visible and
       no visible item sits between the two, the later one is a duplicate.
       Pairing all of them (not just the run's first) keeps the rule working
       when an extension inserts an item somewhere inside the run. */
    for (let a = i; a < end; a++) {
      for (let b = a + 1; b < end; b++) {
        const keep = visible[a];
        const extra = visible[b];
        if (extra.id) autoHidden.add(extra.id);
        if (keep.id && extra.id) pairs.push({ keep: keep.id, extra: extra.id });
      }
    }
    i = end;
  }

  return { autoHidden, leading, pairs };
}

/* Union across all scenarios for the preview: which separators are
   auto-hidden under default prefs (ghosts). */
export function analyzeSeparators(hiddenIds) {
  const autoHidden = new Set();
  const leading = new Set();
  const pairs = new Map();
  for (const scenario of SCENARIOS) {
    const result = analyzeScenario(scenario, hiddenIds);
    for (const id of result.autoHidden) autoHidden.add(id);
    for (const id of result.leading) leading.add(id);
    for (const pair of result.pairs) pairs.set(pair.keep + ">" + pair.extra, pair);
  }
  return { autoHidden, leading: [...leading], pairs: [...pairs.values()] };
}

const SAFE_ID = /^[A-Za-z][A-Za-z0-9_-]*$/;

/* contexts in the menu's "all items" scenario = runtime/pref-gated (Sync's
   Send to Device, spell suggestions, extensions, ...): may or may not be
   visible at runtime. */
function isConditional(node, menu) {
  const allIds = menu.scenarios.filter((s) => s.all).map((s) => s.id);
  return Array.isArray(node.contexts) && node.contexts.length === 1 && allIds.includes(node.contexts[0]);
}
function visibleInScenario(node, scenario) {
  return Array.isArray(node.contexts) && node.contexts.includes(scenario);
}
function canBeVisibleInScenario(node, scenario, menu) {
  return visibleInScenario(node, scenario) || isConditional(node, menu);
}

/* Conservative plan for the CSS cleanup rules of one menu. Unlike
   analyzeScenario (which models default prefs for the preview ghosts), this
   treats every runtime-conditional node as "could be hidden", so rules are
   emitted for every separator pair / leading separator that could turn into a
   leftover in any runtime combination (Sync items, extensions, prefs). */
export function cleanupRules(hiddenIds, menuId) {
  const menu = getMenu(menuId);
  if (!menu) return { leading: [], pairs: [] };
  const nodes = menu.nodes;
  const scenarios = menu.scenarios.filter((s) => !s.all).map((s) => s.id);
  const leading = [];
  const leadingSeen = new Set();
  const pairs = [];
  const pairSeen = new Set();

  const usable = (node) => !!node.id && !!nodeSelector(node) && !hiddenIds.has(node.id);

  for (const scenario of scenarios) {
    /* Separators never block adjacency. Any other node can be out of the way
       in this scenario if we hide it or it is not unconditionally visible
       here (other-context or runtime-conditional). */
    const hideable = (node) =>
      node.type === "separator" || (node.id && hiddenIds.has(node.id)) || !visibleInScenario(node, scenario);

    for (let j = 0; j < nodes.length; j++) {
      const extra = nodes[j];
      if (extra.type !== "separator" || !usable(extra) || !canBeVisibleInScenario(extra, scenario, menu)) continue;

      let beforeHidden = true;
      for (let x = 0; x < j; x++) {
        if (!hideable(nodes[x])) {
          beforeHidden = false;
          break;
        }
      }
      if (beforeHidden && !leadingSeen.has(extra.id)) {
        leadingSeen.add(extra.id);
        leading.push(extra.id);
      }

      for (let i = 0; i < j; i++) {
        const keep = nodes[i];
        if (keep.type !== "separator" || !usable(keep) || !canBeVisibleInScenario(keep, scenario, menu)) continue;
        const key = keep.id + ">" + extra.id;
        if (pairSeen.has(key)) continue;
        let betweenHidden = true;
        for (let x = i + 1; x < j; x++) {
          if (!hideable(nodes[x])) {
            betweenHidden = false;
            break;
          }
        }
        if (betweenHidden) {
          pairSeen.add(key);
          pairs.push({ keep: keep.id, extra: extra.id });
        }
      }
    }
  }
  return { leading, pairs };
}
