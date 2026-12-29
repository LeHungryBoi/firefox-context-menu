/* Dev helper: generate userChrome.css from the default profile preset and
   simulate the managed menu layouts. Usage:
     node scripts/simulate.mjs          # print visible menu sequences per scenario
     node scripts/simulate.mjs --css    # write generated CSS to stdout
*/
import { generateCSS } from "../src/css.js";
import { defaultState } from "../src/state.js";
import { nativeLayout, cleanupRules } from "../src/separators.js";
import { getNode, MENU_DATA, getMenu, getNodeMenuId, labelFor, nodeSelector } from "../src/menu-model.js";

const state = defaultState();
const hiddenIds = new Set(Object.keys(state.hidden).filter((id) => state.hidden[id]));

if (process.argv.includes("--css")) {
  process.stdout.write(generateCSS(state));
} else {
  // Simulate every non-all scenario: what stays visible once the preset hides items.
  for (const sc of MENU_DATA.scenarios.filter((s) => !s.all)) {
    const menu = getMenu(sc.menu);
    const visible = nativeLayout(sc.id).filter((n) => !(n.id && hiddenIds.has(n.id)));
    const rows = visible.map((n) =>
      n.type === "separator" ? `SEP ${n.id}` : `${n.type} ${n.id} — ${labelFor(n, sc.id)}`
    );
    console.log(`\n=== ${menu.label} / ${sc.label} (${rows.length} nodes) ===`);
    console.log(rows.join("\n"));
  }

  console.log("\n=== cleanup rules ===");
  for (const menu of MENU_DATA.menus) {
    const menuHidden = new Set([...hiddenIds].filter((id) => getNodeMenuId(id) === menu.id));
    const plan = cleanupRules(menuHidden, menu.id);
    const sel = (id) => nodeSelector(getNode(id)) || id;
    console.log(`\n-- ${menu.label} (${menu.selector})`);
    console.log("  leading:", plan.leading.map(sel).join(", "));
    console.log(
      "  pairs:",
      plan.pairs.map((p) => `${sel(p.keep)} > ${sel(p.extra)}`).join("\n  ")
    );
  }
}
