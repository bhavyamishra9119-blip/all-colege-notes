# Unit-I: Fundamentals of Web Technologies

> 🟢 **EXAM WEIGHTAGE:** 24–28 Marks | Strictly Aligned with Official 2026–27 Curriculum

```mermaid
flowchart TD
    Root["UNIT-I: FUNDAMENTALS OF WEB TECHNOLOGIES"]
    B1["1. Internet & WWW Basics"]
    B2["2. Core Web Architecture"]
    B3["3. Discovery & Delivery"]

    Root --> B1
    Root --> B2
    Root --> B3

    B1 --> B1a["Internet vs. WWW & History"]
    B1 --> B1b["Hardware, Software, ISP & Protocols"]
    B1 --> B1c["IP, DNS & URL Anatomy"]

    B2 --> B2a["Web Browsers & Rendering Engines"]
    B2 --> B2b["Web Servers: Static & Dynamic"]
    B2 --> B2c["HTTP Methods, Status Codes & HTTPS"]

    B3 --> B3a["Search Engine Pipeline"]
    B3 --> B3b["Boolean Search Operators"]
    B3 --> B3c["Web-Casting: Push & Pull"]

    style Root fill:#eff6ff,stroke:#2563eb,color:#1e3a8a,stroke-width:2px
    style B1 fill:#dbeafe,stroke:#2563eb,color:#1e3a8a,stroke-width:2px
    style B2 fill:#ecfdf5,stroke:#16a34a,color:#14532d,stroke-width:2px
    style B3 fill:#fff7ed,stroke:#ea580c,color:#7c2d12,stroke-width:2px
    style B1a fill:#f8fafc,stroke:#3b82f6,color:#0f172a
    style B1b fill:#f8fafc,stroke:#3b82f6,color:#0f172a
    style B1c fill:#f8fafc,stroke:#3b82f6,color:#0f172a
    style B2a fill:#f8fafc,stroke:#22c55e,color:#0f172a
    style B2b fill:#f8fafc,stroke:#22c55e,color:#0f172a
    style B2c fill:#f8fafc,stroke:#22c55e,color:#0f172a
    style B3a fill:#f8fafc,stroke:#f97316,color:#0f172a
    style B3b fill:#f8fafc,stroke:#f97316,color:#0f172a
    style B3c fill:#f8fafc,stroke:#f97316,color:#0f172a
```

