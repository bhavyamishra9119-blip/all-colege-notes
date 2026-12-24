> 🟢 **EXAM WEIGHTAGE:** 26–30 Marks | Strictly Aligned with Official 2026–27 Curriculum

- **Repeating Radial:** `repeating-radial-gradient(circle, #1b365d 0, #0f766e 15px)` creates concentric rings.
- **3. Conic Gradients:** Color transitions sweep rotationally around a center point (like a pie chart or color wheel): `conic-gradient(from 0deg at center, red, yellow, green, blue, red)`.

```mermaid
flowchart LR
    subgraph Compass["Linear Gradient Angle Compass"]
      C0["0 deg (to top)"] --- C90["90 deg (to right)"]
      C90 --- C180["180 deg (to bottom / default)"]
      C180 --- C270["270 deg (to left)"]
    end

    subgraph Linear["Linear Axis Stops"]
      L1["0% Start Color"] -->|45 deg axis| L2["55% Mid Stop"] --> L3["100% End Color"]
    end

    subgraph Radial["Radial Gradient Radiation"]
      R1["Center Origin (50% 50%)"] -->|Radiates outward| R2["Outer Edge Stops"]
    end

    style C0 fill:#eff6ff,stroke:#2563eb,color:#1e3a8a
    style C90 fill:#dbeafe,stroke:#2563eb,color:#1e3a8a
    style C180 fill:#bfdbfe,stroke:#2563eb,color:#1e3a8a
    style C270 fill:#eff6ff,stroke:#2563eb,color:#1e3a8a
    style L1 fill:#ecfdf5,stroke:#16a34a,color:#14532d
    style L2 fill:#dcfce7,stroke:#16a34a,color:#14532d
    style L3 fill:#bbf7d0,stroke:#16a34a,color:#14532d
    style R1 fill:#fff7ed,stroke:#ea580c,color:#7c2d12
    style R2 fill:#ffedd5,stroke:#ea580c,color:#7c2d12
```

> 🖼️ **Figure 4.1: CSS Linear Gradient Angle Compass (Clockwise from 0° North), Linear Axis Stops, and Radial Gradient Radiation**

> 💡 **Worked Example 4.1: RGB-to-Hex Conversion & Gradient Syntax**
>
> **1. Convert `rgb(27, 54, 93)` to Hexadecimal** (Divide each channel by 16: Quotient = 1st hex digit, Remainder = 2nd hex digit):
> - **Red `27`:** $27 \div 16 = 1\text{ rem } 11\text{ (B)} \Rightarrow \mathbf{1B}$
> - **Green `54`:** $54 \div 16 = 3\text{ rem } 6 \Rightarrow \mathbf{36}$
> - **Blue `93`:** $93 \div 16 = 5\text{ rem } 13\text{ (D)} \Rightarrow \mathbf{5D}$ $\Rightarrow$ **Final Hex = `#1B365D`**
>
> **2. Layered Gradient + Background Code:**
> ```css
> .hero-panel {
>   background-color: #1B365D; /* Fallback for legacy browsers */
>   background-image: linear-gradient(135deg, rgba(27, 54, 93, 0.9) 0%, #0F766E 100%);
>   background-repeat: no-repeat;
>   background-size: cover;
> }
> ```

---

### 5. Creating Boxes and Columns using CSS

#### 5.1 Creating Boxes: The CSS Box Model

- **Fundamental Concept:** In CSS layout, every HTML element forms a rectangular box with four concentric layers from inside out: **Content â†’ Padding â†’ Border â†’ Margin**.
  1. **Content Area:** Holds actual text, images, or child elements. Controlled by `width`, `height`, `min-width`, `max-width`, `min-height`, `max-height`, and `overflow` (`visible`, `hidden`, `scroll`, `auto`).
  2. **Padding:** Transparent inner cushion between Content and Border; inherits the element's background color/image. Cannot be negative.
  3. **Border:** Visible perimeter around Padding and Content. Controlled via `border-width`, `border-style` (`solid`, `dashed`, `dotted`, `double`, `groove`, `ridge`, `inset`, `outset`, `none`), `border-color`, and `border-radius` (`50%` on a square makes a circle).
  4. **Margin:** Transparent outer buffer separating the element from neighbors. Can be negative, and supports `margin: 0 auto;` to horizontally center a block element with a defined width.
