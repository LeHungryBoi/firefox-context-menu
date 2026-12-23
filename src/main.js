/* App bootstrap: builds the controller shared by preview and inspector, wires buttons. */

import { renderMenu } from "./preview.js";
import { renderSelectionInspector, initStyleControls, syncStyleInputs } from "./inspector.js";
import { generateCSS } from "./css.js";
import { generatePowerShell, buildDeployCommand } from "./powershell.js";
import { copyText, downloadFile, showToast } from "./clipboard.js";
import { MENU_DATA, searchItems } from "./menu-model.js";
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
  for (const sc of MENU_DATA.scenarios) {
    const opt = document.createElement("option");
    opt.value = sc.id;
    opt.textContent = sc.label;
    if (sc.id === getState().scenario) opt.selected = true;
    select.appendChild(opt);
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

function scenarioLabel(id) {
  const sc = MENU_DATA.scenarios.find((s) => s.id === id);
  return sc ? sc.label : id;
}

/* Live search: list matching items while typing; picking one switches the
   preview context if needed, scrolls to the row and flashes a highlight. */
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
    const contexts = item.contexts || [];
    if (state.scenario !== "all" && !contexts.includes(state.scenario)) {
      const next =
        MENU_DATA.scenarios.map((s) => s.id).find((id) => id !== "all" && contexts.includes(id)) || "all";
      state.scenario = next;
      saveState();
      document.getElementById("scenario").value = next;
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
    for (const item of items) {
      const row = el("button", { type: "button", class: "search-result" });
      row.appendChild(el("span", { class: "sr-label", text: item.label || item.id }));
      row.appendChild(el("code", { class: "sr-id", text: item.id || "(no id)" }));
      const contexts = item.contexts || ["all"];
      row.appendChild(
        el("span", {
          class: "sr-contexts",
          text: contexts.includes("all") ? "All contexts" : contexts.map(scenarioLabel).join(" · "),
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
  document.getElementById("version-sub").textContent = `Firefox ${MENU_DATA.firefox} · page right-click menu`;
  initScenarioSelect();
  initStyleControls(ctl);
  initButtons();
  initSearch(ctl);
  initBackup(ctl);
  ctl.refreshAll();
}

document.addEventListener("DOMContentLoaded", init);
