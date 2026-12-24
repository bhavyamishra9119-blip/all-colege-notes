### Unit-4 Topic Overview

```mermaid
flowchart LR
  U4["Unit 4: File Handling and Object-Oriented Programming"]
  M1["1. File Handling Streams and Context Managers"]
  M2["2. OOP, Dunder Methods and Inheritance"]

  S1A["Text and Binary File Access Modes"]
  S1B["with open Context Manager Protocol"]
  S1C["Cursor Navigation: tell() and seek()"]

  S2A["Classes, Objects, self and Attributes"]
  S2B["Dunder Methods and Operator Overloading"]
  S2C["Multiple Inheritance and C3 MRO"]
  S2D["Polymorphism and Composition"]

  U4 --> M1
  U4 --> M2

  M1 --> S1A
  M1 --> S1B
  M1 --> S1C

  M2 --> S2A
  M2 --> S2B
  M2 --> S2C
  M2 --> S2D

  style U4 fill:#1e3a8a,stroke:#60a5fa,stroke-width:2.5px,color:#ffffff
  style M1 fill:#4338ca,stroke:#818cf8,stroke-width:2px,color:#ffffff
  style M2 fill:#0f766e,stroke:#2dd4bf,stroke-width:2px,color:#ffffff
  style S1A fill:#eef2ff,stroke:#6366f1,stroke-width:1.5px,color:#1e1b4b
  style S1B fill:#eef2ff,stroke:#6366f1,stroke-width:1.5px,color:#1e1b4b
  style S1C fill:#eef2ff,stroke:#6366f1,stroke-width:1.5px,color:#1e1b4b
  style S2A fill:#f0fdfa,stroke:#14b8a6,stroke-width:1.5px,color:#134e4a
  style S2B fill:#f0fdfa,stroke:#14b8a6,stroke-width:1.5px,color:#134e4a
  style S2C fill:#f0fdfa,stroke:#14b8a6,stroke-width:1.5px,color:#134e4a
  style S2D fill:#f0fdfa,stroke:#14b8a6,stroke-width:1.5px,color:#134e4a
```

---

### 1. Complete 9-Tier File Access Modes Matrix

A **file stream** connects a Python program to a disk file via a sequential read/write **cursor** (byte offset); **EOF** stands for **End of File**. Append `'b'` (binary raw bytes, e.g., `'rb'`, `'wb'`, `'ab'`) or `'t'` (default text mode), or use `'x'` (exclusive creation; fails with `FileExistsError` if the file already exists).

| Mode | Initial Cursor Position | File Existence Requirement | Truncation Behavior |
| :---: | :--- | :--- | :--- |
| `'r'` | Beginning (offset 0) | **File must exist** (raises `FileNotFoundError`) | No truncation |
| `'w'` | Beginning (offset 0) | Created automatically if absent | **Immediate truncation to 0 bytes!** |
| `'a'` | End of File (EOF) | Created automatically if absent | No truncation; all writes append |
| `'r+'` | Beginning (offset 0) | **File must exist** | Overwrites in-place from pointer |
| `'w+'` | Beginning (offset 0) | Created automatically if absent | **Truncates existing file to 0 bytes!** |
| `'a+'` | End of File (EOF) | Created automatically if absent | Writes append; reading requires `seek(0)` |

### 2. The Context Manager Protocol (`with` Statement)

- **Deterministic Cleanup:** Always open files with `with open(...) as f:`, which uses `__enter__()` and `__exit__()` to release the Operating System (OS) file descriptor even if a runtime exception occurs.
- **Cursor Navigation:** `f.tell()` returns the current cursor byte offset, while `f.seek(offset, whence=0)` moves the cursor to a target position (`0` = start, `1` = current, `2` = EOF).

```python
# File Pointer Manipulation with seek() and tell()
with open("notes.txt", "w+") as f:
    f.write("Python Master Notes")
    print("Offset after writing:", f.tell())  # 19 bytes
    f.seek(0)                                 # Reposition cursor to beginning
    content = f.read()
    print("Read Content:", content)
```

---

<example level="easy" title="Easy: Comparing 'w' vs 'a' Modes and Context Managers">
**Question:**
Explain what happens to an existing 50-byte file `data.txt` when opened in `'w'` mode versus `'a'` mode, and state why `with open(...) as f:` is safer than calling `open()` and `close()` manually.

**Step-by-Step Solution:**
1. **`'w'` mode:** Immediately truncates `data.txt` to `0` bytes and places the file cursor at offset `0`.
2. **`'a'` mode:** Preserves all `50` existing bytes and positions the file cursor at End-Of-File (offset `50`) so writes append.
3. **`with` statement:** Invokes `__enter__()` and guarantees `__exit__()` closes the OS file descriptor even if an exception is raised inside the block.

<div class="example-answer-box">
🎯 **Verified Result:** `'w'` truncates to 0 bytes; `'a'` preserves content and appends at EOF; `with` guarantees deterministic cleanup.
</div>
</example>

<example level="medium" title="Medium: File Cursor Manipulation with tell() and seek()">
**Question:**
Predict the exact output of the following Python snippet:
```python
with open("demo.txt", "w+") as f:
    f.write("ABCDEF")
    print(f.tell())
    f.seek(2)
    print(f.read(3))
```

**Step-by-Step Solution:**
1. `"w+"` creates/truncates `demo.txt` and writes `"ABCDEF"` (6 bytes), leaving the cursor at offset `6`.
2. `f.tell()` prints `6`.
3. `f.seek(2)` moves the cursor to byte offset `2` (pointing at `'C'`).
4. `f.read(3)` reads 3 characters starting at offset `2`: `"CDE"`.

<div class="example-answer-box">
🎯 **Verified Result:**
`6`
`CDE`
</div>
</example>

<example level="hard" title="Hard: Read/Write Cursor Semantics in 'r+' vs 'a+' Mode">
**Question:**
Suppose `log.txt` initially contains `"Hello"`. Predict the output of:
```python
with open("log.txt", "r+") as f:
    f.seek(0, 2)
    f.write(" World")
    f.seek(0)
    print(f.read())
```
Explain what would happen if `log.txt` were opened in `"a+"` mode and `f.read()` were called immediately *without* `f.seek(0)`.

**Step-by-Step Solution:**
1. In `"r+"` mode, `f.seek(0, 2)` moves the cursor `0` bytes from EOF (offset `5`).
2. `f.write(" World")` appends `" World"`, making the file `"Hello World"`.
3. `f.seek(0)` rewinds to offset `0`, so `f.read()` prints `Hello World`.
4. **Contrast with `"a+"`:** `"a+"` initializes the cursor at **EOF**. Calling `f.read()` without `f.seek(0)` reads from EOF and returns an empty string `""`.

<div class="example-answer-box">
🎯 **Verified Result:** Prints `Hello World`; in `"a+"` mode without `f.seek(0)`, `f.read()` returns `""`.
</div>
</example>