> 🟢 **EXAM WEIGHTAGE:** 24–28 Marks | Strictly Aligned with Official 2026–27 Curriculum

#### 8.3 Text Colors & Background Colors/Images

- **Setting Colors & Backgrounds:**
  - **Classic HTML4 Body Attributes:** `<body bgcolor="#eef2ff" text="#1e293b" background="pattern.png">`
  - **Modern Inline CSS Style:** `<body style="background-color:#eef2ff; color:#1e293b; background-image: url('bg.jpg');">`

> 📊 **Table 3: Three Standard Ways to Specify Colors in HTML**

| Color System | Syntax Format | Examples |
| :--- | :--- | :--- |
| **1. Color Names** | 140 predefined English names | `red`, `teal`, `navy`, `white`, `black` |
| **2. Hexadecimal (Hex)** | `#RRGGBB` (Red-Green-Blue pairs, each `00` to `FF` in base-16) | `#FF0000` (Red), `#00FF00` (Green), `#0000FF` (Blue), `#FFFFFF` (White), `#000000` (Black) |
| **3. RGB Decimal** | `rgb(R, G, B)` (Red, Green, Blue channels, each `0` to `255`) | `rgb(255, 0, 0)` (Red), `rgb(0, 128, 128)` (Teal) |

---

## PART III: PAGE LAYOUTS, IMAGES, IMAGE MAPPING AND FRAMES

### 9. Page Layouts in HTML

#### 9.1 What Is a Page Layout?

- **Definition:** A **Page Layout** defines the visual arrangement of core interface regions (Header, Navigation Bar, Main Content Columns, Sidebar, and Footer) so users can scan information effortlessly.

#### 9.2 Evolution of HTML Page Layout Techniques

1. **Table-Based Layout (Classic HTML4 Approach):**
   - Uses an invisible `<table width="100%" border="0">` with `colspan` (spanning headers/footers across columns) and `rowspan` (sidebars).
   - **Limitation:** Rigid, mixes visual design with data markup, slow to render, and breaks on mobile screens—reserve `<table>` strictly for tabular data today.
2. **Div-Based Layout (`<div>` + CSS Float/Position):**
   - Replaces tables with lightweight `<div id="header">`, `<div id="sidebar">`, and `<div id="content">` blocks positioned side-by-side via CSS.
3. **Modern Semantic + CSS Box Model / Flexbox / Grid Layout (Best Practice):**
   - Combines meaningful HTML5 tags (`<header>`, `<nav>`, `<main>`, `<aside>`, `<footer>`) with the CSS Box Model, **Flexbox** (1D row/column layout), and **CSS Grid** (2D layout) to adapt smoothly across phones, tablets, and wide monitors.

```interactive_lab
{"type":"css_layout_lab","defaultMode":"box"}
```

```mermaid
flowchart TD
    subgraph Classic["Classic HTML Table Layout"]
        TH["Header Banner: colspan=2"] --> TM["Menu: 25%"]
        TH --> TC["Main Content: 75%"]
        TM --> TF["Footer: colspan=2"]
        TC --> TF
    end

    subgraph Modern["Modern 3-Column Semantic / CSS Layout"]
        MH["header + nav: Top Navbar"] --> ML["nav: Left Menu"]
        MH --> MM["main: Main Article"]
        MH --> MR["aside: Right Sidebar"]
        ML --> MF["footer: Full-Width Footer"]
        MM --> MF
        MR --> MF
    end

    style TH fill:#fee2e2,stroke:#dc2626,color:#991b1b
    style TM fill:#fef3c7,stroke:#d97706,color:#92400e
    style TC fill:#fef3c7,stroke:#d97706,color:#92400e
    style TF fill:#fee2e2,stroke:#dc2626,color:#991b1b
    style MH fill:#eff6ff,stroke:#2563eb,color:#1e3a8a
    style ML fill:#ecfdf5,stroke:#16a34a,color:#14532d
    style MM fill:#ecfdf5,stroke:#16a34a,color:#14532d
    style MR fill:#ecfdf5,stroke:#16a34a,color:#14532d
    style MF fill:#eff6ff,stroke:#2563eb,color:#1e3a8a
```

