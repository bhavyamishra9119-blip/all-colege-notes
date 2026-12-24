> 🟢 **EXAM WEIGHTAGE:** 26–30 Marks | Strictly Aligned with Official 2026–27 Curriculum

> 📊 **Table 2.1 (Continued): Caching, Pseudo-Classes & Best Use Cases**

| Parameter | Inline CSS | Embedded (Internal) CSS | External CSS |
| :--- | :--- | :--- | :--- |
| **Browser Caching** | Not cached independently | Not cached independently | Cached by browser (faster repeat loads) |
| **Pseudo-classes** | Not supported (e.g., no `:hover`) | Fully supported | Fully supported |
| **Best Use Case** | Quick one-off testing or HTML email templates | Standalone single-page documents | All production multi-page websites |

> 💡 **Worked Example 2.1: Tracing CSS Cascade & Precedence Order**
>
> **Problem:** Given `style.css` sets `p { color: blue; font-size: 14px; }`, an embedded `<style>` block placed after `<link>` sets `p { color: green; }`, and `<body>` contains `<p style="color: red;">Hello</p>`. Determine the final rendered `color` and `font-size`.
>
> 1. **Evaluate `color`:** Three rules conflict (External: `blue`, Embedded: `green`, Inline: `red`). Inline CSS has the highest normal specificity `(1, 0, 0, 0)` $\Rightarrow$ Final `color` = **`red`**.
> 2. **Evaluate `font-size`:** Only External CSS defines `font-size: 14px`; neither Embedded nor Inline overrides it $\Rightarrow$ Final `font-size` = **`14px`** (properties merge across sheets).

---

### 3. Text Formatting, Fonts, and Text Styles in CSS

#### 3.1 CSS Text Formatting & Text Style Properties

- **`color`:** Sets the foreground color of text (inherited by child elements).
- **`text-align`:** Controls horizontal alignment inside a block container — `left`, `right`, `center`, or `justify` (stretches lines so left and right edges align flush).
- **`text-align-last`:** Aligns specifically the final line of a justified or multi-line paragraph (`left`, `right`, `center`, `justify`).
- **`text-decoration`:** Adds decorative lines to text — shorthand for `text-decoration-line` (`none`, `underline`, `overline`, `line-through`), `text-decoration-style` (`solid`, `double`, `dotted`, `dashed`, `wavy`), and `text-decoration-color`. Commonly set to `none` to remove link underlines.
- **`text-transform`:** Changes letter casing visually without editing HTML — `uppercase`, `lowercase`, `capitalize` (first letter of each word), `none`.
- **`text-indent`:** Indents the first line of a text block by a length (`30px`, `2em`) or percentage; negative values create a hanging indent.
- **`letter-spacing` & `word-spacing`:** Adjusts horizontal gaps between adjacent characters (tracking) or between words (e.g., `2px`, `-0.5px`, `normal`).
- **`line-height`:** Sets vertical line spacing (leading). Best set as a unitless multiplier (e.g., `1.5` $\Rightarrow 1.5 \times \text{font-size}$), which scales safely when inherited.
- **`white-space`:** Controls how spaces and line breaks behave — `normal` (collapses spaces, wraps text), `nowrap` (prevents wrapping), `pre` (preserves spaces & newlines like `<pre>`), `pre-wrap` (preserves spaces and wraps).
- **`direction` & `vertical-align`:** `direction: ltr` (left-to-right) | `rtl` (right-to-left) sets reading direction; `vertical-align` aligns inline elements or table cells vertically (`baseline`, `sub`, `super`, `top`, `middle`, `bottom`).
- **`text-shadow`:** Adds a drop shadow to text: `text-shadow: h-offset v-offset blur-radius color;` (e.g., `2px 2px 4px #64748b`).

#### 3.2 CSS Font Properties & Generic Font Families

- **`font-family` (Font Stack):** A prioritized comma-separated fallback list of fonts. Enclose multi-word font names in quotes, and always end with a generic family:
  - **`serif`:** Small decorative strokes at letter ends (e.g., Times New Roman, Georgia) — classic print look.
  - **`sans-serif`:** Clean edges without strokes (e.g., Arial, Helvetica, Verdana) — preferred for screens.
  - **`monospace`:** Every character has identical horizontal width (e.g., Courier New, Consolas) — used for code.
  - **`cursive`:** Mimics human handwriting (e.g., Brush Script).
  - **`fantasy`:** Decorative display fonts for stylized titles (e.g., Impact).
