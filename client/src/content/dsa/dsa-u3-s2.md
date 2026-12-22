### 1. Dynamic Linked Allocation vs Sequential Arrays
- **Sequential Array:** Fixed contiguous memory, O(1) random access by index, costly O(n) element shifts during insertions/deletions.
- **Linked List:** Non-contiguous dynamic nodes connected via pointers. Dynamic resizing, O(1) insertion/deletion given pointer reference, O(n) sequential access, additional memory overhead for storing pointer addresses.

### 2. Structural Comparison of Linked List Topologies
Notation: `ptr` = pointer to a node, `*` = pointer field, `->` = pointer member access, `NULL` = empty/null pointer, `head` = pointer to first node, and `tail` = pointer to last node.

| List Type | Node Structure | Traversal Direction | End Condition | Header Overhead |
| :--- | :--- | :--- | :--- | :--- |
| **Singly (SLL)** | `[Data &#124; Next*]` | Unidirectional (Forward) | `ptr->next == NULL` | Single pointer (`head`) |
| **Doubly (DLL)** | `[*Prev &#124; Data &#124; *Next]` | Bidirectional (Forward/Backward) | `next == NULL, prev == NULL` | Two pointers per node |
| **Circular SLL** | `[Data &#124; Next*]` | Circular Unidirectional | `ptr->next == head` | No `NULL` pointers |
| **Circular DLL** | `[*Prev &#124; Data &#124; *Next]` | Circular Bidirectional | `head->prev == last, last->next == head` | Fast access to `head` & `tail` |
| **Header List** | `[Dummy Header] -> [Nodes]` | As per underlying list | `ptr->next == NULL` | Dummy node storing list size/metadata |

---

<example level="easy" title="Easy: Comparing Linked List End Conditions">
**Question:**
State the exact termination (end) condition and number of pointer fields per node for:
(a) Singly Linked List (SLL),
(b) Doubly Linked List (DLL), and
(c) Circular Singly Linked List (CSLL).

**Step-by-Step Solution:**
1. **(a) SLL:** 1 pointer (`next`) per node; terminates when `ptr->next == NULL`.
2. **(b) DLL:** 2 pointers (`prev`, `next`) per node; terminates at `tail->next == NULL` (forward) and `head->prev == NULL` (backward).
3. **(c) CSLL:** 1 pointer (`next`) per node; no `NULL` pointers — loop completes when `ptr->next == head`.

<div class="example-answer-box">
🎯 **Verified Result:** SLL: 1 ptr, `next == NULL`; DLL: 2 ptrs, `next == NULL / prev == NULL`; CSLL: 1 ptr, `next == head`.
</div>
</example>

<example level="medium" title="Medium: O(1) Middle-Node Deletion in a Doubly Linked List">
**Question:**
Given a pointer `p` to an interior node (neither `head` nor `tail`) in a Doubly Linked List, write the exact $O(1)$ C statements to unlink and free `p` without traversing from `head`.

**Step-by-Step Solution:**
1. Link `p`'s predecessor directly to `p`'s successor:
   ```c
   p->prev->next = p->next;
   ```
2. Link `p`'s successor's `prev` pointer back to `p`'s predecessor:
   ```c
   p->next->prev = p->prev;
   ```
3. Release node memory:
   ```c
   free(p);
   ```

<div class="example-answer-box">
🎯 **Verified Result:** `p->prev->next = p->next; p->next->prev = p->prev; free(p);` ($O(1)$ time).
</div>
</example>

<example level="hard" title="Hard: O(1) Front and End Insertion Using a Tail Pointer in CSLL">
**Question:**
In a Circular Singly Linked List (CSLL) with $n$ nodes, explain why maintaining a `tail` pointer (where `tail->next == head`) is strictly superior to maintaining only `head`, and write the $O(1)$ pointer updates for both `insertAtFront(newNode)` and `insertAtEnd(newNode)`.

**Step-by-Step Solution:**
1. **Why `tail` is superior:** With only `head`, inserting at the end requires $O(n)$ traversal to find the last node. With `tail`, both `tail` and `head` (`tail->next`) are accessible in $O(1)$ time.
2. **`insertAtFront(newNode)` ($O(1)$):**
   ```c
   newNode->next = tail->next; // Point to current head
   tail->next = newNode;       // Update head via tail->next
   ```
3. **`insertAtEnd(newNode)` ($O(1)$):**
   ```c
   newNode->next = tail->next; // Point to current head
   tail->next = newNode;       // Link old tail to newNode
   tail = newNode;             // Advance tail to newNode
   ```

<div class="example-answer-box">
🎯 **Verified Result:** Maintaining `tail` enables both `insertAtFront` and `insertAtEnd` in $O(1)$ time instead of $O(n)$.
</div>
</example>