import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { iterate, worksheet, solve, recursive, play } from "./hanoi.js";

const goalExports = { worksheet, solve, recursive };

const goals = [[0, 1], [0, 2], [1, 0], [1, 2], [2, 0], [2, 1]];
const discCounts = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

test("Each iteration", () => {
  for (const [from, to] of goals) {
    const columns = worksheet(from, to, 10);
    assert.equal(columns.length, 10);
    assert.deepEqual(columns[0], [[from, to]]);
    columns.forEach((column, i) => {
      assert.equal(column.length, 2 ** (i + 1) - 1, `${from}->${to} column ${i + 1}`);
      if (i > 0) assert.deepEqual(column, iterate(columns[i - 1]));
    });
  }
});

test("Legal and complete", () => {
  for (const [from, to] of goals) {
    for (const n of discCounts) {
      const moves = solve(from, to, n);
      const result = play(moves, n, from);
      assert.equal(moves.length, 2 ** n - 1, `${from}->${to}, ${n} discs`);
      assert.equal(result.legal, true, `${from}->${to}, ${n} discs: ${result.reason}`);
      assert.equal(result.finishedOn, to, `${from}->${to}, ${n} discs`);
    }
  }
});

test("Same as recursion", () => {
  for (const [from, to] of goals) {
    for (const n of discCounts) {
      assert.deepEqual(solve(from, to, n), recursive(from, to, n), `${from}->${to}, ${n} discs`);
    }
  }
});

test("The referee catches cheating", () => {
  const fromEmpty = play([[1, 2]], 3, 0);
  assert.equal(fromEmpty.legal, false);
  assert.equal(fromEmpty.failedAt, 0);
  assert.deepEqual(fromEmpty.pegs, [[3, 2, 1], [], []]);

  const largerOnSmaller = play([[0, 2], [0, 2]], 3, 0);
  assert.equal(largerOnSmaller.legal, false);
  assert.equal(largerOnSmaller.failedAt, 1);
  assert.deepEqual(largerOnSmaller.pegs, [[3, 2], [], [1]]);

  for (const bad of [[0, 0], [0, 3], [1], [0, 1, 2], "02", null]) {
    const result = play([[0, 2], bad], 3, 0);
    assert.equal(result.legal, false, JSON.stringify(bad));
    assert.equal(result.failedAt, 1, JSON.stringify(bad));
    assert.deepEqual(result.pegs, [[3, 2], [], [1]], JSON.stringify(bad));
  }

  const unfinished = play([[0, 2], [0, 1]], 3, 0);
  assert.equal(unfinished.legal, true);
  assert.equal(unfinished.finishedOn, null);
  assert.equal(unfinished.failedAt, null);
  assert.deepEqual(unfinished.pegs, [[3], [2], [1]]);
});

test("The workbook fixture", () => {
  const fixture = JSON.parse(
    readFileSync(new URL("./workbook.fixture.json", import.meta.url), "utf8"),
  );
  assert.deepEqual(
    Object.keys(fixture).sort(),
    goals.map(([from, to]) => `${from}->${to}`).sort(),
  );
  for (const [from, to] of goals) {
    const tables = fixture[`${from}->${to}`];
    assert.deepEqual(Object.keys(tables), ["1", "2", "3", "4"], `${from}->${to}`);
    for (const [discs, moves] of Object.entries(tables)) {
      assert.deepEqual(solve(from, to, Number(discs)), moves, `${from}->${to}, ${discs} discs`);
    }
  }
});

test("The new smallest disc", () => {
  for (const [from, to] of goals) {
    for (const n of discCounts) {
      const odd = solve(from, to, n + 1).filter((_, i) => i % 2 === 1);
      assert.deepEqual(odd, solve(from, to, n), `${from}->${to}, ${n} discs`);
    }
  }
});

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
