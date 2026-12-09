# Brief: the Tower of Hanoi worksheet

> Written on 2026-12-08 in a consult of the `darndestdabbler-blog`
> repository, at the author's request, from that repository's records.
> Session 1 put it to the author on 2026-12-08, and his answers are
> recorded in *Answers from the author*, at the end; where they differ
> from anything above them, the answers hold. Where the brief quotes or
> closely paraphrases him it says so.

## What this is

A small public repository that presents one way of solving the three-peg
Tower of Hanoi: a worksheet rule the author found by laying the solutions
out in a spreadsheet. The README is the product. It shows the rule, works
it through, gives code that carries it out and checks it, and says, in
plain words and no more strongly than is true, what the rule turns out to
be.

For now the repository stands on its own. Later the author may write a
short post on darndestdabbler.org built around it, or reference it from
another post. The blog's project card links to this repository once the
README is finished.

## Where it came from

The author laid out the move lists for every start and end peg side by
side, for small numbers of discs, and saw a pattern in them. He modelled
the pattern as an algorithm and checked it against three, four and five
discs. His framing, recorded in the blog's session plan: the value is in
the observation and the modelling more than in the mathematics. Seeing a
pattern in small cases does not always work, and here it did. The arc is
observe, model, check, then find out why it works.

## The rule

Pegs are numbered 0, 1 and 2. A row is one move, written `from, to`.

1. Start with one row: the goal, for example `1, 0`, "get the tower from
   peg 1 to peg 0". It is the reference row.
2. Around every reference row, open a blank row above and one below. Push
   the row's FROM up into the row above and its TO down into the row
   below. Fill the two empty cells with the third peg.
   So `1, 0` becomes three rows: `1, 2`, then `1, 0`, then `2, 0`.
3. Retire the reference rows. The new rows become the reference rows.
4. Repeat once for each disc after the first.

Read top to bottom, the finished column is the complete, legal move list.
Rows written in the first pass move the largest disc; rows written in the
last pass move the smallest.

The author calls one pass an **iteration**, and privately nicknamed the
method "meiosis", because rows divide.

## Who reads it

- A curious non-specialist who knows the puzzle and wants a way into it
  that does not start from recursion.
- Someone who struggles with recursion. The advisors' first consult was
  written for this reader: "If they have to work to see the parallel, the
  page has failed."
- A programmer who wants the rule as code, and to see it checked.

## What it must do

- State the rule in the author's wording, and work it through for one,
  two and three discs so a reader can follow it with a pencil.
- Show the six goals side by side, as the author's workbook does.
- Give code that carries the rule out for any number of discs and any
  goal, and tests that prove each move list is legal, ends with the tower
  on the goal peg and has `2^n - 1` moves.
- Say what the rule turned out to be: the recursive definition read as a
  rewriting rule, expanded a level at a time.
- Make only claims that have been checked (see *Claims*, below).

## Out of scope

- The blog post. It is written in the blog's own content sessions, in the
  author's voice, and the story of the discovery is told there. The
  README says how the rule was found in a paragraph, not more.
- Four or more pegs, and any claim about them.
- A proof of minimality beyond the standard short argument, cited or
  stated as such.
- Any claim that the method is new, or that it is a general way to turn
  recursion into iteration.

## What success looks like

- A reader can produce the three-disc solution by hand from the README
  alone.
- The tests pass for one to at least ten discs and all six goals.
- Every claim in the README is on the checked list or is not there.
- The repository is public with the README as its front page, so the
  blog's card can link to it.

## What already exists

- **The author's workbook** of laid-out solutions, `D:\TowerOfHanoi.xlsx`.
  Its *Patterns* sheet holds the six goals as tables of `from, to` moves
  for one to four discs, with the rule written out beside them. It is the
  primary source. Its tables are transcribed into a test fixture; the
  spreadsheet itself is not published. In session 1 its tables matched the
  recursive solution for all six goals and one to four discs.
