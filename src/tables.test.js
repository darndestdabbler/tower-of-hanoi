import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { workedTable, goalsTable, playTable, fillRegions, regions } from "./tables.js";

test("workedTable", () => {
  assert.equal(
    workedTable(1, 0, 2),
    [
      "| 1 disc | 2 discs |",
      "| --- | --- |",
      "|  | **1, 2** |",
      "| **1, 0** | 1, 0 |",
      "|  | **2, 0** |",
    ].join("\n"),
  );
});

test("goalsTable", () => {
  assert.equal(
    goalsTable(2),
    [
      "| Move | 1 → 0 | 1 → 2 | 0 → 2 | 0 → 1 | 2 → 1 | 2 → 0 |",
      "| --- | --- | --- | --- | --- | --- | --- |",
      "| 1 | 1, 2 | 1, 0 | 0, 1 | 0, 2 | 2, 0 | 2, 1 |",
      "| 2 | 1, 0 | 1, 2 | 0, 2 | 0, 1 | 2, 1 | 2, 0 |",
      "| 3 | 2, 0 | 0, 2 | 1, 2 | 2, 1 | 0, 1 | 1, 0 |",
    ].join("\n"),
  );
});

test("playTable", () => {
  assert.equal(
    playTable(1, 0, 2),
    [
      "| Move | From, to | Peg 0 | Peg 1 | Peg 2 |",
      "| --- | --- | --- | --- | --- |",
      "| Start |  | — | 2 1 | — |",
      "| 1 | 1, 2 | — | 2 | 1 |",
      "| 2 | 1, 0 | 2 | — | 1 |",
      "| 3 | 2, 0 | 2 1 | — | — |",
    ].join("\n"),
  );
});

test("fillRegions", () => {
  const readme = [
    "# Title",
    "<!-- tables:worked -->",
    "stale",
    "<!-- /tables:worked -->",
    "between",
    "<!-- tables:goals -->",
    "<!-- /tables:goals -->",
    "<!-- tables:play -->",
    "stale",
    "<!-- /tables:play -->",
    "end",
  ].join("\r\n");
  const expected = [
    "# Title",
    "<!-- tables:worked -->",
    "",
    regions.worked(),
    "",
    "<!-- /tables:worked -->",
    "between",
    "<!-- tables:goals -->",
    "",
    regions.goals(),
    "",
    "<!-- /tables:goals -->",
    "<!-- tables:play -->",
    "",
    regions.play(),
    "",
    "<!-- /tables:play -->",
    "end",
  ].join("\n").replaceAll("\n", "\r\n");
  const filled = fillRegions(readme);
  assert.equal(filled, expected);
  assert.equal(fillRegions(filled), filled);
  assert.throws(() => fillRegions("# Title\n"), /tables:worked/);
});

test("The README cannot drift", () => {
  const readme = readFileSync(new URL("../README.md", import.meta.url), "utf8");
  assert.equal(fillRegions(readme), readme, "run `node src/tables.js` to refresh README.md");
});
