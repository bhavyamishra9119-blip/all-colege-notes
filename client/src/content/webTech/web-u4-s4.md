> 🟢 **EXAM WEIGHTAGE:** 26–30 Marks | Strictly Aligned with Official 2026–27 Curriculum

> 📊 **Table 5.1: The Standard CSS Box Model (Content, Padding, Border, and Margin)**

| Box Model Layer | Function | CSS Properties | Default Sizing Behavior |
| :--- | :--- | :--- | :--- |
| **Content Area** | Inner area where text, images, and child elements render | `width`, `height`, `min-width` | Defined by element or CSS dimensions |
| **Padding** | Transparent space between content and outer border | `padding`, `padding-top`, etc. | Clears an area around the content |
| **Border** | Visible boundary surrounding padding and content | `border`, `border-width`, `border-style` | Inherits or sets line style & color |
| **Margin** | Transparent space separating element from neighbors | `margin`, `margin: auto` | Can collapse vertically with sibling margins |

---

> 📊 **Table 6.1: Comparison Matrix of Display & Visibility Modes**

| Property / Value | Starts New Line? | Respects `width` / `height`? | Vertical Margin & Padding? | Space Reserved? |
| :--- | :--- | :--- | :--- | :--- |
| `display: block` | Yes (before & after) | Yes | Yes (all 4 sides) | Yes |
| `display: inline` | No (flows inline) | No (ignored) | Horizontal margins only; top/bottom margin ignored | Yes (content width) |
| `display: inline-block` | No (flows inline) | Yes | Yes (all 4 sides) | Yes |
| `display: none` | Not Applicable (removed) | Not Applicable | Not Applicable | No (collapsed) |
| `visibility: hidden` | Retains original type | Yes | Yes | Yes (blank hole) |

---

#### 6.2 Positioning Elements (`position`, Offsets, and `z-index`)

- **Offset Properties:** `top`, `right`, `bottom`, and `left` shift a positioned element (any element whose `position` is **not** `static`) relative to its reference container.
  1. **`position: static` (Default):** Element obeys normal document flow. Offsets (`top`/`left`/`right`/`bottom`) and `z-index` have **no effect**.
  2. **`position: relative`:** Element remains in normal flow and keeps its original space, while its visual box shifts relative to its own normal spot. Also establishes a containing block for `absolute` children.
  3. **`position: absolute`:** Removed from normal flow (zero flow space reserved). Positioned relative to its nearest positioned ancestor (`relative`, `absolute`, `fixed`, or `sticky`); if none exists, it anchors to the root `<html>` document.
  4. **`position: fixed`:** Removed from normal flow and locked permanently to the browser viewport. Stays fixed on screen when scrolling (used for sticky navbars or "Back to Top" buttons).
  5. **`position: sticky`:** Hybrid mode — acts `relative` while scrolling normally until reaching an offset threshold (e.g., `top: 0`), then locks like `fixed` until its parent container scrolls out of view.
- **Stacking Order (`z-index`):** Controls overlap depth along the Z-axis for positioned elements. Accepts integers (negative, `0`, positive); a higher `z-index` paints on top of a lower one.

```mermaid
flowchart LR
    P1["1. position: relative<br/>Original space kept<br/>Shifted by top: 36px, left: 50px"]
    P2["2. position: absolute<br/>Inside relative parent<br/>Removed from normal flow"]
    P3["3. position: fixed<br/>Anchored to Browser Viewport<br/>Stays locked on scroll"]

    P1 --- P2 --- P3

    style P1 fill:#eff6ff,stroke:#2563eb,color:#1e3a8a,stroke-width:2px
    style P2 fill:#ecfdf5,stroke:#16a34a,color:#14532d,stroke-width:2px
    style P3 fill:#fff7ed,stroke:#ea580c,color:#7c2d12,stroke-width:2px
```

> 🖼️ **Figure 6.1: Visual Geometry of `relative`, `absolute` (inside Positioned Parent), and `fixed` Positioning**

