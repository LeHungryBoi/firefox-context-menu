/* Right-hand inspector: edit the selected item/separator and global separator style. */

import { el, renderIconElement, svgForPreview } from "./dom.js";
import { PRESETS } from "./icons.js";
import { getNode, getScenario, isCheckLike, labelFor } from "./menu-model.js";
import { getState, getSelected, isHidden, DEFAULT_SEP_STYLE, saveState } from "./state.js";
import { analyzeScenario } from "./separators.js";

function presetButtons() {
  const row = el("div", { class: "icon-presets" });
  PRESETS.forEach((preset, index) => {
    const btn = el("button", {
      type: "button",
      class: "preset-btn",
      title: preset.name,
      "data-preset": String(index),
    });
    btn.innerHTML = svgForPreview(preset.svg);
    row.appendChild(btn);
  });
  return row;
}

/* Marks the preset that matches the current value as active. */
function markActivePresets(row, value) {
  const trimmed = (value || "").trim();
  for (const btn of row.querySelectorAll(".preset-btn")) {
    const preset = PRESETS[Number(btn.dataset.preset)];
    btn.classList.toggle("active", !!preset && preset.svg.trim() === trimmed);
  }
}

/* Clicking a preset assigns it; clicking the already-active preset clears
   the icon again (toggle). */
function wirePresets(row, textarea, ctl, apply) {
  const sync = () => markActivePresets(row, textarea.value);
  sync();
  textarea.addEventListener("input", sync);
  row.addEventListener("click", (ev) => {
    const btn = ev.target.closest?.(".preset-btn");
    if (!btn) return;
    const preset = PRESETS[Number(btn.dataset.preset)];
    if (!preset) return;
    const isSame = (textarea.value || "").trim() === preset.svg.trim();
    const next = isSame ? "" : preset.svg;
    textarea.value = next;
    apply(next);
    sync();
  });
}

function refreshIconCurrent(box, textEl, value) {
  box.innerHTML = "";
  const trimmed = (value || "").trim();
  const preview = renderIconElement(trimmed, false);
  if (preview) box.appendChild(preview);
  textEl.textContent = trimmed ? (trimmed.startsWith("<") ? "Inline SVG" : trimmed) : "No custom icon";
}

export function renderSelectionInspector(ctl) {
  const root = document.getElementById("selection-inspector");
  root.innerHTML = "";
  const selected = getSelected();

  if (!selected) {
    root.appendChild(
      el("div", {
        class: "insp-card empty-inspector",
        text: "Select an item or separator in the menu preview to edit it. Left-click selects (click again to deselect); right-click hides or restores an item. Click the icon slot left of an item to give it a vector icon; click a separator to add a label on the left of the line.",
      })
    );
    return;
  }

  const node = getNode(selected.id);
  if (!node) {
    ctl.select(null, null);
    return;
  }

  root.appendChild(selected.kind === "separator" ? renderSeparatorInspector(node, ctl) : renderItemInspector(node, ctl));
}

