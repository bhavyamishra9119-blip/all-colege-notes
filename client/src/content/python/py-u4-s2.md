### 1. Classes, Objects & The `self` Parameter

- **Class:** A user-defined structural blueprint bundling data attributes and operational methods.
- **Object:** A concrete heap instance of a class.
- **`self`:** An explicit first parameter in instance methods representing the calling object instance (`obj.method()` &equiv; `Class.method(obj)`).
- **Class Variables vs Instance Variables:** Class variables are defined in the class body and shared across all instances. Instance variables are bound to `self.var` inside `__init__` and are unique per object.

### 2. Magic (Dunder — double-underscore) Methods & Operator Overloading

```python
class ComplexNum:
    def __init__(self, real, imag):
        self.real = real
        self.imag = imag

    def __add__(self, other):
        # Overloads the '+' operator
        return ComplexNum(self.real + other.real, self.imag + other.imag)

    def __str__(self):
        # Overloads print() and str()
        return f"{self.real} + {self.imag}j"

c1 = ComplexNum(3, 4)
c2 = ComplexNum(1, 2)
c3 = c1 + c2  # Invokes c1.__add__(c2)
print("Resultant Sum:", c3)  # Output: 4 + 6j
```

### 3. Multiple Inheritance, MRO & The Diamond Problem

When a class inherits from multiple parents with overlapping method names, Python eliminates ambiguity using the **C3 Linearization Algorithm (Method Resolution Order - MRO)**:

```python
class A:
    def action(self): print("Base A")

class B(A):
    def action(self): print("Derived B")

class C(A):
    def action(self): print("Derived C")

class D(B, C):
    pass

d = D()
d.action()  # Prints: "Derived B" because B precedes C in declaration!
print([cls.__name__ for cls in D.__mro__])
# Output: ['D', 'B', 'C', 'A', 'object']
```

> ⚡ **KEY TAKEAWAY & BOTTOM LINE:**
> **Composition over Inheritance:** Inheritance models an "Is-A" relationship (tight coupling, fragile base class problem). Composition models a "Has-A" relationship (a class stores references to other objects, loose coupling, higher testability).

---

<example level="easy" title="Easy: Class Variables vs. Instance Variables">
**Question:**
Predict the exact output of the following Python code:
```python
class Student:
    college = "NIT"
    def __init__(self, name):
        self.name = name

s1 = Student("Riya")
s2 = Student("Kabir")
s1.college = "IIT"
print(s1.college, s2.college, Student.college)
```

**Step-by-Step Solution:**
1. `college = "NIT"` is a **class variable** shared by all instances via lookup.
2. `s1.college = "IIT"` creates a new **instance attribute** `college` on `s1` only; it does not modify `Student.college`.
3. `s2` has no instance `college` attribute, so `s2.college` falls back to `Student.college` (`"NIT"`).

<div class="example-answer-box">
🎯 **Verified Result:** `IIT NIT NIT`
</div>
</example>

<example level="medium" title="Medium: Operator Overloading with __add__ and __str__">
**Question:**
Write a `Vector2D` class that supports `+` addition via `__add__` and readable printing via `__str__` in the format `(x, y)`. Trace `print(Vector2D(2, 3) + Vector2D(4, -1))`.

**Step-by-Step Solution:**
1. **Implementation:**
   ```python
   class Vector2D:
       def __init__(self, x, y):
           self.x = x
           self.y = y

       def __add__(self, other):
           return Vector2D(self.x + other.x, self.y + other.y)

       def __str__(self):
           return f"({self.x}, {self.y})"
   ```
2. **Trace:** `Vector2D(2, 3) + Vector2D(4, -1)` invokes `__add__`, returning `Vector2D(6, 2)`. `print()` invokes `__str__()`, outputting `(6, 2)`.

<div class="example-answer-box">
🎯 **Verified Result:** `(6, 2)`
</div>
</example>

<example level="hard" title="Hard: C3 Linearization MRO in Diamond Inheritance">
**Question:**
Compute the Method Resolution Order (`D.__mro__`) and predict the output of `D().show()` for the following diamond hierarchy:
```python
class A:
    def show(self): return "A"
class B(A):
    def show(self): return "B"
class C(A):
    pass
class D(C, B):
    pass

print(D().show())
```

**Step-by-Step Solution:**
1. Compute C3 linearization bottom-up, where `L[X]` denotes the MRO list of class `X`, `merge(...)` combines parent linearizations from left to right, the **head** is a list's first element, and the **tail** is all remaining elements:
   - `L[A] = [A, object]`
   - `L[B] = [B, A, object]`
   - `L[C] = [C, A, object]`
   - `L[D] = [D] + merge([C, A, object], [B, A, object], [C, B])`
2. In `merge`: `C` is a good head $\to$ `[D, C]`. Next, `A` is in the tail of `[B, A, object]` so skip `A`; `B` is a good head $\to$ `[D, C, B]`. Then `A`, then `object`.
3. Full MRO: `[D, C, B, A, object]`.
4. `D().show()` searches `D` (not found) $\to$ `C` (not found) $\to$ `B` (found!), returning `"B"`.

<div class="example-answer-box">
🎯 **Verified Result:** `D.__mro__` is `[D, C, B, A, object]` and `D().show()` prints `B`.
</div>
</example>