> 📊 **Table 6.2: Summary Reference Matrix of All Five CSS `position` Values**

| Value | In Normal Flow? | Reference Coordinate System | Offsets & `z-index` Active? | Moves on Scroll? |
| :--- | :--- | :--- | :--- | :--- |
| `static` | Yes | Normal document flow | No | Yes |
| `relative` | Yes (space kept) | Its own original normal position | Yes | Yes |
| `absolute` | No | Nearest positioned ancestor (else `<html>`) | Yes | Yes |
| `fixed` | No | Browser viewport window | Yes | No (locked) |
| `sticky` | Yes (until threshold) | Nearest scrolling ancestor / viewport | Yes | Stops at offset |

> 💡 **Worked Example 6.1: Coordinate & Stacking Trace for Nested Positioning**
>
> **Given:** A parent box `.card` (`position: relative; width: 400px; height: 200px;`) starts at screen coordinates $(50, 100)$. Inside it are Box A (`position: absolute; top: 20px; left: 30px; z-index: 2;`) and overlapping Box B (`position: absolute; top: 25px; left: 40px; z-index: 5;`).
>
> 1. **Containing Block:** Because `.card` has `position: relative`, it acts as the origin $(0, 0)$ for both absolute children.
> 2. **Screen Coordinates of Box A:** $x = 50 + 30 = \mathbf{80\text{px}}$, $y = 100 + 20 = \mathbf{120\text{px}}$ (where $x$ is distance from left and $y$ is distance from top).
> 3. **Screen Coordinates of Box B:** $x = 50 + 40 = \mathbf{90\text{px}}$, $y = 100 + 25 = \mathbf{125\text{px}}$.
> 4. **Stacking Visibility:** Since `z-index` of Box B ($5$) $>$ Box A ($2$), **Box B** renders on top of Box A in the overlapping region.

#### 6.3 Floating and Clearing Elements (`float` & `clear`)

- **`float` Property:** Pushes an element to the left or right edge of its container while surrounding inline text wraps around it:
  - `float: left;` — Shifts element left; subsequent text wraps along its right side.
  - `float: right;` — Shifts element right; subsequent text wraps along its left side.
  - `float: none;` — Default; element stays in normal flow.
- **`clear` Property:** Forces an element below preceding floated boxes onto a fresh line:
  - `clear: left;` (clears left floats), `clear: right;` (clears right floats), `clear: both;` (clears all floats — standard for footers), `clear: none;` (default).
- **The Parent Container Collapse Problem:** Because floated children leave normal flow, a parent holding **only** floated children collapses to `height: 0px`.
- **Three Exam-Standard Solutions to Container Collapse:**
  1. **Overflow Method:** Set `overflow: auto;` or `overflow: hidden;` on the parent container to create a new **BFC** (Block Formatting Context).
  2. **Clearfix Hack (Recommended Best Practice):** Add a CSS pseudo-element rule to the parent:
     ```css
     .clearfix::after { content: ""; display: table; clear: both; }
     ```
  3. **Empty Clearing Element (Legacy):** Insert `<div style="clear: both;"></div>` as the last child inside the parent.

```mermaid
flowchart LR
    F1["1. float: left + clear: both<br/>Text wraps around float<br/>Footer drops below"]
    F2["2. Parent Collapse Bug<br/>Floated children leave flow<br/>Parent height shrinks to 0px"]
    F3["3. Clearfix / overflow: auto<br/>::after with clear: both<br/>Parent wraps children cleanly"]

    F1 --> F2 --> F3

    style F1 fill:#eff6ff,stroke:#2563eb,color:#1e3a8a,stroke-width:2px
    style F2 fill:#fee2e2,stroke:#dc2626,color:#991b1b,stroke-width:2px
    style F3 fill:#dcfce7,stroke:#16a34a,color:#166534,stroke-width:2px
```

> 🖼️ **Figure 6.2: Float Text Wrapping, Parent Container Height Collapse Bug, and Clearfix Resolution**

