> 🟢 **EXAM WEIGHTAGE:** 24 - 28 Marks | Strictly Aligned with Official 2026–27 Curriculum

A. Static Website (Direct File Fetch — Fast & Fixed)
Browser
HTTP Req / File
Web Server (Fixed HTML) No DB • Same Page for All
B. Dynamic Website (Live Server Script + Database Query)
Browser App Server (PHP/Node)
SQL (Structured Query Language)
Database (MySQL / NoSQL (Not Only SQL))

> 🖼️ **Figure 4: Request–Response Architecture of Static Websites vs. Dynamic Websites**

Comparison Feature Static Website Dynamic Website
Content Delivery Fixed; identical for every visitor Changes dynamically per user, login, or live
data
Technologies Used HTML, CSS, basic client-side JS HTML/CSS/JS + PHP/Python/Node.js +
Database
Database Required? No Yes (MySQL, PostgreSQL, MongoDB)
Loading Speed &
Cost
Very fast; cheap hosting & easy to
build
Slightly slower (server processing); higher cost
Content Updates Manual editing of HTML source files Easy live updates via Admin CMS (Content Management System) / Dashboard
Security Risk Lower attack surface (no DB to
hack)
Higher (must guard against SQL injection/XSS (Cross-Site Scripting))

### 4. Structure of a Webpage and HTML Features


#### 4.1 Starting From Scratch: What Is HTML & Its Core Features?

- **Full Form & Origin:** HTML (HyperText Markup Language), created by Tim Berners-Lee (1991)
— a markup language (NOT a programming language!) that uses tags to describe webpage
structure and hyperlinks.
Six Core Features of HTML (Exam Standard Points):

- **1. Simple & Human-Readable:** Uses plain English-like tags (<p>, <title>, <img>) that

anyone can write in Notepad and view in a browser.

- **2. Platform-Independent:** The exact same .html file opens identically on Windows, macOS,

Linux, Android, and iOS.

- **3. Case-Insensitive Tags:** <BODY>, <Body>, and <body> work identically (though lowercase

is modern best practice).

- **4. Hypertext Navigation:** Connects pages globally across the World Wide Web via clickable

<a> hyperlinks.

5. **Rich Media & Easy Integration:** Supports images, lists, tables, frames, and seamlessly integrates with CSS (styling) and JavaScript (logic).

- **6. Error-Tolerant Rendering:** Browsers never crash with fatal compile errors on minor markup

mistakes; they gracefully render what they understand.
Fundamentals of Web Technologies • UNIT–2: Basics of HTML


#### 4.2 Standard Structure of an HTML Webpage

<!DOCTYPE html>                     <!-- Tells browser the HTML version -->
<html>                              <!-- Root container of entire webpage -->
<head>                            <!-- Metadata section (not shown in main body)
-->
<title>My First Webpage</title> <!-- Displayed on browser tab bar -->
</head>
<body>                            <!-- Visible webpage content area -->
<h1>Welcome to HTML</h1>
<p>This paragraph is visible inside the browser window.</p>
</body>
</html>
<html> (Root Element)
<head> (Page Metadata)
<title>, <meta>, <style>, <link>
(Browser tab title, charset, CSS links)
<body> (Visible Viewport)
<h1>, <p>, <ul>, <a>, <img>, <table>
(Everything seen & clicked by the user)

> 🖼️ **Figure 5: Hierarchical Document Tree Structure of an HTML Webpage**


## PART II: HTML TAGS, LISTS, HYPERLINKS & TEXT FORMATTING


- **5. HTML Tags:** Header, Title, Body, and Paragraph


#### 5.1 Tag Anatomy & Types of HTML Tags

- **HTML Tag vs. HTML Element:** 
A Tag is a keyword enclosed in angle brackets (e.g., opening <p> and closing </p>).
- **An Element is the complete unit:** Opening Tag + Attributes + Content + Closing Tag.
- **Attributes:** Extra name–value settings written inside the opening tag only: name="value" (e.g.,
<p align="center">).
Two Structural Categories of HTML Tags:

