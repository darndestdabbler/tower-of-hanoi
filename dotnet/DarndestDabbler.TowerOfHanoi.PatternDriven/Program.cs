// Initialize the game with Start Peg A and End Peg C
using DarndestDabbler.TowerOfHanoi;

var tower = new TowerOfHanoi(Peg.A, Peg.C);

Console.WriteLine("2 Disks Solution:");
// Solve() expands the current state to the target disk count
var solution = tower.Solve(2);
Console.WriteLine(solution.ToString());
Console.WriteLine("\n\n");

Console.WriteLine("3 Disks Solution:");
solution = tower.Solve(3);
Console.WriteLine(solution.ToString());
Console.WriteLine("\n\n");

Console.WriteLine("4 Disks Solution:");
solution = tower.Solve(4);
Console.WriteLine(solution.ToString());
Console.WriteLine("\n\n");