function renderItemInspector(node, ctl) {
  const state = getState();
  const hidden = isHidden(node.id);
  const card = el("div", { class: "insp-card" });

  card.appendChild(
    el("div", { class: "insp-title-row" }, [
      el("span", { class: "type-badge", text: node.type === "menu" ? "Submenu" : "Menu item" }),
      el("code", { class: "insp-id", text: node.id || "(no id)" }),
    ])
  );
  card.appendChild(el("div", { class: "insp-name", text: labelFor(node, state.scenario) }));

  const actions = el("div", { class: "row-actions" });
  const hideBtn = el("button", {
    type: "button",
    class: "btn " + (hidden ? "primary" : "danger"),
    text: hidden ? "Restore to menu" : "Hide from menu",
  });
  hideBtn.addEventListener("click", () => ctl.toggleHidden(node.id));
  actions.appendChild(hideBtn);
  card.appendChild(actions);

  if (node.type === "menu" && node.children && node.children.length) {
    card.appendChild(
      el("p", {
        class: "hint",
        text: "Submenu contents appear in the preview when the scenario is set to All items.",
      })
    );
  }

  if (node.dynamic) {
    card.appendChild(
      el("p", {
        class: "hint",
        text: `Created at runtime by Firefox (no fixed id). It is targeted by its CSS selector ${node.selector} in the generated stylesheet.`,
      })
    );
  }

  if (isCheckLike(node)) {
    card.appendChild(
      el("p", {
        class: "hint",
        text: "Checkbox and radio items keep Firefox's built-in checkmark, so custom icons are not applied to them.",
      })
    );
    return card;
  }

  const iconValue = state.icons[node.id] || "";
  const field = el("div", { class: "field" });
  field.appendChild(el("span", { class: "field-label", text: "Vector icon" }));

  const current = el("div", { class: "icon-current" });
  const currentBox = el("div", { class: "icon-current-box" });
  const currentText = el("div", { class: "icon-current-text" });
  refreshIconCurrent(currentBox, currentText, iconValue);
  current.append(currentBox, currentText);
  field.appendChild(current);

  field.appendChild(
    el("span", {
      class: "hint",
      text: 'Pick a preset or paste raw <svg>…</svg>, a data:image/svg+xml URI, or an image URL. Icons are applied as a CSS mask in the menu, so they follow the menu text color; solid fills/strokes and context-fill both work.',
    })
  );

  const textarea = el("textarea", {
    id: "icon-input",
    rows: "4",
    spellcheck: "false",
    placeholder: '<svg viewBox="0 0 16 16" ...><path .../></svg>',
  });
  textarea.value = iconValue;
  textarea.addEventListener("input", () => {
    ctl.setItemIcon(node.id, textarea.value);
    refreshIconCurrent(currentBox, currentText, textarea.value);
    ctl.updateMenuAndCSS();
  });

  const presets = presetButtons();
  wirePresets(presets, textarea, ctl, (value) => {
    ctl.setItemIcon(node.id, value);
    refreshIconCurrent(currentBox, currentText, value);
    ctl.updateMenuAndCSS();
  });
  field.appendChild(presets);
  field.appendChild(textarea);

  const clearBtn = el("button", { type: "button", class: "btn ghost", text: "Clear icon" });
  clearBtn.addEventListener("click", () => {
    textarea.value = "";
    ctl.setItemIcon(node.id, "");
    refreshIconCurrent(currentBox, currentText, "");
    ctl.updateMenuAndCSS();
  });
  field.appendChild(clearBtn);

  if (node.iconic) {
    field.appendChild(
      el("p", {
        class: "hint",
        text: "This item has a built-in icon; setting a custom icon replaces it.",
      })
    );
  }

  card.appendChild(field);
  return card;
}