- **`font-style`:** `normal` (upright), `italic` (true italic typeface), or `oblique` (mechanically slanted normal font).
- **`font-variant`:** `normal` or `small-caps` (renders lowercase letters as smaller uppercase glyphs).
- **`font-weight`:** Controls stroke thickness via keywords (`normal` = `400`, `bold` = `700`, `bolder`, `lighter`) or numeric scale from `100` (thin) to `900` (black) in steps of 100.
- **`font-size`:** Sets character height using keywords (`xx-small` to `xx-large`), absolute units (`px`, `pt` — typographic point), or relative units (`em` — parent-relative font unit, `rem` — root-relative font unit, `%`).
- **`font` Shorthand Property:** Combines all font properties on one line. **Exam Rule:** `font-size` and `font-family` are mandatory and must appear last in exact order:

```css
/* Shorthand order: [style] [variant] [weight] size[/line-height] family */
p {
  font: italic small-caps bold 16px/1.5 "Segoe UI", sans-serif;
}
```

```mermaid
flowchart LR
    T["Typography Metrics"] --> V1["Ascender<br/>Top of tall letters like h, b"]
    T --> V2["x-Height<br/>Height of lowercase x"]
    T --> V3["Baseline<br/>Line letters sit on"]
    T --> V4["Descender<br/>Tail below baseline like g, y"]
    T --> H1["line-height<br/>Vertical leading box"]
    T --> H2["letter-spacing & text-indent<br/>Char gap & first-line offset"]

    style T fill:#eff6ff,stroke:#2563eb,color:#1e3a8a,stroke-width:2px
    style V1 fill:#dbeafe,stroke:#2563eb,color:#1e3a8a
    style V2 fill:#ecfdf5,stroke:#16a34a,color:#14532d
    style V3 fill:#fef3c7,stroke:#d97706,color:#78350f
    style V4 fill:#ffedd5,stroke:#ea580c,color:#7c2d12
    style H1 fill:#faf5ff,stroke:#9333ea,color:#581c87
    style H2 fill:#f1f5f9,stroke:#64748b,color:#334155
```

> 🖼️ **Figure 3.1: CSS Typography Anatomy — Ascender, x-Height, Baseline, Descender, Line-Height & Indentation**

<div class="visual-enrichment-card">
  <div class="visual-card-header">📊 CSS SPECIFICITY HIERARCHY LADDER: (INLINE, ID, CLASS, ELEMENT)</div>
  <div class="visual-diagram-container">
    <svg width="100%" height="200" viewBox="0 0 760 200" xmlns="http://www.w3.org/2000/svg">
      <!-- Ladder Tiers from Top to Bottom -->
      <g transform="translate(40, 20)">
        <rect x="0" y="0" width="680" height="28" rx="4" fill="#fee2e2" stroke="#dc2626" stroke-width="1.5"/>
        <text x="100" y="19" font-family="Inter, sans-serif" font-size="11" font-weight="bold" fill="#991b1b">Tier 1: !important</text>
        <text x="350" y="19" font-family="Courier, monospace" font-size="11" font-weight="bold" fill="#dc2626">color: red !important;</text>
        <text x="600" y="19" font-family="Inter, sans-serif" font-size="10.5" font-weight="bold" fill="#991b1b">Overrides all rules</text>

        <rect x="0" y="33" width="680" height="28" rx="4" fill="#ffedd5" stroke="#ea580c" stroke-width="1.5"/>
        <text x="100" y="52" font-family="Inter, sans-serif" font-size="11" font-weight="bold" fill="#9a3412">Tier 2: Inline Styles</text>
        <text x="350" y="52" font-family="Courier, monospace" font-size="11" font-weight="bold" fill="#c2410c">&lt;h1 style="color: blue"&gt;</text>
        <text x="600" y="52" font-family="Courier, monospace" font-size="11" font-weight="bold" fill="#9a3412">(1, 0, 0, 0)</text>

        <rect x="0" y="66" width="680" height="28" rx="4" fill="#fef3c7" stroke="#d97706" stroke-width="1.5"/>
        <text x="100" y="85" font-family="Inter, sans-serif" font-size="11" font-weight="bold" fill="#92400e">Tier 3: ID Selectors</text>
        <text x="350" y="85" font-family="Courier, monospace" font-size="11" font-weight="bold" fill="#d97706">#header, #main-nav</text>
        <text x="600" y="85" font-family="Courier, monospace" font-size="11" font-weight="bold" fill="#92400e">(0, 1, 0, 0)</text>

        <rect x="0" y="99" width="680" height="28" rx="4" fill="#dcfce7" stroke="#16a34a" stroke-width="1.5"/>
        <text x="100" y="118" font-family="Inter, sans-serif" font-size="11" font-weight="bold" fill="#166534">Tier 4: Class / Pseudo-Class</text>
        <text x="350" y="118" font-family="Courier, monospace" font-size="11" font-weight="bold" fill="#16a34a">.btn, :hover, [type="text"]</text>
        <text x="600" y="118" font-family="Courier, monospace" font-size="11" font-weight="bold" fill="#166534">(0, 0, 1, 0)</text>

        <rect x="0" y="132" width="680" height="28" rx="4" fill="#eff6ff" stroke="#3b82f6" stroke-width="1.5"/>
        <text x="100" y="151" font-family="Inter, sans-serif" font-size="11" font-weight="bold" fill="#1e40af">Tier 5: Element / Type</text>
        <text x="350" y="151" font-family="Courier, monospace" font-size="11" font-weight="bold" fill="#2563eb">h1, p, div, li, ::before</text>
        <text x="600" y="151" font-family="Courier, monospace" font-size="11" font-weight="bold" fill="#1e40af">(0, 0, 0, 1)</text>
      </g>
    </svg>
  </div>
