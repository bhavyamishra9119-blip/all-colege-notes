> 🟢 **EXAM WEIGHTAGE:** 24–28 Marks | Strictly Aligned with Official 2026–27 Curriculum

#### 5.3 Internal Web Browser Architecture & Page Rendering Pipeline

```mermaid
flowchart TD
    UI["1. User Interface: Address Bar, Tabs, Controls"] --> BE["2. Browser Engine: Coordinator"]
    BE --> RE["3. Rendering Engine: HTML & CSS Parser and Painter"]
    BE --> NET["4. Networking Layer: HTTP, TLS, DNS"]
    RE --> JS["5. JS Engine: V8 / SpiderMonkey"]
    BE --> ST["6. UI Backend & Data Storage: Cookies / Cache"]

    P1["HTML to DOM + CSS to CSSOM"] --> P2["Construct Render Tree"]
    P2 --> P3["Layout: Box Coordinates"]
    P3 --> P4["Paint Pixels to Screen"]

    style UI fill:#eff6ff,stroke:#2563eb,color:#1e3a8a
    style BE fill:#dbeafe,stroke:#2563eb,color:#1e3a8a
    style RE fill:#ecfdf5,stroke:#16a34a,color:#14532d
    style NET fill:#fef3c7,stroke:#d97706,color:#92400e
    style JS fill:#faf5ff,stroke:#9333ea,color:#581c87
    style ST fill:#fff7ed,stroke:#ea580c,color:#7c2d12
    style P1 fill:#f0fdf4,stroke:#16a34a,color:#14532d
    style P2 fill:#f0fdf4,stroke:#16a34a,color:#14532d
    style P3 fill:#f0fdf4,stroke:#16a34a,color:#14532d
    style P4 fill:#f0fdf4,stroke:#16a34a,color:#14532d
```

> 🖼️ **Figure 4: (Left) Internal Web Browser Architecture; (Right) Critical Page Rendering Pipeline transforming HTML and CSS into screen pixels.**

