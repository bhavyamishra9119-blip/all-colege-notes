### 1. Conditional Branching & Truth Value Testing

Python evaluates conditional expressions using **truthy** and **falsy** semantics.
- **Falsy Constants:** `False`, `None`, `0`, `0.0`, `""` (empty string), `[]` (empty list), `()` (empty tuple), `{}` (empty dict), `set()`.
- **Truthy Values:** Any non-zero number or non-empty sequence/collection.

### 2. Comparative Analysis: break vs continue vs pass

| Feature | `break` | `continue` | `pass` |
| :--- | :--- | :--- | :--- |
| **Action** | Terminates loop immediately | Aborts current iteration cycle | Null operation (NOP stub) |
| **Target** | First statement outside loop | Next loop cycle evaluation | Next sequential statement |
| **Loop-else Effect** | **Suppresses loop-else block!** | Loop-else executes normally | Zero effect |
| **Use Case** | Early exit upon finding item | Filtering invalid data items | Syntactic placeholder for empty code |

```python
# The for-else Search Idiom
for n in range(2, 10):
    for x in range(2, n):
        if n % x == 0:
            print(f"{n} equals {x} * {n//x}")
            break
    else:
        # Loop fell through without hitting a break!
        print(f"{n} is a prime number")
```

---

<example level="easy" title="Easy: Tracing continue and break in a Loop">
**Question:**
Predict the exact output of the following Python loop:
```python
for i in range(1, 6):
    if i == 3:
        continue
    if i == 5:
        break
    print(i, end=" ")
```

**Step-by-Step Solution:**
1. `i = 1`: neither condition holds $\to$ prints `1 `.
2. `i = 2`: neither condition holds $\to$ prints `2 `.
3. `i = 3`: `i == 3` triggers `continue`, skipping `print` and jumping to `i = 4`.
4. `i = 4`: prints `4 `.
5. `i = 5`: `i == 5` triggers `break`, terminating the loop immediately.

<div class="example-answer-box">
🎯 **Verified Result:** `1 2 4 `
</div>
</example>

<example level="medium" title="Medium: Loop-else Behavior with and without break">
**Question:**
Determine the output of the following code for `nums = [2, 4, 6]` and for `nums = [2, 3, 6]`:
```python
for item in nums:
    if item % 2 != 0:
        print("Odd found")
        break
else:
    print("All even")
```

**Step-by-Step Solution:**
1. **Case `nums = [2, 4, 6]`:** Every element is even, so `break` is never executed. The loop finishes normally and executes the `else` block, printing `All even`.
2. **Case `nums = [2, 3, 6]`:** At `item = 3`, `3 % 2 != 0` is `True`, so `"Odd found"` is printed and `break` terminates the loop, **suppressing** the `else` block.

<div class="example-answer-box">
🎯 **Verified Result:** For `[2, 4, 6]`: `All even`; for `[2, 3, 6]`: `Odd found`
</div>
</example>

<example level="hard" title="Hard: First Duplicate Finder Using Truthy/Falsy and for-else">
**Question:**
Write a concise Python function `first_duplicate(nums)` that uses truthy/falsy checking for an empty list and a `for-else` loop to return the first repeated element in `nums`, or `None` if all elements are unique. Trace it on `[4, 7, 2, 7, 9]` and `[]`.

**Step-by-Step Solution:**
1. **Implementation:**
   ```python
   def first_duplicate(nums):
       if not nums:  # Falsy check for empty list
           return None
       seen = set()
       for x in nums:
           if x in seen:
               return x
           seen.add(x)
       else:
           return None
   ```
2. **Trace on `[4, 7, 2, 7, 9]`:** `seen` becomes `{4}`, `{4, 7}`, `{4, 7, 2}`. Next `x = 7` is in `seen`, so it immediately returns `7`.
3. **Trace on `[]`:** `not nums` is `True` (empty list is falsy), returning `None`.

<div class="example-answer-box">
🎯 **Verified Result:** `first_duplicate([4, 7, 2, 7, 9]) == 7` and `first_duplicate([]) is None`
</div>
</example>