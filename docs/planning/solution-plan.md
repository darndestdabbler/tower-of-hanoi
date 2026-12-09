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
- **The interactive page** (phase 3), one static HTML page served by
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

**Proposed first release: 1.0.0**, when phase 2 leaves the README
finished. Nothing is packed or pushed to a feed, so the release is the
repository going public with the README as its front page, which the
author does himself. No `(release: …)` session is planned unless a
packaging block is added later. Session 2 confirms or changes this.

## Modules

One module, **the rule**, in `src/hanoi.js`: an ES module with no
dependencies, which runs in Node and in the browser alike. It is written
the way the worksheet works, so the code reads like the rule.

Pegs are the numbers 0, 1 and 2. A move is a pair `[from, to]`. A
*column* is the worksheet's list of rows, top to bottom. After every
iteration the reference rows are exactly the rows at even positions
(counting from 0), so a column needs no separate marking. The author's
C# solution relies on the same fact through its odd and even numbering.

| Export | Does |
| --- | --- |
| `iterate(column)` | one iteration: each reference row `[a, b]` becomes `[a, c]`, `[a, b]`, `[c, b]` (`c` is the third peg), and each retired row stays as it is |
| `worksheet(from, to, discs)` | the columns for 1, 2, …, `discs` discs: the seed row and then each iteration, so each pass can be printed |
| `solve(from, to, discs)` | the last column, which is the move list |
| `recursive(from, to, discs)` | the plain recursive solution, for comparison |
| `play(moves, discs, from)` | the referee: plays a move list on three pegs and reports whether every move was legal and where the tower ended |

**Contract.**

- *Going in:* `from` and `to` are different pegs from 0, 1 and 2, and
  `discs` is a whole number from 1 to 20. (The cap keeps a typo from
  asking for a billion moves. 20 discs is 1,048,575 moves.) `iterate`
  takes a column of `2^k - 1` legal rows.
- *Coming out:* `solve` and `recursive` return `2^n - 1` moves, and the
  two lists are the same. `worksheet` returns `n` columns, and the `k`-th
  holds `2^k - 1` rows. `play` returns
  `{ legal, finishedOn, failedAt, reason }`: `legal` is false at the
  first move that takes from an empty peg or puts a larger disc on a
  smaller one, and `failedAt` is that move's index. `finishedOn` is the
  peg holding the whole tower, or `null` if it is split.
- *Failing:* every export throws a `RangeError` with a plain message for
  a peg outside 0 to 2, equal `from` and `to`, or a disc count that is
  not a whole number from 1 to 20. The referee never throws on an illegal
  move list. It reports one.

**Dependency direction.** The rule depends on nothing. The README table
generator (`src/tables.js`, phase 2) and the interactive page (phase 3)
depend on it, and neither adds any Hanoi logic of its own.

**Why one module.** The rule, its referee and its recursive comparison
are about 60 lines of code with one reason to change, and the page and
the README must use exactly the same function. A second module would
divide one idea in two.

**Cuts deferred.**

- *A page module.* The page is one HTML file with its own small script
  for drawing and controls. It becomes a module only if a second page
  ever needs the same drawing.
- *Four or more pegs.* Out of scope, by the brief.

## The README, section by section

1. **The rule in one picture.** One row becomes three: FROM pushed up, TO
   pushed down, and the gaps filled with the third peg. No preamble.
2. **Work it through.** One, two and three discs for one goal, each
   iteration shown, with the rows just written marked. The author's
   nickname for the method, "meiosis", gets one line here as an aside.
3. **All six goals side by side.** The workbook's layout, for one to
   three discs (four if it fits the page), generated by `src/tables.js`.
4. **Play it.** A short worked picture of the three-disc column played on
   the pegs. Once phase 3 lands, a link to the interactive page.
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
- **The new smallest disc.** The rows at odd positions of the `n + 1`
  solution are the `n` solution for the same goal.
- **Each iteration.** `worksheet` returns columns of `2^k - 1` rows, and
  each column is `iterate` applied to the one before it.
- **The workbook fixture.** `src/workbook.fixture.json` holds the
  *Patterns* sheet of the author's workbook (`D:\TowerOfHanoi.xlsx`),
  transcribed: six goals at one to four discs. `solve` must match it
  exactly. The spreadsheet itself is not committed. (In session 1 the
  workbook matched the recursive solution in all 24 tables.)
- **The referee catches cheating.** A move from an empty peg, a larger
  disc on a smaller one, and an unfinished list are each reported with
  the right `failedAt`.
- **Refusals.** Bad pegs, equal pegs, 0, 21 and 2.5 discs each throw a
  `RangeError`.
- **The README cannot drift.** `src/tables.test.js` checks that the
  tables in `README.md`, between marker comments, equal what
  `src/tables.js` generates.

The suite is declared in `dabbler.yaml` by the skeleton session.

## Phases

### Phase 1: The rule and its tests (2 to 3 sessions)

- The skeleton: `package.json` (`"type": "module"`, private, MIT, no
  dependencies, `"test": "node --test"`), `LICENSE`, `src/hanoi.js` with
  its exports stubbed, `src/hanoi.test.js`, and the suite in
  `dabbler.yaml`.
- `iterate`, `worksheet`, `solve`, `recursive` and `play`, with their
  tests.
- The workbook fixture, and the test that matches it.

### Phase 2: The README (2 to 3 sessions)

- `src/tables.js`, its tests, and README sections 1 to 3 and 5, with the
  generated tables.
- Sections 4, 6 and 7, each claim checked against the brief's list.
- Section 8, from the author's words. He supplies them in the session.

### Phase 3: The interactive page (2 sessions)

- `page/index.html`: Animation 1, the worksheet, built from `src/hanoi.js`,
  with play, back, next and reset, and narration. It starts from the
  author's existing page if he supplies it.
- The README's section 4 links to it. The author turns on GitHub Pages.
  Animation 2 (recursion) only if he asks for it, redone as the advisors
  suggest (see `preliminary-plan.md`).

### Phase 4: Handoff to the blog (1 session, or part of one)

- The README read through end to end, links checked, and the public
  address confirmed. The author makes the repository public. The blog's
  own session writes the project card.
