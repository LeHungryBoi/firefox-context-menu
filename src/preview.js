/* Preview pane: renders the simulated Firefox menu for the selected menu/scenario. */

import { el, renderIconElement } from "./dom.js";
import { NAV_ICONS } from "./icons.js";
import { MENU_DATA, getMenu, getScenario, isCheckLike, labelFor } from "./menu-model.js";
import { getState, getSelected, isHidden, hasIcon } from "./state.js";
import { nativeLayout, analyzeScenario } from "./separators.js";

function isSelected(selected, kind, id) {
  return !!(selected && selected.kind === kind && selected.id === id);
}

/* Left-click toggles selection: clicking the selected row again deselects it. */
function toggleSelect(ctl, kind, id) {
  if (isSelected(getSelected(), kind, id)) ctl.select(null, null);
  else ctl.select(kind, id);
}

const ROW_TITLE = "Left-click: select · right-click: hide / restore · click the icon slot to edit the icon";

function currentScenario(state) {
  const scenario = getScenario(state.scenario) || MENU_DATA.scenarios[0];
  const menu = getMenu(scenario.menu) || MENU_DATA.menus[0];
  return { scenario, menu };
}

function visibleNodesForScenario(state, scenario, menu) {
  if (scenario.all) return menu.nodes;
  return nativeLayout(scenario.id);
}

export function renderMenu(ctl) {
  const state = getState();
  const selected = getSelected();
  const menu = document.getElementById("menu");
  menu.innerHTML = "";

  const { scenario, menu: menuInfo } = currentScenario(state);
  const nodes = visibleNodesForScenario(state, scenario, menuInfo);
  const hiddenIds = new Set(Object.keys(state.hidden).filter((id) => state.hidden[id]));
  const autoHidden = scenario.all ? new Set() : analyzeScenario(scenario.id, hiddenIds).autoHidden;
  const previewTitle = document.getElementById("preview-title");
  if (previewTitle) previewTitle.textContent = `Preview · ${menuInfo.label}`;

  for (const node of nodes) {
    if (node.type === "group") {
      menu.appendChild(renderNavGroup(node, state, selected, ctl));
    } else if (node.type === "separator") {
      menu.appendChild(renderSeparator(node, state, selected, ctl, autoHidden.has(node.id)));
    } else if (node.type === "menu" || node.type === "item") {
      menu.appendChild(renderMenuItem(node, state, selected, ctl));
      if (node.type === "menu" && scenario.all && node.children && node.children.length) {
        const block = el("div", { class: "submenu-block" });
        for (const child of node.children) block.appendChild(renderChildNode(child, state, selected, ctl));
        menu.appendChild(block);
      }
    }
  }
}

function renderChildNode(node, state, selected, ctl) {
  if (node.type === "separator") return renderSeparator(node, state, selected, ctl, false);
  if (node.type === "menu") {
    const wrap = el("div", {});
    wrap.appendChild(renderMenuItem(node, state, selected, ctl));
    return wrap;
  }
  return renderMenuItem(node, state, selected, ctl);
}

function renderNavGroup(group, state, selected, ctl) {
  const wrap = el("div", { class: "nav-group", "data-group": group.id || "" });
  for (const child of group.children || []) {
    if (child.type !== "item") continue;
    const hidden = isHidden(child.id);
    const btn = el("div", {
      class: "nav-btn" + (hidden ? " ghost" : "") + (isSelected(selected, "item", child.id) ? " selected" : ""),
      "data-nav-id": child.id,
      title: `${child.label} — ${ROW_TITLE}`,
      role: "menuitem",
    });
    if (hidden) btn.appendChild(el("span", { class: "hidden-mark", text: "✕" }));
    const iconKey = child.builtinIcon || child.id.replace("context-", "");
    const iconHtml = NAV_ICONS[iconKey];
    if (iconHtml) {
      const iconWrap = el("span", { class: "nav-icon" });
      iconWrap.innerHTML = iconHtml;
      btn.appendChild(iconWrap.firstChild);
    } else {
      btn.appendChild(el("span", { text: child.label }));
    }
    btn.addEventListener("click", (ev) => {
      ev.stopPropagation();
      toggleSelect(ctl, "item", child.id);
    });
    btn.addEventListener("contextmenu", (ev) => {
      ev.preventDefault();
      ev.stopPropagation();
      ctl.toggleHidden(child.id, { kind: "item", id: child.id });
    });
    wrap.appendChild(btn);
  }
  return wrap;
}

