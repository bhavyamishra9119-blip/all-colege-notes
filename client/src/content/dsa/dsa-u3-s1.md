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

<step-diagrams title="Circular Queue Modulo Wraparound (MAX = 4)" badge="4 STEPS">
  <step label="1. Enqueue 10,20,30" summary="front = 0, rear advances 0 → 1 → 2; array becomes [10, 20, 30, _]">
    <svg viewBox="0 0 580 200" width="100%" xmlns="http://www.w3.org/2000/svg">
      <rect width="580" height="200" rx="10" fill="#f8fafc"/>
      <path d="M 168 42 Q 214 48 220 82" fill="none" stroke="#94a3b8" stroke-width="1.6"/>
      <polygon points="220,85 215,78 225,78" fill="#94a3b8"/>
      <path d="M 220 122 Q 214 156 168 162" fill="none" stroke="#94a3b8" stroke-width="1.6"/>
      <polygon points="165,162 172,157 172,167" fill="#94a3b8"/>
      <path d="M 102 162 Q 56 156 50 122" fill="none" stroke="#94a3b8" stroke-width="1.6" stroke-dasharray="3 3"/>
      <path d="M 50 82 Q 56 48 102 42" fill="none" stroke="#94a3b8" stroke-width="1.6" stroke-dasharray="3 3"/>
      <text x="135" y="100" text-anchor="middle" font-family="Inter, sans-serif" font-size="10" font-weight="800" fill="#475569">Circular</text>
      <text x="135" y="113" text-anchor="middle" font-family="Inter, sans-serif" font-size="9.5" font-weight="700" fill="#64748b">MAX = 4</text>
      <rect x="105" y="26" width="60" height="32" rx="7" fill="#ecfdf5" stroke="#16a34a" stroke-width="2"/>
      <text x="135" y="46" text-anchor="middle" font-family="Inter, sans-serif" font-size="12" font-weight="800" fill="#14532d">10</text>
      <text x="135" y="18" text-anchor="middle" font-family="Inter, sans-serif" font-size="9.5" font-weight="800" fill="#15803d">[0] FRONT</text>
      <rect x="190" y="86" width="60" height="32" rx="7" fill="#eff6ff" stroke="#2563eb" stroke-width="1.8"/>
      <text x="220" y="106" text-anchor="middle" font-family="Inter, sans-serif" font-size="12" font-weight="800" fill="#1e3a8a">20</text>
      <text x="220" y="79" text-anchor="middle" font-family="Inter, sans-serif" font-size="9.5" font-weight="700" fill="#475569">[1]</text>
      <rect x="105" y="146" width="60" height="32" rx="7" fill="#fff7ed" stroke="#ea580c" stroke-width="2.2"/>
      <text x="135" y="166" text-anchor="middle" font-family="Inter, sans-serif" font-size="12" font-weight="800" fill="#c2410c">30</text>
      <text x="135" y="191" text-anchor="middle" font-family="Inter, sans-serif" font-size="9.5" font-weight="800" fill="#c2410c">[2] REAR</text>
      <rect x="20" y="86" width="60" height="32" rx="7" fill="#ffffff" stroke="#cbd5e1" stroke-dasharray="4 3"/>
      <text x="50" y="106" text-anchor="middle" font-family="Inter, sans-serif" font-size="12" font-weight="700" fill="#94a3b8">_</text>
      <text x="50" y="79" text-anchor="middle" font-family="Inter, sans-serif" font-size="9.5" font-weight="700" fill="#94a3b8">[3]</text>
      <rect x="285" y="26" width="275" height="152" rx="9" fill="#eff6ff" stroke="#2563eb" stroke-width="1.5"/>
      <text x="422" y="50" text-anchor="middle" font-family="Inter, sans-serif" font-size="11.5" font-weight="800" fill="#1e3a8a">ENQUEUE 10, 20, 30</text>
      <text x="304" y="76" font-family="Inter, sans-serif" font-size="10.5" font-weight="700" fill="#0f172a">• enqueue(10): front = 0, rear = 0</text>
      <text x="304" y="98" font-family="Inter, sans-serif" font-size="10.5" font-weight="700" fill="#0f172a">• enqueue(20): front = 0, rear = 1</text>
      <text x="304" y="120" font-family="Inter, sans-serif" font-size="10.5" font-weight="800" fill="#c2410c">• enqueue(30): front = 0, rear = 2</text>
      <rect x="304" y="136" width="237" height="28" rx="6" fill="#ffffff" stroke="#93c5fd"/>
      <text x="422" y="154" text-anchor="middle" font-family="Inter, sans-serif" font-size="11" font-weight="800" fill="#1d4ed8">Array: [10, 20, 30, _]</text>
    </svg>
  </step>
  <step label="2. Dequeue ()" summary="Removes 10 from front = 0 and advances front to 1 → [_, 20, 30, _]">
    <svg viewBox="0 0 580 200" width="100%" xmlns="http://www.w3.org/2000/svg">
      <rect width="580" height="200" rx="10" fill="#f8fafc"/>
      <path d="M 168 42 Q 214 48 220 82" fill="none" stroke="#94a3b8" stroke-width="1.6" stroke-dasharray="3 3"/>
      <path d="M 220 122 Q 214 156 168 162" fill="none" stroke="#94a3b8" stroke-width="1.6"/>
      <polygon points="165,162 172,157 172,167" fill="#94a3b8"/>
      <path d="M 102 162 Q 56 156 50 122" fill="none" stroke="#94a3b8" stroke-width="1.6" stroke-dasharray="3 3"/>
      <path d="M 50 82 Q 56 48 102 42" fill="none" stroke="#94a3b8" stroke-width="1.6" stroke-dasharray="3 3"/>
      <text x="135" y="100" text-anchor="middle" font-family="Inter, sans-serif" font-size="10" font-weight="800" fill="#475569">Dequeue 10</text>
      <text x="135" y="113" text-anchor="middle" font-family="Inter, sans-serif" font-size="9.5" font-weight="700" fill="#dc2626">front 0 → 1</text>
      <rect x="105" y="26" width="60" height="32" rx="7" fill="#fef2f2" stroke="#fca5a5" stroke-dasharray="4 3"/>
      <text x="135" y="46" text-anchor="middle" font-family="Inter, sans-serif" font-size="12" font-weight="700" fill="#dc2626">_</text>
      <text x="135" y="18" text-anchor="middle" font-family="Inter, sans-serif" font-size="9.5" font-weight="700" fill="#dc2626">[0] freed</text>
      <rect x="190" y="86" width="60" height="32" rx="7" fill="#ecfdf5" stroke="#16a34a" stroke-width="2.2"/>
      <text x="220" y="106" text-anchor="middle" font-family="Inter, sans-serif" font-size="12" font-weight="800" fill="#14532d">20</text>
      <text x="220" y="79" text-anchor="middle" font-family="Inter, sans-serif" font-size="9.5" font-weight="800" fill="#15803d">[1] FRONT</text>
      <rect x="105" y="146" width="60" height="32" rx="7" fill="#fff7ed" stroke="#ea580c" stroke-width="2"/>
      <text x="135" y="166" text-anchor="middle" font-family="Inter, sans-serif" font-size="12" font-weight="800" fill="#c2410c">30</text>
      <text x="135" y="191" text-anchor="middle" font-family="Inter, sans-serif" font-size="9.5" font-weight="800" fill="#c2410c">[2] REAR</text>
      <rect x="20" y="86" width="60" height="32" rx="7" fill="#ffffff" stroke="#cbd5e1" stroke-dasharray="4 3"/>
      <text x="50" y="106" text-anchor="middle" font-family="Inter, sans-serif" font-size="12" font-weight="700" fill="#94a3b8">_</text>
      <text x="50" y="79" text-anchor="middle" font-family="Inter, sans-serif" font-size="9.5" font-weight="700" fill="#94a3b8">[3]</text>
      <rect x="285" y="26" width="275" height="152" rx="9" fill="#faf5ff" stroke="#9333ea" stroke-width="1.5"/>
      <text x="422" y="50" text-anchor="middle" font-family="Inter, sans-serif" font-size="11.5" font-weight="800" fill="#581c87">DEQUEUE STEP</text>
      <text x="304" y="80" font-family="Inter, sans-serif" font-size="10.5" font-weight="700" fill="#0f172a">• Removes queue[0] = 10</text>
      <text x="304" y="104" font-family="Inter, sans-serif" font-size="10.5" font-weight="800" fill="#15803d">• front = (0 + 1) % 4 = 1</text>
      <text x="304" y="124" font-family="Inter, sans-serif" font-size="10.5" font-weight="700" fill="#475569">• rear remains 2</text>
      <rect x="304" y="138" width="237" height="28" rx="6" fill="#ffffff" stroke="#d8b4fe"/>
      <text x="422" y="156" text-anchor="middle" font-family="Inter, sans-serif" font-size="11" font-weight="800" fill="#6b21a8">Array: [_, 20, 30, _]</text>
    </svg>
  </step>
  <step label="3. Enqueue 40" summary="rear = (2 + 1) % 4 = 3 → inserts 40 at index 3 → [_, 20, 30, 40]">
    <svg viewBox="0 0 580 200" width="100%" xmlns="http://www.w3.org/2000/svg">
      <rect width="580" height="200" rx="10" fill="#f8fafc"/>
      <path d="M 168 42 Q 214 48 220 82" fill="none" stroke="#94a3b8" stroke-width="1.6" stroke-dasharray="3 3"/>
      <path d="M 220 122 Q 214 156 168 162" fill="none" stroke="#94a3b8" stroke-width="1.6"/>
      <path d="M 102 162 Q 56 156 50 122" fill="none" stroke="#ea580c" stroke-width="2"/>
      <polygon points="50,119 45,126 55,126" fill="#ea580c"/>
      <path d="M 50 82 Q 56 48 102 42" fill="none" stroke="#94a3b8" stroke-width="1.6" stroke-dasharray="3 3"/>
      <text x="135" y="100" text-anchor="middle" font-family="Inter, sans-serif" font-size="10" font-weight="800" fill="#475569">Enqueue 40</text>
      <text x="135" y="113" text-anchor="middle" font-family="Inter, sans-serif" font-size="9.5" font-weight="700" fill="#c2410c">rear 2 → 3</text>
      <rect x="105" y="26" width="60" height="32" rx="7" fill="#ffffff" stroke="#cbd5e1" stroke-dasharray="4 3"/>
      <text x="135" y="46" text-anchor="middle" font-family="Inter, sans-serif" font-size="12" font-weight="700" fill="#94a3b8">_</text>
      <text x="135" y="18" text-anchor="middle" font-family="Inter, sans-serif" font-size="9.5" font-weight="700" fill="#94a3b8">[0] free</text>
      <rect x="190" y="86" width="60" height="32" rx="7" fill="#ecfdf5" stroke="#16a34a" stroke-width="2"/>
      <text x="220" y="106" text-anchor="middle" font-family="Inter, sans-serif" font-size="12" font-weight="800" fill="#14532d">20</text>
      <text x="220" y="79" text-anchor="middle" font-family="Inter, sans-serif" font-size="9.5" font-weight="800" fill="#15803d">[1] FRONT</text>
      <rect x="105" y="146" width="60" height="32" rx="7" fill="#eff6ff" stroke="#2563eb" stroke-width="1.8"/>
      <text x="135" y="166" text-anchor="middle" font-family="Inter, sans-serif" font-size="12" font-weight="800" fill="#1e3a8a">30</text>
      <text x="135" y="191" text-anchor="middle" font-family="Inter, sans-serif" font-size="9.5" font-weight="700" fill="#475569">[2]</text>
      <rect x="20" y="86" width="60" height="32" rx="7" fill="#fff7ed" stroke="#ea580c" stroke-width="2.2"/>
      <text x="50" y="106" text-anchor="middle" font-family="Inter, sans-serif" font-size="12" font-weight="800" fill="#c2410c">40</text>
      <text x="50" y="79" text-anchor="middle" font-family="Inter, sans-serif" font-size="9.5" font-weight="800" fill="#c2410c">[3] REAR</text>
      <rect x="285" y="26" width="275" height="152" rx="9" fill="#fff7ed" stroke="#ea580c" stroke-width="1.5"/>
      <text x="422" y="50" text-anchor="middle" font-family="Inter, sans-serif" font-size="11.5" font-weight="800" fill="#9a3412">ENQUEUE 40</text>
      <text x="304" y="80" font-family="Inter, sans-serif" font-size="10.5" font-weight="800" fill="#c2410c">• rear = (2 + 1) % 4 = 3</text>
      <text x="304" y="104" font-family="Inter, sans-serif" font-size="10.5" font-weight="700" fill="#0f172a">• queue[3] = 40 (front = 1)</text>
      <text x="304" y="124" font-family="Inter, sans-serif" font-size="10.5" font-weight="700" fill="#475569">• Slot [0] is still available</text>
      <rect x="304" y="138" width="237" height="28" rx="6" fill="#ffffff" stroke="#fdba74"/>
      <text x="422" y="156" text-anchor="middle" font-family="Inter, sans-serif" font-size="11" font-weight="800" fill="#9a3412">Array: [_, 20, 30, 40]</text>
    </svg>
  </step>
  <step label="4. Wrap &amp; Full" summary="rear = (3 + 1) % 4 = 0 wraps around! [50, 20, 30, 40] — Queue Full">
    <svg viewBox="0 0 580 200" width="100%" xmlns="http://www.w3.org/2000/svg">
      <rect width="580" height="200" rx="10" fill="#f8fafc"/>
      <path d="M 168 42 Q 214 48 220 82" fill="none" stroke="#94a3b8" stroke-width="1.6"/>
      <path d="M 220 122 Q 214 156 168 162" fill="none" stroke="#94a3b8" stroke-width="1.6"/>
      <path d="M 102 162 Q 56 156 50 122" fill="none" stroke="#94a3b8" stroke-width="1.6"/>
      <path d="M 50 82 Q 56 48 102 42" fill="none" stroke="#dc2626" stroke-width="2.4"/>
      <polygon points="105,42 98,37 98,47" fill="#dc2626"/>
      <text x="135" y="100" text-anchor="middle" font-family="Inter, sans-serif" font-size="10" font-weight="800" fill="#b91c1c">WRAP 3→0</text>
      <text x="135" y="114" text-anchor="middle" font-family="Inter, sans-serif" font-size="9.5" font-weight="800" fill="#dc2626">QUEUE FULL</text>
      <rect x="105" y="26" width="60" height="32" rx="7" fill="#fef2f2" stroke="#dc2626" stroke-width="2.4"/>
      <text x="135" y="46" text-anchor="middle" font-family="Inter, sans-serif" font-size="12" font-weight="800" fill="#991b1b">50</text>
      <text x="135" y="18" text-anchor="middle" font-family="Inter, sans-serif" font-size="9.5" font-weight="800" fill="#dc2626">[0] REAR</text>
      <rect x="190" y="86" width="60" height="32" rx="7" fill="#ecfdf5" stroke="#16a34a" stroke-width="2"/>
      <text x="220" y="106" text-anchor="middle" font-family="Inter, sans-serif" font-size="12" font-weight="800" fill="#14532d">20</text>
      <text x="220" y="79" text-anchor="middle" font-family="Inter, sans-serif" font-size="9.5" font-weight="800" fill="#15803d">[1] FRONT</text>
      <rect x="105" y="146" width="60" height="32" rx="7" fill="#eff6ff" stroke="#2563eb" stroke-width="1.8"/>
      <text x="135" y="166" text-anchor="middle" font-family="Inter, sans-serif" font-size="12" font-weight="800" fill="#1e3a8a">30</text>
      <text x="135" y="191" text-anchor="middle" font-family="Inter, sans-serif" font-size="9.5" font-weight="700" fill="#475569">[2]</text>
      <rect x="20" y="86" width="60" height="32" rx="7" fill="#eff6ff" stroke="#2563eb" stroke-width="1.8"/>
      <text x="50" y="106" text-anchor="middle" font-family="Inter, sans-serif" font-size="12" font-weight="800" fill="#1e3a8a">40</text>
      <text x="50" y="79" text-anchor="middle" font-family="Inter, sans-serif" font-size="9.5" font-weight="700" fill="#475569">[3]</text>
      <rect x="285" y="26" width="275" height="152" rx="9" fill="#ecfdf5" stroke="#16a34a" stroke-width="1.5"/>
      <text x="422" y="50" text-anchor="middle" font-family="Inter, sans-serif" font-size="11.5" font-weight="800" fill="#14532d">WRAPAROUND FULL</text>
      <text x="304" y="78" font-family="Inter, sans-serif" font-size="10.5" font-weight="800" fill="#dc2626">• rear = (3 + 1) % 4 = 0</text>
      <text x="304" y="100" font-family="Inter, sans-serif" font-size="10.5" font-weight="700" fill="#0f172a">• queue[0] = 50, front = 1</text>
      <text x="304" y="122" font-family="Inter, sans-serif" font-size="10" font-weight="800" fill="#15803d">• (rear+1)%4 == front → FULL</text>
      <rect x="304" y="138" width="237" height="28" rx="6" fill="#ffffff" stroke="#86efac"/>
      <text x="422" y="156" text-anchor="middle" font-family="Inter, sans-serif" font-size="11" font-weight="800" fill="#14532d">Final: [50, 20, 30, 40]</text>
    </svg>
  </step>
</step-diagrams>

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