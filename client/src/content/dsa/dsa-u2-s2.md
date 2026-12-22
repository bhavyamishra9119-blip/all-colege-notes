### 1. Infix, Postfix and Prefix Notations
- **Infix:** Operator placed between operands (human standard): A + B * C
- **Postfix (Reverse Polish Notation):** Operator follows operands: A B C * +
- **Prefix (Polish Notation):** Operator precedes operands: + A * B C

### 2. Operator Precedence & Associativity
1. **Parentheses (), []:** Evaluated first
2. **Exponentiation ^:** Highest precedence, **Right-to-Left** associativity
3. **Multiplication, Division & Modulo *, /, %:** High precedence, **Left-to-Right**
4. **Addition & Subtraction +, -:** Lowest precedence, **Left-to-Right**

### 3. Algorithm: Infix to Postfix (Shunting-Yard)
1. Initialize an empty operator stack.
2. Scan infix token by token from Left to Right:
   - **Operand:** Append directly to output postfix expression.
   - **Left Parenthesis (:** Push onto stack.
   - **Right Parenthesis ):** Pop operators and append to output until ( is encountered; discard both parentheses.
   - **Operator op:** While stack is not empty and precedence(stack[top]) >= precedence(op) (strictly > if op is right-associative), pop and append to output. Push op onto stack.
3. Pop and append all remaining operators from stack to output.

### 4. Algorithm: Postfix Expression Evaluation
1. Scan postfix expression from Left to Right.
2. If token is an **operand**, push onto operand stack.
3. If token is an **operator**:
   - Pop op2 = pop() (Second operand popped first!).
   - Pop op1 = pop() (First operand popped second!).
   - Calculate result = op1 [operator] op2.
   - Push result back onto stack.
4. When scan completes, the single value remaining on the stack is the final expression value.

---

<example level="easy" title="Easy: Infix to Postfix Conversion">
**Question:**
Convert the infix expression `A + B * C - D` to Postfix (Reverse Polish Notation) using the Shunting-Yard algorithm.

**Step-by-Step Solution:**
1. `A` $\to$ output: `A`
2. `+` $\to$ stack: `[+]`
3. `B` $\to$ output: `A B`
4. `*` (higher precedence than `+`) $\to$ stack: `[+, *]`
5. `C` $\to$ output: `A B C`
6. `-` (pop `*`, then pop `+` since equal precedence Left-to-Right) $\to$ output: `A B C * +`, stack: `[-]`
7. `D` $\to$ output: `A B C * + D`
8. End of expression: pop `-` $\to$ output: `A B C * + D -`

<div class="example-answer-box">
🎯 **Verified Result:** `A B C * + D -`
</div>
</example>

<example level="medium" title="Medium: Postfix Expression Evaluation">
**Question:**
Evaluate the postfix expression `6 2 3 + - 3 8 2 / + * 2 ^` step-by-step using an operand stack.

**Step-by-Step Solution:**
1. Push `6, 2, 3` $\to$ stack: `[6, 2, 3]`
2. `+`: pop `op2 = 3`, `op1 = 2` $\to$ `2 + 3 = 5` $\to$ stack: `[6, 5]`
3. `-`: pop `op2 = 5`, `op1 = 6` $\to$ `6 - 5 = 1` $\to$ stack: `[1]`
4. Push `3, 8, 2` $\to$ stack: `[1, 3, 8, 2]`
5. `/`: pop `op2 = 2`, `op1 = 8` $\to$ `8 / 2 = 4` $\to$ stack: `[1, 3, 4]`
6. `+`: pop `op2 = 4`, `op1 = 3` $\to$ `3 + 4 = 7` $\to$ stack: `[1, 7]`
7. `*`: pop `op2 = 7`, `op1 = 1` $\to$ `1 * 7 = 7` $\to$ stack: `[7]`
8. Push `2` $\to$ stack: `[7, 2]`
9. `^`: pop `op2 = 2`, `op1 = 7` $\to$ `7 ^ 2 = 49` $\to$ stack: `[49]`

<div class="example-answer-box">
🎯 **Verified Result:** `49`
</div>
</example>

<example level="hard" title="Hard: Infix to Postfix with Right-Associative Exponentiation">
**Question:**
Convert `(A + B ^ C ^ D) * (E - F / G)` to Postfix, paying strict attention to the Right-to-Left associativity of `^`.

**Step-by-Step Solution:**
1. `(` pushes `(`, `A` outputs `A`, `+` pushes `+`, `B` outputs `B`.
2. First `^` pushes `^` (stack: `(, +, ^`). `C` outputs `C`.
3. Second `^`: because `^` is **Right-to-Left** associative, we do **not** pop the existing `^`; push `^` (stack: `(, +, ^, ^`). `D` outputs `D`.
4. `)` pops `^`, `^`, `+` and discards `(` $\to$ output so far: `A B C D ^ ^ +`.
5. `*` pushes `*`. `(` pushes `(`, `E` outputs `E`, `-` pushes `-`, `F` outputs `F`, `/` pushes `/` (higher than `-`), `G` outputs `G`.
6. `)` pops `/`, `-` and discards `(` $\to$ output: `A B C D ^ ^ + E F G / -`.
7. End of expression pops `*` $\to$ `A B C D ^ ^ + E F G / - *`.

<div class="example-answer-box">
🎯 **Verified Result:** `A B C D ^ ^ + E F G / - *`
</div>
</example>