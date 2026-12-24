# Unit-II: Basics of HTML

> 🟢 **EXAM WEIGHTAGE:** 24–28 Marks | Strictly Aligned with Official 2026–27 Curriculum

```mermaid
flowchart TD
    Root["UNIT-II: BASICS OF HTML (6 HOURS)"]
    P1["PART I: Web Foundations"]
    P2["PART II: Core Markup"]
    P3["PART III: Visual & Frames"]

    Root --> P1
    Root --> P2
    Root --> P3

    P1 --> P1a["Website Dev & Hosting Lifecycle"]
    P1 --> P1b["Static vs. Dynamic Websites"]
    P1 --> P1c["Webpage Structure & HTML Syntax"]

    P2 --> P2a["Core Tags: Head, Title, Body & Paragraph"]
    P2 --> P2b["Lists: Ordered, Unordered & Definition"]
    P2 --> P2c["Links & Text Formatting"]

    P3 --> P3a["Page Layouts: Tables & Divs"]
    P3 --> P3b["Images & Image Mapping"]
    P3 --> P3c["Frames, Iframes & Exam Review"]

    style Root fill:#eff6ff,stroke:#2563eb,color:#1e3a8a,stroke-width:2px
    style P1 fill:#dbeafe,stroke:#2563eb,color:#1e3a8a,stroke-width:2px
    style P2 fill:#ecfdf5,stroke:#16a34a,color:#14532d,stroke-width:2px
    style P3 fill:#faf5ff,stroke:#9333ea,color:#581c87,stroke-width:2px
    style P1a fill:#f8fafc,stroke:#3b82f6,color:#0f172a
    style P1b fill:#f8fafc,stroke:#3b82f6,color:#0f172a
    style P1c fill:#f8fafc,stroke:#3b82f6,color:#0f172a
    style P2a fill:#f8fafc,stroke:#22c55e,color:#0f172a
    style P2b fill:#f8fafc,stroke:#22c55e,color:#0f172a
    style P2c fill:#f8fafc,stroke:#22c55e,color:#0f172a
    style P3a fill:#f8fafc,stroke:#a855f7,color:#0f172a
    style P3b fill:#f8fafc,stroke:#a855f7,color:#0f172a
    style P3c fill:#f8fafc,stroke:#a855f7,color:#0f172a
```

