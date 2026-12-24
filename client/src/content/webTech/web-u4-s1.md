# Unit-IV: Cascading Style Sheets (CSS)

> 🟢 **EXAM WEIGHTAGE:** 26–30 Marks | Strictly Aligned with Official 2026–27 Curriculum

```mermaid
flowchart TD
    Root["UNIT-IV: CASCADING STYLE SHEETS (CSS) — 6 HOURS"]
    C1["1. Core & Inclusion"]
    C2["2. Visual Styling"]
    C3["3. Layout & Flow"]
    C4["4. Element Layouts"]

    Root --> C1
    Root --> C2
    Root --> C3
    Root --> C4

    C1 --> C1a["Style Sheet Basics & Selectors"]
    C1 --> C1b["Inline & Embedded CSS"]
    C1 --> C1c["External CSS Stylesheets"]

    C2 --> C2a["Text Formatting & Alignment"]
    C2 --> C2b["Fonts, Sizes & Weights"]
    C2 --> C2c["Backgrounds & Color Gradients"]

    C3 --> C3a["CSS Box Model & Sizing"]
    C3 --> C3b["Multi-Column Layouts"]
    C3 --> C3c["Display, Position & Float"]

    C4 --> C4a["List Style Types"]
    C4 --> C4b["List Images & Position"]
    C4 --> C4c["Table Borders & Layout"]

    style Root fill:#eff6ff,stroke:#2563eb,color:#1e3a8a,stroke-width:2px
    style C1 fill:#dbeafe,stroke:#2563eb,color:#1e3a8a,stroke-width:2px
    style C2 fill:#ecfdf5,stroke:#16a34a,color:#14532d,stroke-width:2px
    style C3 fill:#fff7ed,stroke:#ea580c,color:#7c2d12,stroke-width:2px
    style C4 fill:#faf5ff,stroke:#9333ea,color:#581c87,stroke-width:2px
    style C1a fill:#f8fafc,stroke:#3b82f6,color:#0f172a
    style C1b fill:#f8fafc,stroke:#3b82f6,color:#0f172a
    style C1c fill:#f8fafc,stroke:#3b82f6,color:#0f172a
    style C2a fill:#f8fafc,stroke:#22c55e,color:#0f172a
    style C2b fill:#f8fafc,stroke:#22c55e,color:#0f172a
    style C2c fill:#f8fafc,stroke:#22c55e,color:#0f172a
    style C3a fill:#f8fafc,stroke:#f97316,color:#0f172a
    style C3b fill:#f8fafc,stroke:#f97316,color:#0f172a
    style C3c fill:#f8fafc,stroke:#f97316,color:#0f172a
    style C4a fill:#f8fafc,stroke:#a855f7,color:#0f172a
    style C4b fill:#f8fafc,stroke:#a855f7,color:#0f172a
    style C4c fill:#f8fafc,stroke:#a855f7,color:#0f172a
```

---

### 1. Style Sheets & CSS Fundamentals

#### 1.1 What is a Style Sheet?

- **Definition:** **CSS** (Cascading Style Sheets) is a declarative style language created by the **W3C** (World Wide Web Consortium) to control the visual presentation, layout, typography, colors, and formatting of **HTML** (HyperText Markup Language) documents.
- **Separation of Concerns:** HTML builds the page structure (headings, paragraphs, tables, lists), while CSS controls how everything looks (colors, fonts, spacing, positioning).
- **Meaning of "Cascading":** When multiple style rules target the same HTML element, the browser resolves conflicts using a predictable priority hierarchy called the **Cascade** (based on origin, importance, specificity, and source order).
- **Key Advantages over Pure HTML Styling:**
  - **Consistency:** One external stylesheet keeps branding uniform across hundreds of pages.
  - **Reduced Bandwidth:** Eliminates repetitive inline formatting tags (like obsolete `<font>` tags), making pages load faster.
  - **Easy Maintenance:** Changing a single CSS rule updates every linked page automatically.

#### 1.2 Browser CSS Processing Mechanism

1. **HTML Parsing:** The browser reads the HTML file and builds the **DOM** (Document Object Model) tree of all page elements.
2. **CSS Parsing:** The browser reads all CSS rules (external, embedded, and inline) and constructs the **CSSOM** (CSS Object Model).
3. **Style Resolution (Cascade):** Matching rules are applied to each DOM node; conflicts are resolved via specificity and source order.
4. **Layout & Painting:** The browser calculates exact box geometry (width, height, position) and paints pixels onto the screen.

