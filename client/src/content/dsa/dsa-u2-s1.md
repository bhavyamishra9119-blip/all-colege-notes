### 1. Definition & Abstract Data Type (ADT)

A **Stack** is a linear, restricted list in which additions (push) and deletions (pop) take place exclusively at a single designated end called the **Top**. It strictly enforces **LIFO (Last-In, First-Out)** order.

### 2. Primitive Operations on Array-Based Stack
Here `MAX` is the fixed array capacity, `top` is the index of the current topmost element (`-1` when empty), and `val` is the value to push.
```c
#define MAX 100
int stack[MAX], top = -1;

void push(int val) {
    if (top == MAX - 1) {
        printf("Stack Overflow!
");
        return;
    }
    stack[++top] = val; // Increment top, then store value
}

int pop() {
    if (top == -1) {
        printf("Stack Underflow!
");
        return -1;
    }
    return stack[top--]; // Retrieve value, then decrement top
}

int peek() {
    if (top == -1) return -1;
    return stack[top]; // O(1) (constant-time, where O denotes Big-O asymptotic upper bound) query without removal
}
```

---

<example level="easy" title="Easy: Tracing Stack Push, Peek, and Pop">
**Question:**
Starting with an empty array-based stack (`top = -1`, `MAX = 4`), trace the value of `top` and the stack contents after each operation:
`push(10)`, `push(20)`, `peek()`, `pop()`, `push(30)`, `push(40)`.

**Step-by-Step Solution:**

