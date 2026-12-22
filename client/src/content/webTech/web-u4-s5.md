> 🟢 **EXAM WEIGHTAGE:** 26 - 30 Marks | Strictly Aligned with Official 2026–27 Curriculum

- **WORKED EXAMPLE 7.1:** HORIZONTAL NAVIGATION BAR USING CSS LIST STYLES
- **Exam Question:** Write CSS to convert an HTML unordered list into a clean horizontal navigation
bar with hover effects.
ul.navbar {
- **list-style-type:** none; /* Removes default bullets */
- **margin:** 0; padding: 0;
- **background-color:** #1b365d;
- **overflow:** hidden;      /* Prevents parent collapse from floated li */
}
ul.navbar li {
- **float:** left;           /* Arranges items horizontally */
}
ul.navbar li a {
- **display:** block;        /* Makes entire padded box clickable */
- **color:** #ffffff; text-decoration: none;
- **padding:** 12px 18px;
}
- **ul.navbar li a:** hover { background-color: #0f766e; }

### 8. Table Layouts in CSS


#### 8.1 Essential CSS Table Properties

- **Table Borders:** Applying border: 1px solid #1b365d; to table alone draws only the outer
perimeter. To draw internal grid lines, apply the border to table, th, td together.
- **border-collapse:** Controls whether adjacent cell borders remain distinct or merge:
- **separate (Default):** Every cell draws its own complete 4-sided border, resulting in double lines
separated by a gap.
- **collapse:** Adjacent cell borders merge into a single crisp shared line (standard for clean
professional tables).
- **border-spacing:** Sets distance between adjacent cell borders (border-spacing: 8px; or
- **border-spacing:** 10px 4px; for horizontal/vertical). Crucial Rule: Works only when border-
- **collapse:** separate is active.
- **empty-cells:** Controls whether borders and backgrounds are painted on cells containing no
content — show (default) or hide. Works only when border-collapse: separate.
- **caption-side:** Places the HTML <caption> element either top (default) or bottom of the table.
- **Cell Alignment & Spacing:** Use padding inside th, td for breathing room; text-align (left,
center, right) for horizontal alignment; vertical-align (top, middle, bottom) for vertical
alignment.
Fundamentals of Web Technologies • Unit-IV: CSS Study Notes

- **Readability Enhancements:** 
- **Zebra Striping:** tbody tr:nth-child(even) { background-color: #f1f5f9; }
- **Interactive Row Highlight:** tbody tr:hover { background-color: #e2e8f0; }
- **Responsive Overflow Handling:** Wrap wide tables in a <div style="overflow-x: auto;">
to enable horizontal scrolling on narrow viewports.

#### 8.2 The table-layout Algorithm (auto vs. fixed)

- **table-layout:** auto (Default): The browser must download and scan every row and cell before
calculating final column widths. Column widths automatically expand to accommodate the widest
unbreakable content (e.g., long URLs).
- **table-layout:** fixed: The browser calculates column widths purely from the declared width of
the <table> and its first row (<th> or <col> elements). If column widths are omitted, remaining
table width is divided equally among columns.
Performance & Predictability Benefit: table-layout: fixed renders large data tables
significantly faster (row-by-row streaming) and prevents long strings from distorting column
alignment.
- **border-collapse:** separate
TH 1 (Table Header cell) TH 2
TD 1 (Table Data cell, Double border) border-spacing: 8px
- **border-collapse:** collapse
TH 1 TH 2
Single Shared Grid No Gap Between Cells
- **table-layout:** auto (Content-Driven)
Scans ALL cells first; columns stretch
unevenly to fit longest cell content.
- **table-layout:** fixed (Header-Driven)
Uses 1st row widths only; fast rendering
and strict predictable column widths.


<div class="visual-enrichment-card">
  <div class="visual-card-header">📊 CSS POSITIONING TYPES &amp; DISPLAY BEHAVIORS</div>
</div>

| CSS Position Property | Offset Origin ($top, left$) | Normal Flow Behavior | Scrolling Behavior |
| :--- | :--- | :--- | :--- |
| **`static`** (Default) | Inactive (Offsets ignored) | Element stays strictly in normal document flow | Scrolls with page content normally |
| **`relative`** | Relative to its **own normal position** | Space in document flow is **strictly reserved** | Scrolls with content; visually shifted |
| **`absolute`** | Relative to **nearest non-static ancestor** | **Removed from document flow** (No space kept) | Scrolls along with its positioned container |
| **`fixed`** | Relative to the **Browser Viewport** | **Removed from document flow** | **Stays pinned to screen** during page scroll |
| **`sticky`** | Normal flow until scroll threshold | Acts relative until offset reached, then fixed | Sticks to viewport edge during container scroll |

| CSS Visibility Property | Space in Layout Reserved? | Responds to Clicks/Events? | Triggers Browser Reflow (Layout)? |
| :--- | :---: | :---: | :---: |
| **`display: none;`** | **NO** (Completely collapsed) | No | **YES** (Heavy layout recomputation) |
| **`visibility: hidden;`** | **YES** (Invisible empty box kept)| No | **NO** (Triggers repaint only; fast!) |
| **`opacity: 0;`** | **YES** (Fully transparent) | **YES** (Still clickable!) | **NO** (GPU (Graphics Processing Unit) compositor layer; fastest) |

fixed).

> 📊 **Table 8.1: Reference Comparison of table-layout: auto vs. table-layout: fixed**

- **Criterion table-layout:** auto (Default) table-layout: fixed
Column Width Basis Determined by widest content across
entire column
Determined solely by <table> & first-
row widths
Rendering Speed Slower (waits until full table loads) Faster (renders progressively row-by-
row)
Long Unbreakable
Words
Forces column wider; may break layout Obeys fixed width; wraps or clips via
overflow
Best Suited For Small tables with unpredictable data
lengths
Large data grids & strict multi-column
reports
Fundamentals of Web Technologies • Unit-IV: CSS Study Notes

- **WORKED EXAMPLE 8.1:** COMPLETE EXAM-READY CSS TABLE LAYOUT
table.marks {
- **width:** 100%;
- **table-layout:** fixed;        /* Predictable equal/explicit column widths */
- **border-collapse:** collapse;  /* Merges double borders into single crisp
grid */
- **caption-side:** bottom;       /* Places caption beneath table */
}
table.marks th, table.marks td {
- **border:** 1px solid #cbd5e1;
- **padding:** 8px 10px;
- **text-align:** left;
- **vertical-align:** middle;
}
- **table.marks th { background-color:** #1b365d; color: #ffffff; }
- **table.marks tbody tr:** nth-child(even) { background-color: #f8fafc; }
- **table.marks tbody tr:** hover { background-color: #e2e8f0; }

### 9. High-Yield Quick-Revision Cheat Sheet (Exam Capsule)


#### 9.1 Master Formulas, Key Constants & Priority Rules

- **Specificity Tuple (a, b, c, d):** Inline (1,0,0,0) > ID (0,1,0,0) > Class / Pseudo-class
(0,0,1,0) > Element (0,0,0,1) > Universal (0,0,0,0). !important overrides normal
cascade.
- **Box Model (content-box):** Total Width = width + padding-left + padding-right +
border-left + border-right.
- **Box Model (border-box):** Total Width = width; Content Width = width − (PL + PR + BL +
BR).
- **Vertical Margin Collapse:** Adjacent vertical margins collapse to max(Mtop, Mbottom) (the larger of the adjacent top and bottom margins); horizontal
margins always add.
- **Multi-Column Effective Width:** Wcol = [ Wcontainer − (N − 1) × column-gap ] ÷ N (where Wcol = effective width per column and Wcontainer = container content width).
- **Typography Constants:** Default browser root font = 16px = 1rem = 12pt; 1pt = 1/72 in ≈
- **1.333px; font-weight:** normal = 400, bold = 700.
- **Color Constants:** RGB channels = 0–255 (00–FF Hex); Alpha = 0.0 (transparent) to 1.0
- **(opaque); Linear Gradient angles:** 0° = Up, 90° = Right, 180° = Down (default).

#### 9.2 Master CSS Shorthand Syntax Reference


> 📊 **Table 9.1: Quick-Revision Shorthand Order & Mandatory Rules**

Fundamentals of Web Technologies • Unit-IV: CSS Study Notes

Shorthand
Property Exact Value Order / Pattern Example & Exam Note
font style variant weight
size/line-height family
- **font:** italic bold 14px/1.5 Arial,
sans-serif; (Size & family mandatory)
background color image position/size
repeat attachment
- **background:** #fff url(a.png)
center/cover no-repeat;
margin /
padding
top right bottom left
(Clockwise TRBL)
- **padding:** 10px 20px; (10px V (Vertical), 20px H (Horizontal))
- **border width style color border:** 2px solid #1b365d; (Style
mandatory to show border)
columns column-width column-count columns: 200px 3;
column-rule width style color column-rule: 1px dashed #64748b;
list-style type position image list-style: square outside none;

#### 9.3 Top 10 Common University Exam Mistakes to Avoid


- **1. Mistake 1:** Writing background-color: linear-gradient(...) → Fix: Gradients are CSS

images; always use background-image or background.

- **2. Mistake 2:** Applying top, left, or z-index to an element with default position: static → Fix:

Offsets and z-index work only on positioned elements (relative, absolute, fixed, sticky).

- **3. Mistake 3:** Forgetting position: relative on the parent of an absolute child → Fix: Without a

positioned ancestor, the child jumps to the root <html> viewport edges.

- **4. Mistake 4:** Setting width and height on a display: inline element (like <span>) → Fix:

- **Switch to display:** inline-block or block first.

- **5. Mistake 5:** Using border-spacing or empty-cells together with border-collapse: collapse

- **→ Fix:** Both properties take effect only under border-collapse: separate.

- **6. Mistake 6:** Putting <style> tags inside an external .css file → Fix: External .css files must

contain pure CSS rules only, zero HTML tags.

- **7. Mistake 7:** Adding margins directly into box-sizing: border-box width → Fix: border-box

includes Content + Padding + Border only; Margin always stays outside.

- **8. Mistake 8:** Confusing display: none with visibility: hidden → Fix: display: none

- **collapses space; visibility:** hidden leaves an invisible blank space.

- **9. Mistake 9:** Forgetting to clear floats before a footer or failing to fix parent container collapse →

- **Fix:** Apply clear: both on the footer and ::after clearfix (or overflow: auto) on the parent.

- **10. Mistake 10:** Omitting font-family or font-size in the font shorthand → Fix: Both are strictly

required; omitting either makes the entire declaration invalid and ignored by the browser.

#### 9.4 High-Probability B.Tech University Exam Questions (Unit-IV)

- **Short-Answer (2–3 Marks):** Differentiate display: none vs. visibility: hidden; Define CSS
specificity; Explain list-style-position: inside vs. outside; State the purpose of box-
- **sizing:** border-box; Differentiate table-layout: auto vs. fixed.
- **Long-Answer (7–10 Marks):** Compare Inline, Embedded, and External CSS with examples and
cascade precedence; Explain the CSS Box Model with a neat labeled diagram and numerical
dimension problem; Discuss all five CSS position schemes with diagrams; Explain CSS Linear
& Radial Gradients and Background properties with syntax; Demonstrate CSS Multi-Column
Layout and Float/Clearfix mechanisms with code.
Fundamentals of Web Technologies • Unit-IV: CSS Study Notes

---

#### 💻 Written Code Example & Layout: Modern CSS Flexbox Responsive 1D Layout System

<!-- Modern CSS Flexbox Responsive 1D Layout System -->
```html
<div class="flex-navbar">
    <div class="logo">Logo</div>
    <div class="nav-links">
        <span>Home</span>
        <span>Notes</span>
        <span>Contact</span>
    </div>
    <div class="user-badge">Profile</div>
</div>
```
```css
.flex-navbar {
    display: flex;
    justify-content: space-between; /* Main Axis: Distributes items */
    align-items: center;            /* Cross Axis: Centers vertically */
    background: #0f172a;
    color: #ffffff;
    padding: 10px 16px;
    border-radius: 6px;
}
.nav-links {
    display: flex;
    gap: 15px;
}
```

**Visual Rendered Behavior:**
<div class='pdf-callout' style='background: #f0fdf4; border-left-color: #16a34a;'>🌐 <strong>Browser Output:</strong> Renders a full responsive navigation bar using Flexbox main axis (justify-content) and cross axis (align-items) distribution.</div>

> 📌 **IMPORTANT NOTES & EXAM HIGHLIGHTS:**
> 
- **display: flex establishes a flex container; children become flex items.**
- **justify-content aligns along main axis; align-items aligns along cross axis.**

> ⚠️ **MISTAKES TO AVOID:**
> 
- **Confusing align-items (single line) with align-content (multi-line wrapping).**
- **Using floats or table hacks for layouts instead of Flexbox or CSS Grid.**

---

<example level="easy" title="Easy: Fixing Common CSS Table & Opacity Mistakes">
**Question:**
1. A student writes `table { border-collapse: collapse; border-spacing: 10px; }`, but no gap appears between table cells. Why?
2. Compare `opacity: 0` vs. `visibility: hidden` on a `<button>`: which one still triggers `onclick` when clicked?

**Step-by-Step Solution:**
1. **`border-spacing` Rule:** `border-spacing` **only works when `border-collapse: separate;`** is active. Under `border-collapse: collapse`, adjacent borders merge into a single shared line with zero gap.
2. **`opacity: 0` vs. `visibility: hidden`:** **`opacity: 0`** makes the button invisible on the GPU compositor layer while keeping it in the layout **and still clickable** (`onclick` fires). `visibility: hidden` disables pointer clicks.

<div class="example-answer-box">
🎯 **Verified Result:** `border-spacing` requires `border-collapse: separate;`; `opacity: 0` remains clickable whereas `visibility: hidden` ignores clicks.
</div>
</example>

<example level="medium" title="Medium: Styling a Zebra-Striped Fixed-Layout Data Table">
**Question:**
Write CSS for a `<table class="report">` that:
1. Uses `table-layout: fixed` with `100%` width and single-line collapsed borders.
2. Places the `<caption>` at the **bottom** of the table.
3. Applies `#f1f5f9` zebra striping on **even** `<tbody>` rows and `#dbeafe` on row hover.

**Step-by-Step Solution:**
```css
table.report {
  width: 100%;
  table-layout: fixed;
  border-collapse: collapse;
  caption-side: bottom;
}

table.report th,
table.report td {
  border: 1px solid #cbd5e1;
  padding: 8px 12px;
  text-align: left;
  overflow: hidden;
  text-overflow: ellipsis;
}

table.report th {
  background-color: #1e293b;
  color: #ffffff;
}

table.report tbody tr:nth-child(even) {
  background-color: #f1f5f9;
}

table.report tbody tr:hover {
  background-color: #dbeafe;
}
```

<div class="example-answer-box">
🎯 **Verified Result:** `table-layout: fixed` + `border-collapse: collapse` + `caption-side: bottom` + `tbody tr:nth-child(even)` produces a fast, predictable, zebra-striped table.
</div>
</example>

<example level="hard" title="Hard: Replacing a Float-Based List Navbar with Modern Flexbox">
**Question:**
Refactor a legacy `float: left` `<ul>` navigation bar into a modern **CSS Flexbox** navbar (`.nav-bar`) that:
1. Removes default bullets and padding from `<ul>`.
2. Places the `.brand` on the left, `.menu` items (`Home`, `Notes`, `Lab`) centered/grouped with `16px` gap, and `.login-btn` on the far right, all vertically centered.
3. Wraps gracefully on narrow screens (`flex-wrap: wrap`).

**Step-by-Step Solution:**
```html
<nav class="nav-bar">
  <div class="brand">WebTech</div>
  <ul class="menu">
    <li><a href="#home">Home</a></li>
    <li><a href="#notes">Notes</a></li>
    <li><a href="#lab">Lab</a></li>
  </ul>
  <a href="#login" class="login-btn">Login</a>
</nav>
```
```css
.nav-bar {
  display: flex;
  justify-content: space-between; /* Main axis */
  align-items: center;            /* Cross axis */
  flex-wrap: wrap;
  gap: 12px;
  background-color: #0f172a;
  color: #ffffff;
  padding: 12px 20px;
}

.menu {
  display: flex;
  gap: 16px;
  list-style: none;
  margin: 0;
  padding: 0;
}

.menu a, .login-btn {
  color: #ffffff;
  text-decoration: none;
  padding: 6px 10px;
}
```

<div class="example-answer-box">
🎯 **Verified Result:** Replacing `float: left` with `display: flex; justify-content: space-between; align-items: center;` eliminates parent collapse and aligns items cleanly on both axes.
</div>
</example>

