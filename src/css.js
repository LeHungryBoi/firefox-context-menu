/* Pure CSS generation: state -> userChrome.css text for the managed Firefox
   menus (#contentAreaContextMenu, #tabContextMenu, #toolbar-context-menu). */

import { getMenu, getNode, getNodeMenuId, isCheckLike, MENU_DATA, nodeSelector } from "./menu-model.js";
import { DEFAULT_SEP_STYLE, hasSeparatorLabel } from "./state.js";
import { cleanupRules } from "./separators.js";

const TRANSPARENT_SVG = 'url("data:image/svg+xml,%3Csvg xmlns=\'http://www.w3.org/2000/svg\' width=\'16\' height=\'16\'/%3E")';

function isRawSvg(value) {
  return /^\s*</.test(value);
}

function normalizeSvgColors(svg) {
  return svg.trim().replace(/context-fill/g, "currentColor").replace(/context-stroke/g, "currentColor");
}

function svgDataUri(svg) {
  return "data:image/svg+xml," + encodeURIComponent(svg);
}

function decodeSvgDataUri(value) {
  try {
    const comma = value.indexOf(",");
    if (comma < 0) return null;
    const meta = value.slice(0, comma);
    const payload = value.slice(comma + 1);
    return /;base64/i.test(meta) ? decodeURIComponent(escape(atob(payload))) : decodeURIComponent(payload);
  } catch (err) {
    return null;
  }
}

/* Turns raw SVG / data URI / URL into a CSS url() usable as a mask image.
   Masking lets data-URI SVGs inherit the menu text color without context-fill. */