<step-diagrams title="Array-Based Stack Dry Run (MAX = 4)" badge="3 STAGES">
  <step label="1. Push 10, 20" summary="push(10) sets top = 0; push(20) sets top = 1 → stack: [10, 20]">
    <svg viewBox="0 0 580 200" width="100%" xmlns="http://www.w3.org/2000/svg">
      <rect width="580" height="200" rx="10" fill="#f8fafc"/>
      <text x="150" y="20" text-anchor="middle" font-family="Inter, sans-serif" font-size="11" font-weight="800" fill="#1e293b">STACK (MAX = 4)</text>
      <text x="86" y="51" text-anchor="end" font-family="Inter, sans-serif" font-size="10.5" font-weight="700" fill="#94a3b8">[3]</text>
      <text x="86" y="89" text-anchor="end" font-family="Inter, sans-serif" font-size="10.5" font-weight="700" fill="#94a3b8">[2]</text>
      <text x="86" y="127" text-anchor="end" font-family="Inter, sans-serif" font-size="10.5" font-weight="800" fill="#c2410c">[1]</text>
      <text x="86" y="165" text-anchor="end" font-family="Inter, sans-serif" font-size="10.5" font-weight="700" fill="#1d4ed8">[0]</text>
      <rect x="96" y="30" width="108" height="34" rx="6" fill="#ffffff" stroke="#cbd5e1" stroke-dasharray="4 3" stroke-width="1.5"/>
      <rect x="96" y="68" width="108" height="34" rx="6" fill="#ffffff" stroke="#cbd5e1" stroke-dasharray="4 3" stroke-width="1.5"/>
      <rect x="96" y="106" width="108" height="34" rx="6" fill="#fff7ed" stroke="#ea580c" stroke-width="2.2"/>
      <text x="150" y="128" text-anchor="middle" font-family="Inter, sans-serif" font-size="14" font-weight="800" fill="#c2410c">20</text>
      <rect x="96" y="144" width="108" height="34" rx="6" fill="#eff6ff" stroke="#2563eb" stroke-width="2"/>
      <text x="150" y="166" text-anchor="middle" font-family="Inter, sans-serif" font-size="14" font-weight="800" fill="#1e3a8a">10</text>
      <line x1="252" y1="123" x2="212" y2="123" stroke="#ea580c" stroke-width="2.2"/>
      <polygon points="207,123 216,118 216,128" fill="#ea580c"/>
      <text x="258" y="127" font-family="Inter, sans-serif" font-size="11.5" font-weight="800" fill="#c2410c">top = 1</text>
      <rect x="330" y="32" width="224" height="146" rx="9" fill="#eff6ff" stroke="#2563eb" stroke-width="1.5"/>
      <text x="442" y="56" text-anchor="middle" font-family="Inter, sans-serif" font-size="11.5" font-weight="800" fill="#1e3a8a">LIFO OPERATIONS</text>
      <text x="348" y="84" font-family="Inter, sans-serif" font-size="11" font-weight="700" fill="#0f172a">1. push(10) → top = 0</text>
      <text x="348" y="108" font-family="Inter, sans-serif" font-size="11" font-weight="800" fill="#c2410c">2. push(20) → top = 1</text>
      <rect x="348" y="126" width="188" height="34" rx="6" fill="#ffffff" stroke="#93c5fd"/>
      <text x="442" y="147" text-anchor="middle" font-family="Inter, sans-serif" font-size="11" font-weight="800" fill="#1d4ed8">Stack: [10, 20]</text>
    </svg>
  </step>
  <step label="2. Peek &amp; Pop" summary="peek() reads 20 (top stays 1); pop() removes 20 and decrements top to 0">
    <svg viewBox="0 0 580 200" width="100%" xmlns="http://www.w3.org/2000/svg">
      <rect width="580" height="200" rx="10" fill="#f8fafc"/>
      <text x="150" y="20" text-anchor="middle" font-family="Inter, sans-serif" font-size="11" font-weight="800" fill="#1e293b">STACK (MAX = 4)</text>
      <text x="86" y="51" text-anchor="end" font-family="Inter, sans-serif" font-size="10.5" font-weight="700" fill="#94a3b8">[3]</text>
      <text x="86" y="89" text-anchor="end" font-family="Inter, sans-serif" font-size="10.5" font-weight="700" fill="#94a3b8">[2]</text>
      <text x="86" y="127" text-anchor="end" font-family="Inter, sans-serif" font-size="10.5" font-weight="700" fill="#94a3b8">[1]</text>
      <text x="86" y="165" text-anchor="end" font-family="Inter, sans-serif" font-size="10.5" font-weight="800" fill="#15803d">[0]</text>
      <rect x="96" y="30" width="108" height="34" rx="6" fill="#ffffff" stroke="#cbd5e1" stroke-dasharray="4 3" stroke-width="1.5"/>
      <rect x="96" y="68" width="108" height="34" rx="6" fill="#ffffff" stroke="#cbd5e1" stroke-dasharray="4 3" stroke-width="1.5"/>
      <rect x="96" y="106" width="108" height="34" rx="6" fill="#fef2f2" stroke="#fca5a5" stroke-dasharray="4 3" stroke-width="1.6"/>
      <text x="150" y="128" text-anchor="middle" font-family="Inter, sans-serif" font-size="12" font-weight="700" fill="#dc2626">20 (popped)</text>
      <path d="M 188 106 Q 214 78 240 62" fill="none" stroke="#dc2626" stroke-width="2"/>
      <polygon points="244,59 235,60 240,68" fill="#dc2626"/>
      <text x="250" y="58" font-family="Inter, sans-serif" font-size="10.5" font-weight="800" fill="#b91c1c">returns 20</text>
      <rect x="96" y="144" width="108" height="34" rx="6" fill="#ecfdf5" stroke="#16a34a" stroke-width="2.2"/>
      <text x="150" y="166" text-anchor="middle" font-family="Inter, sans-serif" font-size="14" font-weight="800" fill="#14532d">10</text>
      <line x1="252" y1="161" x2="212" y2="161" stroke="#16a34a" stroke-width="2.2"/>
      <polygon points="207,161 216,156 216,166" fill="#16a34a"/>
      <text x="258" y="165" font-family="Inter, sans-serif" font-size="11.5" font-weight="800" fill="#15803d">top = 0</text>
      <rect x="330" y="32" width="224" height="146" rx="9" fill="#faf5ff" stroke="#9333ea" stroke-width="1.5"/>
      <text x="442" y="56" text-anchor="middle" font-family="Inter, sans-serif" font-size="11.5" font-weight="800" fill="#581c87">PEEK &amp; POP</text>
      <text x="348" y="84" font-family="Inter, sans-serif" font-size="11" font-weight="700" fill="#0f172a">3. peek() → 20 (top stays 1)</text>
      <text x="348" y="108" font-family="Inter, sans-serif" font-size="11" font-weight="800" fill="#b91c1c">4. pop() → 20 (top = 0)</text>
      <rect x="348" y="126" width="188" height="34" rx="6" fill="#ffffff" stroke="#d8b4fe"/>
      <text x="442" y="147" text-anchor="middle" font-family="Inter, sans-serif" font-size="11" font-weight="800" fill="#6b21a8">Stack: [10]</text>
    </svg>
  </step>
  <step label="3. Push 30, 40" summary="push(30) → top = 1; push(40) → top = 2 → final stack: [10, 30, 40]">
    <svg viewBox="0 0 580 200" width="100%" xmlns="http://www.w3.org/2000/svg">
      <rect width="580" height="200" rx="10" fill="#f8fafc"/>
      <text x="150" y="20" text-anchor="middle" font-family="Inter, sans-serif" font-size="11" font-weight="800" fill="#1e293b">STACK (MAX = 4)</text>
      <text x="86" y="51" text-anchor="end" font-family="Inter, sans-serif" font-size="10.5" font-weight="700" fill="#94a3b8">[3]</text>
      <text x="86" y="89" text-anchor="end" font-family="Inter, sans-serif" font-size="10.5" font-weight="800" fill="#15803d">[2]</text>
      <text x="86" y="127" text-anchor="end" font-family="Inter, sans-serif" font-size="10.5" font-weight="700" fill="#1d4ed8">[1]</text>
      <text x="86" y="165" text-anchor="end" font-family="Inter, sans-serif" font-size="10.5" font-weight="700" fill="#1d4ed8">[0]</text>
      <rect x="96" y="30" width="108" height="34" rx="6" fill="#ffffff" stroke="#cbd5e1" stroke-dasharray="4 3" stroke-width="1.5"/>
      <rect x="96" y="68" width="108" height="34" rx="6" fill="#ecfdf5" stroke="#16a34a" stroke-width="2.4"/>
      <text x="150" y="90" text-anchor="middle" font-family="Inter, sans-serif" font-size="14" font-weight="800" fill="#14532d">40</text>
      <rect x="96" y="106" width="108" height="34" rx="6" fill="#eff6ff" stroke="#2563eb" stroke-width="2"/>
      <text x="150" y="128" text-anchor="middle" font-family="Inter, sans-serif" font-size="14" font-weight="800" fill="#1e3a8a">30</text>
      <rect x="96" y="144" width="108" height="34" rx="6" fill="#eff6ff" stroke="#2563eb" stroke-width="2"/>
      <text x="150" y="166" text-anchor="middle" font-family="Inter, sans-serif" font-size="14" font-weight="800" fill="#1e3a8a">10</text>
      <line x1="252" y1="85" x2="212" y2="85" stroke="#16a34a" stroke-width="2.2"/>
      <polygon points="207,85 216,80 216,90" fill="#16a34a"/>
      <text x="258" y="89" font-family="Inter, sans-serif" font-size="11.5" font-weight="800" fill="#15803d">top = 2</text>
      <rect x="330" y="32" width="224" height="146" rx="9" fill="#ecfdf5" stroke="#16a34a" stroke-width="1.5"/>
      <text x="442" y="56" text-anchor="middle" font-family="Inter, sans-serif" font-size="11.5" font-weight="800" fill="#14532d">FINAL STATE</text>
      <text x="348" y="84" font-family="Inter, sans-serif" font-size="11" font-weight="700" fill="#0f172a">5. push(30) → top = 1</text>
      <text x="348" y="108" font-family="Inter, sans-serif" font-size="11" font-weight="800" fill="#15803d">6. push(40) → top = 2</text>
      <rect x="348" y="126" width="188" height="34" rx="6" fill="#ffffff" stroke="#86efac"/>
      <text x="442" y="147" text-anchor="middle" font-family="Inter, sans-serif" font-size="11" font-weight="800" fill="#14532d">Stack: [10, 30, 40]</text>
    </svg>
  </step>
