# Solution plan: the Tower of Hanoi worksheet

> Written in session 1, on 2026-12-08, from `brief.md` (with the author's
> answers at its end) and `preliminary-plan.md`. Where this plan and the
> preliminary plan differ, this plan holds. A later plan session amends
> this file.

## Objective

Publish the author's worksheet rule for the three-peg Tower of Hanoi as a
public GitHub repository whose README is the product. A reader can:

- follow the rule with a pencil and produce the three-disc solution from
  the README alone;
- see the six goals side by side, as the author's workbook lays them out;
- run a small JavaScript module that carries the rule out for any goal
  and up to 20 discs, and run its tests, which show every move list is
  legal, ends on the goal peg and has `2^n - 1` moves;
- read, in plain words and no more strongly than is checked, what the
  rule turns out to be: the recursive definition read as a rewriting
  rule, expanded one level at a time.

Later, the same module drives one interactive page that plays the
worksheet step by step.

Done means the README is finished, every claim in it is on the brief's
checked list, the tests pass for one to ten discs and all six goals, and
the repository is public, so the blog's project card can link to it.

## Production split

Static files only. Nothing talks to a database, because there is none,
and nothing runs on a server.

- **The README**, rendered by GitHub as the repository's front page.
- **The interactive page** (phase 4), one static HTML page served by
  GitHub Pages, loading the rule module as a plain ES module in the
  browser.

## Handoff artifacts

| Part | Handed over as | Command |
| --- | --- | --- |
| README | `README.md` at the repository root, with `LICENSE` (MIT) beside it | none: GitHub renders it on push |
| Interactive page | a static folder (`page/`) plus the module it imports (`src/hanoi.js`), published by GitHub Pages from the root of the default branch | none: Pages publishes on push, once the author turns Pages on |
| The rule | not handed over separately: it is source in this repository, run with `node` | `node --test` runs its tests |

There is no package, no feed and no build step, so `dabbler.yaml` gets no
`packaging:` block. Pages publishes from the repository root, not from
`docs/`, because the page has to reach `src/hanoi.js` without a copy.

**Proposed releases: 1.0.0, then 1.1.0.** Nothing is packed or pushed
to a feed, so a release here is a version the author tags, not a
framework release session. 1.0.0 is the handoff (phase 3): the README
finished and the repository public, which the author does himself. 1.1.0
is the interactive page (phase 4), a feature added without changing the
rule. No packaging session and no `(release: …)` session is planned;
both come back only if a packaging block is ever added. Session 2
confirmed this (see *Rationale*).

## Modules

One module, **the rule**, in `src/hanoi.js`: an ES module with no
dependencies, which runs in Node and in the browser alike. It is written
the way the worksheet works, so the code reads like the rule.

Pegs are the numbers 0, 1 and 2. A move is a pair `[from, to]`. A
*column* is the worksheet's list of rows, top to bottom. After every
iteration the reference rows are exactly the rows at even positions
(counting from 0), so a column needs no separate marking. The author's
C# solution relies on the same fact through its odd and even numbering.
The code and the tests count positions from 0; the README counts rows
from 1, as a reader does, so the code's even positions are the README's
odd rows. Each place that names one says which count it uses.

| Export | Does |
| --- | --- |
| `iterate(column)` | one iteration: each reference row `[a, b]` becomes `[a, c]`, `[a, b]`, `[c, b]` (`c` is the third peg), and each retired row stays as it is |
| `worksheet(from, to, discs)` | the columns for 1, 2, …, `discs` discs: the seed row and then each iteration, so each pass can be printed |
| `solve(from, to, discs)` | the last column, which is the move list |
| `recursive(from, to, discs)` | the plain recursive solution, for comparison |
| `play(moves, discs, from)` | the referee: plays a move list on three pegs and reports whether every move was legal, where the tower ended and what each peg holds |

**Contract.**

- *Going in:* `from` and `to` are different pegs from 0, 1 and 2, and
  `discs` is a whole number from 1 to 20. (The cap keeps a typo from
  asking for a billion moves. 20 discs is 1,048,575 moves.) `iterate`
  takes a non-empty column whose every row is a pair of different pegs;
  the `2^k - 1` length is what `worksheet` produces, not something
  `iterate` needs.
- *Coming out:* `solve` and `recursive` return `2^n - 1` moves, and the
  two lists are the same. `worksheet` returns `n` columns, and the `k`-th
  holds `2^k - 1` rows. `play` returns
  `{ legal, finishedOn, failedAt, reason, pegs }`: `legal` is false at
  the first move that is not a pair of different pegs from 0 to 2, takes
  from an empty peg or puts a larger disc on a smaller one, and
  `failedAt` is that move's index (`null` when every move is legal).
  `finishedOn` is the peg holding the whole tower, or `null` if it is
  split. `pegs` is three arrays of disc sizes (1 is the smallest), bottom
  to top, as they stood after the last legal move.
