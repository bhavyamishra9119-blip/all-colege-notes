> 🟢 **EXAM WEIGHTAGE:** 26–30 Marks | Strictly Aligned with Official 2026–27 Curriculum

#### 5.2 The HTML5 `<audio>` Element

- **Purpose:** Embeds sound tracks (music, podcasts, audio lectures) with native play/pause, timeline scrubber, and volume buttons.
- **Standard Audio Formats:**
  - **MP3** (MPEG Audio Layer III, `audio/mpeg`): Universal support across browsers; compact lossy compression.
  - **WAV** (Waveform Audio File Format, `audio/wav`): Uncompressed lossless studio quality; large file sizes.
  - **Ogg Vorbis** (`audio/ogg`): Open-source, patent-free lossy audio format.
- **Key Attributes:** `controls` (shows player UI), `autoplay`, `loop` (replays automatically), `muted`, and `preload` (`none | metadata | auto`).

```html
<audio controls preload="metadata">
  <source src="lecture.mp3" type="audio/mpeg">
  <source src="lecture.ogg" type="audio/ogg">
  Your browser does not support the HTML5 audio element.
</audio>
```

#### 5.3 The HTML5 `<video>` Element

- **Purpose:** Embeds video clips or tutorials with native play/pause, seek bar, volume, and fullscreen controls.
- **Standard Video Formats:**
  - **MP4 / H.264** (`video/mp4`): Most widely supported industry standard across desktop and mobile.
  - **WebM** (`video/webm`): Open-source, royalty-free high-efficiency web video format.
  - **Ogg Theora** (`video/ogg`): Open-source fallback format.
- **Extra Video-Only Attributes:** `width`, `height`, and `poster="thumb.jpg"` (displays a preview thumbnail image before playback starts).
- **Captions & Subtitles (`<track>`):** Attaches **WebVTT** (Web Video Text Tracks, `.vtt`) closed captions or multi-language subtitles directly to the player.
- **Modern Autoplay Policy:** Most modern browsers block `autoplay` with sound unless the `muted` attribute is also present.

```html
<video width="480" height="270" controls poster="preview.jpg">
  <source src="demo.mp4" type="video/mp4">
  <source src="demo.webm" type="video/webm">
  <track src="subtitles_en.vtt" kind="subtitles" srclang="en" label="English">
  Your browser does not support HTML5 video.
</video>
```

```mermaid
flowchart LR
    P["Parse video or audio"] --> S1["Check Source 1: MP4 / MP3"]
    S1 -->|Yes| Play["Decode and Play Media Natively"]
    S1 -->|No| S2["Check Source 2: WebM / Ogg"]
    S2 -->|Yes| Play
    S2 -->|No| FB["Show Fallback Unsupported Text"]

    style P fill:#eff6ff,stroke:#2563eb,color:#1e3a8a
    style S1 fill:#fef3c7,stroke:#d97706,color:#92400e
    style S2 fill:#fef3c7,stroke:#d97706,color:#92400e
    style Play fill:#ecfdf5,stroke:#16a34a,color:#14532d
    style FB fill:#fee2e2,stroke:#dc2626,color:#991b1b
```

> 🖼️ **Figure 4: Multi-Source Media Resolution and Fallback Flowchart in HTML5**

> 📊 **Table 1: Common HTML5 `<audio>` and `<video>` Attributes**

| Attribute | Applies To | Exact Function |
| :--- | :--- | :--- |
| **`controls`** | Audio & Video | Displays native play, pause, timeline, volume & fullscreen controls |
| **`autoplay` / `muted`** | Audio & Video | Starts playback automatically (requires `muted` in modern browsers) |
| **`loop`** | Audio & Video | Automatically restarts media from the beginning when it ends |
| **`preload`** | Audio & Video | Hints buffering strategy: `none`, `metadata`, or `auto` |
| **`poster`** | Video only | URL of thumbnail image shown before video playback starts |

---

### 6. HTML5 Canvas

#### 6.1 Starting From Scratch: What Is HTML5 Canvas?

- **Definition:** The `<canvas>` element creates a blank rectangular pixel-based drawing surface (bitmap) inside a web page on which shapes, paths, images, animations, and charts are painted dynamically using JavaScript.
- **Default Size:** If `width` and `height` attributes are omitted, a canvas defaults to $300\text{ px} \times 150\text{ px}$ (`px` = pixels) with no visible border.
- **Coordinate System (Critical Exam Concept!):**
  - The origin `(0, 0)` sits at the **TOP-LEFT corner** of the canvas.
  - `+X` increases moving **RIGHT**; `+Y` increases moving **DOWNWARD** (opposite of standard math graphs).

#### 6.2 The 4-Step Canvas Drawing Workflow

