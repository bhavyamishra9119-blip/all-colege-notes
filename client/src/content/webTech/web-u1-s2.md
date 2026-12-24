> 🟢 **EXAM WEIGHTAGE:** 24–28 Marks | Strictly Aligned with Official 2026–27 Curriculum

> 📊 **Table 3 (Continued): Additional Internet Application Domains**

| Application Domain | Key Internet-Powered Services | Core Benefits & Examples |
| :--- | :--- | :--- |
| **3. Education & E-Learning** | **MOOCs** (Massive Open Online Courses), **LMS** (Learning Management Systems), virtual labs, digital libraries | Remote lectures, open courseware, **IEEE** (Institute of Electrical and Electronics Engineers) / **ACM** (Association for Computing Machinery) research (**NPTEL** — National Programme on Technology Enhanced Learning, **SWAYAM** — Study Webs of Active-Learning for Young Aspiring Minds, Coursera) |
| **4. Banking & FinTech** | Net Banking, **UPI** (Unified Payments Interface), **NEFT** (National Electronic Funds Transfer) / **RTGS** (Real-Time Gross Settlement), mobile wallets, online stock trading | Instant cashless transfers, 24×7 account access, encrypted bill payments |
| **5. E-Governance & Public Services** | Tax filing, digital identity verification, online passports & certificates | Transparent citizen services, reduced paperwork (DigiLocker, Income Tax Portal, Passport Seva) |
| **6. Healthcare & Telemedicine** | Remote doctor consultations, **EHR** (Electronic Health Records), wearable IoT devices | Medical access in rural areas, digital diagnostics, online pharmacy delivery |
| **7. Entertainment & Media** | **OTT** (Over-The-Top) video/audio streaming, cloud gaming, live webcasts, podcasts | On-demand **HD** (High Definition) media delivery across devices (YouTube, Netflix, Spotify) |
| **8. Research, Cloud & File Sharing** | Cloud compute (**IaaS** — Infrastructure as a Service / **PaaS** — Platform as a Service / **SaaS** — Software as a Service), FTP/Git repositories, open datasets | Global scientific collaboration, distributed backups, scalable computing (GitHub, AWS, Google Drive) |

---

### 4. Requirements for Working with Internet and World Wide Web

- **Overview:** Accessing the Internet and WWW requires five coordinated building blocks: **Hardware**, **Software**, **ISP** (Internet Service Provider) connectivity, **Communication Protocols**, and **Addressing Systems** (IP, DNS, URL).

#### 4.1 Hardware Requirements

- **Client Computing Device:** Desktop **PC** (Personal Computer), laptop, tablet, or smartphone with a processor, **RAM** (Random Access Memory), and display.
- **NIC (Network Interface Card) / Wi-Fi Adapter:** Hardware circuit with a unique 48-bit physical **MAC** (Media Access Control) address that connects the device to wired Ethernet or wireless Wi-Fi.
- **Modem (Modulator–Demodulator):** Converts digital computer bits into analog or optical signals over telephone, coaxial, or fiber lines—and converts incoming signals back to digital data.
- **Router / Access Point:** Directs IP packets between a local network (**LAN** — Local Area Network) and the wider Internet (**WAN** — Wide Area Network), letting multiple devices share one connection.

#### 4.2 Software Requirements

- **OS (Operating System) with TCP/IP Stack:** Manages network adapters, sockets, and packet routing (Windows, Linux, macOS, Android, iOS).
- **Web Browser (Client Software):** Requests, parses, and displays web pages over HTTP/HTTPS (Chrome, Firefox, Edge, Safari).
- **Security Software:** Firewall and antivirus tools protecting against malware, phishing, and unauthorized access.

#### 4.3 Internet Service Provider (ISP) & Transmission Medium

- **Role of an ISP:** An organization (e.g., Jio, Airtel, BSNL, AT&T) that leases network bandwidth, assigns a public IP address to your router, and routes traffic onto the global Internet backbone.

#### 4.4 Core Communication Protocols & Addressing Systems

- **TCP/IP Suite:** **IP** (Internet Protocol) handles logical addressing and routing of packets; **TCP** (Transmission Control Protocol) guarantees reliable, ordered, error-checked delivery.
- **IP Address:** Unique numerical identifier assigned to each connected host:
  - **IPv4 (Internet Protocol version 4):** 32-bit dotted-decimal format (e.g., `192.168.1.10`), ~4.3 billion addresses.
  - **IPv6 (Internet Protocol version 6):** 128-bit hexadecimal format (e.g., `2001:0db8::1`), virtually inexhaustible.