- **1. Paired (Container) Tags:** Always have both an opening tag and a matching closing tag

enclosing content (e.g., <html>...</html>, <p>...</p>, <b>...</b>).

2. **Empty (Singular / Void) Tags:** Self-contained with NO closing tag and no enclosed text (e.g., <br> line break, <hr> horizontal rule, <img> image, <meta>).
Fundamentals of Web Technologies • UNIT–2: Basics of HTML

Anatomy of an HTML Element
<p align="center"> Hello HTML World! </p>
Opening Tag Attribute="Value" Element Content Closing Tag

> 🖼️ **Figure 6: Visual Anatomy of an HTML Element (Opening Tag, Attribute, Content, and Closing Tag)**


#### 5.2 Core Document Tags Explained: Header, Title, Body & Paragraph


1. **Header Section (<head>...</head>):** First child inside <html>; stores page-level information for browsers and search engines (<title>, <meta>, <style>, <link>, <script>). Nothing inside <head> prints inside the main webpage canvas.

2. **Title Tag (<title>...</title>):** Placed strictly inside <head>; sets the text displayed on the browser tab, browser bookmarks/favorites, and the blue clickable headline in Google search results.

3. **Body Tag (<body>...</body>):** Encloses all visible content rendered in the browser viewport. Classic HTML attributes of <body> (frequently asked in exams!):
   - **bgcolor:** Sets solid page background color (e.g., bgcolor="#f0fdfa").
   - **background:** Tiles a background image behind the page (e.g., background="bg.jpg").
   - **text:** Sets default body text color (e.g., text="navy").
   - **link, vlink, alink:** Control colors of unvisited, visited, and active (being clicked) hyperlinks.

4. **Paragraph Tag (<p>...</p>) & Line Control:** Defines a block-level paragraph with automatic vertical blank margin above and below.
   - **Whitespace Collapsing Rule:** HTML collapses multiple consecutive spaces and Enter keystrokes into a single space! To force a line break without starting a new paragraph, use <br>; to draw a thematic divider line, use <hr>.
   - **Alignment attribute:** align="left | center | right | justify" (modern equivalent: CSS text-align).
Tag Category Characteristics Examples
Paired (Container)
Tags
Require opening & closing tag; wrap
inner content
<html>, <head>, <title>, <body>,
<p>, <h1>, <a>
Empty (Void) Tags Single opening tag only; no content or
closing tag
<br>, <hr>, <img>, <meta>,
<area>, <frame>
Block-Level Tags Always start on a new line & span
100% width
<p>, <h1>–<h6>, <div>, <ul>,
<ol>, <table>
Inline Tags Flow inside the same line; take only
needed width
<b>, <i>, <u>, <a>, <span>,
<img>
Fundamentals of Web Technologies • UNIT–2: Basics of HTML

---

#### 💻 Written Code Example & Layout: HTML Lists: Ordered, Unordered & Definition Lists

<!-- HTML Lists: Ordered, Unordered & Definition Lists -->
```html
<!-- Unordered List -->
<ul>
    <li>Client-side scripting (HTML, CSS, JS)</li>
    <li>Server-side scripting (Node.js, Python, PHP)</li>
</ul>

<!-- Ordered List with Roman Numerals -->
<ol type="I">
    <li>Planning & Discovery</li>
    <li>Prototyping & Design</li>
    <li>Deployment & Testing</li>
</ol>

<!-- Description/Definition List -->
<dl>
    <dt><strong>DOM</strong></dt>
    <dd>Document Object Model: in-memory tree representation of HTML.</dd>
    <dt><strong>CSSOM</strong></dt>
    <dd>CSS Object Model: style rule tree matched to DOM nodes.</dd>
</dl>
```

**Visual Rendered Behavior:**
<div class='pdf-callout' style='background: #f0fdf4; border-left-color: #16a34a;'>🌐 <strong>Browser Output:</strong> Renders bulleted lists, numbered step sequences, and two-tier glossary term-definition layouts.</div>

