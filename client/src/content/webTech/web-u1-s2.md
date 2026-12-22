> 🟢 **EXAM WEIGHTAGE:** 24 - 28 Marks | Strictly Aligned with Official 2026–27 Curriculum

Application Domain Key Internet-Powered Services Core Benefits / Examples

##### 3. Education & E-Learning
MOOCs (Massive Open Online Courses), Learning Management
Systems (LMS), virtual labs, digital
libraries
Remote lectures, open courseware,
IEEE (Institute of Electrical and Electronics Engineers)/ACM (Association for Computing Machinery) research access (NPTEL (National Programme on Technology Enhanced Learning),
SWAYAM (Study Webs of Active-Learning for Young Aspiring Minds), Coursera).

##### 4. Banking & FinTech
Net Banking, UPI (Unified Payments Interface), NEFT (National Electronic Funds Transfer)/RTGS (Real-Time Gross Settlement), mobile wallets, online stock trading
Instant cashless transfers, 24×7 account
access, encrypted bill payments.

##### 5. E-Governance & Public Services
Tax filing, digital identity verification,
online passports & certificates
Transparent citizen services, reduced
paperwork (DigiLocker, Income Tax Portal,
Passport Seva).

##### 6. Healthcare & Telemedicine
Remote doctor consultations, Electronic
Health Records (EHR), wearable IoT
Medical access in rural areas, digital
diagnostics, online pharmacy delivery.

##### 7. Entertainment & Media
OTT (Over-The-Top) video/audio streaming, cloud
gaming, live webcasts, podcasts
On-demand HD (High Definition) media delivery across
devices (YouTube, Netflix, Spotify).

##### 8. Research, Cloud & File Sharing
Cloud storage/compute
(IaaS (Infrastructure as a Service)/PaaS (Platform as a Service)/SaaS (Software as a Service)), FTP/Git repositories,
open datasets
Global scientific collaboration, distributed
backups, scalable computing (GitHub, AWS,
Google Drive).

### 4. Requirements for Working with Internet and World Wide Web

- **Overview:** Accessing and interacting with the Internet and WWW requires the coordinated
integration of five essential components: Hardware, Software, Connectivity/ISP (Internet Service Provider), Communication
Protocols, and Addressing Systems (IP, DNS, URL).

##### 1. Hardware Requirements

- **Client Computing Device:** Desktop PC (Personal Computer), laptop, tablet, or smartphone equipped with a
processor, RAM (Random Access Memory), and display.
Network Interface Card (NIC) / Wi-Fi Adapter: Hardware circuit (with a unique 48-bit physical
MAC (Media Access Control) address) that physically connects the device to a wired Ethernet cable or wireless radio
network.
- **Modem (Modulator–Demodulator):** Converts digital computer signals into analog/optical
transmission signals over telephone, coaxial, or fiber lines—and demodulates incoming signals
back to digital bits.
Router / Access Point: Directs IP packets between a local network (LAN — Local Area Network) and the wider
Internet (WAN — Wide Area Network), allowing multiple devices to share a single connection via Wi-Fi or Ethernet.

##### 2. Software Requirements

Operating System (OS) with TCP/IP Network Stack: Manages network interfaces, sockets, and
packet routing (Windows, Linux, macOS, Android, iOS).
- **Web Browser (Client Software):** Fetches, parses, and renders web pages via HTTP/HTTPS
(Chrome, Firefox, Edge, Safari).
- **Security Software:** Firewall and antivirus protection to guard against malware, phishing, and
unauthorized network access.
- **Unit-I:** Fundamentals of Web Technologies • B.Tech Exam-Ready Study Notes


##### 3. Internet Service Provider (ISP) & Transmission Medium

An ISP is an organization (e.g., Jio, Airtel, BSNL, AT&T) that leases network bandwidth,
assigns an IP address to the user's router, and routes traffic onto the global Internet backbone.

##### 4. Core Communication Protocols & Addressing Systems

