// The published site: the interactive page and the two modules it imports,
// assembled into a folder of their own. Run as `node src/site.js <outDir>`,
// it writes that folder; the Pages workflow deploys it.

import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

const modules = ["hanoi.js", "steps.js"];

// Write <outDir>/index.html, the page with each module specifier pointed
// beside it, and <outDir>/src/hanoi.js and <outDir>/src/steps.js, copied as
// they are.
export function assemble(outDir) {
  let page = readFileSync(new URL("../page/index.html", import.meta.url), "utf8");
  for (const name of modules) {
    const from = `"../src/${name}"`;
    const parts = page.split(from);
    if (parts.length !== 2) {
      throw new Error(`page/index.html must hold ${from} exactly once, not ${parts.length - 1} times`);
    }
    page = parts.join(`"./src/${name}"`);
  }
  mkdirSync(join(outDir, "src"), { recursive: true });
  writeFileSync(join(outDir, "index.html"), page);
  for (const name of modules) {
    writeFileSync(join(outDir, "src", name), readFileSync(new URL(`./${name}`, import.meta.url)));
  }
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const outDir = process.argv[2];
  if (!outDir) {
    console.error("usage: node src/site.js <outDir>");
    process.exit(1);
  }
  assemble(outDir);
}