<div class="visual-enrichment-card">
  <div class="visual-card-header">📊 HTML5 DOCUMENT ANATOMY &amp; ELEMENT STRUCTURE</div>
  <div class="visual-diagram-container">
    <svg width="100%" height="220" viewBox="0 0 760 220" xmlns="http://www.w3.org/2000/svg">
      <!-- HTML5 Boilerplate Structure -->
      <rect x="20" y="15" width="350" height="190" rx="8" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5"/>
      <text x="195" y="38" font-family="Inter, sans-serif" font-size="12" font-weight="700" fill="#1e40af" text-anchor="middle">HTML5 Minimal Boilerplate Layout</text>
      <rect x="35" y="50" width="320" height="22" fill="#eff6ff" stroke="#93c5fd" stroke-width="1"/>
      <text x="45" y="66" font-family="Courier, monospace" font-size="11" font-weight="bold" fill="#1e40af">&lt;!DOCTYPE html&gt; (Declares HTML5)</text>
      <!-- html tag container -->
      <rect x="35" y="78" width="320" height="115" rx="4" fill="#ffffff" stroke="#2563eb" stroke-width="1.5"/>
      <text x="45" y="93" font-family="Courier, monospace" font-size="10.5" font-weight="bold" fill="#2563eb">&lt;html lang="en"&gt;</text>
      <!-- head container -->
      <rect x="50" y="100" width="290" height="35" rx="3" fill="#fef3c7" stroke="#d97706" stroke-width="1"/>
      <text x="60" y="115" font-family="Courier, monospace" font-size="10" font-weight="bold" fill="#92400e">&lt;head&gt; (Metadata: title, meta charset, link CSS) &lt;/head&gt;</text>
      <!-- body container -->
      <rect x="50" y="142" width="290" height="42" rx="3" fill="#dcfce7" stroke="#16a34a" stroke-width="1"/>
      <text x="60" y="158" font-family="Courier, monospace" font-size="10" font-weight="bold" fill="#166534">&lt;body&gt; (Visible Web Content: h1, p, table, img)</text>
      <text x="60" y="174" font-family="Courier, monospace" font-size="10" font-weight="bold" fill="#166534">&lt;/body&gt;</text>

      <!-- Element Breakdown -->
      <rect x="390" y="15" width="350" height="190" rx="8" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5"/>
      <text x="565" y="38" font-family="Inter, sans-serif" font-size="12" font-weight="700" fill="#1e40af" text-anchor="middle">Anatomy of an HTML Element</text>
      <!-- Code box -->
      <g transform="translate(410, 65)">
        <rect x="0" y="0" width="115" height="40" rx="4" fill="#dbeafe" stroke="#2563eb" stroke-width="1.5"/>
        <text x="57" y="25" font-family="Courier, monospace" font-size="11" font-weight="bold" fill="#1e40af" text-anchor="middle">&lt;a href="..."&gt;</text>
        <text x="57" y="55" font-family="Inter, sans-serif" font-size="9" font-weight="bold" fill="#1e40af" text-anchor="middle">Opening Tag + Attr</text>

        <rect x="120" y="0" width="115" height="40" rx="4" fill="#fef3c7" stroke="#d97706" stroke-width="1.5"/>
        <text x="177" y="25" font-family="Courier, monospace" font-size="11" font-weight="bold" fill="#92400e" text-anchor="middle">Click Here</text>
        <text x="177" y="55" font-family="Inter, sans-serif" font-size="9" font-weight="bold" fill="#92400e" text-anchor="middle">Inner Text Content</text>

        <rect x="240" y="0" width="70" height="40" rx="4" fill="#fee2e2" stroke="#dc2626" stroke-width="1.5"/>
        <text x="275" y="25" font-family="Courier, monospace" font-size="11" font-weight="bold" fill="#991b1b" text-anchor="middle">&lt;/a&gt;</text>
        <text x="275" y="55" font-family="Inter, sans-serif" font-size="9" font-weight="bold" fill="#991b1b" text-anchor="middle">Closing Tag</text>
      </g>
      <text x="565" y="155" font-family="Inter, sans-serif" font-size="11" font-weight="bold" fill="#0f172a" text-anchor="middle">Void (Self-Closing) Elements: No closing tag</text>
      <text x="565" y="175" font-family="Courier, monospace" font-size="11" font-weight="bold" fill="#dc2626" text-anchor="middle">&lt;br&gt;, &lt;hr&gt;, &lt;img&gt;, &lt;input&gt;, &lt;meta&gt;, &lt;link&gt;</text>
    </svg>
  </div>
</div>

| Element Category | Block-Level Elements | Inline Elements |
| :--- | :--- | :--- |
| **Formatting Behavior** | Starts on a **new line**; stacks vertically | Flows horizontally within current text line |
| **Width Occupation** | Expands to fill **100% of available parent width** | Takes only as much width as its content requires |
| **Margin / Padding** | Top, bottom, left, and right margins respected | Left/right respected; top/bottom **do not** affect flow |
| **Typical Tags** | `<div>`, `<p>`, `<h1>`–`<h6>`, `<ul>`, `<ol>`, `<table>` | `<span>`, `<a>`, `<strong>`, `<em>`, `<img>`, `<code>` |

---

## PART I: Website Development, Publishing, Hosting & Core Structure

### 1. Steps for Developing a Website

#### 1.1 Starting From Scratch: The 7-Stage Website Development Lifecycle

Building a website works just like constructing a house: you plan the blueprint before laying bricks, and inspect everything before letting visitors walk in.