<div class="visual-enrichment-card">
  <div class="visual-card-header">📊 CLIENT–SERVER WEB ARCHITECTURE &amp; DATA FLOW</div>
  <div class="visual-diagram-container">
    <svg width="100%" height="220" viewBox="0 0 760 220" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <marker id="webArrow" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="#2563eb"/>
        </marker>
        <marker id="webArrowGreen" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="#16a34a"/>
        </marker>
      </defs>

      <!-- Client Side -->
      <rect x="20" y="45" width="160" height="130" rx="10" fill="#eff6ff" stroke="#2563eb" stroke-width="1.6"/>
      <text x="100" y="74" font-family="Inter, sans-serif" font-size="12" font-weight="bold" fill="#1e40af" text-anchor="middle">WEB CLIENT</text>
      <text x="100" y="93" font-family="Inter, sans-serif" font-size="10" fill="#3b82f6" text-anchor="middle">(Web Browser)</text>
      <rect x="34" y="109" width="132" height="46" rx="6" fill="#ffffff" stroke="#93c5fd" stroke-width="1"/>
      <text x="100" y="128" font-family="Inter, sans-serif" font-size="9.5" fill="#1e293b" text-anchor="middle">Chrome, Safari, Edge</text>
      <text x="100" y="143" font-family="Inter, sans-serif" font-size="8.5" fill="#64748b" text-anchor="middle">Renders HTML, CSS, JS</text>

      <!-- Cloud / Internet Network (centered cleanly between Request & Response arrows) -->
      <g transform="translate(262, 82)">
        <ellipse cx="63" cy="28" rx="62" ry="27" fill="#f8fafc" stroke="#64748b" stroke-width="1.4" stroke-dasharray="4 3"/>
        <text x="63" y="25" font-family="Inter, sans-serif" font-size="11" font-weight="bold" fill="#334155" text-anchor="middle">INTERNET</text>
        <text x="63" y="40" font-family="Inter, sans-serif" font-size="8.5" fill="#64748b" text-anchor="middle">DNS + TCP/IP</text>
      </g>

      <!-- Server Side -->
      <rect x="470" y="45" width="150" height="130" rx="10" fill="#fef3c7" stroke="#d97706" stroke-width="1.6"/>
      <text x="545" y="74" font-family="Inter, sans-serif" font-size="12" font-weight="bold" fill="#92400e" text-anchor="middle">WEB SERVER</text>
      <text x="545" y="93" font-family="Inter, sans-serif" font-size="10" fill="#d97706" text-anchor="middle">(Apache / Nginx)</text>
      <rect x="484" y="109" width="122" height="46" rx="6" fill="#ffffff" stroke="#fcd34d" stroke-width="1"/>
      <text x="545" y="128" font-family="Inter, sans-serif" font-size="9.5" fill="#1e293b" text-anchor="middle">Node.js, Python, Java</text>
      <text x="545" y="143" font-family="Inter, sans-serif" font-size="8.5" fill="#64748b" text-anchor="middle">Business Logic Routing</text>

      <!-- Database -->
      <g transform="translate(652, 70)">
        <rect x="0" y="0" width="90" height="80" rx="8" fill="#dcfce7" stroke="#16a34a" stroke-width="1.6"/>
        <text x="45" y="36" font-family="Inter, sans-serif" font-size="11" font-weight="bold" fill="#166534" text-anchor="middle">DATABASE</text>
        <text x="45" y="54" font-family="Inter, sans-serif" font-size="9" fill="#14532d" text-anchor="middle">MySQL / PG</text>
      </g>
      <line x1="620" y1="110" x2="652" y2="110" stroke="#16a34a" stroke-width="1.8"/>

      <!-- Arrows (cleanly above & below INTERNET oval, zero overlaps) -->
      <!-- Request: Client -> Server -->
      <path d="M 180 60 L 463 60" fill="none" stroke="#2563eb" stroke-width="1.9" marker-end="url(#webArrow)"/>
      <rect x="229" y="34" width="192" height="20" rx="10" fill="#f8fafc" stroke="#93c5fd" stroke-width="1"/>
      <text x="325" y="47" font-family="Inter, sans-serif" font-size="9.5" font-weight="bold" fill="#1e40af" text-anchor="middle">1. HTTP GET / POST Request &#8594;</text>

      <!-- Response: Server -> Client -->
      <path d="M 470 160 L 187 160" fill="none" stroke="#16a34a" stroke-width="1.9" marker-end="url(#webArrowGreen)"/>
      <rect x="210" y="167" width="230" height="20" rx="10" fill="#f8fafc" stroke="#86efac" stroke-width="1"/>
      <text x="325" y="180" font-family="Inter, sans-serif" font-size="9.5" font-weight="bold" fill="#166534" text-anchor="middle">&#8592; 2. HTTP 200 OK Response (HTML/JSON)</text>
    </svg>
  </div>
</div>

---

### 1. Introduction to Internet and World Wide Web (WWW)

#### 1.1 What Is the Internet?