</div>

> 📊 **Table 3.1: Absolute vs. Relative CSS Font-Size Units & Standard Constants**

| Unit | Category | Exact Definition / Reference Base | Standard Conversion Constant |
| :--- | :--- | :--- | :--- |
| `px` | Absolute (Screen) | CSS reference pixel ($1/96\text{th}$ of 1 inch) | Default browser root = `16px` |
| `pt` | Absolute (Print) | Typographic point ($1/72\text{nd}$ of 1 inch) | $1\text{pt} = 1.333\text{px}$; $12\text{pt} = 16\text{px}$ |
| `em` | Relative (Parent) | Relative to the computed `font-size` of the **parent** element | Compounds in nested elements |
| `rem` | Relative (Root) | Relative strictly to the root `<html>` element's `font-size` | `1rem = 16px` (default); never compounds |
| `%` | Relative (Parent) | Percentage of the parent element's `font-size` | `100% = 1em`; `150% = 1.5em` |

> 💡 **Worked Example 3.1 (Numerical): Nested `em` vs. `rem` Font-Size Calculation**
>
> **Given:** Root `html { font-size: 16px; }`, outer `div { font-size: 1.5em; }`, inner `p.a { font-size: 1.5em; line-height: 1.5; }`, and inner `p.b { font-size: 1.5rem; }` inside that `<div>`. Compute pixel sizes.
>
> 1. **Outer `<div>`:** Parent is `<html>` ($16\text{px}$) $\Rightarrow 1.5 \times 16\text{px} = \mathbf{24\text{px}}$.
> 2. **Inner `p.a` (using `em`):** Compounds relative to parent `<div>` ($24\text{px}$) $\Rightarrow 1.5 \times 24\text{px} = \mathbf{36\text{px}}$. Its computed `line-height` = $1.5 \times 36\text{px} = \mathbf{54\text{px}}$.
> 3. **Inner `p.b` (using `rem`):** References root `<html>` directly ($16\text{px}$) $\Rightarrow 1.5 \times 16\text{px} = \mathbf{24\text{px}}$ (no compounding).

---

### 4. Background and Color Gradients in CSS

#### 4.1 CSS Color Models & Key Constants

- **Named Colors:** 140+ predefined **W3C** (World Wide Web Consortium) keywords (e.g., `navy`, `teal`, `crimson`, `transparent`).
- **Hexadecimal (`#RRGGBB` / `#RGB`):** Base-16 notation for Red, Green, and Blue channels ranging from `00` ($0$) to `FF` ($255$). Shorthand `#RGB` duplicates each digit (e.g., `#09F` $\equiv$ `#0099FF`).
- **RGB & RGBA:** `rgb(R, G, B)` takes decimal integers `0–255` or percentages `0%–100%`. `rgba(R, G, B, A)` adds an **Alpha** opacity channel from `0.0` (fully transparent) to `1.0` (fully opaque).
- **HSL & HSLA (Hue, Saturation, Lightness, Alpha):** `hsl(H, S%, L%)` defines Hue as a color-wheel angle (`0°` = Red, `120°` = Green, `240°` = Blue), Saturation (`0%` gray to `100%` pure), and Lightness (`0%` black, `50%` pure, `100%` white).