- *Failing:* every export throws a `RangeError` with a plain message for
  a peg outside 0 to 2, equal `from` and `to`, a disc count that is not
  a whole number from 1 to 20, or (for `iterate`) an empty column or a
  row that is not a pair of different pegs. The referee never throws on
  an illegal move list. It reports one.

**Dependency direction.** The rule depends on nothing. The README table
generator (`src/tables.js`, phase 2) and the interactive page (phase 4)
depend on it, and neither adds any Hanoi logic of its own: what the pegs
hold after each move comes from `play`'s `pegs`, not from the page.

**Why one module.** The rule, its referee and its recursive comparison
are about 60 lines of code with one reason to change, and the page and
the README must use exactly the same function. A second module would
divide one idea in two.

**Cuts deferred.**

- *A page module.* The page is one HTML file with its own small script
  for drawing and controls. It becomes a module only if a second page
  ever needs the same drawing.

*Four or more pegs* is not a deferred cut: the brief puts it out of
scope, and no module is shaped to leave room for it.

## The README, section by section

1. **The rule in one picture.** One row becomes three: FROM pushed up, TO
   pushed down, and the gaps filled with the third peg. No preamble.
2. **Work it through.** One, two and three discs for one goal, each
   iteration shown, with the rows just written marked, generated by
   `src/tables.js`. The author's nickname for the method, "meiosis",
   gets one line here as an aside.
3. **All six goals side by side.** The workbook's layout, for one to
   three discs (four if it fits the page), generated by `src/tables.js`.
4. **Play it.** A short worked picture of the three-disc column played on
   the pegs: what each peg holds after each move, generated by
   `src/tables.js` from `play`'s `pegs`. Once phase 4 lands, a link to
   the interactive page.
5. **Run it.** `node --test`, and a two-line example of calling `solve`.
   Node 20 or later. No install.
6. **Why it works.** The recursive definition beside the rule, and the
   sentence that joins them: the rule is that definition read as a
   rewriting rule. The worksheet fills in a whole level at a time, while
   recursion finishes the first smaller task before it starts the second.
7. **What it is and is not.** The safe claim, the two self-similarities
   (a new largest disc around two smaller solutions; a new smallest disc
   in the odd rows), the cost (the worksheet holds every row, while
   recursion holds at most `n` calls), minimality stated as the standard
   separate argument, and what is not claimed. This is all the
   mathematics published. There is no page under `docs/`.
8. **How it was found.** One paragraph in the author's words, which he
   supplies.

Every sentence in sections 6 to 8 is on the brief's *Claims* safe list.
Every item on its *To verify or drop* list is dropped, or verified with
one cited source in the session that writes it.

## Tests

The tests use Node's own runner (`node:test`, `node:assert`), with no
dependencies. Each source file's tests sit next to it and are named after
it: `src/hanoi.test.js` for `src/hanoi.js`, and `src/tables.test.js` for
`src/tables.js`.

- **Legal and complete.** For every goal and one to ten discs, `play`
  finds `solve`'s list legal and finishing on the goal peg, with
  `2^n - 1` moves.
- **Same as recursion.** `solve` equals `recursive` for every goal and
  one to ten discs.
- **The new smallest disc.** The rows at odd positions (counting from
  0) of the `n + 1` solution are the `n` solution for the same goal.
- **Each iteration.** `worksheet` returns columns of `2^k - 1` rows, and
  each column is `iterate` applied to the one before it.
- **The workbook fixture.** `src/workbook.fixture.json` holds the
  *Patterns* sheet of the author's workbook (`D:\TowerOfHanoi.xlsx`),
  transcribed: six goals at one to four discs. `solve` must match it
  exactly. The spreadsheet itself is not committed. (In session 1 the
  workbook matched the recursive solution in all 24 tables.)
- **The referee catches cheating.** A move from an empty peg, a larger
  disc on a smaller one and a move that is not a pair of different pegs
  are each reported with the right `failedAt` and `pegs`; an unfinished
  list is legal with `finishedOn` `null`.
- **Refusals.** Bad pegs, equal pegs, 0, 21 and 2.5 discs each throw a
  `RangeError`, and so do `iterate` on an empty column and on a bad row.
- **The rule stands alone.** `src/hanoi.js` imports nothing, so it runs
  in the browser as it does in Node. This is the plan's one architecture
  rule; there is no database tier to guard.
- **The README cannot drift.** `src/tables.test.js` checks that the
  tables in `README.md`, between marker comments, equal what
  `src/tables.js` generates.

The suite is declared in `dabbler.yaml` by the skeleton session, as
`node --test --test-timeout=300000`, so a hung test fails after five
minutes rather than holding the run. `package.json`'s own `test` script
stays plain `node --test`, which is what the README tells a reader to
run.

## Phases

### Phase 1: The rule and its tests (2 sessions)

