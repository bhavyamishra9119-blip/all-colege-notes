> 🟢 **EXAM WEIGHTAGE:** 26–30 Marks | Strictly Aligned with Official 2026–27 Curriculum

#### 6.4 High-Yield Exam Comparison: HTML5 Canvas vs. SVG

> 📊 **Table 3: HTML5 Canvas (`<canvas>`) vs. SVG (`<svg>`)**

| Feature | HTML5 Canvas (`<canvas>`) | SVG (`<svg>`) |
| :--- | :--- | :--- |
| **Graphic Type** | Raster (pixel-based) — blurs if zoomed far in | Vector (math-based) — stays razor-sharp at any zoom |
| **How It Is Drawn** | Drawn imperatively via JavaScript API | Declared with XML tags (`<rect>`, `<circle>`, `<path>`) |
| **DOM & Events** | Single pixel bitmap (no individual shape events) | Every shape is a **DOM** (Document Object Model) node supporting click/hover events |
| **Performance Sweet Spot** | High-speed 2D games, animations, 10,000+ objects | Logos, icons, maps, responsive UI charts (fewer nodes) |

---

## PART III: WEB STORAGE, HTML5 FORMS & CREATING GRAPHS AND CHARTS

### 7. HTML5 Web Storage

#### 7.1 Starting From Scratch: What Is Web Storage?

- **Definition:** **HTML5 Web Storage** is a built-in browser API that stores structured key–value string pairs locally inside the user's browser.
- **Large Capacity:** Stores **5 MB to 10 MB** per origin (versus only **~4 KB** for HTTP Cookies).
- **Zero Network Overhead:** Data stays strictly on the client device and is **never** sent automatically with every HTTP server request—dramatically boosting speed.
- **Same-Origin Security Isolation:** Pages from `siteA.com` cannot read storage written by `siteB.com` (`Origin = Protocol + Domain + Port`).

#### 7.2 The Two Types of Web Storage

1. **`window.localStorage` (Persistent Storage):**
   - Stores data with **no** expiration date; persists even after closing the tab, closing the browser, or rebooting (cleared only via JavaScript or browser settings).
   - Shared across all tabs and windows of the same website origin (e.g., Dark Mode preference, shopping cart items, offline drafts).
2. **`window.sessionStorage` (Temporary Tab Storage):**
   - Stores data strictly for **one single browser tab session** and is deleted the instant that tab or window closes (survives page reload, not tab close).
   - Isolated per tab—opening the same site in two tabs creates two separate storage buckets (e.g., multi-step checkout wizard).

#### 7.3 Core Web Storage API Methods & JSON Rule

- **Save / Update Value:** `localStorage.setItem("key", "value")`
- **Read Value:** `localStorage.getItem("key")` (returns `null` if missing).
- **Delete Single Key / Wipe All Keys:** `localStorage.removeItem("key")` and `localStorage.clear()`.
- **Key Count / Lookup:** `localStorage.length` and `localStorage.key(index)`.
- **String-Only Rule:** Web Storage stores **strings only**—to save JavaScript objects or arrays, convert with `JSON.stringify(obj)` when saving and restore with `JSON.parse(str)` when reading.
- **Security Rule:** Never store raw passwords or sensitive tokens in Web Storage.

```javascript
// Saving & Reading Plain Text and Objects in localStorage:
localStorage.setItem("theme", "dark");
const mode = localStorage.getItem("theme");     // "dark"
const user = { name: "Riya", sem: 1 };
localStorage.setItem("student", JSON.stringify(user));
const loaded = JSON.parse(localStorage.getItem("student"));
sessionStorage.setItem("step", "2");            // Cleared on tab close
```