- **Definition:** The **Internet** (short for *Interconnected Network*) is a global "network of networks" linking billions of computers, servers, routers, smartphones, and **IoT** (Internet of Things) devices using the **TCP/IP** (Transmission Control Protocol / Internet Protocol) suite.
- **Decentralized Infrastructure:** No single company, government, or central computer controls the Internet; data travels in small chunks (**Packet Switching**) across undersea fiber-optic cables, copper lines, Wi-Fi, cellular towers, and satellites.
- **Key Services Running Over the Internet:**
  - **World Wide Web (WWW):** Delivers web pages via **HTTP** (Hypertext Transfer Protocol) and **HTTPS** (HTTP Secure).
  - **Email:** Sends and retrieves messages via **SMTP** (Simple Mail Transfer Protocol), **IMAP** (Internet Message Access Protocol), and **POP3** (Post Office Protocol version 3).
  - **File Transfer & Remote Login:** Moves files via **FTP** (File Transfer Protocol) / **SFTP** (SSH File Transfer Protocol) and opens remote terminals via **SSH** (Secure Shell).
  - **Voice & Video Calls:** Streams real-time calls using **VoIP** (Voice over Internet Protocol).

#### 1.2 What Is the World Wide Web (WWW)?

- **Definition:** The **World Wide Web (WWW)** is an information-sharing system built *on top of* the Internet that lets users view linked hypertext and hypermedia documents (text, images, audio, video, and clickable hyperlinks) inside a **Web Browser**.
- **Three Core Technical Pillars of the WWW:**
  1. **URL (Uniform Resource Locator):** A unique web address telling the browser where a resource lives (e.g., `https://www.example.edu/notes/unit1.pdf`).
  2. **HTTP / HTTPS:** The application-layer request–response protocol governing how browsers and servers exchange web documents.
  3. **HTML (HyperText Markup Language):** The standard markup language defining the structure and links of web pages.
- **Key Analogy (Exam Favorite):** Think of the **Internet** as the physical highway network of roads and traffic rules, while the **WWW** is one major delivery service (trucks carrying linked books) driving on those roads.

> 📊 **Table 1: Core Comparison Matrix — Internet vs. World Wide Web (WWW)**

| Comparison Parameter | The Internet | World Wide Web (WWW) |
| :--- | :--- | :--- |
| **Fundamental Nature** | Global hardware & networking infrastructure ("network of networks") | Software-based information system running *on top of* the Internet |
| **Primary Purpose** | Connects devices worldwide for raw packet transmission | Publishes, links, and retrieves hypertext/hypermedia web pages |
| **Core Protocols** | **TCP/IP**, **UDP** (User Datagram Protocol), **BGP** (Border Gateway Protocol), **ICMP** (Internet Control Message Protocol) | **HTTP**, **HTTPS**, **WebSocket** (built over TCP/IP) |
| **Addressing System** | **IP** addresses (e.g., `192.168.1.1` or **IPv6** — Internet Protocol version 6) | **URLs** (e.g., `https://www.college.edu`) |
| **Origin / Pioneers** | **ARPANET** (1969, US DoD — Department of Defense); TCP/IP by Vint Cerf & Bob Kahn (1974/1983) | Invented by Sir Tim Berners-Lee at **CERN** (European Organization for Nuclear Research, 1989–1991) |
| **Dependency & Governance** | Works independently without the Web; governed by **IETF** (Internet Engineering Task Force), **ICANN** (Internet Corporation for Assigned Names and Numbers), **ISOC** (Internet Society) | Strictly requires the Internet to operate; standards governed by **W3C** (World Wide Web Consortium) for HTML & **CSS** (Cascading Style Sheets) |

---

### 2. Evolution and History of the World Wide Web

#### 2.1 Historical Milestones (From ARPANET to Modern Web)

