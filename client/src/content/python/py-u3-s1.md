### Unit-3 Topic Overview

```mermaid
flowchart LR
  U3["Unit 3: Python Lists, Tuples and Dictionaries"]
  M1["1. Python Lists: Dynamic Arrays"]
  M2["2. Tuples and Dictionaries"]

  S1A["Contiguous Pointer Array"]
  S1B["Geometric Over-Allocation"]
  S1C["Indexing, Slicing and Time Complexity"]
  S1D["Shallow Copy vs Deep Copy"]

  S2A["Tuple Immutability and Trailing Comma"]
  S2B["Packing and Unpacking"]
  S2C["Dict Hash Table and Unique Keys"]
  S2D["Safe .get Lookup and Comprehensions"]

  U3 --> M1
  U3 --> M2

  M1 --> S1A
  M1 --> S1B
  M1 --> S1C
  M1 --> S1D

  M2 --> S2A
  M2 --> S2B
  M2 --> S2C
  M2 --> S2D

  style U3 fill:#1e3a8a,stroke:#60a5fa,stroke-width:2.5px,color:#ffffff
  style M1 fill:#4338ca,stroke:#818cf8,stroke-width:2px,color:#ffffff
  style M2 fill:#0f766e,stroke:#2dd4bf,stroke-width:2px,color:#ffffff
  style S1A fill:#eef2ff,stroke:#6366f1,stroke-width:1.5px,color:#1e1b4b
  style S1B fill:#eef2ff,stroke:#6366f1,stroke-width:1.5px,color:#1e1b4b
  style S1C fill:#eef2ff,stroke:#6366f1,stroke-width:1.5px,color:#1e1b4b
  style S1D fill:#eef2ff,stroke:#6366f1,stroke-width:1.5px,color:#1e1b4b
  style S2A fill:#f0fdfa,stroke:#14b8a6,stroke-width:1.5px,color:#134e4a
  style S2B fill:#f0fdfa,stroke:#14b8a6,stroke-width:1.5px,color:#134e4a
  style S2C fill:#f0fdfa,stroke:#14b8a6,stroke-width:1.5px,color:#134e4a
  style S2D fill:#f0fdfa,stroke:#14b8a6,stroke-width:1.5px,color:#134e4a
```

---

### 1. Internal Implementation of Lists

- **Contiguous Pointer Array:** In **CPython** (the standard C-based Python implementation), a **List** is stored as a contiguous array of 8-byte pointers referencing objects on the heap.
- **Geometric Over-Allocation:** To keep appends $O(1)$ amortized (where $O(\cdot)$ denotes Big-O asymptotic time complexity and $O(1)$ is constant time), CPython pre-allocates extra slots using `allocated_slots = (newsize + (newsize >> 3) + 6) & ~3`:
  - `newsize`: requested number of elements.
  - `>> 3`: bitwise right shift by 3 bits (integer division $\lfloor \text{newsize}/8 \rfloor$).
  - `& ~3`: bitwise AND with bitwise NOT of `3`, clearing the lowest 2 bits to round down to a multiple of `4`.

### 2. List Slicing & Method Complexities

| Method | Time Complexity | Description & In-place Mutation |
| :--- | :---: | :--- |
| `lst.append(x)` | $O(1)$ amortized | Appends element to end of array |
| `lst.pop()` | $O(1)$ | Removes and returns last element |
| `lst.pop(0)` / `insert(0, x)` | $O(n)$ | Linear time in list length $n$ (number of elements); forces $n$ memory pointer shifts |
| `lst.remove(val)` | $O(n)$ | Linear scan; removes first occurrence or raises `ValueError` |
| `lst.sort()` | $O(n \log n)$ | Linearithmic time (where $\log$ is the base-2 logarithm); in-place **Timsort** (hybrid merge + insertion sort) |

- **Shallow Copy (`.copy()` or `[:]`):** Creates a new outer list, but inner nested objects still point to the original heap references.
- **Deep Copy (`copy.deepcopy()`):** Recursively duplicates all nested objects so mutations never leak between copies.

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