> 🖼️ **Figure 8: Comparison of Classic Table-Based Page Layout vs. Modern Multi-Column Semantic/CSS Layout**

> 📊 **Table 4: Comparison of HTML Page Layout Methods**

| Layout Method | Main Tags Used | Responsiveness | Status |
| :--- | :--- | :--- | :--- |
| **Table-Based** | `<table>`, `<tr>`, `<td>` (`colspan`/`rowspan`) | Poor (rigid fixed grid) | Legacy (use tables for data only) |
| **Div + CSS** | `<div>` with CSS Float / Position | Good with Media Queries | Widely used transition method |
| **Semantic + Grid/Flex** | `<header>`, `<nav>`, `<main>`, `<footer>` | Excellent (Mobile-First) | Modern industry standard |

---

### 10. Images and Their Attributes

#### 10.1 Embedding Images with `<img>`

- **Empty Inline Tag:** The `<img>` tag embeds graphics into a webpage and has no closing tag.
- **Two Mandatory Attributes:**
  - **`src` (Source):** Relative or absolute path/URL to the image file (e.g., `src="images/campus.jpg"`).
  - **`alt` (Alternative Text):** Fallback description displayed if the image fails to load, read aloud by screen readers for visually impaired users, and indexed by Google Image Search.
- **Syntax Example:** `<img src="campus.jpg" alt="College Campus" width="400" height="250" title="Main Block">`

> 📊 **Table 5: Essential Attributes of the `<img>` Tag**

| Attribute of `<img>` | Category | Function / Description |
| :--- | :--- | :--- |
| **`src`** | Mandatory | File path or URL of the image |
| **`alt`** | Mandatory | Fallback description for broken links, accessibility & **SEO** (Search Engine Optimization) |
| **`width` & `height`** | Recommended | Sets rendered dimensions in pixels (prevents page layout jump while loading) |
| **`title`** | Optional | Displays a popup hover tooltip when mouse rests over the image |
| **`usemap`** | Optional | Links the image to a client-side `<map>` for clickable hotspots (`usemap="#map1"`) |
| **`border`, `align`, `hspace`, `vspace`** | Legacy HTML4 | Classic HTML4 border thickness, left/right text wrapping & horizontal/vertical spacing |

> 📊 **Table 6: Standard Web Image Formats**

| Web Image Format | Compression & Transparency | Best Used For |
| :--- | :--- | :--- |
| **JPEG** (`.jpg` — Joint Photographic Experts Group) | Lossy; no transparency; small file size | Real-world photographs & complex scenes |
| **PNG** (`.png` — Portable Network Graphics) | Lossless; full alpha transparency | Logos, UI screenshots, crisp diagrams |
| **GIF** (`.gif` — Graphics Interchange Format) | Lossless (256 colors); supports animation | Simple looping animations & small icons |
| **SVG** (`.svg` — Scalable Vector Graphics) | Vector **XML** (eXtensible Markup Language); infinitely scalable | Sharp icons, charts & responsive logos |

---

### 11. Image Mapping

#### 11.1 Starting From Scratch: What Is an Image Map?

- **Definition:** An **Image Map** is a single image divided into multiple clickable geometric regions (hotspots), where clicking each region navigates to a different destination URL (e.g., clicking states on a map of India, or clicking organs on a human anatomy diagram).
- **Two Types of Image Maps:**
  - **Client-Side Image Map (Standard — Uses `<map>` + `<area>`):** Processed instantly inside the user's browser using `usemap="#mapname"`; works offline, shows link preview on hover, and adds zero server load.
  - **Server-Side Image Map (Legacy — Uses `ismap`):** Sends raw `(x, y)` click coordinates (horizontal distance $x$ from left, vertical distance $y$ from top) over the network to a server script (`map.cgi?120,45`, where **CGI** = Common Gateway Interface); slow and rarely used today.

