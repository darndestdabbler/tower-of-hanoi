import { test } from "node:test";
import assert from "node:assert/strict";
import { mkdtempSync, readFileSync, readdirSync, existsSync, rmSync } from "node:fs";
import { join, resolve, relative, isAbsolute, dirname } from "node:path";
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

test("assemble writes the page, hanoi.js and steps.js and nothing else", () => {
  assembled((dir) => {
    const files = readdirSync(dir, { recursive: true, withFileTypes: true })
      .filter((entry) => entry.isFile())
      .map((entry) => relative(dir, join(entry.parentPath ?? entry.path, entry.name)).replaceAll("\\", "/"))
      .sort();
    assert.deepEqual(files, ["index.html", "src/hanoi.js", "src/steps.js"]);
  });
});

test("assemble leaves every relative import resolving inside the folder", () => {
  assembled((dir) => {
    for (const file of ["index.html", "src/hanoi.js", "src/steps.js"]) {
      const text = readFileSync(join(dir, file), "utf8");
      const specifiers = [...text.matchAll(/(?:\bfrom|\bimport)\s*\(?\s*["'](\.\.?\/[^"']+)["']/g)].map((m) => m[1]);
      if (file !== "src/hanoi.js") assert.ok(specifiers.length > 0, `${file} has no imports`);
      for (const specifier of specifiers) {
        const target = resolve(dir, dirname(file), specifier);
        const inside = relative(dir, target);
        assert.ok(!inside.startsWith("..") && !isAbsolute(inside), `${specifier} in ${file} leaves the folder`);
        assert.ok(existsSync(target), `${specifier} in ${file} does not exist`);
      }
    }
  });
});

test("assemble copies hanoi.js and steps.js unchanged", () => {
  assembled((dir) => {
    assert.deepEqual(readFileSync(join(dir, "src", "hanoi.js")), source("./hanoi.js"));
    assert.deepEqual(readFileSync(join(dir, "src", "steps.js")), source("./steps.js"));
  });
});

test("assemble changes the page only in its module specifiers", () => {
  assembled((dir) => {
    const page = source("../page/index.html").toString("utf8");
    const site = readFileSync(join(dir, "index.html"), "utf8");
    assert.equal(
      site,
      page
        .replace('"../src/hanoi.js"', '"./src/hanoi.js"')
        .replace('"../src/steps.js"', '"./src/steps.js"'),
    );
    assert.ok(!site.includes('"../src/'));
  });
});
