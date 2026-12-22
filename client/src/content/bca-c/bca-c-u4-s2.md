# Structures and Unions (Nested Structures, Arrays, Functions & Pointer Handling)
> 🟢 **BCA UNIT–IV • SECTION 2** | **Syllabus:** Definition and use of structures, accessing members, nested structures, arrays of structures, structures with functions, unions, and pointer-based structure handling.

---

## 1. Structures (`struct`): Definition & Member Access
- **Definition:** A **structure (`struct`)** is a user-defined composite data type that groups heterogeneous variables under one unified record name.
- **Accessing Members:**
  - Direct variable (`s1`): **Dot Operator (`.`)** $\to$ `s1.roll = 101;`
  - Structure pointer (`ptr`): **Arrow Operator (`->`)** $\to$ `ptr->roll = 101;` (equivalent to `(*ptr).roll`).
- **Nested Structures:** Embedding one structure inside another (e.g., `struct Date doj;` — Date of Joining — inside `struct Employee`, accessed via `emp.doj.year`).
- **Arrays of Structures:** Storing $N$ (a fixed count of) structured records contiguously (`struct Student cls[60];`).
- **Structures with Functions:**
  - **By Value (`fn(s1)`):** Copies every field; changes inside `fn` do not alter `s1`.
  - **By Pointer (`fn(&s1)`):** Passes only address; fast and updates `s1` via `ptr->marks`.
  - **Returning Structure / Pointer:** Functions can return either a `struct` copy or a valid `struct *` pointer.

---

## 2. Unions (`union`) & Structure vs Union

| Comparison Point | Structure (`struct`) | Union (`union`) |
| :--- | :--- | :--- |
| **Memory Allocation** | Separate block for **every** member. | Single shared block for **all** members. |
| **Total Size** | $\ge \sum \text{sizeof(members)}$ (where $\sum$ denotes the sum of all member sizes, plus alignment padding) | Equal to **largest member** (`max(sizes)`). |
| **Active Members** | **All** members can hold valid data simultaneously. | Only **one** member holds valid data at a time. |
| **Initialization** | All members initialized together. | Only the **first** member initialized at declaration. |
| **Best Use Case** | Multi-field records (`Student`, `Book`). | Hardware registers, memory-constrained variant types. |

<div class="visual-enrichment-card">
  <div class="visual-card-header">📐 STRUCTURE VS UNION MEMORY LAYOUT</div>
  <div class="visual-diagram-container">
    <svg width="100%" viewBox="0 0 680 145" xmlns="http://www.w3.org/2000/svg">
      <rect width="680" height="145" rx="10" fill="#0b1220" stroke="#1e293b" stroke-width="1.5"/>
      <text x="170" y="26" text-anchor="middle" fill="#38bdf8" font-size="12" font-weight="700">struct Data (Separate Memory)</text>
      <rect x="45" y="42" width="80" height="44" fill="#0f172a" stroke="#38bdf8" stroke-width="1.8"/>
      <text x="85" y="68" text-anchor="middle" fill="#f8fafc" font-size="11">int i (4B)</text>
      <rect x="125" y="42" width="90" height="44" fill="#0f172a" stroke="#22c55e" stroke-width="1.8"/>
      <text x="170" y="68" text-anchor="middle" fill="#f8fafc" font-size="11">float f (4B)</text>
      <rect x="215" y="42" width="75" height="44" fill="#0f172a" stroke="#f59e0b" stroke-width="1.8"/>
      <text x="252" y="68" text-anchor="middle" fill="#f8fafc" font-size="11">char c (1B)</text>

      <text x="510" y="26" text-anchor="middle" fill="#ec4899" font-size="12" font-weight="700">union Data (Shared 4B Max)</text>
      <rect x="405" y="42" width="210" height="58" rx="6" fill="#0f172a" stroke="#ec4899" stroke-width="2"/>
      <text x="510" y="64" text-anchor="middle" fill="#f9a8d4" font-size="11" font-weight="700">i (4B) / f (4B) / c (1B)</text>
      <text x="510" y="84" text-anchor="middle" fill="#94a3b8" font-size="10">All members overlap at offset 0</text>
    </svg>
  </div>
</div>

---

### 📝 Graded Worked Examples (Unit IV — Section 2)

<example level="easy" title="Easy: Union Shared Memory Overwrite Behavior">
**Question:**
Write a C program using `union Value { int i; float f; };` showing how writing `v.f` overwrites `v.i`.

**Step-by-Step Solution:**
```c
#include <stdio.h>

union Value {
    int i;
    float f;
};

int main() {
    union Value v;
    v.i = 65;
    printf("v.i = %d\n", v.i);
    v.f = 9.5f; // Overwrites shared 4-byte block
    printf("v.f = %.1f\n", v.f);
    return 0;
}
```

<div class="example-answer-box">
🎯 **Verified Result:** Prints **`v.i = 65`** then **`v.f = 9.5`**; union occupies only $4$ bytes.
</div>
</example>

<example level="medium" title="Medium: Nested Structure &amp; Pointer-Based Access (-&gt;)">
**Question:**
Define a nested structure `Employee` with `id`, `name`, and `struct Date { int d, m, y; } doj;`. Pass `&emp` to `updateYear(struct Employee *p, int yr)` and update `doj.y`.

**Step-by-Step Solution:**
```c
#include <stdio.h>

struct Date { int d, m, y; };
struct Employee {
    int id;
    char name[30];
    struct Date doj;
};

void updateYear(struct Employee *p, int yr) {
    p->doj.y = yr; // Arrow for pointer, dot for nested struct
}

int main() {
    struct Employee emp = {101, "Riya", {12, 7, 2024}};
    updateYear(&emp, 2026);
    printf("%s DOJ: %02d-%02d-%d\n", emp.name, emp.doj.d, emp.doj.m, emp.doj.y);
    return 0;
}
```

<div class="example-answer-box">
🎯 **Verified Result:** Output is **`Riya DOJ: 12-07-2026`**.
</div>
</example>

<example level="hard" title="Hard: Array of Structures Passed to a Function via Pointer">
**Question:**
Write `struct Student* findTopper(struct Student *s, int n)` to return a pointer to the student with maximum marks from an array of structures.

**Step-by-Step Solution:**
```c
#include <stdio.h>

struct Student {
    int roll;
    char name[30];
    float marks;
};

struct Student* findTopper(struct Student *s, int n) {
    struct Student *top = s;
    for (int i = 1; i < n; i++) {
        if ((s + i)->marks > top->marks) top = s + i;
    }
    return top;
}

int main() {
    struct Student cls[3] = {
        {1, "Aman", 78.5f},
        {2, "Neha", 94.0f},
        {3, "Kabir", 86.0f}
    };
    struct Student *t = findTopper(cls, 3);
    printf("Topper: %s (Roll %d) = %.1f\n", t->name, t->roll, t->marks);
    return 0;
}
```

<div class="example-answer-box">
🎯 **Verified Result:** Prints **`Topper: Neha (Roll 2) = 94.0`** in $O(n)$ (Big-O linear time for $n$ records) without copying structs.
</div>
</example>