function maskCssUrl(value) {
  const trimmed = (value || "").trim();
  if (/^url\(/i.test(trimmed)) return trimmed;
  if (isRawSvg(trimmed)) return 'url("' + svgDataUri(normalizeSvgColors(trimmed)) + '")';
  if (/^data:image\/svg\+xml/i.test(trimmed)) {
    const decoded = decodeSvgDataUri(trimmed);
    if (decoded && /<svg/i.test(decoded)) return 'url("' + svgDataUri(normalizeSvgColors(decoded)) + '")';
  }
  return 'url("' + trimmed.replace(/\\/g, "\\\\").replace(/"/g, '\\"').replace(/[\r\n]+/g, " ") + '")';
}

function cssString(value) {
  return '"' + String(value).replace(/\\/g, "\\\\").replace(/"/g, '\\"').replace(/[\r\n]+/g, "\\a ") + '"';
}

function isStyleDirty(style) {
  return (
    style.gap !== DEFAULT_SEP_STYLE.gap ||
    style.thickness !== DEFAULT_SEP_STYLE.thickness ||
    style.paddingBlock !== DEFAULT_SEP_STYLE.paddingBlock ||
    style.fontSize !== DEFAULT_SEP_STYLE.fontSize ||
    style.uppercase !== DEFAULT_SEP_STYLE.uppercase
  );
}

function pushIconBaseRule(lines, root) {
  lines.push(`${root} :is(menuitem, menu):not(`);
  lines.push(`  .menuitem-iconic,`);
  lines.push(`  .menu-iconic,`);
  lines.push(`  [image],`);
  lines.push(`  [type="checkbox"],`);
  lines.push(`  [type="radio"]`);
  lines.push(`) > .menu-icon {`);
  lines.push("  display: revert !important;");
  lines.push("  visibility: inherit !important;");
  lines.push(`  content: ${TRANSPARENT_SVG} !important;`);
  lines.push("  background-color: transparent !important;");
  lines.push("  -moz-mask-image: var(--ctx-icon, none);");
  lines.push("  mask-image: var(--ctx-icon, none);");
  lines.push("  -moz-mask-size: 16px 16px;");
  lines.push("  mask-size: 16px 16px;");
  lines.push("  -moz-mask-position: center;");
  lines.push("  mask-position: center;");
  lines.push("  -moz-mask-repeat: no-repeat;");
  lines.push("  mask-repeat: no-repeat;");
  lines.push("}");
  lines.push("");
}

function pushIconSpecificRules(lines, root, selector, url, iconic) {
  lines.push(`${root} ${selector} {`);
  lines.push(`  --ctx-icon: ${url};`);
  lines.push("}");
  lines.push(`${root} ${selector} > .menu-icon {`);
  if (iconic) {
    lines.push("  display: revert !important;");
    lines.push("  visibility: inherit !important;");
    lines.push(`  content: ${TRANSPARENT_SVG} !important;`);
  }
  lines.push("  background-color: currentColor !important;");
  if (iconic) {
    lines.push("  -moz-mask-image: var(--ctx-icon) !important;");
    lines.push("  mask-image: var(--ctx-icon) !important;");
    lines.push("  -moz-mask-size: 16px 16px !important;");
    lines.push("  mask-size: 16px 16px !important;");
    lines.push("  -moz-mask-position: center !important;");
    lines.push("  mask-position: center !important;");
    lines.push("  -moz-mask-repeat: no-repeat !important;");
    lines.push("  mask-repeat: no-repeat !important;");
  }
  lines.push("}");
  lines.push("");
}

function pushHiddenRules(lines, menu, ids) {
  const sels = ids.map((id) => nodeSelector(getNode(id))).filter(Boolean);
  if (!sels.length) return;
  lines.push(`/* Hidden items and separators — ${menu.label} (${menu.selector}) */`);
  sels.forEach((sel, index) => lines.push(`${menu.selector} ${sel}${index < sels.length - 1 ? "," : " {"}`));
  lines.push("  display: none !important;");
  lines.push("}");
  lines.push("");
}

/* Hiding items with CSS bypasses Firefox's native separator cleanup
   (nsContextMenu.showHideSeparators / ToolbarContextMenu's hidden flags),
   which already ran before the CSS applies — leaving leading/trailing/duplicate
   separators behind. Re-run that cleanup dynamically on the visible children:
   `[hidden]` covers Firefox's own hiding, the selector list covers ours. The
   rules are position-independent (no item counting), so extension-injected
   items anywhere in the menu keep them working. */
function pushCleanupRules(lines, menu, ids) {
  const hiddenItems = ids.filter((id) => {
    const node = getNode(id);
    return node && node.type !== "separator";
  });
  if (!hiddenItems.length) return;
  const hiddenSels = ids.map((id) => nodeSelector(getNode(id))).filter(Boolean);
  const H = `:is(${hiddenSels.join(", ")})`;
  const VISITEM = `:is(menuitem, menu, menugroup):not([hidden]):not(${H})`;
  const plan = cleanupRules(new Set(ids), menu.id);

  lines.push(`/* Leftover separators (${menu.label}): re-run Firefox's separator cleanup on the remaining visible items */`);
  /* Trailing: any separator with no visible item after it. */
  lines.push(`${menu.selector} > menuseparator:not(:has(~ ${VISITEM})) {`);
  lines.push("  display: none !important;");
  lines.push("}");
  /* Leading: a separator with no visible item before it. */
  for (const id of plan.leading) {
    const sel = nodeSelector(getNode(id));
    if (!sel) continue;
    lines.push(`${menu.selector}:not(:has(> ${VISITEM} ~ ${sel})) > ${sel} {`);
    lines.push("  display: none !important;");
    lines.push("}");
  }
  /* Duplicate in a run: `keep` is visible and no visible item sits between
     `keep` and `extra`, so `extra` would just double the line. */
  for (const { keep, extra } of plan.pairs) {
    const keepSel = nodeSelector(getNode(keep));
    const extraSel = nodeSelector(getNode(extra));
    if (!keepSel || !extraSel) continue;
    lines.push(
      `${menu.selector}:has(> ${keepSel}:not([hidden])):not(:has(> ${keepSel} ~ ${VISITEM} ~ ${extraSel})) > ${extraSel} {`
    );
    lines.push("  display: none !important;");
    lines.push("}");
  }
  lines.push("");
}

export function generateCSS(state) {
  const lines = [];
  lines.push("/* Generated by Firefox Context Menu Editor */");
  lines.push(
    `/* Targets (Firefox ${MENU_DATA.firefox}): ${MENU_DATA.menus.map((m) => `${m.selector} — ${m.label}`).join("; ")} */`
  );
  lines.push("");

  const hiddenIds = Object.keys(state.hidden).filter((id) => state.hidden[id]);
  const iconIds = Object.keys(state.icons).filter(
    (id) => state.icons[id] && state.icons[id].trim() && getNode(id) && !isCheckLike(getNode(id))
  );
  const sepEntries = Object.keys(state.sepLabels).filter((id) => hasSeparatorLabel(id));

  for (const menu of MENU_DATA.menus) {
    const ids = hiddenIds.filter((id) => getNodeMenuId(id) === menu.id);
    if (!ids.length) continue;
    pushHiddenRules(lines, menu, ids);
    pushCleanupRules(lines, menu, ids);
  }

  for (const menu of MENU_DATA.menus) {
    const ids = iconIds.filter((id) => getNodeMenuId(id) === menu.id);
    if (!ids.length) continue;
    lines.push(
      `/* Vector icons — ${menu.label} (${menu.selector}): reserve a 16px icon gutter and use --ctx-icon per item (masked, so they follow text color) */`
    );
    pushIconBaseRule(lines, menu.selector);
    for (const id of ids) {
      const node = getNode(id);
      const sel = nodeSelector(node);
      if (!sel) continue;
      pushIconSpecificRules(lines, menu.selector, sel, maskCssUrl(state.icons[id]), !!node.iconic);
    }
  }

  if (sepEntries.length || isStyleDirty(state.sepStyle)) {
    const rootList = MENU_DATA.menus.map((m) => m.selector).join(",\n");
    const style = state.sepStyle;
    lines.push("/* Separators: optional label / icon on the left, line fills the rest */");
    lines.push(`${rootList} menuseparator {`);
    lines.push("  --_ctx-sep-color: var(--ctx-sep-line-color, var(--panel-separator-color));");
    lines.push(
      `  padding-block: ${style.paddingBlock === null ? "var(--space-xsmall)" : style.paddingBlock + "px"} !important;`
    );
    lines.push("  padding-inline: 1em !important;");
    lines.push("  margin: 0 !important;");
    lines.push(`  gap: ${style.gap}px;`);
    lines.push("  align-items: center;");
    lines.push("}");
    lines.push("");
    lines.push(`${rootList} menuseparator::before {`);
    lines.push("  content: var(--ctx-sep-label, none) !important;");
    lines.push("  border-top: none !important;");
    lines.push("  flex: 0 0 auto !important;");
    lines.push("  display: block !important;");
    lines.push(`  font-size: ${style.fontSize}px;`);
    lines.push("  font-weight: 600;");
    lines.push("  line-height: 1;");
    lines.push("  letter-spacing: 0.08em;");
    if (style.uppercase) lines.push("  text-transform: uppercase;");
    lines.push("  color: var(--text-color-deemphasized, GrayText);");
    lines.push("  white-space: nowrap;");
    lines.push("  width: var(--ctx-sep-width, auto);");
    lines.push("  height: var(--ctx-sep-height, auto);");
    lines.push("  background-color: var(--ctx-sep-bg, transparent);");
    lines.push("  -moz-mask-image: var(--ctx-sep-mask, none);");
    lines.push("  mask-image: var(--ctx-sep-mask, none);");
    lines.push("  -moz-mask-size: contain;");
    lines.push("  mask-size: contain;");
    lines.push("  -moz-mask-position: center;");
    lines.push("  mask-position: center;");
    lines.push("  -moz-mask-repeat: no-repeat;");
    lines.push("  mask-repeat: no-repeat;");
    lines.push("}");
    lines.push("");
    lines.push(`${rootList} menuseparator::after {`);
    lines.push('  content: "";');
    lines.push("  display: block;");
    lines.push("  flex: 1 1 auto;");
    lines.push("  min-width: 0;");
    lines.push(`  height: ${style.thickness}px;`);
    lines.push("  background-color: var(--_ctx-sep-color);");
    lines.push("  border-radius: 1px;");
    lines.push("}");
    lines.push("");

    const sorted = [...sepEntries].sort((a, b) => a.localeCompare(b));
    for (const id of sorted) {
      const node = getNode(id);
      if (!node || node.type !== "separator") continue;
      const menu = getMenu(getNodeMenuId(id));
      const sel = nodeSelector(node);
      if (!menu || !sel) continue;
      const entry = state.sepLabels[id];
      const value = entry.value.trim();
      lines.push(`${menu.selector} ${sel} {`);
      if (entry.mode === "icon") {
        lines.push('  --ctx-sep-label: "";');
        lines.push("  --ctx-sep-width: 12px;");
        lines.push("  --ctx-sep-height: 12px;");
        lines.push("  --ctx-sep-bg: currentColor;");
        lines.push(`  --ctx-sep-mask: ${maskCssUrl(value)};`);
      } else {
        lines.push(`  --ctx-sep-label: ${cssString(value)};`);
      }
      lines.push("}");
      lines.push("");
    }
  }

  return lines.join("\n").replace(/\n{3,}/g, "\n\n").trimEnd() + "\n";
}
