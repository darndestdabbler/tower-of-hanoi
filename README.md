# Tower of Hanoi: a worksheet rule

## The rule in one picture

One row becomes three. Push its FROM up into a new row above, push its TO
down into a new row below, and fill the two gaps with the third peg.

```
              1, 2     FROM pushed up, the gap filled with peg 2
   1, 0  →    1, 0
              2, 0     TO pushed down, the gap filled with peg 2
```

Do that to every row you have just written, once for each disc after the
first, and the column, read top to bottom, is the move list.

## Work it through

The pegs are 0, 1 and 2, and a row is one move, written `from, to`.

1. Start with one row: the goal. `1, 0` means "get the tower from peg 1
   to peg 0". It is the reference row.
2. Around every reference row, open a blank row above and one below. Push
   the row's FROM up into the row above and its TO down into the row
   below. Fill the two empty cells with the third peg.
3. Retire the reference rows. The new rows become the reference rows.
4. Repeat once for each disc after the first.

One pass of steps 2 and 3 is an **iteration**. (The author's private
nickname for the method is "meiosis", because the rows divide.)

Here is the goal `1, 0` for one, two and three discs. Each column is one
iteration on from the one before it. A row keeps its place across the
page, so the rows written in each iteration sit in the gaps between the
rows that were already there; they are in **bold**.

<!-- tables:worked -->

| 1 disc | 2 discs | 3 discs |
| --- | --- | --- |
|  |  | **1, 0** |
|  | **1, 2** | 1, 2 |
|  |  | **0, 2** |
| **1, 0** | 1, 0 | 1, 0 |
|  |  | **2, 1** |
|  | **2, 0** | 2, 0 |
|  |  | **1, 0** |

<!-- /tables:worked -->

Read a column on its own, top to bottom, skipping the blank cells, and it
is the move list for that many discs. Counting its rows from 1, the rows
just written are rows 1, 3, 5 and so on, and the even rows are every row
of the column before, retired ones included, kept where they were and in
order: in the three-disc column, rows 2, 4 and 6 are the whole two-disc
column. The three-disc solution is the last column:

`1, 0` · `1, 2` · `0, 2` · `1, 0` · `2, 1` · `2, 0` · `1, 0`

The goal row itself moves the largest disc, the rows written in the first
iteration move the next largest, and so on down: the rows written in the
last iteration move the smallest.

## All six goals side by side

The same rule for every goal, laid out as the author's workbook lays them
out: one column per goal, read top to bottom, for one to four discs.

<!-- tables:goals -->

**1 disc**

| Move | 1 → 0 | 1 → 2 | 0 → 2 | 0 → 1 | 2 → 1 | 2 → 0 |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | 1, 0 | 1, 2 | 0, 2 | 0, 1 | 2, 1 | 2, 0 |

**2 discs**

| Move | 1 → 0 | 1 → 2 | 0 → 2 | 0 → 1 | 2 → 1 | 2 → 0 |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | 1, 2 | 1, 0 | 0, 1 | 0, 2 | 2, 0 | 2, 1 |
| 2 | 1, 0 | 1, 2 | 0, 2 | 0, 1 | 2, 1 | 2, 0 |
| 3 | 2, 0 | 0, 2 | 1, 2 | 2, 1 | 0, 1 | 1, 0 |

**3 discs**

| Move | 1 → 0 | 1 → 2 | 0 → 2 | 0 → 1 | 2 → 1 | 2 → 0 |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | 1, 0 | 1, 2 | 0, 2 | 0, 1 | 2, 1 | 2, 0 |
| 2 | 1, 2 | 1, 0 | 0, 1 | 0, 2 | 2, 0 | 2, 1 |
| 3 | 0, 2 | 2, 0 | 2, 1 | 1, 2 | 1, 0 | 0, 1 |
| 4 | 1, 0 | 1, 2 | 0, 2 | 0, 1 | 2, 1 | 2, 0 |
| 5 | 2, 1 | 0, 1 | 1, 0 | 2, 0 | 0, 2 | 1, 2 |
| 6 | 2, 0 | 0, 2 | 1, 2 | 2, 1 | 0, 1 | 1, 0 |
| 7 | 1, 0 | 1, 2 | 0, 2 | 0, 1 | 2, 1 | 2, 0 |

**4 discs**

