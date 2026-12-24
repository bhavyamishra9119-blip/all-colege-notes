### Unit-1 Topic Overview

```mermaid
flowchart LR
  U1["Unit 1: Introduction to Programming and Python"]
  M1["1. Language Hierarchy and CPython Architecture"]
  M2["2. Variable References, Tokens and Operators"]

  S1A["Programs and Algorithms"]
  S1B["Language Generations 1GL to 4GL"]
  S1C["CPython Compiler, AST and Bytecode"]
  S1D["Python Virtual Machine Execution"]

  S2A["Symbolic References vs C Boxes"]
  S2B["Integer Interning and Heap Aliasing"]
  S2C["9-Tier Operator Precedence Matrix"]
  S2D["No Increment/Decrement Operators"]

  U1 --> M1
  U1 --> M2

  M1 --> S1A
  M1 --> S1B
  M1 --> S1C
  M1 --> S1D

  M2 --> S2A
  M2 --> S2B
  M2 --> S2C
  M2 --> S2D

  style U1 fill:#1e3a8a,stroke:#60a5fa,stroke-width:2.5px,color:#ffffff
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

### 1. Program, Algorithm & Language Classification

A **program** is a sequence of deterministic instructions executed by a computer to solve a problem. An **algorithm** is the logical foundation of a program: a finite, unambiguous, step-by-step procedure accepting specified inputs and yielding a well-defined output in finite time.

| Language Generation | Level | Translation Mechanism | Portability | Examples |
| :--- | :--- | :--- | :--- | :--- |
| **Machine Code (1GL, First-Generation Language)** | Binary (0s & 1s) | Executed directly by Central Processing Unit (CPU) microcode | None | `10110000 01100001` |
| **Assembly (2GL, Second-Generation Language)** | Low (Mnemonics) | Translated via *Assembler* | Low | `MOV AX, 1; ADD BX, AX` |
| **Compiled (3GL, Third-Generation Language)** | High-level | Ahead-Of-Time (AOT) to machine code | Source-portable only | C, C++, Rust |
| **Interpreted (4GL, Fourth-Generation Language)** | Very High-level | Bytecode interpretation in Virtual Machine | **100% Portable** | **Python**, JavaScript |

### 2. CPython Architecture: Compiler & Python Virtual Machine (PVM)

Python (specifically **CPython**, the standard C-based reference implementation of Python) uses a **two-tier hybrid execution pipeline**:
1. **Compilation Step:** The CPython compiler parses source code (`.py`) into an Abstract Syntax Tree (AST) and translates it into platform-independent intermediate **Bytecode** (`.pyc` files cached inside the `__pycache__` directory).
2. **Execution Step:** The **Python Virtual Machine (PVM)** is the runtime engine of CPython. It loops through the bytecode instructions line-by-line and maps them to native Operating System (OS)/CPU system calls.

> ⚡ **KEY TAKEAWAY & BOTTOM LINE:**
> Python is neither purely compiled nor purely interpreted. It compiles source code to Bytecode once and interprets Bytecode inside the PVM, combining the portability of interpretation with the speed of bytecode.

---

<example level="easy" title="Easy: Classifying Languages and Bytecode Caching">
**Question:**
Classify Assembly, C, and Python by language generation and translation mechanism, and state the purpose of `.pyc` files stored in `__pycache__`.

**Step-by-Step Solution:**
1. **Assembly (2GL):** Low-level mnemonics translated into machine code by an *Assembler*.
2. **C (3GL):** High-level compiled language translated Ahead-Of-Time (AOT) into native machine code by a *Compiler*.
3. **Python (4GL):** Very high-level language compiled to intermediate **Bytecode** and executed by the **Python Virtual Machine (PVM)**.
4. **Purpose of `.pyc` files:** CPython caches compiled bytecode in `__pycache__/*.pyc` so subsequent runs skip recompiling unchanged `.py` source files, speeding up startup.

<div class="example-answer-box">
🎯 **Verified Result:** Assembly (2GL, Assembler), C (3GL, AOT Compiler), Python (4GL, Bytecode + PVM); `.pyc` caches compiled bytecode.
</div>
</example>

<example level="medium" title="Medium: Tracing the CPython Execution Pipeline">
**Question:**
Describe the exact sequence of steps CPython performs when executing `python script.py` for the first time, and explain what changes on the second run if `script.py` is unmodified versus modified.

**Step-by-Step Solution:**
1. **First run:**
   - CPython parses `script.py` into an **Abstract Syntax Tree (AST)**.
   - The compiler translates the AST into platform-independent **Bytecode** and writes a `.pyc` file (with a source timestamp/hash header) inside `__pycache__/`.
   - The **PVM** loops over the bytecode instructions and executes them.
2. **Second run (unmodified):** CPython checks the header in `.pyc`; since it matches `script.py`, compilation is skipped and the PVM executes the cached bytecode directly.
3. **Second run (modified):** The header mismatch triggers recompilation of `script.py` into updated bytecode before PVM execution.

<div class="example-answer-box">
🎯 **Verified Result:** Source (`.py`) $\to$ AST $\to$ Bytecode (`.pyc`) $\to$ PVM execution; cached `.pyc` is reused unless the source file changes.
</div>
</example>

<example level="hard" title="Hard: Compile-Time SyntaxError vs. Runtime Exception in Python">
**Question:**
A student claims: *"Because Python is interpreted, syntax errors are only caught when execution reaches that line."* Refute this claim using CPython's architecture and demonstrate the difference using two short Python snippets.

**Step-by-Step Solution:**
1. **Refutation:** Before the PVM executes *any* line, CPython's compiler must parse the entire `.py` file into an AST and compile it to bytecode. Therefore, a `SyntaxError` anywhere in the file prevents execution from starting at all.
2. **Compile-time `SyntaxError` (nothing prints):**
   ```python
   print("Starting...")
   if True
       print("Missing colon")
   ```
   Even though `"Starting..."` is on line 1, it **never prints** because parsing fails before bytecode execution begins.
3. **Runtime `ZeroDivisionError` (line 1 prints):**
   ```python
   print("Starting...")
   x = 10 / 0
   ```
   Here, syntax is valid, so CPython compiles the file and the PVM prints `Starting...` before raising `ZeroDivisionError` on line 2.

<div class="example-answer-box">
🎯 **Verified Result:** `SyntaxError` is caught during AST/bytecode compilation (before any line runs), whereas runtime exceptions occur during PVM execution.
</div>
</example>