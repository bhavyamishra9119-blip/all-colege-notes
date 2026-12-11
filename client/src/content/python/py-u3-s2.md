### 1. Tuples vs Lists (12-Point Comparative Matrix)

- **Immutability:** Tuples cannot be modified in-place; provides read-only data integrity.
- **Memory Optimization:** Sized precisely to element count with zero spare capacity overhead.
- **Hashability:** Tuples can serve as dictionary keys and set elements if all contained items are immutable.
- **Single-Element Trap:** `t = (5)` is an `int`. Must write `t = (5,)` with trailing comma!

### 2. Dictionaries & Hash Table Architecture

Dictionaries store associative `{key: value}` pairs. In modern Python (3.7+), dicts maintain **insertion order** via a two-array architecture: a sparse hash index table referencing a dense array of entries.

| Key Property | Academic Rule & University Justification |
| :--- | :--- |
| **1. Must be Hashable** | Keys must implement `__hash__()` and `__eq__()`. Immutable types (`str`, `int`, `tuple`) are hashable. Mutable types (`list`, `dict`, `set`) raise `TypeError: unhashable type`. |
| **2. Keys Must be Unique** | Duplicate keys cannot exist; assigning to an existing key silently overwrites the previous value. |

```python
# Dictionary Comprehension & Safe Lookup
students = {"Bhavya": 98, "Aarav": 85, "Diya": 92}
distinction = {k: v for k, v in students.items() if v >= 90}
print(distinction)  # {'Bhavya': 98, 'Diya': 92}

# Safe lookup prevents KeyError crashes
score = students.get("Karan", 0)  # Returns 0 default instead of crashing!
```

---

<example level="easy" title="Easy: Single-Element Tuple Trap and Hashable Keys">
**Question:**
Determine the types of `t1 = (42)` and `t2 = (42,)` in Python, and explain why `{[1, 2]: "val"}` raises a `TypeError`.

**Step-by-Step Solution:**
1. `t1 = (42)` has no trailing comma, so Python treats parentheses as grouping; `type(t1)` is `int`.
2. `t2 = (42,)` includes a trailing comma, creating a 1-element `tuple`; `type(t2)` is `tuple`.
3. `{[1, 2]: "val"}` raises `TypeError: unhashable type: 'list'` because `list` is mutable and does not implement `__hash__()`.

<div class="example-answer-box">
🎯 **Verified Result:** `type(t1)` is `int`, `type(t2)` is `tuple`, and `[1, 2]` cannot be a dict key because lists are unhashable.
</div>
</example>

<example level="medium" title="Medium: Dictionary Comprehension and Safe Lookup">
**Question:**
Given `scores = {"A": 78, "B": 91, "C": 85, "D": 94}`, write a dictionary comprehension to extract entries with score $\ge 85$, and safely retrieve the score for `"E"` with a default value of `-1`.

**Step-by-Step Solution:**
1. Filter using a dictionary comprehension:
   ```python
   top = {k: v for k, v in scores.items() if v >= 85}
   # Result: {'B': 91, 'C': 85, 'D': 94}
   ```
2. Use `.get()` to avoid a `KeyError`:
   ```python
   e_score = scores.get("E", -1)
   # Result: -1
   ```

<div class="example-answer-box">
🎯 **Verified Result:** `top == {'B': 91, 'C': 85, 'D': 94}` and `e_score == -1`
</div>
</example>

<example level="hard" title="Hard: Tuple Hashability and Key Uniqueness">
**Question:**
1. Which of `k1 = (1, "a", (2, 3))` and `k2 = (1, "a", [2, 3])` can be used as a dictionary key, and why?
2. Predict the output of:
```python
d = {(1, 2): "first"}
d[(1, 2)] = "second"
print(len(d), d[(1, 2)])
```

**Step-by-Step Solution:**
1. `k1` is hashable because all its nested elements (`int`, `str`, `tuple` of `int`s) are immutable. `k2` raises `TypeError: unhashable type: 'list'` because it contains a mutable `list`.
2. Dictionary keys are unique; assigning `d[(1, 2)] = "second"` overwrites `"first"` in-place, so `len(d)` remains `1` and `d[(1, 2)]` is `"second"`.

<div class="example-answer-box">
🎯 **Verified Result:** `k1` is hashable, `k2` is unhashable; code outputs `1 second`.
</div>
</example>