- **DNS (Domain Name System):** The "phonebook of the Internet"—automatically translates human-friendly domain names (e.g., `www.google.com`) into numerical IP addresses (e.g., `142.250.190.4`).
- **URL (Uniform Resource Locator):** Structured address specifying the exact protocol, host, port, path, query string, and fragment of a web resource.

```mermaid
flowchart LR
    C["Client Device: OS, Browser, NIC"] --> R["Router and Modem: Signal and Packet Route"]
    R --> I["ISP Network: Fiber, 5G, or DSL"]
    I --> D["DNS and Backbone: Domain to IP Lookup"]
    D --> S["Web Server: Hosts Web Pages"]

    style C fill:#eff6ff,stroke:#2563eb,color:#1e3a8a
    style R fill:#ecfdf5,stroke:#16a34a,color:#14532d
    style I fill:#fef3c7,stroke:#d97706,color:#92400e
    style D fill:#faf5ff,stroke:#9333ea,color:#581c87
    style S fill:#fee2e2,stroke:#dc2626,color:#991b1b
```

```mermaid
flowchart LR
    U1["1. Scheme: https://"] --> U2["2. Host: www.btech.edu.in (Sub + SLD + TLD)"]
    U2 --> U3["3. Port: :443 (Optional)"]
    U3 --> U4["4. Path: /notes/wt.html"]
    U4 --> U5["5. Query: ?unit=1&v=2"]
    U5 --> U6["6. Fragment: #http"]

    style U1 fill:#dbeafe,stroke:#2563eb,color:#1e3a8a
    style U2 fill:#fef3c7,stroke:#d97706,color:#92400e
    style U3 fill:#fee2e2,stroke:#dc2626,color:#991b1b
    style U4 fill:#dcfce7,stroke:#16a34a,color:#14532d
    style U5 fill:#f3e8ff,stroke:#9333ea,color:#581c87
    style U6 fill:#ffedd5,stroke:#ea580c,color:#7c2d12
```

> 🖼️ **Figure 3: (Top) End-to-End Hardware, Software & ISP Connection Path; (Bottom) Structural Anatomy of a URL (`Sub` = Subdomain, `SLD` = Second-Level Domain, `TLD` = Top-Level Domain).**

> 📊 **Table 4A: Evolution of the Web — Web 1.0 vs. Web 2.0 vs. Web 3.0**

| Web Generation | Era / Timeline | Defining Characteristic & Paradigm | Underlying Technologies & Examples |
| :--- | :---: | :--- | :--- |
| **Web 1.0** | $1991 - 2004$ | **"Read-Only Web"**: Passive consumption of static pages | Pure HTML, basic CSS, CGI scripts (Personal homepages, Yahoo! Directory) |
| **Web 2.0** | $2004 - \text{Present}$ | **"Read-Write Interactive Web"**: Active user-generated content | AJAX, JavaScript, REST APIs, **SPA** (Single-Page Application) (YouTube, Wikipedia) |
| **Web 3.0** | Emerging Era | **"Read-Write-Execute Decentralized"**: Semantic understanding | Smart Contracts, Blockchain, AI, **IPFS** (InterPlanetary File System) (dApps, Solid pods) |

> 📊 **Table 4B: Static Web Pages vs. Dynamic Web Pages**

| Attribute | Static Web Pages | Dynamic Web Pages |
| :--- | :--- | :--- |
| **Page Content** | Pre-written and identical for every user | Generated in real-time per user query, session, and database |
| **Development Stack** | Simple HTML and CSS files | Backend scripts (Node.js, Python, **PHP** — Hypertext Preprocessor) + **SQL** (Structured Query Language) Database |
| **Server Workload** | Ultra-light (server directly streams static files) | Higher (requires query execution and template rendering) |
| **Loading Speed** | Extremely fast; easily cached on **CDN** (Content Delivery Network) edges | Slightly higher latency due to server-side computation |

> 📊 **Table 4C: Comparison of Internet Connectivity Technologies**

