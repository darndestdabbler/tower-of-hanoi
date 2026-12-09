// The script of the page's main animation: the author's move table built
// the way he built it, after the Patterns sheet of his workbook. Six games
// side by side, one block each for one to four discs, each game made from
// the one before it, one copied value at a time.
//
// Every peg comes from `worksheet`'s columns. This file only decides which
// cell is shown when; its Row IDs and statuses are row arithmetic.
//
// A cell is named as a spreadsheet names it, column letter then row number
// counted from 1: "B5". A change writes one cell: `value` (typed, or copied
// from the cell named by `from`), and any of `bold`, `color` ("red") and
// `fill` ("blue" for light blue, "yellow", "grey").

import { worksheet } from "./hanoi.js";

// The six goals in the order of the author's workbook.
export const goals = [[1, 0], [1, 2], [0, 2], [0, 1], [2, 1], [2, 0]];

const DISCS = 4;
const LETTERS = "ABCDEFGHIJKLMNO";
const columns = goals.map(([from, to]) => worksheet(from, to, DISCS));

// Columns of the sheet, counted from 0: Move #, From and To for each game,
// then Row ID and status.
const MOVE = 0;
const fromCol = (g) => 1 + 2 * g;
const toCol = (g) => 2 + 2 * g;
const ID = 1 + 2 * goals.length;
const STATUS = ID + 1;

// Rows: the goals block is rows 1 and 2; each disc block is a blank row,
// its heading row, then its moves.
const moveCount = (n) => 2 ** n - 1;
const headingRow = (n) => (n === 1 ? 4 : headingRow(n - 1) + moveCount(n - 1) + 2);
const row = (n, m) => headingRow(n) + m;

export const size = { rows: row(DISCS, moveCount(DISCS)), columns: STATUS + 1 };

const address = (col, r) => `${String.fromCharCode(65 + col)}${r}`;

// The peg in game g's n-disc column at move m, side 0 (From) or 1 (To).
const peg = (g, n, m, side) => columns[g][n - 1][m - 1][side];

// A row keeps its letter when copied to move 2i; the new rows, at odd
// moves, take the next letters top to bottom.
function rowId(n, m) {
  if (n === 1) return "A";
  if (m % 2 === 0) return rowId(n - 1, m / 2);
  return LETTERS[2 ** (n - 1) - 1 + (m - 1) / 2];
}

const isReference = (n, m) => n > 1 && m % 4 === 2;
const isRetired = (n, m) => n > 1 && m % 4 === 0;
const RED = { bold: true, color: "red" };
const redIfA = (n, m) => (rowId(n, m) === "A" ? RED : {});

const type = (col, r, value, format = {}) => ({ cell: address(col, r), value, ...format });
const copy = (col, r, srcCol, srcRow, value, format = {}) =>
  ({ cell: address(col, r), from: address(srcCol, srcRow), value, ...format });
const paint = (col, r, format) => ({ cell: address(col, r), ...format });

const games = goals.map((_, g) => g);
const movesOf = (n) => Array.from({ length: moveCount(n) }, (_, i) => i + 1);
const list = (ms) => ms.join(", ").replace(/, (\d+)$/, " and $1");
const discWord = (n) => ["", "one-disc", "two-disc", "three-disc", "four-disc"][n];

function layout(n) {
  const h = headingRow(n);
  return [
    type(MOVE, h, "Move #"),
    ...games.flatMap((g) => [type(fromCol(g), h, "From"), type(toCol(g), h, "To")]),
    type(ID, h, "Row ID"),
    ...movesOf(n).map((m) => type(MOVE, row(n, m), m)),
  ];
}

function goalsStep() {
  return {
    discs: 0,
    kind: "goals",
    narration: "Six games, one for each goal: a start peg and an end peg. They head the sheet.",
    changes: [
      ...games.flatMap((g) => [type(fromCol(g), 1, "Start Peg"), type(toCol(g), 1, "End Peg")]),
      ...goals.flatMap(([from, to], g) => [type(fromCol(g), 2, from), type(toCol(g), 2, to)]),
    ],
  };
}

function seedStep() {
  const r = row(1, 1);
  return {
    discs: 1,
    kind: "seed",
    narration: "One disc is the trivial game: its one move takes the disc from the start peg " +
      "to the end peg, so each game's move is its goal. This is row A.",
    changes: [
      ...layout(1),
      ...games.flatMap((g) => [
        type(fromCol(g), r, peg(g, 1, 1, 0), RED),
        type(toCol(g), r, peg(g, 1, 1, 1), RED),
      ]),
      type(ID, r, rowId(1, 1), RED),
    ],
  };
}