> 📌 **IMPORTANT NOTES & EXAM HIGHLIGHTS:**
> 
- **Ordered lists (<ol>) use numbers/letters; Unordered lists (<ul>) use bullets.**
- **Definition lists (<dl>) contain matching <dt> (terms) and <dd> (descriptions).**

> ⚠️ **MISTAKES TO AVOID:**
> 
- **Placing text directly inside <ul> or <ol> without wrapping inside <li>.**
- **Nesting lists improperly without placing child <ul> inside a parent <li>.**

---

<example level="easy" title="Easy: Paired vs. Empty Tags & HTML Whitespace Collapsing">
**Question:**
1. Predict how a browser renders the following HTML inside `<body>`:
```html
<p>Hello     HTML
World</p>
```
2. How do you force a line break between `Hello` and `World` without creating a second `<p>` paragraph?

**Step-by-Step Solution:**
1. **Whitespace Collapsing:** HTML collapses multiple consecutive spaces and line breaks (Enter keystrokes) into a **single space**. Therefore, the browser renders: `Hello HTML World` on one line.
2. **Forcing a Line Break:** Insert the empty (void) `<br>` tag:
```html
<p>Hello<br>World</p>
```

<div class="example-answer-box">
🎯 **Verified Result:** Consecutive spaces/newlines collapse into one space (`Hello HTML World`); use the void `<br>` tag to force a line break inside a paragraph.
</div>
</example>

<example level="medium" title="Medium: Building a Valid Nested Ordered & Unordered List">
**Question:**
Write valid HTML to render a two-level syllabus outline where:
- The outer list uses **uppercase Roman numerals** starting at **`III`** (`III`, `IV`).
- Item `III` ("Web Basics") contains a nested **square-bulleted** unordered list (`HTML`, `CSS`).
- Item `IV` is "Scripting".

**Step-by-Step Solution:**
1. Use `<ol type="I" start="3">` for the outer ordered list (`type="I"` = Roman numerals, `start="3"` begins at `III`).
2. Place the nested `<ul type="square">` **inside** the first `<li>...</li>` (never directly inside `<ol>`).
```html
<ol type="I" start="3">
  <li>Web Basics
    <ul type="square">
      <li>HTML</li>
      <li>CSS</li>
    </ul>
  </li>
  <li>Scripting</li>
</ol>
```

<div class="example-answer-box">
🎯 **Verified Result:** `<ol type="I" start="3">` starts at `III`, and the child `<ul type="square">` is nested cleanly inside the parent `<li>` element.
</div>
</example>

<example level="hard" title="Hard: Creating a Complete Glossary with Definition Lists (<dl>) & Document Metadata">
**Question:**
Create a complete, valid HTML5 document titled `"Unit 2 Glossary"` that:
1. Sets `UTF-8` (8-bit Unicode Transformation Format) encoding inside `<head>`.
2. Uses a `<dl>` definition list to define **HTML**, **DOM** (Document Object Model), and **Void Tag** with `<dt>` and `<dd>`.
3. Separates the header from the glossary with a horizontal rule (`<hr>`).

**Step-by-Step Solution:**
```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>Unit 2 Glossary</title>
</head>
<body>
  <h1>Web Technology Glossary</h1>
  <hr>
  <dl>
    <dt><strong>HTML</strong></dt>
    <dd>HyperText Markup Language used to structure webpage content.</dd>

    <dt><strong>DOM</strong></dt>
    <dd>Document Object Model representing HTML elements as a tree.</dd>

    <dt><strong>Void Tag</strong></dt>
    <dd>A self-contained HTML tag with no closing tag, such as &lt;br&gt; or &lt;img&gt;.</dd>
  </dl>
</body>
</html>
```

<div class="example-answer-box">
🎯 **Verified Result:** Valid HTML5 document with `<meta charset="UTF-8">`, `<title>`, `<hr>`, and a `<dl>` pairing `<dt>` terms with `<dd>` descriptions (using `&lt;`/`&gt;` entities for literal tag display).
</div>
</example>

