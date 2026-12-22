> 🟢 **EXAM WEIGHTAGE:** 26 - 30 Marks | Strictly Aligned with Official 2026–27 Curriculum

<div class="visual-enrichment-card">
  <div class="visual-card-header">🗺️ HTML5 SEMANTIC PAGE LAYOUT FLOWCHART</div>
  <div class="visual-diagram-container">
    <svg width="100%" viewBox="0 0 760 365" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <marker id="flow-arrow-web-u3-s2" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="#475569"/>
        </marker>
      </defs>
      <rect x="0" y="0" width="760" height="365" rx="10" fill="#f8fafc"/>

      <!-- Document Root -->
      <rect x="230" y="14" width="300" height="38" rx="8" fill="#eff6ff" stroke="#2563eb" stroke-width="2"/>
      <text x="380" y="38" font-family="Inter, sans-serif" font-size="11.5" font-weight="700" fill="#1e3a8a" text-anchor="middle">&lt;body&gt; — Semantic Document Root</text>

      <!-- Arrow: body -> header -->
      <line x1="380" y1="52" x2="380" y2="69" stroke="#475569" stroke-width="1.8" marker-end="url(#flow-arrow-web-u3-s2)"/>

      <!-- Header -->
      <rect x="120" y="72" width="520" height="42" rx="7" fill="#eff6ff" stroke="#2563eb" stroke-width="2"/>
      <text x="380" y="90" font-family="Inter, sans-serif" font-size="11.5" font-weight="700" fill="#1e3a8a" text-anchor="middle">&lt;header&gt; — Introductory Banner Container</text>
      <text x="380" y="106" font-family="Inter, sans-serif" font-size="9.5" fill="#0f172a" text-anchor="middle">Site Identity, Branding Logo, Main Title (&lt;h1&gt;) &amp; Tagline</text>

      <!-- Arrow: header -> nav -->
      <line x1="380" y1="114" x2="380" y2="131" stroke="#475569" stroke-width="1.8" marker-end="url(#flow-arrow-web-u3-s2)"/>

      <!-- Nav -->
      <rect x="120" y="134" width="520" height="40" rx="7" fill="#faf5ff" stroke="#9333ea" stroke-width="2"/>
      <text x="380" y="151" font-family="Inter, sans-serif" font-size="11.5" font-weight="700" fill="#581c87" text-anchor="middle">&lt;nav&gt; — Global Primary Navigation Block</text>
      <text x="380" y="166" font-family="Inter, sans-serif" font-size="9.5" fill="#0f172a" text-anchor="middle">Primary Menu Links (Home | Courses | Notes | Contact)</text>

      <!-- Branching Arrows: nav -> main & aside -->
      <path d="M 380 174 L 380 185 L 265 185 L 265 197" fill="none" stroke="#475569" stroke-width="1.8" marker-end="url(#flow-arrow-web-u3-s2)"/>
      <path d="M 380 174 L 380 185 L 620 185 L 620 197" fill="none" stroke="#475569" stroke-width="1.8" marker-end="url(#flow-arrow-web-u3-s2)"/>

      <!-- Main Container -->
      <rect x="35" y="200" width="460" height="94" rx="8" fill="#ecfdf5" stroke="#16a34a" stroke-width="2"/>
      <text x="265" y="218" font-family="Inter, sans-serif" font-size="11.5" font-weight="700" fill="#14532d" text-anchor="middle">&lt;main&gt; — Unique Core Page Content (Once Per Page)</text>

      <!-- Section inside Main -->
      <rect x="52" y="226" width="426" height="58" rx="6" fill="#ffffff" stroke="#16a34a" stroke-width="1.5"/>
      <text x="265" y="241" font-family="Inter, sans-serif" font-size="10" font-weight="700" fill="#14532d" text-anchor="middle">&lt;section&gt; — Thematic Content Group</text>

      <!-- Article 1 & Article 2 inside Section -->
      <rect x="66" y="248" width="178" height="28" rx="5" fill="#ecfdf5" stroke="#16a34a" stroke-width="1.5"/>
      <text x="155" y="266" font-family="Inter, sans-serif" font-size="9.5" font-weight="700" fill="#14532d" text-anchor="middle">&lt;article&gt; #1 (Independent)</text>

      <line x1="244" y1="262" x2="281" y2="262" stroke="#475569" stroke-width="1.6" marker-end="url(#flow-arrow-web-u3-s2)"/>

      <rect x="284" y="248" width="178" height="28" rx="5" fill="#ecfdf5" stroke="#16a34a" stroke-width="1.5"/>
      <text x="373" y="266" font-family="Inter, sans-serif" font-size="9.5" font-weight="700" fill="#14532d" text-anchor="middle">&lt;article&gt; #2 (Self-Contained)</text>

      <!-- Aside Container -->
      <rect x="515" y="200" width="210" height="94" rx="8" fill="#fff7ed" stroke="#ea580c" stroke-width="2"/>
      <text x="620" y="224" font-family="Inter, sans-serif" font-size="11.5" font-weight="700" fill="#7c2d12" text-anchor="middle">&lt;aside&gt;</text>
      <text x="620" y="244" font-family="Inter, sans-serif" font-size="10" font-weight="600" fill="#0f172a" text-anchor="middle">Related Sidebar Content</text>
      <text x="620" y="261" font-family="Inter, sans-serif" font-size="9.5" fill="#0f172a" text-anchor="middle">Ads, Author Bio &amp;</text>
      <text x="620" y="276" font-family="Inter, sans-serif" font-size="9.5" fill="#0f172a" text-anchor="middle">Supplementary Links</text>

      <!-- Converging Arrows: main & aside -> footer -->
      <path d="M 265 294 L 265 304 L 380 304 L 380 311" fill="none" stroke="#475569" stroke-width="1.8" marker-end="url(#flow-arrow-web-u3-s2)"/>
      <path d="M 620 294 L 620 304 L 380 304 L 380 311" fill="none" stroke="#475569" stroke-width="1.8" marker-end="url(#flow-arrow-web-u3-s2)"/>

      <!-- Footer -->
      <rect x="120" y="314" width="520" height="40" rx="7" fill="#eff6ff" stroke="#2563eb" stroke-width="2"/>
      <text x="380" y="331" font-family="Inter, sans-serif" font-size="11.5" font-weight="700" fill="#1e3a8a" text-anchor="middle">&lt;footer&gt; — Closing Metadata Container</text>
      <text x="380" y="346" font-family="Inter, sans-serif" font-size="9.5" fill="#0f172a" text-anchor="middle">Copyright Notice, Author Bio, Legal &amp; Sitemap Links</text>
    </svg>
  </div>
