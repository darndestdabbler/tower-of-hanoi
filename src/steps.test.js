import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { goals, script, sheetAt, size } from "./steps.js";

const fixture = JSON.parse(readFileSync(new URL("./workbook.fixture.json", import.meta.url), "utf8"));
const steps = script();
const final = sheetAt(steps.length);

// The sheet's layout, as the tests read it: Move # in A, each game's From
// and To in the next two columns, then Row ID and status.
const letter = (col) => String.fromCharCode(65 + col);
const fromCell = (g, r) => `${letter(1 + 2 * g)}${r}`;
const toCell = (g, r) => `${letter(2 + 2 * g)}${r}`;
const idCell = (r) => `${letter(1 + 2 * goals.length)}${r}`;
const statusCell = (r) => `${letter(2 + 2 * goals.length)}${r}`;

// Each block's heading row, found by its "Move #" heading.
const headings = Object.entries(final)
  .filter(([, c]) => c.value === "Move #")
  .map(([cell]) => Number(cell.slice(1)))
  .sort((a, b) => a - b);
const row = (n, m) => headings[n - 1] + m;
const moveNumbers = (n) => Array.from({ length: 2 ** n - 1 }, (_, i) => i + 1);

const ids = {
  1: "A",
  2: "BAC",
  3: "DBEAFCG",
  4: "HDIBJEKALFMCNGO",
};

test("goals is the workbook's order", () => {
  assert.deepEqual(goals, [[1, 0], [1, 2], [0, 2], [0, 1], [2, 1], [2, 0]]);
});

test("the sheet has a goals block and four disc blocks", () => {
  assert.equal(headings.length, 4);
  assert.equal(size.rows, row(4, 15));
  assert.equal(size.columns, 3 + 2 * goals.length);
  goals.forEach(([from, to], g) => {
    assert.equal(final[fromCell(g, 1)].value, "Start Peg");
    assert.equal(final[toCell(g, 1)].value, "End Peg");
    assert.equal(final[fromCell(g, 2)].value, from);
    assert.equal(final[toCell(g, 2)].value, to);
  });
  for (let n = 1; n <= 4; n++) {
    const h = headings[n - 1];
    assert.ok(h > (n === 1 ? 3 : row(n - 1, 2 ** (n - 1) - 1) + 1), `block ${n} needs a blank row above`);
    assert.equal(final[idCell(h)].value, "Row ID");
    goals.forEach((_, g) => {
      assert.equal(final[fromCell(g, h)].value, "From");
      assert.equal(final[toCell(g, h)].value, "To");
    });
    for (const m of moveNumbers(n)) assert.equal(final[`A${row(n, m)}`].value, m);
  }
});

test("the final moves equal the workbook for all six goals", () => {
  goals.forEach(([from, to], g) => {
    for (let n = 1; n <= 4; n++) {
      const moves = moveNumbers(n).map((m) => [final[fromCell(g, row(n, m))].value, final[toCell(g, row(n, m))].value]);
      assert.deepEqual(moves, fixture[`${from}->${to}`][String(n)], `${from}->${to}, ${n} discs`);
    }
  });
});

test("the one-disc moves equal the goals block", () => {
  goals.forEach((_, g) => {
    assert.equal(final[fromCell(g, row(1, 1))].value, final[fromCell(g, 2)].value);
    assert.equal(final[toCell(g, row(1, 1))].value, final[toCell(g, 2)].value);
  });
});

test("Row IDs and statuses are the workbook's", () => {
  for (let n = 1; n <= 4; n++) {
    const got = moveNumbers(n).map((m) => final[idCell(row(n, m))].value).join("");
    assert.equal(got, ids[n], `${n} discs`);
    for (const m of moveNumbers(n)) {
      const status = final[statusCell(row(n, m))]?.value;
      const want = n === 1 || m % 2 === 1 ? undefined : m % 4 === 2 ? "reference" : "retired";
      assert.equal(status, want, `${n} discs, move ${m}`);
    }
  }
});

