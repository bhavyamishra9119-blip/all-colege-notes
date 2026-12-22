### 1. Variables as Named References (Pointers)

In C, a variable is a named memory box storing raw values directly. In Python, variables are **symbolic references (pointers)** bound to dynamic heap objects:

```python
a = 256
b = 256
print(a is b)        # True (Integer interning cache for range -5 to 256)
print(id(a), id(b))  # Identical memory addresses

x = [1, 2, 3]
y = x                # y points to the SAME list object in heap
y.append(4)
print(x)             # Output: [1, 2, 3, 4] (x reflects mutation!)
```

### 2. Complete 9-Tier Operator Precedence Matrix

| Rank | Operator Group | Symbols | Associativity |
| :---: | :--- | :--- | :---: |
| **1** | Parentheses & Indexing | `()`, `[]`, `{}`, calls, slicing | Left-to-Right |
| **2** | Exponentiation | `**` | **Right-to-Left** |
| **3** | Unary Operators | `+x`, `-x`, `~x` (Bitwise NOT of integer `x`: `~x = -x-1`) | Right-to-Left |
| **4** | Multiplicative | `*`, `/` (float division), `//` (floor division), `%` (modulo / remainder) | Left-to-Right |
| **5** | Additive | `+`, `-` | Left-to-Right |
| **6** | Bitwise Shifts | `<<`, `>>` | Left-to-Right |
| **7** | Bitwise Logic | `&` (AND) &rarr; `^` (XOR, Exclusive OR) &rarr; `&#124;` (OR) | Left-to-Right |
| **8** | Comparisons & Identity | `==`, `!=`, `<`, `>`, `<=`, `>=`, `is`, `in` | Left-to-Right |
| **9** | Boolean Logic | `not` &rarr; `and` &rarr; `or` (Short-circuit) | Left-to-Right |

> 💡 **TOPPER EXAM TIP & QUESTION BLUEPRINT:**
> **Why Python has no ++ or --:** Integers in Python are immutable heap objects. In-place increment would violate object immutability. Writing `++x` is parsed as two unary positives `+(+(x))`, evaluating to `x`. Always use `x += 1`.

---

<example level="easy" title="Easy: Exponentiation Associativity and Bitwise NOT">
**Question:**
Evaluate the Python expressions `2 ** 3 ** 2` and `~5` using Python's operator precedence and associativity rules.

**Step-by-Step Solution:**
1. **Exponentiation (`**`)** is **Right-to-Left** associative:
   ```python
   2 ** 3 ** 2  # parsed as 2 ** (3 ** 2) = 2 ** 9 = 512
   ```
2. **Bitwise NOT (`~x`)** obeys the two's complement identity `~x = -x - 1`:
   ```python
   ~5  # evaluates to -5 - 1 = -6
   ```

<div class="example-answer-box">
🎯 **Verified Result:** `2 ** 3 ** 2` evaluates to `512`, and `~5` evaluates to `-6`.
</div>
</example>

<example level="medium" title="Medium: List Aliasing vs. Rebinding">
**Question:**
Trace the object references in heap memory and predict the exact output of the following Python code:
```python
a = [10, 20]
b = a
b += [30]
a = a + [40]
print(a, b)
```

**Step-by-Step Solution:**
1. `a = [10, 20]` creates a list object in the heap and binds `a` to it.
2. `b = a` makes `b` point to the **same** list object.
3. `b += [30]` mutates the list **in-place**, so both `a` and `b` now refer to `[10, 20, 30]`.
4. `a = a + [40]` creates a **new** list `[10, 20, 30, 40]` and rebinds `a` to it, while `b` still points to `[10, 20, 30]`.

<div class="example-answer-box">
🎯 **Verified Result:** `[10, 20, 30, 40] [10, 20, 30]`
</div>
</example>

<example level="hard" title="Hard: Full 9-Tier Precedence and Short-Circuit Evaluation">
**Question:**
Evaluate the following Python expression step-by-step according to the 9-tier precedence table:
```python
not 0 and 5 + 3 * 2 ** 2 > 16 or 10 // 3 == 3 and 4 & 5
```

**Step-by-Step Solution:**
1. **Exponentiation (Rank 2):** `2 ** 2` $\to$ `4`.
2. **Multiplicative (Rank 4):** `3 * 4` $\to$ `12`; `10 // 3` $\to$ `3`.
3. **Additive (Rank 5):** `5 + 12` $\to$ `17`.
4. **Bitwise Logic (Rank 7):** `4 & 5` (binary literals `0b100 & 0b101`, where `0b` denotes base-2) $\to$ `4`.
5. **Comparisons (Rank 8):** `17 > 16` $\to$ `True`; `3 == 3` $\to$ `True`.
   Expression is now: `not 0 and True or True and 4`.
6. **Boolean `not` (Rank 9):** `not 0` $\to$ `True`.
7. **Boolean `and` (Rank 9):** `True and True` $\to$ `True`.
8. **Boolean `or` (Rank 9, short-circuit):** `True or (True and 4)` short-circuits on the left `True` and immediately returns `True`.

<div class="example-answer-box">
🎯 **Verified Result:** `True`
</div>
</example>