TCP/IP Suite: IP (Internet Protocol) handles logical addressing and routing of packets; TCP
(Transmission Control Protocol) guarantees reliable, ordered, error-checked delivery of data
segments.
- **IP Address:** Unique numerical network identifier assigned to every connected host—IPv4 (Internet Protocol version 4, 32-
bit, dotted-decimal like 192.168.1.10, ~4.3 billion addresses) or IPv6 (128-bit, hexadecimal
- **like 2001:** 0db8::1, virtually inexhaustible).
- **DNS (Domain Name System):** The "phonebook of the Internet"—translates human-readable
domain names (e.g., www.google.com) into numerical IP addresses (e.g., 142.250.190.4)
automatically before a browser connects.
- **URL (Uniform Resource Locator):** Complete structured address identifying the exact
protocol, host, port, path, query parameters, and fragment of a web resource.
(A) End-to-End Hardware, Software & ISP Connection Path
Client Device
OS + Browser + NIC
Router / Modem
Signal & Packet Route
ISP Network
Fiber / 5G / DSL
DNS & Backbone
Domain → IP Lookup
Web Server
Hosts Web Pages
(B) Complete Structural Anatomy of a URL (Uniform Resource Locator)
https:// www.btech.edu.in :443 /notes/wt.html ?unit=1&v=2 #http

##### 1. Scheme

(Protocol)

##### 2. Host / Domain

(Sub (Subdomain) + SLD (Second-Level Domain) + TLD (Top-Level Domain))

##### 3. Port

(Optional)

##### 4. Resource Path

(File Location)

##### 5. Query String

(Key=Value Pairs)

##### 6. Fragment

(Page Anchor)



<div class="visual-enrichment-card">
  <div class="visual-card-header">📊 EVOLUTION OF THE WEB: WEB 1.0 VS. WEB 2.0 VS. WEB 3.0</div>
</div>

| Web Generation | Era / Timeline | Defining Characteristic | Interaction Paradigm | Underlying Technologies | Example Platforms |
| :--- | :---: | :--- | :--- | :--- | :--- |
| **Web 1.0** | $1991 - 2004$ | **"Read-Only Web"** | Passive consumption of static content | Pure HTML, basic CSS, CGI scripts | Personal homepages, Yahoo! Directory |
| **Web 2.0** | $2004 - \text{Present}$ | **"Read-Write Interactive Web"**| Active user-generated content, collaboration | AJAX, JavaScript, REST APIs, SPA (Single-Page Application) | YouTube, Wikipedia, Facebook, Twitter |
| **Web 3.0** | Emerging Era | **"Read-Write-Execute Decentralized"** | Semantic data understanding, decentralization | Smart Contracts, Blockchain, AI, IPFS (InterPlanetary File System) | Decentralized apps (dApps), Solid pods |

| Attribute | Static Web Pages | Dynamic Web Pages |
| :--- | :--- | :--- |
| **Page Content** | Pre-written and identical for every user | Generated in real-time according to user query, session & database |
| **Development Complexity**| Simple HTML and CSS files | Backend scripts (Node.js, Python, PHP (Hypertext Preprocessor)) + Database (SQL — Structured Query Language) |
| **Server Workload** | Ultra-light (Server directly streams static files) | Higher (Requires query execution, rendering & compilation) |
| **Loading Speed** | Extremely fast, easily cached on CDN (Content Delivery Network) edges | Slightly higher latency due to server-side computation |


URL.

> 📊 **Table 4: Comparison of Internet Connectivity Technologies**

Connection
Type
Transmission
Medium
Typical Speed
Range Key Characteristics
Dial-Up
(Legacy)
Analog telephone line Up to 56 Kbps (Kilobits per second) Obsolete; ties up voice line; very high latency.
DSL (Digital Subscriber Line) / ADSL (Asymmetric DSL) Existing copper
phone lines
5 – 100 Mbps (Megabits per second) Dedicated line to exchange; voice & data work
simultaneously.
Cable
Broadband
Coaxial TV cables 50 – 1,000
Mbps
High download speeds; bandwidth shared among
neighborhood.
Fiber Optic
(FTTH — Fiber to the Home)
Glass fiber (light
pulses)
100 Mbps – 10
Gbps (Gigabits per second)
Fastest, symmetrical upload/download, immune
to EM (Electromagnetic) noise, low latency.
- **Unit-I:** Fundamentals of Web Technologies • B.Tech Exam-Ready Study Notes

Connection Type
Transmission
Medium
Typical Speed
Range Key Characteristics
Mobile (4G LTE (Long-Term Evolution) /
5G (Fifth-Generation))
Cellular radio
waves
20 Mbps – 2+
Gbps
Full mobility via cell towers; ultra-low latency on
5G.
Satellite
(GEO (Geostationary Earth Orbit)/LEO (Low Earth Orbit))
Orbital satellites 25 – 300 Mbps Global remote/rural coverage; weather-sensitive;
higher latency in GEO.

