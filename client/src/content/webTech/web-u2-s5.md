> 🟢 **EXAM WEIGHTAGE:** 24 - 28 Marks | Strictly Aligned with Official 2026–27 Curriculum


> 🖼️ **Figure 9: Pixel Coordinate Geometry for Client-Side Image Mapping Shapes (rect, circle, poly)**

<!-- Complete Client-Side Image Map Exam Code -->
<img src="workspace.jpg" alt="Study Desk" usemap="#deskmap" width="500"
height="300">
<map name="deskmap">
<area shape="rect"   coords="34,44,270,350" href="laptop.html" alt="Laptop">
<area shape="circle" coords="337,150,44"    href="coffee.html" alt="Coffee Cup">
<area shape="poly"   coords="400,50,460,90,440,180,380,140" href="notes.html"
alt="Notes">
</map>
shape
Value
coords Format Geometric Meaning
rect x1, y1, x2, y2 Top-left corner (x1,y1) and bottom-right corner
(x2,y2)
circle cx, cy, radius Center pixel (cx,cy) and circular radius in pixels
poly x1,y1, x2,y2, x3,y3,
...
List of all vertex coordinates closing an irregular polygon
default (None needed) Covers the entire remaining unmapped area of the image

### 12. Frames (<frameset>, <frame> & <iframe>)


#### 12.1 Classic HTML4 Frameset Architecture

- **Definition:** HTML Frames divide a single browser window into multiple independent rectangular
panes, where each pane loads its own separate .html document with its own scrollbar.
Crucial Exam Rule (No <body> Tag!): A frameset document replaces <body> completely with
<frameset>! You must NEVER put <body> around <frameset> (only inside <noframes> as
fallback).
- **Core Frameset & Frame Tags:** 
<frameset rows="..." cols="...">: Splits window horizontally (rows) or vertically
(cols) using pixels (150), percentages (25%), or wildcard remaining space (*).
<frame> (Empty Tag): Populates one pane inside <frameset>:
src="menu.html": Webpage file loaded inside that pane.
name="mainFrame": Gives the pane a target ID so links in a sidebar menu can open pages
inside it (<a href="ch1.html" target="mainFrame">)!
- **noresize:** Locks frame divider so users cannot drag borders.
scrolling="yes | no | auto" & frameborder="0 | 1": Controls scrollbars and
divider lines.
<noframes>: Displays fallback message on very old browsers that do not support frames.
Fundamentals of Web Technologies • UNIT–2: Basics of HTML

- **Nested Framesets:** Placing a second <frameset cols="25%,75%"> inside a row of an outer
<frameset rows="20%,80%"> creates a full top-banner + left-menu + right-content dashboard!
Frame 1 (rows="20%"): src="banner.html" | name="topFrame"
Frame 2 (cols="25%")
src="menu.html"
target="mainFrame"
Frame 3 (cols="75%" / "*"): name="mainFrame"
Initially loads src="welcome.html"
Clicking sidebar link loads new page ONLY in this pane!

> 🖼️ **Figure 10: Nested HTML Frameset Structure and Cross-Frame Link Targeting**

<!-- Complete Nested Frameset Exam Example -->
<html>
<head><title>Nested Frameset Demo</title></head>
<frameset rows="20%, 80%">
<frame src="banner.html" name="topFrame" noresize scrolling="no">
<frameset cols="25%, *">
<frame src="menu.html" name="leftFrame">
<frame src="welcome.html" name="mainFrame">
</frameset>
<noframes><body>Your browser does not support frames.</body></noframes>
</frameset>
</html>

#### 12.2 Inline Frames (<iframe>) & Limitations of Classic Framesets

Inline Frame (<iframe> — Supported in HTML5!): Embeds an external webpage, Google
Map, or YouTube video directly inside a regular <body> without splitting the entire browser
- **window:** 
- **Syntax:** <iframe src="page.html" width="500" height="300" title="Embedded Page">
</iframe>
Why <frameset> Was Deprecated in HTML5:
Breaks browser bookmarking (URL bar never updates when inner panes navigate).
Confuses the browser Back button, printing, screen readers, and search engine indexing
(SEO).
Poor usability on small smartphone screens.
Feature Classic <frameset> / <frame> Inline Frame (<iframe>)
Placement in Document Replaces <body> completely Placed freely anywhere inside <body>
Window Layout Splits entire viewport into fixed panes Acts like a floating embedded rectangle
HTML5 Support Status Deprecated / Removed in HTML5 Fully Supported (used for maps, videos)
Fundamentals of Web Technologies • UNIT–2: Basics of HTML