1. **Step 1 — Requirement Analysis & Goal Definition:** Identify the website's exact purpose (blog, e-commerce store, college portal), target audience, core features, and budget.
2. **Step 2 — Planning & Sitemap Creation:** Organize page hierarchy (Home → About → Courses → Contact), plan **URL** (Uniform Resource Locator) routes, and pick the tech stack (**HTML** — HyperText Markup Language, **CSS** — Cascading Style Sheets, **JS** — JavaScript, plus backend/database if dynamic).
3. **Step 3 — UI/UX Design & Wireframing:** Sketch simple page wireframes (header, menu, content blocks, footer) and choose **UI/UX** (User Interface / User Experience) colors, fonts, and mobile-friendly responsive layouts.
4. **Step 4 — Content Creation & Asset Preparation:** Write clear headings and copy, and prepare optimized images, icons, logos, and videos with descriptive `alt` text.
5. **Step 5 — Coding & Development:** Build front-end pages using HTML (structure), CSS (visual styling), and JavaScript (interactivity), along with server scripts and databases if needed.
6. **Step 6 — Testing & Quality Assurance (QA):** Verify all links (zero broken 404 errors), test across browsers (Chrome, Firefox, Edge, Safari), check mobile responsiveness, validate HTML syntax, and measure loading speed.
7. **Step 7 — Deployment (Publishing) & Maintenance:** Register a domain, upload files to a web host, verify live **HTTPS** (Hypertext Transfer Protocol Secure) security, and handle ongoing backups, updates, and security patches.

```mermaid
flowchart LR
    S1["1. Analysis<br/>Goal & Audience"] --> S2["2. Planning<br/>Sitemap & Stack"]
    S2 --> S3["3. UI/UX Design<br/>Wireframes"]
    S3 --> S4["4. Content<br/>Copy & Assets"]
    S4 --> S5["5. Development<br/>HTML, CSS & JS"]
    S5 --> S6["6. Testing & QA<br/>Links & Speed"]
    S6 --> S7["7. Deploy & Maintain<br/>Publish & Backups"]

    style S1 fill:#eff6ff,stroke:#2563eb,color:#1e3a8a,stroke-width:2px
    style S2 fill:#dbeafe,stroke:#2563eb,color:#1e3a8a
    style S3 fill:#ecfdf5,stroke:#16a34a,color:#14532d
    style S4 fill:#dcfce7,stroke:#16a34a,color:#14532d
    style S5 fill:#fff7ed,stroke:#ea580c,color:#7c2d12,stroke-width:2px
    style S6 fill:#fef3c7,stroke:#d97706,color:#78350f
    style S7 fill:#faf5ff,stroke:#9333ea,color:#581c87,stroke-width:2px
```

> 🖼️ **Figure 2: Seven-Stage Website Development Lifecycle Flowchart**

---

### 2. Web Publishing and Hosting a Site

#### 2.1 Key Concepts: Publishing vs. Hosting

- **Web Publishing:** Uploading your locally built web files (`index.html`, stylesheets, images, scripts) onto an Internet-connected server so anyone in the world can open your site in a browser.
- **Web Hosting:** A service that rents 24/7 storage space, processing power, and high-speed bandwidth on a dedicated always-on computer called a **Web Server** (e.g., Apache, Nginx).

#### 2.2 Step-by-Step Procedure to Publish and Host a Website

1. **Step 1 — Register a Domain Name:** Buy a human-friendly web address (e.g., `www.mycollege.edu`) through a Domain Registrar; endings like `.com`, `.org`, `.in`, and `.edu` are **TLDs** (Top-Level Domains).
2. **Step 2 — Choose a Web Hosting Plan:** Pick a hosting provider matching your expected visitor traffic, storage space, and database needs.
3. **Step 3 — Configure DNS:** Point your domain's Nameservers or A-Record in the **DNS** (Domain Name System) to your Web Server's numeric **IP** (Internet Protocol) address so browsers know where your files live.
4. **Step 4 — Upload Website Files:** Transfer your project folder (with the homepage named `index.html`) into the server's root directory (`public_html`) via **FTP** (File Transfer Protocol) / **SFTP** (SSH File Transfer Protocol) tools like FileZilla, a cPanel File Manager, or Git auto-deployment (GitHub Pages / Netlify).
5. **Step 5 — Enable SSL/HTTPS & Verify Live Site:** Install an **SSL/TLS** (Secure Sockets Layer / Transport Layer Security) certificate so visitors connect securely over `https://` (padlock icon), then test all live pages.