### 5. Web Browsers

- **Definition:** A Web Browser is a client-side application software program used to locate, request,
retrieve, parse, and display resources (HTML documents, CSS stylesheets, JavaScript code,
images, videos) hosted on the World Wide Web.
Step-by-Step Working Mechanism of a Web Browser:

- **1. URL Entry:** The user types a URL (or clicks a hyperlink) in the address bar.


- **2. DNS Resolution:** Browser checks local cache and queries a DNS server to resolve the domain

name into a numeric IP address.

- **3. Connection Establishment:** Opens a TCP connection (plus TLS handshake for HTTPS) to

the target Web Server's IP and port (80 or 443).

- **4. HTTP Request:** Sends a formatted HTTP request (typically GET) asking for the resource.


- **5. HTTP Response Receipt:** Receives HTML/CSS/JS/media payload from the server.


6. **Parsing & Rendering Pipeline:** Builds the DOM Tree (from HTML) and CSSOM (CSS Object Model) Tree (from CSS), merges them into a Render Tree, computes element geometry (Layout / Reflow), and draws pixels on screen (Painting).

- **7. Script Execution:** Executes embedded/linked JavaScript via the JS (JavaScript) Engine to handle

interactivity.
Seven Core Architectural Components of a Modern Web Browser:

- **1. User Interface (UI):** Address bar, back/forward/refresh buttons, tabs, and bookmarks—

everything except the main webpage viewport.

- **2. Browser Engine:** Coordinates actions between the UI and the Rendering Engine.


- **3. Rendering Engine:** Parses HTML and CSS and paints visual content on screen (e.g., Blink,

Gecko, WebKit).

- **4. Networking Layer:** Handles HTTP/HTTPS requests, DNS lookups, TLS encryption, and

response caching.

5. **JavaScript Interpreter (JS Engine):** Parses and JIT (Just-In-Time)-compiles JavaScript code (e.g., V8, SpiderMonkey).

- **6. UI Backend:** Draws native OS widgets (scrollbars, dropdowns, windows).


- **7. Data Persistence (Storage):** Manages client-side data—Cookies (small server-linked key-

value pairs for sessions), Browser Cache (stores static files locally to speed up repeat visits),
LocalStorage, and IndexedDB (Indexed Database API).
- **Unit-I:** Fundamentals of Web Technologies • B.Tech Exam-Ready Study Notes

---

#### 💻 Written Code Example & Layout: HTTP Request & Response Headers Demonstration

<!-- HTTP Request & Response Headers Demonstration -->
```html
<!-- HTTP GET Request Structure Example -->
GET /api/v1/students?dept=CSE HTTP/1.1
Host: university.edu
User-Agent: Mozilla/5.0 (Windows NT 10.0; Win64; x64)
Accept: application/json
Authorization: Bearer eyJhbGciOiJIUzI1Ni...

<!-- HTTP Response Headers Example -->
HTTP/1.1 200 OK
Content-Type: application/json; charset=utf-8
Content-Length: 256
Cache-Control: max-age=3600, public
Set-Cookie: session_id=xyz789; Secure; HttpOnly
```

**Visual Rendered Behavior:**
<div class='pdf-callout' style='background: #f0fdf4; border-left-color: #16a34a;'>🌐 <strong>Browser Output:</strong> Demonstrates standard client-server message format with protocol headers, authentication bearer tokens, and caching directives.</div>

> 📌 **IMPORTANT NOTES & EXAM HIGHLIGHTS:**
> 
- **HTTP is stateless: sessions and cookies maintain client continuity.**
- **HTTPS runs over TLS Port 443; plain HTTP runs over Port 80.**

> ⚠️ **MISTAKES TO AVOID:**
> 
- **Transmitting sensitive passwords via GET query string (use POST!).**
- **Confusing 401 Unauthorized (unauthenticated) with 403 Forbidden (unauthorized).**

---

<example level="easy" title="Easy: Breaking Down a Complete URL into Its 6 Components">
**Question:**
Deconstruct the following URL into its 6 standard structural components:
`https://portal.btech.edu.in:8443/results/sem2.html?roll=24CS105&mode=pdf#summary`