<div class="visual-enrichment-card">
  <div class="visual-card-header">🌐 HTTP REQUEST–RESPONSE NAVIGATION LIFECYCLE</div>
  <div class="visual-diagram-container">
    <svg width="100%" viewBox="0 0 760 225" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <marker id="arrowHttp" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="#2563eb"/>
        </marker>
      </defs>
      <rect width="760" height="225" rx="10" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5"/>

      <!-- Row 1: URL -> DNS -> TCP/TLS -->
      <rect x="20" y="20" width="218" height="76" rx="8" fill="#eff6ff" stroke="#3b82f6" stroke-width="1.5"/>
      <text x="129" y="40" text-anchor="middle" font-family="Inter, sans-serif" font-size="10.5" font-weight="800" fill="#1e40af">1. USER ENTERS URL</text>
      <text x="129" y="59" text-anchor="middle" font-family="Inter, sans-serif" font-size="10" fill="#1e293b">Browser parses scheme, host</text>
      <text x="129" y="76" text-anchor="middle" font-family="Inter, sans-serif" font-size="9.5" font-weight="600" fill="#2563eb">https://example.com/index.html</text>

      <line x1="238" y1="58" x2="266" y2="58" stroke="#2563eb" stroke-width="2" marker-end="url(#arrowHttp)"/>

      <rect x="270" y="20" width="218" height="76" rx="8" fill="#ecfdf5" stroke="#10b981" stroke-width="1.5"/>
      <text x="379" y="40" text-anchor="middle" font-family="Inter, sans-serif" font-size="10.5" font-weight="800" fill="#065f46">2. DNS RESOLUTION</text>
      <text x="379" y="59" text-anchor="middle" font-family="Inter, sans-serif" font-size="9.5" fill="#1e293b">Browser â†’ OS â†’ Router â†’ ISP â†’ Root</text>
      <text x="379" y="76" text-anchor="middle" font-family="Inter, sans-serif" font-size="9.5" font-weight="600" fill="#065f46">Resolves domain to IPv4 / IPv6</text>

      <line x1="488" y1="58" x2="516" y2="58" stroke="#2563eb" stroke-width="2" marker-end="url(#arrowHttp)"/>

      <rect x="520" y="20" width="220" height="76" rx="8" fill="#fefce8" stroke="#eab308" stroke-width="1.5"/>
      <text x="630" y="40" text-anchor="middle" font-family="Inter, sans-serif" font-size="10.5" font-weight="800" fill="#854d0e">3. TCP + TLS HANDSHAKE</text>
      <text x="630" y="59" text-anchor="middle" font-family="Inter, sans-serif" font-size="9.5" fill="#1e293b">SYN â†’ SYN-ACK â†’ ACK</text>
      <text x="630" y="76" text-anchor="middle" font-family="Inter, sans-serif" font-size="9.5" font-weight="600" fill="#854d0e">Encrypted Port 443 (HTTPS)</text>

      <path d="M 630 96 L 630 116 L 129 116 L 129 128" fill="none" stroke="#2563eb" stroke-width="2" marker-end="url(#arrowHttp)"/>

      <!-- Row 2: HTTP Request -> Server Response -> Critical Rendering Path -->
      <rect x="20" y="132" width="218" height="76" rx="8" fill="#faf5ff" stroke="#a855f7" stroke-width="1.5"/>
      <text x="129" y="152" text-anchor="middle" font-family="Inter, sans-serif" font-size="10.5" font-weight="800" fill="#6b21a8">4. HTTP REQUEST</text>
      <text x="129" y="170" text-anchor="middle" font-family="Inter, sans-serif" font-size="9.5" fill="#1e293b">GET /index.html HTTP/1.1</text>
      <text x="129" y="187" text-anchor="middle" font-family="Inter, sans-serif" font-size="9.5" fill="#6b21a8">Host &amp; User-Agent headers sent</text>

      <line x1="238" y1="170" x2="266" y2="170" stroke="#2563eb" stroke-width="2" marker-end="url(#arrowHttp)"/>

      <rect x="270" y="132" width="218" height="76" rx="8" fill="#fef2f2" stroke="#ef4444" stroke-width="1.5"/>
      <text x="379" y="152" text-anchor="middle" font-family="Inter, sans-serif" font-size="10.5" font-weight="800" fill="#991b1b">5. SERVER RESPONSE</text>
      <text x="379" y="170" text-anchor="middle" font-family="Inter, sans-serif" font-size="9.5" fill="#1e293b">HTTP/1.1 200 OK</text>
      <text x="379" y="187" text-anchor="middle" font-family="Inter, sans-serif" font-size="9.5" fill="#991b1b">Returns HTML, CSS &amp; JS payload</text>

      <line x1="488" y1="170" x2="516" y2="170" stroke="#2563eb" stroke-width="2" marker-end="url(#arrowHttp)"/>

      <rect x="520" y="132" width="220" height="76" rx="8" fill="#f0fdf4" stroke="#16a34a" stroke-width="1.5"/>
      <text x="630" y="152" text-anchor="middle" font-family="Inter, sans-serif" font-size="10.5" font-weight="800" fill="#166534">6. BROWSER RENDERING</text>
      <text x="630" y="170" text-anchor="middle" font-family="Inter, sans-serif" font-size="9.5" fill="#1e293b">DOM + CSSOM â†’ Render Tree</text>
      <text x="630" y="187" text-anchor="middle" font-family="Inter, sans-serif" font-size="9.5" font-weight="600" fill="#166534">Layout â†’ Paint â†’ Composite</text>
    </svg>
  </div>
</div>

| HTTP Status Code Range | Category Name | Typical Status Codes & Meaning |
| :--- | :--- | :--- |
| **`1xx`** | **Informational** | `100 Continue`, `101 Switching Protocols` |
| **`2xx`** | **Success** | `200 OK`, `201 Created`, `204 No Content` |
| **`3xx`** | **Redirection** | `301 Moved Permanently`, `302 Found`, `304 Not Modified (Cached)` |
| **`4xx`** | **Client Errors** | `400 Bad Request`, `401 Unauthorized`, `403 Forbidden`, `404 Not Found` |
| **`5xx`** | **Server Errors** | `500 Internal Server Error`, `502 Bad Gateway`, `503 Service Unavailable` |