function renderMenuItem(node, state, selected, ctl) {
  const hidden = isHidden(node.id);
  const label = labelFor(node, state.scenario);
  const row = el("div", {
    class:
      "menu-row" +
      (hidden ? " ghost" : "") +
      (isSelected(selected, "item", node.id) ? " selected" : "") +
      (node.kind ? " check-row-item" : ""),
    "data-item-id": node.id || "",
    role: "menuitem",
    title: node.id ? `${label} — ${ROW_TITLE}` : "",
  });

  if (isCheckLike(node)) {
    row.appendChild(el("span", { class: "row-check" + (node.kind === "radio" ? " radio" : "") }));
  } else {
    /* Only show an icon slot for items that actually have an icon in Firefox,
       or that the user gave a custom icon; icon-less items stay icon-less. */
    const custom = hasIcon(node.id) ? state.icons[node.id] : "";
    if (custom || node.iconic) {
      const slot = el("span", {
        class: "row-icon editable" + (custom ? "" : " empty"),
        title: "Click to edit vector icon",
      });
      if (custom) {
        const icon = renderIconElement(custom, false);
        if (icon) slot.appendChild(icon);
      }
      slot.addEventListener("click", (ev) => {
        ev.stopPropagation();
        ctl.select("item", node.id);
        const ta = document.getElementById("icon-input");
        if (ta) ta.focus();
      });
      row.appendChild(slot);
    }
  }

  row.appendChild(el("span", { class: "row-label", text: label }));
  if (node.badge) {
    row.appendChild(el("span", { class: "row-badge " + node.badge, text: node.badge === "beta" ? "Beta" : "New" }));
  }
  if (hidden) row.appendChild(el("span", { class: "row-tag hidden-tag", text: "hidden" }));
  if (node.type === "menu") row.appendChild(el("span", { class: "submenu-arrow", text: "›" }));

  row.addEventListener("click", () => {
    if (!node.id) return;
    toggleSelect(ctl, "item", node.id);
  });

  row.addEventListener("contextmenu", (ev) => {
    ev.preventDefault();
    ev.stopPropagation();
    if (!node.id) return;
    ctl.toggleHidden(node.id, { kind: "item", id: node.id });
  });

  return row;
}

function separatorSettingsFor(state, id) {
  const entry = id ? state.sepLabels[id] : null;
  return {
    mode: entry && entry.mode ? entry.mode : "none",
    value: entry && entry.value ? entry.value : "",
  };
}

function applySeparatorStyle(sepEl, lineEl, style) {
  const padding = style.paddingBlock === null ? 4 : style.paddingBlock;
  sepEl.style.paddingTop = `${padding}px`;
  sepEl.style.paddingBottom = `${padding}px`;
  sepEl.style.gap = `${style.gap}px`;
  lineEl.style.height = `${style.thickness}px`;
}

function renderSeparator(node, state, selected, ctl, autoHidden = false) {
  if (!node.id) {
    const sep = el("div", { class: "menu-sep unnamed", title: "Unnamed separator (cannot be targeted)" });
    const line = el("span", { class: "sep-preview-line" });
    applySeparatorStyle(sep, line, state.sepStyle);
    sep.appendChild(line);
    return sep;
  }

  const hidden = isHidden(node.id);
  const autoGhost = autoHidden && !hidden;
  const sep = el("div", {
    class:
      "menu-sep" +
      (isSelected(selected, "separator", node.id) ? " selected" : "") +
      (hidden || autoGhost ? " ghost" : "") +
      (autoGhost ? " auto-hidden" : ""),
    "data-sep-id": node.id,
    title:
      `${node.id} — left-click: edit · right-click: hide separator` +
      (autoGhost ? " · auto-hidden: leftover separator with nothing visible around it" : ""),
    role: "separator",
  });

  const { mode, value } = separatorSettingsFor(state, node.id);
  const trimmed = value.trim();
  if (mode !== "none" && trimmed) {
    const labelEl = el("span", {
      class: "sep-preview-label" + (state.sepStyle.uppercase ? "" : " uppercase-off"),
    });
    labelEl.style.fontSize = `${state.sepStyle.fontSize}px`;
    if (mode === "icon") {
      const icon = renderIconElement(trimmed, true);
      if (icon) labelEl.appendChild(icon);
      else labelEl.textContent = trimmed;
    } else {
      labelEl.textContent = trimmed;
    }
    sep.appendChild(labelEl);
  }

  const line = el("span", { class: "sep-preview-line" });
  applySeparatorStyle(sep, line, state.sepStyle);
  sep.appendChild(line);

  sep.addEventListener("click", (ev) => {
    ev.stopPropagation();
    toggleSelect(ctl, "separator", node.id);
  });

  sep.addEventListener("contextmenu", (ev) => {
    ev.preventDefault();
    ev.stopPropagation();
    ctl.toggleHidden(node.id, { kind: "separator", id: node.id });
  });

  return sep;
}