**Step-by-Step Solution:**
1. **Scheme (Protocol):** `https` (encrypted HTTP over TLS).
2. **Host / Domain:** `portal.btech.edu.in` (Subdomain `portal`, Second-Level Domain `btech`, TLD `.edu.in`).
3. **Port:** `8443` (explicit non-default TCP port; default HTTPS is `443`).
4. **Resource Path:** `/results/sem2.html` (file/route location on the server).
5. **Query String:** `roll=24CS105&mode=pdf` (two `key=value` pairs separated by `&`).
6. **Fragment:** `#summary` (client-side anchor target; never sent to the server in the HTTP request).

<div class="example-answer-box">
🎯 **Verified Result:** Scheme=`https`, Host=`portal.btech.edu.in`, Port=`8443`, Path=`/results/sem2.html`, Query=`roll=24CS105&mode=pdf`, Fragment=`#summary`.
</div>
</example>

<example level="medium" title="Medium: Constructing a Secure HTTP POST Request & Comparing 401 vs. 403">
**Question:**
A student logs into `university.edu` using a form.
1. Why must the browser send an **HTTP POST** request over **HTTPS (Port 443)** instead of **HTTP GET**?
2. Write the raw HTTP/1.1 request and a `401 Unauthorized` response, and explain how `401` differs from `403 Forbidden`.

**Step-by-Step Solution:**
1. **Why POST over HTTPS:**
   - `GET` appends credentials to the URL query string (`?user=...&pass=...`), exposing passwords in browser history, proxy logs, and shoulder-surfing. `POST` places credentials inside the **request body**, and **HTTPS** encrypts both headers and body via TLS on Port 443.
2. **Raw HTTP Exchange:**
```http
POST /api/login HTTP/1.1
Host: university.edu
Content-Type: application/x-www-form-urlencoded
Content-Length: 29

username=alice&pass=Secret123
```
```http
HTTP/1.1 401 Unauthorized
Content-Type: application/json
WWW-Authenticate: Bearer realm="university.edu"

{"error": "Invalid or missing credentials"}
```
3. **401 vs. 403:**
   - `401 Unauthorized` means **unauthenticated** (identity not verified; valid login/token required).
   - `403 Forbidden` means **authenticated but lacking permission** (server knows who you are, but denies access to the resource).

<div class="example-answer-box">
🎯 **Verified Result:** Use `POST` over HTTPS (Port 443) to hide and encrypt credentials; `401` = missing/invalid authentication, `403` = authenticated user lacks authorization.
</div>
</example>

<example level="hard" title="Hard: End-to-End Browser Rendering Pipeline & Fetch Error Handling">
**Question:**
Explain what happens inside the browser's **Rendering Engine** and **JS Engine** when a `fetch()` call receives JSON and updates the DOM, and write a robust `fetch()` snippet that properly distinguishes network failures from HTTP `401`/`403`/`404` responses (since `fetch()` does not reject on HTTP error status codes).

**Step-by-Step Solution:**
1. **Browser Pipeline Behavior:**
   - The **Networking Layer** resolves DNS, completes TCP/TLS, and receives the JSON payload.
   - The **JS Engine** (e.g., V8) parses JSON and mutates the **DOM Tree**.
   - The **Rendering Engine** (e.g., Blink) recalculates affected styles (**CSSOM**), updates the **Render Tree**, triggers **Layout (Reflow)** for changed geometry, and **Paints** the updated pixels.
2. **Robust Fetch Implementation:**
```javascript
async function fetchStudentProfile(token) {
  const statusEl = document.getElementById('outputArea');
  try {
    const res = await fetch('https://university.edu/api/v1/profile', {
      headers: {
        'Accept': 'application/json',
        'Authorization': `Bearer ${token}`
      }
    });

    if (res.status === 401) throw new Error('401: Please log in again.');
    if (res.status === 403) throw new Error('403: Access denied.');
    if (!res.ok) throw new Error(`HTTP Error: ${res.status}`);

    const profile = await res.json();
    statusEl.textContent = `Welcome, ${profile.name}`;
  } catch (err) {
    statusEl.textContent = err.message;
  }
}
```

<div class="example-answer-box">
🎯 **Verified Result:** Checking `res.ok` / `res.status` handles `401`/`403` HTTP errors explicitly before `res.json()`, and DOM mutation triggers Render Tree → Layout → Paint.
</div>
</example>

