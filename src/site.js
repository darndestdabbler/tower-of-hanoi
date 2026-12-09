// The published site: the interactive page and the one module it imports,
// assembled into a folder of their own. Run as `node src/site.js <outDir>`,
// it writes that folder; the Pages workflow deploys it.

import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

const from = '"../src/hanoi.js"';
const to = '"./src/hanoi.js"';

// Write <outDir>/index.html, the page with its module specifier pointed
// beside it, and <outDir>/src/hanoi.js, copied as it is.
export function assemble(outDir) {
  const page = readFileSync(new URL("../page/index.html", import.meta.url), "utf8");
  const parts = page.split(from);
  if (parts.length !== 2) {
    throw new Error(`page/index.html must hold ${from} exactly once, not ${parts.length - 1} times`);
  }
  mkdirSync(join(outDir, "src"), { recursive: true });
  writeFileSync(join(outDir, "index.html"), parts.join(to));
  writeFileSync(join(outDir, "src", "hanoi.js"), readFileSync(new URL("./hanoi.js", import.meta.url)));
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const outDir = process.argv[2];
  if (!outDir) {
    console.error("usage: node src/site.js <outDir>");
    process.exit(1);
  }
  assemble(outDir);
}
