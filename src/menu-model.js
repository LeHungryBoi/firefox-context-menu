/* Index of the generated Firefox context-menu trees: the page context menu
   (#contentAreaContextMenu), the tab context menu (#tabContextMenu) and the
   empty vertical-tabs strip menu (#toolbar-context-menu). */

import { MENU_DATA } from "./data/menu.js";

const nodeById = new Map();
const nodeMenuId = new Map();
const menuById = new Map();
const scenarioById = new Map();

function indexNodes(nodes, menuId) {
  for (const node of nodes) {
    if (node.id && !nodeById.has(node.id)) {
      nodeById.set(node.id, node);
      nodeMenuId.set(node.id, menuId);
    }
    if (node.children) indexNodes(node.children, menuId);
  }
}

for (const menu of MENU_DATA.menus) {
  menuById.set(menu.id, menu);
  indexNodes(menu.nodes, menu.id);
}
for (const scenario of MENU_DATA.scenarios) scenarioById.set(scenario.id, scenario);

export function getNode(id) {
  return id ? nodeById.get(id) : undefined;
}

/* Menu id ("page" | "tab" | "tabstrip") that a node belongs to. */
export function getNodeMenuId(id) {
  return id ? nodeMenuId.get(id) : undefined;
}

export function getMenu(id) {
  return menuById.get(id);
}

export function getScenario(id) {
  return scenarioById.get(id);
}

/* CSS selector relative to the menu root: "#id", or the stored selector for
   runtime-created items (e.g. ".share-tab-url-item"). */
export function nodeSelector(node) {
  if (!node) return null;
  if (node.selector) return node.selector;
  if (node.id && /^[A-Za-z][A-Za-z0-9_-]*$/.test(node.id)) return "#" + node.id;
  return null;
}

/* Label shown for a node in a scenario; multi-selection items carry an
   alternate labelMulti. */
export function labelFor(node, scenarioId) {
  if (!node) return "";
  if (node.labelMulti && typeof scenarioId === "string" && /-multi$/.test(scenarioId)) return node.labelMulti;
  return node.label || "";
}

/* Flat search across all menus by label, multi label or id. Results are
   shallow copies with the owning menuId attached. */
export function searchItems(query, limit = 30) {
  const q = query.trim().toLowerCase();
  if (!q) return [];
  const matches = [];
  const walk = (nodes, menuId) => {
    for (const node of nodes) {
      if (node.type === "item" || node.type === "menu") {
        const label = `${node.label || ""} ${node.labelMulti || ""}`.toLowerCase();
        const id = (node.id || "").toLowerCase();
        if (label.includes(q) || id.includes(q)) matches.push({ ...node, menuId });
      }
      if (node.children) walk(node.children, menuId);
    }
  };
  for (const menu of MENU_DATA.menus) walk(menu.nodes, menu.id);
  return matches.slice(0, limit);
}

export function isCheckLike(node) {
  return !!node && (node.kind === "checkbox" || node.kind === "radio");
}

export { MENU_DATA };