</div>

4. <article> (Self-Contained Independent Content)
Represents a complete, independent, self-contained composition that still makes full sense if
syndicated or shared elsewhere on its own (e.g., a news story, blog post, forum comment, or e-
commerce product card).
Nesting Relationship (<section> vs. <article>): Both directions are valid! A news
<section> ("Sports") can hold multiple <article> stories, AND a long <article> can be
split internally into thematic <section> chapters.
5. <footer> (Closing Metadata Container)
Defines the closing region of a page or an individual <section>/<article> — typically holding
copyright notices, author bio, contact links, privacy policy, and sitemap links.
<header> — Website Logo, Main Title & Tagline
<nav> — Home | Courses | Notes | Contact
<section> — Thematic Topic Group
<article> #1
(Independent Post)
<article> #2
(Independent Post)
<aside>
Sidebar / Ads /
Related Links
<footer> — Copyright, Author Info & Legal Links

> 🖼️ **Figure 3: Standard HTML5 Semantic Layout Wireframe**



#### 3.3 Clean HTML5 Semantic Page Skeleton (Exam Code Template)

<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<title>HTML5 Semantic Page</title>
</head>
<body>
<header><h1>Tech Portal</h1></header>
<nav><a href="#home">Home</a> | <a href="#blog">Blog</a></nav>
<main>
<section>
<h2>Latest News</h2>
<article>
<h3>HTML5 Overview</h3>
<p>Self-contained article content goes here.</p>
</article>
</section>
</main>
<footer><p>&copy; 2026 Tech Portal</p></footer>
</body>
</html>