```mermaid
flowchart TD
    Q1{"Need Data Sent on Every Server Request?"}
    Q1 -->|Yes| CK["Use HTTP Cookies: <= 4 KB, Auth Tokens"]
    Q1 -->|No| Q2{"Must Data Survive Closing Browser Tab?"}
    Q2 -->|Yes| LS["Use localStorage: 5-10 MB, Permanent"]
    Q2 -->|No| SS["Use sessionStorage: 5 MB, Cleared on Close"]

    style Q1 fill:#eff6ff,stroke:#2563eb,color:#1e3a8a
    style Q2 fill:#eff6ff,stroke:#2563eb,color:#1e3a8a
    style CK fill:#fef3c7,stroke:#d97706,color:#92400e
    style LS fill:#ecfdf5,stroke:#16a34a,color:#14532d
    style SS fill:#faf5ff,stroke:#9333ea,color:#581c87
```

> 🖼️ **Figure 6: Client-Side Storage Decision Flowchart (Cookies vs. `sessionStorage` vs. `localStorage`)**

> 📊 **Table 4: Comparison Matrix — HTTP Cookies vs. `localStorage` vs. `sessionStorage`**

| Feature | HTTP Cookies | `localStorage` | `sessionStorage` |
| :--- | :--- | :--- | :--- |
| **Storage Capacity** | ~4 KB | 5 MB – 10 MB | 5 MB |
| **Expiration / Lifetime** | Manual expiry date | Permanent (until deleted) | Cleared when tab closes |
| **Sent With HTTP Requests?** | Yes (every request) | No (client-side only) | No (client-side only) |
| **Scope Across Tabs** | Shared per domain | Shared across same-origin tabs | Isolated to one tab only |

---

### 8. HTML5 Forms

#### 8.1 Why HTML5 Forms Are a Huge Upgrade

- **Native Client-Side Validation:** Browsers verify required fields, email syntax, URLs, numeric bounds, and regex patterns automatically before submission—eliminating boilerplate JavaScript validation.
- **Native UI Widgets & Smart Mobile Keyboards:** Browsers display native calendar pickers, range sliders, and color palettes automatically, while mobile devices adapt keyboards (`@` for email, numeric dialpad for phone).

#### 8.2 New HTML5 Input Types & Form Elements

> 📊 **Table 5: HTML5 Input Types & Smart Form Elements**

| Input Type / Element | UI Widget / Purpose | Built-In Behavior / Benefit |
| :--- | :--- | :--- |
| **`type="email"` / `url`** | Email address / Web link field | Validates `@` domain syntax or `https://` prefix automatically |
| **`type="number"` / `range`** | Numeric spinner / Visual slider | Restricts numeric input with `min`, `max`, and `step` |
| **`type="date"` / `time` / `month`** | Native calendar / clock picker | Prevents ambiguous date formats (**DD/MM** Day/Month vs. **MM/DD** Month/Day) |
| **`type="color"`** | Interactive **OS** (Operating System) color picker | Returns standard hex color string (e.g., `#c2410c`) |
| **`type="tel"` / `search`** | Phone number / Search box | Opens phone dialpad on mobile; adds quick-clear `"×"` icon |
| **`<datalist>`** | Autocomplete suggestion list | Lets users pick a preset suggestion OR type custom text |
| **`<output>`** | Displays live calculated value | Semantically binds computed results to form controls |

#### 8.3 Essential HTML5 Form Validation Attributes

> 📊 **Table 6: Core HTML5 Form Validation & Input Attributes**

| Attribute | What It Enforces / Does | Usage Example |
| :--- | :--- | :--- |
| **`required`** | Blocks submission if field is left empty | `<input type="text" required>` |
| **`placeholder`** | Displays faint hint text inside empty field | `placeholder="Enter your email"` |
| **`pattern`** | Validates text against a Regular Expression | `pattern="[0-9]{10}"` (10 digits) |
| **`min`, `max`, `step`** | Sets numeric/date bounds & increments | `min="18" max="60" step="1"` |
| **`autofocus`** | Places typing cursor in input on page load | `<input type="search" autofocus>` |
| **`autocomplete`** | Enables or disables browser autofill (`on`/`off`) | `autocomplete="on"` |
| **`multiple` / `novalidate`** | Allows multi-file selection; bypasses form check | `<input type="file" multiple>` |

