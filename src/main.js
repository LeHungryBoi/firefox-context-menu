/* App bootstrap: builds the controller shared by preview and inspector, wires buttons. */

import { renderMenu } from "./preview.js";
import { renderSelectionInspector, initStyleControls, syncStyleInputs } from "./inspector.js";
import { generateCSS } from "./css.js";
import { generatePowerShell } from "./powershell.js";
import { copyText, downloadFile, showToast } from "./clipboard.js";
import { MENU_DATA } from "./menu-model.js";
import {
  getState,
  getSelected,
  setSelected,
  loadState,
  saveState,
  resetStoredState,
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
    scriptOutput.value = script;
    const copied = await copyText(script);
    dialogNote.textContent = copied
      ? "Script copied to clipboard. If you edit more settings later, copy it again and re-run."
      : "Copying was blocked. Select the script below and copy it manually, or use Copy again.";
    if (typeof dialog.showModal === "function") dialog.showModal();
    else dialog.setAttribute("open", "");
    showToast(copied ? "PowerShell deploy script copied." : "Clipboard blocked — copy the script from the dialog.");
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

function init() {
  loadState();
  document.getElementById("version-sub").textContent = `Firefox ${MENU_DATA.firefox} · page right-click menu`;
  initScenarioSelect();
  initStyleControls(ctl);
  initButtons();
  ctl.refreshAll();
}

document.addEventListener("DOMContentLoaded", init);
