# Session plan

> **Purpose:** the numbered sessions this repository runs, in order. The
> first two set the project up; everything after them is the work.
> **Workflow:** Full

---

## Sessions

### Session 1: Author or import the solution plan

1. Register.
2. The brief is the prompt this session was started with, or
   `docs/planning/brief.md`: what the solution is — its purpose, who uses
   it, what it must do and what is out of scope, what success looks like,
   and whether a plan or notes already exist. With neither, ask the person
   who started the session for it and write their answer to that path
   before any work. The plan's substance is theirs: do not search
   neighbouring directories for one, and do not draft one from the folder
   name. Before any module is proposed, ask them how production is split:
   what runs separately in production, and which part may talk to the
   database? Offer the default -- an application tier that calls an API
   tier, and only the API tier talks to the database. Then create — or
   import — `docs/planning/solution-plan.md`: the
   objective a reader can act on; the *Production split* they answered;
   the *Handoff artifacts*, what each separately running part is handed
   over as, with the standard command for its form -- for .NET an IIS site
   package (`dotnet publish`) or a Windows Service (a Worker Service
   published for a service host), for Java a runnable jar or a war (`mvn
   package` writing into `{output}`, which `packaging.pack` requires --
   say through a property the POM's jar or war plugin takes as its
   output directory, `-Dhandoff.dir={output}`) or an image (Spring
   Boot's `build-image`), for the database a
   SQL migration script (`dotnet ef migrations script --idempotent`); the
   real form is produced later, and a tutorial produces the easiest one to
   test; the modules, with what each is
   responsible for, the contract each exposes (what must be true going
   in, what is guaranteed coming out, how it fails), the dependency
   direction, the reason for each cut and the cuts deferred — one module
   is a fine answer, and most small solutions are one; and the phases or
   feature areas with their key deliverables, each scoped to a handful of
   focused AI sessions. A repository that already has
   `docs/planning/project-plan.md` amends that file instead.
3. Where the plan has several modules, say in it how each is a project:
   a `.csproj` listed in the root solution file for .NET, or a Maven module
   listed in the parent `pom.xml`, each reaching a sibling by project
   reference -- a `<ProjectReference>`, or a dependency at
   `${project.version}`. The first numbered session, the skeleton, writes
   the projects.

The framework then verifies the work cross-provider, runs the suites as
the run of record and closes the session. These are the framework's,
not steps to plan.

This session writes the plan and nothing else: it creates, edits or
deletes no code, project, build file, test, `dabbler.yaml` suite or
packaging.

**Creates:** `docs/planning/solution-plan.md`. A later revision is just
another plan session that amends the same file.

### Session 2: Challenge the plan, then break it into numbered sessions

1. Register.
2. Read `docs/planning/solution-plan.md` (or `docs/planning/project-plan.md`
   where that is the file this repository keeps its plan in) and challenge
   its cuts: for each
   module, whether it should exist, whether its contract is a promise
   something can prove, and whether the dependency direction hides the
   decisions most likely to change; decide each deferred cut or say why it
   stays deferred. Record the answers in the plan's rationale.
3. Break the plan into numbered sessions appended to this file. Each
   session is a focused unit of
   work one AI coding session can complete: one
   `### Session <N>: <title>` heading, and its steps as a top-level
   ordered list. Step 1 registers the session and the rest are the
   work: cross-provider verification, the run of record and the close
   are the framework's, never steps to plan. Never
   write a step that says "run the tests" without saying which run it
   means. Order sessions so earlier ones unblock later ones — a module
   before the modules that depend on it — and keep at most ~3 work steps
   per session.

   The first numbered session is the skeleton. For .NET it writes the
   solution file and every project the plan names, with their
   references; for Maven or Gradle, the parent build and every module.
   Either way it declares the test suite in `dabbler.yaml` under
   `testing.suites`, even before any tests exist, with `expensive: true`
   where its run is the run of record and a hang limit in its command --
   `dotnet test --blame-hang-timeout 5m`, or Surefire's
   `forkedProcessTimeoutInSeconds` -- so every later run inherits it,
   and adds the architecture test the plan requires -- where only the
   API tier may reach the database, that rule. Later sessions fill the
   modules in and never re-create what the skeleton made.

   Packaging and releases are sessions of their own. Where the plan
   names *Handoff artifacts*, plan one packaging session -- early, with
   project files only, or later -- that writes the `packaging:` block in
   `dabbler.yaml` and does nothing else; its check is `dabbler packaging
   --rehearse`, which runs the pack and pushes nothing. A release is a
   session with no steps, headed `### Session <N>: Release <version> (release:
   <version>)`; propose its version -- patch, minor or major by what the
   sessions it releases change -- for the person to approve with the plan.

The framework then verifies the work cross-provider, runs the suites as
the run of record and closes the session. These are the framework's,
not steps to plan.

This session writes the plan and nothing else: it creates, edits or
deletes no code, project, build file, test, `dabbler.yaml` suite or
packaging.

**Creates:** the numbered session list the rest of this repository runs,
starting with the skeleton session.

> Do NOT hand-author `sessions.json`. The first `session start`
> bootstraps it from this plan — state files are the writers' job.

### Session 3: The skeleton

1. Register.
2. Write `package.json` (`"name": "tower-of-hanoi"`, `"private": true`,
   `"type": "module"`, `"license": "MIT"`, `"engines": {"node": ">=20"}`,
   `"scripts": {"test": "node --test"}`, no dependencies) and `LICENSE`
   (the MIT text, with the copyright holder the author names, or his git
   name if he names none, and the year 2026).
3. Write `src/hanoi.js` with the five exports of the solution plan's
   *Modules* (`iterate`, `worksheet`, `solve`, `recursive`, `play`): the
   argument checks written in full, each throwing the plan's
   `RangeError`, and each body otherwise throwing `Error("not yet")`.
   Write `src/hanoi.test.js` with the *Refusals* tests and *The rule
   stands alone* (the source of `src/hanoi.js` has no `import`). Nothing
   else in it yet.
4. Declare the suite in `dabbler.yaml` under `testing.suites`: name
   `node`, command `node --test --test-timeout=300000`, `expensive:
   true`, `covers: ["src"]`, `test_roots: [src]`, `test_glob:
   "*.test.js"`. Replace the comment that says no suite is declared;
   touch nothing else in the file.

### Session 4: The rule, the referee and the workbook

1. Register.
2. Implement `iterate`, `worksheet` and `solve` in `src/hanoi.js`, and
   add to `src/hanoi.test.js` the plan's *Each iteration* and *The new
   smallest disc* tests (positions counted from 0, as the code counts).
3. Implement `recursive` and `play` (with `pegs`, as the plan's
   *Contract* now says), and add *Legal and complete*, *Same as
   recursion* and *The referee catches cheating* to `src/hanoi.test.js`.
4. Transcribe the *Patterns* sheet of `D:\TowerOfHanoi.xlsx` into
   `src/workbook.fixture.json` (six goals, one to four discs, each a
   list of `[from, to]` pairs), reading the workbook in place and
   committing no copy of it, and add *The workbook fixture* test to
   `src/hanoi.test.js`: `solve` equals the fixture exactly.

### Session 5: The tables and the README's first sections

1. Register.
2. Write `src/tables.js`, which formats and holds no Hanoi logic: the
   worked columns for one goal at one, two and three discs with the rows
   just written marked (README section 2), and the six goals side by
   side at one to three discs, four if it fits (section 3). Run as
   `node src/tables.js`, it rewrites the regions of `README.md` between
   its marker comments and nothing else. Write `src/tables.test.js`
   with tests of each generator's output for one goal and one disc
   count.
3. Write `README.md` sections 1, 2, 3 and 5 from the plan's *The README,
   section by section* (rows counted from 1, as a reader counts), with
   the marker comments, fill the tables by running `node src/tables.js`,
   and add *The README cannot drift* to `src/tables.test.js`.

### Session 6: Play it, why it works, what it is

1. Register.
2. Add README section 4: the three-disc column played on the pegs, what
   each peg holds after each move, generated by `src/tables.js` from
   `play`'s `pegs` into its own marker region, with its generator test
   in `src/tables.test.js`; the drift test covers the new region.
3. Write README sections 6 and 7. Every sentence is on the brief's
   *Claims* safe list. Each item of its *To verify or drop* list is
   dropped, or kept with one cited source in the README; minimality is
   stated as the standard separate argument, and section 7's "odd rows"
   counts from 1.

### Session 7: How it was found

1. Register.
2. Ask the author for his paragraph on how the rule was found, and
   write it as README section 8 in his words, editing only for
   punctuation he agrees to. Without his words the step is reported
   blocked; the README is not finished with a paragraph he did not
   write.

### Session 8: Handoff to the blog

1. Register.
2. Read `README.md` end to end against the brief's *What success looks
   like*, fixing what is wrong in `README.md`: every relative link
   resolves to a tracked file, sections 1 to 8 are all there, and no
   sentence claims more than the brief's safe list. In section 2, "Work
   it through", correct the sentence that says the even rows are "the
   reference rows of the column before": they are every row of the
   column before (in the three-disc column, rows 2, 4 and 6 are the
   whole two-disc column, the retired `1, 0` included), as section 7
   says. The author then
   makes the repository public and tags 1.0.0; those are his, not steps.

### Session 9: The interactive page

1. Register.
2. Write `page/index.html`: Animation 1, the worksheet, with play, back,
   next and reset and a line of narration for each step, for one to six
   discs and any goal. Its script is an ES module importing
   `../src/hanoi.js`; the pegs it draws at step `k` come from `play`'s
   `pegs`, and it adds no Hanoi logic. Start from the author's existing
   page if he supplies it. Browsers refuse module imports over
   `file://`, so the page is opened from Pages or any static server.
3. Link README section 4 to the page's GitHub Pages address, and say in
   section 5 how to open the page locally over a static server. The
   author then turns on Pages from the branch root and tags 1.1.0.

### Session 10: Recursion on the worksheet (only if the author asks)

1. Register.
2. Ask the author whether he wants Animation 2 and, if so, which of the
   advisors' forms in `preliminary-plan.md` (Sol's nested blocks on the
   finished worksheet, or Argon's recursion building the same worksheet
   beside its three lines of code). Add it to `page/index.html`, built
   from `recursive` and `play`, adding no Hanoi logic. If he does not
   want it, report the step blocked so the person cancels the session.