#### 4.2 CSS Background Properties

- **`background-color`:** Fills the element's content + padding + border area with a solid color (default: `transparent`).
- **`background-image`:** Sets one or more images or gradients via `url("bg.png")` or gradient functions (default: `none`). Comma-separated layers stack front-to-back.
- **`background-repeat`:** Controls tiling — `repeat` (both axes, default), `repeat-x` (horizontal), `repeat-y` (vertical), `no-repeat` (once), `space`, `round`.
- **`background-position`:** Anchors starting coordinates — keywords (`left top`, `center center`, `right bottom`), percentages (`50% 50%`), or lengths (`20px 10px`).
- **`background-attachment`:** `scroll` (moves with page content, default), `fixed` (locked to viewport — creates parallax effect), `local` (scrolls with internal element overflow).
- **`background-size`:** `auto` (intrinsic size), `cover` (fills entire box proportionally, may crop edges), `contain` (fits completely inside box without cropping), or explicit `width height`.
- **`background-origin` vs. `background-clip`:** `origin` sets where image positioning starts; `clip` controls how far the background paints (`border-box`, `padding-box`, `content-box`).
- **`background` Shorthand:** `background: color image position/size repeat attachment;`

#### 4.3 Color Gradients in CSS

- **Core Principle:** CSS gradients blend smoothly between two or more color stops. Because gradients generate a dynamic image, they **MUST** be applied to `background-image` (or `background`), never `background-color`.
- **1. Linear Gradients:** Color transitions along a straight axis.
  - **Syntax:** `background-image: linear-gradient(direction | angle, color-stop1, color-stop2, ...);`
  - **Directions:** `to bottom` (default = `180deg`), `to top` (`0deg`), `to right` (`90deg`), `to left` (`270deg`), or diagonal corners (`to bottom right`).
  - **Color Stop Positions:** Explicit lengths or percentages control transitions (e.g., `linear-gradient(90deg, navy 0%, teal 40%, gold 100%)`).
  - **Repeating Linear:** `repeating-linear-gradient(45deg, #1b365d 0px, #1b365d 10px, #e2e8f0 10px, #e2e8f0 20px)` creates striped patterns.
- **2. Radial Gradients:** Color radiates outward from a central origin point.
  - **Syntax:** `background-image: radial-gradient(shape size at position, color-stop1, color-stop2, ...);`
  - **Shapes:** `ellipse` (default — adapts to box aspect ratio) or `circle` (equal horizontal and vertical radii).
  - **Size Keywords:** `closest-side`, `farthest-side`, `closest-corner`, `farthest-corner` (default).

---

#### 💻 Written Code Example & Layout: CSS Typography, Google Web Fonts & Color Systems

<!-- CSS Typography, Google Web Fonts & Color Systems -->
```html
<div class="typography-card">
    <h2 class="title">Web Typography Anatomy</h2>
    <p class="body-text">Demonstrates font-family stacks, rem vs em sizing, line-height, letter-spacing, and text-transform.</p>
</div>
```
```css
.typography-card {
    font-family: 'Segoe UI', system-ui, -apple-system, sans-serif;
}
.title {
    font-size: 1.5rem; /* 24px based on 16px root */
    font-weight: 700;
    color: #1e40af;
    letter-spacing: -0.5px;
    text-transform: capitalize;
}
.body-text {
    font-size: 0.95rem;
    line-height: 1.6; /* Optimal readability */
    color: rgba(30, 41, 59, 0.85); /* Alpha transparency */
}
```

**Visual Rendered Behavior:**
<div class='pdf-callout' style='background: #f0fdf4; border-left-color: #16a34a;'>🌐 <strong>Browser Output:</strong> Applies typography rules with modular rem units, readable line-height, and transparent color definitions.</div>

> 📌 **IMPORTANT NOTES & EXAM HIGHLIGHTS:**
> - `rem` is relative to root (`<html>`) font size; `em` is relative to the immediate parent.
> - Always provide a generic fallback font (`serif`, `sans-serif`, `monospace`).