1. **Step 1 — Declare Container:** Add `<canvas id="myCanvas" width="400" height="200"></canvas>` in the HTML document.
2. **Step 2 — Grab 2D Rendering Context:** Call `const ctx = canvas.getContext("2d");` — this object holds all drawing tools (brushes, colors, shapes).
3. **Step 3 — Configure Paint Styles:** Set `ctx.fillStyle` (fill color/gradient), `ctx.strokeStyle` (outline color), and `ctx.lineWidth`.
4. **Step 4 — Invoke Drawing Commands:** Draw rectangles, lines, circular arcs, or text labels onto the pixel grid.

```html
<canvas id="board" width="300" height="150" style="border:1px solid #333;"></canvas>
```
```javascript
// JavaScript 2D Drawing Example:
const c = document.getElementById("board");
const ctx = c.getContext("2d");
ctx.fillStyle = "#0369a1";
ctx.fillRect(20, 20, 100, 60);             // Filled rectangle
ctx.beginPath();
ctx.arc(200, 75, 40, 0, 2 * Math.PI);      // Full circle (0 to 2Ï€ radians, where Ï€ â‰ˆ 3.14159)
ctx.stroke();                              // Draw circle outline
```

```mermaid
flowchart LR
    C1["1. Create canvas id=c"] --> C2["2. Get ctx = c.getContext 2d"]
    C2 --> C3["3. Set fillStyle / strokeStyle"]
    C3 --> C4["4. Draw Rects, Arcs, Paths, Text"]

    Grid["Origin (0,0) Top-Left: +X Right, +Y Down"] --> Cmds["fillRect(), arc(), moveTo() -> lineTo() -> stroke()"]

    style C1 fill:#eff6ff,stroke:#2563eb,color:#1e3a8a
    style C2 fill:#dbeafe,stroke:#2563eb,color:#1e3a8a
    style C3 fill:#fef3c7,stroke:#d97706,color:#92400e
    style C4 fill:#ecfdf5,stroke:#16a34a,color:#14532d
    style Grid fill:#faf5ff,stroke:#9333ea,color:#581c87
    style Cmds fill:#f8fafc,stroke:#9333ea,color:#0f172a
```

> 🖼️ **Figure 5: HTML5 Canvas Top-Left Coordinate Grid and 4-Step Drawing Pipeline**

#### 6.3 Essential Canvas 2D Context Methods Reference

> 📊 **Table 2: Core Canvas 2D Context Methods & Properties**

| Category | 2D Context Method / Property | What It Draws / Does |
| :--- | :--- | :--- |
| **Rectangles** | `fillRect(x, y, w, h)`, `strokeRect(x, y, w, h)`, `clearRect(x, y, w, h)` | Draws solid filled rectangle; draws outlined rectangle; erases rectangular area to transparent (top-left `x, y`; width `w`; height `h`) |
| **Paths & Lines** | `beginPath()`, `moveTo(x,y)`, `lineTo(x,y)`, `stroke()`, `fill()` | Starts a fresh path, lifts pen to start point, connects line segments, then paints outline or interior |
| **Circles & Arcs** | `arc(cx, cy, r, start, end)` | Draws circular arc centered at `(cx, cy)` with radius `r` from `start` to `end` angle in radians; full circle = `0` to `2 * Math.PI` |
| **Text & Styles** | `fillStyle`, `strokeStyle`, `font`, `fillText(txt, x, y)` | Sets fill/stroke color or gradient, sets font size/family, and renders crisp text labels |

---

#### 💻 Written Code Example & Layout: HTML5 2D Canvas Graphics API Drawing

<!-- HTML5 2D Canvas Graphics API Drawing -->
```html
<canvas id="myCanvas" width="300" height="120" style="border: 1px solid #cbd5e1;"></canvas>
```
```javascript
const canvas = document.getElementById('myCanvas');
const ctx = canvas.getContext('2d');

// Draw blue rectangle
ctx.fillStyle = '#3b82f6';
ctx.fillRect(20, 20, 100, 70);

// Draw red circular arc
ctx.beginPath();
ctx.arc(190, 55, 35, 0, 2 * Math.PI);
ctx.fillStyle = '#ef4444';
ctx.fill();

// Draw text
ctx.fillStyle = '#0f172a';
ctx.font = '12px sans-serif';
ctx.fillText('Canvas 2D API', 150, 105);
```

**Visual Rendered Behavior:**
<div class='pdf-callout' style='background: #f0fdf4; border-left-color: #16a34a;'>🌐 <strong>Browser Output:</strong> Draws procedural raster graphics, shapes, gradients, and text directly onto the pixel canvas buffer using JavaScript.</div>