- **Clockwise TRBL (Top, Right, Bottom, Left) Shorthand Rule (for `padding` & `margin`):**
  - **1 value:** `10px` â†’ all 4 sides = `10px`.
  - **2 values:** `10px 20px` â†’ Top/Bottom = `10px`, Left/Right = `20px`.
  - **3 values:** `10px 20px 30px` â†’ Top = `10px`, Left/Right = `20px`, Bottom = `30px`.
  - **4 values:** `10px 20px 30px 40px` â†’ Top, Right, Bottom, Left (clockwise).
- **Vertical Margin Collapsing:** When two vertical block margins touch (e.g., `margin-bottom: 20px` above `margin-top: 30px`), they do **not** add to `50px`; they collapse into the larger margin: $\text{Final Gap} = \max(M_1, M_2) = 30\text{px}$. Horizontal margins never collapse.
- **`outline` vs. `border`:** `outline` draws a line outside the border edge, takes **zero** layout space, and does not change total box dimensions.
- **`content-box` vs. `border-box`:** Under default `content-box`, `width` sets Content only (Padding & Border add outside). Under modern `border-box`, `width` equals Content + Padding + Border combined so the box size stays exact.

<div class="visual-enrichment-card">
  <div class="visual-card-header">📊 THE CSS BOX MODEL &amp; DIMENSIONAL CALCULATION FORMULA</div>
  <div class="visual-diagram-container">
    <svg width="100%" height="220" viewBox="0 0 760 220" xmlns="http://www.w3.org/2000/svg">
      <!-- Outer Margin Box -->
      <rect x="80" y="20" width="600" height="175" rx="8" fill="#ffedd5" stroke="#ea580c" stroke-dasharray="4,3" stroke-width="2"/>
      <text x="100" y="42" font-family="Inter, sans-serif" font-size="11" font-weight="bold" fill="#c2410c">MARGIN (Clears area outside border; transparent)</text>

      <!-- Border Box -->
      <rect x="120" y="50" width="520" height="120" rx="6" fill="#fef3c7" stroke="#d97706" stroke-width="2.5"/>
      <text x="140" y="70" font-family="Inter, sans-serif" font-size="11" font-weight="bold" fill="#92400e">BORDER (Goes around padding and content)</text>

      <!-- Padding Box -->
      <rect x="160" y="78" width="440" height="75" rx="4" fill="#dcfce7" stroke="#16a34a" stroke-width="1.5"/>
      <text x="180" y="96" font-family="Inter, sans-serif" font-size="11" font-weight="bold" fill="#166534">PADDING (Clears an area around the content)</text>

      <!-- Content Box -->
      <rect x="220" y="105" width="320" height="35" rx="3" fill="#dbeafe" stroke="#2563eb" stroke-width="2"/>
      <text x="380" y="127" font-family="Inter, sans-serif" font-size="12" font-weight="bold" fill="#1e40af" text-anchor="middle">CONTENT (Text, Images, Video) [width × height]</text>

      <text x="380" y="210" font-family="Inter, sans-serif" font-size="11" font-weight="bold" fill="#0f172a" text-anchor="middle">Total Rendered Width = width + padding-left + padding-right + border-left + border-right + margin-left + margin-right</text>
    </svg>
  </div>
</div>

| CSS Layout Model | Dimensionality | Primary Design Use Case | Browser Positioning Mechanism |
| :--- | :--- | :--- | :--- |
| **Normal Flow (Block/Inline)** | 1D (1-Dimensional) Vertical Stacking | Standard text articles, linear document flows | Default static document flow |
| **CSS Flexbox (`display: flex`)** | **1-Dimensional** (Row OR Column) | Navbars, button groups, card alignments, modal centers | Main-axis (`justify-content`) & Cross-axis (`align-items`) |
| **CSS Grid (`display: grid`)** | **2-Dimensional** (Rows AND Columns) | Master dashboard templates, photo galleries, magazine grids | `grid-template-columns` and `grid-template-rows` tracks |

