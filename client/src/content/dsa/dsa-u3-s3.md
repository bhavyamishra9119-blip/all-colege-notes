### 1. Singly Linked List: Insertion at Beginning
```c
struct Node {
    int data;
    struct Node* next;
};

void insertAtBeginning(struct Node** head, int val) { // head: pointer to caller's head pointer; val: value to insert
    struct Node* newNode = (struct Node*)malloc(sizeof(struct Node));
    newNode->data = val;
    newNode->next = *head; // Point new node to current head
    *head = newNode;       // Update head to new node
}
```

### 2. Singly Linked List: Deleting a Node by Value
```c
void deleteNode(struct Node** head, int key) { // key: target data value to delete
    struct Node *temp = *head, *prev = NULL;
    if (temp != NULL && temp->data == key) {
        *head = temp->next; // Head deleted
        free(temp);
        return;
    }
    while (temp != NULL && temp->data != key) {
        prev = temp;
        temp = temp->next;
    }
    if (temp == NULL) return; // Key not found
    prev->next = temp->next;  // Unlink target node
    free(temp);               // Free heap memory
}
```

### 3. Doubly Linked List: Insertion After Given Node
```c
void insertAfter(struct Node* prevNode, int val) {
    if (prevNode == NULL) return;
    struct Node* newNode = (struct Node*)malloc(sizeof(struct Node));
    newNode->data = val;
    newNode->next = prevNode->next;
    newNode->prev = prevNode;
    if (prevNode->next != NULL) {
        prevNode->next->prev = newNode;
    }
    prevNode->next = newNode;
}
```

---

<example level="easy" title="Easy: Tracing Singly Linked List Front Insertions">
**Question:**
Starting from an empty Singly Linked List (`head = NULL`), trace the resulting list after executing:
`insertAtBeginning(&head, 10);`
`insertAtBeginning(&head, 20);`
`insertAtBeginning(&head, 30);`

**Step-by-Step Solution:**
1. `insertAtBeginning(&head, 10)` $\to$ `10 -> NULL` (`head` points to `10`).
2. `insertAtBeginning(&head, 20)` $\to$ `20 -> 10 -> NULL` (`head` updates to `20`).
3. `insertAtBeginning(&head, 30)` $\to$ `30 -> 20 -> 10 -> NULL` (`head` updates to `30`).

<div class="example-answer-box">
🎯 **Verified Result:** `30 -> 20 -> 10 -> NULL`
</div>
</example>

<example level="medium" title="Medium: Deleting a Node and Why Double Pointers Are Used">
**Question:**
Trace `deleteNode(&head, 20)` on the list `30 -> 20 -> 10 -> NULL`, and explain why `insertAtBeginning` and `deleteNode` take `struct Node** head` instead of `struct Node* head`.

**Step-by-Step Solution:**

