/* App bootstrap: builds the controller shared by preview and inspector, wires buttons. */

import { renderMenu } from "./preview.js";
import { renderSelectionInspector, initStyleControls, syncStyleInputs } from "./inspector.js";
import { generateCSS } from "./css.js";
import { generatePowerShell, buildDeployCommand } from "./powershell.js";
import { copyText, downloadFile, showToast } from "./clipboard.js";
import { getMenu, getNodeMenuId, getScenario, labelFor, MENU_DATA, searchItems } from "./menu-model.js";
import { el } from "./dom.js";
import {
  getState,
  getSelected,
  setSelected,
  loadState,
  saveState,
  resetStoredState,
  normalizeState,
  setState,
} from "./state.js";

function updateGeneratedCSS() {
  document.getElementById("css-output").textContent = generateCSS(getState());
}

/* Controller passed to render modules so they can trigger state changes / re-renders. */
const ctl = {
  refreshAll() {
    renderMenu(ctl);
    renderSelectionInspector(ctl);
    updateGeneratedCSS();
  },

  select(kind, id) {
    setSelected(kind && id ? { kind, id } : null);
    renderMenu(ctl);
    renderSelectionInspector(ctl);
  },

  toggleHidden(id, nextSelection) {
    if (!id) return;
    const state = getState();
    if (state.hidden[id]) delete state.hidden[id];
    else state.hidden[id] = true;
    if (nextSelection !== undefined) setSelected(nextSelection);
    saveState();
    ctl.refreshAll();
  },

  setItemIcon(id, value) {
    const state = getState();
    const trimmed = (value || "").trim();
    if (trimmed) state.icons[id] = trimmed;
    else delete state.icons[id];
    saveState();
  },

  setSepLabel(id, mode, value) {
    const state = getState();
    if (!mode || mode === "none") delete state.sepLabels[id];
    else state.sepLabels[id] = { mode, value: value || "" };
    saveState();
  },

  updateMenuAndCSS() {
    renderMenu(ctl);
    updateGeneratedCSS();
  },
};

function initScenarioSelect() {
  const select = document.getElementById("scenario");
  for (const menu of MENU_DATA.menus) {
    const group = document.createElement("optgroup");
    group.label = menu.label;
    for (const sc of menu.scenarios) {
      const opt = document.createElement("option");
      opt.value = sc.id;
      opt.textContent = sc.label;
      if (sc.id === getState().scenario) opt.selected = true;
      group.appendChild(opt);
    }
    select.appendChild(group);
  }
  select.addEventListener("change", () => {
    getState().scenario = select.value;
    saveState();
    renderMenu(ctl);
  });
}

function initButtons() {
  const dialog = document.getElementById("deploy-dialog");
  const scriptOutput = document.getElementById("script-output");
  const dialogNote = document.getElementById("dialog-note");

  document.getElementById("btn-copy").addEventListener("click", async () => {
    const css = generateCSS(getState());
    const script = generatePowerShell(css);
    const command = await buildDeployCommand(css);
    scriptOutput.value = command;
    const readable = document.getElementById("script-readable");
    if (readable) readable.textContent = script;
    const copied = await copyText(command);
    dialogNote.textContent = copied
      ? "A single-line command was copied. Paste it into the elevated PowerShell window and press Enter — it runs immediately."
      : "Copying was blocked. Select the command below and copy it manually, or use Copy again.";
    if (typeof dialog.showModal === "function") dialog.showModal();
    else dialog.setAttribute("open", "");
    showToast(copied ? "Single-line PowerShell deploy command copied." : "Clipboard blocked — copy the command from the dialog.");
  });

  document.getElementById("btn-dialog-copy").addEventListener("click", async () => {
    const copied = await copyText(scriptOutput.value);
    dialogNote.textContent = copied
      ? "Script copied to clipboard."
      : "Copying was blocked. Select the text in the box and copy it manually.";
    if (copied) showToast("PowerShell script copied.");
  });

  document.getElementById("btn-copy-css").addEventListener("click", async () => {
    const copied = await copyText(generateCSS(getState()));
    showToast(copied ? "userChrome.css copied." : "Clipboard blocked — copy the CSS from the box manually.");
  });

  document.getElementById("btn-download-css").addEventListener("click", () => {
    downloadFile("userChrome.css", generateCSS(getState()), "text/css");
    showToast("Downloading userChrome.css.");
  });

  document.getElementById("btn-reset").addEventListener("click", () => {
    resetStoredState();
    document.getElementById("scenario").value = getState().scenario;
    syncStyleInputs();
    ctl.refreshAll();
    showToast("All changes reset.");
  });
}

/* Live search: list matching items while typing; picking one switches the
   preview menu/scenario if needed, scrolls to the row and flashes a highlight. */