// The steps that make the n-disc game from the one above it.
function growSteps(n) {
  const small = n - 1;
  const ms = movesOf(n);
  const refs = ms.filter((m) => isReference(n, m));
  const retired = ms.filter((m) => isRetired(n, m));
  const fresh = ms.filter((m) => m % 2 === 1).map((m) => rowId(n, m));
  const steps = [];
  const add = (kind, narration, changes) => steps.push({ discs: n, kind, narration, changes });

  add("layout",
    `The ${discWord(n)} game is made from the ${discWord(small)} game above it, ` +
      `and it takes exactly ${moveCount(n)} moves.`,
    layout(n));

  add("copy",
    small === 1
      ? "Copy the one-disc game's row to move 2, keeping its Row ID."
      : `Copy the ${discWord(small)} game's rows, in order, to the even-numbered moves, ` +
        "each keeping its Row ID.",
    movesOf(small).flatMap((i) => {
      const m = 2 * i;
      const format = redIfA(n, m);
      return [
        ...games.flatMap((g) => [
          copy(fromCol(g), row(n, m), fromCol(g), row(small, i), peg(g, n, m, 0), format),
          copy(toCol(g), row(n, m), toCol(g), row(small, i), peg(g, n, m, 1), format),
        ]),
        copy(ID, row(n, m), ID, row(small, i), rowId(n, m), format),
      ];
    }));

  if (retired.length > 0) {
    add("retire",
      `${retired.length === 1 ? "Move" : "Moves"} ${list(retired)} ` +
        (retired.length === 1 ? "is retired: it makes no more rows." : "are retired: they make no more rows."),
      retired.flatMap((m) => [
        type(STATUS, row(n, m), "retired"),
        ...games.flatMap((g) => [
          paint(fromCol(g), row(n, m), { fill: "grey" }),
          paint(toCol(g), row(n, m), { fill: "grey" }),
        ]),
      ]));
  }

  add("reference",
    `${refs.length === 1 ? "Move" : "Moves"} ${list(refs)} ${refs.length === 1 ? "is a" : "are"} ` +
      `reference ${refs.length === 1 ? "row" : "rows"}: the odd rows are made from ` +
      `${refs.length === 1 ? "it" : "them"}.`,
    refs.map((m) => type(STATUS, row(n, m), "reference")));

  add("up",
    "Copy each reference row's From up into the row above it.",
    refs.flatMap((m) => games.map((g) =>
      copy(fromCol(g), row(n, m - 1), fromCol(g), row(n, m), peg(g, n, m - 1, 0)))));

  add("down",
    "Copy each reference row's To down into the row below it.",
    refs.flatMap((m) => games.map((g) =>
      copy(toCol(g), row(n, m + 1), toCol(g), row(n, m), peg(g, n, m + 1, 1)))));

  const blue = { fill: "blue" };
  add("blue",
    "Colour the reference rows and the cells just copied light blue.",
    refs.flatMap((m) => [
      ...games.map((g) => paint(fromCol(g), row(n, m - 1), blue)),
      ...games.flatMap((g) => [paint(fromCol(g), row(n, m), blue), paint(toCol(g), row(n, m), blue)]),
      ...games.map((g) => paint(toCol(g), row(n, m + 1), blue)),
    ]));

  const yellow = { fill: "yellow" };
  add("fill",
    "Fill the To above each reference row and the From below it with the third peg, " +
      "the one that is neither its From nor its To; colour them yellow, and give the " +
      `new rows the letters ${fresh[0]} to ${fresh.at(-1)}, top to bottom.`,
    refs.flatMap((m) => [
      ...games.map((g) => type(toCol(g), row(n, m - 1), peg(g, n, m - 1, 1), yellow)),
      type(ID, row(n, m - 1), rowId(n, m - 1)),
      ...games.map((g) => type(fromCol(g), row(n, m + 1), peg(g, n, m + 1, 0), yellow)),
      type(ID, row(n, m + 1), rowId(n, m + 1)),
    ]));

  return steps;
}

// The whole animation, in order: each step one press of Next.
export function script() {
  const steps = [goalsStep(), seedStep()];
  for (let n = 2; n <= DISCS; n++) steps.push(...growSteps(n));
  return steps;
}

// The sheet after the first k steps: each written cell's address mapped to
// its value and formatting.
export function sheetAt(k) {
  const steps = script();
  if (!Number.isInteger(k) || k < 0 || k > steps.length) {
    throw new RangeError(`k must be a whole number from 0 to ${steps.length}, not ${k}`);
  }
  const sheet = {};
  for (const { changes } of steps.slice(0, k)) {
    for (const { cell, from, ...rest } of changes) sheet[cell] = { ...sheet[cell], ...rest };
  }
  return sheet;
}