function renderSeparatorInspector(node, ctl) {
  const state = getState();
  const hidden = isHidden(node.id);
  const card = el("div", { class: "insp-card" });

  card.appendChild(
    el("div", { class: "insp-title-row" }, [
      el("span", { class: "type-badge sep", text: "Separator" }),
      el("code", { class: "insp-id", text: node.id }),
    ])
  );

  const actions = el("div", { class: "row-actions" });
  const hideBtn = el("button", {
    type: "button",
    class: "btn " + (hidden ? "primary" : "danger"),
    text: hidden ? "Restore separator" : "Hide separator",
  });
  hideBtn.addEventListener("click", () => ctl.toggleHidden(node.id));
  actions.appendChild(hideBtn);
  card.appendChild(actions);

  const scenario = getScenario(getState().scenario);
  if (!hidden && scenario && !scenario.all) {
    const hiddenIds = new Set(Object.keys(state.hidden).filter((id) => state.hidden[id]));
    if (analyzeScenario(scenario.id, hiddenIds).autoHidden.has(node.id)) {
      card.appendChild(
        el("p", {
          class: "hint",
          text: "Auto-hidden in this preview context: after the items you hid it would separate nothing, so the generated CSS hides it here automatically and keeps it in contexts where it is still needed.",
        })
      );
    }
  }

  const entry = state.sepLabels[node.id] || { mode: "none", value: "" };
  const modeField = el("div", { class: "field" });
  modeField.appendChild(el("label", { for: "sep-mode", text: "Left label / icon" }));
  const modeSelect = el("select", { id: "sep-mode" });
  for (const [value, label] of [
    ["none", "None (plain line)"],
    ["text", "Small text"],
    ["icon", "Vector icon"],
  ]) {
    const opt = el("option", { value, text: label });
    if ((entry.mode || "none") === value) opt.selected = true;
    modeSelect.appendChild(opt);
  }
  modeField.appendChild(modeSelect);
  card.appendChild(modeField);

  const mode = entry.mode || "none";
  if (mode === "text") {
    const field = el("div", { class: "field" });
    field.appendChild(el("label", { for: "sep-text-input", text: "Label text" }));
    const input = el("input", {
      id: "sep-text-input",
      type: "text",
      placeholder: "e.g. Page, Link, Tools",
      spellcheck: "false",
    });
    input.value = entry.value || "";
    input.addEventListener("input", () => {
      ctl.setSepLabel(node.id, "text", input.value);
      ctl.updateMenuAndCSS();
    });
    field.appendChild(input);
    field.appendChild(
      el("p", {
        class: "hint",
        text: "Shown on the left of the line. Text is uppercased in the preview and in the generated CSS unless you turn off that option below.",
      })
    );
    card.appendChild(field);
  } else if (mode === "icon") {
    const field = el("div", { class: "field" });
    field.appendChild(el("span", { class: "field-label", text: "Icon (raw SVG, data URI, or URL)" }));

    const current = el("div", { class: "icon-current" });
    const currentBox = el("div", { class: "icon-current-box" });
    const currentText = el("div", { class: "icon-current-text" });
    refreshIconCurrent(currentBox, currentText, entry.value || "");
    current.append(currentBox, currentText);
    field.appendChild(current);

    const textarea = el("textarea", {
      id: "sep-icon-input",
      rows: "4",
      spellcheck: "false",
      placeholder: '<svg viewBox="0 0 16 16" ...>...</svg>',
    });
    textarea.value = entry.value || "";
    textarea.addEventListener("input", () => {
      ctl.setSepLabel(node.id, "icon", textarea.value);
      refreshIconCurrent(currentBox, currentText, textarea.value);
      ctl.updateMenuAndCSS();
    });

    const presets = presetButtons();
    wirePresets(presets, textarea, ctl, (value) => {
      ctl.setSepLabel(node.id, "icon", value);
      refreshIconCurrent(currentBox, currentText, value);
      ctl.updateMenuAndCSS();
    });
    field.appendChild(presets);
    field.appendChild(textarea);
    card.appendChild(field);
  }

  card.appendChild(
    el("p", {
      class: "hint",
      text: "Line thickness, gap and vertical padding are shared by every separator and live in the Separator style card below.",
    })
  );

  modeSelect.addEventListener("change", () => {
    const currentValue = getState().sepLabels[node.id]?.value || "";
    if (modeSelect.value === "none") ctl.setSepLabel(node.id, "none", "");
    else ctl.setSepLabel(node.id, modeSelect.value, currentValue);
    renderSelectionInspector(ctl);
    ctl.updateMenuAndCSS();
  });

  return card;
}

export function syncStyleInputs() {
  const style = getState().sepStyle;
  document.getElementById("sep-gap").value = style.gap;
  document.getElementById("sep-thickness").value = style.thickness;
  document.getElementById("sep-padding").value = style.paddingBlock === null ? "" : style.paddingBlock;
  document.getElementById("sep-fontsize").value = style.fontSize;
  document.getElementById("sep-uppercase").checked = !!style.uppercase;
}

function readStyleInputs() {
  const state = getState();
  const num = (value, fallback, min, max) => {
    const parsed = Number(value);
    if (!Number.isFinite(parsed)) return fallback;
    return Math.min(max, Math.max(min, parsed));
  };
  const paddingRaw = document.getElementById("sep-padding").value.trim();
  state.sepStyle = {
    gap: num(document.getElementById("sep-gap").value, DEFAULT_SEP_STYLE.gap, 0, 40),
    thickness: num(document.getElementById("sep-thickness").value, DEFAULT_SEP_STYLE.thickness, 1, 6),
    paddingBlock: paddingRaw === "" ? null : num(paddingRaw, null, 0, 30),
    fontSize: num(document.getElementById("sep-fontsize").value, DEFAULT_SEP_STYLE.fontSize, 6, 24),
    uppercase: document.getElementById("sep-uppercase").checked,
  };
  saveState();
}

export function initStyleControls(ctl) {
  syncStyleInputs();
  for (const id of ["sep-gap", "sep-thickness", "sep-padding", "sep-fontsize", "sep-uppercase"]) {
    document.getElementById(id).addEventListener("input", () => {
      readStyleInputs();
      ctl.updateMenuAndCSS();
    });
  }
}