</step-diagrams>

1. `push(10)` $\to$ `top = 0`, stack: `[10]`
2. `push(20)` $\to$ `top = 1`, stack: `[10, 20]`
3. `peek()` $\to$ returns `20` (`top` remains `1`), stack: `[10, 20]`
4. `pop()` $\to$ returns `20`, `top = 0`, stack: `[10]`
5. `push(30)` $\to$ `top = 1`, stack: `[10, 30]`
6. `push(40)` $\to$ `top = 2`, stack: `[10, 30, 40]`

<div class="example-answer-box">
🎯 **Verified Result:** Final `top = 2`, stack contents `[10, 30, 40]` (with `40` at top).
</div>
</example>

<example level="medium" title="Medium: Identifying Stack Overflow and Underflow">
**Question:**
For a stack with `MAX = 3` and initial `top = -1`, trace the sequence:
`push(5)`, `push(6)`, `push(7)`, `push(8)`, `pop()`, `pop()`, `pop()`, `pop()`.
Identify exactly where Overflow and Underflow occur.

**Step-by-Step Solution:**
1. `push(5)` (`top = 0`), `push(6)` (`top = 1`), `push(7)` (`top = 2 == MAX - 1`).
2. `push(8)`: Since `top == MAX - 1`, prints **`Stack Overflow!`** and ignores `8`.
3. First three `pop()` calls return `7`, `6`, `5`, leaving `top = -1`.
4. Fourth `pop()`: Since `top == -1`, prints **`Stack Underflow!`** and returns `-1`.

