// The worksheet rule for the three-peg Tower of Hanoi.
//
// Pegs are 0, 1 and 2. A move is a pair [from, to]. A column is the
// worksheet's list of rows, top to bottom; positions count from 0.

const MAX_DISCS = 20;

function isPeg(peg) {
  return peg === 0 || peg === 1 || peg === 2;
}

function checkPeg(peg, name) {
  if (!isPeg(peg)) {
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

// One iteration: each reference row [a, b] (even position) becomes
// [a, c], [a, b], [c, b], with c the third peg; each retired row (odd
// position) stays as it is.
export function iterate(column) {
  checkColumn(column);
  return column.flatMap(([a, b], i) => {
    if (i % 2 === 1) return [[a, b]];
    const c = 3 - a - b;
    return [[a, c], [a, b], [c, b]];
  });
}

// The columns for 1, 2, ..., discs discs: the seed row, then each iteration.
export function worksheet(from, to, discs) {
  checkGoal(from, to);
  checkDiscs(discs);
  const columns = [[[from, to]]];
  while (columns.length < discs) {
    columns.push(iterate(columns[columns.length - 1]));
  }
  return columns;
}

// The last column of the worksheet, which is the move list.
export function solve(from, to, discs) {
  return worksheet(from, to, discs).at(-1);
}

// The plain recursive solution: the smaller tower to the third peg, the
// largest disc to its goal, the smaller tower on top of it.
export function recursive(from, to, discs) {
  checkGoal(from, to);
  checkDiscs(discs);
  const move = (a, b, n) => {
    if (n === 0) return [];
    const c = 3 - a - b;
    return [...move(a, c, n - 1), [a, b], ...move(c, b, n - 1)];
  };
  return move(from, to, discs);
}

// The referee: plays the moves with the whole tower starting on `from`,
// and stops at the first illegal move rather than throwing.
export function play(moves, discs, from) {
  checkDiscs(discs);
  checkPeg(from, "from");
  const pegs = [[], [], []];
  for (let size = discs; size >= 1; size--) pegs[from].push(size);
  let failedAt = null;
  let reason = null;
  for (let i = 0; i < moves.length; i++) {
    const move = moves[i];
    if (!Array.isArray(move) || move.length !== 2 || !isPeg(move[0]) ||
        !isPeg(move[1]) || move[0] === move[1]) {
      reason = `move ${i} is not a pair of different pegs`;
    } else {
      const [a, b] = move;
      const disc = pegs[a].at(-1);
      const under = pegs[b].at(-1);
      if (disc === undefined) {
        reason = `move ${i} takes from peg ${a}, which is empty`;
      } else if (under !== undefined && under < disc) {
        reason = `move ${i} puts disc ${disc} on disc ${under}`;
      } else {
        pegs[b].push(pegs[a].pop());
        continue;
      }
    }
    failedAt = i;
    break;
  }
  const finished = pegs.findIndex((peg) => peg.length === discs);
  return {
    legal: failedAt === null,
    finishedOn: finished === -1 ? null : finished,
    failedAt,
    reason,
    pegs,
  };
}