| Move | 1 → 0 | 1 → 2 | 0 → 2 | 0 → 1 | 2 → 1 | 2 → 0 |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | 1, 2 | 1, 0 | 0, 1 | 0, 2 | 2, 0 | 2, 1 |
| 2 | 1, 0 | 1, 2 | 0, 2 | 0, 1 | 2, 1 | 2, 0 |
| 3 | 2, 0 | 0, 2 | 1, 2 | 2, 1 | 0, 1 | 1, 0 |
| 4 | 1, 2 | 1, 0 | 0, 1 | 0, 2 | 2, 0 | 2, 1 |
| 5 | 0, 1 | 2, 1 | 2, 0 | 1, 0 | 1, 2 | 0, 2 |
| 6 | 0, 2 | 2, 0 | 2, 1 | 1, 2 | 1, 0 | 0, 1 |
| 7 | 1, 2 | 1, 0 | 0, 1 | 0, 2 | 2, 0 | 2, 1 |
| 8 | 1, 0 | 1, 2 | 0, 2 | 0, 1 | 2, 1 | 2, 0 |
| 9 | 2, 0 | 0, 2 | 1, 2 | 2, 1 | 0, 1 | 1, 0 |
| 10 | 2, 1 | 0, 1 | 1, 0 | 2, 0 | 0, 2 | 1, 2 |
| 11 | 0, 1 | 2, 1 | 2, 0 | 1, 0 | 1, 2 | 0, 2 |
| 12 | 2, 0 | 0, 2 | 1, 2 | 2, 1 | 0, 1 | 1, 0 |
| 13 | 1, 2 | 1, 0 | 0, 1 | 0, 2 | 2, 0 | 2, 1 |
| 14 | 1, 0 | 1, 2 | 0, 2 | 0, 1 | 2, 1 | 2, 0 |
| 15 | 2, 0 | 0, 2 | 1, 2 | 2, 1 | 0, 1 | 1, 0 |

<!-- /tables:goals -->

## Play it

Here is the three-disc column for `1, 0` played on the pegs, one move at
a time. The discs are numbered by size, 1 the smallest, and each peg
lists its discs bottom to top; a dash is an empty peg. No move puts a
disc on a smaller one, and after the seventh the whole tower is on peg 0.

<!-- tables:play -->

| Move | From, to | Peg 0 | Peg 1 | Peg 2 |
| --- | --- | --- | --- | --- |
| Start |  | — | 3 2 1 | — |
| 1 | 1, 0 | 1 | 3 2 | — |
| 2 | 1, 2 | 1 | 3 | 2 |
| 3 | 0, 2 | — | 3 | 2 1 |
| 4 | 1, 0 | 3 | — | 2 1 |
| 5 | 2, 1 | 3 | 1 | 2 |
| 6 | 2, 0 | 3 2 | 1 | — |
| 7 | 1, 0 | 3 2 1 | — | — |

<!-- /tables:play -->