### 4. HTML5 Elements (New Additions & Deprecated Tags)


#### 4.1 Categorized Guide to New HTML5 Elements


##### 1. Structural & Figure Elements

<main>: Wraps the unique dominant content of the document (use only once per page).
<aside>: Holds tangentially related side content (sidebars, pull quotes, related links).
<figure> & <figcaption>: Groups self-contained diagrams, photos, or code blocks together
with an official caption.

##### 2. Text-Level Semantic & Measurement Elements

<mark>: Highlights relevant text (similar to a yellow highlighter marker for search terms).
<time datetime="...">: Encodes human-readable dates/times with a machine-readable ISO (International Organization for Standardization)
timestamp.
<progress value="70" max="100">: Displays real-time completion progress of an active task
(e.g., file upload).
<meter value="0.8" min="0" max="1">: Displays a static scalar measurement within a known
range (e.g., disk quota or battery level).


##### 3. Interactive, Media, Graphics & Form Elements

<details> & <summary>: Native clickable accordion that expands/collapses hidden notes with
zero JavaScript.
<dialog>: Built-in modal popup dialog container.
- **Media, Graphics & Forms:** <audio>, <video>, <source>, <track>; <canvas> & <svg>;
<datalist> & <output>.

#### 4.2 Summary of New HTML5 Elements & Deprecated HTML4 Tags

HTML5 Element Category Purpose / Exam Example
<main> / <aside> Layout Primary page body vs. secondary sidebar content
<figure> + <figcaption> Media Grouping Pairs an image or diagram with a semantic caption
<progress> vs. <meter> Indicators Task completion bar (upload) vs. static gauge (disk %)
<details> + <summary> Interactive Native collapsible FAQ (Frequently Asked Questions) / disclosure widget
<mark> / <time> Inline Semantics Highlighted keyword / machine-readable timestamp
Removed / Deprecated HTML4
Tag
Reason Removed Modern HTML5 / CSS Replacement
<font>, <center>,
<big>, <strike>
Purely presentational (mixed
style into markup)
CSS (font-family, text-align,
text-decoration)
<frameset>, <frame>,
<noframes>
Broke Back button, URLs &
accessibility
CSS Flexbox / Grid layouts or
<iframe>
<applet>, <acronym> Obsolete Java plugins;
redundant tag
<object> / <canvas> and
<abbr>

## PART II: HTML5 MULTIMEDIA (AUDIO & VIDEO) AND HTML5 CANVAS


- **5. HTML5 Multimedia:** Audio and Video


#### 5.1 Native Browser Multimedia Concept

- **Core Breakthrough:** HTML5 embeds sound and video directly inside standard web pages using
<audio> and <video> tags — decoded natively by the browser with zero third-party plugins.
Multi-Format Fallback Strategy (<source>): Developers list multiple <source> tags inside
<audio> or <video>. The browser scans top-to-bottom and plays the first codec/format it
supports; fallback text displays only on ancient unsupported browsers.

---

#### 💻 Written Code Example & Layout: HTML5 Audio & Video Players with Fallback Sources

<!-- HTML5 Audio & Video Players with Fallback Sources -->
```html
<!-- HTML5 Video with Multi-Format Source Resolution -->
<video width="320" height="180" controls poster="thumb.jpg">
    <source src="lecture1.mp4" type="video/mp4">
    <source src="lecture1.webm" type="video/webm">
    <p>Your browser does not support HTML5 video. <a href="lecture1.mp4">Download video</a>.</p>
</video>

<!-- HTML5 Audio Player -->
<audio controls preload="metadata">
    <source src="podcast.mp3" type="audio/mpeg">
    <source src="podcast.ogg" type="audio/ogg">
    Your browser does not support the audio element.
</audio>
```

**Visual Rendered Behavior:**
<div class='pdf-callout' style='background: #f0fdf4; border-left-color: #16a34a;'>🌐 <strong>Browser Output:</strong> Renders native browser media players with play/pause controls, volume sliders, timeline scrubbers, and fallback links for legacy clients.</div>