### Session 11: How it was found, tightened

1. Register.
2. In `README.md`, replace the body of section 8, "How it was found",
   with the six paragraphs under *The approved text*, below, word for
   word, wrapped at the README's line width. The heading stays, and
   nothing outside the section changes. The author approved this text
   in a consult on 2026-12-09; it replaces his first account, which
   session 7 wrote. Change no word of it: a wording doubt is reported
   in the step's notes, not fixed.

**The approved text.**

> I could never really understand the recursive rule, and that
> frustrated me. So I set out to document the puzzle systematically
> instead, in Excel.
>
> I began by writing down every possible move among three pegs. There
> are six. Then I noticed that those six moves are also the six
> solutions to the trivial one-disc game, one for each choice of start
> and end peg. So I did the same for two discs: all six games, side by
> side.
>
> The first pattern I saw was that the middle row of every two-disc
> solution was the one-disc solution. *Huh, I wonder if that holds for
> three discs.* I wrote the three-disc games underneath, and it did. But
> there was more: the whole two-disc solution was sitting inside the
> three-disc one, its rows 1, 2 and 3 at rows 2, 4 and 6.
>
> Was anything else lurking? It took me a while to see that the first
> two moves of a two-disc solution always leave from the same peg. Once
> I saw that, I saw almost at once that the last two always arrive at
> the same peg. I color-coded the matching pegs, and found that the
> first three moves of every three-disc game take the same coloring, and
> so do the last three.
>
> Four discs showed me one more thing. The middle row of a three-move
> group can be color-coded only the first time it appears; in every
> larger game it just comes along for the ride. I colored those rows
> grey and called them *retired*. The rows still carrying color I called
> *reference* rows. Together they make up the even-numbered moves of
> each game.
>
> With one to four discs in front of me, I wrote down steps for deriving
> the solution for n + 1 discs from the solution for n. I thought it was
> pretty cool. But I was no longer teaching programming, and I doubted
> students would care that I had found a pattern, so I set it aside.
> Later, after several months of programming with AI, I remembered the
> worksheet and asked AI to help me interpret what I had done.

