import { test } from "node:test";
import assert from "node:assert/strict";
import { mkdtempSync, readFileSync, readdirSync, existsSync, rmSync } from "node:fs";
import { join, resolve, relative, isAbsolute } from "node:path";
import { tmpdir } from "node:os";
import { assemble } from "./site.js";

const source = (path) => readFileSync(new URL(path, import.meta.url));

function assembled(check) {
  const dir = mkdtempSync(join(tmpdir(), "hanoi-site-"));
  try {
    assemble(dir);
    check(dir);
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
}

test("assemble writes the page and hanoi.js and nothing else", () => {
  assembled((dir) => {
    const files = readdirSync(dir, { recursive: true, withFileTypes: true })
      .filter((entry) => entry.isFile())
      .map((entry) => relative(dir, join(entry.parentPath ?? entry.path, entry.name)).replaceAll("\\", "/"))
      .sort();
    assert.deepEqual(files, ["index.html", "src/hanoi.js"]);
  });
});

test("assemble leaves every relative import resolving inside the folder", () => {
  assembled((dir) => {
    const page = readFileSync(join(dir, "index.html"), "utf8");
    const specifiers = [...page.matchAll(/(?:\bfrom|\bimport)\s*\(?\s*["'](\.\.?\/[^"']+)["']/g)].map((m) => m[1]);
    assert.ok(specifiers.length > 0);
    for (const specifier of specifiers) {
      const target = resolve(dir, specifier);
      const inside = relative(dir, target);
      assert.ok(!inside.startsWith("..") && !isAbsolute(inside), `${specifier} leaves the folder`);
      assert.ok(existsSync(target), `${specifier} does not exist`);
    }
  });
});

test("assemble copies hanoi.js unchanged", () => {
  assembled((dir) => {
    assert.deepEqual(readFileSync(join(dir, "src", "hanoi.js")), source("./hanoi.js"));
  });
});

test("assemble changes the page only in its module specifier", () => {
  assembled((dir) => {
    const page = source("../page/index.html").toString("utf8");
    const site = readFileSync(join(dir, "index.html"), "utf8");
    assert.notEqual(site, page);
    assert.equal(site, page.replace('"../src/hanoi.js"', '"./src/hanoi.js"'));
  });
});