### 13. Quick Exam-Revision Cheat Sheet (Unit–2 Basics of HTML)

Syllabus
Topic
Must-Memorize Syntax / Fact High-Yield Exam Tip
Dev. Steps &
Hosting
- **7 Steps:** Analyze → Plan → Design →
Content → Code → Test → Deploy
Homepage file must be named
index.html; DNS maps Domain → IP.
Static vs.
Dynamic
Static = Fixed HTML (No DB) | Dynamic =
Server Script + Live DB
- **Give examples:** Resume site (Static) vs.
Amazon / Portal (Dynamic).
Structure &
Tags
<html> → <head>(<title>) +
<body>(<p>, <h1>)
Distinguish Paired tags (<p>...</p>) vs.
Empty tags (<br>, <hr>, <img>).
Lists <ol type="A" start="3"> | <ul
type="square"> | <dl>/<dt>/<dd>
Always nest inner lists strictly inside an outer
<li> tag.
Creating
Links
<a href="..." target="_blank">;
Bookmarks use #id
- **Know all 4 targets:** _self, _blank,
- **_parent, _top + mailto:** .
Text &
Colors
Physical (<b>, <i>) vs. Logical
(<strong>, <em>); Hex #RRGGBB
Remember #FFFFFF = White, #000000 =
Black, <body bgcolor text>.
Images &
Mapping
<img src alt usemap="#m"> +
<map name="m"> + <area>
- **Coordinates:** rect(x1,y1,x2,y2),
circle(cx,cy,r), poly(x1,y1,...).
Frames <frameset rows cols> + <frame
src name> (NO <body>!)
Compare deprecated <frameset> against
modern supported <iframe>.
Fundamentals of Web Technologies • UNIT–2: Basics of HTML

---

#### 💻 Written Code Example & Layout: Comprehensive HTML Forms with Built-in Validation

<!-- Comprehensive HTML Forms with Built-in Validation -->
```html
<form action="/submit-registration" method="POST">
    <fieldset>
        <legend>Student Registration Form</legend>

        <label for="fullName">Full Name:</label>
        <input type="text" id="fullName" name="fullName" required placeholder="Enter student name"><br><br>

        <label for="email">Student Email:</label>
        <input type="email" id="email" name="email" required><br><br>

        <label for="dept">Department:</label>
        <select id="dept" name="dept">
            <option value="cse">Computer Science</option>
            <option value="ece">Electronics & Communication</option>
            <option value="ee">Electrical Engineering</option>
        </select><br><br>

        <label>Degree Level:</label>
        <input type="radio" id="ug" name="degree" value="ug" checked><label for="ug">B.Tech (UG)</label>
        <input type="radio" id="pg" name="degree" value="pg"><label for="pg">M.Tech (PG)</label><br><br>

        <input type="checkbox" id="terms" name="terms" required>
        <label for="terms">I agree to academic integrity rules</label><br><br>

        <button type="submit">Register Now</button>
        <button type="reset">Clear Form</button>
    </fieldset>
</form>
```

**Visual Rendered Behavior:**
<div class='pdf-callout' style='background: #f0fdf4; border-left-color: #16a34a;'>🌐 <strong>Browser Output:</strong> Renders an accessible form with text input, email validation, dropdown menu, radio button group, agreement checkbox, and submit buttons.</div>

> 📌 **IMPORTANT NOTES & EXAM HIGHLIGHTS:**
> 
- **Always associate <label for='id'> with matching input id for accessibility.**
- **GET exposes inputs in URL; POST encapsulates inputs securely in request payload.**

> ⚠️ **MISTAKES TO AVOID:**
> 
- **Mismatched radio button 'name' attributes (prevents single-choice mutual exclusivity).**
- **Missing required form field validation attributes.**

---