1. **1969 — ARPANET (Advanced Research Projects Agency Network):** The U.S. Department of Defense connected four university computers (**UCLA** — University of California, Los Angeles; Stanford; **UCSB** — University of California, Santa Barbara; Utah) using packet switching.
2. **1974–1983 — Birth of TCP/IP & DNS:** Vint Cerf and Bob Kahn designed **TCP/IP**, adopted by ARPANET on January 1, 1983 (the birthday of the modern Internet); Paul Mockapetris introduced the **DNS** (Domain Name System) in 1983.
3. **1989 — Tim Berners-Lee's Proposal at CERN:** Sir Tim Berners-Lee wrote *"Information Management: A Proposal"* in Geneva to help scientists share linked documents across incompatible machines.
4. **1990–1991 — First Browser, Server & Website:** Berners-Lee built the first browser/editor (*WorldWideWeb*, later *Nexus*), the first web server (*CERN httpd* — HTTP daemon), and published the first webpage (`info.cern.ch`) in August 1991.
5. **1993 — Public Release & Mosaic Browser:** CERN made WWW software royalty-free; Marc Andreessen and Eric Bina at **NCSA** (National Center for Supercomputing Applications) released *Mosaic*, the first popular graphical browser showing inline images alongside text.
6. **1994 — W3C & Netscape Navigator:** Berners-Lee founded the **W3C** at **MIT** (Massachusetts Institute of Technology) to maintain open standards; Netscape Navigator popularized **SSL** (Secure Sockets Layer) encryption and **JavaScript** (1995).
7. **2000s–Present — Interactive, Mobile & Semantic Web:** Rise of **AJAX** (Asynchronous JavaScript and XML), **HTML5** (HTML version 5), universal HTTPS, cloud **APIs** (Application Programming Interfaces), HTTP/2 & HTTP/3, and **AI** (Artificial Intelligence)-driven Semantic Web (Web 3.0).

```mermaid
flowchart LR
    M1["1969: ARPANET Launch"] --> M2["1983: TCP/IP and DNS"]
    M2 --> M3["1989-1991: Berners-Lee WWW"]
    M3 --> M4["1993-1994: Mosaic and W3C"]
    M4 --> M5["2004-2015: Web 2.0 and AJAX"]
    M5 --> M6["2016-Present: Web 3.0, AI and HTTP/3"]

    style M1 fill:#eff6ff,stroke:#2563eb,color:#1e3a8a
    style M2 fill:#eff6ff,stroke:#2563eb,color:#1e3a8a
    style M3 fill:#ecfdf5,stroke:#16a34a,color:#14532d
    style M4 fill:#ecfdf5,stroke:#16a34a,color:#14532d
    style M5 fill:#fff7ed,stroke:#ea580c,color:#7c2d12
    style M6 fill:#faf5ff,stroke:#9333ea,color:#581c87
```

> 🖼️ **Figure 2: Chronological evolution of the Internet and World Wide Web across foundational milestones and Web generations.**

#### 2.2 Generations of the World Wide Web (Web 1.0 vs. Web 2.0 vs. Web 3.0)

- **Web 1.0 (Static / Read-Only Web, ~1991–2004):** Consisted of static HTML pages published by organizations; visitors were passive readers with minimal interactivity (e.g., early Yahoo directories, static portals).
- **Web 2.0 (Social / Read-Write Web, ~2004–Present):** Turned the Web into a participatory platform powered by dynamic backends, AJAX, **CSS3** (Cascading Style Sheets version 3), and APIs where users both read and create **UGC** (User-Generated Content) (e.g., Wikipedia, YouTube, GitHub).
- **Web 3.0 (Semantic / Intelligent / Read-Write-Execute Web):** Focuses on machine-readable metadata (**RDF** — Resource Description Framework; **OWL** — Web Ontology Language; Linked Data), AI personalization, and decentralized user-owned architectures.

> 📊 **Table 2: Generation Comparison Matrix — Web 1.0 vs. Web 2.0 vs. Web 3.0**

