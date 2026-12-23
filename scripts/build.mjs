import { build, context } from "esbuild";
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const watch = process.argv.includes("--watch");

const shellPath = path.join(root, "src/index.html");
const outDir = path.join(root, "dist");
const outFile = path.join(outDir, "index.html");

const common = {
  bundle: true,
  sourcemap: false,
  minify: false,
  logLevel: "info",
  write: false,
};

const targets = [
  {
    kind: "js",
    options: {
      entryPoints: [path.join(root, "src/main.js")],
      outfile: path.join(root, "dist/app.js"),
      format: "iife",
      target: ["es2020"],
      ...common,
    },
  },
  {
    kind: "css",
    options: {
      entryPoints: [path.join(root, "src/styles/app.css")],
      outfile: path.join(root, "dist/app.css"),
      ...common,
    },
  },
];

// Inlines the bundled JS and CSS into the HTML shell, producing one
// self-contained file that can be double-clicked or attached to a release.
function writeSingleFile(jsText, cssText) {
  // `</script` inside the bundle would close the inline <script> tag early.
  // In valid JS it can only appear inside strings/regexes/comments, where
  // `<\/script` is equivalent, so the escape is safe.
  jsText = jsText.replace(/<\/script/gi, "<\\/script");
  if (/<\/style/i.test(cssText)) {
    throw new Error("CSS output contains </style>, which cannot be inlined");
  }

  let html = readFileSync(shellPath, "utf8");
  const markers = [
    ['<link rel="stylesheet" href="dist/app.css">', `<style>\n${cssText}</style>`],
    ['<script src="dist/app.js"></script>', `<script>\n${jsText}</script>`],
  ];
  for (const [marker, replacement] of markers) {
    if (!html.includes(marker)) {
      throw new Error(`Injection marker not found in src/index.html: ${marker}`);
    }
    // Use a function replacer: a plain replacement string would interpret
    // `$'`, `$&`, `` $` ``, `$$` sequences inside the bundled JS/CSS (e.g. the
    // PowerShell template's regex `'^Default=(.+)$'` contains `$'`).
    html = html.replace(marker, () => replacement);
  }

  // Integrity check: the bundle must survive inlining verbatim.
  if (!html.includes(jsText) || !html.includes(cssText)) {
    throw new Error("Inlining corrupted the bundled JS/CSS");
  }

  mkdirSync(outDir, { recursive: true });
  writeFileSync(outFile, html);
  console.log(`Built ${path.relative(root, outFile)} (${(html.length / 1024).toFixed(1)} KB)`);
}

if (!existsSync(path.join(root, "node_modules"))) {
  console.error("node_modules not found. Run `npm install` first.");
  process.exit(1);
}

if (!watch) {
  const results = await Promise.all(targets.map((t) => build(t.options)));
  // targets order: js, css
  writeSingleFile(results[0].outputFiles[0].text, results[1].outputFiles[0].text);
} else {
  const latest = {};
  const capture = (kind) => ({
    name: `capture-${kind}`,
    setup(buildApi) {
      buildApi.onStart(() => ({ watchFiles: [shellPath] }));
      buildApi.onEnd((result) => {
        if (result.errors.length > 0) return;
        latest[kind] = result.outputFiles[0].text;
        if (latest.js && latest.css) writeSingleFile(latest.js, latest.css);
      });
    },
  });
  const contexts = await Promise.all(
    targets.map((t) => context({ ...t.options, plugins: [capture(t.kind)] })),
  );
  await Promise.all(contexts.map((ctx) => ctx.watch()));
  console.log("Watching src/ ... dist/index.html rebuilds automatically");
}