> ⚠️ **MISTAKES TO AVOID:**
> - Setting `font-size` in fixed pixels (`px`) everywhere, which can restrict user browser zoom accessibility.
> - Setting `line-height` under `1.2`, which causes cramped, hard-to-read text lines.

---

<example level="easy" title="Easy: Expanding Shorthand Hex Colors & Validating Font Shorthand">
**Question:**
1. Expand the 3-digit shorthand hex color `#3A9` to its full 6-digit `#RRGGBB` equivalent.
2. Why does the browser ignore `font: bold 18px;` in CSS? Fix it using a valid generic fallback family.

**Step-by-Step Solution:**
1. **Hex Expansion:** Each hex digit is duplicated: `#3A9` $\rightarrow$ **`#33AA99`**.
2. **`font` Shorthand Rule:** Both **`font-size`** and **`font-family`** are strictly mandatory in the `font` shorthand; omitting `font-family` invalidates the entire rule.
   - **Valid Fix:** `font: bold 18px/1.5 Arial, sans-serif;`

<div class="example-answer-box">
🎯 **Verified Result:** `#3A9` = `#33AA99`; valid shorthand requires both size and family: `font: bold 18px/1.5 Arial, sans-serif;`.
</div>
</example>

<example level="medium" title="Medium: Computing Nested em vs. rem Font Sizes & Unitless line-height">
**Question:**
Given:
```css
html { font-size: 16px; }
.wrapper { font-size: 1.25em; }
.note-em { font-size: 1.5em; line-height: 1.6; }
.note-rem { font-size: 1.5rem; }
```
If `.note-em` and `.note-rem` are placed inside `<div class="wrapper">`, compute the exact pixel `font-size` of `.wrapper`, `.note-em`, `.note-rem`, and the computed `line-height` of `.note-em`.

**Step-by-Step Solution:**
1. **`.wrapper` (`1.25em`):** Parent is `html` ($16\text{ px}$) $\Rightarrow 1.25 \times 16 = \mathbf{20\text{ px}}$.
2. **`.note-em` (`1.5em`):** Compounds relative to parent `.wrapper` ($20\text{ px}$) $\Rightarrow 1.5 \times 20 = \mathbf{30\text{ px}}$.
   - Its `line-height: 1.6` multiplies its own font size: $1.6 \times 30 = \mathbf{48\text{ px}}$.
3. **`.note-rem` (`1.5rem`):** References root `html` ($16\text{ px}$) directly $\Rightarrow 1.5 \times 16 = \mathbf{24\text{ px}}$ (no compounding).

<div class="example-answer-box">
🎯 **Verified Result:** `.wrapper` = `20px`, `.note-em` = `30px` (`line-height` = `48px`), `.note-rem` = `24px`.
</div>
</example>

<example level="hard" title="Hard: Designing a Hero Banner with Layered Linear Gradient & Background Sizing">
**Question:**
Create a `.hero-banner` CSS rule that:
1. Overlays a semi-transparent diagonal linear gradient (`135deg`, from `rgba(30, 64, 175, 0.85)` at `0%` to `rgba(15, 118, 110, 0.85)` at `100%`) **on top of** `campus.jpg`.
2. Scales the image with `cover`, centers it without repeating, and includes a solid `#1e40af` fallback color.
3. Formats the heading inside with uppercase text, `2px` letter spacing, and a subtle drop shadow.

**Step-by-Step Solution:**
```css
.hero-banner {
  background-color: #1e40af; /* Solid fallback */
  background-image:
    linear-gradient(135deg, rgba(30, 64, 175, 0.85) 0%, rgba(15, 118, 110, 0.85) 100%),
    url("campus.jpg");
  background-position: center center;
  background-size: cover;
  background-repeat: no-repeat;
  color: #ffffff;
  padding: 48px 24px;
}

.hero-banner h1 {
  text-transform: uppercase;
  letter-spacing: 2px;
  text-shadow: 2px 2px 4px rgba(0, 0, 0, 0.4);
}
```
*(Note: Comma-separated `background-image` layers stack front-to-back, so the gradient must come **before** `url("campus.jpg")`.)*

<div class="example-answer-box">
🎯 **Verified Result:** Listing `linear-gradient(...)` before `url("campus.jpg")` in `background-image` overlays the translucent tint over the `cover`-scaled photo with `#1e40af` fallback.
</div>
</example>