### Session 12: The page at its own address

The interactive page is to open at the root of
<https://towerofhanoi.darndestdabbler.org/>. Pages was never turned on
for this repository, so the README's `github.io` link has never
resolved. This session replaces the solution plan's "published by
GitHub Pages from the root of the default branch": the site is now a
small assembled folder that a workflow deploys, as the configurator's
is. `page/index.html` itself does not change, and it still opens
locally at `/page/` as README section 5 says.

1. Register.
2. Write `src/site.js`, the site assembler, with no Hanoi logic and no
   imports but Node's own. Its one export, `assemble(outDir)`, writes
   exactly two files: `<outDir>/index.html`, which is `page/index.html`
   with the one module specifier `"../src/hanoi.js"` changed to
   `"./src/hanoi.js"` and not another byte different, and
   `<outDir>/src/hanoi.js`, a byte-for-byte copy of `src/hanoi.js`. It
   throws if that specifier is not in the page exactly once. Run as
   `node src/site.js <outDir>` it assembles into that folder, the way
   `src/tables.js` runs as a script. Write `src/site.test.js`, which
   assembles into a temporary folder and checks: the folder holds those
   two files and nothing else (no test, no fixture, no `tables.js`);
   every relative `import` specifier in the assembled `index.html`
   resolves to a file inside the folder; `src/hanoi.js` is copied
   unchanged; and the assembled page differs from `page/index.html`
   only in that specifier.
