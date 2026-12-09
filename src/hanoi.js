// The worksheet rule for the three-peg Tower of Hanoi.
//
// Pegs are 0, 1 and 2. A move is a pair [from, to]. A column is the
// worksheet's list of rows, top to bottom; positions count from 0.

const MAX_DISCS = 20;

function checkPeg(peg, name) {
  if (peg !== 0 && peg !== 1 && peg !== 2) {
    throw new RangeError(`${name} must be a peg: 0, 1 or 2, not ${peg}`);
  }
}

function checkGoal(from, to) {
  checkPeg(from, "from");
  checkPeg(to, "to");
  if (from === to) {
    throw new RangeError(`from and to must be different pegs, not both ${from}`);
  }
}

function checkDiscs(discs) {
  if (!Number.isInteger(discs) || discs < 1 || discs > MAX_DISCS) {
    throw new RangeError(
      `discs must be a whole number from 1 to ${MAX_DISCS}, not ${discs}`,
    );
  }
}

function checkColumn(column) {
  if (!Array.isArray(column) || column.length === 0) {
    throw new RangeError("a column must be a non-empty list of rows");
  }
  column.forEach((row, i) => {
    if (!Array.isArray(row) || row.length !== 2) {
      throw new RangeError(`row ${i} must be a pair of pegs`);
    }
    checkGoal(row[0], row[1]);
  });
}

export function iterate(column) {
  checkColumn(column);
  throw new Error("not yet");
}

export function worksheet(from, to, discs) {
  checkGoal(from, to);
  checkDiscs(discs);
  throw new Error("not yet");
}

export function solve(from, to, discs) {
  checkGoal(from, to);
  checkDiscs(discs);
  throw new Error("not yet");
}

export function recursive(from, to, discs) {
  checkGoal(from, to);
  checkDiscs(discs);
  throw new Error("not yet");
}

export function play(moves, discs, from) {
  checkDiscs(discs);
  checkPeg(from, "from");
  throw new Error("not yet");
}