function initSearch(ctl) {
  const input = document.getElementById("menu-search");
  const panel = document.getElementById("search-results");
  if (!input || !panel) return;

  const close = () => {
    panel.innerHTML = "";
    panel.hidden = true;
  };

  const gotoItem = (item) => {
    const state = getState();
    const menu = getMenu(item.menuId || getNodeMenuId(item.id));
    const contexts = item.contexts || [];
    const cur = getScenario(state.scenario);
    const visibleHere = cur && contexts.includes(cur.id);
    if (menu && (!cur || cur.menu !== menu.id || (!cur.all && !visibleHere))) {
      const next =
        menu.scenarios.find((s) => !s.all && contexts.includes(s.id)) ||
        menu.scenarios.find((s) => s.all) ||
        menu.scenarios[0];
      if (next) {
        state.scenario = next.id;
        saveState();
        document.getElementById("scenario").value = next.id;
      }
    }
    ctl.select("item", item.id);
    close();
    input.value = "";
    const row = document.querySelector(
      `[data-item-id="${CSS.escape(item.id)}"], [data-nav-id="${CSS.escape(item.id)}"]`
    );
    if (row) {
      row.scrollIntoView({ behavior: "smooth", block: "center" });
      row.classList.remove("flash");
      void row.offsetWidth; /* restart the animation if it is already flashing */
      row.classList.add("flash");
      setTimeout(() => row.classList.remove("flash"), 1900);
    }
  };

  const renderResults = () => {
    const query = input.value;
    if (!query.trim()) {
      close();
      return;
    }
    const items = searchItems(query);
    panel.innerHTML = "";
    if (!items.length) {
      panel.appendChild(el("div", { class: "search-empty", text: "No matching menu items." }));
    }
    const cur = getScenario(getState().scenario);
    for (const item of items) {
      const row = el("button", { type: "button", class: "search-result" });
      const menu = getMenu(item.menuId);
      const label = cur && cur.menu === item.menuId ? labelFor(item, cur.id) : item.label || item.id;
      row.appendChild(el("span", { class: "sr-label", text: label }));
      row.appendChild(el("code", { class: "sr-id", text: item.id || "(no id)" }));
      const contexts = item.contexts || [];
      const scoped = menu
        ? menu.scenarios.filter((sc) => !sc.all && contexts.includes(sc.id)).map((sc) => sc.label)
        : [];
      row.appendChild(
        el("span", {
          class: "sr-contexts",
          text: `${menu ? menu.label + " · " : ""}${scoped.length ? scoped.join(" · ") : "All items only"}`,
        })
      );
      row.addEventListener("click", () => gotoItem(item));
      panel.appendChild(row);
    }
    panel.hidden = false;
  };

  input.addEventListener("input", renderResults);
  input.addEventListener("keydown", (ev) => {
    if (ev.key === "Enter") {
      const first = panel.querySelector(".search-result");
      if (first) first.click();
    } else if (ev.key === "Escape") {
      input.value = "";
      close();
      input.blur();
    }
  });
  document.addEventListener("click", (ev) => {
    if (!panel.hidden && ev.target !== input && !panel.contains(ev.target)) close();
  });
}

/* Settings are auto-saved to localStorage; export/import for backups and
   moving a configuration between browsers or machines. */
function initBackup(ctl) {
  document.getElementById("btn-export").addEventListener("click", () => {
    const payload = {
      app: "firefox-context-menu-editor",
      version: 1,
      exportedAt: new Date().toISOString(),
      state: getState(),
    };
    downloadFile("firefox-context-menu-settings.json", JSON.stringify(payload, null, 2), "application/json");
    showToast("Settings exported as JSON.");
  });

  const fileInput = document.getElementById("import-file");
  document.getElementById("btn-import").addEventListener("click", () => fileInput.click());
  fileInput.addEventListener("change", async () => {
    const file = fileInput.files && fileInput.files[0];
    if (!file) return;
    try {
      const parsed = JSON.parse(await file.text());
      const raw = parsed && typeof parsed === "object" && parsed.state ? parsed.state : parsed;
      setState(normalizeState(raw));
      saveState();
      document.getElementById("scenario").value = getState().scenario;
      syncStyleInputs();
      ctl.refreshAll();
      showToast("Settings imported.");
    } catch (err) {
      showToast("Import failed — that file is not a settings export.");
    }
    fileInput.value = "";
  });
}

function init() {
  loadState();
  document.getElementById("version-sub").textContent = `Firefox ${MENU_DATA.firefox} · page, tab & tab strip menus`;
  initScenarioSelect();
  initStyleControls(ctl);
  initButtons();
  initSearch(ctl);
  initBackup(ctl);
  ctl.refreshAll();
}

document.addEventListener("DOMContentLoaded", init);