<step-diagrams title="Singly Linked List Deletion Dry Run (key = 20)" badge="3 STEPS">
  <step label="1. Start at head" summary="Initialize temp = *head (node 30), prev = NULL. Since 30 != 20, enter traversal loop.">
    <svg viewBox="0 0 580 200" width="100%" xmlns="http://www.w3.org/2000/svg">
      <rect width="580" height="200" rx="10" fill="#f8fafc"/>
      <rect x="16" y="79" width="44" height="26" rx="6" fill="#eff6ff" stroke="#2563eb" stroke-width="1.6"/>
      <text x="38" y="96" text-anchor="middle" font-family="Inter, sans-serif" font-size="10.5" font-weight="800" fill="#1e3a8a">head</text>
      <line x1="60" y1="92" x2="76" y2="92" stroke="#2563eb" stroke-width="2"/>
      <polygon points="80,92 73,88 73,96" fill="#2563eb"/>
      <rect x="82" y="72" width="90" height="40" rx="7" fill="#eff6ff" stroke="#2563eb" stroke-width="2.2"/>
      <line x1="136" y1="72" x2="136" y2="112" stroke="#2563eb" stroke-width="1.4"/>
      <text x="109" y="97" text-anchor="middle" font-family="Inter, sans-serif" font-size="14" font-weight="800" fill="#1e3a8a">30</text>
      <text x="154" y="96" text-anchor="middle" font-family="Inter, sans-serif" font-size="9.5" font-weight="700" fill="#3b82f6">next</text>
      <line x1="172" y1="92" x2="202" y2="92" stroke="#0f172a" stroke-width="2"/>
      <polygon points="206,92 199,88 199,96" fill="#0f172a"/>
      <rect x="208" y="72" width="90" height="40" rx="7" fill="#ffffff" stroke="#64748b" stroke-width="1.8"/>
      <line x1="262" y1="72" x2="262" y2="112" stroke="#94a3b8" stroke-width="1.4"/>
      <text x="235" y="97" text-anchor="middle" font-family="Inter, sans-serif" font-size="14" font-weight="800" fill="#0f172a">20</text>
      <text x="280" y="96" text-anchor="middle" font-family="Inter, sans-serif" font-size="9.5" font-weight="700" fill="#64748b">next</text>
      <line x1="298" y1="92" x2="328" y2="92" stroke="#0f172a" stroke-width="2"/>
      <polygon points="332,92 325,88 325,96" fill="#0f172a"/>
      <rect x="334" y="72" width="90" height="40" rx="7" fill="#ffffff" stroke="#64748b" stroke-width="1.8"/>
      <line x1="388" y1="72" x2="388" y2="112" stroke="#94a3b8" stroke-width="1.4"/>
      <text x="361" y="97" text-anchor="middle" font-family="Inter, sans-serif" font-size="14" font-weight="800" fill="#0f172a">10</text>
      <text x="406" y="96" text-anchor="middle" font-family="Inter, sans-serif" font-size="9.5" font-weight="700" fill="#64748b">next</text>
      <line x1="424" y1="92" x2="454" y2="92" stroke="#0f172a" stroke-width="2"/>
      <polygon points="458,92 451,88 451,96" fill="#0f172a"/>
      <rect x="460" y="77" width="60" height="30" rx="6" fill="#f1f5f9" stroke="#94a3b8" stroke-width="1.5"/>
      <text x="490" y="96" text-anchor="middle" font-family="Inter, sans-serif" font-size="11" font-weight="800" fill="#475569">NULL</text>
      <text x="127" y="34" text-anchor="middle" font-family="Inter, sans-serif" font-size="11" font-weight="800" fill="#c2410c">temp</text>
      <line x1="127" y1="40" x2="127" y2="66" stroke="#ea580c" stroke-width="2.2"/>
      <polygon points="127,70 122,62 132,62" fill="#ea580c"/>
      <rect x="16" y="132" width="110" height="24" rx="6" fill="#faf5ff" stroke="#9333ea" stroke-width="1.4"/>
      <text x="71" y="148" text-anchor="middle" font-family="Inter, sans-serif" font-size="10.5" font-weight="800" fill="#6b21a8">prev = NULL</text>
      <rect x="150" y="156" width="320" height="26" rx="7" fill="#fff7ed" stroke="#ea580c" stroke-width="1.4"/>
      <text x="310" y="173" text-anchor="middle" font-family="Inter, sans-serif" font-size="11" font-weight="800" fill="#9a3412">temp-&gt;data = 30 != 20 → Advance prev &amp; temp</text>
    </svg>
  </step>
  <step label="2. Advance prev, temp" summary="Loop advances: prev = 30, temp = 20. Now temp->data == 20 (target found!).">
    <svg viewBox="0 0 580 200" width="100%" xmlns="http://www.w3.org/2000/svg">
      <rect width="580" height="200" rx="10" fill="#f8fafc"/>
      <rect x="16" y="79" width="44" height="26" rx="6" fill="#eff6ff" stroke="#2563eb" stroke-width="1.6"/>
      <text x="38" y="96" text-anchor="middle" font-family="Inter, sans-serif" font-size="10.5" font-weight="800" fill="#1e3a8a">head</text>
      <line x1="60" y1="92" x2="76" y2="92" stroke="#2563eb" stroke-width="2"/>
      <polygon points="80,92 73,88 73,96" fill="#2563eb"/>
      <rect x="82" y="72" width="90" height="40" rx="7" fill="#faf5ff" stroke="#9333ea" stroke-width="2.2"/>
      <line x1="136" y1="72" x2="136" y2="112" stroke="#9333ea" stroke-width="1.4"/>
      <text x="109" y="97" text-anchor="middle" font-family="Inter, sans-serif" font-size="14" font-weight="800" fill="#581c87">30</text>
      <text x="154" y="96" text-anchor="middle" font-family="Inter, sans-serif" font-size="9.5" font-weight="700" fill="#9333ea">next</text>
      <line x1="172" y1="92" x2="202" y2="92" stroke="#0f172a" stroke-width="2"/>
      <polygon points="206,92 199,88 199,96" fill="#0f172a"/>
      <rect x="208" y="72" width="90" height="40" rx="7" fill="#fef2f2" stroke="#dc2626" stroke-width="2.4"/>
      <line x1="262" y1="72" x2="262" y2="112" stroke="#dc2626" stroke-width="1.4"/>
      <text x="235" y="97" text-anchor="middle" font-family="Inter, sans-serif" font-size="14" font-weight="800" fill="#991b1b">20</text>
      <text x="280" y="96" text-anchor="middle" font-family="Inter, sans-serif" font-size="9.5" font-weight="700" fill="#dc2626">next</text>
      <line x1="298" y1="92" x2="328" y2="92" stroke="#0f172a" stroke-width="2"/>
      <polygon points="332,92 325,88 325,96" fill="#0f172a"/>
      <rect x="334" y="72" width="90" height="40" rx="7" fill="#ffffff" stroke="#64748b" stroke-width="1.8"/>
      <line x1="388" y1="72" x2="388" y2="112" stroke="#94a3b8" stroke-width="1.4"/>
      <text x="361" y="97" text-anchor="middle" font-family="Inter, sans-serif" font-size="14" font-weight="800" fill="#0f172a">10</text>
      <text x="406" y="96" text-anchor="middle" font-family="Inter, sans-serif" font-size="9.5" font-weight="700" fill="#64748b">next</text>
      <line x1="424" y1="92" x2="454" y2="92" stroke="#0f172a" stroke-width="2"/>
      <polygon points="458,92 451,88 451,96" fill="#0f172a"/>
      <rect x="460" y="77" width="60" height="30" rx="6" fill="#f1f5f9" stroke="#94a3b8" stroke-width="1.5"/>
      <text x="490" y="96" text-anchor="middle" font-family="Inter, sans-serif" font-size="11" font-weight="800" fill="#475569">NULL</text>
      <text x="127" y="34" text-anchor="middle" font-family="Inter, sans-serif" font-size="11" font-weight="800" fill="#7e22ce">prev</text>
      <line x1="127" y1="40" x2="127" y2="66" stroke="#9333ea" stroke-width="2.2"/>
      <polygon points="127,70 122,62 132,62" fill="#9333ea"/>
      <text x="253" y="34" text-anchor="middle" font-family="Inter, sans-serif" font-size="11" font-weight="800" fill="#dc2626">temp (target!)</text>
      <line x1="253" y1="40" x2="253" y2="66" stroke="#dc2626" stroke-width="2.2"/>
      <polygon points="253,70 248,62 258,62" fill="#dc2626"/>
      <rect x="130" y="152" width="320" height="26" rx="7" fill="#fef2f2" stroke="#dc2626" stroke-width="1.4"/>
      <text x="290" y="169" text-anchor="middle" font-family="Inter, sans-serif" font-size="11" font-weight="800" fill="#991b1b">Found key 20! Ready to unlink prev-&gt;next = temp-&gt;next</text>
    </svg>
  </step>
  <step label="3. Unlink &amp; Free" summary="prev->next = temp->next bypasses node 20 (30 links directly to 10), then free(temp).">
    <svg viewBox="0 0 580 200" width="100%" xmlns="http://www.w3.org/2000/svg">
      <rect width="580" height="200" rx="10" fill="#f8fafc"/>
      <rect x="16" y="79" width="44" height="26" rx="6" fill="#eff6ff" stroke="#2563eb" stroke-width="1.6"/>
      <text x="38" y="96" text-anchor="middle" font-family="Inter, sans-serif" font-size="10.5" font-weight="800" fill="#1e3a8a">head</text>
      <line x1="60" y1="92" x2="76" y2="92" stroke="#2563eb" stroke-width="2"/>
      <polygon points="80,92 73,88 73,96" fill="#2563eb"/>
      <rect x="82" y="72" width="90" height="40" rx="7" fill="#ecfdf5" stroke="#16a34a" stroke-width="2.2"/>
      <line x1="136" y1="72" x2="136" y2="112" stroke="#16a34a" stroke-width="1.4"/>
      <text x="109" y="97" text-anchor="middle" font-family="Inter, sans-serif" font-size="14" font-weight="800" fill="#14532d">30</text>
      <text x="154" y="96" text-anchor="middle" font-family="Inter, sans-serif" font-size="9.5" font-weight="700" fill="#15803d">next</text>
      <path d="M 154 72 Q 253 18 356 68" fill="none" stroke="#16a34a" stroke-width="2.6"/>
      <polygon points="360,71 351,70 356,62" fill="#16a34a"/>
      <text x="253" y="34" text-anchor="middle" font-family="Inter, sans-serif" font-size="10.5" font-weight="800" fill="#15803d">prev-&gt;next = temp-&gt;next</text>
      <rect x="208" y="100" width="90" height="38" rx="7" fill="#fef2f2" stroke="#fca5a5" stroke-dasharray="4 3" stroke-width="1.6"/>
      <text x="253" y="123" text-anchor="middle" font-family="Inter, sans-serif" font-size="11.5" font-weight="800" fill="#dc2626">20 (freed)</text>
      <rect x="334" y="72" width="90" height="40" rx="7" fill="#ecfdf5" stroke="#16a34a" stroke-width="2.2"/>
      <line x1="388" y1="72" x2="388" y2="112" stroke="#16a34a" stroke-width="1.4"/>
      <text x="361" y="97" text-anchor="middle" font-family="Inter, sans-serif" font-size="14" font-weight="800" fill="#14532d">10</text>
      <text x="406" y="96" text-anchor="middle" font-family="Inter, sans-serif" font-size="9.5" font-weight="700" fill="#15803d">next</text>
      <line x1="424" y1="92" x2="454" y2="92" stroke="#0f172a" stroke-width="2"/>
      <polygon points="458,92 451,88 451,96" fill="#0f172a"/>
      <rect x="460" y="77" width="60" height="30" rx="6" fill="#f1f5f9" stroke="#94a3b8" stroke-width="1.5"/>
      <text x="490" y="96" text-anchor="middle" font-family="Inter, sans-serif" font-size="11" font-weight="800" fill="#475569">NULL</text>
      <rect x="130" y="156" width="320" height="26" rx="7" fill="#ecfdf5" stroke="#16a34a" stroke-width="1.5"/>
      <text x="290" y="173" text-anchor="middle" font-family="Inter, sans-serif" font-size="11" font-weight="800" fill="#14532d">Final List: 30 → 10 → NULL (head unchanged)</text>
    </svg>
  </step>
