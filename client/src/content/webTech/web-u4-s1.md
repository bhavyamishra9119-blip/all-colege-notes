> 🟢 **EXAM WEIGHTAGE:** 26 - 30 Marks | Strictly Aligned with Official 2026–27 Curriculum

B.TECH (1ST YEAR) • FUNDAMENTALS OF WEB TECHNOLOGIES • UNIT-IV (6 HOURS)
Cascading Style Sheets (CSS)
Comprehensive, Point-Wise, Exam-Ready Technical Study Notes with Diagrams, Formulas & Worked
Examples
- **Prescribed Unit-IV Syllabus:** CSS: Style sheets, text formatting using CSS, Embedded CSS, Inline CSS
and external CSS, Background and Color Gradients in CSS, Fonts and text Styles, Creating Boxes and
Columns using CSS, Displaying, Positioning and floating an element, List Styles, Table Layouts.
- **UNIT-IV:** CSS SYLLABUS

### 1. Core & Inclusion

• Style Sheet Basics
• Inline CSS
• Embedded CSS
• External CSS

### 2. Visual Styling

• Text Formatting
• Fonts & Text Styles
• Backgrounds
• Color Gradients

### 3. Layout & Flow

• Boxes (Box Model)
• Multi-Columns
• Display & Position
• Float & Clear

### 4. Element Layouts

• List Style Types
• List Images/Pos.
• Table Borders
• Table Layouts
- **Figure 1.1:** Master Syllabus Architecture Map of Unit-IV (Cascading Style Sheets).

### 1. Style Sheets & CSS Fundamentals


### 1.1 What is a Style Sheet?

- **Definition:** Cascading Style Sheets (CSS) is a declarative style sheet language developed by
the W3C (World Wide Web Consortium) to control the visual presentation, layout, typography,
colors, and formatting of markup documents such as HTML (HyperText Markup Language).
- **Separation of Concerns:** HTML defines the semantic structure and content (headings,
paragraphs, tables, lists), whereas CSS defines the visual appearance (colors, fonts, spacing,
positioning).
- **Meaning of "Cascading":** When multiple style rules target the same HTML element, the browser
resolves conflicts using a deterministic priority hierarchy called the Cascade (based on origin,
importance, specificity, and source order).
Key Advantages over Pure HTML Styling:
- **Consistency:** One external style sheet enforces uniform branding across hundreds of pages.
- **Reduced Bandwidth:** Eliminates repetitive inline HTML formatting tags (such as obsolete
<font> tags), making pages faster to load.
- **Easy Maintenance:** Modifying a single CSS rule updates every linked page automatically.
Fundamentals of Web Technologies • Unit-IV: CSS Study Notes


### 1.2 Browser CSS Processing Mechanism


- **1. HTML Parsing:** The browser parses the HTML file and builds the DOM (Document Object

Model) tree representing all page elements.

- **2. CSS Parsing:** The browser reads all CSS rules (external, embedded, and inline) and constructs

the CSSOM (CSS Object Model).

- **3. Style Resolution (Cascade):** Matching rules are applied to each DOM node; conflicts are

resolved via specificity and source order.

- **4. Layout & Painting:** The browser calculates exact box geometry (width, height, position) and

paints pixels onto the screen.

### 1.3 Anatomy of a CSS Rule-Set

- **Selector:** Identifies which HTML element(s) the styling rule targets (e.g., h1, .intro, #header).
- **Declaration Block:** Enclosed within curly braces { ... }; contains one or more declarations
separated by semicolons (;).
- **Declaration:** A single property: value; pair separated by a colon (:).
- **CSS Comments:** Enclosed between /* and */; ignored by browsers and valid across single or
multiple lines.
- **h1 { color:** navy ; font-size : 24px (pixels) ; }
Selector Property Value Declaration 2 (Property : Value;) Terminator (;)
Declaration Block { ... }
- **Figure 1.2:** Syntax Anatomy of a Standard CSS Rule-Set.

### 1.4 Fundamental CSS Selectors & Specificity Weights

- **Specificity Rule:** Every selector carries a 4-tuple specificity weight written as (a, b, c, d), where a
= Inline style, b = ID (Identifier) selectors, c = Class/Pseudo-class/Attribute selectors, and d =
Element/Pseudo-element selectors.
- **Comparison Rule:** Compare left to right (a first, then b, then c, then d). A higher number in an
earlier column always wins regardless of lower columns.

> 📊 **Table 1.1: Classification Matrix of Core CSS Selectors**

Fundamentals of Web Technologies • Unit-IV: CSS Study Notes

Selector Type Syntax Example Matching Scope Specificity
(a,b,c,d)
- **Universal * { margin:** 0; } Matches every HTML element on the page (0, 0, 0, 0)
Element
(Type)
- **p { color:** black; } Matches all instances of the given HTML
tag
(0, 0, 0, 1)
- **Class .note { font-size:** 
14px; }
Matches all elements having
class="note" (reusable)
(0, 0, 1, 0)
- **ID #banner { width:** 
100%; }
Matches the single unique element with
id="banner"
(0, 1, 0, 0)
Grouping h1, h2, p { ... } Applies identical declarations to multiple
selectors
Evaluated per
selector
Descendant div p { ... } Matches all <p> nested anywhere inside
<div>
(0, 0, 0, 2)
- **Pseudo-class a:** hover, tr:nth-
child(even)
Matches elements in a specific state or
structural position
(0, 0, 1, 1)