> 📊 **Table 5: Major Web Browsers, Developers & Core Engines**

| Web Browser | Developer | Rendering Engine | JavaScript Engine |
| :--- | :--- | :--- | :--- |
| **Google Chrome** | Google | Blink | V8 |
| **Mozilla Firefox** | Mozilla Foundation | Gecko | SpiderMonkey |
| **Apple Safari** | Apple Inc. | WebKit | JavaScriptCore (Nitro) |
| **Microsoft Edge** | Microsoft (Chromium-based) | Blink | V8 |
| **Opera / Brave** | Opera / Brave Software | Blink | V8 |

---

### 6. Web Servers

- **Definition:** A **Web Server** refers to both (1) the 24×7 networked computer storing website files (HTML, CSS, images, scripts), and (2) the server software listening on TCP **Port 80** (HTTP) or **Port 443** (HTTPS) to process requests and return responses.
- **Core Functions of a Web Server:**
  1. **Request Listening & Routing:** Accepts concurrent client connections and maps requested URLs to files or server-side scripts.
  2. **Static & Dynamic Content Serving:** Delivers pre-built files directly from disk or delegates dynamic requests to application servers and databases.
  3. **Security & Access Control:** Enforces HTTPS/TLS encryption, authentication, and directory permissions.
  4. **Virtual Hosting:** Hosts many independent domains (e.g., `siteA.com`, `siteB.com`) on one physical machine using the HTTP `Host` header.
  5. **Logging & Bandwidth Management:** Records access logs (IP, timestamp, URL, status code), applies **Gzip** (GNU zip) / Brotli compression, and performs reverse proxying or load balancing.

#### 6.1 Static vs. Dynamic Web Server Behavior