</step-diagrams>

1. **Trace:** `temp` starts at `30` (`30 != 20`), so the `while` loop advances: `prev = 30`, `temp = 20`.
2. Since `temp->data == 20`, `prev->next = temp->next` links `30` directly to `10`, and `free(temp)` releases node `20`. Result: `30 -> 10 -> NULL`.
3. **Why `struct Node** head`:** C passes arguments by value. Passing `struct Node**` allows the function to dereference `*head` and update the caller's `head` pointer when inserting at the front or deleting the first node.

<div class="example-answer-box">
🎯 **Verified Result:** List becomes `30 -> 10 -> NULL`; `struct Node**` allows mutating the caller's `head` pointer.
</div>
</example>

<example level="hard" title="Hard: Pointer Ordering in DLL Insertion and In-Place SLL Reversal">
**Question:**
1. In `insertAfter(prevNode, val)` for a Doubly Linked List, why must `newNode->next = prevNode->next` execute *before* `prevNode->next = newNode`, and what does `if (prevNode->next != NULL)` prevent?
2. Write an $O(n)$ time, $O(1)$ space in-place C function `reverseList(struct Node** head)` for a Singly Linked List.

**Step-by-Step Solution:**
1. **Pointer ordering:** Overwriting `prevNode->next = newNode` first would lose the reference to the rest of the list (causing a memory leak). The `if (prevNode->next != NULL)` guard prevents dereferencing a `NULL` pointer when `prevNode` is the tail node.
2. **In-Place SLL Reversal:**
   ```c
   void reverseList(struct Node** head) {
       struct Node *prev = NULL, *curr = *head, *next = NULL;
       while (curr != NULL) {
           next = curr->next; // Save next node
           curr->next = prev; // Reverse link
           prev = curr;       // Advance prev
           curr = next;       // Advance curr
       }
       *head = prev;
   }
   ```

<div class="example-answer-box">
🎯 **Verified Result:** Preserves forward link before rebinding; `reverseList` reverses in $O(n)$ time and $O(1)$ space.
</div>
</example>