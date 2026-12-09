# The worksheet rule in C#

This is the rule from the [main README](../README.md), written in C# as
its author first coded it. It does not solve the puzzle the usual way, by
recursion. It grows the move list one disc at a time, as the worksheet
does, and the list it ends with is the same move list.

The solution file is `DarndestDabbler.TowerOfHanoi.sln` at the
repository root, and it holds two projects:

- `DarndestDabbler.TowerOfHanoi.PatternDriven`: the rule, and a small
  console program that prints the solutions for two, three and four
  discs from peg A to peg C.
- `DarndestDabbler.TowerOfHanoi.PatternDriven.Tests`: its tests.

## How it is the worksheet

`TowerOfHanoi` keeps the move list as a linked list of `Move`s. Each
move has a `From` peg, a `To` peg and a `Number`.

1. **The seed.** The list starts as one move, the goal itself, with
   `Number` 1. That is the one-disc solution, and the worksheet's first
   reference row.
2. **One level per disc.** `Solve(n)` walks the list once for each disc
   after the first. At each move it doubles `Number`. An even number
   doubled is still even, and an odd number doubled becomes even, so
   doubling is what retires a row.
3. **The odd moves grow.** A move whose `Number` was odd before it was
   doubled is a reference row. It gains a new move before it, from its
   `From` to the spare peg, numbered one less, and a new move after it,
   from the spare peg to its `To`, numbered one more. The spare peg is
   the one that is neither its `From` nor its `To`. That is the
   worksheet's step: push FROM up, push TO down, and fill the gaps with
   the third peg.

The new moves have odd numbers, so they are the next level's reference
rows. Every row keeps its place, and the numbers stay in order, so
`Number` is always the move's place in the list: its move number. As in
the worksheet, the odd-numbered rows are the reference rows, the ones
just written, and the even-numbered ones are retired.

`Solve` keeps the list between calls. Asked for more discs, it carries
on from where it is. Asked for fewer, it starts again from the goal.

## Pegs

The pegs are `Peg.A`, `Peg.B` and `Peg.C`, which are this repository's
pegs 0, 1 and 2. The goal `1, 0` in the main README is
`new TowerOfHanoi(Peg.B, Peg.A)` here.

## Its tests

The tests check the solutions from A to C for two, three and four discs,
and that asking for fewer discs after more still solves the goal. They
also check every goal and one to four discs against
`src/workbook.fixture.json`, the author's workbook, which is the same
file `src/hanoi.test.js` checks the JavaScript against. The test project
links that file rather than keeping a copy of it.

## Run it

It needs the .NET 10 SDK. From the repository root, run the tests:

```
dotnet test
```

and print the solutions:

```
dotnet run --project dotnet/DarndestDabbler.TowerOfHanoi.PatternDriven
```

Each move is printed as JSON, with its `Number`, `From` and `To`.
