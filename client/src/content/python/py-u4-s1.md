### 1. Complete 9-Tier File Access Modes Matrix

| Mode | Initial Cursor Position | File Existence Requirement | Truncation Behavior |
| :---: | :--- | :--- | :--- |
| `'r'` | Beginning (offset 0) | **File must exist** (raises `FileNotFoundError`) | No truncation |
| `'w'` | Beginning (offset 0) | Created automatically if absent | **Immediate truncation to 0 bytes!** |
| `'a'` | End of File (EOF) | Created automatically if absent | No truncation; all writes append |
| `'r+'` | Beginning (offset 0) | **File must exist** | Overwrites in-place from pointer |
| `'w+'` | Beginning (offset 0) | Created automatically if absent | **Truncates existing file to 0 bytes!** |
| `'a+'` | End of File (EOF) | Created automatically if absent | Writes append; reading requires `seek(0)` |

### 2. The Context Manager Protocol (`with` Statement)

Always open files using `with open(...) as f:`. It implements the context management protocol (`__enter__` and `__exit__`), guaranteeing deterministic file handle cleanup and operating system (OS) descriptor release even if unhandled runtime exceptions occur!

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