3. Write `.github/workflows/pages.yml`, modelled on
   `D:\Projects\chromatic-notation-configurator\.github\workflows\pages.yml`:
   the same name, permissions (`pages: write`, `id-token: write`,
   `contents: read`), `pages` concurrency group without cancelling, and
   one `deploy` job on `ubuntu-latest` in the `github-pages`
   environment whose steps are `actions/checkout@v5`,
   `actions/configure-pages@v5`, `node src/site.js _site`,
   `actions/upload-pages-artifact@v4` with `path: _site`, and
   `actions/deploy-pages@v4`. It runs on `workflow_dispatch` and on a
   pushed release tag. This repository's tags have no `v` (`1.0.0`),
   so the tag filter is `"[0-9]+.[0-9]+.[0-9]+"`, not the
   configurator's `"v*"`. Its opening comment names
   <https://towerofhanoi.darndestdabbler.org/> and says the workflow
   runs no tests. It writes no `CNAME` file: a workflow deployment
   ignores one, and the domain is a repository setting.
4. In `README.md` section 4, "Play it", change the interactive page's
   link from `https://darndestdabbler.github.io/tower-of-hanoi/page/`
   to `https://towerofhanoi.darndestdabbler.org/`. Nothing else in the
   README changes; the generated table regions stay as they are.

The author's, not steps: the DNS `CNAME` record for `towerofhanoi`
pointing at `darndestdabbler.github.io`; in the repository's Pages
settings, the source set to GitHub Actions and the custom domain set to
`towerofhanoi.darndestdabbler.org`, with HTTPS enforced once the
certificate is issued; in the `github-pages` environment, a deployment
tag rule `*.*.*` beside the default branch, without which a deployment
from a tag is refused; and the tag 1.1.0, which publishes the page.

### Session 13: The move table, built the way the author built it

The author asked for this in a consult on 2026-12-09. The page as it
stands writes each column in one jump and then plays discs on pegs, so
it shows a solution unfolding and not how he found it. The page's main
animation becomes the building of his move table, drawn as a
spreadsheet and following the *Patterns* sheet of his workbook: all six
games side by side, one to four discs, each game made from the one
before it, one copied value at a time. Playing a game on the pegs stays,
as a second thing a reader opens when he wants it. This replaces
"Animation 1" as sessions 9 and 10 built it.

**The sheet.** Six games side by side, in the workbook's order of goals:
`1, 0`, `1, 2`, `0, 2`, `0, 1`, `2, 1`, `2, 0`. Each game is two cells
wide, From and To. At the top is the goals block: the headings "Start
Peg" and "End Peg" over each game and the two pegs under them. Below
it, with a blank row or more between blocks, is one block for each of
one, two, three and four discs. A block has "From" and "To" headings
over each game, a "Move #" heading with the move numbers 1 to 2^n − 1
down the left, and two columns on the right, "Row ID" and a status
column that reads "reference", "retired" or nothing.

