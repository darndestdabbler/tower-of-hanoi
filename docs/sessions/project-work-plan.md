# Project work plan — sessions

**Written by `dabbler` as a fold of `activity-log.json`.**
Hand edits are overwritten by the next append. The record is the log;
this page is one view of it.

---

## Sessions

The numbered sessions are declared from `session-plan.md`; each one's task is what its own plan step declared.

| # | Session | Releasable | Declared |
| ---: | --- | --- | --- |
| 1 | Author or import the solution plan | no | 2026-12-08 |
| 2 | Challenge the plan, then break it into numbered sessions | no | 2026-12-08 |
| 3 | The skeleton | no | 2026-12-08 |
| 4 | The rule, the referee and the workbook | no | 2026-12-08 |
| 5 | The tables and the README's first sections | no | 2026-12-08 |
| 6 | Play it, why it works, what it is | no | 2026-12-09 |
| 7 | How it was found | no | 2026-12-09 |
| 8 | Handoff to the blog | no | 2026-12-09 |
| 9 | The interactive page | no | 2026-12-09 |
| 10 | Recursion on the worksheet (only if the author asks) | no | 2026-12-09 |
| 11 | How it was found, tightened | no | 2026-12-09 |
| 12 | The page at its own address | no | 2026-12-09 |
| 13 | The move table, built the way the author built it | no | 2026-12-09 |
| 14 | The author's C# implementation | no | 2026-12-09 |
| 15 | The move table, condensed to fit a phone | no | 2026-12-09 |
| 16 | The README says what the animation does | no | 2026-12-09 |

### Session 1 — Author or import the solution plan

**Releasable: no.**

Write the solution plan for the Tower of Hanoi worksheet repository from the author's brief and his answers given in this session: static files only and no database (the README rendered by GitHub, and later one interactive page served by GitHub Pages); the rule, a referee and the recursive comparison in JavaScript tested with node:test and no dependencies; the author's workbook (D:\TowerOfHanoi.xlsx, Patterns sheet, six goals for one to four discs) transcribed as a private test fixture and not published; his C# solution read as reference only; pegs 0, 1, 2 with 'meiosis' as a one-line aside; mathematics limited to README section 7; MIT licence. First the brief is amended with those answers, then docs/planning/solution-plan.md is written with the objective, the production split, the handoff artifacts, one module with its contract, the README outline, the tests and the phases. No code, project, build file, test, dabbler.yaml suite or packaging is touched.

### Session 2 — Challenge the plan, then break it into numbered sessions

**Releasable: no.**

Challenge the solution plan for the Tower of Hanoi worksheet and break it into numbered sessions. First, docs/planning/solution-plan.md gains a Rationale section that tests its cuts: whether the one module (src/hanoi.js) and the README table generator (src/tables.js) should each exist, whether each export's contract is a promise a test can prove, whether the dependency direction (page and tables depend on the rule, the rule on nothing) hides the decisions most likely to change, a decision on each deferred cut (a page module; four or more pegs), and a confirmation or change of the proposed release (1.0.0, with no packaging block and no release session, because nothing is packed or pushed). Then docs/sessions/session-plan.md gains the numbered sessions from 3 on, each with step 1 Register and at most about three work steps, ordered so the skeleton (package.json, LICENSE, the stubbed src/hanoi.js and its test file, and the node --test suite declared in dabbler.yaml) comes first, the rule and the workbook fixture next, then the README, the interactive page and the handoff. No code, project, build file, test, dabbler.yaml suite or packaging is touched.

### Session 3 — The skeleton

**Releasable: no.**

Lay down the skeleton of the rule module: write package.json (private ES module, MIT, Node 20 or later, `node --test` as its test script, no dependencies) and the MIT LICENSE in the author's git name, darndestdabbler, for 2026; write src/hanoi.js with its five exports (iterate, worksheet, solve, recursive, play) whose argument checks are written in full and throw the plan's RangeError, each body otherwise throwing Error("not yet"), and src/hanoi.test.js with the Refusals tests and the test that src/hanoi.js imports nothing; and declare the `node` suite in dabbler.yaml under testing.suites, replacing the comment that says no suite is declared.

