import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { iterate, worksheet, solve, recursive, play } from "./hanoi.js";

const goalExports = { worksheet, solve, recursive };

test("Refusals: bad pegs", () => {
  for (const [name, fn] of Object.entries(goalExports)) {
    for (const [from, to] of [[3, 0], [0, -1], [1.5, 2], ["0", 1], [undefined, 1]]) {
      assert.throws(() => fn(from, to, 3), RangeError, `${name}(${from}, ${to}, 3)`);
    }
  }
  assert.throws(() => play([], 3, 3), RangeError);
  assert.throws(() => play([], 3, -1), RangeError);
});

test("Refusals: equal pegs", () => {
  for (const [name, fn] of Object.entries(goalExports)) {
    for (const peg of [0, 1, 2]) {
      assert.throws(() => fn(peg, peg, 3), RangeError, `${name}(${peg}, ${peg}, 3)`);
    }
  }
});

test("Refusals: 0, 21 and 2.5 discs", () => {
  for (const discs of [0, 21, 2.5]) {
    for (const [name, fn] of Object.entries(goalExports)) {
      assert.throws(() => fn(0, 2, discs), RangeError, `${name}(0, 2, ${discs})`);
    }
    assert.throws(() => play([], discs, 0), RangeError, `play([], ${discs}, 0)`);
  }
});

test("Refusals: iterate on an empty column", () => {
  assert.throws(() => iterate([]), RangeError);
});

test("Refusals: iterate on a bad row", () => {
  for (const row of [[0, 0], [0, 3], [1], [0, 1, 2], "02", null]) {
    assert.throws(() => iterate([[0, 2], row]), RangeError, JSON.stringify(row));
  }
});

test("The rule stands alone: src/hanoi.js imports nothing", () => {
  const source = readFileSync(new URL("./hanoi.js", import.meta.url), "utf8");
  assert.doesNotMatch(source, /^\s*import\b|\bimport\s*\(/m);
});