### 2. Embedded CSS, Inline CSS, and External CSS


### 2.1 Three Methods of Inserting CSS into HTML


### 1. Inline CSS:

- **Definition:** Style rules are written directly inside an individual HTML element's opening tag
using the global style attribute.
- **Scope:** Applies strictly to that single element only.
- **Priority:** Highest normal cascade priority (1, 0, 0, 0); overrides both Embedded and
External CSS.
- **Limitation:** Violates separation of content and style, bloats HTML code, cannot style pseudo-
- **classes (like:** hover), and is difficult to maintain.

### 2. Embedded (Internal) CSS:

- **Definition:** Style rules are grouped inside a <style> element placed within the <head> section
of an HTML document.
- **Scope:** Applies to all matching elements across that entire single HTML page.
- **Use Case:** Ideal for single-page standalone documents or page-specific style overrides.
- **Limitation:** Styles cannot be shared across multiple HTML files without duplicating code.

### 3. External CSS:

Fundamentals of Web Technologies • Unit-IV: CSS Study Notes


- **4. Definition:** All CSS rules are stored in a separate plain-text file with a .css extension

(containing NO HTML tags) and linked to HTML documents via the <link> tag inside <head>.
- **Syntax:** <link rel="stylesheet" type="text/css" href="styles.css"> (alternatively,
@import url("styles.css"); inside a style sheet).
- **Scope:** Applies to every HTML page in a website that links to the .css file.
- **Advantages:** Maximum reusability, clean HTML markup, centralized maintenance, and
browser caching (the browser downloads the .css file once and reuses it on subsequent
pages).
<!-- 1. External CSS (inside <head>) -->
<link rel="stylesheet" href="main.css">
<!-- 2. Embedded / Internal CSS (inside <head>) -->
<style>
- **p { color:** navy; font-size: 16px; }
</style>
<!-- 3. Inline CSS (inside <body> tag) -->
<p style="color: darkred; font-weight: bold;">Inline overrides Embedded &
External.</p>
Cascade Precedence (Highest to Lowest)
1. !important Declaration (Overrides All)

### 2. Inline CSS (style="..." attribute)


### 3. Embedded & External (Last Loaded Wins)


### 4. Browser Default (User-Agent Sheet)

Equal priority? Higher Specificity wins;
equal specificity? Later rule in source wins.
Method Selection Flowchart
Shared across multiple pages?
YES
Use External CSS
NO
Only 1 element?
YES
Inline CSS
NO
Embed
- **Figure 2.1:** CSS Cascade Precedence Stack (Left) and Inclusion Method Decision Flowchart (Right).

> 📊 **Table 2.1: Comprehensive Comparison Matrix — Inline vs. Embedded vs. External CSS**

Parameter Inline CSS Embedded (Internal) CSS External CSS
Placement Inside opening HTML tag via
style attribute
Inside <style>...
</style> in <head>
Separate .css file linked
via <link>
Scope Single HTML element only Single HTML web page Entire multi-page website
Cascade
Priority
Highest (overrides Embedded
& External)
Depends on order relative to
<link>
Depends on order relative to
<style>
Code
Reusability
None (must repeat per
element)
Low (reusable within one
page only)
Maximum (reusable across
all linked pages)
Fundamentals of Web Technologies • Unit-IV: CSS Study Notes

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
> 
- **Cascade priority: Inline Style > ID Selector > Class/Attribute Selector > Element Selector.**
- **External CSS is preferred in production for caching and separation of concerns.**

> ⚠️ **MISTAKES TO AVOID:**
> 
- **Overusing !important to bypass cascade hierarchy.**
- **Missing semicolons between CSS declarations breaking subsequent rules.**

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
1. `p` → `(0, 0, 0, 1)`
2. `.lead` → `(0, 0, 1, 0)`
3. `div p.lead` → 1 class + 2 elements → `(0, 0, 1, 2)`
4. `#intro` → 1 ID → `(0, 1, 0, 0)`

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