#### 11.2 How to Build a Client-Side Image Map (3-Step Formula)

1. **Step 1 — Attach `usemap` to `<img>`:** Write `<img src="desk.jpg" alt="Desk" usemap="#deskmap">` (note the mandatory leading `#` hash symbol!).
2. **Step 2 — Define `<map>` Container:** Match the exact name without the hash: `<map name="deskmap"> ... </map>`.
3. **Step 3 — Add Clickable `<area>` Hotspots:** Each empty `<area>` tag defines one hotspot using `shape`, `coords` (pixel coordinates measured from top-left `(0, 0)` along rightward `+X` and downward `+Y` axes), `href`, and `alt`.

```mermaid
flowchart LR
    Origin["Origin (0,0) Top-Left: +X Right, +Y Down"] --> Rect["shape=rect: coords=x1,y1,x2,y2 (Top-Left to Bottom-Right)"]
    Origin --> Circle["shape=circle: coords=cx,cy,r (Center and Radius r)"]
    Origin --> Poly["shape=poly: coords=x1,y1,x2,y2,... (Polygon Vertices)"]

    style Origin fill:#eff6ff,stroke:#2563eb,color:#1e3a8a
    style Rect fill:#ecfdf5,stroke:#16a34a,color:#14532d
    style Circle fill:#fef3c7,stroke:#d97706,color:#92400e
    style Poly fill:#faf5ff,stroke:#9333ea,color:#581c87
```

---

#### 💻 Written Code Example & Layout: Accessible HTML Data Tables with Colspan & Rowspan

<!-- Accessible HTML Data Tables with Colspan & Rowspan -->
```html
<table border="1" cellpadding="8" cellspacing="0">
    <caption><strong>Table 1: B.Tech Computer Engineering Grading Scheme</strong></caption>
    <thead>
        <tr>
            <th>Grade</th>
            <th>Marks Range</th>
            <th>Grade Point</th>
            <th>Performance</th>
        </tr>
    </thead>
    <tbody>
        <tr>
            <td>A+</td>
            <td>90 – 100</td>
            <td>10.0</td>
            <td rowspan="2">Outstanding</td>
        </tr>
        <tr>
            <td>A</td>
            <td>80 – 89</td>
            <td>9.0</td>
        </tr>
        <tr>
            <td colspan="3"><strong>Average Class GPA</strong></td>
            <td><strong>8.5</strong></td>
        </tr>
    </tbody>
</table>
```

**Visual Rendered Behavior:**
<div class='pdf-callout' style='background: #f0fdf4; border-left-color: #16a34a;'>🌐 <strong>Browser Output:</strong> Renders a structured, accessible data table with column headers, merged cells across rows (`rowspan`), and merged summary rows (`colspan`).</div>

> 📌 **IMPORTANT NOTES & EXAM HIGHLIGHTS:**
>
> - **Tables are for tabular data ONLY; never use tables for page layout (use CSS!).**
> - **Always include `<caption>`, `<thead>`, and `<th>` for screen-reader accessibility.**

> ⚠️ **MISTAKES TO AVOID:**
>
> - **Confusing `rowspan` (merging vertical rows) with `colspan` (merging horizontal columns).**
> - **Missing closing `</td>` or `</tr>` tags breaking table layout.**

---

<example level="easy" title="Easy: Converting Color Formats & Choosing Web Image Types">
**Question:**
1. Express pure **Red** and **White** in both **Hexadecimal (`#RRGGBB`)** and **RGB (`rgb(R, G, B)`)** formats.
2. Choose the best image format (**JPEG**, **PNG**, or **SVG**) for:
   - (a) A campus photograph
   - (b) A transparent university logo that must scale crisply on 4K (Ultra-High-Definition, ~4000-pixel wide) displays

