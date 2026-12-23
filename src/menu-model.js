/* Index of the generated Firefox context-menu tree. */

import { MENU_DATA } from "./data/menu.js";

const nodeById = new Map();

function indexNodes(nodes) {
  for (const node of nodes) {
    if (node.id && !nodeById.has(node.id)) nodeById.set(node.id, node);
    if (node.children) indexNodes(node.children);
  }
}
indexNodes(MENU_DATA.nodes);

export function getNode(id) {
  return id ? nodeById.get(id) : undefined;
}

/* Flat search across all items and submenus by label or id. */
export function searchItems(query, limit = 30) {
  const q = query.trim().toLowerCase();
  if (!q) return [];
  const matches = [];
  const walk = (nodes) => {
    for (const node of nodes) {
      if (node.type === "item" || node.type === "menu") {
        const label = (node.label || "").toLowerCase();
        const id = (node.id || "").toLowerCase();
        if (label.includes(q) || id.includes(q)) matches.push(node);
      }
      if (node.children) walk(node.children);
    }
  };
  walk(MENU_DATA.nodes);
  return matches.slice(0, limit);
}

export function isCheckLike(node) {
  return !!node && (node.kind === "checkbox" || node.kind === "radio");
}

export { MENU_DATA };