The [interactive page](https://towerofhanoi.darndestdabbler.org/) builds
the move table the way it was first built by hand, one value at a time,
in this order:

- **The goals.** The six games head the sheet side by side, each a
  start peg and an end peg, in the workbook's order 1→0, 1→2, 0→2,
  0→1, 2→1, 2→0.
- **One disc.** Each game's one move is its goal. This is row A, in
  red and bold.
- **Two, three and four discs**, each game made from the one above it.
  The block's 2ⁿ − 1 moves are laid out, and the smaller game's rows
  are copied, in order, to the even-numbered moves, each keeping its
  Row ID. From three discs on, moves 4, 8 and 12, as many as the block
  has, are retired in grey: they make no more rows. Moves 2, 6, 10 and
  14, as many as the block has, are marked as reference rows. Each
  reference row's From is copied up into the row above it and its To
  down into the row below, and these are coloured light blue. Last,
  the To above and the From below are filled with the third peg, the
  one that is neither the reference row's From nor its To, in yellow,
  and the new rows take the next letters, top to bottom.

Play runs the steps one after another and pauses them; Back, Next and
Reset move through them one at a time, with a step counter and a line
saying what each step does in a footer at the bottom of the screen. On
a phone the headings are shortened, with a key above the sheet. Below
the table, play any game on the pegs: pick a goal and one to six discs,
and step through the moves one at a time.

## Run it

The rule is `src/hanoi.js`, a JavaScript module with no dependencies. It
needs Node 20 or later and nothing installed. From the repository root,
run the tests:

```
node --test
```

They check, for all six goals and one to ten discs, that every move list
is legal, ends with the tower on the goal peg, has `2^n - 1` moves and is
the same list the usual recursive solution gives; and that the code
matches the author's workbook.

To get a move list yourself, put this in a file at the repository root,
say `example.js`, and run `node example.js`:

```js
import { solve } from "./src/hanoi.js";
console.log(solve(1, 0, 3)); // from peg 1 to peg 0, three discs
```

`solve(from, to, discs)` takes up to 20 discs. The tables in this README
are generated from the same module by `node src/tables.js`.

The interactive page is `page/index.html`, and it imports the same
module. Browsers refuse module imports from a page opened as a file
(`file://`), so serve the repository root with any static server and open
`/page/` there. With Python, for example, run this from the repository
root and open <http://localhost:8000/page/>:

```
python -m http.server
```

The rule is also in C#, as the author first coded it, in
[`dotnet/`](dotnet/). It grows the move list as a linked list, one disc
at a time: each move carries its move number, every number doubles at
each level, which retires the row, and each move whose number was odd
gains a move to the spare peg before it and one from the spare peg after
it. Its tests check it against the same workbook. How it works, and how
to run it with the .NET 10 SDK, is in [its README](dotnet/README.md).

## Why it works

The usual solution is recursive. To get a tower of `n` discs from peg `a`
to peg `b`, with `c` the third peg:

```
solve(n, a, b) = solve(n-1, a, c); move(a, b); solve(n-1, c, b)
```

Get the smaller tower out of the way onto `c`, move the largest disc to
`b`, and put the smaller tower back on top of it.

Now read a reference row `a, b` as the task "get the tower from `a` to
`b`". The rule turns it into three rows:

```
a, c     the smaller tower from a to the third peg
a, b     the largest disc from a to b
c, b     the smaller tower from the third peg to b
```

Those are the three parts of the recursive definition, in the same order.
The middle row is one disc's move, so it is retired and stays as it is.
The outer two are tasks for one disc fewer, so they become the next
reference rows. After the last iteration each task is for a single disc,
which is one move. The rule is the recursive definition read as a
rewriting rule, applied to every reference row at once.

So the worksheet and the recursion write the same moves in the same order,
and the tests check that they do. They differ in the order of the work.
The worksheet fills in a whole level at a time: every task for `n - 1`
discs, then every task for `n - 2`, and so on. Recursion finishes the
first smaller task completely before it starts the second.

## What it is and is not

**What it is.** The worksheet shows how a recursive definition whose
calls branch independently can be expanded iteratively, one level at a
time. Hanoi is especially neat because the expanded structure, read
in order, already is the move list. The rule gives a legal solution of
`2^n - 1` moves.

**Two ways one solution sits inside the next.**

- *A new largest disc.* The solution for `n + 1` discs is the solution
  for `n` discs onto the third peg, one move of the largest disc, and the
  solution for `n` discs from the third peg onto the goal. That is the
  recursive definition again.
- *A new smallest disc.* The solution for `n + 1` discs, with its rows
  counted from 1, holds the solution for `n` discs and the same goal in
  its even rows, unchanged and in order. The odd rows are the moves of
  the new smallest disc. This is what each iteration of the worksheet
  does: it keeps every row where it was and writes new rows in the gaps.

**What it costs.** The worksheet holds the whole column, `2^n - 1` rows
for `n` discs. Recursion can give out each move as it reaches it, and
needs to remember only the tasks it is in the middle of, one for each
disc. The worksheet trades that memory for doing the work a level at a
time.

**Why `2^n - 1` is the fewest.** The worksheet shows that `2^n - 1` moves
are enough. That they are the fewest possible is a separate argument, the
standard one. The largest disc has to move at least once. Before it
first moves, every smaller disc must be off it and off its goal peg, so
all `n - 1` of them are stacked on the third peg, which takes at least as
many moves as the smallest solution for `n - 1` discs. After it last
moves, they all have to come back on top of it, which takes as many
again. So the fewest moves for `n` discs is at least twice the fewest for
`n - 1`, plus one. With 1 move for one disc, that gives at least `2^n - 1`
moves, and the worksheet uses exactly that many.

**What is not claimed.** The method is not claimed to be new, and no
standard name for it is claimed. It is not a general replacement for
recursion. Nothing here is said about four or more pegs.

## How it was found

I could never really understand the recursive rule, and that frustrated
me. So I set out to document the puzzle systematically instead, in Excel.

I began by writing down every possible move among three pegs. There are
six. Then I noticed that those six moves are also the six solutions to the
trivial one-disc game, one for each choice of start and end peg. So I did
the same for two discs: all six games, side by side.

The first pattern I saw was that the middle row of every two-disc solution
was the one-disc solution. *Huh, I wonder if that holds for three discs.*
I wrote the three-disc games underneath, and it did. But there was more:
the whole two-disc solution was sitting inside the three-disc one, its
rows 1, 2 and 3 at rows 2, 4 and 6.

Was anything else lurking? It took me a while to see that the first two
moves of a two-disc solution always leave from the same peg. Once I saw
that, I saw almost at once that the last two always arrive at the same
peg. I color-coded the matching pegs, and found that the first three moves
of every three-disc game take the same coloring, and so do the last three.

Four discs showed me one more thing. The middle row of a three-move group
can be color-coded only the first time it appears; in every larger game it
just comes along for the ride. I colored those rows grey and called them
*retired*. The rows still carrying color I called *reference* rows.
Together they make up the even-numbered moves of each game.

With one to four discs in front of me, I wrote down steps for deriving the
solution for n + 1 discs from the solution for n. I thought it was pretty
cool. But I was no longer teaching programming, and I doubted students
would care that I had found a pattern, so I set it aside. Later, after
several months of programming with AI, I remembered the worksheet and
asked AI to help me interpret what I had done.

## Licence

MIT, for the code and the text. See [LICENSE](LICENSE).