#### 1.3 Anatomy of a CSS Rule-Set

- **Selector:** Identifies which HTML element(s) the rule targets (e.g., `h1`, `.intro`, `#header`).
- **Declaration Block:** Enclosed inside curly braces `{ ... }`; holds one or more declarations separated by semicolons (`;`).
- **Declaration:** A single `property: value;` pair separated by a colon (`:`).
- **CSS Comments:** Written inside `/* ... */`; ignored by browsers across single or multiple lines.

```css
/* Selector + Declaration Block */
h1 {
  color: navy;
  font-size: 24px; /* px = pixels */
}
```

```mermaid
flowchart LR
    Rule["CSS Rule-Set: h1 with color navy and font-size 24px"]
    Sel["Selector: h1<br/>Targets HTML element"]
    Block["Declaration Block<br/>Wrapped in curly braces"]
    Dec1["Declaration 1<br/>Property: color | Value: navy"]
    Dec2["Declaration 2<br/>Property: font-size | Value: 24px"]
    Term["Terminator: Semicolon<br/>Separates declarations"]

    Rule --> Sel
    Rule --> Block
    Block --> Dec1
    Block --> Dec2
    Dec1 --> Term
    Dec2 --> Term

    style Rule fill:#eff6ff,stroke:#2563eb,color:#1e3a8a,stroke-width:2px
    style Sel fill:#dbeafe,stroke:#2563eb,color:#1e3a8a
    style Block fill:#ecfdf5,stroke:#16a34a,color:#14532d
    style Dec1 fill:#fff7ed,stroke:#ea580c,color:#7c2d12
    style Dec2 fill:#fff7ed,stroke:#ea580c,color:#7c2d12
    style Term fill:#faf5ff,stroke:#9333ea,color:#581c87
```

> 🖼️ **Figure 1.2: Syntax Anatomy of a Standard CSS Rule-Set**

#### 1.4 Fundamental CSS Selectors & Specificity Weights

- **Specificity Rule:** Every selector has a 4-tuple specificity weight `(a, b, c, d)`, where:
  - `a` = Inline style
  - `b` = **ID** (Identifier) selectors
  - `c` = Class, Pseudo-class, and Attribute selectors
  - `d` = Element (Type) and Pseudo-element selectors
- **Comparison Rule:** Compare left to right (`a` first, then `b`, then `c`, then `d`). A higher number in an earlier column always wins regardless of lower columns.

> 📊 **Table 1.1: Classification Matrix of Core CSS Selectors**

| Selector Type | Syntax Example | Matching Scope | Specificity `(a, b, c, d)` |
| :--- | :--- | :--- | :--- |
| **Universal** | `* { margin: 0; }` | Matches every HTML element on the page | `(0, 0, 0, 0)` |
| **Element (Type)** | `p { color: black; }` | Matches all instances of the given HTML tag | `(0, 0, 0, 1)` |
| **Class** | `.note { font-size: 14px; }` | Matches all elements with `class="note"` (reusable) | `(0, 0, 1, 0)` |
| **ID** | `#banner { width: 100%; }` | Matches the single unique element with `id="banner"` | `(0, 1, 0, 0)` |
| **Grouping** | `h1, h2, p { ... }` | Applies identical rules to multiple selectors | Evaluated per selector |
| **Descendant** | `div p { ... }` | Matches all `<p>` nested anywhere inside `<div>` | `(0, 0, 0, 2)` |
| **Pseudo-class** | `a:hover`, `tr:nth-child(even)` | Matches elements in a specific state or position | `(0, 0, 1, 1)` |

---

### 2. Embedded CSS, Inline CSS, and External CSS

#### 2.1 Three Methods of Inserting CSS into HTML

##### 1. Inline CSS

- **Definition:** Style rules are placed directly inside an HTML element's opening tag using the `style` attribute.
- **Scope:** Applies strictly to that single HTML element.
- **Priority:** Highest normal cascade priority `(1, 0, 0, 0)`; overrides both Embedded and External CSS.
- **Limitation:** Mixes content with styling, bloats HTML code, cannot style pseudo-classes (like `:hover`), and is hard to maintain.

##### 2. Embedded (Internal) CSS

- **Definition:** Style rules are grouped inside a `<style>` element inside the `<head>` section of an HTML document.
- **Scope:** Applies to all matching elements across that single HTML page.
- **Use Case:** Best for standalone single-page documents or quick page-specific overrides.
- **Limitation:** Cannot be shared across multiple HTML files without copying and pasting code.