**Row IDs and status, as the workbook has them.** A row gets a letter
when it is first written, and keeps it when it is copied into a larger
game: `A` for one disc; `B A C` for two; `D B E A F C G` for three;
`H D I B J E K A L F M C N G O` for four. In a block of two or more
discs, counting moves from 1, the even rows are the smaller game's
rows; move 2, 6, 10 and 14 are "reference" and move 4, 8 and 12 are
"retired"; the odd rows have no status. The one-disc block has none.

**Colours, as the workbook has them.** Row `A` is red and bold wherever
it appears, and no other row is. In a block of two or more discs: both
cells of a reference row are light blue; in the row above it From is
light blue and To is yellow; in the row below it From is yellow and To
is light blue; a retired row is grey.

**The steps.** Each is one press of Next, has its own line of narration,
and happens in all six games at once.

- *Goals.* Type the "Start Peg" and "End Peg" headings and the pegs.
- *One disc.* Say that the one-disc game is the trivial one. Lay out its
  block, type the six moves, which are the six goals above them, and
  make them red and bold. Row ID `A`.
- *Each larger game, n + 1 discs from n, for n = 1, 2, 3,* in this
  order:
  1. Say that this game is made from the one above it and that it takes
     exactly 2^(n+1) − 1 moves; lay out its block with headings, move
     numbers and no moves.
  2. Copy the rows of the n-disc game, in order, to the even-numbered
     moves, each with its Row ID, and row `A` still red and bold. For
     two discs that is one row, to move 2.
  3. Three and four discs only: mark the rows at moves 4, 8 and 12
     "retired" and colour them grey. They make no more rows.
  4. Mark the other even rows "reference": the odd rows are made from
     them.
  5. Copy each reference row's From up into the row above it (move 2 to
     move 1, move 6 to move 5, and so on).
  6. Copy each reference row's To down into the row below it (move 2 to
     move 3, move 6 to move 7, and so on).
  7. Colour the reference rows and the cells just copied light blue.
  8. Fill the two empty cells around each reference row, the To above
     it and the From below it, with the peg that is neither its From
     nor its To; colour them yellow, and give the new rows the next
     letters, top to bottom.

1. Register.
2. Write `src/steps.js`, the script of that animation, importing
   `worksheet` from `./hanoi.js` and nothing else. Every peg it shows is
   read from `worksheet`'s columns: it decides which cell is shown when,
   and its Row IDs and statuses are row arithmetic, so it adds no Hanoi
   logic. It exports `goals`, the six goals in the workbook's order
   (`src/tables.js` then imports that list instead of holding its own);
   `script()`, the ordered steps above, each with its `narration` and
   the cell changes it makes, a copied value naming the cell it is
   copied from; and `sheetAt(k)`, the whole sheet after the first `k`
   steps, which is how Back and Reset are drawn. Write
   `src/steps.test.js`: after the last step the four blocks' moves
   equal `src/workbook.fixture.json` for all six goals, and the Row
   IDs, statuses and colours are exactly those stated above; the
   one-disc moves equal the goals block; the steps for each game come
   in the order above, with no retire step for two discs; every copied
   value equals the cell it names at that moment, and the copy of the
   smaller game puts its row `i` at move `2i`; no step changes a peg
   already written; every step has narration; and `src/steps.js`
   imports only `./hanoi.js`.