- **Static Web Server:** Combines HTTP server software with a file system; sends stored files (`.html`, `.css`, `.jpg`, `.pdf`) identically as-is to every visitor (fast, low CPU load).
- **Dynamic Web Server:** Pairs the HTTP server with an Application Server (PHP, Node.js, Python/Django, Java Servlet/**JSP** — Jakarta Server Pages) and a Database (MySQL, PostgreSQL) to build personalized HTML/JSON responses on the fly.

```mermaid
flowchart LR
    BC["Web Client: Browser"] ---|HTTP / HTTPS Request and Response| WS["Web Server: Apache, Nginx, or IIS (Port 80 / 443)"]
    WS -->|Static Path| FS["Static File Storage: .html, .css, .jpg, .pdf"]
    WS -->|Dynamic Path| AS["App Server: PHP, Node.js, Java, Python"]
    AS <--> DB["Database: SQL / NoSQL"]

    style BC fill:#eff6ff,stroke:#2563eb,color:#1e3a8a
    style WS fill:#fef3c7,stroke:#d97706,color:#92400e
    style FS fill:#ecfdf5,stroke:#16a34a,color:#14532d
    style AS fill:#faf5ff,stroke:#9333ea,color:#581c87
    style DB fill:#dcfce7,stroke:#16a34a,color:#14532d
```

> 🖼️ **Figure 5: Static vs. Dynamic Web Server Request Processing Architecture (**IIS** = Internet Information Services).**

<div class="visual-enrichment-card">
  <div class="visual-card-header">📊 ANATOMY OF A UNIFORM RESOURCE LOCATOR (URL)</div>
  <div class="visual-diagram-container">
    <svg width="100%" height="150" viewBox="0 0 760 150" xmlns="http://www.w3.org/2000/svg">
      <rect x="20" y="20" width="720" height="110" rx="8" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5"/>
      <text x="380" y="42" font-family="Inter, sans-serif" font-size="12" font-weight="700" fill="#1e40af" text-anchor="middle">URL Component Breakdown</text>
      <!-- Example URL segments -->
      <g transform="translate(40, 55)">
        <rect x="0" y="0" width="80" height="35" rx="4" fill="#dbeafe" stroke="#2563eb" stroke-width="1.5"/>
        <text x="40" y="22" font-family="Courier, monospace" font-size="12" font-weight="bold" fill="#1e40af" text-anchor="middle">https://</text>
        <text x="40" y="50" font-family="Inter, sans-serif" font-size="9" font-weight="bold" fill="#1e40af" text-anchor="middle">Protocol</text>

        <rect x="85" y="0" width="160" height="35" rx="4" fill="#fef3c7" stroke="#d97706" stroke-width="1.5"/>
        <text x="165" y="22" font-family="Courier, monospace" font-size="12" font-weight="bold" fill="#92400e" text-anchor="middle">www.college.edu</text>
        <text x="165" y="50" font-family="Inter, sans-serif" font-size="9" font-weight="bold" fill="#92400e" text-anchor="middle">Domain (Host)</text>

        <rect x="250" y="0" width="55" height="35" rx="4" fill="#fee2e2" stroke="#dc2626" stroke-width="1.5"/>
        <text x="277" y="22" font-family="Courier, monospace" font-size="12" font-weight="bold" fill="#991b1b" text-anchor="middle">:443</text>
        <text x="277" y="50" font-family="Inter, sans-serif" font-size="9" font-weight="bold" fill="#991b1b" text-anchor="middle">Port</text>

        <rect x="310" y="0" width="165" height="35" rx="4" fill="#dcfce7" stroke="#16a34a" stroke-width="1.5"/>
        <text x="392" y="22" font-family="Courier, monospace" font-size="12" font-weight="bold" fill="#166534" text-anchor="middle">/notes/beee/unit1</text>
        <text x="392" y="50" font-family="Inter, sans-serif" font-size="9" font-weight="bold" fill="#166534" text-anchor="middle">Resource Path</text>

        <rect x="480" y="0" width="120" height="35" rx="4" fill="#f3e8ff" stroke="#7c3aed" stroke-width="1.5"/>
        <text x="540" y="22" font-family="Courier, monospace" font-size="11" font-weight="bold" fill="#6b21a8" text-anchor="middle">?sem=1&amp;yr=26</text>
        <text x="540" y="50" font-family="Inter, sans-serif" font-size="9" font-weight="bold" fill="#6b21a8" text-anchor="middle">Query Parameters</text>

        <rect x="605" y="0" width="65" height="35" rx="4" fill="#ffedd5" stroke="#ea580c" stroke-width="1.5"/>
        <text x="637" y="22" font-family="Courier, monospace" font-size="12" font-weight="bold" fill="#c2410c" text-anchor="middle">#sec2</text>
        <text x="637" y="50" font-family="Inter, sans-serif" font-size="9" font-weight="bold" fill="#c2410c" text-anchor="middle">Fragment</text>
      </g>
    </svg>
  </div>
</div>

| Attribute | HTTP (HyperText Transfer Protocol) | HTTPS (HTTP Secure) |
| :--- | :--- | :--- |
| **Default Port** | **Port 80** | **Port 443** |
| **Security Layer** | Unencrypted Plaintext (vulnerable to packet sniffing) | **TLS / SSL Cryptographic Handshake** |
| **Data Encryption** | None; credentials and data transmitted in the clear | **Asymmetric Public Key (**RSA** — Rivest–Shamir–Adleman / **ECC** — Elliptic Curve Cryptography) + Symmetric **AES** (Advanced Encryption Standard)** |
| **Digital Certificate** | No certificate required | **X.509** (public-key certificate standard) SSL Certificate issued by **CA** (Certificate Authority) |

> 📊 **Table 6: Widely Used Web Server Software Platforms**

| Web Server | Developer / License | Primary Architecture & Strengths |
| :--- | :--- | :--- |
| **Apache HTTP Server** | Apache Software Foundation (Open Source) | Highly modular (`.htaccess`, `mod_rewrite`); cross-platform; cornerstone of the **LAMP** (Linux, Apache, MySQL, PHP/Python/Perl) stack |
| **Nginx** | F5 / Open Source | Asynchronous, event-driven architecture; handles tens of thousands of concurrent connections; excels as reverse proxy & load balancer |
| **Microsoft IIS** | Microsoft (Proprietary) | Deeply integrated with Windows Server, **ASP.NET** (Active Server Pages .NET), and enterprise Active Directory authentication |
| **Apache Tomcat** | Apache Software Foundation (Open Source) | Java Servlet container & JSP execution engine for enterprise Java web applications |
| **LiteSpeed (LSWS)** | LiteSpeed Technologies | High-performance Apache drop-in replacement with native HTTP/3 and built-in caching |

---

### 7. Hypertext Transfer Protocol (HTTP)

#### 7.1 Definition & Fundamental Characteristics of HTTP

- **Definition:** **HTTP** (Hypertext Transfer Protocol) is an Application Layer client–server protocol defining the exact format of browser requests and web server responses over TCP/IP.
- **Four Core Properties of HTTP (Frequently Tested in Exams):**
  1. **Client–Server (Request–Response) Model:** The client (browser) always initiates communication by sending a request; the server waits and replies with a matching response.
  2. **Stateless Protocol:** Every HTTP request is processed independently—the server remembers nothing about prior requests by default (login state is simulated using Cookies, Sessions, or Tokens).
  3. **Media-Independent:** Transmits any file type (HTML, JSON, **JPEG** — Joint Photographic Experts Group, **MP4** — MPEG-4 Part 14, **PDF** — Portable Document Format) identified via the `Content-Type` **MIME** (Multipurpose Internet Mail Extensions) header (e.g., `text/html`, `application/json`).
  4. **Connectionless / Persistent TCP Operation:** Runs over reliable TCP (default port 80). HTTP/1.0 closed TCP after each file (non-persistent), whereas HTTP/1.1 uses persistent connections (**Keep-Alive**) by default to reuse one TCP socket.

#### 7.2 Structure of HTTP Request and Response Messages

- **HTTP Request Message Anatomy (4 Parts):**
  1. **Request Line:** `Method <SP> Request-URI <SP> HTTP-Version` (`<SP>` = Space character, **URI** = Uniform Resource Identifier; e.g., `GET /notes/unit1.html HTTP/1.1`).
  2. **Request Headers:** Key–value metadata lines (`Host`, `User-Agent`, `Accept`, `Cookie`).
  3. **Blank Line (CRLF — Carriage Return + Line Feed):** Mandatory empty line separating headers from the body.
  4. **Message Body (Optional):** Carries form data or JSON payload (used in `POST` / `PUT`; empty in `GET`).

- **HTTP Response Message Anatomy (4 Parts):**
  1. **Status Line:** `HTTP-Version <SP> Status-Code <SP> Reason-Phrase` (e.g., `HTTP/1.1 200 OK`).
  2. **Response Headers:** Server metadata (`Content-Type`, `Content-Length`, `Server`, `Set-Cookie`, `Cache-Control`).
  3. **Blank Line (CRLF):** Mandatory empty separator before the body.
  4. **Response Body:** The requested resource (HTML markup, image bytes, or JSON data).

- **Worked Trace: Real HTTP/1.1 Request & Response Exchange (`GMT` = Greenwich Mean Time)**

```http
# --- CLIENT HTTP REQUEST ---
GET /unit1/index.html HTTP/1.1
Host: www.college-portal.edu
User-Agent: Mozilla/5.0 (Chrome)
Accept: text/html

# (Mandatory Blank Line above)

# --- SERVER HTTP RESPONSE ---
HTTP/1.1 200 OK
Date: Fri, 20 Nov 2026 10:15:00 GMT
Server: Nginx/1.26
Content-Type: text/html; charset=UTF-8
Content-Length: 45

<html><body><h1>Unit-I Notes</h1></body></html>
```

```mermaid
flowchart LR
    S1["1. DNS Query: www.site.edu?"] --> S2["2. DNS Returns IP: 93.184.216.34"]
    S2 --> S3["3. TCP 3-Way Handshake: SYN, SYN-ACK, ACK"]
    S3 --> S4["4. HTTP Request: GET /index.html HTTP/1.1"]
    S4 --> S5["5. HTTP Response: 200 OK + HTML Body"]
    S5 --> S6["6. Browser Renders HTML and CSS"]

    style S1 fill:#eff6ff,stroke:#2563eb,color:#1e3a8a
    style S2 fill:#ecfdf5,stroke:#16a34a,color:#14532d
    style S3 fill:#fef3c7,stroke:#d97706,color:#92400e
    style S4 fill:#faf5ff,stroke:#9333ea,color:#581c87
    style S5 fill:#fee2e2,stroke:#dc2626,color:#991b1b
    style S6 fill:#f0fdf4,stroke:#16a34a,color:#14532d
```

> 🖼️ **Figure 6: Complete end-to-end sequence from DNS resolution and TCP handshake (`SYN` = Synchronize, `SYN-ACK` = Synchronize-Acknowledge, `ACK` = Acknowledgment) through HTTP Request/Response exchange to webpage rendering.**

#### 7.3 HTTP Request Methods & Status Codes

> 📊 **Table 7: Standard HTTP Methods & Key Differences Between GET and POST**

| HTTP Method | Purpose / Action | Key Technical Properties (Exam Notes) |
| :--- | :--- | :--- |
| **`GET`** | Retrieves/reads a resource from the server | Parameters appended in URL query string (`?a=1`); visible in browser history; bookmarkable; cacheable; length-limited; must **NOT** modify server state (safe & idempotent) |
| **`POST`** | Submits data to create a resource or process forms | Data sent inside HTTP request body (hidden from URL); no practical size limit; supports binary uploads; not cached/bookmarked; used for logins & forms |
| **`PUT`** | Replaces/updates an entire existing resource at a URI | Idempotent (repeating the exact same `PUT` yields the same server state) |

---

#### 💻 Written Code Example & Layout: DNS Resolution Simulation & Fetch API

<!-- DNS Resolution Simulation & Fetch API -->
```html
<button id="fetchBtn">Fetch Server Data</button>
<div id="outputArea">Waiting for server response...</div>
```
```css
#outputArea { padding: 10px; margin-top: 8px; background: #eff6ff; border: 1px solid #3b82f6; border-radius: 4px; }
```
```javascript
document.getElementById('fetchBtn').addEventListener('click', async () => {
    try {
        const response = await fetch('https://api.example.com/data');
        const data = await response.json();
        document.getElementById('outputArea').innerText = JSON.stringify(data);
    } catch (err) {
        document.getElementById('outputArea').innerText = 'Network request failed: ' + err;
    }
});
```

**Visual Rendered Behavior:**
<div class='pdf-callout' style='background: #f0fdf4; border-left-color: #16a34a;'>🌐 <strong>Browser Output:</strong> Clicking the button initiates an asynchronous TCP/HTTP fetch to the server and dynamically updates the DOM without full page refresh.</div>

> 📌 **IMPORTANT NOTES & EXAM HIGHLIGHTS:**
>
> - **Modern browsers use a multi-process architecture (Browser, Renderer, GPU).**
> - **DNS hierarchy: Root -> TLD (.com/.edu) -> Authoritative Nameservers.**

> âš ï¸ **MISTAKES TO AVOID:**
>
> - **Blocking the main UI thread with synchronous `XMLHttpRequest`.**
> - **Failing to handle network `fetch` Promise rejections.**

---

<example level="easy" title="Easy: Mapping Browsers to Rendering & JavaScript Engines">
**Question:**
Identify the **Rendering Engine** and **JavaScript Engine** used by each of the following browsers:
1. Google Chrome
2. Mozilla Firefox
3. Apple Safari

Also state which TCP port is used by default for **HTTP** vs. **HTTPS**.

**Step-by-Step Solution:**
1. **Google Chrome:** Rendering Engine = **Blink**, JS Engine = **V8**.
2. **Mozilla Firefox:** Rendering Engine = **Gecko**, JS Engine = **SpiderMonkey**.
3. **Apple Safari:** Rendering Engine = **WebKit**, JS Engine = **JavaScriptCore (Nitro)**.
4. **Default Ports:** Plain **HTTP** uses TCP **Port 80**; encrypted **HTTPS** uses TCP **Port 443**.

<div class="example-answer-box">
🎯 **Verified Result:** Chrome (Blink/V8), Firefox (Gecko/SpiderMonkey), Safari (WebKit/JavaScriptCore); HTTP = Port 80, HTTPS = Port 443.
</div>
</example>

<example level="medium" title="Medium: Virtual Hosting & Static vs. Dynamic Web Server Routing">
**Question:**
A single physical server at IP `203.0.113.10` runs **Nginx** and hosts both `siteA.edu` (a static HTML/CSS site) and `siteB.edu` (a Node.js + MySQL student portal).
1. Which HTTP/1.1 header allows Nginx to distinguish requests for `siteA.edu` from `siteB.edu` on the same IP?
2. Write a minimal Nginx `server` block configuration showing static file serving for `siteA.edu` and reverse-proxying `/api` to Node.js (`localhost:3000`) for `siteB.edu`.

**Step-by-Step Solution:**
1. **Virtual Hosting Header:** The mandatory HTTP/1.1 **`Host`** request header (e.g., `Host: siteA.edu`) tells the web server which virtual domain is being requested.
2. **Nginx Virtual Host Configuration:**
```nginx
server {
    listen 80;
    server_name siteA.edu;
    root /var/www/siteA;
    index index.html;
}

server {
    listen 80;
    server_name siteB.edu;
    location /api/ {
        proxy_pass http://127.0.0.1:3000;
        proxy_set_header Host $host;
    }
}
```

<div class="example-answer-box">
🎯 **Verified Result:** The HTTP/1.1 `Host` header enables name-based virtual hosting, allowing Nginx to serve static files for `siteA.edu` and reverse-proxy dynamic requests for `siteB.edu`.
</div>
</example>

<example level="hard" title="Hard: Tracing an HTTP/1.1 Keep-Alive Request–Response & Critical Rendering Path">
**Question:**
A browser requests `/notes/unit1.html` from `www.college-portal.edu` over HTTP/1.1. The HTML file links one external stylesheet `style.css` ($12\text{ KB}$ (Kilobytes)) and one script `app.js` ($8\text{ KB}$).
1. Explain how **HTTP/1.1 Persistent Connections (Keep-Alive)** reduce latency compared to HTTP/1.0 when fetching these 3 files.
2. Trace the **Critical Rendering Path** from receiving `unit1.html` to painting pixels on screen.

**Step-by-Step Solution:**
1. **HTTP/1.0 vs. HTTP/1.1 Keep-Alive:**
   - Under **HTTP/1.0**, each file (`unit1.html`, `style.css`, `app.js`) requires a separate TCP 3-way handshake (`SYN`, `SYN-ACK`, `ACK`) — $3$ round-trip handshakes.
   - Under **HTTP/1.1** (`Connection: keep-alive` by default), the browser opens **1 TCP connection** and reuses it for all 3 HTTP requests/responses, saving $2$ full TCP handshakes.
2. **Critical Rendering Path:**
   - **Step 1:** Parse HTML bytes â†’ tokens â†’ **DOM Tree**.
   - **Step 2:** Parse `style.css` bytes â†’ **CSSOM Tree** (render-blocking).
   - **Step 3:** Combine DOM + CSSOM â†’ **Render Tree** (excludes `display: none` nodes).
   - **Step 4:** **Layout (Reflow)** computes exact $(x, y, \text{width}, \text{height})$ box coordinates (horizontal position $x$ and vertical position $y$).
   - **Step 5:** **Paint** rasterizes layers and **Composites** pixels to the display.

<div class="example-answer-box">
🎯 **Verified Result:** HTTP/1.1 Keep-Alive reuses 1 TCP socket for all 3 assets (avoiding 2 extra handshakes), and the browser executes `HTML → DOM` + `CSS → CSSOM` → `Render Tree` → `Layout` → `Paint`.
</div>
</example>
