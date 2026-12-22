### 1. Linear Queue & The False Overflow Problem
A **Queue** enforces **FIFO (First-In, First-Out)** order. Additions occur at the `rear` (insertion end index), deletions at the `front` (deletion end index).
In an array-based linear queue of fixed capacity `MAX`, after repeated enqueues and dequeues, `rear` reaches `MAX - 1` while free slots exist at the front. This is known as **False Overflow** or memory wastage.

### 2. Circular Queue Solution (Modulo Arithmetic)
A circular queue logically connects the last position back to index 0:
- **Empty Condition:** front == -1 && rear == -1
- **Full Condition:** (rear + 1) % MAX == front
- **Enqueue Operation:**
  ```c
  if ((rear + 1) % MAX == front) { printf("Queue Overflow
"); return; }
  if (front == -1) { front = 0; rear = 0; }
  else { rear = (rear + 1) % MAX; }
  queue[rear] = val;
  ```
- **Dequeue Operation:**
  ```c
  if (front == -1) { printf("Queue Underflow
"); return -1; }
  int val = queue[front];
  if (front == rear) { front = -1; rear = -1; } // Queue becomes empty
  else { front = (front + 1) % MAX; }
  return val;
  ```

### 3. Deque & Priority Queue
- **Deque (Double-Ended Queue):** Insertion and deletion can be performed at both the front and rear ends.
  - *Input-Restricted Deque:* Insertion at one end only, deletion at both ends.
  - *Output-Restricted Deque:* Deletion at one end only, insertion at both ends.
- **Priority Queue:** Elements are dequeued based on priority value rather than arrival order. Efficiently implemented using a **Binary Heap** (O(log n) insertion/extraction, where O denotes Big-O asymptotic upper bound and n is the number of elements).

---

<example level="easy" title="Easy: Circular Queue Index Wraparound">
**Question:**
A circular queue of capacity `MAX = 5` currently has `front = 2` and `rear = 4`. Compute the new `rear` index after `enqueue(99)` and determine whether the queue becomes full.

**Step-by-Step Solution:**
1. Advance `rear` using modulo arithmetic:
   $$\text{rear} = (4 + 1) \bmod 5 = 0$$
2. Check the full condition `(rear + 1) % MAX == front`:
   $$(0 + 1) \bmod 5 = 1 \neq \text{front } (2)$$
   The queue is **not full** yet (slot `1` is still available).

<div class="example-answer-box">
🎯 **Verified Result:** New `rear = 0`; queue is not full (1 slot remains).
</div>
</example>

<example level="medium" title="Medium: Tracing Circular Queue Enqueue and Dequeue">
**Question:**
Starting from an empty circular queue of capacity `MAX = 4` (`front = -1`, `rear = -1`), trace `front`, `rear`, and the array state after:
`enqueue(10)`, `enqueue(20)`, `enqueue(30)`, `dequeue()`, `enqueue(40)`, `enqueue(50)`.

**Step-by-Step Solution:**
1. `enqueue(10)`: `front = 0, rear = 0`, `[10, _, _, _]`
2. `enqueue(20)`: `front = 0, rear = 1`, `[10, 20, _, _]`
3. `enqueue(30)`: `front = 0, rear = 2`, `[10, 20, 30, _]`
4. `dequeue()`: removes `10`, `front = 1, rear = 2`, `[_, 20, 30, _]`
5. `enqueue(40)`: `rear = (2 + 1) % 4 = 3`, `front = 1`, `[_, 20, 30, 40]`
6. `enqueue(50)`: `rear = (3 + 1) % 4 = 0`, `front = 1`, `[50, 20, 30, 40]`. Now `(rear + 1) % 4 == 1 == front`, so the queue is full.

<div class="example-answer-box">
🎯 **Verified Result:** `front = 1`, `rear = 0`, array `[50, 20, 30, 40]` (Queue Full).
</div>
</example>

<example level="hard" title="Hard: Element Count Formula in a Circular Queue">
**Question:**
Derive a single $O(1)$ arithmetic formula for the number of elements `count` currently stored in a non-empty circular queue of capacity `MAX` (`front != -1`), and verify it for `(front = 1, rear = 0, MAX = 4)` and `(front = 2, rear = 3, MAX = 5)`.

**Step-by-Step Solution:**
1. **Formula:** Accounting for wraparound when `rear < front`, add `MAX` before taking modulo:
   $$\text{count} = \big((\text{rear} - \text{front} + \text{MAX}) \bmod \text{MAX}\big) + 1$$
2. **Verify `(front = 1, rear = 0, MAX = 4)`:**
   $$\text{count} = ((0 - 1 + 4) \bmod 4) + 1 = (3 \bmod 4) + 1 = 4\text{ elements (full)}$$
3. **Verify `(front = 2, rear = 3, MAX = 5)`:**
   $$\text{count} = ((3 - 2 + 5) \bmod 5) + 1 = (6 \bmod 5) + 1 = 1 + 1 = 2\text{ elements (indices 2, 3)}$$

<div class="example-answer-box">
🎯 **Verified Result:** `count = ((rear - front + MAX) % MAX) + 1` (gives `4` and `2` respectively).
</div>
</example>