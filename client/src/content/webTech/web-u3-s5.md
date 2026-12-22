> 🟢 **EXAM WEIGHTAGE:** 26 - 30 Marks | Strictly Aligned with Official 2026–27 Curriculum

Attribute What It Enforces / Does Usage Example
autocomplete Enables or disables browser autofill
(on/off)
autocomplete="on"
multiple /
novalidate
Allows multi-file selection; bypasses form
check
<input type="file"
multiple>

### 1. User Fills

HTML5 Form

### 2. Clicks Submit

(Check novalidate)

### 3. Native Validation

required / type / pattern
Valid 4. Send Data
GET / POST Server
Invalid → Block Submit & Show Browser Tooltip Warning

> 🖼️ **Figure 7: HTML5 Native Form Validation & Submission Flowchart**


### 8.4 Complete HTML5 Form Example

<form action="/register" method="post">
<label>Email:</label>
<input type="email" name="mail" placeholder="name@college.edu" required
autofocus>
<label>Birth Date:</label>
<input type="date" name="dob" required>
<label>Rating (1–10):</label>
<input type="range" name="rate" min="1" max="10" value="8">
<label>Branch:</label>
<input list="branches" name="branch" placeholder="Select branch">
<datalist id="branches">
<option value="CSE"><option value="AIML"><option value="ECE">
</datalist>
<button type="submit">Register</button>
</form>

### 9. Creating Graphs & Charts in HTML5


### 9.1 Three Ways to Build Graphs & Charts in HTML5


### 1. Native HTML5 Canvas Charts (Custom Pixel Drawing): Uses <canvas> and the 2D API

(fillRect, lineTo, arc, fillText) to compute pixel coordinates mathematically and draw
Bar, Line, or Pie charts from scratch — ideal for exams and live sensor plots.

### 2. Native HTML5 SVG Charts (Scalable Vector Drawing): Uses declarative XML tags (<rect>

for bars, <polyline> for trend lines, <path> for pie wedges); stays razor-sharp at any zoom
level and supports mouse hover events on individual bars.


### 3. HTML5 Charting Libraries (Production Apps): Popular libraries layered over Canvas (e.g.,

Chart.js) or SVG (e.g., D3.js, Google Charts) automate axis scaling, legends, tooltips, and
smooth animations.

### 9.2 Step-by-Step Mathematical Blueprint for Bar, Line & Pie Charts

A. Creating a Bar Chart (Comparing Discrete Categories)

### 1. Store labels and numeric values in arrays (e.g., values = [60, 120, 90, 140]).


### 2. Draw vertical Y-axis and horizontal X-axis baseline using moveTo() and lineTo().


### 3. Because Canvas Y grows downward, compute each bar’s top-left Y-coordinate by subtracting

- **height from the baseline:** ytop = baselineY − scaledHeight (where ytop is the bar's top-left vertical pixel coordinate, baselineY is the chart baseline's vertical coordinate, and scaledHeight is the bar height in pixels).

### 4. Loop through the data array calling ctx.fillRect(x, yTop, barWidth, scaledHeight) and

render labels with ctx.fillText().
B. Creating a Line Chart (Showing Trends Over Time)

### 1. Draw axes and grid lines; convert each data point (xi, yi) (the i-th point's horizontal and vertical coordinates) to Canvas pixel coordinates.


### 2. Call ctx.beginPath() and ctx.moveTo(x0, y0) at the first data point (x0, y0).


### 3. Loop through remaining points calling ctx.lineTo(xi, yi), then call ctx.stroke() to

connect the trend line.

### 4. Mark each vertex with small circular dots using ctx.arc(xi, yi, 4, 0, 2 * Math.PI).

C. Creating a Pie Chart (Showing Parts-of-a-Whole Proportions)

- **1. Sum all values:** Total = ∑ vi (where ∑ denotes summation and vi is the i-th slice value); initialize startAngle = 0.


### 2. For each slice value vi, calculate its wedge angle in radians: sliceAngle = (vi / Total) × 2π.


- **3. Draw the filled wedge:** beginPath() → moveTo(cx, cy) → arc(cx, cy, r, startAngle,

startAngle + sliceAngle) → closePath() → fill().

### 4. Advance startAngle += sliceAngle and repeat for every slice with a distinct fillStyle

color.
(a) Bar Chart (fillRect)
Q1 Q2 Q3 Q4
y = baseY − height
(b) Line Chart (lineTo)
Time / Sequence →
moveTo() → lineTo()
(c) Pie Chart (arc)
50%
30%
20%
θ = (val / total) × 2π (where θ is the central wedge angle in radians)

> 🖼️ **Figure 8: Geometric Construction Blueprints for Bar, Line, and Pie Charts in HTML5 Canvas**



### 9.3 Compact Canvas Bar Chart Logic Example