- **Box Model Exact Dimension Equations** (where $PL$ = `padding-left`, $PR$ = `padding-right`, $BL$ = `border-left`, $BR$ = `border-right`, $ML$ = `margin-left`, $MR$ = `margin-right`):
  1. **Standard (`box-sizing: content-box`):** $\text{Total Rendered Width} = \text{width} + PL + PR + BL + BR$
  2. **Border-Box (`box-sizing: border-box`):** $\text{Total Rendered Width} = \text{width}$; $\text{Actual Content Width} = \text{width} - (PL + PR + BL + BR)$
  3. **Total Horizontal Layout Space Occupied:** $\text{Total Rendered Width} + ML + MR$

> 💡 **Worked Example 5.1 (Numerical): Computing Box Dimensions**
>
> **Given:** A `<div>` has `width: 300px; height: 150px; padding: 15px 20px; border: 5px solid navy; margin: 10px 25px;`. Calculate total visible width, total visible height, and total horizontal space occupied under **(a) `content-box`** and **(b) `border-box`**.
>
> 1. **Extract Side Values:** $PT = PB = 15\text{px}$, $PL = PR = 20\text{px}$; $B_{\text{all}} = 5\text{px}$ (all 4 sides); $MT = MB = 10\text{px}$, $ML = MR = 25\text{px}$.
> 2. **Case (a) `box-sizing: content-box`:**
>    - Visible Width = $300 + 20 + 20 + 5 + 5 = \mathbf{350\text{px}}$
>    - Visible Height = $150 + 15 + 15 + 5 + 5 = \mathbf{190\text{px}}$
>    - Total Horizontal Space (incl. margin) = $350 + 25 + 25 = \mathbf{400\text{px}}$
> 3. **Case (b) `box-sizing: border-box`:**
>    - Visible Width = $\mathbf{300\text{px}}$; Actual Content Width = $300 - (20 + 20 + 5 + 5) = \mathbf{250\text{px}}$
>    - Visible Height = $\mathbf{150\text{px}}$; Actual Content Height = $150 - (15 + 15 + 5 + 5) = \mathbf{110\text{px}}$
>    - Total Horizontal Space (incl. margin) = $300 + 25 + 25 = \mathbf{350\text{px}}$

#### 5.2 Creating Columns using CSS (Multi-Column Layout)

- **Purpose:** CSS Multi-Column Layout automatically splits continuous content into balanced vertical newspaper-style columns without extra `<div>` wrappers.
- **`column-count`:** Sets the exact number of columns (e.g., `column-count: 3;`).
- **`column-width`:** Suggests the optimal minimum width of each column (e.g., `column-width: 180px;`); the browser calculates how many columns fit cleanly.
- **`columns` Shorthand:** Combines both: `columns: 200px 3;` (up to 3 columns, each at least `200px` wide).
- **`column-gap`:** Sets the horizontal gutter spacing between columns (default: `normal` $\approx$ `1em`).
- **`column-rule`:** Draws a vertical divider line down the middle of the gap (uses **zero** extra width). Shorthand for `column-rule-width`, `column-rule-style`, and `column-rule-color` (e.g., `column-rule: 2px solid #cbd5e1;`).
- **`column-span`:** Applied to a child element (like `<h2>`) — `column-span: all;` stretches it across all columns; `none` keeps it inside one column.
- **`column-fill`:** `balance` (default — equalizes content height across columns) or `auto` (fills columns sequentially).