```mermaid
flowchart LR
    Dev["1. Developer PC<br/>index.html + assets"] -->|Upload via SFTP / Git| Host["2. Web Host Server<br/>24/7 Storage + IP"]
    User["4. End User<br/>Web Browser"] ---|3. DNS Lookup Domain to IP| DNS["DNS Server<br/>Internet Phonebook"]
    User ---|HTTPS Request and Response| Host

    style Dev fill:#eff6ff,stroke:#2563eb,color:#1e3a8a,stroke-width:2px
    style Host fill:#ecfdf5,stroke:#16a34a,color:#14532d,stroke-width:2px
    style DNS fill:#fff7ed,stroke:#ea580c,color:#7c2d12,stroke-width:2px
    style User fill:#faf5ff,stroke:#9333ea,color:#581c87,stroke-width:2px
```

> 🖼️ **Figure 3: End-to-End Web Publishing, DNS Resolution, and Web Hosting Architecture**

#### 2.3 Types of Web Hosting Services

> 📊 **Table 2.1: Comparison of Web Hosting Service Types**

| Hosting Type | How Server Resources Work | Cost | Best Used For |
| :--- | :--- | :--- | :--- |
| **Shared Hosting** | Multiple websites share one physical server's **CPU** (Central Processing Unit) & **RAM** (Random Access Memory) | Lowest | Personal portfolios, small blogs, student projects |
| **VPS (Virtual Private Server) Hosting** | One physical server partitioned into isolated virtual private slices | Medium | Growing business sites & custom web apps |
| **Dedicated Hosting** | Entire physical server rented exclusively to one organization | High | Heavy enterprise portals & high-security banks |
| **Cloud Hosting** | Site runs across a scalable cluster of networked cloud servers | Pay-as-you-go | High-traffic e-commerce & global apps (**AWS** — Amazon Web Services, Azure) |

---

### 3. Static vs. Dynamic Website

#### 3.1 Core Architectural Difference

- **Static Website:**
  - Consists of fixed, pre-written `.html` files stored directly on the web server.
  - Every visitor sees the exact same page; updating content requires editing the HTML file manually and re-uploading it.
  - **Examples:** Personal resume/portfolio sites, college syllabus pages, product brochures, documentation sites.
- **Dynamic Website:**
  - Generates customized HTML pages on the fly at request time using server-side languages (**PHP** — Hypertext Preprocessor, Python, Node.js, Java) querying a live database (MySQL, MongoDB).
  - Content changes automatically per user, login session, search query, or live update without manually rewriting HTML.
  - **Examples:** Amazon, Instagram, YouTube, online banking portals, university result portals.

---

#### 💻 Written Code Example & Layout: HTML Headings Hierarchy, Paragraphs & Text Formatting

<!-- HTML Headings Hierarchy, Paragraphs & Text Formatting -->
```html
<h1>Main Course Heading (H1 - Exactly One Per Page)</h1>
<h2>Unit Level Subheading (H2)</h2>
<h3>Section Concept (H3)</h3>
<p>HTML paragraph with <strong>bold important terms</strong>, <em>emphasized text</em>, 
and <mark>highlighted keywords</mark>. Formulas can use H<sub>2</sub>O and x<sup>2</sup>.</p>
<hr>
<blockquote>"The Web does not just connect machines, it connects people." - Tim Berners-Lee</blockquote>
```

**Visual Rendered Behavior:**
<div class='pdf-callout' style='background: #f0fdf4; border-left-color: #16a34a;'>🌐 <strong>Browser Output:</strong> Renders semantic typographic hierarchy, emphasizing content importance for screen readers and search engines.</div>

> 📌 **IMPORTANT NOTES & EXAM HIGHLIGHTS:**
> - Use only **ONE `<h1>` element per page** to establish the primary semantic topic.
> - Heading tags must follow **numerical order** (do not jump from `<h1>` directly to `<h4>`).

> âš ï¸ **MISTAKES TO AVOID:**
> - Using `<b>` and `<i>` for importance instead of semantic `<strong>` and `<em>` (or CSS for styling).
> - Using heading tags (`<h1>`–`<h6>`) purely to adjust font size.

---