**Step-by-Step Solution:**
1. **Color Representations:**
   - **Red:** `#FF0000` and `rgb(255, 0, 0)`.
   - **White:** `#FFFFFF` and `rgb(255, 255, 255)`.
2. **Image Formats:**
   - **(a) Campus photograph:** **JPEG (`.jpg`)** — lossy compression gives small file sizes for rich real-world photos.
   - **(b) Scalable transparent logo:** **SVG (`.svg`)** — vector XML format scales infinitely without pixelation (PNG is second-best for raster transparency).

<div class="example-answer-box">
🎯 **Verified Result:** Red = `#FF0000` / `rgb(255, 0, 0)`; White = `#FFFFFF` / `rgb(255, 255, 255)`; Photo = JPEG, Scalable Logo = SVG.
</div>
</example>

<example level="medium" title="Medium: Building an HTML Data Table with colspan and rowspan">
**Question:**
Write valid semantic HTML for a 3-row, 3-column semester schedule table where:
- Row 1 header has columns `Day`, `9:00 AM`, `10:00 AM`.
- Row 2 (`Monday`) has `Web Tech` spanning **2 columns** (`colspan="2"`).
- Row 3 (`Tuesday`) has `DBMS` (Database Management System) at `9:00 AM` and `Lab` at `10:00 AM`.

**Step-by-Step Solution:**
```html
<table border="1" cellpadding="6" cellspacing="0">
  <caption>B.Tech Timetable</caption>
  <thead>
    <tr>
      <th>Day</th>
      <th>9:00 AM</th>
      <th>10:00 AM</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>Monday</td>
      <td colspan="2">Web Tech (Double Lecture)</td>
    </tr>
    <tr>
      <td>Tuesday</td>
      <td>DBMS</td>
      <td>Lab</td>
    </tr>
  </tbody>
</table>
```

<div class="example-answer-box">
🎯 **Verified Result:** Each `<tr>` totals 3 column slots (`Monday` = 1 + `colspan="2"` = 3 slots), wrapped in semantic `<thead>`, `<tbody>`, and `<caption>`.
</div>
</example>

<example level="hard" title="Hard: Designing a Client-Side Image Map & Modern Semantic Page Layout">
**Question:**
1. Write a client-side image map for `campus.jpg` ($600 \times 400$ px (pixels)) with two clickable hotspots:
   - A **rectangular** library region from $(20, 30)$ to $(220, 180)$ linking to `library.html`.
   - A **circular** auditorium centered at $(450, 200)$ with radius $60$ px linking to `audi.html`.
2. Rewrite a legacy `<table>`-based 2-column layout into modern semantic HTML5 (`<header>`, `<nav>`, `<main>`, `<aside>`, `<footer>`) with CSS Flexbox.

**Step-by-Step Solution:**
1. **Client-Side Image Map:**
```html
<img src="campus.jpg" alt="Campus Map" usemap="#campusMap" width="600" height="400">
<map name="campusMap">
  <area shape="rect" coords="20,30,220,180" href="library.html" alt="Library">
  <area shape="circle" coords="450,200,60" href="audi.html" alt="Auditorium">
</map>
```
2. **Modern Semantic + Flexbox Layout:**
```html
<header><h1>Campus Portal</h1></header>
<div style="display: flex; gap: 16px;">
  <nav style="width: 25%;">Menu Links</nav>
  <main style="flex: 1;">Main Content</main>
  <aside style="width: 20%;">Notices</aside>
</div>
<footer><p>&copy; 2026 College</p></footer>
```

<div class="example-answer-box">
🎯 **Verified Result:** `usemap="#campusMap"` binds to `<map name="campusMap">` with `rect(20,30,220,180)` and `circle(450,200,60)`, while semantic HTML5 + Flexbox replaces rigid `<table>` page layouts.
</div>
</example>