---

### 7. List Styles in CSS

#### 7.1 Core CSS List Properties

- **HTML List Types Targeted:** CSS list properties style unordered lists (`<ul>`, default bullet = `disc`), ordered lists (`<ol>`, default marker = `decimal`), and individual `<li>` items.
- **`list-style-type`:** Sets the marker shape or numbering system:
  - **Unordered Values:** `disc` (filled circle), `circle` (hollow ring), `square` (filled square), `none` (removes marker).
  - **Ordered Values:** `decimal` (`1, 2, 3`), `decimal-leading-zero` (`01, 02, 03`), `lower-roman` (`i, ii, iii`), `upper-roman` (`I, II, III`), `lower-alpha` (`a, b, c`), `upper-alpha` (`A, B, C`), `lower-greek` ($\alpha, \beta, \gamma$).
- **`list-style-image`:** Replaces standard markers with a custom image icon via `list-style-image: url("arrow.png");` (default: `none`). Always pair with a fallback `list-style-type`.
- **`list-style-position`:** Controls where the marker sits relative to the `<li>` content box:
  - **`outside` (Default):** Marker sits in the left padding area; wrapped second lines align neatly under the start of the text (hanging indent).
  - **`inside`:** Marker becomes part of the text flow; wrapped second lines flow directly underneath the marker.
- **`list-style` Shorthand:** `list-style: [list-style-type] [list-style-position] [list-style-image];` (e.g., `list-style: square inside url("dot.png");`).
- **Removing Default Browser Indentation:** Browsers add ~`40px` left padding and vertical margins to `<ul>`/`<ol>`. Reset them with `ul { list-style-type: none; margin: 0; padding: 0; }` when building navbars.

```mermaid
flowchart LR
    Out["list-style-position: outside (Default)<br/>Marker sits outside text box<br/>Wrapped lines align flush with text (hanging indent)"]
    In["list-style-position: inside<br/>Marker sits inside text box<br/>Wrapped lines flow directly under the marker"]

    Out --- In

    style Out fill:#eff6ff,stroke:#2563eb,color:#1e3a8a,stroke-width:2px
    style In fill:#ecfdf5,stroke:#16a34a,color:#14532d,stroke-width:2px
```

> 🖼️ **Figure 7.1: Alignment Geometry of `list-style-position: outside` vs. `list-style-position: inside`**

---

#### 💻 Written Code Example & Layout: CSS Positioning Mechanics: Static, Relative, Absolute & Fixed

<!-- CSS Positioning Mechanics: Static, Relative, Absolute & Fixed -->
```html
<div class="parent-relative">
    Parent Container (position: relative)
    <div class="child-absolute">Absolute Child (top: 5px, right: 5px)</div>
</div>
```
```css
.parent-relative {
    position: relative;
    width: 280px;
    height: 100px;
    background: #eff6ff;
    border: 2px dashed #3b82f6;
    padding: 10px;
}
.child-absolute {
    position: absolute;
    top: 5px;
    right: 5px;
    background: #dc2626;
    color: #ffffff;
    padding: 4px 8px;
    border-radius: 4px;
    font-size: 10px;
}
```

**Visual Rendered Behavior:**
<div class='pdf-callout' style='background: #f0fdf4; border-left-color: #16a34a;'>🌐 <strong>Browser Output:</strong> Demonstrates absolute positioning anchored relative to the nearest positioned ancestor (position: relative).</div>

> 📌 **IMPORTANT NOTES & EXAM HIGHLIGHTS:**
> - `position: fixed` is anchored to the viewport and remains visible during scrolling.
> - `position: absolute` looks upward for the nearest ancestor with a non-static `position`.

> ⚠️ **MISTAKES TO AVOID:**
> - Using `position: absolute` without a `relative` parent, causing the element to anchor to `<html>`.
> - Uncontrolled `z-index` wars without knowing which elements establish stacking contexts.

---