##### 3. External CSS

- **Definition:** All CSS rules live in a separate plain-text `.css` file (containing **NO HTML tags**) linked inside `<head>` via `<link>`.
- **Syntax:** `<link rel="stylesheet" type="text/css" href="styles.css">` (or `@import url("styles.css");` inside a stylesheet).
- **Scope:** Applies to every HTML page in a website that links to the `.css` file.
- **Advantages:** Maximum reusability, clean HTML markup, centralized updates, and **browser caching** (the browser downloads `.css` once and reuses it across pages).

```html
<!-- 1. External CSS (inside <head>) -->
<link rel="stylesheet" href="main.css">

<!-- 2. Embedded / Internal CSS (inside <head>) -->
<style>
  p { color: navy; font-size: 16px; }
</style>

<!-- 3. Inline CSS (inside <body> tag) -->
<p style="color: darkred; font-weight: bold;">Inline overrides Embedded & External.</p>
```

```mermaid
flowchart TD
    subgraph Cascade["CSS Cascade Precedence (Highest to Lowest)"]
      P1["1. !important Declaration (Overrides All)"] --> P2["2. Inline CSS (style attribute)"]
      P2 --> P3["3. Embedded & External (Last Loaded Wins)"]
      P3 --> P4["4. Browser Default (User-Agent Sheet)"]
    end

    subgraph Decision["Inclusion Method Decision Flowchart"]
      Q1{"Shared across<br/>multiple pages?"}
      Q1 -->|YES| Ext["Use External CSS (.css file)"]
      Q1 -->|NO| Q2{"Only 1 element?"}
      Q2 -->|YES| Inl["Use Inline CSS (style attr)"]
      Q2 -->|NO| Emb["Use Embedded CSS (style tag)"]
    end

    style P1 fill:#fee2e2,stroke:#dc2626,color:#991b1b
    style P2 fill:#ffedd5,stroke:#ea580c,color:#9a3412
    style P3 fill:#fef3c7,stroke:#d97706,color:#92400e
    style P4 fill:#f1f5f9,stroke:#64748b,color:#334155
    style Q1 fill:#eff6ff,stroke:#2563eb,color:#1e3a8a
    style Q2 fill:#eff6ff,stroke:#2563eb,color:#1e3a8a
    style Ext fill:#dcfce7,stroke:#16a34a,color:#166534,stroke-width:2px
    style Inl fill:#ffedd5,stroke:#ea580c,color:#9a3412
    style Emb fill:#dbeafe,stroke:#2563eb,color:#1e40af
```

> 🖼️ **Figure 2.1: CSS Cascade Precedence Stack (Left) and Inclusion Method Decision Flowchart (Right)**

> 📊 **Table 2.1: Comprehensive Comparison Matrix — Inline vs. Embedded vs. External CSS**

| Parameter | Inline CSS | Embedded (Internal) CSS | External CSS |
| :--- | :--- | :--- | :--- |
| **Placement** | Inside opening HTML tag via `style` attribute | Inside `<style>...</style>` in `<head>` | Separate `.css` file linked via `<link>` |
| **Scope** | Single HTML element only | Single HTML web page | Entire multi-page website |
| **Cascade Priority** | Highest (overrides Embedded & External) | Depends on order relative to `<link>` | Depends on order relative to `<style>` |
| **Code Reusability** | None (must repeat per element) | Low (reusable within one page only) | Maximum (reusable across all linked pages) |

---

#### 💻 Written Code Example & Layout: CSS Syntax, Rule-Sets & Three Inclusion Methods

<!-- CSS Syntax, Rule-Sets & Three Inclusion Methods -->
```html
<!-- 1. Inline CSS -->
<p style="color: #2563eb; font-weight: bold;">Inline styled text</p>

<!-- 2. Internal CSS block in <head> -->
<!-- 3. External CSS link -->
<link rel="stylesheet" href="styles.css">
<div class="card-box">External stylesheet styled container</div>
```
```css
/* CSS Rule-Set: Selector + Declaration Block */
.card-box {
    background-color: #f8fafc; /* Property: Value */
    border: 1px solid #cbd5e1;
    border-radius: 6px;
    padding: 12px;
    color: #1e293b;
}
```

**Visual Rendered Behavior:**
<div class='pdf-callout' style='background: #f0fdf4; border-left-color: #16a34a;'>🌐 <strong>Browser Output:</strong> Demonstrates CSS syntax with selectors, properties, and values, comparing inline, internal, and external inclusion.</div>

