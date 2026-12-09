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
just written are rows 1, 3, 5 and so on, and the even rows are the
reference rows of the column before, kept where they were. The three-disc
solution is the last column:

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

## Licence

MIT, for the code and the text. See [LICENSE](LICENSE).
