export default {
  "py-u1-s1": [
    {
      id: "py-u1-s1-q1",
      level: "easy",
      marks: "1M",
      q: "Distinguish between a **program** and an **algorithm** in one concise statement.",
      ans: "An **algorithm** is a finite, unambiguous, step-by-step logical procedure that takes defined inputs and produces a well-defined output in finite time (language-independent). A **program** is the concrete implementation of one or more algorithms written in a specific programming language (e.g., Python or C) for execution by a computer."
    },
    {
      id: "py-u1-s1-q2",
      level: "easy",
      marks: "2M",
      q: "Classify **Machine Code (1GL)**, **Assembly (2GL)**, **C (3GL)**, and **Python (4GL)** based on their translation mechanism and portability.",
      ans: "1. **Machine Code (1GL):** Binary `0`s and `1`s executed directly by CPU microcode; zero portability across architectures.\n2. **Assembly (2GL):** Low-level mnemonics (`MOV`, `ADD`) translated into machine code by an **Assembler**; low portability (CPU-specific).\n3. **C (3GL):** High-level language translated Ahead-Of-Time (AOT) into native machine code by a **Compiler**; source-portable (must recompile per OS/CPU).\n4. **Python (4GL):** Very high-level language compiled to platform-independent **Bytecode** and executed by the **Python Virtual Machine (PVM)**; 100% portable across platforms with a PVM."
    },
    {
      id: "py-u1-s1-q3",
      level: "easy",
      marks: "2M",
      q: "What is the purpose of `.pyc` files stored inside the `__pycache__` directory in CPython?",
      ans: "CPython compiles `.py` source files into platform-independent **bytecode** and caches it as `.pyc` files inside `__pycache__/`. On subsequent runs, if the source `.py` file has not been modified (verified via timestamp/hash in the `.pyc` header), CPython skips parsing and compilation and loads the cached bytecode directly into the PVM, reducing startup time."
    },
    {
      id: "py-u1-s1-q4",
      level: "easy",
      marks: "2M",
      q: "Why is Python called a **two-tier hybrid** language rather than purely interpreted?",
      ans: "Python is not purely interpreted from raw source text line-by-line. Instead, CPython first **compiles** the entire `.py` source file into an Abstract Syntax Tree (AST) and then into intermediate **bytecode** (`.pyc`). Second, the **Python Virtual Machine (PVM)** **interprets** those bytecode instructions at runtime. This hybrid design combines bytecode speed with VM portability."
    },
    {
      id: "py-u1-s1-q5",
      level: "medium",
      marks: "4M",
      q: "Trace the complete CPython execution pipeline when running `python app.py` for the first time versus the second time (when `app.py` is unmodified vs. modified).",
      ans: "**First run:**\n1. CPython reads `app.py` and parses it into an **Abstract Syntax Tree (AST)**.\n2. The CPython compiler translates the AST into intermediate **Bytecode** and writes `__pycache__/app.cpython-3xx.pyc` containing a metadata header (magic number, timestamp/hash).\n3. The **PVM** loops through the bytecode instructions and maps them to native C/OS calls.\n\n**Second run (unmodified `app.py`):**\n- CPython compares `app.py`'s metadata against the `.pyc` header. Since they match, AST parsing and compilation are skipped, and the PVM executes the cached bytecode directly.\n\n**Second run (modified `app.py`):**\n- The header mismatch invalidates the cache, so CPython recompiles `app.py`, updates the `.pyc` file, and then executes the new bytecode in the PVM."
    },
    {
      id: "py-u1-s1-q6",
      level: "medium",
      marks: "4M",
      q: "Explain how Python enforces code blocks using **indentation** instead of curly braces `{}` and state what happens if indentation is inconsistent within the same block.",
      ans: "Python uses leading whitespace (spaces or tabs, PEP 8 recommends **4 spaces per level**) to define lexical scope for blocks such as `if`, `for`, `def`, and `class`.\n1. During lexical analysis, CPython emits `INDENT` and `DEDENT` tokens whenever the indentation level increases or decreases.\n2. If indentation is inconsistent within the same block (e.g., mixing 4 spaces and 2 spaces, or missing indentation after `:`), CPython raises an `IndentationError` (or `TabError` if tabs and spaces are mixed) **at compile time** before any bytecode runs."
    },
    {
      id: "py-u1-s1-q7",
      level: "medium",
      marks: "4M",
      q: "Compare **Ahead-Of-Time (AOT) compilation** (C/C++) with **Bytecode + PVM execution** (Python) on execution speed, startup overhead, and binary distribution.",
      ans: "1. **Execution Speed:** C/C++ compiles directly to native CPU instructions, achieving maximum raw speed. Python bytecode is interpreted by the PVM loop, which adds instruction-dispatch overhead.\n2. **Startup / Build Overhead:** C/C++ requires an explicit build/link step before running. Python compiles to bytecode on the fly (cached in `.pyc`) with no separate manual build step.\n3. **Distribution & Portability:** A compiled C binary only runs on the target OS/ISA (e.g., Windows x86_64). Python `.py` / `.pyc` bytecode is platform-independent and runs anywhere a compatible Python interpreter (PVM) is installed."
    },
    {
      id: "py-u1-s1-q8",
      level: "medium",
      marks: "2M",
      q: "State three core principles from **PEP 20 (The Zen of Python)** and explain how Python's syntax reflects them.",
      ans: "1. **\"Readability counts\"**: Enforced via mandatory indentation and English-like keywords (`and`, `or`, `not`, `in`, `is`).\n2. **\"Explicit is better than implicit\"**: E.g., explicit `self` parameter in instance methods and explicit imports.\n3. **\"Simple is better than complex\"**: Minimal boilerplate (no mandatory `main()` or semicolons) and built-in high-level types like `list` and `dict`."
    },
    {
      id: "py-u1-s1-q9",
      level: "hard",
      marks: "6M",
      q: "A student claims: *\"Because Python is interpreted, syntax errors are only detected when execution reaches the faulty line.\"* Disprove this using CPython's architecture and predict the exact behavior of the two snippets below:\n```python\n# Snippet A\nprint(\"Hello\")\nif 5 > 2\n    print(\"Yes\")\n```\n```python\n# Snippet B\nprint(\"Hello\")\nprint(10 / 0)\n```",
      ans: "**Disproof:** Before the PVM executes a single instruction, CPython's compiler must tokenize and parse the **entire** `.py` file into an AST and compile it to bytecode. Any `SyntaxError` anywhere in the file aborts compilation before execution begins.\n\n**Snippet A Behavior:**\n- Line 2 (`if 5 > 2`) is missing a colon `:`. Compilation fails with `SyntaxError: expected ':'`.\n- **Nothing is printed**—not even `\"Hello\"` from line 1—because the PVM never starts.\n\n**Snippet B Behavior:**\n- Syntax is completely valid, so CPython compiles the file into bytecode and starts the PVM.\n- Line 1 executes and prints `Hello`.\n- Line 2 raises a **runtime exception** `ZeroDivisionError: division by zero` during PVM execution."
    },
    {
      id: "py-u1-s1-q10",
      level: "hard",
      marks: "4M",
      q: "If you import a module `mymod.py` in Python, a `.pyc` file is created in `__pycache__`, whereas running `python main.py` directly does not always create `main.cpython-*.pyc`. Explain why, and state what happens if you delete `mymod.py` while keeping `mymod.cpython-311.pyc` inside `__pycache__` (or moving it to the folder root as `mymod.pyc`).",
      ans: "1. **Why `.pyc` is created on `import`:** Top-level scripts executed directly (`python main.py`) are typically run once per invocation, so CPython skips writing `.pyc` to disk for `__main__` to avoid unnecessary I/O. Imported modules are expected to be reused across runs, so CPython caches their bytecode in `__pycache__`.\n2. **Deleting `.py` and keeping `.pyc`:**\n   - If `mymod.pyc` is placed at the package/directory root (not just `__pycache__`), Python can still import and execute `mymod` using the bytecode alone without the `.py` source.\n   - If it remains only inside `__pycache__/` without a matching `.py` source, standard `import mymod` ignores `__pycache__` and raises `ModuleNotFoundError`."
    },
    {
      id: "py-u1-s1-q11",
      level: "hard",
      marks: "4M",
      q: "Design a finite, unambiguous **algorithm** (in structured steps, not Python code) to check whether a given positive integer $N \\ge 2$ is prime, and verify the 5 essential properties of an algorithm on your design.",
      ans: "**Algorithm `IsPrime(N)`:**\n1. **Input:** Integer $N \\ge 2$.\n2. Set `d = 2`.\n3. While `d * d <= N`:\n   - If `N mod d == 0`, output `\"Not Prime\"` and **stop**.\n   - Increment `d = d + 1`.\n4. Output `\"Prime\"` and **stop**.\n\n**Verification of 5 Algorithm Properties:**\n- **Input:** Accepts well-defined integer $N \\ge 2$.\n- **Output:** Produces exact result (`\"Prime\"` or `\"Not Prime\"`).\n- **Definiteness:** Every step (`d * d <= N`, `N mod d == 0`) is unambiguous.\n- **Finiteness:** `d` starts at `2` and increments by `1`; loop terminates in at most $\\lfloor\\sqrt{N}\\rfloor$ steps.\n- **Effectiveness:** Uses only basic arithmetic and comparison operations."
    }
  ],

  "py-u1-s2": [
    {
      id: "py-u1-s2-q1",
      level: "easy",
      marks: "1M",
      q: "How does Python's **variable reference model** differ from C's memory-box model?",
      ans: "In C, a variable is a fixed-size named memory box that stores a raw value directly at a compile-time address. In Python, a variable is a **symbolic name (reference/pointer)** bound to a dynamically typed object allocated on the **heap**; reassigning a variable simply rebinds the name to a different heap object."
    },
    {
      id: "py-u1-s2-q2",
      level: "easy",
      marks: "2M",
      q: "Evaluate the following Python expressions and state the rule used for each:\n1. `2 ** 3 ** 2`\n2. `~7`\n3. `-7 // 2`",
      ans: "1. `2 ** 3 ** 2`: Exponentiation `**` is **Right-to-Left** associative $\\to 2^{(3^2)} = 2^9 = 512$.\n2. `~7`: Bitwise NOT obeys `~x = -x - 1` $\\to -7 - 1 = -8$.\n3. `-7 // 2`: Floor division rounds toward $-\\infty$ ($\\lfloor -3.5 \\rfloor$) $\\to -4$."
    },
    {
      id: "py-u1-s2-q3",
      level: "easy",
      marks: "2M",
      q: "Why does Python not support `++x` or `x--` increment/decrement operators? What does `++x` actually evaluate to when `x = 5`?",
      ans: "Integers in Python are **immutable** heap objects, so an in-place increment on the integer object itself would violate immutability (unlike C where memory is mutated in-place). Writing `++x` is parsed as two unary positive operators `+(+(x))`, which evaluates to `5` without changing `x`. Always use `x += 1`."
    },
    {
      id: "py-u1-s2-q4",
      level: "easy",
      marks: "2M",
      q: "Distinguish between `==` and `is` operators in Python with a short example.",
      ans: "- `==` tests **value equality** (whether two objects have the same content, calling `__eq__`).\n- `is` tests **object identity** (whether two references point to the exact same object in heap memory, i.e., `id(a) == id(b)`).\n\nExample:\n```python\na = [1, 2]\nb = [1, 2]\nprint(a == b)  # True (same values)\nprint(a is b)  # False (two distinct list objects in heap)\n```"
    },
    {
      id: "py-u1-s2-q5",
      level: "medium",
      marks: "4M",
      q: "Predict the exact output and explain CPython's **integer interning** behavior:\n```python\na = 256\nb = 256\nc = 257\nd = 257\nprint(a is b)\nprint(c is d)\n```",
      ans: "CPython pre-allocates and interns small integers in the range **`-5` to `256`** at startup.\n1. `a = 256` and `b = 256` both bind to the **same cached integer object** `256`, so `a is b` is `True`.\n2. `257` is outside `[-5, 256]`. When evaluated separately (e.g., in interactive mode or separate code objects), `c` and `d` may reference distinct `257` objects, making `c is d` `False` (note: within a single compiled module block, CPython's peephole/constant folding *can* reuse constants, so `is` should **never** be used for numeric equality—always use `==`)."
    },
    {
      id: "py-u1-s2-q6",
      level: "medium",
      marks: "4M",
      q: "Trace the heap references and predict the exact output of:\n```python\na = [10, 20]\nb = a\nb += [30]\na = a + [40]\nprint(a, b)\n```",
      ans: "1. `a = [10, 20]` creates list $L_1 = [10, 20]$ and binds `a` to $L_1$.\n2. `b = a` aliases `b` to the **same** object $L_1$.\n3. `b += [30]` invokes list `__iadd__`, mutating $L_1$ **in-place** to `[10, 20, 30]`. Both `a` and `b` still point to $L_1$.\n4. `a = a + [40]` creates a **new** list $L_2 = [10, 20, 30, 40]$ and rebinds `a` to $L_2$, while `b` remains bound to $L_1$.\n\n**Verified Output:** `[10, 20, 30, 40] [10, 20, 30]`"
    },
    {
      id: "py-u1-s2-q7",
      level: "medium",
      marks: "2M",
      q: "Which of the following are **invalid** Python identifiers and why?\n`total_1`, `1total`, `_temp`, `class`, `user-name`",
      ans: "- `total_1`: **Valid** (letters, digits, underscore; starts with letter).\n- `1total`: **Invalid** (identifiers cannot start with a digit).\n- `_temp`: **Valid** (can start with an underscore).\n- `class`: **Invalid** (`class` is a reserved Python keyword).\n- `user-name`: **Invalid** (hyphen `-` is the subtraction operator, not allowed in identifiers)."
    },
    {
      id: "py-u1-s2-q8",
      level: "medium",
      marks: "4M",
      q: "Predict the exact output of the following formatted I/O snippet:\n```python\nname, score = \"Ananya\", 94.5678\nprint(name, score, sep=\" | \", end=\"!\\n\")\nprint(f\"{name:<8}:{score:06.2f}\")\n```",
      ans: "1. First `print`: `sep=\" | \"` joins arguments with ` | ` and `end=\"!\\n\"` appends `!` followed by a newline $\\to$ `Ananya | 94.5678!`.\n2. Second `print` (f-string): `{name:<8}` left-aligns `Ananya` in width 8 (`Ananya  `), and `{score:06.2f}` formats `94.5678` to 2 decimal places in a 6-character zero-padded field (`094.57`) $\\to$ `Ananya  :094.57`.\n\n**Verified Output:**\n```\nAnanya | 94.5678!\nAnanya  :094.57\n```"
    },
    {
      id: "py-u1-s2-q9",
      level: "hard",
      marks: "6M",
      q: "Evaluate the following expression step-by-step using Python's **9-tier operator precedence** and **short-circuit** rules:\n```python\nnot 0 and 5 + 3 * 2 ** 2 > 16 or 10 // 3 == 3 and 4 & 5\n```",
      ans: "1. **Rank 2 (`**`):** `2 ** 2` $\\to 4$.\n2. **Rank 4 (`*`, `//`):** `3 * 4` $\\to 12$; `10 // 3` $\\to 3$.\n3. **Rank 5 (`+`):** `5 + 12` $\\to 17$.\n4. **Rank 7 (`&`):** `4 & 5` (`0b100 & 0b101`) $\\to 4$.\n5. **Rank 8 (`>`, `==`):** `17 > 16` $\\to$ `True`; `3 == 3` $\\to$ `True`.\n   Expression becomes: `not 0 and True or True and 4`.\n6. **Rank 9 (`not`):** `not 0` $\\to$ `True`.\n7. **Rank 9 (`and`):** `True and True` $\\to$ `True`.\n8. **Rank 9 (`or`, short-circuit):** `True or (True and 4)` short-circuits because the left operand of `or` is `True`, immediately returning **`True`**."
    },
    {
      id: "py-u1-s2-q10",
      level: "hard",
      marks: "4M",
      q: "Predict the exact output of these **short-circuit** and **chained comparison** expressions:\n```python\nprint(0 or \"Python\" and 42)\nprint(\"\" and \"Hello\" or [])\nx = 5\nprint(1 < x < 10 == 10)\n```",
      ans: "1. `0 or \"Python\" and 42`: `and` has higher precedence than `or`. `\"Python\" and 42` evaluates `\"Python\"` (truthy) and returns `42`. Then `0 or 42` evaluates `0` (falsy) and returns **`42`**.\n2. `\"\" and \"Hello\" or []`: `\"\" and \"Hello\"` short-circuits on falsy `\"\"` and returns `\"\"`. Then `\"\" or []` evaluates `\"\"` (falsy) and returns **`[]`**.\n3. `1 < x < 10 == 10`: Python chains comparisons as `(1 < x) and (x < 10) and (10 == 10)` $\\to$ `True and True and True` $\\to$ **`True`**."
    },
    {
      id: "py-u1-s2-q11",
      level: "hard",
      marks: "4M",
      q: "Evaluate the bitwise expression `(12 >> 2) ^ (~3 & 7) | (1 << 2)` showing binary representations at each step.",
      ans: "1. `12 >> 2`: `0b1100 >> 2` $= 0b0011 = 3$.\n2. `~3`: `-3 - 1 = -4`. In 8-bit two's complement, `-4` is `...11111100`, and `7` is `0b00000111`.\n   `~3 & 7` $= \\text{...}11111100 \\text{ \\& } 00000111 = 0b0100 = 4$.\n3. `1 << 2`: `0b0001 << 2` $= 0b0100 = 4$.\n4. Precedence: `^` (XOR) runs before `|` (OR):\n   - `3 ^ 4` $= 0b011 \\oplus 0b100 = 0b111 = 7$.\n   - `7 | 4` $= 0b111 \\mid 0b100 = 0b111 = 7$.\n\n**Verified Result:** `7`"
    }
  ],

  "py-u2-s1": [
    {
      id: "py-u2-s1-q1",
      level: "easy",
      marks: "1M",
      q: "List all **falsy** built-in constants/empty values in Python.",
      ans: "The falsy values in Python are: `False`, `None`, numeric zeros (`0`, `0.0`, `0j`), and empty sequences/collections: `\"\"` (empty string), `[]` (empty list), `()` (empty tuple), `{}` (empty dict), and `set()` (empty set)."
    },
    {
      id: "py-u2-s1-q2",
      level: "easy",
      marks: "2M",
      q: "Predict the exact output of the following loop:\n```python\nfor i in range(1, 6):\n    if i == 3:\n        continue\n    if i == 5:\n        break\n    print(i, end=\" \")\n```",
      ans: "1. `i = 1`: prints `1 `.\n2. `i = 2`: prints `2 `.\n3. `i = 3`: `continue` skips `print` and jumps to `i = 4`.\n4. `i = 4`: prints `4 `.\n5. `i = 5`: `break` exits the loop immediately.\n\n**Verified Output:** `1 2 4 `"
    },
    {
      id: "py-u2-s1-q3",
      level: "easy",
      marks: "2M",
      q: "What is the role of the `pass` statement in Python, and how does it differ from `continue`?",
      ans: "- `pass` is a **null operation (NOP)** syntactic placeholder used where a statement is required by grammar (e.g., an empty function, class, or `if` branch) and does nothing at runtime.\n- `continue` is a loop-control statement that **aborts the current iteration** and jumps to the next iteration of the enclosing loop."
    },
    {
      id: "py-u2-s1-q4",
      level: "easy",
      marks: "2M",
      q: "What sequence of numbers does `range(10, 2, -3)` generate? Verify how `range(start, stop, step)` treats the `stop` bound.",
      ans: "`range(start, stop, step)` includes `start` and excludes `stop`.\nStarting at `10` and stepping by `-3` while `> 2`:\n- `10`\n- `10 - 3 = 7`\n- `7 - 3 = 4`\n- Next would be `1` (which is $\\le 2$), so it stops.\n\n**Verified Result:** `10, 7, 4`"
    },
    {
      id: "py-u2-s1-q5",
      level: "medium",
      marks: "4M",
      q: "Determine the output of the following `for-else` code for (a) `nums = [2, 4, 6]` and (b) `nums = [2, 3, 6]`:\n```python\nfor item in nums:\n    if item % 2 != 0:\n        print(\"Odd found\")\n        break\nelse:\n    print(\"All even\")\n```",
      ans: "- **Case (a) `nums = [2, 4, 6]`:** Every item is even, so `break` is never executed. The loop exhausts normally and triggers the `else` block, printing **`All even`**.\n- **Case (b) `nums = [2, 3, 6]`:** At `item = 3`, `3 % 2 != 0` is `True`. It prints **`Odd found`** and executes `break`, which **suppresses** the `else` block."
    },
    {
      id: "py-u2-s1-q6",
      level: "medium",
      marks: "4M",
      q: "Predict the exact output of the following `while-else` loop:\n```python\ncount = 3\nwhile count > 0:\n    print(count, end=\" \")\n    count -= 1\n    if count == 1:\n        continue\nelse:\n    print(\"Done\")\n```",
      ans: "1. `count = 3`: prints `3 `, `count` becomes `2`.\n2. `count = 2`: prints `2 `, `count` becomes `1`. `if count == 1:` triggers `continue`, which skips to the next `while` condition check (does **not** suppress `else`).\n3. `count = 1`: prints `1 `, `count` becomes `0`.\n4. `count > 0` is now `False`; the loop terminates normally without `break`, so the `else` block executes and prints `Done`.\n\n**Verified Output:** `3 2 1 Done`"
    },
    {
      id: "py-u2-s1-q7",
      level: "medium",
      marks: "4M",
      q: "Write a Python snippet using `if-elif-else` and truthy/falsy checks to classify an input string `s` as `\"Empty\"`, `\"Numeric\"`, `\"Alphabetic\"`, or `\"Mixed\"`.",
      ans: "```python\ns = input(\"Enter text: \").strip()\nif not s:              # Falsy check for empty string\n    print(\"Empty\")\nelif s.isdigit():\n    print(\"Numeric\")\nelif s.isalpha():\n    print(\"Alphabetic\")\nelse:\n    print(\"Mixed\")\n```\n`if not s:` catches `\"\"` cleanly using truthy/falsy semantics before checking `.isdigit()` or `.isalpha()`."
    },
    {
      id: "py-u2-s1-q8",
      level: "medium",
      marks: "4M",
      q: "Trace the nested loops and predict the exact output:\n```python\nfor i in range(1, 4):\n    for j in range(1, 4):\n        if i == j:\n            continue\n        if i + j > 4:\n            break\n        print(f\"({i},{j})\", end=\" \")\n```",
      ans: "- `i = 1`:\n  - `j = 1`: `i == j` $\\to$ `continue`.\n  - `j = 2`: `1 + 2 = 3 <= 4` $\\to$ prints `(1,2) `.\n  - `j = 3`: `1 + 3 = 4 <= 4` $\\to$ prints `(1,3) `.\n- `i = 2`:\n  - `j = 1`: `2 + 1 = 3 <= 4` $\\to$ prints `(2,1) `.\n  - `j = 2`: `i == j` $\\to$ `continue`.\n  - `j = 3`: `2 + 3 = 5 > 4` $\\to$ `break` (exits inner loop only).\n- `i = 3`:\n  - `j = 1`: `3 + 1 = 4 <= 4` $\\to$ prints `(3,1) `.\n  - `j = 2`: `3 + 2 = 5 > 4` $\\to$ `break`.\n\n**Verified Output:** `(1,2) (1,3) (2,1) (3,1) `"
    },
    {
      id: "py-u2-s1-q9",
      level: "hard",
      marks: "6M",
      q: "Write a Python program using the **`for-else` idiom** to print all prime numbers between `10` and `25` (inclusive), and show the exact output.",
      ans: "```python\nfor n in range(10, 26):\n    for x in range(2, int(n ** 0.5) + 1):\n        if n % x == 0:\n            break\n    else:\n        print(n, end=\" \")\n```\n**Step-by-step Logic:**\n- For each `n` in `[10..25]`, test divisors `x` from `2` up to $\\lfloor\\sqrt{n}\\rfloor$.\n- If any `x` divides `n`, `break` exits the inner loop and **suppresses** `else`.\n- If no divisor is found, the inner loop finishes normally and `else` prints `n`.\n\n**Verified Output:** `11 13 17 19 23 `"
    },
    {
      id: "py-u2-s1-q10",
      level: "hard",
      marks: "6M",
      q: "Write a function `first_duplicate(nums)` that uses truthy/falsy checking for an empty list and a `for-else` loop to return the first repeated element in `nums`, or `None` if all elements are unique. Trace it on `[4, 7, 2, 7, 9]` and `[1, 2, 3]`.",
      ans: "```python\ndef first_duplicate(nums):\n    if not nums:\n        return None\n    seen = set()\n    for x in nums:\n        if x in seen:\n            return x\n        seen.add(x)\n    else:\n        return None\n```\n**Trace:**\n- `first_duplicate([4, 7, 2, 7, 9])`: `seen` becomes `{4}`, `{4, 7}`, `{4, 7, 2}`; next `x = 7` is already in `seen`, so it returns **`7`**.\n- `first_duplicate([1, 2, 3])`: loop finishes without returning, `else` executes and returns **`None`**."
    },
    {
      id: "py-u2-s1-q11",
      level: "hard",
      marks: "4M",
      q: "Explain the bug in the following `while` loop and fix it so it prints even numbers from `2` to `8`:\n```python\ni = 0\nwhile i < 8:\n    if i % 2 != 0:\n        continue\n    i += 2\n    print(i, end=\" \")\n```",
      ans: "**Bug Analysis:**\n- Actually, here `i` starts at `0`, `0 % 2 != 0` is `False`, `i` becomes `2, 4, 6, 8` and prints `2 4 6 8 `.\n- **However**, if `i` started at `1` (or if `i += 1` were placed *after* `continue`), `i % 2 != 0` would trigger `continue` before `i` is updated, causing an **infinite loop**!\n- **Clean, bug-proof version:**\n```python\nfor i in range(2, 9, 2):\n    print(i, end=\" \")\n```\nOr with `while`:\n```python\ni = 2\nwhile i <= 8:\n    print(i, end=\" \")\n    i += 2\n```\n**Verified Output:** `2 4 6 8 `"
    }
  ],

  "py-u2-s2": [
    {
      id: "py-u2-s2-q1",
      level: "easy",
      marks: "1M",
      q: "What data types do `*args` and `**kwargs` collect arguments into inside a Python function?",
      ans: "`*args` collects excess positional arguments into a **`tuple`**, and `**kwargs` collects excess keyword arguments into a **`dict`** (dictionary)."
    },
    {
      id: "py-u2-s2-q2",
      level: "easy",
      marks: "2M",
      q: "Predict the exact output:\n```python\ndef greet(name, msg=\"Welcome\"):\n    return f\"{msg}, {name}!\"\n\nprint(greet(\"Aarav\"))\nprint(greet(\"Diya\", msg=\"Hi\"))\n```",
      ans: "1. `greet(\"Aarav\")` binds `name=\"Aarav\"` positionally and uses default `msg=\"Welcome\"` $\\to$ `Welcome, Aarav!`.\n2. `greet(\"Diya\", msg=\"Hi\")` overrides `msg` via keyword argument $\\to$ `Hi, Diya!`.\n\n**Verified Output:**\n```\nWelcome, Aarav!\nHi, Diya!\n```"
    },
    {
      id: "py-u2-s2-q3",
      level: "easy",
      marks: "2M",
      q: "Expand **LEGB** in Python's name resolution protocol and state the exact search order.",
      ans: "When an unqualified name is referenced inside a function, Python searches 4 namespaces in strict order:\n1. **L (Local):** Names assigned inside the current function.\n2. **E (Enclosing):** Names in local scopes of enclosing functions (closures), inner to outer.\n3. **G (Global):** Names assigned at the module's top level.\n4. **B (Built-in):** Pre-assigned names in the `builtins` module (`len`, `print`, `range`, `open`)."
    },
    {
      id: "py-u2-s2-q4",
      level: "easy",
      marks: "2M",
      q: "Write a `lambda` expression to sort a list of tuples `items = [('b', 3), ('a', 1), ('c', 2)]` in descending order of the second element.",
      ans: "```python\nitems = [('b', 3), ('a', 1), ('c', 2)]\nresult = sorted(items, key=lambda pair: pair[1], reverse=True)\nprint(result)\n```\n**Verified Output:** `[('b', 3), ('c', 2), ('a', 1)]`"
    },
    {
      id: "py-u2-s2-q5",
      level: "medium",
      marks: "4M",
      q: "Explain why the function below behaves unexpectedly across calls, and rewrite it using the **`None` sentinel pattern**:\n```python\ndef add_item(item, box=[]):\n    box.append(item)\n    return box\n\nprint(add_item(1))\nprint(add_item(2))\n```",
      ans: "**Why it fails:** Default argument values in Python are evaluated **once** when `def` is executed, not on each call. Thus `box` points to the exact same `list` object across calls, printing `[1]` and then `[1, 2]`.\n\n**Safe Fix (`None` Sentinel):**\n```python\ndef add_item(item, box=None):\n    if box is None:\n        box = []\n    box.append(item)\n    return box\n```\nNow `add_item(1)` returns `[1]` and `add_item(2)` returns `[2]`."
    },
    {
      id: "py-u2-s2-q6",
      level: "medium",
      marks: "4M",
      q: "Predict the exact output of the following `*args` and `**kwargs` function:\n```python\ndef report(title, *scores, **meta):\n    avg = sum(scores) / len(scores)\n    print(title, round(avg, 1), meta.get(\"sem\", 1))\n\nreport(\"Py\", 80, 90, 95, sem=2, code=\"BCSE-004\")\n```",
      ans: "- `title` receives `\"Py\"`.\n- `scores` collects `(80, 90, 95)` as a tuple; `sum(scores) / len(scores) = 265 / 3 = 88.333...`, `round(..., 1)` gives `88.3`.\n- `meta` collects `{'sem': 2, 'code': 'BCSE-004'}`; `meta.get(\"sem\", 1)` returns `2`.\n\n**Verified Output:** `Py 88.3 2`"
    },
    {
      id: "py-u2-s2-q7",
      level: "medium",
      marks: "4M",
      q: "Explain why the code below raises `UnboundLocalError`, and fix it using `global`:\n```python\ncount = 10\ndef inc():\n    count = count + 1\n    return count\nprint(inc())\n```",
      ans: "**Reason:** Because `count = ...` assigns to `count` inside `inc()`, Python treats `count` as a **local** variable throughout `inc()`. When `count + 1` is evaluated on the right-hand side before local assignment completes, local `count` has no value yet, raising `UnboundLocalError: cannot access local variable 'count'`.\n\n**Fix:**\n```python\ncount = 10\ndef inc():\n    global count\n    count = count + 1\n    return count\nprint(inc())  # 11\n```"
    },
    {
      id: "py-u2-s2-q8",
      level: "medium",
      marks: "4M",
      q: "Write a Python snippet using `datetime` to parse `\"19-09-2026\"`, add `14` days using `timedelta`, and format the resulting date as `\"03-October-2026\"`.",
      ans: "```python\nfrom datetime import datetime, timedelta\n\ndt = datetime.strptime(\"19-09-2026\", \"%d-%m-%Y\")\nfuture = dt + timedelta(days=14)\nprint(future.strftime(\"%d-%B-%Y\"))\n```\n- `strptime` parses `\"19-09-2026\"` into `2026-09-19 00:00:00`.\n- Adding `timedelta(days=14)` advances September (30 days) by 14 days to October 3, 2026.\n- `strftime(\"%d-%B-%Y\")` formats it as **`03-October-2026`**."
    },
    {
      id: "py-u2-s2-q9",
      level: "hard",
      marks: "6M",
      q: "Trace the LEGB namespaces and predict the exact output:\n```python\nx = \"global\"\n\ndef outer():\n    x = \"enclosing\"\n    def inner():\n        nonlocal x\n        x = \"modified\"\n        return x\n    print(inner(), x)\n\nouter()\nprint(x)\n```",
      ans: "1. Module-level global `x` is `\"global\"`.\n2. `outer()` creates an enclosing local `x = \"enclosing\"`.\n3. Inside `inner()`, `nonlocal x` binds `x` to `outer()`'s enclosing scope (not global). Assigning `x = \"modified\"` updates `outer()`'s `x` to `\"modified\"` and returns `\"modified\"`.\n4. `print(inner(), x)` inside `outer()` prints `modified modified`.\n5. Back at module level, global `x` was untouched, so `print(x)` prints `global`.\n\n**Verified Output:**\n```\nmodified modified\nglobal\n```"
    },
    {
      id: "py-u2-s2-q10",
      level: "hard",
      marks: "4M",
      q: "Predict the output of combining `map`, `filter`, and `lambda`:\n```python\nnums = [1, 2, 3, 4, 5, 6]\nres = list(map(lambda x: x ** 2, filter(lambda x: x % 2 == 0, nums)))\nprint(res)\n```",
      ans: "1. `filter(lambda x: x % 2 == 0, nums)` selects even numbers: `2, 4, 6`.\n2. `map(lambda x: x ** 2, ...)` squares each selected number: `4, 16, 36`.\n3. `list(...)` materializes the iterator.\n\n**Verified Output:** `[4, 16, 36]`"
    },
    {
      id: "py-u2-s2-q11",
      level: "hard",
      marks: "4M",
      q: "Explain Python's valid **parameter ordering** rule for `def func(a, b=1, *args, c, **kwargs):` and predict the output of calling `func(10, 20, 30, 40, c=50, d=60)`.",
      ans: "**Parameter Ordering Rule:** Standard positional/default parameters $\\to$ `*args` $\\to$ keyword-only parameters (like `c` after `*args`) $\\to$ `**kwargs`.\n\n**Call Trace `func(10, 20, 30, 40, c=50, d=60)`:**\n- `a = 10`\n- `b = 20` (overrides default `1`)\n- `args = (30, 40)`\n- `c = 50` (must be passed by keyword since it follows `*args`)\n- `kwargs = {'d': 60}`\n\nCalling `func(10, 20, 30, 40)` without `c=...` would raise `TypeError: missing 1 required keyword-only argument: 'c'`."
    }
  ],

  "py-u3-s1": [
    {
      id: "py-u3-s1-q1",
      level: "easy",
      marks: "1M",
      q: "How is a Python `list` implemented internally in CPython?",
      ans: "In CPython, a `list` is implemented as a **contiguous dynamic array of 8-byte pointers** (`PyObject**`) referencing heap-allocated Python objects, with geometric over-allocation for amortized $O(1)$ appends."
    },
    {
      id: "py-u3-s1-q2",
      level: "easy",
      marks: "2M",
      q: "Predict the exact output of the following list slicing and `pop()` operations:\n```python\nnums = [10, 20, 30, 40, 50]\nprint(nums[1:4])\nprint(nums[::-1])\nx = nums.pop()\nprint(x, nums)\n```",
      ans: "1. `nums[1:4]` extracts indices `1, 2, 3` $\\to$ `[20, 30, 40]`.\n2. `nums[::-1]` reverses the list $\\to$ `[50, 40, 30, 20, 10]`.\n3. `nums.pop()` removes and returns the last element `50` in $O(1)$ time, leaving `[10, 20, 30, 40]`.\n\n**Verified Output:**\n```\n[20, 30, 40]\n[50, 40, 30, 20, 10]\n50 [10, 20, 30, 40]\n```"
    },
    {
      id: "py-u3-s1-q3",
      level: "easy",
      marks: "2M",
      q: "State the time complexities of `lst.append(x)`, `lst.pop()`, `lst.pop(0)`, and `lst.sort()`.",
      ans: "- `lst.append(x)`: $O(1)$ amortized\n- `lst.pop()`: $O(1)$\n- `lst.pop(0)`: $O(n)$ (all remaining pointers shift left by 1)\n- `lst.sort()`: $O(n \\log n)$ using **Timsort** (hybrid merge + insertion sort)"
    },
    {
      id: "py-u3-s1-q4",
      level: "easy",
      marks: "2M",
      q: "What is the difference between `lst.sort()` and `sorted(lst)`?",
      ans: "- `lst.sort()` is a list method that sorts `lst` **in-place** and returns `None`.\n- `sorted(iterable)` is a built-in function that accepts any iterable and returns a **new sorted list**, leaving the original unmodified."
    },
    {
      id: "py-u3-s1-q5",
      level: "medium",
      marks: "4M",
      q: "Compare **shallow copy** (`orig.copy()` or `orig[:]`) with **deep copy** (`copy.deepcopy(orig)`) by predicting the output:\n```python\nimport copy\norig = [[1, 2], [3, 4]]\nshallow = orig.copy()\ndeep = copy.deepcopy(orig)\norig[0][0] = 999\nprint(shallow)\nprint(deep)\n```",
      ans: "- `shallow = orig.copy()` creates a new outer list, but its elements still reference the **same inner sublists** as `orig`.\n- `deep = copy.deepcopy(orig)` recursively duplicates all nested objects.\n- Setting `orig[0][0] = 999` mutates the shared inner list `[1, 2]` to `[999, 2]`, so `shallow` sees it while `deep` stays untouched.\n\n**Verified Output:**\n```\n[[999, 2], [3, 4]]\n[[1, 2], [3, 4]]\n```"
    },
    {
      id: "py-u3-s1-q6",
      level: "medium",
      marks: "4M",
      q: "Predict the exact output of the following list comprehension and slice assignment:\n```python\nsquares = [x * x for x in range(1, 7) if x % 2 != 0]\nsquares[1:2] = [100, 200]\nprint(squares)\n```",
      ans: "1. The comprehension selects odd `x` in `1..6` (`1, 3, 5`) and squares them $\\to$ `[1, 9, 25]`.\n2. Slice assignment `squares[1:2] = [100, 200]` replaces the 1-element slice `[9]` with `[100, 200]`.\n\n**Verified Output:** `[1, 100, 200, 25]`"
    },
    {
      id: "py-u3-s1-q7",
      level: "medium",
      marks: "2M",
      q: "Why does `lst.remove(99)` raise a `ValueError` if `99` is absent, and what is its time complexity?",
      ans: "`lst.remove(val)` performs a **linear scan** ($O(n)$) from index `0` to find the first element equal to `val`. If found, it shifts subsequent pointers left ($O(n)$); if the scan reaches the end without finding `val`, Python raises `ValueError: list.remove(x): x not in list`. Always guard with `if 99 in lst:` if absence is possible."
    },
    {
      id: "py-u3-s1-q8",
      level: "medium",
      marks: "4M",
      q: "Explain the classic **list aliasing bug** when initializing a 2D matrix with `grid = [[0] * 3] * 3`, and show the correct way using a list comprehension.",
      ans: "**Bug:** `[[0] * 3] * 3` creates **one** `[0, 0, 0]` list and repeats its **reference** 3 times. Mutating `grid[0][1] = 5` changes all 3 rows to `[0, 5, 0]`!\n\n**Correct Initialization:**\n```python\ngrid = [[0] * 3 for _ in range(3)]\ngrid[0][1] = 5\nprint(grid)  # [[0, 5, 0], [0, 0, 0], [0, 0, 0]]\n```\nThe comprehension creates 3 independent inner list objects."
    },
    {
      id: "py-u3-s1-q9",
      level: "hard",
      marks: "6M",
      q: "CPython computes the new allocated pointer capacity of a growing list using:\n```python\nallocated = (newsize + (newsize >> 3) + 6) & ~3\n```\nCalculate the exact `allocated` slot count when a list grows to `newsize = 1`, `newsize = 5`, and `newsize = 9`, and explain why `& ~3` is used.",
      ans: "`~3` in binary ends with `...11111100`, so `& ~3` clears the lowest 2 bits, rounding down to a multiple of `4`:\n1. **`newsize = 1`:** `1 >> 3 = 0` $\\to (1 + 0 + 6) \\& \\sim 3 = 7 \\& \\sim 3 = 4$ slots.\n2. **`newsize = 5`:** `5 >> 3 = 0` $\\to (5 + 0 + 6) \\& \\sim 3 = 11 \\& \\sim 3 = 8$ slots.\n3. **`newsize = 9`:** `9 >> 3 = 1` $\\to (9 + 1 + 6) \\& \\sim 3 = 16 \\& \\sim 3 = 16$ slots.\n\n**Verified Result:** `4`, `8`, and `16` slots."
    },
    {
      id: "py-u3-s1-q10",
      level: "hard",
      marks: "4M",
      q: "Write a nested list comprehension to flatten `matrix = [[1, 2], [3, 4, 5], [6]]` into a single list of even numbers only, and show the output.",
      ans: "```python\nmatrix = [[1, 2], [3, 4, 5], [6]]\nevens = [num for row in matrix for num in row if num % 2 == 0]\nprint(evens)\n```\nThe outer loop (`for row in matrix`) comes first, followed by the inner loop (`for num in row`) and the filter (`if num % 2 == 0`).\n\n**Verified Output:** `[2, 4, 6]`"
    },
    {
      id: "py-u3-s1-q11",
      level: "hard",
      marks: "4M",
      q: "Explain why **Timsort** (`list.sort()`) is $O(n \\log n)$ in the worst case yet $O(n)$ on already-sorted or nearly-sorted data.",
      ans: "Timsort is a hybrid **adaptive** sorting algorithm combining **Insertion Sort** and **Merge Sort**:\n1. It scans the list to detect naturally ordered subsequences (*runs*). If a run is too short, it extends it to a minimum run size (`minrun`) using Insertion Sort.\n2. On already-sorted data, the entire list is detected as **one single run** in a single linear pass ($O(n)$), requiring zero merges.\n3. On arbitrary/random data, runs are merged using a balanced merge strategy (with galloping mode), guaranteeing $O(n \\log n)$ worst-case time and **stability** (preserving relative order of equal keys)."
    }
  ],

  "py-u3-s2": [
    {
      id: "py-u3-s2-q1",
      level: "easy",
      marks: "1M",
      q: "What are the types of `t1 = (42)` and `t2 = (42,)` in Python?",
      ans: "`type(t1)` is **`int`** because parentheses without a trailing comma act only as grouping. `type(t2)` is **`tuple`** because the trailing comma defines a 1-element tuple."
    },
    {
      id: "py-u3-s2-q2",
      level: "easy",
      marks: "2M",
      q: "Give three reasons why you would choose a `tuple` over a `list` in Python.",
      ans: "1. **Immutability / Data Integrity:** Prevents accidental in-place modification.\n2. **Memory Efficiency:** Tuples are sized exactly to their element count with zero spare over-allocated capacity.\n3. **Hashability:** A tuple containing only immutable elements can be used as a **dictionary key** or **set element**, whereas lists cannot."
    },
    {
      id: "py-u3-s2-q3",
      level: "easy",
      marks: "2M",
      q: "Why does `{[1, 2]: \"val\"}` raise a `TypeError` in Python?",
      ans: "Dictionary keys must be **hashable** (implementing `__hash__()` and `__eq__()` with an unchanging hash value). `list` is mutable and unhashable, so Python raises `TypeError: unhashable type: 'list'`."
    },
    {
      id: "py-u3-s2-q4",
      level: "easy",
      marks: "2M",
      q: "How does `d.get(key, default)` improve safety over `d[key]`?",
      ans: "`d[key]` raises a `KeyError` and crashes if `key` is not in `d`. `d.get(key, default)` safely returns `default` (or `None` if omitted) without raising an exception when `key` is missing."
    },
    {
      id: "py-u3-s2-q5",
      level: "medium",
      marks: "4M",
      q: "Given `scores = {\"A\": 78, \"B\": 91, \"C\": 85, \"D\": 94}`, write a dictionary comprehension to extract entries with score $\\ge 85$, and safely retrieve `\"E\"` with default `-1`.",
      ans: "```python\nscores = {\"A\": 78, \"B\": 91, \"C\": 85, \"D\": 94}\ntop = {k: v for k, v in scores.items() if v >= 85}\ne_score = scores.get(\"E\", -1)\nprint(top, e_score)\n```\n**Verified Output:** `{'B': 91, 'C': 85, 'D': 94} -1`"
    },
    {
      id: "py-u3-s2-q6",
      level: "medium",
      marks: "4M",
      q: "Predict the exact output of extended tuple unpacking:\n```python\nrecord = (\"BCSE-004\", 88, 92, 95, \"Pass\")\ncode, *marks, status = record\nprint(code)\nprint(marks)\nprint(status)\n```",
      ans: "`code` captures the first element, `status` captures the last element, and `*marks` captures all middle elements as a **`list`**.\n\n**Verified Output:**\n```\nBCSE-004\n[88, 92, 95]\nPass\n```"
    },
    {
      id: "py-u3-s2-q7",
      level: "medium",
      marks: "4M",
      q: "Explain the two-array hash table architecture of Python 3.7+ dictionaries and why insertion order is preserved.",
      ans: "In Python 3.7+, a `dict` uses two internal arrays:\n1. **Sparse Hash Index Table:** Stores indices pointing into the dense table, enabling $O(1)$ average-case key lookup.\n2. **Dense Entries Array:** Stores `(hash, key, value)` records sequentially in the exact order keys were inserted.\n\nBecause entries are appended to the dense array in insertion order (unlike older single sparse tables), iterating over a dict naturally preserves insertion order while also using less memory."
    },
    {
      id: "py-u3-s2-q8",
      level: "medium",
      marks: "4M",
      q: "Predict the exact output of:\n```python\nd = {(1, 2): \"first\"}\nd[(1, 2)] = \"second\"\nd.setdefault((3, 4), \"third\")\nd.setdefault((1, 2), \"ignored\")\nprint(len(d), d)\n```",
      ans: "1. `d[(1, 2)] = \"second\"` overwrites `\"first\"` because keys are unique.\n2. `d.setdefault((3, 4), \"third\")` inserts `(3, 4): \"third\"` since `(3, 4)` is absent.\n3. `d.setdefault((1, 2), \"ignored\")` sees `(1, 2)` already exists, so it leaves `\"second\"` unchanged.\n\n**Verified Output:** `2 {(1, 2): 'second', (3, 4): 'third'}`"
    },
    {
      id: "py-u3-s2-q9",
      level: "hard",
      marks: "6M",
      q: "1. Which of `k1 = (1, \"a\", (2, 3))` and `k2 = (1, \"a\", [2, 3])` can be used as a dictionary key, and why?\n2. Even though tuples are immutable, explain what happens in:\n```python\nt = (10, [20, 30])\nt[1].append(40)\nprint(t)\n```",
      ans: "1. **`k1` is hashable** because all its nested elements (`int`, `str`, `tuple` of `int`s) are immutable. **`k2` is unhashable** (`TypeError: unhashable type: 'list'`) because it contains a mutable `list`.\n2. **Tuple Mutability Caveat:** `t` stores fixed references to `10` and a `list` object. You cannot rebind `t[1] = ...` (raises `TypeError`), **but** you can mutate the referenced list in-place via `t[1].append(40)` because the pointer inside `t` itself did not change.\n\n**Verified Output:** `(10, [20, 30, 40])`"
    },
    {
      id: "py-u3-s2-q10",
      level: "hard",
      marks: "4M",
      q: "Write a concise Python snippet using a dictionary to count character frequencies in `\"mississippi\"` and then invert it so each frequency maps to a list of characters (using a dict or `setdefault`).",
      ans: "```python\nword = \"mississippi\"\nfreq = {}\nfor ch in word:\n    freq[ch] = freq.get(ch, 0) + 1\n\ninv = {}\nfor ch, count in freq.items():\n    inv.setdefault(count, []).append(ch)\nprint(freq)\nprint(inv)\n```\n**Verified Output:**\n- `freq`: `{'m': 1, 'i': 4, 's': 4, 'p': 2}`\n- `inv`: `{1: ['m'], 4: ['i', 's'], 2: ['p']}`"
    },
    {
      id: "py-u3-s2-q11",
      level: "hard",
      marks: "4M",
      q: "Predict the output of merging two dictionaries and why `True == 1` affects dict keys:\n```python\nd = {1: \"one\", True: \"yes\", 1.0: \"float\"}\nprint(len(d), d)\n```",
      ans: "In Python, `True == 1 == 1.0` and `hash(True) == hash(1) == hash(1.0) == 1`.\n1. `1: \"one\"` inserts key `1` with value `\"one\"`.\n2. `True: \"yes\"` hashes to `1` and compares equal (`True == 1`), so it **keeps the original key `1`** and overwrites the value to `\"yes\"`.\n3. `1.0: \"float\"` also matches key `1`, overwriting the value to `\"float\"`.\n\n**Verified Output:** `1 {1: 'float'}`"
    }
  ],

  "py-u4-s1": [
    {
      id: "py-u4-s1-q1",
      level: "easy",
      marks: "1M",
      q: "What happens if you open a non-existent file `missing.txt` in `'r'` mode versus `'w'` mode?",
      ans: "- `'r'` mode raises **`FileNotFoundError`** because the file must already exist.\n- `'w'` mode **creates** `missing.txt` automatically (and truncates to `0` bytes if it already existed)."
    },
    {
      id: "py-u4-s1-q2",
      level: "easy",
      marks: "2M",
      q: "Compare `'w'` and `'a'` file modes on an existing 50-byte file `data.txt`.",
      ans: "- `'w'` (Write): Immediately **truncates** `data.txt` to `0` bytes (erasing existing content) and places the cursor at offset `0`.\n- `'a'` (Append): **Preserves** all `50` bytes and positions the cursor at End-Of-File (offset `50`), so all writes append to the end."
    },
    {
      id: "py-u4-s1-q3",
      level: "easy",
      marks: "2M",
      q: "Why is `with open(\"notes.txt\", \"r\") as f:` preferred over `f = open(\"notes.txt\", \"r\")` followed by `f.close()`?",
      ans: "The `with` statement uses the **Context Manager protocol** (`__enter__` and `__exit__`). Even if an unhandled exception occurs inside the `with` block, Python guarantees `__exit__()` runs and closes the OS file descriptor deterministically, preventing resource leaks and buffered data loss."
    },
    {
      id: "py-u4-s1-q4",
      level: "easy",
      marks: "2M",
      q: "State the purpose of `f.tell()` and `f.seek(0)` in Python file handling.",
      ans: "- `f.tell()` returns the current byte/character offset of the file cursor from the beginning of the file.\n- `f.seek(0)` repositions the file cursor back to offset `0` (the start of the file), allowing subsequent reads or overwrites from the beginning."
    },
    {
      id: "py-u4-s1-q5",
      level: "medium",
      marks: "4M",
      q: "Predict the exact output of the following Python snippet:\n```python\nwith open(\"demo.txt\", \"w+\") as f:\n    f.write(\"ABCDEF\")\n    print(f.tell())\n    f.seek(2)\n    print(f.read(3))\n```",
      ans: "1. `\"w+\"` creates/truncates `demo.txt` and writes `\"ABCDEF\"` (6 bytes), leaving the cursor at offset `6`.\n2. `f.tell()` prints `6`.\n3. `f.seek(2)` moves the cursor to offset `2` (at `'C'`).\n4. `f.read(3)` reads 3 characters from offset `2`: `\"CDE\"`.\n\n**Verified Output:**\n```\n6\nCDE\n```"
    },
    {
      id: "py-u4-s1-q6",
      level: "medium",
      marks: "4M",
      q: "Compare `f.read()`, `f.readline()`, `f.readlines()`, and `for line in f:` for reading a large 5 GB log file.",
      ans: "- `f.read()`: Loads the **entire** 5 GB file into a single string in RAM—will likely cause `MemoryError`.\n- `f.readlines()`: Loads **all lines** into a `list` of strings in RAM—also risks exhausting memory.\n- `f.readline()`: Reads one line at a time.\n- `for line in f:` (Best practice): Iterates lazily over the file object, buffering and yielding **one line at a time** in $O(1)$ memory."
    },
    {
      id: "py-u4-s1-q7",
      level: "medium",
      marks: "4M",
      q: "Contrast `'r+'` and `'w+'` modes in terms of file existence, truncation, and initial cursor position.",
      ans: "| Property | `'r+'` (Read & Write) | `'w+'` (Write & Read) |\n| :--- | :--- | :--- |\n| **Existence** | File **must exist** (`FileNotFoundError` otherwise) | Created automatically if absent |\n| **Truncation** | **No truncation**; overwrites in-place from cursor | **Truncates existing file to 0 bytes** |\n| **Initial Cursor** | Offset `0` (beginning) | Offset `0` (beginning) |"
    },
    {
      id: "py-u4-s1-q8",
      level: "medium",
      marks: "4M",
      q: "Write a Python function `count_lines_words(filename)` using a context manager that returns `(line_count, word_count)` for a text file.",
      ans: "```python\ndef count_lines_words(filename):\n    lines = 0\n    words = 0\n    with open(filename, \"r\", encoding=\"utf-8\") as f:\n        for line in f:\n            lines += 1\n            words += len(line.split())\n    return lines, words\n```\nUsing `for line in f:` processes the file in streaming $O(1)$ memory, and `line.split()` splits on arbitrary whitespace."
    },
    {
      id: "py-u4-s1-q9",
      level: "hard",
      marks: "6M",
      q: "Suppose `log.txt` initially contains `\"Hello\"`. Predict the exact output of:\n```python\nwith open(\"log.txt\", \"r+\") as f:\n    f.seek(0, 2)\n    f.write(\" World\")\n    f.seek(0)\n    print(f.read())\n```\nThen explain what `f.read()` would return if `log.txt` were opened in `\"a+\"` mode and `f.read()` were called immediately *without* `f.seek(0)`.",
      ans: "1. In `\"r+\"` mode, `f.seek(0, 2)` moves the cursor `0` bytes from EOF (offset `5`).\n2. `f.write(\" World\")` appends `\" World\"`, making the file `\"Hello World\"`.\n3. `f.seek(0)` rewinds to offset `0`, so `f.read()` prints **`Hello World`**.\n4. **In `\"a+\"` mode without `f.seek(0)`:** `\"a+\"` initializes the cursor at **EOF**. Calling `f.read()` immediately reads from EOF and returns an empty string **`\"\"`**."
    },
    {
      id: "py-u4-s1-q10",
      level: "hard",
      marks: "4M",
      q: "Why does `f.seek(-5, 2)` raise `io.UnsupportedOperation: can't do nonzero end-relative seeks` in text mode (`'r'`), and how do you make it work?",
      ans: "In **text mode** (`'r'`), Python decodes variable-length encodings (like UTF-8) and translates line endings (`\\r\\n` $\\to$ `\\n`), so byte offsets do not map 1:1 to character counts. Therefore, `seek(offset, whence)` with `whence=1` (current) or `whence=2` (EOF) is forbidden for non-zero offsets in text mode.\n\n**Fix:** Open the file in **binary mode** (`'rb'`):\n```python\nwith open(\"data.bin\", \"rb\") as f:\n    f.seek(-5, 2)\n    print(f.read())\n```"
    },
    {
      id: "py-u4-s1-q11",
      level: "hard",
      marks: "4M",
      q: "Explain the difference between `f.write(s)` and `f.writelines(lines)`—specifically, does `writelines()` automatically add `\\n` between list items?",
      ans: "No! `f.writelines(lines)` does **not** add newline characters automatically; it simply writes each string in the iterable back-to-back.\nFor example, `f.writelines([\"A\", \"B\"])` writes `\"AB\"`. To write separate lines, include `\\n` explicitly:\n```python\nwith open(\"out.txt\", \"w\") as f:\n    f.writelines([\"A\\n\", \"B\\n\"])\n```"
    }
  ],

  "py-u4-s2": [
    {
      id: "py-u4-s2-q1",
      level: "easy",
      marks: "1M",
      q: "What is the role of the `self` parameter in Python instance methods?",
      ans: "`self` is an explicit first parameter in instance methods that receives a reference to the **calling object instance** (`obj.method(x)` is translated by Python to `ClassName.method(obj, x)`), allowing the method to access and modify that instance's attributes."
    },
    {
      id: "py-u4-s2-q2",
      level: "easy",
      marks: "2M",
      q: "Predict the exact output:\n```python\nclass Student:\n    college = \"NIT\"\n    def __init__(self, name):\n        self.name = name\n\ns1 = Student(\"Riya\")\ns2 = Student(\"Kabir\")\ns1.college = \"IIT\"\nprint(s1.college, s2.college, Student.college)\n```",
      ans: "1. `college = \"NIT\"` is a **class variable** shared by all instances.\n2. `s1.college = \"IIT\"` creates a new **instance attribute** `college` on `s1` only, shadowing the class variable for `s1`.\n3. `s2` has no instance `college`, so `s2.college` falls back to `Student.college` (`\"NIT\"`).\n\n**Verified Output:** `IIT NIT NIT`"
    },
    {
      id: "py-u4-s2-q3",
      level: "easy",
      marks: "2M",
      q: "Distinguish between `__str__` and `__repr__` dunder methods in Python.",
      ans: "- `__str__(self)`: Returns a **human-readable** string representation used by `print(obj)` and `str(obj)`.\n- `__repr__(self)`: Returns an **unambiguous developer/debug** representation (ideally valid Python syntax to recreate the object) used by `repr(obj)` and the interactive shell. If `__str__` is not defined, `print(obj)` falls back to `__repr__`."
    },
    {
      id: "py-u4-s2-q4",
      level: "easy",
      marks: "2M",
      q: "Differentiate **Inheritance (\"Is-A\")** from **Composition (\"Has-A\")** with a one-line example of each.",
      ans: "- **Inheritance (\"Is-A\"):** A subclass derives from a base class (`class Car(Vehicle):`), sharing/extending its interface (tight coupling).\n- **Composition (\"Has-A\"):** A class holds an instance of another class as an attribute (`class Car: def __init__(self): self.engine = Engine()`), promoting loose coupling and modularity."
    },
    {
      id: "py-u4-s2-q5",
      level: "medium",
      marks: "4M",
      q: "Write a `Vector2D` class that overloads `+` (`__add__`), `==` (`__eq__`), and `str()` (`__str__` formatted as `(x, y)`). Trace `v = Vector2D(2, 3) + Vector2D(4, -1)` and `print(v, v == Vector2D(6, 2))`.",
      ans: "```python\nclass Vector2D:\n    def __init__(self, x, y):\n        self.x = x\n        self.y = y\n\n    def __add__(self, other):\n        return Vector2D(self.x + other.x, self.y + other.y)\n\n    def __eq__(self, other):\n        return self.x == other.x and self.y == other.y\n\n    def __str__(self):\n        return f\"({self.x}, {self.y})\"\n```\n**Trace:** `Vector2D(2, 3) + Vector2D(4, -1)` calls `__add__` $\\to$ `Vector2D(6, 2)`. `print()` calls `__str__` $\\to$ `(6, 2)`, and `==` calls `__eq__` $\\to$ `True`.\n\n**Verified Output:** `(6, 2) True`"
    },
    {
      id: "py-u4-s2-q6",
      level: "medium",
      marks: "4M",
      q: "Demonstrate **polymorphism (duck typing)** in Python by writing two unrelated classes `PDFExporter` and `CSVExporter` with an `.export()` method and a `run_export(exporter)` function.",
      ans: "```python\nclass PDFExporter:\n    def export(self):\n        return \"Exporting PDF...\"\n\nclass CSVExporter:\n    def export(self):\n        return \"Exporting CSV...\"\n\ndef run_export(exporter):\n    print(exporter.export())\n\nfor tool in (PDFExporter(), CSVExporter()):\n    run_export(tool)\n```\nPython resolves `.export()` dynamically at runtime without requiring a shared base class.\n\n**Verified Output:**\n```\nExporting PDF...\nExporting CSV...\n```"
    },
    {
      id: "py-u4-s2-q7",
      level: "medium",
      marks: "4M",
      q: "Explain how `super().__init__(...)` works in single inheritance, and trace the output:\n```python\nclass Person:\n    def __init__(self, name):\n        self.name = name\n\nclass Employee(Person):\n    def __init__(self, name, emp_id):\n        super().__init__(name)\n        self.emp_id = emp_id\n\ne = Employee(\"Neha\", 104)\nprint(e.name, e.emp_id)\n```",
      ans: "`super().__init__(name)` delegates to the next class in the MRO (`Person`) and passes `self` automatically, initializing `self.name = \"Neha\"` without hardcoding `Person.__init__(self, name)`. `Employee.__init__` then sets `self.emp_id = 104`.\n\n**Verified Output:** `Neha 104`"
    },
    {
      id: "py-u4-s2-q8",
      level: "medium",
      marks: "4M",
      q: "Write a `Playlist` class that stores a list of song titles and implements `__len__` and `__getitem__` so `len(p)` and `p[0]` work.",
      ans: "```python\nclass Playlist:\n    def __init__(self, songs):\n        self.songs = list(songs)\n\n    def __len__(self):\n        return len(self.songs)\n\n    def __getitem__(self, index):\n        return self.songs[index]\n\np = Playlist([\"Track A\", \"Track B\"])\nprint(len(p), p[1])\n```\n**Verified Output:** `2 Track B`"
    },
    {
      id: "py-u4-s2-q9",
      level: "hard",
      marks: "6M",
      q: "Compute the **C3 Linearization MRO** (`D.__mro__`) and predict the exact output of `D().show()` for this diamond hierarchy:\n```python\nclass A:\n    def show(self): return \"A\"\nclass B(A):\n    def show(self): return \"B\"\nclass C(A):\n    pass\nclass D(C, B):\n    pass\n\nprint(D().show())\nprint([cls.__name__ for cls in D.__mro__])\n```",
      ans: "**C3 Linearization:**\n1. $L[A] = [A, \\text{object}]$\n2. $L[B] = [B, A, \\text{object}]$\n3. $L[C] = [C, A, \\text{object}]$\n4. $L[D] = [D] + \\text{merge}([C, A, \\text{object}], [B, A, \\text{object}], [C, B])$:\n   - `C` is a good head (not in any tail) $\\to [D, C]$, remaining: `[A, object], [B, A, object], [B]`.\n   - `A` is in the tail of `[B, A, object]`, so skip `A`; `B` is a good head $\\to [D, C, B]$, remaining: `[A, object], [A, object]`.\n   - `A` is now a good head $\\to [D, C, B, A]$, then `object`.\n\n**Lookup:** `D().show()` checks `D` (none) $\\to$ `C` (none) $\\to$ `B` (found $\\to$ `\"B\"`).\n\n**Verified Output:**\n```\nB\n['D', 'C', 'B', 'A', 'object']\n```"
    },
    {
      id: "py-u4-s2-q10",
      level: "hard",
      marks: "4M",
      q: "What is the **mutable class variable trap** in OOP? Predict the output and fix it:\n```python\nclass Team:\n    members = []\n    def add(self, m):\n        self.members.append(m)\n\nt1, t2 = Team(), Team()\nt1.add(\"Aman\")\nprint(t2.members)\n```",
      ans: "**Trap:** `members = []` is defined at **class scope**, so `t1` and `t2` share the **same** list object. `t1.add(\"Aman\")` mutates `Team.members` in-place, so `t2.members` prints **`['Aman']`**!\n\n**Fix (initialize in `__init__`):**\n```python\nclass Team:\n    def __init__(self):\n        self.members = []  # Unique list per instance\n    def add(self, m):\n        self.members.append(m)\n```"
    },
    {
      id: "py-u4-s2-q11",
      level: "hard",
      marks: "4M",
      q: "Why does Python raise `TypeError: Cannot create a consistent method resolution order (MRO)` for `class X(A, B): pass` when `A` and `B` are ordered inconsistently, such as `class A: pass; class B(A): pass; class C(A, B): pass`?",
      ans: "C3 Linearization enforces two invariants: **local precedence order** (parents appear in declaration order: `A` before `B`) and **monotonicity** (a subclass `B` must always precede its parent `A`).\nIn `class C(A, B)` where `B(A)`:\n- Local precedence demands `A` before `B`.\n- `L[B] = [B, A, object]` demands `B` before `A`.\nSince `merge([A, object], [B, A, object], [A, B])` has no good head (`A` is in `B`'s tail, `B` is in `[A, B]`'s tail), C3 linearization fails and Python raises `TypeError` at class definition time."
    }
  ]
};