<div class="example-answer-box">
🎯 **Verified Result:** Overflow on `push(8)`; Underflow on the 4th `pop()`.
</div>
</example>

<example level="hard" title="Hard: Balanced Parentheses Checker Using a Stack">
**Question:**
Write a concise C/pseudocode function `isBalanced(char *expr)` using stack operations (`push`, `pop`, `isEmpty`) to validate `()`, `{}`, and `[]`, and trace it on `"{[()]}"` and `"{[(])}"`.

**Step-by-Step Solution:**
1. **Algorithm:**
   ```c
   int isBalanced(const char *expr) {
       for (int i = 0; expr[i] != '\0'; i++) {
           char c = expr[i];
           if (c == '(' || c == '{' || c == '[') push(c);
           else if (c == ')' || c == '}' || c == ']') {
               if (top == -1) return 0; // Unmatched closing bracket
               char open = pop();
               if ((c == ')' && open != '(') ||
                   (c == '}' && open != '{') ||
                   (c == ']' && open != '[')) return 0;
           }
       }
       return (top == -1);
   }
   ```
2. **Trace `"{[()]}"`:** Pushes `{`, `[`, `(`; then `)` matches `(`, `]` matches `[`, `}` matches `{`. Ends with `top == -1` $\to$ Balanced (`1`).
3. **Trace `"{[(])}"`:** Stack has `{`, `[`, `(`; next char `]` pops `(`, mismatch! Returns `0` (Not Balanced).

<div class="example-answer-box">
🎯 **Verified Result:** `"{[()]}"` returns `1` (Balanced); `"{[(])}"` returns `0` (Unbalanced).
</div>
</example>