<example level="easy" title="Easy: Block-Level vs. Inline HTML Elements & Void Tags">
**Question:**
Classify each of the following HTML tags as **Block-level** or **Inline**, and identify which ones are **Void (Empty)** tags:
`<div>`, `<span>`, `<p>`, `<img>`, `<br>`, `<h1>`, `<a>`, `<hr>`

**Step-by-Step Solution:**
1. **Block-Level Elements** (start on a new line, span full parent width): `<div>`, `<p>`, `<h1>`, `<hr>`.
2. **Inline Elements** (flow within the current line, take only content width): `<span>`, `<img>`, `<a>`, `<br>`.
3. **Void (Empty) Tags** (have no closing tag and no inner text): `<img>`, `<br>`, `<hr>`.

<div class="example-answer-box">
🎯 **Verified Result:** Block = `<div>, <p>, <h1>, <hr>`; Inline = `<span>, <img>, <a>, <br>`; Void tags = `<img>, <br>, <hr>`.
</div>
</example>

<example level="medium" title="Medium: Static vs. Dynamic Website Hosting Selection">
**Question:**
A student wants to publish two projects:
- **Project 1:** A personal portfolio/resume with 3 fixed pages (`index.html`, `projects.html`, `contact.html`) and zero user login.
- **Project 2:** A college attendance portal where 1,200 students log in daily to view live subject-wise percentages stored in MySQL.

Compare **Static vs. Dynamic** architecture for both projects and list the 5 steps to publish Project 1 live on the Web.

**Step-by-Step Solution:**
1. **Project 1 â†’ Static Website:** Uses fixed HTML/CSS/JS files with no database. Fast, cheap, and ideal for Shared Hosting or GitHub Pages.
2. **Project 2 â†’ Dynamic Website:** Requires a server-side runtime (Node.js/PHP/Python) + MySQL database to generate per-user pages; best hosted on a VPS or Cloud Hosting.
3. **5-Step Publishing Workflow for Project 1:**
   1. Register a domain name (e.g., `studentname.in`).
   2. Choose a hosting plan (Shared / GitHub Pages).
   3. Configure DNS `A` record / Nameservers to point to the host IP.
   4. Upload `index.html` and assets to `public_html` via SFTP or Git.
   5. Enable an SSL/TLS certificate for `https://` access.

<div class="example-answer-box">
🎯 **Verified Result:** Project 1 = Static (HTML/CSS/JS, Shared/GitHub Pages); Project 2 = Dynamic (Backend + MySQL, VPS/Cloud); homepage file must be named `index.html`.
</div>
</example>

<example level="hard" title="Hard: Refactoring Non-Semantic Headings & Formatting into Accessible HTML5">
**Question:**
The following HTML snippet violates semantic hierarchy and accessibility rules:
```html
<h3>College Portal</h3>
<h1>Welcome</h1>
<p><b>Important:</b> Exam starts at <font color="red">9:00 AM</font>. Water formula is H2O.</p>
```
Identify all 4 markup issues and rewrite the snippet using valid, semantic **HTML5** (HTML version 5).

**Step-by-Step Solution:**
1. **Issues Found:**
   - Heading order skipped/inverted (`<h3>` appears before `<h1>`).
   - `<b>` used for semantic importance instead of `<strong>`.
   - Deprecated **HTML4** (HTML version 4) `<font>` tag used instead of CSS styling / `<mark>`.
   - Chemical formula `H2O` lacks `<sub>` subscript markup.
2. **Semantic HTML5 Rewrite:**
```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>College Portal</title>
</head>
<body>
  <header>
    <h1>College Portal</h1>
    <h2>Welcome</h2>
  </header>
  <main>
    <p><strong>Important:</strong> Exam starts at <mark style="color: #dc2626;">9:00 AM</mark>. Water formula is H<sub>2</sub>O.</p>
  </main>
</body>
</html>
```

<div class="example-answer-box">
🎯 **Verified Result:** Fixed heading order (`<h1>` → `<h2>`), replaced `<b>` with `<strong>`, replaced `<font>` with CSS/semantic `<mark>`, and formatted `H<sub>2</sub>O`.
</div>
</example>