<example level="easy" title="Easy: Fixing display: inline Sizing & list-style-position">
**Question:**
1. A developer sets `width: 120px; height: 40px;` on `<span class="tag">CSS</span>`, but the browser ignores both dimensions. Why, and what single CSS property fixes it while keeping the element inline?
2. How does `list-style-position: inside` differ visually from `outside` on wrapped multi-line `<li>` items?

**Step-by-Step Solution:**
1. **Why `<span>` Ignores Width/Height:** `<span>` defaults to `display: inline`, which ignores `width`, `height`, and top/bottom margins. Setting **`display: inline-block;`** allows it to flow inline while respecting `width` and `height`.
2. **`inside` vs. `outside`:** `outside` (default) places the bullet in the left padding area so wrapped lines align neatly under the text (hanging indent); `inside` places the bullet inside the content box so wrapped lines flow directly beneath the bullet.

<div class="example-answer-box">
🎯 **Verified Result:** Use `display: inline-block;` to apply `width`/`height` to inline elements; `outside` creates a hanging indent while `inside` wraps text beneath the bullet.
</div>
</example>

<example level="medium" title="Medium: Tracing Absolute Positioning Coordinates & z-index Stacking">
**Question:**
A container `.board` (`position: relative; width: 500px; height: 300px;`) has its top-left corner at screen coordinates $(100, 80)$. Inside `.board` are two overlapping badges:
- `.badge-1`: `position: absolute; top: 15px; left: 25px; z-index: 10;`
- `.badge-2`: `position: absolute; top: 20px; left: 30px; z-index: 3;`

Find the exact screen $(x, y)$ coordinates of both badges and state which badge appears on top.

**Step-by-Step Solution:**
1. **Containing Block:** Because `.board` has `position: relative`, its top-left $(100, 80)$ acts as $(0, 0)$ for both absolute children.
2. **`.badge-1` Coordinates:** $x = 100 + 25 = \mathbf{125\text{ px}}$, $y = 80 + 15 = \mathbf{95\text{ px}}$.
3. **`.badge-2` Coordinates:** $x = 100 + 30 = \mathbf{130\text{ px}}$, $y = 80 + 20 = \mathbf{100\text{ px}}$.
4. **Stacking Order:** Since `z-index` of `.badge-1` ($10$) $>$ `.badge-2` ($3$), **`.badge-1`** renders on top.

<div class="example-answer-box">
🎯 **Verified Result:** `.badge-1` at `(125, 95)`, `.badge-2` at `(130, 100)`; **`.badge-1`** stacks on top (`z-index: 10 > 3`).
</div>
</example>

<example level="hard" title="Hard: Solving Float Parent Collapse with Clearfix & Sticky Header">
**Question:**
A page has a `.toolbar` that should stick to the top of the viewport once scrolled past `top: 0`, and a `.gallery` container holding two floated cards (`.left-card { float: left; width: 48%; }` and `.right-card { float: right; width: 48%; }`), followed by a `<footer>`.
1. Why does `.gallery` collapse to `0px` height and why might `<footer>` slide up between the cards?
2. Write the complete CSS fixing `.toolbar` (`sticky`), `.gallery` (`::after` clearfix), and `<footer>` (`clear: both`).

**Step-by-Step Solution:**
1. **Root Cause:** Floated children are removed from normal document flow, so `.gallery` has zero in-flow height (collapsing to `0px`) and `<footer>` flows up into the remaining space.
2. **Complete CSS Fix:**
```css
.toolbar {
  position: sticky;
  top: 0;
  z-index: 100;
  background: #ffffff;
}

.gallery::after {
  content: "";
  display: table;
  clear: both;
}

.left-card  { float: left;  width: 48%; }
.right-card { float: right; width: 48%; }

footer {
  clear: both;
}
```

<div class="example-answer-box">
🎯 **Verified Result:** `.gallery::after { content: ""; display: table; clear: both; }` restores parent height, `footer { clear: both; }` drops the footer below floats, and `position: sticky; top: 0;` pins `.toolbar`.
</div>
</example>
