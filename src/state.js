/* Editor state: persisted settings + the current preview selection. */

import { MENU_DATA } from "./data/menu.js";

const STORAGE_KEY = "fx-context-menu-editor-v1";

export const DEFAULT_SEP_STYLE = {
  gap: 8,
  thickness: 1,
  paddingBlock: null,
  fontSize: 10,
  uppercase: true,
};

export function defaultState() {
  return {
    scenario: "page",
    hidden: {},
    icons: {},
    sepLabels: {},
    sepStyle: { ...DEFAULT_SEP_STYLE },
  };
}

let state = defaultState();
let selected = null; // { kind: "item" | "separator", id: string }

export function getState() {
  return state;
}

export function setState(next) {
  state = next;
}

export function getSelected() {
  return selected;
}

export function setSelected(next) {
  selected = next;
}

export function isHidden(id) {
  return !!(id && state.hidden[id]);
}

export function hasIcon(id) {
  return !!(id && state.icons[id] && state.icons[id].trim());
}

export function anyIcons() {
  return Object.keys(state.icons).some((id) => state.icons[id] && state.icons[id].trim());
}

export function hasSeparatorLabel(id) {
  const entry = id && state.sepLabels[id];
  return !!(entry && entry.mode && entry.mode !== "none" && entry.value && entry.value.trim());
}

/* Validates raw saved data (localStorage payload or imported JSON) into a
   complete state object, falling back to defaults for missing/broken fields. */
export function normalizeState(saved) {
  const next = defaultState();
  if (!saved || typeof saved !== "object") return next;
  if (typeof saved.scenario === "string" && MENU_DATA.scenarios.some((s) => s.id === saved.scenario)) {
    next.scenario = saved.scenario;
  }
  if (saved.hidden && typeof saved.hidden === "object") next.hidden = saved.hidden;
  if (saved.icons && typeof saved.icons === "object") next.icons = saved.icons;
  if (saved.sepLabels && typeof saved.sepLabels === "object") next.sepLabels = saved.sepLabels;
  if (saved.sepStyle && typeof saved.sepStyle === "object") {
    const style = saved.sepStyle;
    next.sepStyle = {
      ...DEFAULT_SEP_STYLE,
      gap: Number.isFinite(Number(style.gap)) ? Number(style.gap) : DEFAULT_SEP_STYLE.gap,
      thickness: Number.isFinite(Number(style.thickness)) ? Number(style.thickness) : DEFAULT_SEP_STYLE.thickness,
      paddingBlock:
        style.paddingBlock === null || style.paddingBlock === undefined || style.paddingBlock === ""
          ? null
          : Number.isFinite(Number(style.paddingBlock))
            ? Number(style.paddingBlock)
            : null,
      fontSize: Number.isFinite(Number(style.fontSize)) ? Number(style.fontSize) : DEFAULT_SEP_STYLE.fontSize,
      uppercase: style.uppercase !== false,
    };
  }
  return next;
}

export function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return;
    state = normalizeState(JSON.parse(raw));
  } catch (err) {
    /* ignore broken localStorage data */
  }
}

export function saveState() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch (err) {
    /* localStorage can be unavailable on some file:// setups */
  }
}

export function resetStoredState() {
  state = defaultState();
  selected = null;
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch (err) {
    /* ignore */
  }
}
