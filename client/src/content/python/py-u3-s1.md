### 1. Internal Implementation of Lists

A Python **List** is implemented in **CPython** (the standard C-based Python implementation) as a **contiguous array of 8-byte pointers** to heap objects. To achieve amortized $O(1)$ appends (where $O(\cdot)$ denotes Big-O asymptotic time complexity and $O(1)$ means constant time independent of list length), Python uses a geometric over-allocation strategy: `allocated_slots = (newsize + (newsize >> 3) + 6) & ~3`, where `newsize` is the requested number of elements, `>> 3` is a bitwise right shift by 3 bits (integer division $\lfloor \text{newsize}/8 \rfloor$), and `& ~3` (bitwise AND with bitwise NOT of `3`) clears the lowest 2 bits to round down to a multiple of `4`.

### 2. List Slicing & Method Complexities

| Method | Time Complexity | Description & In-place Mutation |
| :--- | :---: | :--- |
| `lst.append(x)` | $O(1)$ amortized | Appends element to end of array |
| `lst.pop()` | $O(1)$ | Removes and returns last element |
| `lst.pop(0)` / `insert(0, x)` | $O(n)$ | Linear time in list length $n$ (number of elements); forces $n$ memory pointer shifts |
| `lst.remove(val)` | $O(n)$ | Linear scan; removes first occurrence or raises `ValueError` |
| `lst.sort()` | $O(n log n)$ | Linearithmic time (where $log$ is the base-2 logarithm); in-place **Timsort** (hybrid merge + insertion sort) |

```python
# Shallow Copy vs Deep Copy
import copy
orig = [[1, 2], [3, 4]]
shallow = orig.copy()        # Inner sublists share identical references!
deep = copy.deepcopy(orig)   # Completely independent recursive duplication

orig[0][0] = 999
print(shallow[0][0])         # 999 (Mutated!)
print(deep[0][0])            # 1 (Safe & untouched!)
```

---

<example level="easy" title="Easy: List Slicing and Popping">
**Question:**
Predict the exact output of the following Python list operations:
```python
nums = [10, 20, 30, 40, 50]
print(nums[1:4])
print(nums[::-1])
x = nums.pop()
print(x, nums)
```

**Step-by-Step Solution:**
1. `nums[1:4]` slices indices `1, 2, 3` (upper bound `4` excluded) $\to$ `[20, 30, 40]`.
2. `nums[::-1]` steps backwards by `-1`, reversing the list $\to$ `[50, 40, 30, 20, 10]`.
3. `nums.pop()` removes and returns the last element `50` in $O(1)$ time, leaving `nums = [10, 20, 30, 40]`.

<div class="example-answer-box">
🎯 **Verified Result:**
`[20, 30, 40]`
`[50, 40, 30, 20, 10]`
`50 [10, 20, 30, 40]`
</div>
</example>

<example level="medium" title="Medium: Time Complexity and Shallow Copy Aliasing">
**Question:**
1. Compare the time complexity of `lst.append(x)` vs. `lst.insert(0, x)` on a list of $n = 10^5$ elements.
2. Predict the output of:
```python
a = [[1, 2], [3, 4]]
b = a[:]
a[1].append(5)
print(b)
```

**Step-by-Step Solution:**
1. `lst.append(x)` is **$O(1)$ amortized** because it writes to the pre-allocated slot at the end, whereas `lst.insert(0, x)` is **$O(n)$** because all $10^5$ existing element pointers must shift right by one slot.
2. `b = a[:]` creates a **shallow copy**: `b` is a new outer list, but `b[0]` and `b[1]` still reference the same inner lists as `a[0]` and `a[1]`. Thus `a[1].append(5)` mutates `b[1]` to `[3, 4, 5]`.

<div class="example-answer-box">
🎯 **Verified Result:** `append` is $O(1)$ amortized vs. `insert(0, x)` $O(n)$; `b` prints `[[1, 2], [3, 4, 5]]`.
</div>
</example>

<example level="hard" title="Hard: CPython Geometric Over-Allocation Calculation">
**Question:**
CPython computes the new allocated pointer capacity of a growing list using:
```python
allocated = (newsize + (newsize >> 3) + 6) & ~3
```
Calculate the exact `allocated` slot count when a list grows to `newsize = 1`, `newsize = 5`, and `newsize = 9`.

**Step-by-Step Solution:**
1. Note that `& ~3` clears the lowest 2 bits, rounding down to a multiple of `4`:
   - For `newsize = 1`: `1 >> 3 = 0`, so `(1 + 0 + 6) & ~3 = 7 & ~3 = 4`.
   - For `newsize = 5`: `5 >> 3 = 0`, so `(5 + 0 + 6) & ~3 = 11 & ~3 = 8`.
   - For `newsize = 9`: `9 >> 3 = 1`, so `(9 + 1 + 6) & ~3 = 16 & ~3 = 16`.

<div class="example-answer-box">
🎯 **Verified Result:** Allocated slots are `4` (for size 1), `8` (for size 5), and `16` (for size 9).
</div>
</example>