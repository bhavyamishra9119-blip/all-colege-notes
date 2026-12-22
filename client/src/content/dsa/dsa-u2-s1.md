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