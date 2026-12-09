namespace DarndestDabbler.TowerOfHanoi
{

    /// <summary>
    /// Implements an incremental, non-recursive algorithm for solving the Tower of Hanoi puzzle.
    /// The solution is built bottom-up by expanding the sequence of moves from N disks to N+1 disks.
    /// </summary>
    public class TowerOfHanoi
    {
        private LinkedList<Move> moves;

        // The goal, kept so that Solve can start over from it.
        private readonly Peg start;
        private readonly Peg end;

        /// <summary>
        /// Gets the current number of disks for which the solution is generated.
        /// </summary>
        public int DiskCount { get; private set; }

        /// <summary>
        /// Initializes a new instance of the <see cref="TowerOfHanoi"/> class with a specified start and end peg.
        /// </summary>
        /// <param name="start">The peg where the disks are initially stacked.</param>
        /// <param name="end">The target peg where the disks must end up.</param>
        public TowerOfHanoi(Peg start, Peg end)
        {
            this.start = start;
            this.end = end;
            Initialize(start, end);
        }

        /// <summary>
        /// Generates the sequence of moves required to solve the puzzle for the specified number of disks.
        /// If the current solution is for fewer disks, it incrementally expands the solution to reach the target.
        /// </summary>
        /// <param name="diskCount">The total number of disks to solve for.</param>
        /// <returns>A <see cref="LinkedList{Move}"/> containing the ordered sequence of moves.</returns>
        public LinkedList<Move> Solve(int diskCount)
        {
            // If the user asks for FEWER disks than we currently have, 
            // we must reset to the base case (1 disk) and start over,
            // from the goal: the first move only goes to the goal for an
            // odd number of disks.
            if (diskCount < DiskCount)
                Initialize(start, end);

            // Iteratively expand the solution one level at a time 
            // until we reach the desired disk count.
            for (int i = DiskCount; i < diskCount; i++)
            {
                SolveNextLevel();
                DiskCount++;
            }
            return moves;
        }

        /// <summary>
        /// Resets the solver to the base case (1 disk).
        /// </summary>
        /// <param name="start">The source peg.</param>
        /// <param name="end">The destination peg.</param>
        private void Initialize(Peg start, Peg end)
        {
            DiskCount = 1;
            // The seed of the algorithm: A single move for a single disk.
            moves = new LinkedList<Move>(new Move { From = start, To = end, Number = 1 });
        }

        /// <summary>
        /// The Core Algorithm ("Meiosis").
        /// Walks the list and splits "Active" (Odd numbered) moves into three parts:
        /// 1. A move to the Spare peg (New Active).
        /// 2. The original move (Now Retired/Even).
        /// 3. A move from the Spare peg to the Target (New Active).
        /// </summary>
        private void SolveNextLevel()
        {
            var currNode = moves.Head;
            do
            {
                // CHECK STATE:
                // Odd Numbers = "Active" moves (representing a stack that needs to be moved).
                // Even Numbers = "Retired" moves (representing a single physical disk move).
                var isOdd = currNode.Value.Number % 2 == 1;

                // EVOLUTION:
                // Shift the number space to the next level.
                // Multiplying by 2 is equivalent to a Bitwise Left Shift (<< 1).
                // This turns every Odd number into an Even number (retiring it).
                currNode.Value.Number *= 2;

                // SPLIT LOGIC:
                // If the move was Active (Odd), it spawns two children around itself.
                if (isOdd)
                {
                    // 1. CREATE "BEFORE" MOVE (The Move to the Spare Peg)
                    // The new number is (2N - 1), which is Odd (Active).
                    var prevMove = new Move
                    {
                        From = currNode.Value.From,
                        To = GetSparePin(currNode.Value),
                        Number = currNode.Value.Number - 1,
                    };

                    // Note: InsertBefore here actually swaps values to maintain 
                    // the current node pointer's validity.
                    currNode = currNode.InsertBefore(prevMove);

                    // 2. CREATE "AFTER" MOVE (The Move from Spare to Target)
                    // The new number is (2N + 1), which is Odd (Active).
                    var nextMove = new Move
                    {
                        From = GetSparePin(currNode.Value),
                        To = currNode.Value.To,
                        Number = currNode.Value.Number + 1,
                    };

                    // InsertAfter adds the new node following the current one.
                    currNode = currNode.InsertAfter(nextMove);
                }

                // Advance to the next node in the list
                currNode = currNode.Next;

            } while (currNode != null);
        }

        /// <summary>
        /// Calculates the peg that is neither the Source nor the Destination of the current move.
        /// Assumes Pegs are 0, 1, 2 (Sum = 3).
        /// </summary>
        /// <param name="currMove">The current move containing From and To pegs.</param>
        /// <returns>The calculated Spare peg.</returns>
        private static Peg GetSparePin(Move currMove)
        {
            return (Peg)(3 - (int)currMove.From - (int)currMove.To);
        }
    }
}