// Draw a 4-bar chart inside <canvas id="barChart" width="320" height="180">
const ctx = document.getElementById("barChart").getContext("2d");
const values = [60, 120, 90, 140];
const colors = ["#fb923c", "#0369a1", "#0f766e", "#c2410c"];
for (let i = 0; i < values.length; i++) {
ctx.fillStyle = colors[i];
let x = 30 + i * 65;
let y = 160 - values[i];      // Subtract height because Y grows downward
ctx.fillRect(x, y, 40, values[i]);
}

### 1. Raw Data

Arrays / JSON

### 2. Scale Math

Map to Pixels

### 3. Draw Axes

Grid & Ticks

### 4. Plot Shapes

Bars/Lines/Arcs

### 5. Labels

Text & Legend

> 🖼️ **Figure 9: End-to-End HTML5 Data-to-Chart Rendering Pipeline**

Chart Type Best Data Scenario Primary Canvas API Method
Bar / Column
Chart
Comparing quantities across distinct
categories
fillRect(x, y, w, h)
Line Chart Visualizing continuous trends over time moveTo(), lineTo(), stroke()
Pie / Donut Chart Showing parts-of-a-whole percentage share arc(cx, cy, r, start, end),
fill()
Scatter Plot Showing correlation between two numeric
variables
arc(x, y, radius, 0,
2*Math.PI)

### 10. Quick Exam-Revision Cheat Sheet (Unit–3 HTML5 Summary)

Syllabus Topic Key Syntax / Fact to Memorize High-Yield Exam Tip
HTML5 Intro &
HTML4 Limits
<!DOCTYPE html>; <meta
charset="UTF-8">
Highlight zero plugins (no Flash), semantic
tags, 5–10 MB storage & native validation.
Semantic Layout
Tags
<header>, <nav>, <section>,
<article>, <footer>
Always draw the HTML5 page wireframe
and explain <section> vs.
<article>.
HTML5 Elements <figure>, <mark>, <time>,
<progress>, <meter>,
<details>
Know deprecated HTML4 tags (<font>,
<center>, <frameset>,
<applet>).

Syllabus
Topic
Key Syntax / Fact to Memorize High-Yield Exam Tip
Audio &
Video
<audio controls>, <video
poster="...">, <source>,
<track>
- **Remember formats:** MP3/WAV/Ogg (Audio) and
MP4/WebM/Ogg (Video).
HTML5
Canvas
Default 300 × 150; getContext("2d");
origin (0,0) top-left
Know Canvas (pixel/raster, fast games) vs. SVG
(vector, crisp zoom, DOM events).
Web
Storage
localStorage (permanent) vs.
sessionStorage (tab close)
- **Methods:** setItem, getItem,
removeItem, clear; use
JSON.stringify for objects.
HTML5
Forms
- **Types:** email, date, number,
range, color; <datalist>
- **Attributes:** required, placeholder,
pattern, min/max, autofocus.
Graphs &
Charts
- **Bar:** fillRect | Line: lineTo | Pie: θ =
(v/T)×2π + arc
Explain subtracting bar height from baseline Y
because Canvas Y increases downward!

---

#### 💻 Written Code Example & Layout: Interactive SVG Vector Graphics Embedded in HTML5

<!-- Interactive SVG Vector Graphics Embedded in HTML5 -->
```html
<svg width="240" height="100" viewBox="0 0 240 100" xmlns="http://www.w3.org/2000/svg">
    <!-- Star Polygon -->
    <polygon points="50,5 65,38 100,38 72,58 83,92 50,72 17,92 28,58 0,38 35,38" fill="#f59e0b" stroke="#d97706" stroke-width="2"/>
    <!-- Scalable Circle -->
    <circle cx="160" cy="50" r="35" fill="#10b981" stroke="#059669" stroke-width="3"/>
    <text x="160" y="55" text-anchor="middle" fill="#ffffff" font-size="12" font-weight="bold">SVG</text>
</svg>
```

**Visual Rendered Behavior:**
<div class='pdf-callout' style='background: #f0fdf4; border-left-color: #16a34a;'>🌐 <strong>Browser Output:</strong> Renders resolution-independent vector shapes that can scale infinitely without pixelation and support CSS styling and JavaScript event listeners.</div>

> 📌 **IMPORTANT NOTES & EXAM HIGHLIGHTS:**
> 
- **SVG elements exist directly inside the DOM tree and can respond to click events.**
- **SVG retains crystal-clear sharpness on high-DPI (Dots Per Inch) Retina screens at any zoom level.**

> ⚠️ **MISTAKES TO AVOID:**
> 
- **Using SVG for complex photographic scenes (causes massive DOM node bloat; use canvas/images).**
- **Missing viewBox causing scaling cutoff.**

---

