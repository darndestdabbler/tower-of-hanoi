using System.Text.Json.Nodes;

namespace DarndestDabbler.TowerOfHanoi.Tests;

public class TowerOfHanoiTests
{
    [Theory]
    [MemberData(nameof(GetHanoiTestCases))]
    public void Solve_ReturnsCorrectJsonOutput(int disks, string expectedJson)
    {
        // Arrange
        // Initialize with Start Peg A and End Peg C to match your expected output
        var tower = new TowerOfHanoi(Peg.A, Peg.C);

        // Act
        var solutionList = tower.Solve(disks);
        string actualJson = solutionList.ToString();

        // Assert
        // We parse both strings into JsonNodes to compare them structurally.
        // This ignores differences in whitespace/formatting.
        var expectedNode = JsonNode.Parse(expectedJson);
        var actualNode = JsonNode.Parse(actualJson);

        // JsonNode.DeepEquals checks if the two JSON trees are identical in value
        bool areEqual = JsonNode.DeepEquals(expectedNode, actualNode);

        Assert.True(areEqual, $"The generated JSON for {disks} disks did not match the expected output.\nExpected: {expectedJson}\nActual: {actualJson}");
    }

    [Fact]
    public void Solve_FewerDisksThanBefore_StartsOverFromTheGoal()
    {
        var tower = new TowerOfHanoi(Peg.A, Peg.C);
        tower.Solve(4);

        var moves = Pairs(tower.Solve(2));

        Assert.Equal(new[] { (Peg.A, Peg.B), (Peg.A, Peg.C), (Peg.B, Peg.C) }, moves);
    }

    [Fact]
    public void Solve_MatchesTheWorkbook()
    {
        // src/workbook.fixture.json, linked into this project: for each goal
        // "from->to" and each disk count from 1 to 4, the moves as pairs of
        // pegs 0, 1 and 2, which are A, B and C here.
        var path = Path.Combine(AppContext.BaseDirectory, "workbook.fixture.json");
        var fixture = JsonNode.Parse(File.ReadAllText(path))!.AsObject();
        Assert.Equal(6, fixture.Count);
        foreach (var (goal, byDisks) in fixture)
        {
            var pegs = goal.Split("->").Select(p => (Peg)int.Parse(p)).ToArray();
            foreach (var (disks, expected) in byDisks!.AsObject())
            {
                var want = expected!.AsArray()
                    .Select(m => ((Peg)(int)m![0]!, (Peg)(int)m[1]!))
                    .ToArray();
                var tower = new TowerOfHanoi(pegs[0], pegs[1]);
                Assert.Equal(want, Pairs(tower.Solve(int.Parse(disks))));
            }
        }
    }

    private static (Peg From, Peg To)[] Pairs(LinkedList<Move> list)
    {
        var pairs = new List<(Peg, Peg)>();
        for (var node = list.Head; node != null; node = node.Next)
            pairs.Add((node.Value.From, node.Value.To));
        return pairs.ToArray();
    }

    // Data Source for the Theory
    public static IEnumerable<object[]> GetHanoiTestCases()
    {
        yield return new object[] { 2, ExpectedJson2Disks };
        yield return new object[] { 3, ExpectedJson3Disks };
        yield return new object[] { 4, ExpectedJson4Disks };
    }

    // --- EXPECTED DATA CONSTANTS ---

    private const string ExpectedJson2Disks = @"
        [
          { ""Number"": 1, ""From"": ""A"", ""To"": ""B"" },
          { ""Number"": 2, ""From"": ""A"", ""To"": ""C"" },
          { ""Number"": 3, ""From"": ""B"", ""To"": ""C"" }
        ]";

    private const string ExpectedJson3Disks = @"
        [
          { ""Number"": 1, ""From"": ""A"", ""To"": ""C"" },
          { ""Number"": 2, ""From"": ""A"", ""To"": ""B"" },
          { ""Number"": 3, ""From"": ""C"", ""To"": ""B"" },
          { ""Number"": 4, ""From"": ""A"", ""To"": ""C"" },
          { ""Number"": 5, ""From"": ""B"", ""To"": ""A"" },
          { ""Number"": 6, ""From"": ""B"", ""To"": ""C"" },
          { ""Number"": 7, ""From"": ""A"", ""To"": ""C"" }
        ]";

    private const string ExpectedJson4Disks = @"
        [
          { ""Number"": 1, ""From"": ""A"", ""To"": ""B"" },
          { ""Number"": 2, ""From"": ""A"", ""To"": ""C"" },
          { ""Number"": 3, ""From"": ""B"", ""To"": ""C"" },
          { ""Number"": 4, ""From"": ""A"", ""To"": ""B"" },
          { ""Number"": 5, ""From"": ""C"", ""To"": ""A"" },
          { ""Number"": 6, ""From"": ""C"", ""To"": ""B"" },
          { ""Number"": 7, ""From"": ""A"", ""To"": ""B"" },
          { ""Number"": 8, ""From"": ""A"", ""To"": ""C"" },
          { ""Number"": 9, ""From"": ""B"", ""To"": ""C"" },
          { ""Number"": 10, ""From"": ""B"", ""To"": ""A"" },
          { ""Number"": 11, ""From"": ""C"", ""To"": ""A"" },
          { ""Number"": 12, ""From"": ""B"", ""To"": ""C"" },
          { ""Number"": 13, ""From"": ""A"", ""To"": ""B"" },
          { ""Number"": 14, ""From"": ""A"", ""To"": ""C"" },
          { ""Number"": 15, ""From"": ""B"", ""To"": ""C"" }
        ]";
}