> 📌 **IMPORTANT NOTES & EXAM HIGHLIGHTS:**
> 
- **Always provide MP4 (MPEG-4 Part 14) (H.264 — Advanced Video Coding) and WebM (open web video format) formats for cross-browser video compatibility.**
- **The controls attribute is required to display native play/pause buttons.**

> ⚠️ **MISTAKES TO AVOID:**
> 
- **Autoplaying audio with sound on page load (blocked by modern browser policies).**
- **Missing MIME (Multipurpose Internet Mail Extensions) type attributes on <source> tags.**

---

<example level="easy" title="Easy: Distinguishing <progress> vs. <meter> and <section> vs. <article>">
**Question:**
1. Which HTML5 element should be used for:
   - (a) A file upload at $65\%$ completion
   - (b) A disk quota usage gauge at $8\text{ GB}$ (Gigabytes) out of $10\text{ GB}$
2. When should you use `<article>` instead of `<section>`?

**Step-by-Step Solution:**
1. **Indicators:**
   - **(a) File upload:** `<progress value="65" max="100">65%</progress>` — represents an active, changing task completion.
   - **(b) Disk quota:** `<meter value="8" min="0" max="10">80%</meter>` — represents a static scalar measurement within a known range.
2. **`<article>` vs. `<section>`:** Use `<article>` for **self-contained, independent** content that makes sense if syndicated on its own (e.g., a blog post or news story). Use `<section>` for a **thematic grouping** of related content within a document.

<div class="example-answer-box">
🎯 **Verified Result:** Active upload = `<progress>`; static disk gauge = `<meter>`; independent syndicatable post = `<article>`, thematic group = `<section>`.
</div>
</example>

<example level="medium" title="Medium: Embedding Multi-Format HTML5 Video with Autoplay Rules">
**Question:**
A product landing page needs a background hero video (`hero.mp4` and `hero.webm`) that:
1. Autoplays and loops automatically without being blocked by Chrome/Safari autoplay policies.
2. Shows `hero-poster.jpg` before playback and includes a fallback download link.

Write the exact HTML5 `<video>` markup with proper MIME types.

**Step-by-Step Solution:**
- Modern browsers block `autoplay` unless `muted` is also present.
- Include `playsinline` (best practice for mobile) and explicit `type` attributes on `<source>`.
```html
<video width="640" height="360" autoplay muted loop playsinline poster="hero-poster.jpg">
  <source src="hero.mp4" type="video/mp4">
  <source src="hero.webm" type="video/webm">
  <p>Your browser does not support HTML5 video.
     <a href="hero.mp4">Download MP4</a>.</p>
</video>
```

<div class="example-answer-box">
🎯 **Verified Result:** Adding `muted` alongside `autoplay loop` satisfies browser autoplay policies, while `<source type="video/mp4">` and `video/webm` provide cross-browser fallback.
</div>
</example>

<example level="hard" title="Hard: Building a Zero-JS Semantic FAQ Accordion with <figure> & <time>">
**Question:**
Create a self-contained HTML5 `<article>` for a lab manual announcement that uses:
1. `<time datetime="...">` for the machine-readable publication date `2026-11-20`.
2. `<figure>` and `<figcaption>` wrapping a diagram `arch.png`.
3. `<details>` and `<summary>` to create a collapsible "Grading Policy" FAQ with **zero JavaScript**.
4. `<mark>` to highlight `"100% attendance"` inside the policy.

**Step-by-Step Solution:**
```html
<article>
  <header>
    <h2>Web Tech Lab Manual</h2>
    <p>Published on <time datetime="2026-11-20">November 20, 2026</time></p>
  </header>

  <figure>
    <img src="arch.png" alt="HTML5 Semantic Architecture" width="480" height="240">
    <figcaption>Figure 1: Semantic HTML5 Page Wireframe</figcaption>
  </figure>

  <details>
    <summary>View Lab Grading Policy</summary>
    <p>Students must maintain <mark>100% attendance</mark> in weekly lab evaluations.</p>
  </details>
</article>
```

<div class="example-answer-box">
🎯 **Verified Result:** `<details>`/`<summary>` provides a native zero-JS accordion, `<time datetime="2026-11-20">` encodes ISO dates, and `<figure>`/`<figcaption>` binds the diagram to its caption.
</div>
</example>