```mermaid
flowchart LR
    F1["1. User Fills HTML5 Form"] --> F2["2. Clicks Submit: Check novalidate"]
    F2 --> F3{"3. Native Validation: required, type, pattern"}
    F3 -->|Valid| F4["4. Send Data via GET or POST to Server"]
    F3 -->|Invalid| F5["Block Submit and Show Browser Tooltip Warning"]

    style F1 fill:#eff6ff,stroke:#2563eb,color:#1e3a8a
    style F2 fill:#dbeafe,stroke:#2563eb,color:#1e3a8a
    style F3 fill:#fef3c7,stroke:#d97706,color:#92400e
    style F4 fill:#ecfdf5,stroke:#16a34a,color:#14532d
    style F5 fill:#fee2e2,stroke:#dc2626,color:#991b1b
```

> 🖼️ **Figure 7: HTML5 Native Form Validation & Submission Flowchart**

#### 8.4 Complete HTML5 Form Example

```html
<form action="/register" method="post">
  <label>Email:</label>
  <input type="email" name="mail" placeholder="name@college.edu" required autofocus>

  <label>Birth Date:</label>
  <input type="date" name="dob" required>

  <label>Rating (1–10):</label>
  <input type="range" name="rate" min="1" max="10" value="8">

  <label>Branch:</label>
  <input list="branches" name="branch" placeholder="Select branch">
  <datalist id="branches">
    <option value="CSE">
    <option value="AIML">
    <option value="ECE">
  </datalist>

  <button type="submit">Register</button>
</form>
```

---

### 9. Creating Graphs & Charts in HTML5

#### 9.1 Approaches to Building Graphs & Charts in HTML5

1. **Native HTML5 Canvas Charts (Custom Pixel Drawing):** Uses `<canvas>` and the 2D API (`fillRect`, `lineTo`, `arc`, `fillText`) to compute pixel coordinates mathematically and draw Bar, Line, or Pie charts from scratch—ideal for exams and live sensor plots.
2. **Native HTML5 SVG Charts (Scalable Vector Drawing):** Uses declarative **XML** (eXtensible Markup Language) tags (`<rect>` for bars, `<polyline>` for trend lines, `<path>` for pie wedges); stays razor-sharp at any zoom level and supports mouse hover events on individual bars.

---

#### 💻 Written Code Example & Layout: Client-Side Web Storage: `localStorage` vs `sessionStorage`

<!-- Client-Side Web Storage: localStorage vs sessionStorage -->
```html
<button onclick="saveData()">Save Preferences</button>
<button onclick="loadData()">Load Preferences</button>
<div id="storageResult" style="margin-top: 8px;"></div>
```
```javascript
function saveData() {
    // localStorage persists even after browser is closed
    localStorage.setItem('theme', 'dark_mode');
    // sessionStorage is deleted when browser tab is closed
    sessionStorage.setItem('currentStep', 'step_3');
    document.getElementById('storageResult').innerText = 'Data saved to Web Storage!';
}

function loadData() {
    const theme = localStorage.getItem('theme');
    const step = sessionStorage.getItem('currentStep');
    document.getElementById('storageResult').innerText = `Theme: ${theme} | Session: ${step}`;
}
```

**Visual Rendered Behavior:**
<div class='pdf-callout' style='background: #f0fdf4; border-left-color: #16a34a;'>🌐 <strong>Browser Output:</strong> Stores persistent key-value string pairs on the client device without sending cookie headers over the network on each HTTP request.</div>

> 📌 **IMPORTANT NOTES & EXAM HIGHLIGHTS:**
>
> - **`localStorage` capacity is ~5MB per origin and never expires automatically.**
> - **`sessionStorage` is destroyed immediately when the browser tab is closed.**

> âš ï¸ **MISTAKES TO AVOID:**
>
> - **Storing sensitive auth passwords or unencrypted credit card numbers in `localStorage` (vulnerable to XSS).**
> - **Storing objects directly without `JSON.stringify()`.**

---

