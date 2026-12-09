namespace DarndestDabbler.TowerOfHanoi;

/// <summary>
/// Represents a node in the custom <see cref="LinkedList{T}"/>.
/// </summary>
/// <typeparam name="T">The type of value stored in the node.</typeparam>
public class LinkedListNode<T>
{
    /// <summary>
    /// Gets or sets the value contained in the node.
    /// </summary>
    public T Value { get; set; }

    /// <summary>
    /// Gets or sets the next node in the linked list.
    /// </summary>
    public LinkedListNode<T> Next { get; set; }

    /// <summary>
    /// Inserts a new value logically before the current node.
    /// </summary>
    /// <remarks>
    /// This implementation swaps the current node's value with the new value
    /// and inserts the old value into a new "Next" node. This preserves the
    /// current node reference as the "first" item in the sequence.
    /// </remarks>
    /// <param name="value">The value to insert.</param>
    /// <returns>The node containing the value that was originally in this node (now moved forward).</returns>
    public LinkedListNode<T> InsertBefore(T value)
    {
        var currNode = new LinkedListNode<T>
        {
            Value = this.Value,
            Next = this.Next
        };

        Value = value;
        Next = currNode;

        return currNode;
    }

    /// <summary>
    /// Inserts a new value directly after the current node.
    /// </summary>
    /// <param name="value">The value to insert.</param>
    /// <returns>The newly created node.</returns>
    public LinkedListNode<T> InsertAfter(T value)
    {
        var nextNode = new LinkedListNode<T>
        {
            Next = this.Next,
            Value = value
        };

        Next = nextNode;

        return nextNode;
    }

}