<example level="easy" title="Easy: Computing Canvas Bar Chart Y-Coordinates & Pie Wedge Angles">
**Question:**
On a `<canvas>` of height $200\text{ px}$ with baseline at $y_{\text{base}} = 180$ (where $y_{\text{base}}$ is the baseline's vertical pixel coordinate):
1. A bar has height $h = 110\text{ px}$. What is its top-left `y` coordinate for `ctx.fillRect(x, y, width, h)`?
2. In a Pie Chart with data `[50, 30, 20]` (Total = $100$), calculate the exact **radian angle** (`sliceAngle`) of the $30\%$ slice.

**Step-by-Step Solution:**
1. **Bar Chart `y` Coordinate:** Because Canvas $Y$ increases downward from $(0, 0)$, subtract height from the baseline:
   $$y_{\text{top}} = y_{\text{base}} - h = 180 - 110 = 70\text{ px}$$
2. **Pie Wedge Angle:**
   $$\theta = \frac{v_i}{\text{Total}} \times 2\pi = \frac{30}{100} \times 2\pi = 0.6\pi \approx 1.885\text{ radians}$$

<div class="example-answer-box">
🎯 **Verified Result:** Bar `yTop = 70 px` (`180 - 110`); 30% pie slice angle = $0.6\pi \approx 1.885\text{ rad}$ (radians).
</div>
</example>

<example level="medium" title="Medium: Plotting a Multi-Point Line Chart on HTML5 Canvas">
**Question:**
Given 4 data points in Canvas pixel coordinates: `(40, 140)`, `(110, 90)`, `(180, 110)`, `(250, 50)`, write JavaScript on `<canvas id="lineChart" width="300" height="180">` to draw the connected blue trend line (`#2563eb`) and mark each vertex with a circular dot of radius $4$.

**Step-by-Step Solution:**
```html
<canvas id="lineChart" width="300" height="180"></canvas>
<script>
  const ctx = document.getElementById('lineChart').getContext('2d');
  const pts = [[40, 140], [110, 90], [180, 110], [250, 50]];

  // Connect trend line
  ctx.beginPath();
  ctx.moveTo(pts[0][0], pts[0][1]);
  for (let i = 1; i < pts.length; i++) {
    ctx.lineTo(pts[i][0], pts[i][1]);
  }
  ctx.strokeStyle = '#2563eb';
  ctx.lineWidth = 2;
  ctx.stroke();

  // Draw vertex dots
  ctx.fillStyle = '#1e40af';
  pts.forEach(([x, y]) => {
    ctx.beginPath();
    ctx.arc(x, y, 4, 0, 2 * Math.PI);
    ctx.fill();
  });
</script>
```

<div class="example-answer-box">
🎯 **Verified Result:** `moveTo` starts at `(40, 140)`, `lineTo` connects all 4 points, `stroke()` renders the trend line, and `arc(x, y, 4, 0, 2*Math.PI)` marks each vertex.
</div>
</example>

<example level="hard" title="Hard: Building a Complete Canvas Pie Chart & Interactive SVG Bar">
**Question:**
1. Write JavaScript to render a proportional **Pie Chart** on `<canvas id="pie" width="220" height="220">` centered at $(110, 110)$ with radius $80$ for `[50, 30, 20]` using colors `['#3b82f6', '#10b981', '#f59e0b']`.
2. Write an inline `<svg viewBox="0 0 200 120">` containing a `<rect>` bar that changes color on hover or logs `"Clicked Bar 1"` when clicked (demonstrating SVG's DOM advantage over Canvas).

**Step-by-Step Solution:**
1. **Canvas Pie Chart:**
```javascript
const ctx = document.getElementById('pie').getContext('2d');
const data = [50, 30, 20];
const colors = ['#3b82f6', '#10b981', '#f59e0b'];
const total = data.reduce((sum, v) => sum + v, 0);
let startAngle = 0;

data.forEach((val, idx) => {
  const sliceAngle = (val / total) * 2 * Math.PI;
  ctx.beginPath();
  ctx.moveTo(110, 110);
  ctx.arc(110, 110, 80, startAngle, startAngle + sliceAngle);
  ctx.closePath();
  ctx.fillStyle = colors[idx];
  ctx.fill();
  startAngle += sliceAngle;
});
```
2. **Interactive SVG Bar (DOM Node):**
```html
<svg width="200" height="120" viewBox="0 0 200 120" xmlns="http://www.w3.org/2000/svg">
  <rect x="20" y="30" width="40" height="80" fill="#2563eb"
        onclick="console.log('Clicked Bar 1')" style="cursor: pointer;" />
</svg>
```

<div class="example-answer-box">
🎯 **Verified Result:** Pie wedges sum to $2\pi$ via `sliceAngle = (val / total) * 2 * Math.PI` and `moveTo(110, 110)` closes each sector; SVG `<rect>` sits in the DOM and accepts `onclick` directly.
</div>
</example>