```mermaid
flowchart TD
    Hdr["Heading with column-span: all (Spans Full Container Width)"]
    Hdr --> C1["Column 1<br/>column-width"]
    Hdr --> G1["column-gap + column-rule"]
    Hdr --> C2["Column 2<br/>column-width"]
    Hdr --> G2["column-gap + column-rule"]
    Hdr --> C3["Column 3<br/>column-count: 3"]

    style Hdr fill:#eff6ff,stroke:#2563eb,color:#1e3a8a,stroke-width:2px
    style C1 fill:#ecfdf5,stroke:#16a34a,color:#14532d
    style C2 fill:#ecfdf5,stroke:#16a34a,color:#14532d
    style C3 fill:#ecfdf5,stroke:#16a34a,color:#14532d
    style G1 fill:#fff7ed,stroke:#ea580c,color:#7c2d12
    style G2 fill:#fff7ed,stroke:#ea580c,color:#7c2d12
```

> 🖼️ **Figure 5.2: CSS Multi-Column Container Anatomy with Spanning Header, Column Gaps, and Divider Rules**

> 💡 **Worked Example 5.2: Multi-Column CSS & Effective Column Width Calculation**
>
> **Formula:** $\text{Effective Column Width} = \dfrac{\text{Container Content Width} - (N - 1) \times \text{column-gap}}{N}$ (where $N$ = number of columns)
>
> **Numerical:** A newspaper container has content width `960px`, `column-count: 3`, and `column-gap: 30px`. Find the width of each column.
> 1. **Number of gaps:** $N - 1 = 3 - 1 = 2$. Total gap width = $2 \times 30\text{px} = 60\text{px}$.
> 2. **Effective Column Width:** $(960 - 60) \div 3 = 900 \div 3 = \mathbf{300\text{px}}$ per column (`column-rule` takes zero extra space).
> ```css
> .article {
>   width: 960px;
>   column-count: 3;
>   column-gap: 30px;
>   column-rule: 1px solid #94a3b8;
> }
> .article h2 {
>   column-span: all;
>   text-align: center;
> }
> ```

---

### 6. Displaying, Positioning, and Floating an Element

#### 6.1 Displaying Elements (`display` & `visibility`)

- **Normal Document Flow:** By default, block-level elements (`<div>`, `<p>`, `<h1>`) start on a new line and stretch to `100%` available width, while inline elements (`<span>`, `<a>`, `<strong>`) sit side-by-side and occupy only their content's width.
- **Overriding Behavior with `display`:** Converts any element's rendering box type — commonly used to turn inline `<a>` links into button-like boxes (`inline-block`) or hide elements completely (`none`).
- **Exam Favorite — `display: none` vs. `visibility: hidden`:** `display: none` removes the element completely from the layout tree (zero space reserved); `visibility: hidden` hides the element visually while preserving its empty layout box.

---

#### 💻 Written Code Example & Layout: CSS Box Model: content-box vs border-box

<!-- CSS Box Model: content-box vs border-box -->
```html
<div class="box content-box">Box 1: content-box (Width 200 + 40 pad + 10 border = 250px!)</div>
<div class="box border-box">Box 2: border-box (Width stays strictly 200px!)</div>
```
```css
.box {
    width: 200px;
    height: 80px;
    padding: 20px;
    border: 5px solid #2563eb;
    margin: 10px 0;
    color: #ffffff;
    font-weight: bold;
    font-size: 11px;
}
.content-box { box-sizing: content-box; background: #ea580c; }
.border-box  { box-sizing: border-box;  background: #16a34a; }
```

**Visual Rendered Behavior:**
<div class='pdf-callout' style='background: #f0fdf4; border-left-color: #16a34a;'>🌐 <strong>Browser Output:</strong> Visually contrasts default content-box with modern border-box where padding and borders are absorbed inside the specified width.</div>

> 📌 **IMPORTANT NOTES & EXAM HIGHLIGHTS:**
> - Total width in `content-box` = `width + padding-left + padding-right + border-left + border-right`.
> - **Best Practice:** Apply `* { box-sizing: border-box; }` globally across all projects.

> âš ï¸ **MISTAKES TO AVOID:**
> - Forgetting that adjacent vertical margins collapse into `max(M1, M2)`.
> - Expecting percentage widths (like `50%`) to fit side-by-side when padding/border is added under `content-box`.

