namespace DarndestDabbler.TowerOfHanoi;

/// <summary>
/// Represents a single step in the Tower of Hanoi solution.
/// </summary>
public class Move
{
    /// <summary>
    /// Gets or sets the tracking number for the move.
    /// Odd numbers indicate an "Active" move (a recursive stack).
    /// Even numbers indicate a "Retired" move (a physical disk placement).
    /// </summary>
    public int Number { get; set; }

    /// <summary>
    /// Gets or sets the source peg.
    /// </summary>
    public Peg From { get; set; }

    /// <summary>
    /// Gets or sets the destination peg.
    /// </summary>
    public Peg To { get; set; }
}


