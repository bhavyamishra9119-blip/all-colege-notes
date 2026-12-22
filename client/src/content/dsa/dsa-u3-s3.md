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