<example level="easy" title="Easy: Choosing Between Canvas vs. SVG & Cookies vs. Web Storage">
**Question:**
1. Should you use **HTML5 Canvas** or **SVG** for:
   - (a) A company logo that must stay razor-sharp on 4K screens and support hover CSS effects
   - (b) A 2D particle game rendering $10,000$ moving dots at 60 FPS (Frames Per Second)
2. Why does `localStorage.setItem('user', { name: 'Riya' })` fail to store the object's properties?

**Step-by-Step Solution:**
1. **Canvas vs. SVG:**
   - **(a) Logo:** **SVG** — vector XML scales infinitely without pixelation and each shape is a DOM node supporting CSS `:hover` and JS events.
   - **(b) Particle game:** **Canvas** — single raster bitmap handles $10,000+$ fast per-frame pixel updates without DOM overhead.
2. **String-Only Rule:** Web Storage only stores strings, so passing an object converts it to `"[object Object]"`. You must serialize with `JSON.stringify(obj)` and deserialize with `JSON.parse(str)`.

<div class="example-answer-box">
🎯 **Verified Result:** Logo = SVG (vector/DOM); 10k-dot game = Canvas (fast raster); Web Storage requires `JSON.stringify()` / `JSON.parse()` for objects.
</div>
</example>

<example level="medium" title="Medium: Persisting & Updating a JSON Array in localStorage">
**Question:**
Write JavaScript functions `addCourse(courseName)` and `getCourses()` that store an array of enrolled courses (e.g., `["Web Tech", "DBMS"]`) under the key `"courses"` in `localStorage` without overwriting existing entries.

**Step-by-Step Solution:**
```javascript
function getCourses() {
  const raw = localStorage.getItem('courses');
  return raw ? JSON.parse(raw) : [];
}

function addCourse(courseName) {
  const courses = getCourses();
  if (!courses.includes(courseName)) {
    courses.push(courseName);
    localStorage.setItem('courses', JSON.stringify(courses));
  }
  return courses;
}

// Usage:
addCourse('Web Tech');
addCourse('DBMS');
console.log(getCourses()); // ["Web Tech", "DBMS"]
```

<div class="example-answer-box">
🎯 **Verified Result:** Reading with `JSON.parse(raw || '[]')`, pushing safely, and saving with `JSON.stringify(courses)` preserves the array across browser restarts.
</div>
</example>

<example level="hard" title="Hard: HTML5 Smart Form with <datalist>, <output> & Native Validation">
**Question:**
Build an HTML5 workshop registration form (`POST` to `/workshop`) that:
1. Uses `<input list="tracks">` + `<datalist>` so users can pick `"AI/ML"`, `"Web Dev"`, or `"Cloud"`, or type a custom track.
2. Uses `<input type="range" min="1" max="5">` paired with an `<output>` element that live-updates the selected number of seats.
3. Validates a 10-digit Indian mobile number using `type="tel"` and `pattern="[0-9]{10}"`.

**Step-by-Step Solution:**
```html
<form action="/workshop" method="POST"
      oninput="seatOut.value = seats.value">
  <label for="track">Track:</label>
  <input id="track" name="track" list="tracks" required placeholder="Choose or type track">
  <datalist id="tracks">
    <option value="AI/ML">
    <option value="Web Dev">
    <option value="Cloud">
  </datalist><br><br>

  <label for="seats">Seats (1–5):</label>
  <input type="range" id="seats" name="seats" min="1" max="5" value="2">
  <output name="seatOut" for="seats">2</output><br><br>

  <label for="phone">Mobile (10 digits):</label>
  <input type="tel" id="phone" name="phone" pattern="[0-9]{10}"
         placeholder="9876543210" required><br><br>

  <button type="submit">Book Seats</button>
</form>
```

<div class="example-answer-box">
🎯 **Verified Result:** `<datalist>` enables hybrid dropdown/custom text, `oninput="seatOut.value = seats.value"` updates `<output>` live, and `pattern="[0-9]{10}"` enforces 10 digits natively.
</div>
</example>