> 📌 **IMPORTANT NOTES & EXAM HIGHLIGHTS:**
> - **Cascade priority:** Inline Style > ID Selector > Class/Attribute Selector > Element Selector.
> - **External CSS** is preferred in production for browser caching and separation of concerns.

> âš ï¸ **MISTAKES TO AVOID:**
> - Overusing `!important` to bypass the normal cascade hierarchy.
> - Missing semicolons (`;`) between CSS declarations, which breaks subsequent rules.

---

<example level="easy" title="Easy: Computing CSS Selector Specificity Tuples (a, b, c, d)">
**Question:**
Compute the 4-tuple specificity `(a, b, c, d)` for each selector below and determine which rule wins if all target `<p id="intro" class="lead">`:
1. `p`
2. `.lead`
3. `div p.lead`
4. `#intro`

**Step-by-Step Solution:**
Recall `(a = Inline, b = ID, c = Class/Pseudo-class/Attr, d = Element/Pseudo-element)`:
1. `p` â†’ `(0, 0, 0, 1)`
2. `.lead` â†’ `(0, 0, 1, 0)`
3. `div p.lead` â†’ 1 class + 2 elements â†’ `(0, 0, 1, 2)`
4. `#intro` â†’ 1 ID â†’ `(0, 1, 0, 0)`

Comparing left-to-right, `#intro` has `b = 1` (highest non-inline column), so `#intro` wins.

<div class="example-answer-box">
🎯 **Verified Result:** Specificities are `(0,0,0,1)`, `(0,0,1,0)`, `(0,0,1,2)`, and `(0,1,0,0)`; **`#intro`** wins with `(0, 1, 0, 0)`.
</div>
</example>

<example level="medium" title="Medium: Resolving Cascade Conflicts Across External, Embedded & Inline CSS">
**Question:**
An HTML page links `theme.css` first and has an embedded `<style>` block immediately after:
- `theme.css`: `h1 { color: navy; font-size: 28px; }`
- `<style>`: `h1 { color: teal; }`
- `<body>`: `<h1 style="color: crimson;">Unit IV</h1>`

Determine the final rendered `color` and `font-size` of the `<h1>`, and explain why.

**Step-by-Step Solution:**
1. **`color` Resolution:** Three declarations compete (`navy`, `teal`, `crimson`). Inline CSS has specificity `(1, 0, 0, 0)`, which beats both Embedded and External `(0, 0, 0, 1)`. Thus, final `color` = **`crimson`**.
2. **`font-size` Resolution:** Only `theme.css` sets `font-size: 28px;`; neither `<style>` nor inline overrides it, so declarations merge. Final `font-size` = **`28px`**.

<div class="example-answer-box">
🎯 **Verified Result:** Final `color` = `crimson` (Inline wins), final `font-size` = `28px` (inherited from `theme.css` via cascade merging).
</div>
</example>

<example level="hard" title="Hard: Debugging Broken CSS Declarations & Refactoring to External CSS">
**Question:**
A student writes the following CSS, but the card background is missing and the text color is ignored. Identify both syntax bugs and refactor the page to use clean **External CSS** (`card.css`) with a reusable `.notice-card` class and hover state:
```html
<p style="color: #1e40af font-size: 16px; background: #eff6ff;">Notice</p>
```
*(Assume `card.css` will be linked from 20 HTML pages.)*

**Step-by-Step Solution:**
1. **Syntax Bug:** Missing semicolon `;` after `#1e40af` causes the browser to parse `#1e40af font-size: 16px` as an invalid color value and drop both declarations.
2. **Design Limitation:** Inline CSS cannot style `:hover` states and must be duplicated across all 20 pages.
3. **External CSS Refactor (`card.css` + HTML `<link>`):**
```html
<!-- In <head> of each HTML page -->
<link rel="stylesheet" href="card.css">
<!-- In <body> -->
<p class="notice-card">Notice</p>
```
```css
/* card.css (Pure CSS only — NO <style> tags!) */
.notice-card {
  color: #1e40af;
  font-size: 16px;
  background-color: #eff6ff;
  padding: 12px;
  border-radius: 6px;
}
.notice-card:hover {
  background-color: #dbeafe;
}
```

<div class="example-answer-box">
🎯 **Verified Result:** Fixed the missing semicolon after `#1e40af` and moved rules into an external `card.css` file so all 20 pages share cached styling and `:hover` support.
</div>
</example>
