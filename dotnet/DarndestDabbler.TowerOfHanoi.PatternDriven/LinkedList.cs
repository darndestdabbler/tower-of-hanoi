using System.Text.Json;
using System.Text.Json.Nodes;
using System.Text.Json.Serialization;

namespace DarndestDabbler.TowerOfHanoi;

/// <summary>
/// A custom singly linked list implementation tailored for the insertion logic
/// required by the incremental Hanoi algorithm.
/// </summary>
/// <typeparam name="T">The type of elements in the list.</typeparam>
public class LinkedList<T>
{
    private static readonly JsonSerializerOptions jsonOptions = new()
    {
        WriteIndented = true
    };
    static LinkedList()
    {
        jsonOptions.Converters.Add(new JsonStringEnumConverter());
    }

    /// <summary>
    /// Gets or sets the head node of the linked list.
    /// </summary>
    public LinkedListNode<T> Head { get; set; }

    /// <summary>
    /// Initializes a new instance of the <see cref="LinkedList{T}"/> class with a single initial value.
    /// </summary>
    /// <param name="head">The value for the head node.</param>
    public LinkedList(T head)
    {
        Head = new LinkedListNode<T> { Value = head, Next = null! };
    }

    /// <summary>
    /// Serializes the entire list to a JSON string.
    /// </summary>
    /// <returns>A formatted JSON string representing the list of moves.</returns>
    public override string ToString()
    {
        var jsonArray = new JsonArray();
        var node = Head;
        do
        {
            jsonArray.Add(JsonSerializer.SerializeToNode(node.Value, jsonOptions)!);
            node = node.Next;
        } while (node != null);

        return JsonSerializer.Serialize(jsonArray, jsonOptions);
    }
}
