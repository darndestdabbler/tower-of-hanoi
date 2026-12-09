// The README's generated tables. This file formats; the moves come from
// hanoi.js. Run as `node src/tables.js`, it rewrites the regions of
// README.md between its marker comments and nothing else.

import { readFileSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { worksheet, solve, play } from "./hanoi.js";

// The six goals in the order of the author's workbook.
export const goals = [[1, 0], [1, 2], [0, 2], [0, 1], [2, 1], [2, 0]];

const cell = ([from, to]) => `${from}, ${to}`;
const discWord = (n) => (n === 1 ? "1 disc" : `${n} discs`);

function table(header, rows) {
  const line = (cells) => `| ${cells.join(" | ")} |`;
  return [line(header), line(header.map(() => "---")), ...rows.map(line)].join("\n");
}

// The worksheet for one goal, one column per disc count. Each row is drawn
// level with the row it stays beside in the last column, so a row keeps
// its place from one column to the next and the rows just written sit in
// the gaps. The rows just written are in bold: the seed row, then the rows
// at odd positions counted from 1.
export function workedTable(from, to, discs) {
  const columns = worksheet(from, to, discs);
  const height = 2 ** discs - 1;
  const rows = [];
  for (let r = 1; r <= height; r++) {
    rows.push(columns.map((column, k) => {
      const spacing = 2 ** (discs - 1 - k);
      if (r % spacing !== 0) return "";
      const i = r / spacing - 1;
      return i % 2 === 0 ? `**${cell(column[i])}**` : cell(column[i]);
    }));
  }
  return table(columns.map((_, k) => discWord(k + 1)), rows);
}

// The move lists of the six goals side by side, for one disc count.
export function goalsTable(discs) {
  const lists = goals.map(([from, to]) => solve(from, to, discs));
  const rows = lists[0].map((_, i) => [String(i + 1), ...lists.map((moves) => cell(moves[i]))]);
  return table(["Move", ...goals.map(([from, to]) => `${from} → ${to}`)], rows);
}

// The move list for one goal played on the pegs: a start row, then one row
// per move with what each peg holds after it, bottom to top, as `play`
// reports it. An empty peg is a dash.
export function playTable(from, to, discs) {
  const moves = solve(from, to, discs);
  const holds = (k) =>
    play(moves.slice(0, k), discs, from).pegs.map((peg) => peg.join(" ") || "—");
  const rows = [["Start", "", ...holds(0)]];
  moves.forEach((move, i) => rows.push([String(i + 1), cell(move), ...holds(i + 1)]));
  return table(["Move", "From, to", "Peg 0", "Peg 1", "Peg 2"], rows);
}

// What each marked region of the README holds.
export const regions = {
  worked: () => workedTable(1, 0, 3),
  goals: () =>
    [1, 2, 3, 4].map((n) => `**${discWord(n)}**\n\n${goalsTable(n)}`).join("\n\n"),
  play: () => playTable(1, 0, 3),
};

// The README with each region between `<!-- tables:NAME -->` and
// `<!-- /tables:NAME -->` replaced by what it should hold, keeping the
// file's own line endings. A missing marker is an error.
export function fillRegions(readme) {
  const eol = readme.includes("\r\n") ? "\r\n" : "\n";
  let text = readme;
  for (const [name, generate] of Object.entries(regions)) {
    const open = `<!-- tables:${name} -->`;
    const close = `<!-- /tables:${name} -->`;
    const start = text.indexOf(open);
    const end = text.indexOf(close, start);
    if (start === -1 || end === -1) {
      throw new Error(`README.md has no ${open} ... ${close} region`);
    }
    const body = generate().replaceAll("\n", eol);
    text = text.slice(0, start + open.length) + eol + eol + body + eol + eol + text.slice(end);
  }
  return text;
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const path = new URL("../README.md", import.meta.url);
  writeFileSync(path, fillRegions(readFileSync(path, "utf8")));
}