> 📌 **IMPORTANT NOTES & EXAM HIGHLIGHTS:**
>
> - **Canvas is raster-based (pixel manipulation); SVG (Scalable Vector Graphics) is vector-based (XML elements).**
> - **Canvas graphics do not exist as DOM elements and cannot be styled with CSS.**

> âš ï¸ **MISTAKES TO AVOID:**
>
> - **Setting canvas `width`/`height` via CSS instead of HTML attributes (causes distortion).**
> - **Forgetting `ctx.beginPath()` before drawing new paths causing bleed.**

---

<example level="easy" title="Easy: HTML5 Canvas Coordinate System & Default Dimensions">
**Question:**
1. If you write `<canvas id="c"></canvas>` without `width` or `height` attributes, what are its default pixel dimensions?
2. Where is the origin `(0, 0)` located, and in which direction do $+X$ and $+Y$ increase?
3. Why should you set `width="400" height="200"` as HTML attributes instead of CSS `style="width:400px; height:200px;"`?

**Step-by-Step Solution:**
1. **Default Size:** $300\text{ px} \times 150\text{ px}$.
2. **Coordinate System:** `(0, 0)` is at the **top-left corner**; $+X$ increases **rightward** and $+Y$ increases **downward**.
3. **HTML Attributes vs. CSS:** CSS scales the $300 \times 150$ bitmap like a stretched image (causing blurriness/distortion), whereas HTML `width`/`height` attributes set the actual internal pixel buffer resolution.

<div class="example-answer-box">
🎯 **Verified Result:** Default = `300 × 150` px; origin `(0, 0)` = top-left ($+X$ right, $+Y$ down); always set canvas size via HTML `width`/`height` attributes to prevent bitmap stretching.
</div>
</example>

<example level="medium" title="Medium: Adding WebVTT Subtitles to HTML5 <video> & Drawing Canvas Paths">
**Question:**
1. Add English WebVTT subtitles (`captions_en.vtt`) to an HTML5 `<video>` player.
2. Draw a **green triangle** on a $300 \times 200$ `<canvas>` with vertices $(50, 150)$, $(150, 40)$, and $(250, 150)$, without bleeding into any previous path.

**Step-by-Step Solution:**
1. **Video with `<track>` Subtitles:**
```html
<video width="480" height="270" controls>
  <source src="lecture.mp4" type="video/mp4">
  <track src="captions_en.vtt" kind="subtitles" srclang="en" label="English" default>
</video>
```
2. **Canvas Triangle:**
```javascript
const ctx = document.getElementById('triCanvas').getContext('2d');
ctx.beginPath();          // Prevents path bleed
ctx.moveTo(50, 150);
ctx.lineTo(150, 40);
ctx.lineTo(250, 150);
ctx.closePath();
ctx.fillStyle = '#16a34a';
ctx.fill();
```

<div class="example-answer-box">
🎯 **Verified Result:** `<track kind="subtitles" srclang="en">` attaches WebVTT captions, and `beginPath() → moveTo() → lineTo() → closePath() → fill()` draws an isolated green triangle.
</div>
</example>

<example level="hard" title="Hard: Drawing a Composite Traffic Light on HTML5 Canvas">
**Question:**
Using a $120 \times 280$ `<canvas id="signal">`, write JavaScript using the 2D Context API to draw:
- A dark gray housing rectangle at $(20, 20)$ of width $80$ and height $240$.
- Three vertically stacked circles of radius $28$ centered at $x = 60$ and $y \in \{70, 140, 210\}$ (where $\in$ means "belongs to the set") colored Red (`#ef4444`), Amber (`#f59e0b`), and Green (`#22c55e`).
Explain why `ctx.beginPath()` must be called before **each** circle.

**Step-by-Step Solution:**
- Calling `ctx.beginPath()` before each `ctx.arc(...)` clears the previous subpath. Without it, `ctx.fill()` would re-fill earlier circles with the newest `fillStyle` (turning all three lights green!).
```html
<canvas id="signal" width="120" height="280"></canvas>
<script>
  const ctx = document.getElementById('signal').getContext('2d');

  // Housing rectangle
  ctx.fillStyle = '#1e293b';
  ctx.fillRect(20, 20, 80, 240);

  const lights = [
    { y: 70,  color: '#ef4444' },
    { y: 140, color: '#f59e0b' },
    { y: 210, color: '#22c55e' }
  ];

  lights.forEach(({ y, color }) => {
    ctx.beginPath();
    ctx.arc(60, y, 28, 0, 2 * Math.PI);
    ctx.fillStyle = color;
    ctx.fill();
  });
</script>
```

<div class="example-answer-box">
🎯 **Verified Result:** Calling `ctx.beginPath()` inside the loop isolates each `arc(60, y, 28, 0, 2*Math.PI)` so Red, Amber, and Green circles do not overwrite each other.
</div>
</example>