- **The author's C# solution**, `D:\Projects\DarndestDabbler.TowerOfHanoi`:
  the worksheet rule as a linked list that splits odd-numbered ("active")
  rows and retires them as even ones, plus a plain recursive solver. It is
  a reference for the JavaScript and is not copied here.
- **The author's tutoring transcript** on the puzzle, also his to supply.
  It raises the objection the worksheet answers: the recursive solution
  seems to break the one-disc rule until it reaches a single disc.
- **An interactive page**, at least in part. The first consult describes
  a single HTML and JavaScript page with step-by-step animation,
  narration and play, back, next and reset controls. Animation 1, the
  worksheet, the author was happy with. Animation 2, recursion, he found
  unintuitive. The page belongs in this repository, in a later phase (see
  *Answers from the author*).
- **Two advisors' consults**, summarised in `preliminary-plan.md`. Their
  records are kept in the blog's private repository, under
  `docs/planning/consults/`, in the files whose names begin `hanoi`, and
  are not published here.

## Claims

Safe, as checked by the second consult (Astra), and here by generating
and playing the moves for one to five discs and all six goals:

- The rule produces a legal solution of `2^n - 1` moves.
- It is the recursive definition `solve(n, a, b) = solve(n-1, a, c);
  move(a, b); solve(n-1, c, b)` read as a rewriting rule and applied to
  every reference row at once.
- The solution for `n + 1` discs is the solution for `n` discs and the
  same goal, kept in place as the even rows, with the moves of a new
  smallest disc in the odd rows.
- Astra's "strongest safe claim": "The worksheet shows how an
  independently branching recursive specification can be expanded
  iteratively, one layer at a time. Hanoi is especially neat because the
  expanded structure, read in order, already is the move list."

To verify or drop before anything is published:

- The "NP-hard" remark in the tutoring transcript. The three-peg puzzle
  is solved by a simple rule; its move list is exponentially long, which
  is a different thing.
- The cost of moving a stack as one unit, from the same transcript.
- The Gray-code link: Astra says the binary reflected Gray code has the
  same disc schedule. One source to cite, or it goes.
- That the worksheet "proves" the solution is shortest. It does not: it
  gives an upper bound, and minimality needs the separate argument that
  the largest disc must move and the smaller ones must be off it first.
- Any example of a small-case pattern that later fails, if the README
  uses one (the circle cut into 1, 2, 4, 8, 16 and then 31 regions).
- Names for the construction (L-system, D0L system, morphism). Astra
  knows no standard name for this insertion procedure and does not claim
  it is new. The README says the same or says nothing.

Not to be said, in Astra's words: "This is a universal efficient
replacement for recursion, or a principle peculiar to two recursive
calls."

## Answers from the author

Given in session 1, on 2026-12-08, to the questions at the end of
`preliminary-plan.md` and the session's question about production.

- **Production split.** Static files only, and no database. GitHub
  renders the README; the interactive page, when it comes, is one static
  page served by GitHub Pages. Nothing runs on a server.
- **The interactive page.** In this repository, in a later phase, after
  the rule and the README. It starts from Animation 1, the worksheet.
- **Language.** JavaScript for the rule, the referee and the recursive
  comparison, tested with Node's own runner (`node:test`) and no
  dependencies, so the page and the tests share one function.
- **The workbook.** Supplied as `D:\TowerOfHanoi.xlsx`. Its *Patterns*
  sheet is transcribed into a test fixture the code must match, for one
  to four discs and all six goals. The spreadsheet is not published.
- **The C# solution.** `D:\Projects\DarndestDabbler.TowerOfHanoi` is a
  reference only, read when the JavaScript is written, and not copied
  into this repository.
- **Notation.** Pegs 0, 1 and 2, and moves written `1, 0`, as in the
  workbook. A pass is an **iteration**. "Meiosis" appears once, as an
  aside naming the author's private nickname.
- **Mathematics.** README section 7 only. No separate page under `docs/`.
- **Licence.** MIT, for the code and the text.