test("colours are the workbook's", () => {
  for (let n = 1; n <= 4; n++) {
    for (const m of moveNumbers(n)) {
      const r = row(n, m);
      const a = final[idCell(r)].value === "A";
      for (const cell of [idCell(r), ...goals.flatMap((_, g) => [fromCell(g, r), toCell(g, r)])]) {
        assert.equal(final[cell].bold === true, a, `${cell} bold`);
        assert.equal(final[cell].color, a ? "red" : undefined, `${cell} colour`);
      }
      const fills = (n === 1)
        ? [undefined, undefined]
        : m % 4 === 2 ? ["blue", "blue"]
        : m % 4 === 0 ? ["grey", "grey"]
        : m % 4 === 1 ? ["blue", "yellow"]
        : ["yellow", "blue"];
      goals.forEach((_, g) => {
        assert.equal(final[fromCell(g, r)].fill, fills[0], `${fromCell(g, r)} fill`);
        assert.equal(final[toCell(g, r)].fill, fills[1], `${toCell(g, r)} fill`);
      });
    }
  }
  for (const [cell, c] of Object.entries(final)) {
    if (c.bold || c.color) assert.equal(final[idCell(Number(cell.slice(1)))].value, "A", `${cell} is red outside row A`);
  }
});

test("the steps come in the stated order", () => {
  assert.deepEqual(steps.slice(0, 2).map((s) => s.kind), ["goals", "seed"]);
  const grow = ["layout", "copy", "retire", "reference", "up", "down", "blue", "fill"];
  for (let n = 2; n <= 4; n++) {
    const want = n === 2 ? grow.filter((k) => k !== "retire") : grow;
    assert.deepEqual(steps.filter((s) => s.discs === n).map((s) => s.kind), want, `${n} discs`);
  }
  assert.deepEqual(steps.map((s) => s.discs), [...steps.map((s) => s.discs)].sort((a, b) => a - b));
  assert.equal(steps.length, 2 + 7 + 8 + 8);
});

test("every copied value equals the cell it names at that moment", () => {
  steps.forEach((step, k) => {
    const sheet = sheetAt(k);
    for (const change of step.changes) {
      if (!change.from) continue;
      assert.equal(change.value, sheet[change.from]?.value, `${change.cell} from ${change.from}`);
      sheet[change.cell] = { ...sheet[change.cell], value: change.value };
    }
  });
});

test("the copy of the smaller game puts its row i at move 2i", () => {
  for (const step of steps.filter((s) => s.kind === "copy")) {
    const n = step.discs;
    assert.ok(step.changes.length > 0);
    for (const change of step.changes) {
      const from = Number(change.from.slice(1));
      const to = Number(change.cell.slice(1));
      assert.equal(change.cell[0], change.from[0]);
      assert.equal(to - headings[n - 1], 2 * (from - headings[n - 2]));
    }
  }
});

test("no step changes a value already written", () => {
  const written = new Set();
  for (const step of steps) {
    for (const change of step.changes) {
      if (!("value" in change)) continue;
      assert.ok(!written.has(change.cell), `${change.cell} written twice`);
      written.add(change.cell);
    }
  }
});

test("every step has narration and changes", () => {
  for (const step of steps) {
    assert.equal(typeof step.narration, "string");
    assert.ok(step.narration.trim().length > 0);
    assert.ok(step.changes.length > 0);
  }
});

test("sheetAt", () => {
  assert.deepEqual(sheetAt(0), {});
  assert.deepEqual(sheetAt(1), Object.fromEntries(steps[0].changes.map(({ cell, value }) => [cell, { value }])));
  assert.deepEqual(sheetAt(steps.length), final);
  assert.throws(() => sheetAt(-1), RangeError);
  assert.throws(() => sheetAt(steps.length + 1), RangeError);
  assert.throws(() => sheetAt(1.5), RangeError);
});

test("steps.js imports only ./hanoi.js", () => {
  const source = readFileSync(new URL("./steps.js", import.meta.url), "utf8");
  const imports = [...source.matchAll(/\bimport\b[^;]*?["']([^"']+)["']/g)].map((m) => m[1]);
  assert.deepEqual(imports, ["./hanoi.js"]);
});
