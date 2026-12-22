### 1. Sequential Storage & Memory Mapping Formulas

Because physical computer RAM (Random Access Memory) is linear (one-dimensional, 1D byte-addressable memory), multi-dimensional arrays must be flattened deterministically.

Let:
- B = Base Address (memory address of the first element A[L] or A[L₁][L₂] of array A, where L is the 1D lower index bound).
- W = Width of each element in bytes (e.g., 4 bytes for int, 8 for double).
- L₁, L₂, L₃ = Lower index bounds per dimension; U₁, U₂, U₃ = Upper index bounds per dimension.
- M = (U₁ - L₁ + 1) (total rows); N = (U₂ - L₂ + 1) (total columns); P = (U₃ - L₃ + 1) (depth/planes).
- Loc(...) = Computed memory address (location) of an element, with indices i (1D or row index), j (column index), and k (depth/plane index).

#### 1D Array Addressing:
Loc(A[i]) = B + (i - L) × W

#### 2D Array Row-Major Order (RMO) — Stored Row by Row:
Loc(A[i][j]) = B + [(i - L₁) × N + (j - L₂)] × W

#### 2D Array Column-Major Order (CMO) — Stored Column by Column:
Loc(A[i][j]) = B + [(j - L₂) × M + (i - L₁)] × W

#### 3D Array Row-Major Order:
Loc(A[i][j][k]) = B + [(i - L₁) × N × P + (j - L₂) × P + (k - L₃)] × W

### 2. Sparse Matrices & Triplet Representation

A **Sparse Matrix** is a matrix where the vast majority (typically ≥ 70%) of elements are zero. Storing all M × N elements wastes massive RAM.

- **Triplet Array Representation (Coordinate List / COO):**
  - Stored as a 2D array of size (K + 1) × 3, where K is the number of non-zero elements.
  - **Row 0 (Metadata):** [Total_Rows, Total_Cols, Total_NonZeros]
  - **Rows 1 to K:** [Row_Index, Col_Index, NonZero_Value]
  - Space complexity drops from O(M × N) down to O(K).

---

<example level="easy" title="Easy: 1D Array Memory Address Calculation">
**Question:**
A 1D integer array `A[5..20]` is stored in memory starting at Base Address $B = 1000$, with each element occupying $W = 4$ bytes. Calculate the memory address `Loc(A[12])`.

**Step-by-Step Solution:**
1. Use the 1D addressing formula with $L = 5$, $i = 12$, $B = 1000$, and $W = 4$:
   $$\text{Loc}(A[i]) = B + (i - L) \times W$$
2. Substitute the values:
   $$\text{Loc}(A[12]) = 1000 + (12 - 5) \times 4 = 1000 + 7 \times 4 = 1028$$

<div class="example-answer-box">
🎯 **Verified Result:** `Loc(A[12]) = 1028`
</div>
</example>

<example level="medium" title="Medium: 2D Array Row-Major vs. Column-Major Addressing">
**Question:**
A 2D array `M[1..10][1..15]` of 4-byte integers has Base Address $B = 2000$. Calculate `Loc(M[4][7])` in:
(a) Row-Major Order (RMO), and
(b) Column-Major Order (CMO).

**Step-by-Step Solution:**
1. Identify dimensions: $M_{\text{rows}} = 10 - 1 + 1 = 10$, $N_{\text{cols}} = 15 - 1 + 1 = 15$, $L_1 = 1$, $L_2 = 1$, $W = 4$.
2. **(a) Row-Major Order:**
   $$\text{Loc}(M[4][7]) = 2000 + [(4 - 1) \times 15 + (7 - 1)] \times 4 = 2000 + [45 + 6] \times 4 = 2000 + 204 = 2204$$
3. **(b) Column-Major Order:**
   $$\text{Loc}(M[4][7]) = 2000 + [(7 - 1) \times 10 + (4 - 1)] \times 4 = 2000 + [60 + 3] \times 4 = 2000 + 252 = 2252$$

<div class="example-answer-box">
🎯 **Verified Result:** RMO = `2204`, CMO = `2252`
</div>
</example>

<example level="hard" title="Hard: Sparse Matrix Triplet Representation and Space Savings">
**Question:**
A $6 \times 8$ sparse matrix has $5$ non-zero elements: $(0,2)=9$, $(1,5)=-3$, $(3,0)=7$, $(4,7)=4$, and $(5,3)=12$.
(a) Write its complete Triplet (COO) array representation.
(b) Compute the memory saved in bytes (assuming 4 bytes per integer) compared to standard $6 \times 8$ 2D storage.

**Step-by-Step Solution:**
1. **(a) Triplet Representation** of size $(5 + 1) \times 3 = 6 \times 3$:
   - Row 0 (Metadata): `[6, 8, 5]`
   - Row 1: `[0, 2, 9]`
   - Row 2: `[1, 5, -3]`
   - Row 3: `[3, 0, 7]`
   - Row 4: `[4, 7, 4]`
   - Row 5: `[5, 3, 12]`
2. **(b) Memory Savings:**
   - Standard 2D array: $6 \times 8 \times 4 = 192\text{ bytes}$.
   - Triplet array: $6 \times 3 \times 4 = 72\text{ bytes}$.
   - Memory saved: $192 - 72 = 120\text{ bytes}$ ($62.5\%$ reduction).

<div class="example-answer-box">
🎯 **Verified Result:** $6 \times 3$ Triplet table constructed; saves $120\text{ bytes}$ ($62.5\%$).
</div>
</example>