3. Rewrite `page/index.html` around that script. The main part is the
   sheet drawn as a generic spreadsheet (column letters, row numbers,
   gridlines, a selection box; no product's name or branding), with
   Play, Back, Next and Reset, a step counter and the narration. Within
   a step the changes are shown one after another, the selection box
   moving cell to cell, typed values appearing as typed and copied
   values travelling from the cell they come from; Back, Next and Reset
   land on `sheetAt` exactly. The sheet keeps the block being built in
   view, and scrolls sideways inside its own box on a narrow screen. It
   has no disc or goal setting: it is always the six games, one to four
   discs. Below it, closed until the reader opens it, is "Play a game
   on the pegs": a goal and one to six discs, the pegs, the game's move
   list with the current move marked, its own Play, Back, Next and
   Reset, and the "Show recursion" overlay with its brackets, stack
   strip and caption as session 10 built them, beside that move list.
   The pegs still come from `play`'s `pegs`, and the page still adds no
   Hanoi logic; it imports `../src/hanoi.js` and `../src/steps.js`.
4. In `src/site.js`, `assemble` now writes three files:
   `<outDir>/index.html`, with the specifiers `"../src/hanoi.js"` and
   `"../src/steps.js"` changed to `"./src/hanoi.js"` and
   `"./src/steps.js"` and not another byte different, and byte-for-byte
   copies of `src/hanoi.js` and `src/steps.js`. It throws unless each
   specifier is in the page exactly once. Update `src/site.test.js` to
   match: those three files and nothing else, and every relative
   `import` in the assembled page and in the copied modules resolves
   inside the folder. In `README.md` section 4, replace the paragraph
   that begins "To watch it happen" with one that says what the page
   now shows: the move table built step by step for all six games, one
   to four discs, each game from the one before it, and below it any
   game played on the pegs. The link and the generated table regions
   stay as they are.

The author's, not a step: the tag 1.2.0 (a feature added, the rule
unchanged), which publishes the page.

### Session 14: The author's C# implementation

The author asked for this on 2026-12-09, before tagging 1.2.0. The
author's .NET solution at `D:\Projects\DarndestDabbler.TowerOfHanoi`,
which is not in any repository, implements the rule as it was first
written in code: a
linked list grown from one seed move, each move carrying a `Number`.
At each level every `Number` doubles, which retires it, and each move
whose `Number` was odd gains a move to the spare peg before it and a
move from the spare peg after it, so `Number` is always the move's
place in the list. That is the worksheet: odd numbers are the reference
rows, even ones retired. Checked before this plan, its moves equal
`src/workbook.fixture.json` for all six goals and one to four discs,
with pegs `A`, `B`, `C` read as 0, 1, 2. The solution has no README.

The author decided, on 2026-12-09: bring in the `PatternDriven` project
and its tests only, not `RecursiveDelegation` (the textbook solver,
which this repository already has as `recursive` in `src/hanoi.js`);
retarget both projects from `net9.0`, out of support since November
2026 and not installed here, to `net10.0`; fix the reset bug below; and
test the C# against the same workbook fixture as the JavaScript.

The bug: `Solve(n)` with fewer discs than the last call resets from
`moves.Head`, the first move, instead of the goal. For an even number
of discs the first move goes to the spare peg, so
`new TowerOfHanoi(Peg.A, Peg.C)`, `Solve(4)`, then `Solve(2)` gives
A→C, A→B, C→B, the two-disc solution from A to B.

1. Register.
2. Copy the two projects into `dotnet/`, byte for byte except as this
   step says, leaving out `bin`, `obj` and `.vs`:
   `dotnet/DarndestDabbler.TowerOfHanoi.PatternDriven/` (the `.csproj`,
   `LinkedList.cs`, `LinkedListNode.cs`, `Move.cs`, `Peg.cs`,
   `Program.cs`, `TowerOfHanoi.cs`) and
   `dotnet/DarndestDabbler.TowerOfHanoi.PatternDriven.Tests/` (the
   `.csproj`, and `UnitTest1.cs` renamed `TowerOfHanoiTests.cs`, the
   name of the class it holds and of the file it tests). Change each
   `.csproj`'s `TargetFramework` to `net10.0` and nothing else in it.
   Write `DarndestDabbler.TowerOfHanoi.sln` at the repository root
   listing those two projects and no other. Add `bin/`, `obj/` and
   `.vs/` to `.gitignore`. In `dabbler.yaml`, add a test suite `dotnet`
   beside `node`: `dotnet test DarndestDabbler.TowerOfHanoi.sln`,
   covering `dotnet`, its tests `*Tests.cs` under `dotnet`.
3. Fix the reset bug in `TowerOfHanoi.cs`: the constructor keeps the
   start and end pegs, and `Solve` resets from them. In
   `TowerOfHanoiTests.cs`, add a test that `Solve(4)` then `Solve(2)`
   gives A→B, A→C, B→C, and a test that for all six goals and one to
   four discs `Solve` gives the moves in `src/workbook.fixture.json`,
   with `A`, `B`, `C` as 0, 1, 2. The test project links the fixture
   from `../../src/workbook.fixture.json` and copies it to its output;
   there is one fixture, not a copy.
