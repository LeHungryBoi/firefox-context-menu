/* Dev helper: generate userChrome.css from the default profile preset and
   simulate the page-context menu layout. Usage:
     node scripts/simulate.mjs          # print visible page menu sequence
     node scripts/simulate.mjs --css    # write generated CSS to stdout
*/
import { generateCSS } from "../src/css.js";
import { defaultState } from "../src/state.js";
import { nativeLayout, cleanupRules } from "../src/separators.js";
import { MENU_DATA } from "../src/data/menu.js";

const state = defaultState();
const hiddenIds = new Set(Object.keys(state.hidden).filter((id) => state.hidden[id]));

if (process.argv.includes("--css")) {
  process.stdout.write(generateCSS(state));
} else {
  // Simulate every scenario: what stays visible once the preset hides items.
  for (const scenario of MENU_DATA.scenarios.map((s) => s.id).filter((id) => id !== "all")) {
    const visible = nativeLayout(scenario).filter((n) => !(n.id && hiddenIds.has(n.id)));
    const rows = visible.map((n) => (n.type === "separator" ? `SEP ${n.id}` : `${n.type} ${n.id}`));
    console.log(`\n=== ${scenario} (${rows.length} nodes) ===`);
    console.log(rows.join("\n"));
  }
  const plan = cleanupRules(hiddenIds);
  console.log("\n=== cleanup rules ===");
  console.log("leading:", plan.leading.join(", "));
  console.log("pairs:", plan.pairs.map((p) => `${p.keep} > ${p.extra}`).join("\n  "));
}