<example level="easy" title="Easy: Classic <frameset> Rules vs. HTML5 <iframe>">
**Question:**
1. Why is the following HTML4 frameset invalid?
```html
<html>
<body>
  <frameset cols="30%, 70%">
    <frame src="menu.html">
    <frame src="home.html">
  </frameset>
</body>
</html>
```
2. Write the modern HTML5 way to embed `map.html` inside a normal page body using `<iframe>`.

**Step-by-Step Solution:**
1. **Frameset Rule Violation:** A `<frameset>` document **replaces `<body>` completely**; placing `<frameset>` inside `<body>` causes browsers to ignore the frameset. Remove `<body>` (only use `<body>` inside `<noframes>`).
2. **HTML5 `<iframe>` Replacement:**
```html
<iframe src="map.html" width="600" height="350" title="Embedded Campus Map"></iframe>
```

<div class="example-answer-box">
🎯 **Verified Result:** Never wrap `<frameset>` inside `<body>`; in HTML5, use `<iframe src="map.html" title="..."></iframe>` directly inside `<body>`.
</div>
</example>

<example level="medium" title="Medium: Building a Nested Frameset with Cross-Frame Link Targeting">
**Question:**
Design an HTML4 frameset layout with:
- A top banner row (`15%` height, `banner.html`, non-resizable, no scrollbars).
- A bottom row (`85%` height) split vertically into a `25%` left sidebar (`menu.html`) and the remaining width (`*`) as the main content area (`welcome.html`, named `contentPane`).
- Also write the exact `<a>` tag inside `menu.html` so clicking "Unit 2" loads `unit2.html` inside `contentPane`.

**Step-by-Step Solution:**
1. **Nested Frameset (`index.html`):**
```html
<!DOCTYPE HTML PUBLIC "-//W3C//DTD HTML 4.01 Frameset//EN">
<html>
<head><title>Course Portal</title></head>
<frameset rows="15%, 85%">
  <frame src="banner.html" name="topFrame" noresize scrolling="no">
  <frameset cols="25%, *">
    <frame src="menu.html" name="leftMenu">
    <frame src="welcome.html" name="contentPane">
  </frameset>
  <noframes><body>Frames not supported.</body></noframes>
</frameset>
</html>
```
2. **Cross-Frame Link inside `menu.html`:**
```html
<a href="unit2.html" target="contentPane">Unit 2</a>
```

<div class="example-answer-box">
🎯 **Verified Result:** Nested `<frameset cols="25%, *">` inside `<frameset rows="15%, 85%">` creates the 3-pane layout, and `target="contentPane"` routes sidebar clicks into the main pane.
</div>
</example>

<example level="hard" title="Hard: Accessible HTML5 Registration Form with Native Validation">
**Question:**
Build an HTML5 student exam registration form (`POST` to `/api/register`) inside a `<fieldset>` that enforces:
1. A required student roll number matching the pattern `24CS` followed by 3 digits (`pattern="24CS\d{3}"`, where `\d{3}` matches any 3 digits `0`–`9`).
2. A required institutional email input (`type="email"`).
3. Mutually exclusive radio buttons for exam mode (`Online` vs. `Offline`).
4. Accessible `<label for="...">` bindings for every control.

**Step-by-Step Solution:**
```html
<form action="/api/register" method="POST">
  <fieldset>
    <legend>Exam Registration</legend>

    <label for="rollNo">Roll Number:</label>
    <input type="text" id="rollNo" name="rollNo" pattern="24CS\d{3}"
           placeholder="24CS101" required><br><br>

    <label for="stuEmail">Email:</label>
    <input type="email" id="stuEmail" name="stuEmail" required><br><br>

    <span>Exam Mode:</span>
    <input type="radio" id="modeOnline" name="examMode" value="online" checked>
    <label for="modeOnline">Online</label>
    <input type="radio" id="modeOffline" name="examMode" value="offline">
    <label for="modeOffline">Offline</label><br><br>

    <button type="submit">Submit Registration</button>
  </fieldset>
</form>
```

<div class="example-answer-box">
🎯 **Verified Result:** Shared `name="examMode"` ensures radio mutual exclusivity, `pattern="24CS\d{3}"` + `required` validates input natively, and `<label for="id">` pairs every control for accessibility.
</div>
</example>

