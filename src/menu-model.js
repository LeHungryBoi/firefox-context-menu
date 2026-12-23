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

export function isCheckLike(node) {
  return !!node && (node.kind === "checkbox" || node.kind === "radio");
}

export { MENU_DATA };