### Session 4 — The rule, the referee and the workbook

**Releasable: no.**

Write the rule, the referee and the workbook fixture in src/hanoi.js and its tests: implement iterate, worksheet and solve with the Each iteration and The new smallest disc tests (positions counted from 0); implement recursive and play (returning legal, finishedOn, failedAt, reason and pegs, as the plan's Contract says) with the Legal and complete, Same as recursion and The referee catches cheating tests; and transcribe the Patterns sheet of D:\TowerOfHanoi.xlsx (six goals, one to four discs, each a list of [from, to] pairs) into src/workbook.fixture.json, reading the workbook in place and committing no copy of it, with The workbook fixture test requiring solve to equal it exactly.

### Session 5 — The tables and the README's first sections

**Releasable: no.**

Write src/tables.js, a formatter with no Hanoi logic of its own, that builds two markdown tables from src/hanoi.js: the worked columns for one goal at one, two and three discs with the rows just written marked (README section 2), and the six goals side by side at one to four discs (section 3). Run as `node src/tables.js`, it rewrites only the regions of README.md between its marker comments. Write src/tables.test.js with a test of each generator's output for one goal and one disc count, then write README.md sections 1, 2, 3 and 5 from the solution plan's *The README, section by section* (rows counted from 1), with the marker comments, fill the tables by running the generator, and add *The README cannot drift* to src/tables.test.js.

### Session 6 — Play it, why it works, what it is

**Releasable: no.**

Add README section 4, "Play it": a table of the three-disc column for the goal 1, 0 played on the pegs, one row per move with what pegs 0, 1 and 2 hold after it, generated by a new `playTable` in `src/tables.js` from `play`'s `pegs` into its own `tables:play` marker region, with a `playTable` test in `src/tables.test.js` and the `fillRegions` test extended so the drift test covers the new region. Then write README sections 6, "Why it works" (the recursive definition beside the rule, read as a rewriting rule; the worksheet fills a whole level at a time while recursion finishes the first smaller task first), and 7, "What it is and is not" (the safe claim, the two self-similarities with odd rows counted from 1, the cost, minimality as the standard separate argument, and what is not claimed), using only the brief's safe claims and dropping every item on its To verify or drop list.

### Session 7 — How it was found

**Releasable: no.**

Add README section 8, "How it was found", after "What it is and is not" and before "Licence": the author's own paragraph on how the rule was found, in his words, edited only for punctuation he agrees to. Without his words the step is reported blocked, and no paragraph he did not write goes in.

### Session 8 — Handoff to the blog

**Releasable: no.**

Read README.md end to end against the brief's 'What success looks like' and correct what is wrong in it: confirm every relative link resolves to a tracked file, sections 1 to 8 are all present, and no sentence claims more than the brief's safe list; and in section 2, 'Work it through', replace the sentence that calls the even rows 'the reference rows of the column before' with one saying they are every row of the column before, retired rows included (in the three-disc column, rows 2, 4 and 6 are the whole two-disc column), as section 7 says. The generated table regions are untouched, so the README stays in step with src/tables.js. Making the repository public and tagging 1.0.0 are the author's, not steps.

**Amended after acceptance:**

- 2026-12-09 — step 'readme-handoff': its checks: The phrase check matched raw text, but the README wraps the corrected phrase across a line break; the check now collapses whitespace before matching. (claude-code (anthropic, claude-opus-5-5))

### Session 9 — The interactive page

**Releasable: no.**

Add the interactive page: page/index.html plays Animation 1, the worksheet, for one to six discs and any of the six goals, with play, back, next and reset controls and one line of narration per step. The steps first build the worksheet column by column (the seed row, then each iteration, new rows in bold, laid out as the README lays them out), then play the finished column on three drawn pegs one move at a time. Its inline script is an ES module importing worksheet and play from ../src/hanoi.js; the pegs drawn after move k are play(moves.slice(0, k), discs, from).pegs, and the page adds no Hanoi logic of its own. No author's existing page was supplied, so it is written fresh. Then README section 4 (Play it) links to the page's GitHub Pages address and section 5 (Run it) says how to open it locally over a static server, since browsers refuse module imports over file://.

### Session 10 — Recursion on the worksheet (only if the author asks)

**Releasable: no.**

Add Animation 2, recursion on the worksheet, to page/index.html in Sol's form, as the author chose, and make it a view the reader can switch on and off at any step, not a one-time animation. A 'Show recursion' checkbox beside the disc and goal settings adds an overlay. Once the last column is on screen, nested brackets beside that column outline each recursive call of two or more discs: smaller tower, largest disc, smaller tower. Each bracket is labelled with its disc count and goal. While the moves play, the brackets that contain the current move are highlighted, and a small stack strip lists those calls from the outermost in, each with the part it is in (first smaller tower, largest disc, second smaller tower). Sol's sentence for the page appears as the overlay's caption. Turning the checkbox off removes the overlay and leaves Animation 1 as it was. The overlay is built from recursive (its move list, which equals the last column) and play (which disc each row moves). A call's rows are 2^m - 1 consecutive rows, and its goal is its middle row, so the page uses only row arithmetic and adds no Hanoi logic.

### Session 11 — How it was found, tightened

**Releasable: no.**

Replace the body of section 8 of README.md, "How it was found", with the six paragraphs of text the author approved in a consult on 2026-12-09, word for word and wrapped at the README's line width. The heading stays and nothing outside the section changes; any wording doubt is reported in the step's notes rather than fixed.

### Session 12 — The page at its own address

**Releasable: no.**

Publish the interactive page at the root of https://towerofhanoi.darndestdabbler.org/ by a GitHub Actions deployment instead of GitHub Pages serving the default branch. Add src/site.js, a Node-only assembler whose one export assemble(outDir) writes exactly <outDir>/index.html (page/index.html with its one module specifier "../src/hanoi.js" changed to "./src/hanoi.js", throwing unless that specifier occurs exactly once) and <outDir>/src/hanoi.js (a byte-for-byte copy), runnable as `node src/site.js <outDir>`, with src/site.test.js proving the folder holds those two files only, every relative import in the assembled page resolves inside it, hanoi.js is unchanged and the page differs only in that specifier. Add .github/workflows/pages.yml, modelled on the configurator's, which on workflow_dispatch or a pushed release tag matching "[0-9]+.[0-9]+.[0-9]+" checks out, configures Pages, runs `node src/site.js _site`, uploads _site and deploys, runs no tests and writes no CNAME. Change the interactive page's link in README section 4 to https://towerofhanoi.darndestdabbler.org/ and nothing else. page/index.html does not change.

### Session 13 — The move table, built the way the author built it

**Releasable: no.**

Make the interactive page's main animation the building of the author's move table, drawn as a generic spreadsheet after the Patterns sheet of his workbook: the six games side by side in the workbook's order of goals (1,0 1,2 0,2 0,1 2,1 2,0), a goals block, then one block each for one to four discs, each game made from the one before it one copied value at a time, with Row IDs (A; B A C; D B E A F C G; H D I B J E K A L F M C N G O), reference/retired statuses and the workbook's colours (row A red and bold; reference rows and the cells copied from them light blue; the filled third-peg cells yellow; retired rows grey). Add src/steps.js, importing only worksheet from ./hanoi.js, exporting goals (which src/tables.js then imports instead of its own copy), script() (the ordered steps with narration and cell changes, a copy naming its source cell) and sheetAt(k) (the sheet after the first k steps), with src/steps.test.js proving the final sheet against src/workbook.fixture.json and the stated IDs, statuses and colours, the step order, that each copy equals its source at that moment, that no written peg changes, that every step has narration and that the module imports only ./hanoi.js. Rewrite page/index.html around that script (spreadsheet with column letters, row numbers, gridlines and a moving selection box; Play, Back, Next, Reset, step counter, narration; changes animated within a step and Back/Next/Reset landing on sheetAt), keeping below it a closed-by-default "Play a game on the pegs" section with goal, one to six discs, pegs from play, the move list with the current move marked, its own controls and the Show recursion overlay as session 10 built it. Make src/site.js assemble the page with both specifiers rewritten plus byte-for-byte copies of src/hanoi.js and src/steps.js, updating src/site.test.js, and replace README section 4's "To watch it happen" paragraph to describe the new page, keeping its link and the generated tables.

### Session 14 — The author's C# implementation

**Releasable: no.**

Bring the author's C# implementation of the rule into the repository: copy the PatternDriven project and its tests from D:\Projects\DarndestDabbler.TowerOfHanoi into dotnet/ (not RecursiveDelegation, not bin, obj or .vs), with UnitTest1.cs renamed TowerOfHanoiTests.cs and both projects retargeted from net9.0 to net10.0, a root DarndestDabbler.TowerOfHanoi.sln listing just those two projects, bin/ obj/ .vs/ in .gitignore and a dotnet test suite in dabbler.yaml. Fix the reset bug in TowerOfHanoi.cs (Solve with fewer discs than the last call resets from the first move rather than the goal) by keeping the start and end pegs, and test it, together with a test that Solve matches src/workbook.fixture.json for all six goals and one to four discs, the fixture linked into the test project rather than copied. Write dotnet/README.md explaining how the linked list and its doubling Number are the worksheet, the A, B, C to 0, 1, 2 peg mapping, and how to build, run and test it, and add a paragraph to README section 5, Run it, pointing to dotnet/.

### Session 15 — The move table, condensed to fit a phone

**Releasable: no.**

Redraw the move table on the interactive page so it fits a phone's width, changing only page/index.html. The sheet becomes one <table> with table-layout: fixed and a <colgroup> whose widths are all in the sheet's own em, with no column letters, row numbers, gridlines or scroll box, an empty gutter cell after each game's To column (six in all, not cells of the script), unpadded centred cells in the monospace stack with tabular figures, and rows the finished sheet leaves empty 0.55em high; below 760px the font size is clamp(10px, calc((100vw - 32px) / 27.1), 13px) with the narrow widths, and at 760px and up 14px with the wide ones, from one markup and a min-width: 760px media query. The script's headings and statuses are shown through a map held in the page with a long and a short form each (Start/S, End/E, From/F, To/T, Move #/#, Row ID/ID, reference/ref, retired/nothing), in the body font at 0.8em and muted, typed a character at a time; below 760px a one-line key sits above the sheet. Retired rows are italic and grey-texted as well as grey-filled, row A staying red and bold. Dark mode gets bright fills with dark text (#8cc4f4, #ffe066, #c2c2c9; #101114, #b3201a, #4a4a52) and a white selection box and travelling value ringed in #101114; light mode is unchanged. The narration, Play, Back, Next, Reset and the step counter move into a footer directly after the sheet with position: sticky; bottom: 0, full width with the narration above the controls and room for four lines below 760px, one row with room for three lines at 760px and up. The page scrolls rather than a box: each step brings its block's heading into view (a copy step, the smaller block's) and each selected cell by the smallest scroll, clear of the footer through a bottom scroll margin equal to the footer's measured height; loading scrolls nothing; the overlays are placed inside the sheet's own wrapper; Back, Next and Reset still land on sheetAt exactly. src/steps.js, the other sources, their tests, README.md and "Play a game on the pegs" are untouched.

### Session 16 — The README says what the animation does

**Releasable: no.**

Make the README say what the interactive page's animation does. In README.md section 4, "Play it", the paragraph that begins "To watch the move table being built" is replaced by a short lead-in keeping the link to https://towerofhanoi.darndestdabbler.org/, then one list of what the animation does in the order src/steps.js scripts it: the six goals heading the sheet in the workbook's order; the one-disc game, row A in red and bold; and each of the two-, three- and four-disc games made from the one above it (lay out the moves, copy the smaller game's rows to the even moves keeping their Row IDs, retire moves 4, 8 and 12 from three discs on, mark the reference rows, copy each reference row's From up and To down in light blue, fill the third peg in yellow and letter the new rows). Then a sentence on watching it (Play and Pause, Back, Next, Reset, the step counter and the narration in a footer at the bottom of the screen; short headings and a key on a phone), and, as now, the game on the pegs below it. No other section of the README, no page or source file and no test changes; the generated table regions stay as they are.