- The skeleton: `package.json` (`"type": "module"`, private, MIT, no
  dependencies, `"test": "node --test"`), `LICENSE`, `src/hanoi.js` with
  its exports stubbed and its argument checks written,
  `src/hanoi.test.js` with the refusals and the stand-alone test, and the
  suite in `dabbler.yaml`.
- `iterate`, `worksheet`, `solve`, `recursive` and `play`, with their
  tests, and the workbook fixture with the test that matches it.

### Phase 2: The README (3 sessions)

- `src/tables.js`, its tests, and README sections 1 to 3 and 5, with the
  generated tables.
- Sections 4, 6 and 7, each claim checked against the brief's list.
- Section 8, from the author's words. He supplies them in the session.

### Phase 3: Handoff to the blog (1 session) — 1.0.0

- The README read through end to end, links checked, and the public
  address confirmed. The author makes the repository public and tags
  1.0.0. The blog's own session writes the project card.

### Phase 4: The interactive page (2 sessions) — 1.1.0

- `page/index.html`: Animation 1, the worksheet, built from `src/hanoi.js`,
  with play, back, next and reset, and narration. It starts from the
  author's existing page if he supplies it. The README's section 4 links
  to it. The author turns on GitHub Pages and tags 1.1.0.
- Animation 2 (recursion) only if he asks for it, redone as the advisors
  suggest (see `preliminary-plan.md`). If he does not, the person cancels
  that session.

## Rationale

Written in session 2, on 2026-12-08: the plan's cuts, challenged.

**Should the rule module exist?** Yes. It is the one thing the README's
tables, the tests and the page all call, and the brief asks for code that
carries the rule out and tests that check it. Each export earns its
place: `iterate` is the rule itself, one pass, and the page's *next*
button; `worksheet` is the README's section 2 and the test that each
column follows from the one before; `solve` is the answer a programmer
asks for; `recursive` is the test oracle and README section 6's
comparison; `play` is how every claim of legality is proved rather than
asserted. None is there for symmetry.

**Should the tables generator exist?** Yes, as a second file but not a
second module: it formats, and holds no Hanoi logic. The alternative,
hand-typing six goals at up to four discs into the README, still needs a
test that compares them with `solve`, and that test is most of the
generator. Keeping it in its own file keeps markdown out of the rule,
and makes a change of notation (0, 1, 2 to A, B, C, say) a change to
`tables.js` and the README alone.

**Is each contract a promise something can prove?** Each clause is now
named by a test under *Tests*: `2^n - 1` moves, legal and ending on the
goal by *Legal and complete*; equal to recursion by *Same as recursion*;
column sizes by *Each iteration*; the referee's report by *The referee
catches cheating*; every refusal by *Refusals*. Two clauses were not
provable as first written, and are changed above:

- `iterate` "takes a column of `2^k - 1` legal rows". "Legal" had no
  meaning for a single row, and the length is a consequence of
  `worksheet`, not something `iterate` needs. It now takes a non-empty
  column of rows that are pairs of different pegs, refuses anything else
  with a `RangeError`, and *Refusals* tests both.
- `play`'s report could not say what an out-of-range move was, and the
  page would have had to keep its own pegs to draw each step, which is
  the Hanoi logic the dependency rule forbids it. `play` now reports a
  malformed move as illegal and returns `pegs`, the three stacks after
  the last legal move. The page draws step `k` from
  `play(moves.slice(0, k), …)`, which at the page's few discs costs
  nothing.

**Does the dependency direction hide the decisions most likely to
change?** The decisions most likely to change are, in order: how the
README prints things (notation, layout, how many discs fit), what the
page needs, the disc cap, and the fixture's shape. Printing sits in
`tables.js` and the README; the page reads only exported functions and
`pegs`; the cap is one constant in `src/hanoi.js`; the fixture is
test-only. Nothing depends on the README or the page, so changing either
moves nothing below it. One decision was hidden, and is now stated: the
code counts positions from 0 and the README counts rows from 1, so the
code's "even positions" are the README's "odd rows". Left implicit, the
two would contradict each other in print; the plan now says each place
names its count.

**The deferred cuts.**

- *A page module* stays deferred. Its trigger is a second page needing
  the same drawing. Animation 2, if it comes, is a second animation on
  the same page, not a second page, so it does not trigger it.
- *Four or more pegs* is decided, not deferred: out of scope, by the
  brief. Nothing is shaped to leave room for it.

**The order of the phases.** The handoff to the blog now comes before
the interactive page, not after it. The brief's success needs only the
README and a public repository; the page is a later feature, and the
author has not yet supplied his existing page. Putting the page first
would hold the blog's card on work it does not need.

**The release and packaging.** Confirmed: no `packaging:` block, no
packaging session and no `(release: …)` session. There is nothing to
pack and no feed: GitHub renders the README and Pages serves the page
straight from the branch. A packaging block that packed nothing real
would be machinery for its own sake. The versions, 1.0.0 at the handoff
and 1.1.0 for the page, are tags the author applies when he makes each
public. If a feed is ever wanted, a packaging session is inserted then.