4. Write `dotnet/README.md`: what the solution is (the author's rule
   in C#, the way it was first coded); how it is the worksheet (the
   seed move, `Number` doubling to retire a row, each odd move growing
   a move to the spare peg before it and one from it after it, so
   `Number` is the move number and odd numbers are the reference
   rows); the pegs `A`, `B`, `C` as this repository's 0, 1, 2; that
   its tests check the same workbook fixture as `src/hanoi.test.js`;
   and how to run it: the .NET 10 SDK, `dotnet test` from the
   repository root, `dotnet run --project
   dotnet/DarndestDabbler.TowerOfHanoi.PatternDriven`.
5. In `README.md` section 5, "Run it", add a paragraph after the
   interactive page's: the rule is also in C#, as the author first
   coded it, in [`dotnet/`](dotnet/), with a sentence on how it builds
   the list and a link to its README. Nothing else in the README
   changes; the generated table regions stay as they are.

The author's, not a step: the tag 1.2.0 (session 13's page and this
session's C#, features added, the rule unchanged), which publishes the
page.

### Session 15: The move table, condensed to fit a phone

The author asked for this in a consult on 2026-12-09, after tagging
1.2.0, and approved a mockup of it the same day. The sheet as session
13 drew it is fifteen columns of 4.5rem with column letters, row
numbers and gridlines, inside its own scroll box, with the narration
above it: about 1,100px wide, so a phone shows a corner of it, and the
narration is far from the cell being written. The sheet becomes one
tight table that fits a phone's width, with a gutter between the games
as the author's workbook has, and the narration and controls move to a
footer that floats at the bottom of the screen.

Only `page/index.html` changes. `src/steps.js` and its cell addresses
stay as they are: the gutters, the short headings and the retired
style are how the page draws the script, not changes to it. "Play a
game on the pegs" stays exactly as it is, with its own controls and
narration.

**The table.** One `<table>` with `table-layout: fixed` and a
`<colgroup>`, every width in the sheet's own `em`, so one font size
scales the whole sheet. No column letters, no row numbers, no
gridlines, no scroll box. After each game's To column the page draws
an empty gutter cell, six in all; it is not a cell of the script.
Cells have no padding, are centred, and are set in the monospace stack
with tabular figures. A row the finished sheet leaves empty is 0.55em
high.

| | Below 760px | 760px and up |
| --- | --- | --- |
| Sheet font size | `clamp(10px, calc((100vw - 32px) / 27.1), 13px)` | 14px |
| Move # column | 2em | 3.4em |
| Each peg column | 1.4em | 2.7em |
| Each gutter | 0.75em | 1em |
| Row ID column | 1.6em | 3.4em |
| Status column | 2.2em | 5.2em |
| Row height | 1.15em | 1.3em |

Below 760px the twelve peg columns, six gutters and three other
columns come to 27.1em, which is the divisor in the font size: the
sheet fills the width inside the page's 16px gutters.

**Headings and statuses.** The script's values are shown through a map
held in the page, each with a long and a short form; a media query
shows one. They are set in the body font at 0.8em, in the muted
colour, and are typed a character at a time as now.

| The script's value | Below 760px | 760px and up |
| --- | --- | --- |
| Start Peg | S | Start |
| End Peg | E | End |
| From | F | From |
| To | T | To |
| Move # | # | Move # |
| Row ID | ID | Row ID |
| reference | ref | reference |
| retired | nothing | retired |

Below 760px a one-line key sits above the sheet: S start peg, E end
peg, F from, T to, ref reference row, grey italic retired row. It is
hidden at 760px and up.

**Retired rows.** A row whose status cell reads "retired" is italic,
its text grey, as well as filled grey as now. Row `A` stays red and
bold, and italic where it is retired.

**Dark mode.** The fills are bright, with dark text on them: light
blue `#8cc4f4`, yellow `#ffe066`, grey `#c2c2c9`; text on a filled
cell `#101114`, row `A` on a filled cell `#b3201a`, retired text on a
filled cell `#4a4a52`. Unfilled cells keep light text on the dark
page. The selection box and the travelling value are white with a
`#101114` ring round them, because the accent blue is lost on the
bright blue fill. Light mode keeps its colours.