| Connection Type | Transmission Medium | Typical Speed Range | Key Characteristics |
| :--- | :--- | :--- | :--- |
| **Dial-Up (Legacy)** | Analog telephone line | Up to 56 **Kbps** (Kilobits per second) | Obsolete; ties up voice line; very high latency |
| **DSL (Digital Subscriber Line) / ADSL (Asymmetric DSL)** | Existing copper phone lines | 5–100 **Mbps** (Megabits per second) | Dedicated line to exchange; voice & data work simultaneously |
| **Cable Broadband** | Coaxial TV cables | 50–1,000 Mbps | High download speeds; bandwidth shared across neighborhood |
| **Fiber Optic (FTTH — Fiber to the Home)** | Glass fiber (light pulses) | 100 Mbps–10 **Gbps** (Gigabits per second) | Fastest, symmetrical upload/download, immune to **EM** (Electromagnetic) noise, low latency |
| **Mobile (4G LTE — Long-Term Evolution / 5G — Fifth-Generation)** | Cellular radio waves | 20 Mbps–2+ Gbps | Full mobility via cell towers; ultra-low latency on 5G |
| **Satellite (GEO — Geostationary Earth Orbit / LEO — Low Earth Orbit)** | Orbital satellites | 25–300 Mbps | Global remote/rural coverage; weather-sensitive; higher latency in GEO |

---

### 5. Web Browsers

- **Definition:** A **Web Browser** is a client-side software application that locates, requests, parses, and displays web resources (HTML, CSS, JavaScript, images, and videos).

#### 5.1 Step-by-Step Working Mechanism of a Web Browser

1. **URL Entry:** The user types a URL or clicks a hyperlink in the address bar.
2. **DNS Resolution:** The browser checks local cache and queries a DNS server to convert the domain name into a numeric IP address.
3. **Connection Establishment:** Opens a TCP connection (plus a **TLS** handshake for HTTPS) to the server's IP on Port 80 (HTTP) or Port 443 (HTTPS).
4. **HTTP Request:** Sends a formatted HTTP request (typically `GET`) asking for the resource.
5. **HTTP Response Receipt:** Receives the HTML, CSS, JavaScript, or media payload from the server.
6. **Parsing & Rendering Pipeline:** Builds the **DOM** (Document Object Model) Tree from HTML and **CSSOM** (CSS Object Model) Tree from CSS, merges them into a **Render Tree**, calculates geometry (**Layout / Reflow**), and draws pixels (**Painting**).
7. **Script Execution:** Runs JavaScript via the **JS** (JavaScript) Engine to enable interactive features.

#### 5.2 Seven Core Architectural Components of a Modern Web Browser

1. **User Interface (UI):** Address bar, back/forward/refresh buttons, tabs, and bookmarks—everything outside the main webpage viewport.
2. **Browser Engine:** Coordinates actions between the UI and the Rendering Engine.
3. **Rendering Engine:** Parses HTML and CSS and paints visual content on screen (e.g., Blink, Gecko, WebKit).
4. **Networking Layer:** Handles HTTP/HTTPS requests, DNS lookups, TLS encryption, and response caching.
5. **JavaScript Interpreter (JS Engine):** Parses and **JIT** (Just-In-Time)-compiles JavaScript code (e.g., V8, SpiderMonkey).
6. **UI Backend:** Draws native OS widgets such as scrollbars, dropdown menus, and dialog windows.
7. **Data Persistence (Storage):** Manages client-side data including **Cookies** (small session key–value pairs), **Browser Cache** (local static copies), **LocalStorage**, and **IndexedDB** (Indexed Database API).

---

#### 💻 Written Code Example & Layout: HTTP Request & Response Headers Demonstration

<!-- HTTP Request & Response Headers Demonstration -->
```http
# HTTP GET Request Structure Example
GET /api/v1/students?dept=CSE HTTP/1.1
Host: university.edu
User-Agent: Mozilla/5.0 (Windows NT 10.0; Win64; x64)
Accept: application/json
Authorization: Bearer eyJhbGciOiJIUzI1Ni...

# HTTP Response Headers Example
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
> - **HTTP is stateless: sessions and cookies maintain client continuity.**
> - **HTTPS runs over TLS Port 443; plain HTTP runs over Port 80.**

> ⚠️ **MISTAKES TO AVOID:**
>
> - **Transmitting sensitive passwords via GET query string (use POST!).**
> - **Confusing `401 Unauthorized` (unauthenticated) with `403 Forbidden` (unauthorized).**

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