| Dimension | Web 1.0 (Static Web) | Web 2.0 (Social Web) | Web 3.0 (Semantic / Intelligent Web) |
| :--- | :--- | :--- | :--- |
| **Interaction Mode** | Read-Only (one-way broadcast) | Read-Write (two-way interactive) | Read-Write-Execute (intelligent & autonomous) |
| **Content Creator** | Website owners & companies only | Users & communities (UGC) | Users, AI agents & linked knowledge graphs |
| **Core Technologies** | Static HTML, HTTP/1.0, **CGI** (Common Gateway Interface) | AJAX, JavaScript, **XML** (eXtensible Markup Language) / **JSON** (JavaScript Object Notation), **REST** (Representational State Transfer) APIs | Semantic Web (RDF/OWL), AI/**ML** (Machine Learning), Decentralized APIs |
| **Typical Examples** | Early Britannica Online, static portals | Wikipedia, YouTube, Facebook, Amazon | Knowledge graphs, AI assistants, decentralized apps |

---

### 3. Application Areas of the Internet

- **Why the Internet Is Ubiquitous:** By combining instant global reach with low transmission cost, the Internet powers communication, commerce, education, governance, and engineering worldwide.

> 📊 **Table 3: Major Application Areas of the Internet — Core Services & Real-World Impact**

| Application Domain | Key Internet-Powered Services | Core Benefits & Examples |
| :--- | :--- | :--- |
| **1. Communication & Collaboration** | Email (SMTP/IMAP), Instant Messaging, VoIP, Video Conferencing | Real-time global text, voice, and video collaboration (Gmail, Zoom, Slack, Teams) |
| **2. E-Commerce & Digital Marketing** | Online marketplaces (**B2C** — Business-to-Consumer, **B2B** — Business-to-Business, **C2C** — Consumer-to-Consumer), digital catalogs, payment gateways | 24×7 borderless buying/selling, order tracking, personalized recommendations (Amazon, Flipkart) |

---

#### 💻 Written Code Example & Layout: Standard HTML5 Page Skeleton with Meta Tags

<!-- Standard HTML5 Page Skeleton with Meta Tags -->
```html
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <meta name="description" content="Official B.Tech Web Tech Portal">
    <title>My First Web Application</title>
</head>
<body>
    <header><h1>Welcome to Web Engineering</h1></header>
    <main><p>Client-server architecture fundamentals.</p></main>
    <footer><p>&copy; 2026 University Department</p></footer>
</body>
</html>
```

**Visual Rendered Behavior:**
<div class='pdf-callout' style='background: #f0fdf4; border-left-color: #16a34a;'>🌐 <strong>Browser Output:</strong> Renders a fully responsive page with proper viewport scaling and metadata for search engine crawlers.</div>

> 📌 **IMPORTANT NOTES & EXAM HIGHLIGHTS:**
>
> - **`<!DOCTYPE html>` triggers HTML5 standards mode in browsers.**
> - **The `viewport` meta tag is essential for responsive mobile layouts.**

> ⚠️ **MISTAKES TO AVOID:**
>
> - **Omitting `<!DOCTYPE html>` triggers Quirks Mode in modern browsers.**
> - **Missing `charset="UTF-8"` causes character encoding glitches.**

---

<example level="easy" title="Easy: Distinguishing Internet vs. WWW & Valid HTML5 Document Skeleton">
**Question:**
A student claims: *"The Internet and the World Wide Web are the same thing, and `<!DOCTYPE html>` is optional in modern browsers."*
1. Identify the two conceptual errors in the claim.
2. Write a minimal valid HTML5 page skeleton with `UTF-8` (8-bit Unicode Transformation Format) encoding and responsive viewport support.

**Step-by-Step Solution:**
1. **Conceptual Corrections:**
   - **Internet vs. WWW:** The **Internet** is the global physical network of interconnected hardware (routers, fiber-optic cables, servers) operating on **TCP/IP**. The **World Wide Web (WWW)** is an application-layer information service running *on top of* the Internet using **HTTP/HTTPS**, **URLs**, and **HTML**.
   - **`<!DOCTYPE html>`:** It is **not** optional; omitting it forces browsers into **Quirks Mode**, breaking modern CSS box-model and layout rendering.
2. **Valid HTML5 Skeleton:**
```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Unit 1 Demo</title>
</head>
<body>
  <main>
    <h1>Internet &amp; WWW</h1>
    <p>HTML5 Standards Mode enabled.</p>
  </main>
</body>
</html>
```

<div class="example-answer-box">
🎯 **Verified Result:** Internet = TCP/IP physical network; WWW = HTTP/HTML service over it; `<!DOCTYPE html>` prevents Quirks Mode and enables HTML5 Standards Mode.
</div>
</example>

<example level="medium" title="Medium: Classifying Web 1.0, Web 2.0, and Web 3.0 Architectures">
**Question:**
Classify the following three web applications into **Web 1.0**, **Web 2.0**, or **Web 3.0**, and justify each classification based on interaction mode and underlying technologies:
- **App A:** A university department's static HTML notice board updated once a semester via FTP.
- **App B:** A collaborative student forum where users post questions, upvote answers, and receive live updates via AJAX/REST APIs.
- **App C:** An AI-assisted academic portal using Schema.org RDF/JSON-LD knowledge graphs to link courses, prerequisites, and decentralized credentials.

**Step-by-Step Solution:**
1. **App A → Web 1.0 (Read-Only Web):**
   - *Interaction Mode:* One-way passive consumption; visitors only read static HTML pages without contributing content.
   - *Core Tech:* Static HTML files served over HTTP without client-side interactivity or user-generated databases.
2. **App B → Web 2.0 (Social / Read-Write Web):**
   - *Interaction Mode:* Two-way participatory platform supporting User-Generated Content (UGC).
   - *Core Tech:* JavaScript, AJAX/Fetch, JSON REST APIs, and dynamic backend databases.
3. **App C → Web 3.0 (Semantic / Intelligent Web):**
   - *Interaction Mode:* Read-Write-Execute with machine-understandable metadata.
   - *Core Tech:* Semantic Web standards (RDF, JSON-LD, Linked Data) and AI-driven reasoning.

<div class="example-answer-box">
🎯 **Verified Result:** App A = Web 1.0 (Static/Read-Only), App B = Web 2.0 (Interactive/Read-Write UGC), App C = Web 3.0 (Semantic/Intelligent Read-Write-Execute).
</div>
</example>

<example level="hard" title="Hard: Designing a Semantic HTML5 Page & Tracing Client–Server Data Flow">
**Question:**
A B.Tech college portal serves `/api/notices` from a Node.js + MySQL backend behind Nginx.
1. Trace the exact 4-step request–response path when a browser loads the page and fetches notices.
2. Write clean semantic HTML5 + JavaScript (`fetch`) code that renders the fetched JSON array `[{ "id": 1, "title": "Exam Schedule" }]` safely into a `<ul>` without XSS (Cross-Site Scripting) risk.

**Step-by-Step Solution:**
1. **Client–Server Trace:**
   - **Step 1:** Browser resolves the domain via **DNS** to the server IP and opens a **TCP/TLS** (Transport Layer Security) connection (Port 443).
   - **Step 2:** Browser sends an `HTTP GET /` request; **Nginx** serves the static HTML5 shell (`200 OK`).
   - **Step 3:** Browser executes JS, sending an asynchronous `HTTP GET /api/notices` request; Nginx reverse-proxies it to **Node.js**, which queries **MySQL**.
   - **Step 4:** Node.js returns `200 OK` with `Content-Type: application/json`, and JS updates the DOM (Document Object Model).
2. **Safe Semantic HTML5 + JS Implementation:**
```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>College Notices</title>
</head>
<body>
  <main>
    <h1>Latest Notices</h1>
    <ul id="noticeList"></ul>
  </main>
  <script>
    async function loadNotices() {
      const res = await fetch('/api/notices');
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const notices = await res.json();
      const list = document.getElementById('noticeList');
      notices.forEach(item => {
        const li = document.createElement('li');
        li.textContent = item.title; // Prevents XSS vs innerHTML
        list.appendChild(li);
      });
    }
    loadNotices().catch(console.error);
  </script>
</body>
</html>
```

<div class="example-answer-box">
🎯 **Verified Result:** Using `document.createElement('li')` with `textContent` safely renders dynamic JSON from the Node.js/MySQL backend while preventing HTML/script injection.
</div>
</example>