---

<example level="easy" title="Easy: Margin Collapsing & display: none vs. visibility: hidden">
**Question:**
1. Box A has `margin-bottom: 24px;` and sits directly above Box B with `margin-top: 16px;`. What is the final vertical gap between Box A and Box B?
2. If you apply `display: none;` vs. `visibility: hidden;` to Box A, which one leaves a blank empty space on screen?

**Step-by-Step Solution:**
1. **Vertical Margin Collapse:** Adjacent vertical block margins collapse to $\max(M_1, M_2) = \max(24\text{ px}, 16\text{ px}) = \mathbf{24\text{ px}}$ (not $40\text{ px}$).
2. **`display: none` vs. `visibility: hidden`:** **`visibility: hidden`** hides Box A visually while **preserving its empty layout space**; `display: none` removes it completely from the layout tree (zero space reserved).

<div class="example-answer-box">
🎯 **Verified Result:** Collapsed vertical gap = `24px`; `visibility: hidden` keeps the empty space, whereas `display: none` collapses it.
</div>
</example>

<example level="medium" title="Medium: Numerical Box Model Calculation (content-box vs. border-box)">
**Question:**
A `<div class="panel">` has:
`width: 240px; height: 100px; padding: 10px 15px; border: 4px solid #1e293b; margin: 12px 20px;`
Compute the **Visible Width**, **Actual Content Width**, and **Total Horizontal Space Occupied** under:
1. `box-sizing: content-box`
2. `box-sizing: border-box`

**Step-by-Step Solution:**
Extract horizontal values: `PL = PR = 15px`, `BL = BR = 4px`, `ML = MR = 20px`.
1. **Under `content-box`:**
   - Actual Content Width = `240px`
   - Visible Width = $240 + 15 + 15 + 4 + 4 = \mathbf{278\text{ px}}$
   - Total Horizontal Space = $278 + 20 + 20 = \mathbf{318\text{ px}}$
2. **Under `border-box`:**
   - Visible Width = **`240px`**
   - Actual Content Width = $240 - (15 + 15 + 4 + 4) = 240 - 38 = \mathbf{202\text{ px}}$
   - Total Horizontal Space = $240 + 20 + 20 = \mathbf{280\text{ px}}$

<div class="example-answer-box">
🎯 **Verified Result:** `content-box`: Visible=`278px`, Content=`240px`, Total=`318px`; `border-box`: Visible=`240px`, Content=`202px`, Total=`280px`.
</div>
</example>

<example level="hard" title="Hard: Designing a Multi-Column Newspaper Layout & Calculating Column Width">
**Question:**
A magazine article container has `width: 1000px; padding: 20px; box-sizing: border-box;`, `column-count: 4;`, `column-gap: 24px;`, and a `2px solid #94a3b8` vertical divider rule. Its `<h2>` headline must span across all 4 columns.
1. Compute the exact **effective width of each column**.
2. Write the complete CSS for `.magazine` and `.magazine h2`.

**Step-by-Step Solution:**
1. **Effective Column Width:**
   - Because `box-sizing: border-box` is set, Content Width = $1000 - (20 + 20) = 960\text{ px}$.
   - Number of gaps between $N = 4$ columns is $N - 1 = 3$.
   - Total gap width = $3 \times 24\text{ px} = 72\text{ px}$ (`column-rule` takes zero extra space).
   - Effective Column Width = $(960 - 72) \div 4 = 888 \div 4 = \mathbf{222\text{ px}}$.
2. **CSS Implementation:**
```css
.magazine {
  width: 1000px;
  padding: 20px;
  box-sizing: border-box;
  column-count: 4;
  column-gap: 24px;
  column-rule: 2px solid #94a3b8;
}

.magazine h2 {
  column-span: all;
  text-align: center;
}
```

<div class="example-answer-box">
🎯 **Verified Result:** Content width = `960px`, total gap = `72px`, effective width per column = `222px`; `column-span: all;` stretches `<h2>` across all 4 columns.
</div>
</example>
