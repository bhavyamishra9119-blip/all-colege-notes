### 1. Function Argument Mechanics

Python supports 4 primary argument configurations:
1. **Positional Arguments:** Matched left-to-right by position.
2. **Keyword Arguments:** Matched explicitly by parameter name (`func(name="Alice", age=20)`).
3. **Default Arguments:** Assigned fallbacks (`def func(a, b=10)`). *Note: Mutable default argument trap (`def f(x=[])`) causes shared state; always use `None` as sentinel!*
4. **Variable-Length Arguments:**
   - `*args`: Collects excess positional arguments into a **tuple**.
   - `**kwargs`: Collects excess keyword arguments into a **dictionary**.

### 2. The LEGB Name Resolution Protocol

When an unqualified variable is referenced inside a function, Python searches 4 concentric namespaces in strict **LEGB (Local, Enclosing, Global, Built-in)** order:
1. **L (Local):** Names assigned inside the currently executing function.
2. **E (Enclosing):** Names in local scopes of enclosing functions from inner to outer (closures).
3. **G (Global):** Names assigned at the top-level of the current module file.
4. **B (Built-in):** Pre-assigned built-ins in `builtins` module (`open`, `len`, `range`, `print`).

In Python's `datetime` formatting (`strftime` = format date/time to string; `strptime` = parse string to date/time), `%d` = 2-digit day, `%m` = 2-digit month, `%B` = full month name, `%Y` = 4-digit year, `%H` = 24-hour hour, `%M` = minute, and `%S` = second:

```python
# Date and Time Formatting Operations
from datetime import datetime, timedelta

now = datetime.now()
formatted = now.strftime("%d-%B-%Y %H:%M:%S")  # e.g., '19-September-2026 16:30:00'
parsed = datetime.strptime("19-09-2026", "%d-%m-%Y")
one_week_later = now + timedelta(days=7)       # Duration arithmetic
```

---

<example level="easy" title="Easy: Positional, Keyword, and Default Arguments">
**Question:**
Predict the exact output of the following Python code:
```python
def greet(name, msg="Welcome"):
    return f"{msg}, {name}!"

print(greet("Aarav"))
print(greet("Diya", msg="Hi"))
```

**Step-by-Step Solution:**
1. `greet("Aarav")` passes `"Aarav"` as a positional argument for `name` and uses the default `msg="Welcome"`, returning `"Welcome, Aarav!"`.
2. `greet("Diya", msg="Hi")` passes `"Diya"` positionally and overrides `msg` using a keyword argument, returning `"Hi, Diya!"`.

<div class="example-answer-box">
🎯 **Verified Result:**
`Welcome, Aarav!`
`Hi, Diya!`
</div>
</example>

<example level="medium" title="Medium: Fixing the Mutable Default Argument Trap">
**Question:**
Explain why the function below produces unexpected output when called twice, and rewrite it safely using the `None` sentinel pattern:
```python
def add_item(item, box=[]):
    box.append(item)
    return box

print(add_item(1))
print(add_item(2))
```

**Step-by-Step Solution:**
1. **Why it fails:** Default argument objects in Python are created **once** when `def` executes, not on each function call. Thus `box` shares the same list across calls, printing `[1]` then `[1, 2]`.
2. **Safe fix using `None` sentinel:**
   ```python
   def add_item(item, box=None):
       if box is None:
           box = []
       box.append(item)
       return box
   ```
   Now `add_item(1)` returns `[1]` and `add_item(2)` returns `[2]`.

<div class="example-answer-box">
🎯 **Verified Result:** Buggy output is `[1]` then `[1, 2]`; fixed version using `box=None` returns `[1]` then `[2]`.
</div>
</example>

<example level="hard" title="Hard: LEGB Scope Resolution with nonlocal">
**Question:**
Trace the LEGB namespaces and predict the exact output of the following Python script:
```python
x = "global"

def outer():
    x = "enclosing"
    def inner():
        nonlocal x
        x = "modified"
        return x
    print(inner(), x)

outer()
print(x)
```

**Step-by-Step Solution:**
1. Global `x` is bound to `"global"`.
2. Calling `outer()` creates an enclosing local `x = "enclosing"`.
3. Inside `inner()`, `nonlocal x` binds `x` to `outer`'s enclosing scope (not global). Assigning `x = "modified"` mutates `outer`'s `x` to `"modified"` and returns `"modified"`.
4. `print(inner(), x)` inside `outer()` prints `modified modified`.
5. Back at module level, global `x` was never modified, so `print(x)` prints `global`.

<div class="example-answer-box">
🎯 **Verified Result:**
`modified modified`
`global`
</div>
</example>