**The footer.** The narration, Play, Back, Next, Reset and the step
counter are one block directly after the sheet, in the same section,
with `position: sticky; bottom: 0`: it floats at the bottom of the
screen while the sheet is on screen and stays behind when the reader
scrolls down to the pegs. Below 760px it runs the full width of the
screen, the narration above the controls, and the narration keeps
room for four lines so the sheet does not move as the text changes.
At 760px and up it is one row, narration on the left with room for
three lines, controls on the right.

**Scrolling.** The page scrolls, not a box. Each step brings its
block's heading into view (a copy step, the smaller block's), and each
cell as it is selected, by the smallest scroll that shows it, clear of
the footer: the cells' bottom scroll margin is the footer's measured
height. Loading the page scrolls nothing. The selection box, the
dashed source box and the travelling value are placed inside the
sheet's own wrapper, so scrolling does not move them off their cells.
Back, Next and Reset land on `sheetAt` exactly, as now, and the page
opens at step 0.

1. Register.
2. In `page/index.html`, redraw the sheet as **The table**,
   **Headings and statuses**, **Retired rows** and **Dark mode** say,
   with both widths from the one markup and a `min-width: 760px` media
   query. The animation's order, pace and pause are unchanged.
3. In `page/index.html`, move the sheet's narration, controls and
   counter into the footer as **The footer** says, remove the scroll
   box, and make the page scroll as **Scrolling** says.

Not in this session: `src/steps.js`, `src/hanoi.js`, `src/site.js`,
their tests, `README.md` (its paragraph on the page is still true),
and "Play a game on the pegs". The page still adds no Hanoi logic and
still holds `"../src/hanoi.js"` and `"../src/steps.js"` exactly once
each, so `src/site.test.js` passes as it is. No public method is added
or changed, so no test is.

The author's, not a step: a look at the published page on his own
phone, in light and dark mode, which the mockup did not get; and the
tag 1.3.0 (the page's layout changed, the rule unchanged), which
publishes the page.

### Session 16: The README says what the animation does

The author asked for this on 2026-12-09, after session 15 closed and
1.3.0 was tagged: the README should describe what the page's animation
does, not only that it exists. Its paragraph after "Play it" says the
page builds the move table step by step, but not what the steps are,
so a reader of the README cannot tell what they will watch.

1. Register.
2. In `README.md` section 4, "Play it", replace the paragraph that
   begins "To watch the move table being built" with a short lead-in
   that keeps the link to the
   [interactive page](https://towerofhanoi.darndestdabbler.org/), then
   what the animation does, in the order `src/steps.js` scripts it:
   - **The goals.** The six games head the sheet side by side, each a
     start peg and an end peg, in the workbook's order 1→0, 1→2, 0→2,
     0→1, 2→1, 2→0.
   - **One disc.** Each game's one move is its goal. This is row `A`,
     in red and bold.
   - **Two, three and four discs**, each game made from the one above
     it: lay out the block's 2ⁿ − 1 moves; copy the smaller game's
     rows, in order, to the even-numbered moves, each keeping its Row
     ID; from three discs on, retire moves 4, 8 and 12, as many as
     the block has (grey), which make no more rows; mark moves 2, 6,
     10 and 14, as many as the block has, as reference rows;
     copy each reference row's From up into the row above and its To
     down into the row below, and colour them light blue; fill the To
     above and the From below with the third peg, in yellow, and give
     the new rows the next letters, top to bottom.

   Then a sentence on how to watch it: Play (which pauses), Back,
   Next and Reset, a step counter, and the narration of each step in
   a footer at the bottom of the screen; on a phone the headings are
   short, with a key above the sheet. Then, as now, the pegs: below
   the table, play any game on the pegs, a goal and one to six discs,
   one move at a time. Write it as prose and one list, in the
   README's voice; no figure.

Not in this session: `page/index.html`, `src/`, their tests and every
other section of the README. The generated table regions stay as they
are, so `src/tables.test.js` passes as it is. No public method is
added or changed, so no test is.

No release: the README is read on GitHub, not on the published page,
so the site does not change and 1.3.0 stands.
