export default {
  "web-u1-s1": [
    {
      id: "web-u1-s1-q1",
      level: "easy",
      marks: "1M",
      q: "What does **TCP/IP** stand for, and which organization invented the **World Wide Web (WWW)**?",
      ans: "**Step 1:** Expand the core Internet protocol suite acronym: **TCP/IP** stands for **Transmission Control Protocol / Internet Protocol**.\n**Step 2:** Identify the origin of the WWW: The World Wide Web was invented by **Sir Tim Berners-Lee** in **1989** at **CERN** (European Organization for Nuclear Research, Geneva).\n**Final Answer:** TCP/IP = Transmission Control Protocol / Internet Protocol; WWW was invented by Sir Tim Berners-Lee at CERN (1989)."
    },
    {
      id: "web-u1-s1-q2",
      level: "easy",
      marks: "2M",
      q: "List the **three core technical pillars** of the World Wide Web (WWW).",
      ans: "**Step 1:** Identify the addressing, transport, and document-formatting technologies that make the Web work:\n1. **URL (Uniform Resource Locator):** Globally unique address specifying where a resource resides (e.g., `https://www.example.edu/notes/unit1.pdf`).\n2. **HTTP / HTTPS (Hypertext Transfer Protocol):** Application-layer request-response protocol governing how browsers and servers exchange documents.\n3. **HTML (HyperText Markup Language):** Standard markup language defining the structure and hyperlinks of web pages.\n**Final Answer:** The three pillars are **URL**, **HTTP/HTTPS**, and **HTML**."
    },
    {
      id: "web-u1-s1-q3",
      level: "easy",
      marks: "2M",
      q: "Define **Packet Switching** in the context of the Internet.",
      ans: "**Step 1:** Explain how data is split for transmission over the Internet.\nIn packet switching, large messages/files are broken into small chunks called **packets** before transmission.\n**Step 2:** Explain routing and reassembly.\nEach packet carries source and destination IP addresses and travels independently across redundant physical links (fiber-optic cables, routers, satellites) to be reassembled in the correct order at the destination.\n**Final Answer:** Packet switching is the method of dividing data into small packets that are routed independently across the decentralized Internet and reassembled at the receiver."
    },
    {
      id: "web-u1-s1-q4",
      level: "easy",
      marks: "1M",
      q: "Which governing body maintains Web standards like HTML and CSS, and which bodies govern Internet protocols and domain names?",
      ans: "**Step 1:** Identify the Web standards body: **W3C (World Wide Web Consortium)** governs HTML, CSS, and Web standards.\n**Step 2:** Identify the Internet infrastructure bodies: **IETF** (Internet Engineering Task Force) governs protocols like TCP/IP, **ICANN** manages domain names and IP addresses, and **ISOC** (Internet Society) oversees policy/coordination.\n**Final Answer:** **W3C** governs WWW standards; **IETF**, **ICANN**, and **ISOC** govern the Internet."
    },
    {
      id: "web-u1-s1-q5",
      level: "medium",
      marks: "4M",
      q: "Differentiate between the **Internet** and the **World Wide Web (WWW)** across at least **four** key parameters.",
      ans: "**Step 1:** Compare both technologies side by side:\n1. **Fundamental Nature:** The Internet is a global physical hardware & networking infrastructure (\"network of networks\"), whereas the WWW is a high-level software information service running on top of the Internet.\n2. **Core Protocols:** The Internet uses **TCP, IP, UDP, BGP, ICMP**; the WWW uses **HTTP/HTTPS** (built on top of TCP/IP).\n3. **Addressing System:** The Internet uses **IP Addresses** (e.g., `192.168.1.1`); the WWW uses **URLs** (e.g., `https://example.com`).\n4. **Origin & Dependency:** The Internet began with **ARPANET (1969)** and can exist without the Web (supporting Email, FTP, SSH), whereas the WWW was invented by **Tim Berners-Lee (1989)** and strictly requires the Internet to operate.\n**Final Answer:** The Internet is the underlying physical TCP/IP network, while the WWW is a hypertext application service operating over it."
    },
    {
      id: "web-u1-s1-q6",
      level: "medium",
      marks: "4M",
      q: "Name **four** major services that run over the Internet besides the World Wide Web, along with their primary protocols.",
      ans: "**Step 1:** Recall that the Internet is a general-purpose highway supporting many independent application services:\n1. **Email:** Uses **SMTP** (outgoing) and **IMAP / POP3** (retrieving mail).\n2. **File Transfer:** Uses **FTP / SFTP** to upload and download files between hosts.\n3. **Remote Login:** Uses **SSH (Secure Shell)** for encrypted command-line access to remote servers.\n4. **Voice/Video Calling (VoIP):** Uses real-time IP transport protocols for internet telephony and video conferencing.\n**Final Answer:** Email (`SMTP/IMAP/POP3`), File Transfer (`FTP/SFTP`), Remote Login (`SSH`), and VoIP."
    },
    {
      id: "web-u1-s1-q7",
      level: "medium",
      marks: "2M",
      q: "Why is the analogy *\"the Internet is the highway system, and the WWW is the delivery trucks\"* technically accurate?",
      ans: "**Step 1:** Map the physical layer to the highway.\nJust as asphalt highways, bridges, and traffic rules connect cities physically, the Internet's routers, fiber-optic cables, and TCP/IP rules connect computers worldwide.\n**Step 2:** Map the service layer to the trucks.\nJust as delivery trucks carry packages over the highways alongside cars and buses, the WWW (carrying HTML/hypermedia via HTTP) is just one major service traveling over the Internet alongside Email, FTP, and SSH.\n**Final Answer:** Because the Internet provides the physical and transport infrastructure, while the WWW is one application service utilizing that infrastructure."
    },
    {
      id: "web-u1-s1-q8",
      level: "medium",
      marks: "4M",
      q: "Trace the early historical timeline of the Internet and WWW from **1969 to 1994**, highlighting **four** landmark events.",
      ans: "**Step 1:** List the chronological milestones:\n1. **1969 — ARPANET:** U.S. DoD connected four university computers (UCLA, Stanford, UCSB, Utah) using packet switching.\n2. **1974–1983 — TCP/IP & DNS:** Vint Cerf and Bob Kahn designed TCP/IP; ARPANET adopted TCP/IP on Jan 1, 1983 (birthday of the modern Internet), and Paul Mockapetris introduced DNS in 1983.\n3. **1989–1991 — Birth of WWW:** Tim Berners-Lee wrote *\"Information Management: A Proposal\"* at CERN (1989), built the first browser (*WorldWideWeb*/Nexus) and server (`CERN httpd`), and published `info.cern.ch` (Aug 1991).\n4. **1993–1994 — Mosaic & W3C:** CERN made WWW royalty-free (1993); NCSA Mosaic popularized graphical browsing (1993); Tim Berners-Lee founded W3C at MIT (1994).\n**Final Answer:** 1969 (ARPANET) $\\rightarrow$ 1983 (TCP/IP & DNS) $\\rightarrow$ 1989–1991 (WWW at CERN) $\\rightarrow$ 1993–1994 (Mosaic & W3C)."
    },
    {
      id: "web-u1-s1-q9",
      level: "hard",
      marks: "6M",
      q: "Explain the complete **Client-Server Web Architecture & Data Flow** when a user requests a dynamic webpage, including the roles of DNS, Web Server, Application Logic, and Database.",
      ans: "**Step 1 — Client Initiation:** The user enters a URL in the **Web Client (Browser)** (e.g., Chrome/Edge).\n**Step 2 — Network & DNS Lookup:** The request traverses the **Internet (DNS + TCP/IP)**, resolving the domain name into the server's IP address and establishing a TCP connection.\n**Step 3 — HTTP Request:** The browser sends an **HTTP GET / POST Request** to the **Web Server** (e.g., Apache or Nginx).\n**Step 4 — Server Routing & Database Query:** For dynamic requests, the Web Server delegates business logic routing to a backend runtime (Node.js, Python, Java, PHP), which queries the **Database** (MySQL/PostgreSQL) for live data.\n**Step 5 — HTTP Response & Rendering:** The Web Server returns an **HTTP 200 OK Response** containing HTML/JSON, and the browser renders the HTML, CSS, and JavaScript on screen.\n**Final Answer:** Client $\\xrightarrow{\\text{DNS + TCP/IP}}$ HTTP Request $\\rightarrow$ Web Server + App Logic $\\leftrightarrow$ Database $\\rightarrow$ HTTP 200 OK (HTML/JSON) $\\rightarrow$ Browser Render."
    },
    {
      id: "web-u1-s1-q10",
      level: "hard",
      marks: "4M",
      q: "Why is the Internet described as a **decentralized infrastructure**, and how does this property improve fault tolerance?",
      ans: "**Step 1 — No Central Control:** No single government, corporation, or central computer owns or controls the entire Internet.\n**Step 2 — Mesh of Redundant Links:** Networks are interconnected via multiple autonomous routers, undersea fiber-optic cables, cellular towers, and satellites.\n**Step 3 — Dynamic Packet Rerouting:** Because data is split into packets using TCP/IP, if one router or cable fails, neighboring routers dynamically reroute subsequent packets along alternate paths.\n**Final Answer:** Decentralization eliminates single points of failure; redundant paths and dynamic packet switching keep communication alive even when individual links fail."
    }
  ],
  "web-u1-s2": [
    {
      id: "web-u1-s2-q1",
      level: "easy",
      marks: "2M",
      q: "What is the role of a **Modem** versus a **Router** in connecting a home device to the Internet?",
      ans: "**Step 1 — Modem (Modulator-Demodulator):** Converts digital computer signals into analog/optical signals for transmission over telephone, coaxial, or fiber lines, and demodulates incoming signals back to digital bits.\n**Step 2 — Router / Access Point:** Directs IP packets between the local network (LAN) and the wider Internet (WAN), enabling multiple devices to share one connection via Wi-Fi or Ethernet.\n**Final Answer:** A modem translates signals between the ISP line and digital format; a router distributes and routes IP packets among local devices."
    },
    {
      id: "web-u1-s2-q2",
      level: "easy",
      marks: "1M",
      q: "How many bits are in an **IPv4** address versus an **IPv6** address?",
      ans: "**Step 1:** Recall IPv4 format: **32-bit** address written in dotted-decimal notation (e.g., `192.168.1.10`), providing $\\approx 4.3 \\times 10^9$ addresses.\n**Step 2:** Recall IPv6 format: **128-bit** address written in hexadecimal notation (e.g., `2001:0db8::1`), providing a virtually inexhaustible address space.\n**Final Answer:** IPv4 uses **32 bits**; IPv6 uses **128 bits**."
    },
    {
      id: "web-u1-s2-q3",
      level: "easy",
      marks: "2M",
      q: "What is an **ISP**, and what three primary functions does it perform for an end user?",
      ans: "**Step 1 — Definition:** An **ISP (Internet Service Provider)** is an organization (e.g., Jio, Airtel, BSNL, AT&T) that provides individuals and organizations access to the Internet.\n**Step 2 — Core Functions:**\n1. Leases network bandwidth over fiber, DSL, cable, or 4G/5G.\n2. Assigns an IP address to the user's router.\n3. Routes user traffic onto the global Internet backbone.\n**Final Answer:** An ISP provides bandwidth, assigns an IP address, and routes traffic to the global Internet backbone."
    },
    {
      id: "web-u1-s2-q4",
      level: "easy",
      marks: "2M",
      q: "Break down the six components of the URL: `https://www.btech.edu.in:443/notes/wt.html?unit=1&v=2#http`.",
      ans: "**Step 1:** Parse each segment from left to right:\n1. **Scheme (Protocol):** `https://`\n2. **Host / Domain:** `www.btech.edu.in`\n3. **Port:** `:443`\n4. **Resource Path:** `/notes/wt.html`\n5. **Query String:** `?unit=1&v=2`\n6. **Fragment (Anchor):** `#http`\n**Final Answer:** Scheme = `https`, Host = `www.btech.edu.in`, Port = `443`, Path = `/notes/wt.html`, Query = `unit=1&v=2`, Fragment = `http`."
    },
    {
      id: "web-u1-s2-q5",
      level: "medium",
      marks: "4M",
      q: "Compare **Web 1.0**, **Web 2.0**, and **Web 3.0** across era, interaction paradigm, technologies, and examples.",
      ans: "**Step 1 — Web 1.0 (1991–2004):** \"Read-Only Web\" — passive consumption of static content; built with pure HTML, basic CSS, and CGI scripts (e.g., early personal homepages, Yahoo! Directory).\n**Step 2 — Web 2.0 (2004–Present):** \"Read-Write Interactive Web\" — active user-generated content and collaboration; built with AJAX, JavaScript, REST APIs, and SPAs (e.g., YouTube, Wikipedia, Facebook).\n**Step 3 — Web 3.0 (Emerging Era):** \"Read-Write-Execute Decentralized Web\" — semantic data and decentralization; built with Smart Contracts, Blockchain, AI, and IPFS (e.g., dApps, Solid pods).\n**Final Answer:** Web 1.0 is static read-only, Web 2.0 is interactive/social read-write, and Web 3.0 is decentralized/semantic read-write-execute."
    },
    {
      id: "web-u1-s2-q6",
      level: "medium",
      marks: "4M",
      q: "Compare **Dial-Up**, **DSL/ADSL**, **Cable Broadband**, and **Fiber Optic (FTTH)** connectivity technologies.",
      ans: "**Step 1 — Dial-Up (Legacy):** Uses analog telephone lines, max speed $\\le 56\\text{ Kbps}$, ties up voice line, very high latency.\n**Step 2 — DSL / ADSL:** Uses existing copper phone lines, typical speed $5 - 100\\text{ Mbps}$, voice and data work simultaneously.\n**Step 3 — Cable Broadband:** Uses coaxial TV cables, typical speed $50 - 1{,}000\\text{ Mbps}$, bandwidth is shared among the neighborhood.\n**Step 4 — Fiber Optic (FTTH):** Uses glass fiber light pulses, typical speed $100\\text{ Mbps} - 10\\text{ Gbps}$, symmetrical upload/download, immune to electromagnetic noise, lowest latency.\n**Final Answer:** Fiber Optic (FTTH) offers the highest speed ($100\\text{ Mbps}-10\\text{ Gbps}$), lowest latency, and immunity to EM interference compared to copper/coaxial alternatives."
    },
    {
      id: "web-u1-s2-q7",
      level: "medium",
      marks: "4M",
      q: "List and explain **four** major application domains of the Internet with real-world examples.",
      ans: "**Step 1:** Identify four distinct domains and their services:\n1. **Education & E-Learning:** MOOCs, LMS, virtual labs, digital libraries (e.g., NPTEL, SWAYAM, Coursera).\n2. **Banking & FinTech:** Net Banking, UPI, NEFT/RTGS, mobile wallets for 24x7 cashless transfers.\n3. **E-Governance & Public Services:** Online tax filing, digital identity verification, passports (e.g., DigiLocker, Passport Seva).\n4. **Healthcare & Telemedicine:** Remote consultations, Electronic Health Records (EHR), wearable IoT monitoring.\n**Final Answer:** Education (NPTEL), Banking/FinTech (UPI), E-Governance (DigiLocker), and Healthcare (Telemedicine/EHR)."
    },
    {
      id: "web-u1-s2-q8",
      level: "medium",
      marks: "2M",
      q: "What are the **five essential requirements** (categories) needed to work with the Internet and WWW?",
      ans: "**Step 1:** Recall the coordinated stack of components:\n1. **Hardware:** Client device, NIC/Wi-Fi adapter (with 48-bit MAC address), Modem, Router.\n2. **Software:** OS with TCP/IP stack, Web Browser, Security software (firewall/antivirus).\n3. **ISP & Transmission Medium:** Connectivity provider (fiber/5G/DSL).\n4. **Communication Protocols:** TCP/IP suite, HTTP/HTTPS.\n5. **Addressing Systems:** IP Address, DNS, and URL.\n**Final Answer:** Hardware, Software, ISP/Transmission Medium, Communication Protocols, and Addressing Systems."
    },
    {
      id: "web-u1-s2-q9",
      level: "hard",
      marks: "6M",
      q: "Distinguish between **Static Web Pages** and **Dynamic Web Pages** on four technical parameters, and trace why static pages load faster.",
      ans: "**Step 1 — Comparison Matrix:**\n1. **Page Content:** Static pages are pre-written and identical for every visitor; dynamic pages are generated in real time based on user query, session, and database.\n2. **Technologies:** Static uses HTML and CSS (plus optional client JS); dynamic adds backend scripts (Node.js, Python, PHP) and a Database (SQL/NoSQL).\n3. **Server Workload:** Static is ultra-light (direct file streaming); dynamic requires query execution, rendering, and compilation.\n4. **Loading Speed:** Static is extremely fast and easily cached on CDN edges; dynamic has higher latency due to server-side computation.\n**Step 2 — Speed Reason:** Static servers simply read a pre-built file from disk or edge cache and stream it immediately, skipping database connections and template rendering.\n**Final Answer:** Static pages bypass backend computation and database queries, allowing instant file serving and CDN edge caching."
    },
    {
      id: "web-u1-s2-q10",
      level: "hard",
      marks: "4M",
      q: "Explain the roles of **NIC (with MAC address)**, **TCP/IP**, and **DNS** together in establishing a connection from a laptop to `www.google.com`.",
      ans: "**Step 1 — Physical Link (NIC):** The laptop's **Network Interface Card (NIC)** or Wi-Fi adapter (identified by a unique 48-bit physical MAC address) transmits frames over Ethernet/Wi-Fi to the router.\n**Step 2 — Name Resolution (DNS):** Before connecting, **DNS** translates the human-readable domain `www.google.com` into a numerical IP address (e.g., `142.250.190.4`).\n**Step 3 — Logical Routing & Reliability (TCP/IP):** **IP** handles logical addressing and packet routing across networks, while **TCP** establishes a reliable, ordered, error-checked byte stream to the target server.\n**Final Answer:** NIC handles physical transmission, DNS resolves the domain to an IP, and TCP/IP guarantees reliable packet routing and delivery."
    }
  ],
  "web-u1-s3": [
    {
      id: "web-u1-s3-q1",
      level: "easy",
      marks: "2M",
      q: "Match the following web browsers to their **Rendering Engine** and **JavaScript Engine**: Google Chrome, Mozilla Firefox, Apple Safari, Microsoft Edge.",
      ans: "**Step 1:** Recall the browser engine table:\n- **Google Chrome:** Rendering = **Blink**, JS Engine = **V8**\n- **Mozilla Firefox:** Rendering = **Gecko**, JS Engine = **SpiderMonkey**\n- **Apple Safari:** Rendering = **WebKit**, JS Engine = **JavaScriptCore (Nitro)**\n- **Microsoft Edge:** Rendering = **Blink** (Chromium-based), JS Engine = **V8**\n**Final Answer:** Chrome/Edge use Blink + V8; Firefox uses Gecko + SpiderMonkey; Safari uses WebKit + JavaScriptCore."
    },
    {
      id: "web-u1-s3-q2",
      level: "easy",
      marks: "1M",
      q: "What are the default TCP ports for **HTTP** and **HTTPS**?",
      ans: "**Step 1:** Recall standard well-known port numbers.\n- **HTTP** listens on **TCP Port 80**.\n- **HTTPS** listens on **TCP Port 443**.\n**Final Answer:** HTTP = Port **80**; HTTPS = Port **443**."
    },
    {
      id: "web-u1-s3-q3",
      level: "easy",
      marks: "2M",
      q: "List the **six internal architectural components** of a modern Web Browser.",
      ans: "**Step 1:** Enumerate the browser subsystems:\n1. **User Interface (UI):** Address bar, tabs, back/forward buttons.\n2. **Browser Engine:** Coordinates actions between UI and Rendering Engine.\n3. **Rendering Engine:** Parses HTML/CSS and paints pixels.\n4. **Networking:** Handles HTTP/HTTPS, TLS, and DNS requests.\n5. **JavaScript Engine:** Executes JS code (e.g., V8, SpiderMonkey).\n6. **UI Backend & Data Storage:** Draws basic widgets and manages cookies/cache/localStorage.\n**Final Answer:** UI, Browser Engine, Rendering Engine, Networking, JS Engine, and UI/Data Storage."
    },
    {
      id: "web-u1-s3-q4",
      level: "easy",
      marks: "2M",
      q: "What is **Virtual Hosting** on a Web Server, and which HTTP header makes it possible?",
      ans: "**Step 1 — Definition:** Virtual hosting allows a single physical web server (e.g., one Apache or Nginx instance) to host dozens of independent domain names (such as `siteA.com` and `siteB.com`).\n**Step 2 — Mechanism:** The server inspects the **HTTP `Host` header** in each incoming request to route it to the correct website directory.\n**Final Answer:** Virtual hosting hosts multiple domains on one server using the HTTP `Host` request header."
    },
    {
      id: "web-u1-s3-q5",
      level: "medium",
      marks: "4M",
      q: "Trace the **Browser Critical Rendering Path** from receiving HTML and CSS bytes to painting pixels on the screen.",
      ans: "**Step 1 — Parse HTML:** The rendering engine parses HTML tags into the **DOM (Document Object Model)** tree.\n**Step 2 — Parse CSS:** It parses CSS rules into the **CSSOM (CSS Object Model)** tree.\n**Step 3 — Render Tree:** DOM and CSSOM are combined into a **Render Tree** containing only visible nodes with their computed styles.\n**Step 4 — Layout (Reflow):** Exact box coordinates `(x, y)` and dimensions `(width, height)` are calculated.\n**Step 5 — Paint & Composite:** Pixels are rasterized (painted) and composited onto the screen.\n**Final Answer:** HTML $\\rightarrow$ DOM + CSS $\\rightarrow$ CSSOM $\\rightarrow$ Render Tree $\\rightarrow$ Layout $\\rightarrow$ Paint $\\rightarrow$ Composite."
    },
    {
      id: "web-u1-s3-q6",
      level: "medium",
      marks: "4M",
      q: "Compare **HTTP** and **HTTPS** across Default Port, Security Layer, Data Encryption, and Digital Certificate.",
      ans: "**Step 1:** Compare the four parameters:\n1. **Default Port:** HTTP uses **Port 80**; HTTPS uses **Port 443**.\n2. **Security Layer:** HTTP is unencrypted plaintext (vulnerable to sniffing); HTTPS uses a **TLS/SSL cryptographic handshake**.\n3. **Data Encryption:** HTTP has none; HTTPS uses **Asymmetric Public Key (RSA/ECC)** for handshake + **Symmetric AES** for session data.\n4. **Digital Certificate:** HTTP requires no certificate; HTTPS requires an **X.509 SSL/TLS Certificate** issued by a Certificate Authority (CA).\n**Final Answer:** HTTPS secures HTTP over Port 443 using TLS/SSL encryption and CA-issued X.509 certificates."
    },
    {
      id: "web-u1-s3-q7",
      level: "medium",
      marks: "4M",
      q: "Describe the **five core functions** performed by a Web Server.",
      ans: "**Step 1:** List the core server responsibilities:\n1. **Request Listening & Routing:** Accepts concurrent connections on Port 80/443 and maps URLs to files or scripts.\n2. **Static & Dynamic Content Serving:** Serves files directly from disk or delegates dynamic requests to an application server/DB.\n3. **Security & Access Control:** Enforces TLS encryption, authentication, and directory permissions.\n4. **Virtual Hosting:** Serves multiple domains from one machine via the `Host` header.\n5. **Logging & Bandwidth Management:** Records access logs, applies Gzip/Brotli compression, and acts as a reverse proxy/load balancer.\n**Final Answer:** Request routing, static/dynamic serving, TLS/access security, virtual hosting, and logging/compression."
    },
    {
      id: "web-u1-s3-q8",
      level: "medium",
      marks: "2M",
      q: "How does a **Static Web Server** differ from a **Dynamic Web Server** in architecture?",
      ans: "**Step 1 — Static Web Server:** Consists only of HTTP server software + file system. It sends stored files (`.html`, `.css`, `.png`, `.pdf`) identically as-is to every user.\n**Step 2 — Dynamic Web Server:** Combines the HTTP server with an **Application Server** (PHP, Node.js, Python/Django, Java) and a **Database** (MySQL/PostgreSQL) to generate customized HTML/JSON on the fly.\n**Final Answer:** A static server streams stored files directly; a dynamic server adds an app server and database to build personalized responses."
    },
    {
      id: "web-u1-s3-q9",
      level: "hard",
      marks: "6M",
      q: "Trace the complete **5-Step Browser HTTP Navigation Lifecycle** when a user enters `https://example.com/index.html`.",
      ans: "**Step 1 — DNS Resolution Hierarchy:** Browser checks Browser Cache $\\rightarrow$ OS Hosts Cache $\\rightarrow$ Router Cache $\\rightarrow$ ISP Recursive Resolver $\\rightarrow$ Authoritative DNS to obtain the IP address.\n**Step 2 — TCP 3-Way Handshake + TLS:** Client sends `SYN`, server replies `SYN-ACK`, client sends `ACK`, followed by the TLS cryptographic handshake on Port 443.\n**Step 3 — HTTP Request:** Client issues `GET /index.html HTTP/1.1` with `Host: example.com` and `User-Agent` headers.\n**Step 4 — Server Response:** Server processes the request and returns `HTTP/1.1 200 OK` with `Content-Type: text/html; charset=UTF-8` and the HTML body.\n**Step 5 — Critical Rendering Path:** Browser builds DOM and CSSOM, forms the Render Tree, computes Layout, and Paints/Composites pixels to screen.\n**Final Answer:** DNS Lookup $\\rightarrow$ TCP + TLS Handshake $\\rightarrow$ HTTP Request $\\rightarrow$ HTTP 200 OK Response $\\rightarrow$ DOM/CSSOM/Render/Paint."
    },
    {
      id: "web-u1-s3-q10",
      level: "hard",
      marks: "4M",
      q: "Give **two** widely used Web Server software platforms and explain their architectural strengths.",
      ans: "**Step 1 — Apache HTTP Server:** Developed by the Apache Software Foundation (Open Source); known for being highly modular (`.htaccess`, `mod_rewrite`), cross-platform, and flexible for shared hosting.\n**Step 2 — Nginx (Engine-X):** Event-driven, asynchronous architecture designed for high concurrency, fast static file serving, reverse proxying, and load balancing with low memory footprint.\n**Final Answer:** Apache HTTP Server (modular `.htaccess`, cross-platform) and Nginx (event-driven high concurrency, reverse proxy/load balancer)."
    }
  ],
  "web-u1-s4": [
    {
      id: "web-u1-s4-q1",
      level: "easy",
      marks: "2M",
      q: "Write the exact **5-tier hierarchical DNS resolution pipeline** in order.",
      ans: "**Step 1:** Trace from local client caches up to the authoritative source:\n1. **Local Cache** (Browser / OS Hosts / Router Cache)\n2. **Recursive DNS Resolver** (ISP or `8.8.8.8`)\n3. **Root Nameserver** (`.`)\n4. **TLD Nameserver** (`.com`, `.edu`, `.in`)\n5. **Authoritative Nameserver** (returns the final IP address to the browser)\n**Final Answer:** Local Cache $\\rightarrow$ Recursive Resolver $\\rightarrow$ Root (`.`) $\\rightarrow$ TLD (`.com`/`.edu`) $\\rightarrow$ Authoritative Nameserver."
    },
    {
      id: "web-u1-s4-q2",
      level: "easy",
      marks: "2M",
      q: "Match the HTTP status codes `201`, `304`, `404`, and `503` to their exact meanings.",
      ans: "**Step 1:** Classify each code by its leading digit and meaning:\n- `201 Created`: Success — server created a new resource (typically after `POST`).\n- `304 Not Modified`: Redirection/Cache — resource unchanged; browser reuses cached copy.\n- `404 Not Found`: Client Error — requested URL does not exist on the server.\n- `503 Service Unavailable`: Server Error — server is temporarily overloaded or under maintenance.\n**Final Answer:** `201` = Created, `304` = Not Modified, `404` = Not Found, `503` = Service Unavailable."
    },
    {
      id: "web-u1-s4-q3",
      level: "easy",
      marks: "2M",
      q: "What is the difference between the HTTP **`HEAD`** method and the HTTP **`GET`** method?",
      ans: "**Step 1:** Compare response payloads:\n- `GET` requests a resource and returns both **HTTP headers and the response body**.\n- `HEAD` is identical to `GET` in request semantics, except the server returns **headers only (no body)**.\n**Step 2:** State use case: `HEAD` quickly checks file existence, `Content-Length`, or `Last-Modified` timestamp without downloading large files.\n**Final Answer:** `GET` returns headers + body; `HEAD` returns headers only (useful for metadata/existence checks)."
    },
    {
      id: "web-u1-s4-q4",
      level: "easy",
      marks: "2M",
      q: "Write a Google search query using Boolean/advanced operators to find **PDF** notes on **HTTP** hosted strictly on `nptel.ac.in`, excluding **IIS**.",
      ans: "**Step 1:** Apply the required search operators:\n- Restrict domain: `site:nptel.ac.in`\n- Restrict file extension: `filetype:pdf`\n- Exclude term: `-IIS`\n- Required topic: `HTTP notes`\n**Final Answer:** `site:nptel.ac.in HTTP notes filetype:pdf -IIS`"
    },
    {
      id: "web-u1-s4-q5",
      level: "medium",
      marks: "4M",
      q: "Explain the **three core operational stages** of a Web Search Engine.",
      ans: "**Step 1 — Crawling (Spiders/Bots):** Automated crawlers start from seed URLs, download HTML pages, and recursively follow hyperlinks while respecting each site's `robots.txt` rules.\n**Step 2 — Indexing (Inverted Index):** The indexer parses HTML, removes stop words (`the`, `is`, `of`), stems keywords, and builds an **Inverted Index** mapping each keyword to matching URLs and positions.\n**Step 3 — Query Processing & Ranking:** On a user query, the retrieval engine looks up the inverted index and sorts results by relevance, hyperlink authority (e.g., PageRank), freshness, and page quality.\n**Final Answer:** Stage 1: Crawling $\\rightarrow$ Stage 2: Indexing (Inverted Index) $\\rightarrow$ Stage 3: Query Processing & Ranking."
    },
    {
      id: "web-u1-s4-q6",
      level: "medium",
      marks: "4M",
      q: "Compare **HTTP/1.0**, **HTTP/1.1**, **HTTP/2**, and **HTTP/3** in terms of connection and multiplexing behavior.",
      ans: "**Step 1 — HTTP/1.0 (1996):** Non-persistent TCP connections (1 new TCP connection per resource — high latency).\n**Step 2 — HTTP/1.1 (1997):** Persistent connections (`Keep-Alive`), `Host` header for virtual hosting, chunked transfers, and caching controls.\n**Step 3 — HTTP/2 (2015):** Binary framing, **multiplexing** (multiple concurrent requests over one TCP connection), and HPACK header compression.\n**Step 4 — HTTP/3 (2022):** Replaces TCP with **QUIC over UDP**, eliminating TCP head-of-line blocking and speeding up mobile handshakes.\n**Final Answer:** Evolved from single-use TCP (1.0) $\\rightarrow$ Keep-Alive (1.1) $\\rightarrow$ binary multiplexed TCP (2) $\\rightarrow$ QUIC over UDP (3)."
    },
    {
      id: "web-u1-s4-q7",
      level: "medium",
      marks: "4M",
      q: "Explain **Web-Casting** and distinguish between **Pull Technology** and **Push Technology** with examples.",
      ans: "**Step 1 — Definition:** Web-Casting is broadcasting live or pre-recorded digital media/updates over the Internet simultaneously to many dispersed receivers.\n**Step 2 — Pull vs. Push:**\n- **Pull Technology:** Client initiates every request when the user clicks a link or refreshes (e.g., standard HTTP `GET` browsing).\n- **Push Technology:** After a one-time subscription, the server automatically pushes real-time updates or streams to clients without manual reloads (e.g., live webinars, stock tickers, WebSockets, Server-Sent Events).\n**Final Answer:** Pull is client-initiated on demand; Push is server-initiated automatic delivery after subscription."
    },
    {
      id: "web-u1-s4-q8",
      level: "medium",
      marks: "2M",
      q: "Compare **Unicast Streaming** and **IP Multicast Streaming** in Web-Casting.",
      ans: "**Step 1 — Unicast Streaming:** Server sends a separate dedicated stream to each viewer. Universally supported over HTTP/HLS/DASH, though server bandwidth scales linearly with audience size (mitigated by CDNs).\n**Step 2 — IP Multicast Streaming:** Server sends a single stream that routers replicate only at branching points for subscribed receivers, saving backbone bandwidth (common in campus/enterprise IPTV).\n**Final Answer:** Unicast sends 1 stream per viewer (CDN-friendly); IP Multicast replicates 1 shared stream at routers."
    },
    {
      id: "web-u1-s4-q9",
      level: "hard",
      marks: "6M",
      q: "Given a URL `https://sub.example.com:8080/path/page.html?user=alice&id=101#section2`, explain what happens when you parse it in JavaScript using the native `URL` API, and state two security/encoding rules for query parameters and hash fragments.",
      ans: "**Step 1 — Native URL API Parsing:**\n```js\nconst currentUrl = new URL(window.location.href);\nconst userId = currentUrl.searchParams.get('id'); // \"101\"\nconst section = currentUrl.hash; // \"#section2\"\n```\n**Step 2 — Key Structural Rules:**\n- Query parameters (`?key=val`) are separated by `&` and sent to the server.\n- Hash fragments (`#section2`) navigate client-side without triggering a new server request.\n**Step 3 — Security & Encoding Rules:**\n1. Never expose API secret keys or passwords in query parameters (they appear in browser history and server logs).\n2. Always encode user-supplied query values using `encodeURIComponent()` to safely handle spaces and special symbols.\n**Final Answer:** `searchParams.get('id')` returns `'101'`, `hash` returns `'#section2'`; never put secrets in query strings and always use `encodeURIComponent()`."
    },
    {
      id: "web-u1-s4-q10",
      level: "hard",
      marks: "4M",
      q: "Differentiate among **Crawler-Based Search Engines**, **Web Directories**, and **Meta-Search Engines**.",
      ans: "**Step 1 — Crawler-Based (e.g., Google, Bing):** Automatically crawl and index billions of pages via software bots; broadest coverage.\n**Step 2 — Web Directories (e.g., Curlie / early Yahoo Directory):** Websites are manually reviewed and organized into hierarchical topic trees by human editors; smaller but curated.\n**Step 3 — Meta-Search Engines (e.g., Dogpile, Startpage, SearX):** Maintain no massive index of their own; forward queries simultaneously to multiple search engines and aggregate/deduplicate results.\n**Final Answer:** Crawlers index automatically via bots, Directories are human-curated catalogs, and Meta-Search engines aggregate results from other engines."
    }
  ],
  "web-u1-s5": [
    {
      id: "web-u1-s5-q1",
      level: "easy",
      marks: "2M",
      q: "State the full forms and default port numbers of **DNS**, **FTP**, **SMTP**, and **SSH**.",
      ans: "**Step 1:** List each protocol, full form, and port:\n- **DNS** (Domain Name System): **Port 53** (UDP/TCP)\n- **FTP** (File Transfer Protocol): **Ports 20 / 21** (TCP)\n- **SMTP** (Simple Mail Transfer Protocol): **Ports 25 / 587** (TCP)\n- **SSH** (Secure Shell): **Port 22** (TCP)\n**Final Answer:** DNS = 53, FTP = 20/21, SMTP = 25/587, SSH = 22."
    },
    {
      id: "web-u1-s5-q2",
      level: "easy",
      marks: "1M",
      q: "Why is it incorrect to call **HTTP** a \"stateful\" protocol even though websites support user logins?",
      ans: "**Step 1:** State the protocol property: HTTP itself is strictly **stateless** — each request is independent and the server retains no memory of prior requests.\n**Step 2:** Explain how logins work: Login state is persisted on top of HTTP using **cookies**, **sessions**, or **tokens**.\n**Final Answer:** HTTP is stateless; cookies/sessions maintain login state across independent HTTP requests."
    },
    {
      id: "web-u1-s5-q3",
      level: "easy",
      marks: "2M",
      q: "Differentiate between a **Web Browser** and a **Search Engine**.",
      ans: "**Step 1 — Web Browser:** Client-side software installed on a user's device (e.g., Chrome, Firefox) that fetches URLs via HTTP/HTTPS and renders HTML/CSS/JS.\n**Step 2 — Search Engine:** A remote web service (e.g., Google, Bing) accessed *through* a browser that crawls, indexes, and ranks web pages for user queries.\n**Final Answer:** A browser is local rendering software; a search engine is a remote web service that indexes and ranks websites."
    },
    {
      id: "web-u1-s5-q4",
      level: "easy",
      marks: "2M",
      q: "Why should **HTTP GET** never be used to submit passwords or sensitive form data?",
      ans: "**Step 1:** Explain `GET` behavior: `GET` appends all form parameters directly into the URL query string (`?user=alice&pass=123`).\n**Step 2:** State the risk: Sensitive credentials become visible in the browser address bar, browser history, bookmarks, and server access logs.\n**Step 3:** State the fix: Always use **HTTP `POST` over `HTTPS`** so form data is encrypted in the request body.\n**Final Answer:** `GET` exposes form values in the URL and logs; sensitive data must use `POST` over `HTTPS`."
    },
    {
      id: "web-u1-s5-q5",
      level: "medium",
      marks: "4M",
      q: "Trace the **Web-Casting Live Encoding & CDN Distribution Architecture** from media source to end viewers.",
      ans: "**Step 1 — Media Source & Encoding:** Camera/Mic captures raw audio/video, and an **Encoder** compresses it (e.g., H.264).\n**Step 2 — Ingest:** Compressed media is pushed via **RTMP Ingest** to a **Streaming Server / CDN**.\n**Step 3 — Multi-Client Delivery:** The CDN caches chunks at edge nodes and delivers adaptive streams (**HLS / DASH / Multicast**) simultaneously to Desktop, Mobile, and Smart TV viewers.\n**Final Answer:** Media Source $\\rightarrow$ Encoder (H.264) $\\xrightarrow{\\text{RTMP}}$ Streaming Server/CDN $\\xrightarrow{\\text{HLS/DASH}}$ Multiple Viewers."
    },
    {
      id: "web-u1-s5-q6",
      level: "medium",
      marks: "4M",
      q: "Compare **Pull Technology** and **Push Technology** across four exam criteria: Initiator, User Effort, Timeliness, and Examples.",
      ans: "**Step 1 — Initiator:** Pull = Client (user requests a URL); Push = Server (delivers updates to subscribers).\n**Step 2 — User Effort:** Pull = Active clicking/refreshing; Push = One-time subscription, passive reception.\n**Step 3 — Timeliness:** Pull = Fetched only when user checks; Push = Near real-time/instant delivery.\n**Step 4 — Examples:** Pull = Standard HTTP `GET` webpage loading; Push = Live webinars, breaking news alerts, stock tickers, WebSockets.\n**Final Answer:** Pull is client-initiated on-demand fetching; Push is server-initiated real-time delivery after subscription."
    },
    {
      id: "web-u1-s5-q7",
      level: "medium",
      marks: "4M",
      q: "Write a sample **HTTP/1.1 GET Request** and a matching **HTTP/1.1 200 OK Response**, pointing out the mandatory blank line.",
      ans: "**Step 1 — Sample Request:**\n```http\nGET /index.html HTTP/1.1\nHost: example.com\nUser-Agent: Mozilla/5.0\n\n```\n*(Blank line separates headers from optional body)*\n**Step 2 — Sample Response:**\n```http\nHTTP/1.1 200 OK\nContent-Type: text/html; charset=UTF-8\nContent-Length: 4096\n\n<!DOCTYPE html>...\n```\n**Final Answer:** Both HTTP request and response messages consist of a start/status line, header lines, a **mandatory blank line**, and an optional message body."
    },
    {
      id: "web-u1-s5-q8",
      level: "medium",
      marks: "2M",
      q: "What are **Open Graph (`og:`) meta tags** and **JSON-LD** used for in modern SEO?",
      ans: "**Step 1 — Open Graph (`<meta property=\"og:...\">`):** Controls how a webpage's title, type, and thumbnail image appear when shared on social media platforms.\n**Step 2 — JSON-LD (`<script type=\"application/ld+json\">`):** Provides machine-readable structured data to search engines (e.g., Course, Article, Organization) for rich search snippets.\n**Final Answer:** Open Graph optimizes social sharing previews; JSON-LD supplies structured schema data to search engines."
    },
    {
      id: "web-u1-s5-q9",
      level: "hard",
      marks: "6M",
      q: "Identify **six common Unit-1 university exam traps** (e.g., Internet vs. WWW, 404 vs. 500, client vs. server languages) and state the exam-accurate correction for each.",
      ans: "**Step 1 — Trap 1:** Equating Internet and WWW $\\rightarrow$ **Fix:** Internet is global TCP/IP hardware; WWW is a hypertext service running over it.\n**Step 2 — Trap 2:** Crediting Tim Berners-Lee with inventing the Internet $\\rightarrow$ **Fix:** He invented the WWW (1989); ARPANET (1969) came 20 years earlier.\n**Step 3 — Trap 3:** Swapping `404` and `500` $\\rightarrow$ **Fix:** `404 Not Found` is a Client Error (`4xx`); `500 Internal Server Error` is a Server Error (`5xx`).\n**Step 4 — Trap 4:** Calling HTTP stateful $\\rightarrow$ **Fix:** HTTP is stateless; cookies/sessions provide state.\n**Step 5 — Trap 5:** Describing Web-Casting as Pull-only $\\rightarrow$ **Fix:** Web-Casting exemplifies Push/Streaming broadcast delivery.\n**Step 6 — Trap 6:** Calling HTML/CSS/JS \"server-only\" $\\rightarrow$ **Fix:** Browser parses/renders HTML/CSS/client JS; server runs PHP/Node/Python/Java.\n**Final Answer:** Distinguishing infrastructure vs. service, client vs. server errors, statelessness, and client-side vs. server-side execution avoids the top Unit-1 pitfalls."
    },
    {
      id: "web-u1-s5-q10",
      level: "hard",
      marks: "4M",
      q: "What are the **five HTTP Status Code classes (`1xx`–`5xx`)** and one representative code from each class?",
      ans: "**Step 1:** List all five classes with one example each:\n- **`1xx` Informational:** `100 Continue` (or `101 Switching Protocols`)\n- **`2xx` Success:** `200 OK` (or `201 Created`)\n- **`3xx` Redirection:** `301 Moved Permanently` (or `304 Not Modified`)\n- **`4xx` Client Error:** `404 Not Found` (or `401 Unauthorized`, `403 Forbidden`)\n- **`5xx` Server Error:** `500 Internal Server Error` (or `503 Service Unavailable`)\n**Final Answer:** `1xx` Info, `2xx` Success, `3xx` Redirect, `4xx` Client Error, `5xx` Server Error."
    }
  ],
  "web-u2-s1": [
    {
      id: "web-u2-s1-q1",
      level: "easy",
      marks: "2M",
      q: "What is the purpose of `<!DOCTYPE html>` at the top of an HTML5 document?",
      ans: "**Step 1:** Identify the declaration: `<!DOCTYPE html>` is not an HTML tag, but a document type declaration.\n**Step 2:** State its effect: It instructs the browser to parse the page in **HTML5 Standards Mode** rather than legacy Quirks Mode.\n**Final Answer:** `<!DOCTYPE html>` declares the document as HTML5 and triggers Standards Mode rendering."
    },
    {
      id: "web-u2-s1-q2",
      level: "easy",
      marks: "2M",
      q: "What are **Void (Self-Closing / Empty) HTML elements**? Give **four** examples.",
      ans: "**Step 1 — Definition:** Void elements are HTML tags that have no inner text content and no closing tag.\n**Step 2 — Examples:** `<br>`, `<hr>`, `<img>`, `<input>`, `<meta>`, `<link>`.\n**Final Answer:** Void elements have only an opening tag and no closing tag (e.g., `<br>`, `<hr>`, `<img>`, `<meta>`)."
    },
    {
      id: "web-u2-s1-q3",
      level: "easy",
      marks: "1M",
      q: "What must the default homepage file of a website typically be named when uploading to a Web Host?",
      ans: "**Step 1:** Recall web server default document resolution.\nWeb servers (Apache/Nginx) automatically look for `index.html` (or `index.php`) as the root entry point of a directory.\n**Final Answer:** `index.html`."
    },
    {
      id: "web-u2-s1-q4",
      level: "easy",
      marks: "2M",
      q: "Classify the following tags into **Block-Level** and **Inline** elements: `<div>`, `<span>`, `<p>`, `<a>`, `<h1>`, `<img>`.",
      ans: "**Step 1 — Block-Level Elements** (start on a new line, take 100% available width): `<div>`, `<p>`, `<h1>`.\n**Step 2 — Inline Elements** (flow horizontally within the line, take only content width): `<span>`, `<a>`, `<img>`.\n**Final Answer:** Block = `<div>`, `<p>`, `<h1>`; Inline = `<span>`, `<a>`, `<img>`."
    },
    {
      id: "web-u2-s1-q5",
      level: "medium",
      marks: "4M",
      q: "Compare **Block-Level Elements** and **Inline Elements** across four behavioral criteria.",
      ans: "**Step 1 — Formatting Behavior:** Block starts on a new line and stacks vertically; Inline flows horizontally inside the current text line.\n**Step 2 — Width Occupation:** Block expands to fill 100% of parent width; Inline takes only the width of its content.\n**Step 3 — Margin / Padding:** Block respects all 4 sides (top, bottom, left, right); Inline respects left/right, while top/bottom margins do not affect vertical flow.\n**Step 4 — Typical Tags:** Block = `<div>`, `<p>`, `<h1>`–`<h6>`, `<ul>`, `<table>`; Inline = `<span>`, `<a>`, `<strong>`, `<em>`, `<img>`.\n**Final Answer:** Block elements create full-width vertical boxes; inline elements flow horizontally and ignore vertical margin flow."
    },
    {
      id: "web-u2-s1-q6",
      level: "medium",
      marks: "4M",
      q: "Explain **Stages 1 to 4** of the **7-Stage Website Development Lifecycle**.",
      ans: "**Step 1 — Requirement Analysis & Goal Definition:** Identify site purpose (blog, e-commerce, portal), target audience, features, and budget.\n**Step 2 — Planning & Sitemap Creation:** Organize page hierarchy (Home $\\rightarrow$ About $\\rightarrow$ Courses $\\rightarrow$ Contact), URL routes, and tech stack.\n**Step 3 — UI/UX Design & Wireframing:** Sketch low-fidelity wireframes, select colors/typography, and plan desktop/mobile responsiveness.\n**Step 4 — Content Creation & Asset Preparation:** Write copy/headings and prepare optimized images, icons, and alt text.\n**Final Answer:** Analysis $\\rightarrow$ Planning/Sitemap $\\rightarrow$ UI/UX Wireframing $\\rightarrow$ Content & Asset Preparation."
    },
    {
      id: "web-u2-s1-q7",
      level: "medium",
      marks: "4M",
      q: "Explain **Stages 5 to 7** of the **7-Stage Website Development Lifecycle**.",
      ans: "**Step 5 — Coding & Development:** Build frontend pages using HTML, CSS, and JavaScript, plus backend scripts/databases if dynamic.\n**Step 6 — Testing & Quality Assurance (QA):** Verify all links (no 404s), cross-browser compatibility, mobile responsiveness, markup validity, and load speed.\n**Step 7 — Deployment (Publishing) & Maintenance:** Register a domain, upload files to a web host, enable HTTPS/SSL, and perform ongoing updates and backups.\n**Final Answer:** Coding/Development $\\rightarrow$ Testing/QA $\\rightarrow$ Deployment (Domain/Host/SSL) & Maintenance."
    },
    {
      id: "web-u2-s1-q8",
      level: "medium",
      marks: "2M",
      q: "Explain the **Anatomy of an HTML Element** using `<a href=\"...\">Click Here</a>`.",
      ans: "**Step 1:** Break the element into its parts:\n- **Opening Tag + Attribute:** `<a href=\"...\">` (`href` is the attribute name, `\"...\"` is its value).\n- **Inner Text Content:** `Click Here`\n- **Closing Tag:** `</a>`\n**Final Answer:** An HTML element = Opening Tag (with optional attributes) + Inner Content + Closing Tag."
    },
    {
      id: "web-u2-s1-q9",
      level: "hard",
      marks: "6M",
      q: "Describe the end-to-end **Web Publishing & Hosting** steps required to take a locally built HTML website live on the Internet.",
      ans: "**Step 1 — Domain Name Registration:** Purchase a unique domain (e.g., `mycollege.edu`) through a registrar.\n**Step 2 — Web Hosting Selection:** Lease server space (Shared, VPS, Cloud, or Static Host) to store `.html`, `.css`, `.js`, and media files.\n**Step 3 — DNS Configuration:** Point the domain's DNS records (A / CNAME records) to the web host's IP address.\n**Step 4 — File Upload:** Upload the project files via SFTP, FTP, or Git deployment, ensuring the homepage is named `index.html`.\n**Step 5 — SSL/TLS Certificate & Verification:** Enable HTTPS (e.g., Let's Encrypt) and test all live routes and assets.\n**Final Answer:** Register Domain $\\rightarrow$ Provision Web Host $\\rightarrow$ Configure DNS $\\rightarrow$ Upload (`index.html`) $\\rightarrow$ Enable SSL/HTTPS."
    },
    {
      id: "web-u2-s1-q10",
      level: "hard",
      marks: "4M",
      q: "Distinguish between the `<head>` and `<body>` sections of an HTML5 boilerplate and list **three** tags that belong inside `<head>`.",
      ans: "**Step 1 — `<head>`:** Contains page-level metadata for the browser and search engines; nothing inside `<head>` is rendered in the main viewport.\n**Step 2 — `<body>`:** Encloses all visible content rendered in the browser viewport (`<h1>`, `<p>`, `<img>`, `<table>`).\n**Step 3 — Three `<head>` Tags:** `<title>` (browser tab title), `<meta charset=\"UTF-8\">` (character encoding), `<link rel=\"stylesheet\" href=\"style.css\">` (external CSS).\n**Final Answer:** `<head>` stores invisible metadata (`<title>`, `<meta>`, `<link>`); `<body>` holds all visible page content."
    }
  ],
  "web-u2-s2": [
    {
      id: "web-u2-s2-q1",
      level: "easy",
      marks: "2M",
      q: "Why is **HTML** classified as a **markup language** rather than a programming language?",
      ans: "**Step 1:** Explain what HTML does: HTML uses tags (`<p>`, `<h1>`, `<a>`) to describe document structure, semantics, and hyperlinks.\n**Step 2:** Explain what it lacks: HTML has no variables, loops, conditionals, or arithmetic logic.\n**Final Answer:** HTML is a markup language because it structures content using tags rather than executing algorithmic logic."
    },
    {
      id: "web-u2-s2-q2",
      level: "easy",
      marks: "2M",
      q: "Differentiate between **Paired (Container) Tags** and **Empty (Void) Tags** with two examples each.",
      ans: "**Step 1 — Paired (Container) Tags:** Have both an opening and closing tag wrapping content (e.g., `<p>...</p>`, `<h1>...</h1>`, `<body>...</body>`).\n**Step 2 — Empty (Void) Tags:** Have only a single opening tag with no content or closing tag (e.g., `<br>`, `<hr>`, `<img>`, `<meta>`).\n**Final Answer:** Paired tags enclose content (`<p>...</p>`); empty tags are self-contained (`<br>`, `<img>`)."
    },
    {
      id: "web-u2-s2-q3",
      level: "easy",
      marks: "1M",
      q: "What is the **Whitespace Collapsing Rule** in HTML?",
      ans: "**Step 1:** Describe browser behavior: HTML collapses multiple consecutive spaces, tabs, and Enter/newline characters into a **single space**.\n**Step 2:** State how to force breaks: Use `<br>` for a line break or `<p>` for a new paragraph.\n**Final Answer:** Multiple consecutive spaces and newlines in HTML source are collapsed into a single space by the browser."
    },
    {
      id: "web-u2-s2-q4",
      level: "easy",
      marks: "2M",
      q: "Where does the text inside `<title>My First Webpage</title>` appear?",
      ans: "**Step 1:** Identify the three places `<title>` text is displayed:\n1. On the **browser tab bar**.\n2. In **browser bookmarks / favorites**.\n3. As the clickable headline in **search engine results (SERPs)**.\n**Final Answer:** It appears on the browser tab, bookmarks, and search engine results—not inside the main page viewport."
    },
    {
      id: "web-u2-s2-q5",
      level: "medium",
      marks: "4M",
      q: "List and explain **four** core features of HTML.",
      ans: "**Step 1:** State four standard HTML features:\n1. **Simple & Human-Readable:** Plain English-like tags (`<p>`, `<img>`) editable in any text editor.\n2. **Platform-Independent:** The same `.html` file renders across Windows, macOS, Linux, Android, and iOS.\n3. **Case-Insensitive Tags:** `<BODY>` and `<body>` work identically (lowercase is best practice).\n4. **Hypertext Navigation & Error-Tolerant Rendering:** Connects pages via `<a>` links, and browsers gracefully render pages without crashing on minor syntax errors.\n**Final Answer:** Simple/readable, platform-independent, case-insensitive, hypertext-enabled, and error-tolerant."
    },
    {
      id: "web-u2-s2-q6",
      level: "medium",
      marks: "4M",
      q: "Explain the classic HTML `<body>` attributes: `bgcolor`, `background`, `text`, `link`, `vlink`, and `alink`.",
      ans: "**Step 1:** Define each attribute:\n- `bgcolor`: Sets solid background color (e.g., `bgcolor=\"#f0fdfa\"`).\n- `background`: Tiles a background image behind the page.\n- `text`: Sets default body text color.\n- `link`: Sets color of unvisited hyperlinks.\n- `vlink`: Sets color of visited hyperlinks.\n- `alink`: Sets color of active hyperlinks (while being clicked).\n**Final Answer:** They control page background color/image, default text color, and unvisited/visited/active link colors (modern apps use CSS instead)."
    },
    {
      id: "web-u2-s2-q7",
      level: "medium",
      marks: "4M",
      q: "Compare **Static Websites** vs. **Dynamic Websites** across Content Delivery, Technologies, Database Requirement, and Security Risk.",
      ans: "**Step 1 — Content Delivery:** Static = fixed and identical for every visitor; Dynamic = changes per user, login, or live data.\n**Step 2 — Technologies:** Static = HTML, CSS, basic client JS; Dynamic = HTML/CSS/JS + PHP/Python/Node.js + Database.\n**Step 3 — Database Required:** Static = No; Dynamic = Yes (MySQL, PostgreSQL, MongoDB).\n**Step 4 — Security Risk:** Static = lower attack surface (no DB); Dynamic = higher risk (must defend against SQL injection and XSS).\n**Final Answer:** Static sites serve fixed HTML without a database; dynamic sites use server scripts and databases with higher complexity and security needs."
    },
    {
      id: "web-u2-s2-q8",
      level: "medium",
      marks: "2M",
      q: "Write a minimal, valid **HTML5 Webpage Structure** containing a title, one `<h1>` heading, and one `<p>` paragraph.",
      ans: "**Step 1:** Assemble the standard HTML5 skeleton:\n```html\n<!DOCTYPE html>\n<html>\n<head>\n  <title>My First Webpage</title>\n</head>\n<body>\n  <h1>Welcome to HTML</h1>\n  <p>This paragraph is visible inside the browser window.</p>\n</body>\n</html>\n```\n**Final Answer:** Includes `<!DOCTYPE html>`, `<html>`, `<head>` with `<title>`, and `<body>` with `<h1>` and `<p>`."
    },
    {
      id: "web-u2-s2-q9",
      level: "hard",
      marks: "6M",
      q: "Explain the difference between an **HTML Tag** and an **HTML Element**, and trace the **Hierarchical Document Tree** of a standard HTML page.",
      ans: "**Step 1 — Tag vs. Element:**\n- A **Tag** is a keyword inside angle brackets (e.g., `<p>` or `</p>`).\n- An **Element** is the complete unit: Opening Tag + Attributes + Content + Closing Tag (e.g., `<p align=\"center\">Hello</p>`).\n**Step 2 — Document Tree Hierarchy:**\n- Root node: `<html>`\n  - Child 1: `<head>` $\\rightarrow$ contains `<title>`, `<meta>`, `<style>`, `<link>`\n  - Child 2: `<body>` $\\rightarrow$ contains visible elements (`<h1>`, `<p>`, `<ul>`, `<a>`, `<img>`, `<table>`)\n**Final Answer:** A tag is the bracketed marker; an element is the full tag-content-closing unit arranged in a tree rooted at `<html>`."
    },
    {
      id: "web-u2-s2-q10",
      level: "hard",
      marks: "4M",
      q: "How do `<p>`, `<br>`, and `<hr>` differ in layout behavior, and what is the modern CSS replacement for `<p align=\"center\">`?",
      ans: "**Step 1 — `<p>`:** Block-level container tag that creates a paragraph with automatic vertical margin above and below.\n**Step 2 — `<br>`:** Empty inline tag that forces a single line break without starting a new paragraph.\n**Step 3 — `<hr>`:** Empty block tag that draws a horizontal thematic divider rule.\n**Step 4 — Modern CSS Replacement:** Instead of the deprecated `align=\"center\"` attribute, use CSS `text-align: center;`.\n**Final Answer:** `<p>` groups paragraphs with margins, `<br>` breaks a line, `<hr>` draws a divider, and `text-align: center;` replaces `align=\"center\"`."
    }
  ],
  "web-u2-s3": [
    {
      id: "web-u2-s3-q1",
      level: "easy",
      marks: "2M",
      q: "What are the **three standard HTML list tags** and their child tags?",
      ans: "**Step 1:** List each type and its child element(s):\n1. **Ordered List (`<ol>`):** Uses `<li>` (List Item) for numbered/lettered items.\n2. **Unordered List (`<ul>`):** Uses `<li>` for bulleted items.\n3. **Definition List (`<dl>`):** Uses `<dt>` (Definition Term) and `<dd>` (Definition Description).\n**Final Answer:** `<ol>` (`<li>`), `<ul>` (`<li>`), and `<dl>` (`<dt>` and `<dd>`)."
    },
    {
      id: "web-u2-s3-q2",
      level: "easy",
      marks: "2M",
      q: "What does `<ol type=\"A\" start=\"3\">` output for its first three list items?",
      ans: "**Step 1:** `type=\"A\"` selects uppercase alphabetical markers (`A, B, C, ...`).\n**Step 2:** `start=\"3\"` begins counting at the 3rd letter (`C`).\n**Final Answer:** The first three items are labeled **C.**, **D.**, and **E.**."
    },
    {
      id: "web-u2-s3-q3",
      level: "easy",
      marks: "1M",
      q: "Which `type` values are supported on an HTML unordered list (`<ul>`)?",
      ans: "**Step 1:** Recall the three bullet shapes for `<ul type=\"...\">`:\n- `disc` (default solid circle •)\n- `circle` (hollow circle ○)\n- `square` (solid square ■)\n**Final Answer:** `disc`, `circle`, and `square`."
    },
    {
      id: "web-u2-s3-q4",
      level: "easy",
      marks: "2M",
      q: "What is the difference between `target=\"_self\"` and `target=\"_blank\"` in an `<a>` tag?",
      ans: "**Step 1 — `target=\"_self\"` (Default):** Opens the linked document in the **same browser tab/frame**.\n**Step 2 — `target=\"_blank\"`:** Opens the linked document in a **brand-new browser tab or window**.\n**Final Answer:** `_self` loads in the current tab; `_blank` opens in a new tab/window."
    },
    {
      id: "web-u2-s3-q5",
      level: "medium",
      marks: "4M",
      q: "Write valid HTML code for a **Nested List** where an ordered list (Roman numerals `I, II`) contains a square-bulleted unordered sublist under the first item.",
      ans: "**Step 1:** Remember the nesting rule: an inner list MUST be placed inside an outer `<li>...</li>`.\n```html\n<ol type=\"I\" start=\"1\">\n  <li>Frontend Technologies\n    <ul type=\"square\">\n      <li>HTML (Structure)</li>\n      <li>CSS (Styling)</li>\n    </ul>\n  </li>\n  <li>Backend Technologies</li>\n</ol>\n```\n**Final Answer:** Place `<ul type=\"square\">...</ul>` strictly inside the first `<li>` of `<ol type=\"I\">`."
    },
    {
      id: "web-u2-s3-q6",
      level: "medium",
      marks: "4M",
      q: "List and write syntax examples for **four** practical types of HTML hyperlinks using `<a>`.",
      ans: "**Step 1:** Provide four distinct link types:\n1. **External Link (Absolute URL):** `<a href=\"https://www.w3.org\" target=\"_blank\">Visit W3C</a>`\n2. **Internal Link (Relative URL):** `<a href=\"notes/unit2.html\">Unit 2</a>`\n3. **Same-Page Bookmark (Fragment):** `<a href=\"#top\">Back to Top</a>` (jumps to `id=\"top\"`)\n4. **Email / Phone Link:** `<a href=\"mailto:info@site.com\">Email Us</a>` or `<a href=\"tel:+919876543210\">Call</a>`\n**Final Answer:** External (`https://`), Internal (relative path), Same-page bookmark (`#id`), and Protocol links (`mailto:`/`tel:`)."
    },
    {
      id: "web-u2-s3-q7",
      level: "medium",
      marks: "2M",
      q: "How do you create a **Clickable Image Link** in HTML?",
      ans: "**Step 1:** Nest the `<img>` element inside an `<a>...</a>` anchor element.\n```html\n<a href=\"home.html\">\n  <img src=\"logo.png\" alt=\"Home\">\n</a>\n```\n**Final Answer:** Wrap the `<img>` tag inside `<a href=\"...\">...</a>`."
    },
    {
      id: "web-u2-s3-q8",
      level: "medium",
      marks: "2M",
      q: "What are the roles of `target=\"_parent\"`, `target=\"_top\"`, and `target=\"frame_name\"`?",
      ans: "**Step 1:** Define each target value:\n- `_parent`: Opens the link in the immediate parent frameset.\n- `_top`: Breaks out of all frames and loads in the full browser window.\n- `frame_name`: Loads the target page inside a specific named `<frame>` or `<iframe>`.\n**Final Answer:** `_parent` targets the parent frame, `_top` targets the full window, and `frame_name` targets a named frame/iframe."
    },
    {
      id: "web-u2-s3-q9",
      level: "hard",
      marks: "4M",
      q: "Explain the **HTML DOM (Document Object Model) Tree Hierarchy** and how JavaScript APIs interact with it.",
      ans: "**Step 1 — Tree Structure:** When a browser parses HTML, it builds an in-memory tree of nodes rooted at `<html>`, branching into `<head>` (with `<title>`) and `<body>` (with `<h1>`, `<p>`, `<table>`, etc.).\n**Step 2 — JS Interaction:** DOM APIs such as `document.getElementById()` and `document.querySelector()` traverse this hierarchical tree to read, modify, add, or style elements dynamically.\n**Final Answer:** The DOM represents HTML as a parent-child node tree rooted at `<html>`, enabling JS methods like `getElementById` and `querySelector` to manipulate the page."
    },
    {
      id: "web-u2-s3-q10",
      level: "hard",
      marks: "4M",
      q: "Explain the `reversed` attribute on `<ol>` and write a Definition List (`<dl>`) for two terms: **HTML** and **HTTP**.",
      ans: "**Step 1 — `reversed` Attribute:** Adding `reversed` to `<ol>` makes the list count downward (e.g., `3, 2, 1`).\n**Step 2 — Definition List (`<dl>`):**\n```html\n<dl>\n  <dt>HTML</dt>\n  <dd>HyperText Markup Language used to structure web pages.</dd>\n  <dt>HTTP</dt>\n  <dd>Hypertext Transfer Protocol used for web client-server communication.</dd>\n</dl>\n```\n**Final Answer:** `reversed` counts down; `<dl>` pairs each `<dt>` term with an indented `<dd>` description."
    }
  ],
  "web-u2-s4": [
    {
      id: "web-u2-s4-q1",
      level: "easy",
      marks: "2M",
      q: "What are the **two mandatory attributes** of the `<img>` tag, and why is each required?",
      ans: "**Step 1 — `src` (Source):** Specifies the relative or absolute file path/URL of the image.\n**Step 2 — `alt` (Alternative Text):** Provides fallback text if the image fails to load, is read by screen readers for accessibility, and is indexed by search engines.\n**Final Answer:** `src` (image path/URL) and `alt` (fallback description for broken images, accessibility, and SEO)."
    },
    {
      id: "web-u2-s4-q2",
      level: "easy",
      marks: "2M",
      q: "Identify the three ways to specify colors in HTML/CSS and give the **Hex** and **RGB** codes for pure **Red**.",
      ans: "**Step 1 — Three Color Systems:**\n1. **Color Names:** Predefined names (e.g., `red`, `teal`, `navy`).\n2. **Hexadecimal (`#RRGGBB`):** Six hex digits (`00` to `FF`). Pure Red = `#FF0000`.\n3. **RGB Decimal (`rgb(R, G, B)`):** Three integers (`0` to `255`). Pure Red = `rgb(255, 0, 0)`.\n**Final Answer:** Color Names, Hex (`#FF0000`), and RGB (`rgb(255, 0, 0)`)."
    },
    {
      id: "web-u2-s4-q3",
      level: "easy",
      marks: "2M",
      q: "Match the image formats **JPEG**, **PNG**, **GIF**, and **SVG** to their best use cases.",
      ans: "**Step 1:** Match each format:\n- **JPEG (`.jpg`):** Lossy, no transparency $\\rightarrow$ real-world photographs.\n- **PNG (`.png`):** Lossless, full alpha transparency $\\rightarrow$ logos, UI screenshots, crisp diagrams.\n- **GIF (`.gif`):** Lossless (256 colors), supports animation $\\rightarrow$ simple looping animations.\n- **SVG (`.svg`):** Vector XML, infinitely scalable $\\rightarrow$ sharp icons, charts, responsive logos.\n**Final Answer:** JPEG = photos; PNG = transparent graphics/UI; GIF = simple animations; SVG = scalable vector icons/logos."
    },
    {
      id: "web-u2-s4-q4",
      level: "easy",
      marks: "1M",
      q: "Why should `width` and `height` attributes be included on `<img>` tags?",
      ans: "**Step 1:** Explain browser layout behavior.\nSetting `width` and `height` lets the browser reserve the exact pixel space before the image finishes downloading, preventing page layout shift (jump).\n**Final Answer:** They reserve space during loading and prevent layout jump."
    },
    {
      id: "web-u2-s4-q5",
      level: "medium",
      marks: "4M",
      q: "Compare the **three generations of HTML Page Layouts**: Table-Based, Div + CSS, and Semantic HTML5 + Flexbox/Grid.",
      ans: "**Step 1 — Table-Based (`<table>`, `<tr>`, `<td>`):** Uses `colspan`/`rowspan` for layout. Rigid, slow, mixes design with markup, poor mobile responsiveness (legacy; use tables for data only).\n**Step 2 — Div + CSS (`<div>` with Float/Position):** Separates layout from tables; good responsiveness when paired with Media Queries.\n**Step 3 — Semantic + Grid/Flex (`<header>`, `<nav>`, `<main>`, `<footer>`):** Modern industry standard; clean semantics and mobile-first responsiveness.\n**Final Answer:** Table-based is rigid/legacy, Div+CSS is a transitional approach, and Semantic HTML5 + Flexbox/Grid is the modern responsive standard."
    },
    {
      id: "web-u2-s4-q6",
      level: "medium",
      marks: "4M",
      q: "Distinguish between a **Client-Side Image Map** and a **Server-Side Image Map**.",
      ans: "**Step 1 — Client-Side Image Map (`<map>` + `<area>`):** Processed instantly in the user's browser via `usemap=\"#mapname\"`; works offline, shows link preview on hover, and creates zero server load.\n**Step 2 — Server-Side Image Map (`ismap`):** Sends raw `(x, y)` click coordinates over the network to a server CGI script (e.g., `map.cgi?120,45`); slower and rarely used today.\n**Final Answer:** Client-side maps run locally via `<map>`/`<area>` with `usemap`; server-side maps send `(x,y)` coordinates to a server script via `ismap`."
    },
    {
      id: "web-u2-s4-q7",
      level: "medium",
      marks: "4M",
      q: "List the **3-Step Formula** to build a Client-Side Image Map in HTML.",
      ans: "**Step 1 — Attach `usemap` to `<img>`:** Add `usemap=\"#deskmap\"` (with the mandatory leading `#` hash).\n**Step 2 — Define `<map>` Container:** Create `<map name=\"deskmap\">...</map>` matching the exact name without `#`.\n**Step 3 — Add `<area>` Hotspots:** Inside `<map>`, add empty `<area>` tags with `shape`, `coords` (from top-left `(0,0)`), `href`, and `alt`.\n**Final Answer:** 1. `<img usemap=\"#name\">` $\\rightarrow$ 2. `<map name=\"name\">` $\\rightarrow$ 3. `<area shape=\"...\" coords=\"...\" href=\"...\" alt=\"...\">`."
    },
    {
      id: "web-u2-s4-q8",
      level: "medium",
      marks: "2M",
      q: "What are the `coords` formats for `shape=\"rect\"` and `shape=\"circle\"` in an `<area>` tag?",
      ans: "**Step 1:** Recall pixel coordinate geometry from top-left `(0, 0)`:\n- `shape=\"rect\"`: `coords=\"x1,y1,x2,y2\"` (top-left corner `(x1, y1)` and bottom-right corner `(x2, y2)`).\n- `shape=\"circle\"`: `coords=\"cx,cy,r\"` (center `(cx, cy)` and radius `r` in pixels).\n**Final Answer:** `rect` uses `x1,y1,x2,y2`; `circle` uses `cx,cy,r`."
    },
    {
      id: "web-u2-s4-q9",
      level: "hard",
      marks: "4M",
      q: "Convert the classic HTML4 `<body bgcolor=\"#eef2ff\" text=\"#1e293b\" background=\"pattern.png\">` into modern **inline CSS**.",
      ans: "**Step 1:** Map each HTML4 attribute to its CSS property:\n- `bgcolor` $\\rightarrow$ `background-color: #eef2ff;`\n- `text` $\\rightarrow$ `color: #1e293b;`\n- `background` $\\rightarrow$ `background-image: url('pattern.png');`\n**Step 2:** Combine into the `style` attribute:\n```html\n<body style=\"background-color: #eef2ff; color: #1e293b; background-image: url('pattern.png');\">\n```\n**Final Answer:** Use `style=\"background-color:#eef2ff; color:#1e293b; background-image:url('pattern.png');\"`."
    },
    {
      id: "web-u2-s4-q10",
      level: "hard",
      marks: "4M",
      q: "Explain the `title`, `border`, `hspace`, and `vspace` attributes of `<img>` and why CSS replaces the last three.",
      ans: "**Step 1 — `title`:** Displays a popup hover tooltip when the mouse rests over the image (still valid in HTML5).\n**Step 2 — `border`, `hspace`, `vspace`:** Classic HTML4 attributes for border thickness, horizontal spacing, and vertical spacing around an image.\n**Step 3 — CSS Replacement:** Deprecated in HTML5 in favor of CSS `border` and `margin` properties for cleaner separation of style and layout.\n**Final Answer:** `title` shows a hover tooltip; `border`/`hspace`/`vspace` were replaced by CSS `border` and `margin`."
    }
  ],
  "web-u2-s5": [
    {
      id: "web-u2-s5-q1",
      level: "easy",
      marks: "2M",
      q: "What are the **four** `shape` values supported by `<area>` in an HTML client-side image map?",
      ans: "**Step 1:** List all four shape keywords:\n1. `rect` (`x1,y1,x2,y2`)\n2. `circle` (`cx,cy,r`)\n3. `poly` (`x1,y1,x2,y2,x3,y3,...`)\n4. `default` (covers the entire remaining unmapped area; no `coords` needed)\n**Final Answer:** `rect`, `circle`, `poly`, and `default`."
    },
    {
      id: "web-u2-s5-q2",
      level: "easy",
      marks: "1M",
      q: "What crucial rule applies to the `<body>` tag when writing a classic HTML4 `<frameset>` document?",
      ans: "**Step 1:** Recall the HTML4 frameset structure.\n`<frameset>` completely replaces `<body>` inside `<html>`. Putting `<body>` around `<frameset>` breaks the frameset.\n**Final Answer:** Do NOT use `<body>` around `<frameset>` (`<body>` is only allowed inside `<noframes>` as a fallback)."
    },
    {
      id: "web-u2-s5-q3",
      level: "easy",
      marks: "2M",
      q: "Write the HTML syntax to embed `page.html` in a `500 x 300` inline frame.",
      ans: "**Step 1:** Use the HTML5-supported `<iframe>` tag with `src`, `width`, `height`, and `title`:\n```html\n<iframe src=\"page.html\" width=\"500\" height=\"300\" title=\"Embedded Page\"></iframe>\n```\n**Final Answer:** `<iframe src=\"page.html\" width=\"500\" height=\"300\" title=\"Embedded Page\"></iframe>`."
    },
    {
      id: "web-u2-s5-q4",
      level: "easy",
      marks: "2M",
      q: "What do the `<frame>` attributes `noresize` and `scrolling=\"auto\"` do?",
      ans: "**Step 1 — `noresize`:** Locks the frame border so users cannot drag and resize the pane.\n**Step 2 — `scrolling=\"auto\"`:** Displays scrollbars automatically only when the frame's content overflows its dimensions (`yes` forces scrollbars, `no` hides them).\n**Final Answer:** `noresize` locks pane borders; `scrolling=\"auto\"` shows scrollbars only when needed."
    },
    {
      id: "web-u2-s5-q5",
      level: "medium",
      marks: "4M",
      q: "Compare classic `<frameset> / <frame>` with HTML5 `<iframe>` across Placement, Window Layout, and HTML5 Support.",
      ans: "**Step 1 — Placement:** `<frameset>` replaces `<body>` completely; `<iframe>` is placed freely anywhere inside `<body>`.\n**Step 2 — Window Layout:** `<frameset>` splits the entire viewport into fixed panes; `<iframe>` acts like a floating embedded rectangle.\n**Step 3 — HTML5 Support:** `<frameset>`/`<frame>` are deprecated/removed in HTML5; `<iframe>` is fully supported (used for maps, videos).\n**Final Answer:** `<frameset>` replaces `<body>` and is deprecated in HTML5; `<iframe>` sits inside `<body>` and is fully supported."
    },
    {
      id: "web-u2-s5-q6",
      level: "medium",
      marks: "4M",
      q: "Give **three** reasons why `<frameset>` was deprecated in HTML5.",
      ans: "**Step 1:** List the usability, navigation, and accessibility drawbacks:\n1. **Breaks Bookmarking:** The browser URL bar never updates when inner panes navigate.\n2. **Navigation & SEO Issues:** Confuses the browser Back button, printing, screen readers, and search engine indexing.\n3. **Poor Mobile Usability:** Fixed multi-pane splits perform poorly on small smartphone screens.\n**Final Answer:** It breaks bookmarking, confuses Back/printing/accessibility/SEO, and fails on small mobile screens."
    },
    {
      id: "web-u2-s5-q7",
      level: "medium",
      marks: "4M",
      q: "Write complete HTML for a **Client-Side Image Map** on `workspace.jpg` (`500x300`) with a rectangular hotspot `(34,44,270,350)` linking to `laptop.html` and a circular hotspot `(337,150,44)` linking to `coffee.html`.",
      ans: "**Step 1:** Link `<img>` to `<map>` via `usemap=\"#deskmap\"` and define both `<area>` tags:\n```html\n<img src=\"workspace.jpg\" alt=\"Study Desk\" usemap=\"#deskmap\" width=\"500\" height=\"300\">\n<map name=\"deskmap\">\n  <area shape=\"rect\" coords=\"34,44,270,350\" href=\"laptop.html\" alt=\"Laptop\">\n  <area shape=\"circle\" coords=\"337,150,44\" href=\"coffee.html\" alt=\"Coffee Cup\">\n</map>\n```\n**Final Answer:** Uses `usemap=\"#deskmap\"`, `<map name=\"deskmap\">`, and `<area>` elements with `rect` and `circle` coordinates."
    },
    {
      id: "web-u2-s5-q8",
      level: "medium",
      marks: "2M",
      q: "In an HTML `<form>`, what are the roles of `<fieldset>`, `<legend>`, and `<label for=\"...\">`?",
      ans: "**Step 1 — `<fieldset>`:** Groups related form controls together inside a box.\n**Step 2 — `<legend>`:** Provides a caption/title for the `<fieldset>`.\n**Step 3 — `<label for=\"id\">`:** Binds a descriptive label to the `<input>` with matching `id`, improving accessibility and click-to-focus.\n**Final Answer:** `<fieldset>` groups controls, `<legend>` titles the group, and `<label for=\"...\">` binds labels to inputs."
    },
    {
      id: "web-u2-s5-q9",
      level: "hard",
      marks: "6M",
      q: "Write a complete **Nested Frameset** HTML document with a 20% top banner (`banner.html`), a 25% left sidebar (`menu.html`), and a remaining-width right content pane (`welcome.html` named `mainFrame`), including `<noframes>` fallback.",
      ans: "**Step 1:** Outer `<frameset rows=\"20%, 80%\">` splits top and bottom; inner `<frameset cols=\"25%, *\">` splits left and right:\n```html\n<html>\n<head><title>Nested Frameset Demo</title></head>\n<frameset rows=\"20%, 80%\">\n  <frame src=\"banner.html\" name=\"topFrame\" noresize scrolling=\"no\">\n  <frameset cols=\"25%, *\">\n    <frame src=\"menu.html\" name=\"leftFrame\">\n    <frame src=\"welcome.html\" name=\"mainFrame\">\n  </frameset>\n  <noframes><body>Your browser does not support frames.</body></noframes>\n</frameset>\n</html>\n```\n**Step 2:** Sidebar links in `menu.html` use `target=\"mainFrame\"` to load pages in the right pane.\n**Final Answer:** Nested `<frameset>` with `rows=\"20%, 80%\"` and `cols=\"25%, *\"`, no outer `<body>`, and `<noframes>` fallback."
    },
    {
      id: "web-u2-s5-q10",
      level: "hard",
      marks: "4M",
      q: "Explain the difference between **Physical formatting tags** (`<b>`, `<i>`) and **Logical semantic tags** (`<strong>`, `<em>`), and give the modern HTML5 recommendation.",
      ans: "**Step 1 — Physical Tags (`<b>`, `<i>`):** Describe visual appearance only (bold, italic) without conveying semantic importance.\n**Step 2 — Logical Tags (`<strong>`, `<em>`):** Convey semantic meaning (strong importance, stressed emphasis) so screen readers and search engines interpret them properly.\n**Step 3 — Recommendation:** Prefer `<strong>` and `<em>` for meaningful emphasis; use CSS for purely visual styling.\n**Final Answer:** `<b>`/`<i>` are purely visual; `<strong>`/`<em>` carry semantic meaning for accessibility and SEO."
    }
  ],
  "web-u3-s1": [
    {
      id: "web-u3-s1-q1",
      level: "easy",
      marks: "2M",
      q: "Which two organizations collaborated to develop **HTML5**, and when was it finalized as a W3C Recommendation?",
      ans: "**Step 1:** Identify the standards groups: **WHATWG** (Web Hypertext Application Technology Working Group) and **W3C** (World Wide Web Consortium).\n**Step 2:** State the milestone date: Finalized as a W3C Recommendation in **October 2014** (and maintained continuously as the HTML Living Standard).\n**Final Answer:** WHATWG and W3C; finalized in October 2014."
    },
    {
      id: "web-u3-s1-q2",
      level: "easy",
      marks: "1M",
      q: "Write the simplified HTML5 document type declaration and UTF-8 character encoding meta tag.",
      ans: "**Step 1:** Recall HTML5's concise header:\n```html\n<!DOCTYPE html>\n<meta charset=\"UTF-8\">\n```\n**Final Answer:** `<!DOCTYPE html>` and `<meta charset=\"UTF-8\">`."
    },
    {
      id: "web-u3-s1-q3",
      level: "easy",
      marks: "2M",
      q: "What is meant by **\"Div Soup\"** in legacy HTML4 pages, and how does HTML5 solve it?",
      ans: "**Step 1 — Div Soup:** HTML4 pages used generic `<div id=\"header\">`, `<div id=\"nav\">`, `<div id=\"content\">`, and `<div id=\"footer\">` tags everywhere, which carry zero semantic meaning for screen readers or search crawlers.\n**Step 2 — HTML5 Solution:** Introduces meaningful semantic tags (`<header>`, `<nav>`, `<main>`, `<article>`, `<section>`, `<aside>`, `<footer>`).\n**Final Answer:** HTML5 replaces meaningless `<div>` wrappers with self-describing semantic elements, improving SEO and accessibility."
    },
    {
      id: "web-u3-s1-q4",
      level: "easy",
      marks: "2M",
      q: "Why did HTML5 eliminate the need for third-party plugins like **Adobe Flash** or **Silverlight**?",
      ans: "**Step 1:** Identify native replacements: HTML5 introduced built-in `<audio>` and `<video>` tags for media playback and `<canvas>` / `<svg>` for 2D/3D graphics.\n**Step 2:** State benefits: Native browser decoding removes security vulnerabilities, reduces battery drain, and works on mobile devices (iOS/Android).\n**Final Answer:** Native `<audio>`, `<video>`, `<canvas>`, and `<svg>` run directly in the browser without plugins."
    },
    {
      id: "web-u3-s1-q5",
      level: "medium",
      marks: "4M",
      q: "State and explain the **four core design principles** of HTML5.",
      ans: "**Step 1 — Backward Compatibility:** Existing HTML4 pages continue rendering smoothly in modern browsers without breaking.\n**Step 2 — Zero Plugin Dependency:** Native audio, video, and graphics run directly in the browser engine.\n**Step 3 — Standardized Error Handling:** All modern browsers parse broken or unclosed tags using one uniform parsing algorithm.\n**Step 4 — Mobile & Accessibility First:** Built-in support for touchscreens, smart mobile keyboards, screen readers, and offline storage.\n**Final Answer:** Backward compatibility, zero plugin dependency, standardized error handling, and mobile/accessibility-first design."
    },
    {
      id: "web-u3-s1-q6",
      level: "medium",
      marks: "4M",
      q: "List **five major advantages** of HTML5 over HTML4.",
      ans: "**Step 1:** Summarize five concrete improvements:\n1. **Native Multimedia:** Built-in `<audio>` and `<video>` without Flash.\n2. **Cleaner Semantic Markup:** `<header>`, `<nav>`, `<article>`, `<footer>` boost SEO and WCAG accessibility.\n3. **Rich Client-Side Web Storage:** `localStorage` and `sessionStorage` ($5\\text{ MB} - 10\\text{ MB}$) replace tiny $4\\text{ KB}$ cookies.\n4. **Built-In 2D Graphics:** `<canvas>` and `<svg>` enable charts, games, and animations.\n5. **Smart Forms & Native Validation:** Built-in input types (`email`, `date`, `number`, `range`) and `required`/`pattern` validation.\n**Final Answer:** Native multimedia, semantic SEO/accessibility, 5–10 MB Web Storage, `<canvas>`/`<svg>` graphics, and smart forms."
    },
    {
      id: "web-u3-s1-q7",
      level: "medium",
      marks: "4M",
      q: "Compare `localStorage`, `sessionStorage`, and **HTTP Cookies** across Capacity, Lifetime, and HTTP Request Overhead.",
      ans: "**Step 1 — `localStorage`:** Capacity $5\\text{ MB} - 10\\text{ MB}$ per origin; **Permanent** until cleared via JS; **NOT** sent with HTTP requests.\n**Step 2 — `sessionStorage`:** Capacity $5\\text{ MB}$ per origin; **Tab session only** (wiped on tab close); **NOT** sent with HTTP requests.\n**Step 3 — HTTP Cookies:** Capacity $4\\text{ KB}$ max per cookie; configurable `Expires`/`Max-Age`; **YES**, automatically sent in every HTTP header.\n**Final Answer:** Web Storage holds $5-10\\text{ MB}$ client-side with zero HTTP overhead; Cookies hold $\\le 4\\text{ KB}$ and travel with every HTTP request."
    },
    {
      id: "web-u3-s1-q8",
      level: "medium",
      marks: "2M",
      q: "Give **two** limitations of HTML4 that motivated the creation of HTML5.",
      ans: "**Step 1:** Identify HTML4 gaps:\n1. **No Native Media/Graphics:** Required insecure external plugins (Flash/Java Applets) for audio, video, and rich graphics.\n2. **Weak Storage & Semantics:** Relied on $4\\text{ KB}$ cookies for client state and non-semantic `<div>` tags for page structure.\n**Final Answer:** Dependence on external plugins for media/graphics and lack of semantic structure and large client-side storage."
    },
    {
      id: "web-u3-s1-q9",
      level: "hard",
      marks: "6M",
      q: "Contrast an **HTML4 Non-Semantic Layout** with an **HTML5 Semantic Layout**, explaining how semantic tags benefit both **Search Engine Crawlers** and **Screen Readers (WCAG Accessibility)**.",
      ans: "**Step 1 — HTML4 vs. HTML5:** HTML4 uses `<div id=\"header\">`, `<div id=\"nav\">`, `<div id=\"content\">`, `<div id=\"sidebar\">`, `<div id=\"footer\">`. HTML5 replaces them with `<header>`, `<nav>`, `<main>` (`<article>`/`<section>`), `<aside>`, and `<footer>`.\n**Step 2 — SEO Benefit:** Search crawlers distinguish primary content (`<main>`, `<article>`) from navigation (`<nav>`) and sidebars (`<aside>`), improving indexing accuracy.\n**Step 3 — Accessibility Benefit:** Screen readers expose semantic landmarks so visually impaired users can jump directly to `<nav>` or `<main>`.\n**Final Answer:** Semantic tags turn generic boxes into machine-readable landmarks for both SEO crawlers and assistive screen readers."
    },
    {
      id: "web-u3-s1-q10",
      level: "hard",
      marks: "4M",
      q: "Why does `<!DOCTYPE html>` in HTML5 differ so dramatically from HTML4 DOCTYPE declarations?",
      ans: "**Step 1:** Recall HTML4 DOCTYPEs: HTML4 was SGML-based and required long DTD URLs (Strict, Transitional, Frameset).\n**Step 2:** Explain HTML5: HTML5 is not SGML-based and needs no DTD reference; `<!DOCTYPE html>` is case-insensitive and serves solely to trigger browser Standards Mode.\n**Final Answer:** HTML5 is not based on SGML, so `<!DOCTYPE html>` needs no DTD URL and simply activates Standards Mode."
    }
  ],
  "web-u3-s2": [
    {
      id: "web-u3-s2-q1",
      level: "easy",
      marks: "2M",
      q: "State the semantic purpose of `<header>`, `<nav>`, `<main>`, and `<footer>` in HTML5.",
      ans: "**Step 1:** Define each structural landmark:\n- `<header>`: Branding, logo, main heading, or introductory content.\n- `<nav>`: Primary navigation links.\n- `<main>`: Unique dominant content of the page (used once per document).\n- `<footer>`: Closing metadata such as copyright notice, author info, and legal links.\n**Final Answer:** `<header>` = branding/intro, `<nav>` = navigation, `<main>` = unique core content, `<footer>` = closing metadata."
    },
    {
      id: "web-u3-s2-q2",
      level: "easy",
      marks: "2M",
      q: "What is the purpose of `<figure>` and `<figcaption>` in HTML5?",
      ans: "**Step 1:** Explain grouping: `<figure>` wraps a self-contained visual unit (image, diagram, chart, or code block).\n**Step 2:** Explain captioning: `<figcaption>` provides the official semantic caption bound to that figure.\n**Final Answer:** `<figure>` groups self-contained media/diagrams and `<figcaption>` attaches a semantic caption."
    },
    {
      id: "web-u3-s2-q3",
      level: "easy",
      marks: "1M",
      q: "Which HTML5 tag creates a native clickable accordion (expand/collapse widget) with zero JavaScript?",
      ans: "**Step 1:** Recall interactive HTML5 elements.\n`<details>` wraps the collapsible content, and `<summary>` defines its visible clickable heading.\n**Final Answer:** `<details>` paired with `<summary>`."
    },
    {
      id: "web-u3-s2-q4",
      level: "easy",
      marks: "2M",
      q: "What do `<mark>` and `<time datetime=\"...\">` represent in HTML5?",
      ans: "**Step 1 — `<mark>`:** Highlights relevant inline text (like a yellow marker for search matches).\n**Step 2 — `<time datetime=\"...\">`:** Encodes a human-readable date/time alongside a machine-readable ISO timestamp.\n**Final Answer:** `<mark>` highlights text; `<time>` provides machine-readable dates/times."
    },
    {
      id: "web-u3-s2-q5",
      level: "medium",
      marks: "4M",
      q: "Distinguish between `<section>` and `<article>` in HTML5, and explain whether one can be nested inside the other.",
      ans: "**Step 1 — `<article>`:** Represents a complete, independent, self-contained composition that makes sense if syndicated on its own (e.g., news story, blog post, product card).\n**Step 2 — `<section>`:** Represents a thematic grouping of content, typically with a heading.\n**Step 3 — Nesting:** Both directions are valid: a `<section>` (e.g., \"Sports\") can contain multiple `<article>` stories, and a long `<article>` can be divided into thematic `<section>` chapters.\n**Final Answer:** `<article>` is standalone/syndicatable; `<section>` is a thematic group; either can validly nest inside the other."
    },
    {
      id: "web-u3-s2-q6",
      level: "medium",
      marks: "4M",
      q: "Differentiate between `<progress>` and `<meter>` with proper HTML5 attribute examples.",
      ans: "**Step 1 — `<progress>`:** Displays real-time completion progress of an active task (e.g., file upload): `<progress value=\"70\" max=\"100\"></progress>`.\n**Step 2 — `<meter>`:** Displays a static scalar measurement within a known range (e.g., disk quota or battery level): `<meter value=\"0.8\" min=\"0\" max=\"1\"></meter>`.\n**Final Answer:** `<progress>` tracks dynamic task completion; `<meter>` measures a static scalar gauge within a range."
    },
    {
      id: "web-u3-s2-q7",
      level: "medium",
      marks: "4M",
      q: "List **three categories of deprecated/removed HTML4 tags** and give their modern HTML5/CSS replacements.",
      ans: "**Step 1 — Presentational Tags (`<font>`, `<center>`, `<big>`, `<strike>`):** Removed because they mixed style into markup $\\rightarrow$ Replaced by CSS (`font-family`, `text-align`, `text-decoration`).\n**Step 2 — Frame Tags (`<frameset>`, `<frame>`, `<noframes>`):** Removed because they broke Back button, URLs, and accessibility $\\rightarrow$ Replaced by CSS Flexbox/Grid or `<iframe>`.\n**Step 3 — Obsolete Plugin/Abbr Tags (`<applet>`, `<acronym>`):** Replaced by `<object>`/`<canvas>` and `<abbr>`.\n**Final Answer:** Presentational tags $\\rightarrow$ CSS; `<frameset>`/`<frame>` $\\rightarrow$ Flexbox/Grid/`<iframe>`; `<applet>`/`<acronym>` $\\rightarrow$ `<canvas>`/`<abbr>`."
    },
    {
      id: "web-u3-s2-q8",
      level: "medium",
      marks: "2M",
      q: "What is the role of `<aside>` and `<dialog>` in HTML5?",
      ans: "**Step 1 — `<aside>`:** Holds content tangentially related to the main content (sidebars, pull quotes, related links, ads).\n**Step 2 — `<dialog>`:** Provides a built-in semantic container for modal or non-modal popup dialogs.\n**Final Answer:** `<aside>` wraps related sidebars; `<dialog>` creates native modal/popup dialogs."
    },
    {
      id: "web-u3-s2-q9",
      level: "hard",
      marks: "6M",
      q: "Write a complete, valid **HTML5 Semantic Page Skeleton** containing `<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<aside>`, and `<footer>`.",
      ans: "**Step 1:** Assemble the semantic hierarchy cleanly:\n```html\n<!DOCTYPE html>\n<html lang=\"en\">\n<head>\n  <meta charset=\"UTF-8\">\n  <title>HTML5 Semantic Page</title>\n</head>\n<body>\n  <header><h1>Tech Portal</h1></header>\n  <nav><a href=\"#home\">Home</a> | <a href=\"#blog\">Blog</a></nav>\n  <main>\n    <section>\n      <h2>Latest News</h2>\n      <article>\n        <h3>HTML5 Overview</h3>\n        <p>Self-contained article content goes here.</p>\n      </article>\n    </section>\n    <aside><p>Related Links</p></aside>\n  </main>\n  <footer><p>&copy; 2026 Tech Portal</p></footer>\n</body>\n</html>\n```\n**Final Answer:** Uses `<!DOCTYPE html>`, `<meta charset=\"UTF-8\">`, and all seven semantic landmarks in proper hierarchy."
    },
    {
      id: "web-u3-s2-q10",
      level: "hard",
      marks: "4M",
      q: "Why does HTML5 use a **multi-format `<source>` fallback strategy** inside `<audio>` and `<video>`?",
      ans: "**Step 1:** Different browsers support different media codecs (e.g., MP4/H.264 vs. WebM/Ogg).\n**Step 2:** By listing multiple `<source>` tags inside `<video>` or `<audio>`, the browser scans top-to-bottom and plays the first format it supports, showing the inner fallback text only if none are supported.\n**Final Answer:** Multiple `<source>` tags ensure cross-browser playback by letting the browser pick the first compatible codec."
    }
  ],
  "web-u3-s3": [
    {
      id: "web-u3-s3-q1",
      level: "easy",
      marks: "2M",
      q: "List the **three standard audio formats** supported by HTML5 `<audio>` and their MIME types.",
      ans: "**Step 1:** Recall audio formats and MIME types:\n1. **MP3 (`audio/mpeg`):** Universal support, compact lossy compression.\n2. **WAV (`audio/wav`):** Uncompressed lossless studio quality, large files.\n3. **Ogg Vorbis (`audio/ogg`):** Open-source, patent-free lossy format.\n**Final Answer:** MP3 (`audio/mpeg`), WAV (`audio/wav`), and Ogg Vorbis (`audio/ogg`)."
    },
    {
      id: "web-u3-s3-q2",
      level: "easy",
      marks: "2M",
      q: "What is the default size of an HTML5 `<canvas>` element if `width` and `height` attributes are omitted?",
      ans: "**Step 1:** Recall the HTML5 specification default dimensions for `<canvas>`.\nIf `width` and `height` are omitted, `<canvas>` defaults to **$300\\text{ px} \\times 150\\text{ px}$** with no visible border.\n**Final Answer:** $300\\text{ px}$ wide by $150\\text{ px}$ high."
    },
    {
      id: "web-u3-s3-q3",
      level: "easy",
      marks: "1M",
      q: "Why do modern browsers block `<video autoplay>` unless the `muted` attribute is also present?",
      ans: "**Step 1:** Explain browser autoplay policy.\nTo prevent disruptive unexpected sound when pages load, browsers block unmuted `autoplay` until user interaction, allowing `autoplay` only when `muted` is set.\n**Final Answer:** Modern browsers block autoplay with sound; adding `muted` permits automatic playback."
    },
    {
      id: "web-u3-s3-q4",
      level: "easy",
      marks: "2M",
      q: "What are the `poster` and `<track>` features in an HTML5 `<video>` element?",
      ans: "**Step 1 — `poster`:** Video-only attribute specifying a thumbnail image URL shown before playback begins.\n**Step 2 — `<track>`:** Child element that attaches WebVTT (`.vtt`) closed captions or multi-language subtitles to the video player.\n**Final Answer:** `poster` sets the preview thumbnail; `<track>` attaches `.vtt` subtitles/captions."
    },
    {
      id: "web-u3-s3-q5",
      level: "medium",
      marks: "4M",
      q: "Explain the **HTML5 Canvas Coordinate System** and why it differs from standard Cartesian math graphs.",
      ans: "**Step 1 — Origin:** The origin `(0, 0)` is located at the **TOP-LEFT corner** of the canvas.\n**Step 2 — Axes Direction:** `X` increases moving **RIGHT**, and `Y` increases moving **DOWNWARD**.\n**Step 3 — Difference from Math Graphs:** In standard math graphs, `Y` increases upward from the bottom-left; in Canvas, higher `Y` values sit lower on the screen.\n**Final Answer:** Origin `(0, 0)` is top-left; `+X` goes right and `+Y` goes downward."
    },
    {
      id: "web-u3-s3-q6",
      level: "medium",
      marks: "4M",
      q: "List the **4-Step Canvas 2D Drawing Workflow** with JavaScript syntax.",
      ans: "**Step 1 — Declare Container:** Add `<canvas id=\"myCanvas\" width=\"400\" height=\"200\"></canvas>` in HTML.\n**Step 2 — Grab 2D Context:** `const ctx = document.getElementById('myCanvas').getContext('2d');`\n**Step 3 — Configure Paint Styles:** Set `ctx.fillStyle`, `ctx.strokeStyle`, and `ctx.lineWidth`.\n**Step 4 — Invoke Drawing Commands:** Call `fillRect()`, `arc()`, `moveTo()`, `lineTo()`, `stroke()`, or `fill()`.\n**Final Answer:** 1. `<canvas>` $\\rightarrow$ 2. `getContext('2d')` $\\rightarrow$ 3. Set styles $\\rightarrow$ 4. Draw shapes/paths."
    },
    {
      id: "web-u3-s3-q7",
      level: "medium",
      marks: "4M",
      q: "Write HTML5 `<video>` code (`480x270`) with `controls`, `poster=\"preview.jpg\"`, MP4 + WebM fallback `<source>` tags, and an English `<track>` subtitle file.",
      ans: "**Step 1:** Combine attributes, `<source>`, and `<track>`:\n```html\n<video width=\"480\" height=\"270\" controls poster=\"preview.jpg\">\n  <source src=\"demo.mp4\" type=\"video/mp4\">\n  <source src=\"demo.webm\" type=\"video/webm\">\n  <track src=\"subtitles_en.vtt\" kind=\"subtitles\" srclang=\"en\" label=\"English\">\n  Your browser does not support HTML5 video.\n</video>\n```\n**Final Answer:** Includes `controls`, `poster`, ordered `<source>` tags (`mp4`, `webm`), `<track>`, and fallback text."
    },
    {
      id: "web-u3-s3-q8",
      level: "medium",
      marks: "2M",
      q: "Explain the `preload` attribute values (`none`, `metadata`, `auto`) and `loop` on `<audio>`/`<video>`.",
      ans: "**Step 1 — `preload`:** Hints how much media to buffer before play: `none` (do not preload), `metadata` (load duration/dimensions only), `auto` (browser may buffer entire file).\n**Step 2 — `loop`:** Automatically restarts playback from the beginning when media ends.\n**Final Answer:** `preload` controls buffering (`none`/`metadata`/`auto`); `loop` replays media continuously."
    },
    {
      id: "web-u3-s3-q9",
      level: "hard",
      marks: "6M",
      q: "Write JavaScript Canvas 2D code to draw a solid `#0369a1` rectangle at `(20, 20)` of size `100x60` and an outlined full circle centered at `(200, 75)` with radius `40`.",
      ans: "**Step 1 — Get 2D Context:** Access `<canvas id=\"board\">` and `getContext('2d')`.\n**Step 2 — Draw Filled Rectangle:** Set `fillStyle = '#0369a1'` and call `fillRect(20, 20, 100, 60)`.\n**Step 3 — Draw Full Circle:** Call `beginPath()`, `arc(200, 75, 40, 0, 2 * Math.PI)`, and `stroke()`.\n```js\nconst c = document.getElementById('board');\nconst ctx = c.getContext('2d');\nctx.fillStyle = '#0369a1';\nctx.fillRect(20, 20, 100, 60);\nctx.beginPath();\nctx.arc(200, 75, 40, 0, 2 * Math.PI);\nctx.stroke();\n```\n**Final Answer:** Uses `fillRect(20, 20, 100, 60)` and `arc(200, 75, 40, 0, 2 * Math.PI)` with `stroke()`."
    },
    {
      id: "web-u3-s3-q10",
      level: "hard",
      marks: "4M",
      q: "Explain the exact difference between `fillRect(x, y, w, h)`, `strokeRect(x, y, w, h)`, and `clearRect(x, y, w, h)` in Canvas 2D.",
      ans: "**Step 1 — `fillRect(x, y, w, h)`:** Draws a solid rectangle filled with `ctx.fillStyle`.\n**Step 2 — `strokeRect(x, y, w, h)`:** Draws only the rectangular outline using `ctx.strokeStyle` and `ctx.lineWidth`.\n**Step 3 — `clearRect(x, y, w, h)`:** Erases all pixels in the specified rectangle back to transparent.\n**Final Answer:** `fillRect` paints solid interior, `strokeRect` paints outline, and `clearRect` erases to transparent."
    }
  ],
  "web-u3-s4": [
    {
      id: "web-u3-s4-q1",
      level: "easy",
      marks: "2M",
      q: "What is **Same-Origin Isolation** in HTML5 Web Storage?",
      ans: "**Step 1 — Definition of Origin:** An origin is the combination of **Protocol + Domain + Port** (e.g., `https://siteA.com:443`).\n**Step 2 — Isolation Rule:** Pages from `siteA.com` cannot read or modify `localStorage` or `sessionStorage` written by `siteB.com`.\n**Final Answer:** Storage is strictly isolated per `(Protocol, Domain, Port)` origin for security."
    },
    {
      id: "web-u3-s4-q2",
      level: "easy",
      marks: "2M",
      q: "List the **four primary methods** of `localStorage` / `sessionStorage`.",
      ans: "**Step 1:** Recall the key-value API methods:\n1. `setItem(\"key\", \"value\")` — Save or update a key.\n2. `getItem(\"key\")` — Read value (returns `null` if missing).\n3. `removeItem(\"key\")` — Delete a single key.\n4. `clear()` — Wipe all keys for that origin.\n**Final Answer:** `setItem`, `getItem`, `removeItem`, and `clear`."
    },
    {
      id: "web-u3-s4-q3",
      level: "easy",
      marks: "1M",
      q: "Why must you use `JSON.stringify()` and `JSON.parse()` when storing JavaScript objects in `localStorage`?",
      ans: "**Step 1:** Recall the Web Storage data type rule: Web Storage stores **strings only**.\n**Step 2:** Storing an object directly converts it to `\"[object Object]\"`. Therefore, serialize with `JSON.stringify(obj)` on write and deserialize with `JSON.parse(str)` on read.\n**Final Answer:** Web Storage only accepts strings, so objects must be converted with `JSON.stringify()` and restored with `JSON.parse()`."
    },
    {
      id: "web-u3-s4-q4",
      level: "easy",
      marks: "2M",
      q: "What is the purpose of `<datalist>` and `<output>` in HTML5 forms?",
      ans: "**Step 1 — `<datalist>`:** Provides an autocomplete suggestion list for an `<input>` while still allowing the user to type custom text.\n**Step 2 — `<output>`:** Semantically displays a live calculated result bound to form controls.\n**Final Answer:** `<datalist>` gives autocomplete suggestions; `<output>` displays calculated form values."
    },
    {
      id: "web-u3-s4-q5",
      level: "medium",
      marks: "4M",
      q: "Compare **HTML5 Canvas (`<canvas>`)** and **SVG (`<svg>`)** across Graphic Type, Drawing Method, DOM/Events, and Performance Sweet Spot.",
      ans: "**Step 1 — Graphic Type:** Canvas is **Raster (pixel-based)** and blurs when zoomed; SVG is **Vector (math-based)** and stays sharp at any zoom.\n**Step 2 — How Drawn:** Canvas is drawn imperatively via JavaScript API; SVG is declared with XML tags (`<rect>`, `<circle>`, `<path>`).\n**Step 3 — DOM & Events:** Canvas is a single bitmap (no per-shape DOM events); every SVG shape is a DOM node supporting click/hover events.\n**Step 4 — Performance Sweet Spot:** Canvas excels at high-speed 2D games and $10{,}000+$ objects; SVG excels at logos, icons, maps, and responsive UI charts.\n**Final Answer:** Canvas = raster JS bitmap for games/animations; SVG = scalable XML DOM vectors for icons/charts."
    },
    {
      id: "web-u3-s4-q6",
      level: "medium",
      marks: "4M",
      q: "Compare **HTTP Cookies**, **`localStorage`**, and **`sessionStorage`** across Storage Capacity, Expiration, Sent with HTTP Requests, and Tab Scope.",
      ans: "**Step 1 — Capacity:** Cookies $\\approx 4\\text{ KB}$; `localStorage` $5 - 10\\text{ MB}$; `sessionStorage` $5\\text{ MB}$.\n**Step 2 — Expiration:** Cookies = manual expiry date; `localStorage` = permanent until deleted; `sessionStorage` = cleared when tab closes.\n**Step 3 — Sent with HTTP Requests:** Cookies = **Yes** (every request); `localStorage` & `sessionStorage` = **No** (client-side only).\n**Step 4 — Tab Scope:** Cookies & `localStorage` = shared across same-origin tabs; `sessionStorage` = isolated to one tab only.\n**Final Answer:** Cookies ($4\\text{ KB}$, sent over HTTP) handle auth tokens; `localStorage` persists across tabs; `sessionStorage` is single-tab temporary."
    },
    {
      id: "web-u3-s4-q7",
      level: "medium",
      marks: "4M",
      q: "Write JavaScript code to save `{ name: \"Riya\", sem: 1 }` into `localStorage` under the key `\"student\"`, then read and parse it back.",
      ans: "**Step 1:** Serialize the object with `JSON.stringify()` and call `setItem()`.\n**Step 2:** Read with `getItem()` and parse with `JSON.parse()`.\n```js\nconst user = { name: \"Riya\", sem: 1 };\nlocalStorage.setItem(\"student\", JSON.stringify(user));\nconst loaded = JSON.parse(localStorage.getItem(\"student\"));\n```\n**Final Answer:** `localStorage.setItem(\"student\", JSON.stringify(user))` followed by `JSON.parse(localStorage.getItem(\"student\"))`."
    },
    {
      id: "web-u3-s4-q8",
      level: "medium",
      marks: "2M",
      q: "List **four** new HTML5 `<input>` types and describe the native UI or validation behavior each provides.",
      ans: "**Step 1:** Pick four HTML5 input types:\n1. `type=\"email\"`: Validates `@` domain syntax and opens email keyboard on mobile.\n2. `type=\"date\"`: Renders a native calendar picker (prevents DD/MM vs. MM/DD ambiguity).\n3. `type=\"number\"` / `range`: Numeric spinner or visual slider constrained by `min`, `max`, `step`.\n4. `type=\"color\"`: Opens OS color picker and returns a hex string (e.g., `#c2410c`).\n**Final Answer:** `email`, `date`, `number`/`range`, and `color` provide built-in validation and native OS widgets."
    },
    {
      id: "web-u3-s4-q9",
      level: "hard",
      marks: "4M",
      q: "Given a storage requirement, trace the **Client-Side Storage Decision Flowchart** to choose between **Cookies**, **`sessionStorage`**, and **`localStorage`**.",
      ans: "**Step 1 — Check Server Transmission:** Does the server need this data attached on every HTTP request? If **YES** $\\rightarrow$ use **HTTP Cookies** ($\\le 4\\text{ KB}$, e.g., auth tokens).\n**Step 2 — Check Tab Persistence:** If **NO**, must the data survive closing the browser tab? If **NO** $\\rightarrow$ use **`sessionStorage`** ($5\\text{ MB}$, cleared on close, e.g., multi-step wizard).\n**Step 3 — Long-Term Client Data:** If **YES** $\\rightarrow$ use **`localStorage`** ($5-10\\text{ MB}$, permanent, e.g., theme preference).\n*(Security Rule: Never store raw passwords in any client storage.)*\n**Final Answer:** Sent on every HTTP request $\\rightarrow$ Cookies; survives tab close $\\rightarrow$ `localStorage`; single-tab only $\\rightarrow$ `sessionStorage`."
    },
    {
      id: "web-u3-s4-q10",
      level: "hard",
      marks: "4M",
      q: "How do `localStorage.length` and `localStorage.key(index)` help inspect all stored entries, and why is storing raw passwords in `localStorage` a security mistake?",
      ans: "**Step 1 — Inspection:** `localStorage.length` returns the number of stored keys, and `localStorage.key(i)` returns the key name at index `i`, allowing iteration over all items.\n**Step 2 — Security Risk:** `localStorage` is readable by any JavaScript running on the origin; if an XSS (Cross-Site Scripting) vulnerability occurs, attackers can steal any sensitive data stored there.\n**Final Answer:** `length` and `key(i)` enumerate keys; raw passwords must never be stored in `localStorage` due to XSS exposure."
    }
  ],
  "web-u3-s5": [
    {
      id: "web-u3-s5-q1",
      level: "easy",
      marks: "2M",
      q: "State the exact function of the HTML5 form attributes `required`, `placeholder`, `autofocus`, and `novalidate`.",
      ans: "**Step 1:** Define each attribute:\n- `required`: Blocks form submission if the field is empty.\n- `placeholder`: Displays faint hint text inside an empty input.\n- `autofocus`: Automatically focuses the input when the page loads.\n- `novalidate`: Placed on `<form>` to bypass native browser validation on submit.\n**Final Answer:** `required` enforces non-empty input, `placeholder` shows hints, `autofocus` sets initial focus, and `novalidate` disables native validation."
    },
    {
      id: "web-u3-s5-q2",
      level: "easy",
      marks: "2M",
      q: "What do the `pattern` and `multiple` attributes do on an `<input>` element?",
      ans: "**Step 1 — `pattern`:** Validates text input against a Regular Expression before submission.\n**Step 2 — `multiple`:** Allows selecting multiple files (on `type=\"file\"`) or comma-separated emails (on `type=\"email\"`).\n**Final Answer:** `pattern` enforces regex matching; `multiple` allows multi-file or multi-value entry."
    },
    {
      id: "web-u3-s5-q3",
      level: "easy",
      marks: "1M",
      q: "In an HTML5 Canvas Bar Chart, why do we compute a bar's top-left Y-coordinate as $y_{\\text{top}} = \\text{baselineY} - \\text{scaledHeight}$?",
      ans: "**Step 1:** Recall Canvas coordinate orientation: `Y = 0` is at the top and `Y` increases downward.\n**Step 2:** Because `fillRect(x, y, w, h)` draws downward from `(x, y)`, a bar rising upward from `baselineY` must start `scaledHeight` pixels above `baselineY`.\n**Final Answer:** Because Canvas Y grows downward, subtracting the bar height from `baselineY` places the bar's top edge correctly."
    },
    {
      id: "web-u3-s5-q4",
      level: "easy",
      marks: "2M",
      q: "State the formula to calculate the wedge angle (in radians) for a slice with value $v_i$ in a Canvas **Pie Chart**.",
      ans: "**Step 1:** Sum all slice values: $\\text{Total} = \\sum v_i$.\n**Step 2:** Multiply the fraction $v_i / \\text{Total}$ by a full circle ($2\\pi$ radians).\n**Final Answer:** $\\text{sliceAngle} = \\left(\\frac{v_i}{\\text{Total}}\\right) \\times 2\\pi$ radians."
    },
    {
      id: "web-u3-s5-q5",
      level: "medium",
      marks: "4M",
      q: "Compare the **three ways to build Graphs & Charts in HTML5** (Canvas, SVG, and Charting Libraries).",
      ans: "**Step 1 — Native HTML5 Canvas Charts:** Uses `<canvas>` + 2D API (`fillRect`, `lineTo`, `arc`, `fillText`) to compute pixels mathematically; great for exams and live sensor plots.\n**Step 2 — Native HTML5 SVG Charts:** Uses declarative XML (`<rect>`, `<polyline>`, `<path>`); stays razor-sharp at any zoom and supports hover events on individual bars.\n**Step 3 — Charting Libraries:** Production libraries over Canvas (e.g., **Chart.js**) or SVG (e.g., **D3.js**, **Google Charts**) automate axes, legends, tooltips, and animations.\n**Final Answer:** Native Canvas (pixel math), Native SVG (scalable DOM shapes), and Libraries like Chart.js/D3.js (automated production charts)."
    },
    {
      id: "web-u3-s5-q6",
      level: "medium",
      marks: "4M",
      q: "Trace the **4-step mathematical blueprint** to draw a **Line Chart** in HTML5 Canvas.",
      ans: "**Step 1:** Draw X and Y axes and grid lines; map each data point `(xi, yi)` to Canvas pixel coordinates.\n**Step 2:** Call `ctx.beginPath()` and `ctx.moveTo(x0, y0)` at the first point.\n**Step 3:** Loop through remaining points calling `ctx.lineTo(xi, yi)`, then call `ctx.stroke()` to connect the trend line.\n**Step 4:** Mark each vertex with a dot using `ctx.arc(xi, yi, 4, 0, 2 * Math.PI)`.\n**Final Answer:** Axes/scaling $\\rightarrow$ `beginPath()` + `moveTo(x0, y0)` $\\rightarrow$ `lineTo()` loop + `stroke()` $\\rightarrow$ `arc()` vertex dots."
    },
    {
      id: "web-u3-s5-q7",
      level: "medium",
      marks: "4M",
      q: "Write an HTML5 `<form>` containing a required `email` field with `autofocus`, a required `date` field, a `range` slider (`1` to `10`, default `8`), and a `<datalist>` for branch selection (`CSE`, `AIML`, `ECE`).",
      ans: "**Step 1:** Combine HTML5 input types and `<datalist>`:\n```html\n<form action=\"/register\" method=\"post\">\n  <label>Email:</label>\n  <input type=\"email\" name=\"mail\" placeholder=\"name@college.edu\" required autofocus>\n  <label>Birth Date:</label>\n  <input type=\"date\" name=\"dob\" required>\n  <label>Rating (1-10):</label>\n  <input type=\"range\" name=\"rate\" min=\"1\" max=\"10\" value=\"8\">\n  <label>Branch:</label>\n  <input list=\"branches\" name=\"branch\" placeholder=\"Select branch\">\n  <datalist id=\"branches\">\n    <option value=\"CSE\"><option value=\"AIML\"><option value=\"ECE\">\n  </datalist>\n  <button type=\"submit\">Register</button>\n</form>\n```\n**Final Answer:** Uses `type=\"email\"`, `type=\"date\"`, `type=\"range\"`, and `<input list=\"branches\">` bound to `<datalist id=\"branches\">`."
    },
    {
      id: "web-u3-s5-q8",
      level: "medium",
      marks: "2M",
      q: "Trace the **HTML5 Native Form Validation Flowchart** when a user clicks Submit.",
      ans: "**Step 1:** User fills the HTML5 form and clicks Submit.\n**Step 2:** Browser checks if `novalidate` is present on `<form>`. If not, it runs native validation (`required`, `type`, `pattern`, `min`/`max`).\n**Step 3:** If **Invalid**, submission is blocked and a browser tooltip warning appears. If **Valid**, data is sent via `GET`/`POST` to the server.\n**Final Answer:** Submit $\\rightarrow$ Check `novalidate` $\\rightarrow$ Native validation $\\rightarrow$ Valid sends to server; Invalid blocks & shows tooltip."
    },
    {
      id: "web-u3-s5-q9",
      level: "hard",
      marks: "6M",
      q: "Given `values = [60, 120, 90, 140]`, `baselineY = 160`, `barWidth = 40`, and starting `x = 30` with step `65`, compute the exact `(x, y, w, h)` arguments passed to `ctx.fillRect()` for all 4 bars, and write the Canvas loop.",
      ans: "**Step 1 — Compute Coordinates:**\n- `i = 0`: $x = 30 + 0(65) = 30$, $y = 160 - 60 = 100$ $\\rightarrow$ `fillRect(30, 100, 40, 60)`\n- `i = 1`: $x = 30 + 1(65) = 95$, $y = 160 - 120 = 40$ $\\rightarrow$ `fillRect(95, 40, 40, 120)`\n- `i = 2`: $x = 30 + 2(65) = 160$, $y = 160 - 90 = 70$ $\\rightarrow$ `fillRect(160, 70, 40, 90)`\n- `i = 3`: $x = 30 + 3(65) = 225$, $y = 160 - 140 = 20$ $\\rightarrow$ `fillRect(225, 20, 40, 140)`\n**Step 2 — JavaScript Loop:**\n```js\nconst ctx = document.getElementById(\"barChart\").getContext(\"2d\");\nconst values = [60, 120, 90, 140];\nfor (let i = 0; i < values.length; i++) {\n  ctx.fillRect(30 + i * 65, 160 - values[i], 40, values[i]);\n}\n```\n**Final Answer:** `(30, 100, 40, 60)`, `(95, 40, 40, 120)`, `(160, 70, 40, 90)`, `(225, 20, 40, 140)`."
    },
    {
      id: "web-u3-s5-q10",
      level: "hard",
      marks: "4M",
      q: "A Pie Chart has three slices with values `50`, `30`, and `20`. Calculate the exact `startAngle` and `endAngle` (in radians, in terms of $\\pi$) for each slice starting from `0`.",
      ans: "**Step 1 — Total:** $\\text{Total} = 50 + 30 + 20 = 100$.\n**Step 2 — Slice 1 (`50`):** $\\theta_1 = \\frac{50}{100} \\times 2\\pi = \\pi$. Range: `0` to `π`.\n**Step 3 — Slice 2 (`30`):** $\\theta_2 = \\frac{30}{100} \\times 2\\pi = 0.6\\pi$. Range: `π` to `1.6π`.\n**Step 4 — Slice 3 (`20`):** $\\theta_3 = \\frac{20}{100} \\times 2\\pi = 0.4\\pi$. Range: `1.6π` to `2π`.\n**Final Answer:** Slice 1: $[0, \\pi]$; Slice 2: $[\\pi, 1.6\\pi]$; Slice 3: $[1.6\\pi, 2\\pi]$."
    }
  ],
  "web-u4-s1": [
    {
      id: "web-u4-s1-q1",
      level: "easy",
      marks: "2M",
      q: "What does **CSS** stand for, and what is meant by **Separation of Concerns** in web design?",
      ans: "**Step 1 — Expansion:** CSS stands for **Cascading Style Sheets**, developed by the **W3C**.\n**Step 2 — Separation of Concerns:** HTML defines the semantic structure and content (headings, paragraphs, tables), while CSS independently controls visual presentation (colors, fonts, spacing, layout).\n**Final Answer:** CSS = Cascading Style Sheets; Separation of Concerns keeps HTML structure separate from CSS visual styling."
    },
    {
      id: "web-u4-s1-q2",
      level: "easy",
      marks: "2M",
      q: "Break down the **Anatomy of a CSS Rule-Set** using `h1 { color: navy; font-size: 24px; }`.",
      ans: "**Step 1:** Label each syntactic part:\n- **Selector:** `h1` (targets all `<h1>` elements)\n- **Declaration Block:** `{ color: navy; font-size: 24px; }`\n- **Declarations:** `color: navy;` and `font-size: 24px;` (each is `property: value;`)\n- **Terminator:** `;` separates declarations\n**Final Answer:** Rule-set = Selector + `{` + `property: value;` declarations + `}`."
    },
    {
      id: "web-u4-s1-q3",
      level: "easy",
      marks: "1M",
      q: "How do you write a single-line or multi-line **comment** in CSS?",
      ans: "**Step 1:** Recall CSS comment delimiters (note: `//` is NOT valid in standard CSS).\nCSS comments start with `/*` and end with `*/`.\n**Final Answer:** `/* This is a CSS comment */`."
    },
    {
      id: "web-u4-s1-q4",
      level: "easy",
      marks: "2M",
      q: "Give **three** key advantages of using CSS over pure HTML styling tags like `<font>`.",
      ans: "**Step 1:** List three benefits:\n1. **Consistency:** One external stylesheet enforces uniform branding across hundreds of pages.\n2. **Reduced Bandwidth:** Eliminates repetitive inline HTML formatting tags, making pages load faster.\n3. **Easy Maintenance:** Editing one CSS rule updates every linked page automatically.\n**Final Answer:** Cross-page consistency, reduced page size/bandwidth, and centralized maintenance."
    },
    {
      id: "web-u4-s1-q5",
      level: "medium",
      marks: "4M",
      q: "Describe the **4-step Browser CSS Processing Mechanism** from HTML/CSS files to pixels on screen.",
      ans: "**Step 1 — HTML Parsing:** Browser parses HTML and builds the **DOM** tree.\n**Step 2 — CSS Parsing:** Browser parses external, embedded, and inline CSS into the **CSSOM** tree.\n**Step 3 — Style Resolution (Cascade):** Matching rules are applied to DOM nodes; conflicts resolve via specificity and source order.\n**Step 4 — Layout & Painting:** Browser computes box geometry and paints pixels onto the screen.\n**Final Answer:** HTML $\\rightarrow$ DOM, CSS $\\rightarrow$ CSSOM, Cascade resolution, then Layout & Paint."
    },
    {
      id: "web-u4-s1-q6",
      level: "medium",
      marks: "4M",
      q: "Compare the **three methods of inserting CSS** into HTML (**Inline**, **Embedded/Internal**, and **External**) in terms of syntax, scope, and caching.",
      ans: "**Step 1 — Inline CSS:** Written in the element's `style=\"...\"` attribute; applies to that single element only; not cached; cannot use pseudo-classes like `:hover`.\n**Step 2 — Embedded (Internal) CSS:** Placed inside `<style>` in `<head>`; applies to that single HTML document; not cached independently.\n**Step 3 — External CSS:** Linked via `<link rel=\"stylesheet\" href=\"style.css\">`; shared across an entire multi-page site and **cached by the browser** for faster repeat loads.\n**Final Answer:** Inline = single tag; Embedded = single page (`<style>`); External = multi-page & browser-cached (`<link>`)."
    },
    {
      id: "web-u4-s1-q7",
      level: "medium",
      marks: "4M",
      q: "Compute the 4-tuple **Specificity Weight `(a, b, c, d)`** for: `*`, `p`, `.note`, `#banner`, `div p`, and `a:hover`.",
      ans: "**Step 1:** Recall `(a = Inline, b = ID, c = Class/Pseudo-class/Attr, d = Element/Pseudo-element)`:\n- `*` (Universal): `(0, 0, 0, 0)`\n- `p` (1 Element): `(0, 0, 0, 1)`\n- `.note` (1 Class): `(0, 0, 1, 0)`\n- `#banner` (1 ID): `(0, 1, 0, 0)`\n- `div p` (2 Elements): `(0, 0, 0, 2)`\n- `a:hover` (1 Element + 1 Pseudo-class): `(0, 0, 1, 1)`\n**Final Answer:** `*` = `(0,0,0,0)`, `p` = `(0,0,0,1)`, `.note` = `(0,0,1,0)`, `#banner` = `(0,1,0,0)`, `div p` = `(0,0,0,2)`, `a:hover` = `(0,0,1,1)`."
    },
    {
      id: "web-u4-s1-q8",
      level: "medium",
      marks: "2M",
      q: "What does the word **\"Cascading\"** in Cascading Style Sheets mean?",
      ans: "**Step 1:** Explain conflict resolution.\nWhen multiple style rules target the same HTML element, the browser resolves conflicts deterministically using a priority hierarchy called **the Cascade** (based on origin, `!important`, specificity, and source order).\n**Final Answer:** It refers to the deterministic priority algorithm that resolves conflicting style rules."
    },
    {
      id: "web-u4-s1-q9",
      level: "hard",
      marks: "4M",
      q: "Why is **Inline CSS** discouraged in production websites despite having higher normal cascade priority than External CSS?",
      ans: "**Step 1:** Identify maintenance and architectural flaws:\n1. **Violates Separation of Concerns:** Mixes visual presentation into HTML markup.\n2. **Code Bloat & Zero Reuse:** Duplicating `style=\"...\"` on many elements increases HTML file size and prevents browser stylesheet caching.\n3. **Missing Features:** Inline CSS cannot style pseudo-classes (like `:hover`) or media queries.\n**Final Answer:** It bloats HTML, prevents caching, breaks separation of concerns, and lacks pseudo-class/media-query support."
    },
    {
      id: "web-u4-s1-q10",
      level: "hard",
      marks: "4M",
      q: "Compare the specificity of `#nav ul li a` versus `.menu .item .link:hover` and state which rule wins if both target the same `<a>` element.",
      ans: "**Step 1 — Compute `#nav ul li a`:** 1 ID (`#nav`), 0 Classes, 3 Elements (`ul`, `li`, `a`) $\\rightarrow$ `(0, 1, 0, 3)`.\n**Step 2 — Compute `.menu .item .link:hover`:** 0 IDs, 4 Classes/Pseudo-classes (`.menu`, `.item`, `.link`, `:hover`), 0 Elements $\\rightarrow$ `(0, 0, 4, 0)`.\n**Step 3 — Compare Left to Right:** In column `b` (IDs), $1 > 0$.\n**Final Answer:** `#nav ul li a` `(0,1,0,3)` wins over `.menu .item .link:hover` `(0,0,4,0)` because 1 ID beats any number of classes."
    }
  ],
  "web-u4-s2": [
    {
      id: "web-u4-s2-q1",
      level: "easy",
      marks: "2M",
      q: "List the **five tiers** of the CSS Specificity Hierarchy Ladder from highest priority to lowest.",
      ans: "**Step 1:** Order the cascade tiers:\n1. `!important` (overrides all normal rules)\n2. Inline Styles (`(1, 0, 0, 0)`)\n3. ID Selectors (`(0, 1, 0, 0)`)\n4. Class / Pseudo-class / Attribute Selectors (`(0, 0, 1, 0)`)\n5. Element / Type / Pseudo-element Selectors (`(0, 0, 0, 1)`)\n**Final Answer:** `!important` > Inline > ID > Class/Pseudo-class > Element."
    },
    {
      id: "web-u4-s2-q2",
      level: "easy",
      marks: "2M",
      q: "State the **five generic CSS font families** and give one example of each.",
      ans: "**Step 1:** List the five generic families:\n1. `serif` (e.g., Times New Roman, Georgia)\n2. `sans-serif` (e.g., Arial, Helvetica, Verdana)\n3. `monospace` (e.g., Courier New, Consolas)\n4. `cursive` (e.g., Brush Script)\n5. `fantasy` (e.g., Impact)\n**Final Answer:** `serif`, `sans-serif`, `monospace`, `cursive`, and `fantasy`."
    },
    {
      id: "web-u4-s2-q3",
      level: "easy",
      marks: "1M",
      q: "What numeric `font-weight` values correspond to `normal` and `bold`?",
      ans: "**Step 1:** Recall the 100–900 `font-weight` scale.\n- `normal` = `400`\n- `bold` = `700`\n**Final Answer:** `normal` = `400`; `bold` = `700`."
    },
    {
      id: "web-u4-s2-q4",
      level: "easy",
      marks: "2M",
      q: "What is the difference between `text-transform: uppercase` and `font-variant: small-caps`?",
      ans: "**Step 1 — `text-transform: uppercase`:** Converts all letters visually to full-sized uppercase characters.\n**Step 2 — `font-variant: small-caps`:** Renders lowercase letters as smaller-height uppercase glyphs while keeping true uppercase letters larger.\n**Final Answer:** `uppercase` makes all letters full caps; `small-caps` turns lowercase letters into smaller capitals."
    },
    {
      id: "web-u4-s2-q5",
      level: "medium",
      marks: "4M",
      q: "Trace the final rendered `color` and `font-size` for `<p style=\"color: red;\">Hello</p>` when `style.css` sets `p { color: blue; font-size: 14px; }` and an embedded `<style>` after `<link>` sets `p { color: green; }`.",
      ans: "**Step 1 — Evaluate `color`:** Three rules conflict: External (`blue`), Embedded (`green`), and Inline (`red`). Inline CSS has specificity `(1, 0, 0, 0)`, overriding both sheets $\\rightarrow$ `color: red`.\n**Step 2 — Evaluate `font-size`:** Only External CSS defines `font-size: 14px`; neither Embedded nor Inline overrides it, so properties merge across stylesheets $\\rightarrow$ `font-size: 14px`.\n**Final Answer:** Final `color` = `red`; final `font-size` = `14px`."
    },
    {
      id: "web-u4-s2-q6",
      level: "medium",
      marks: "4M",
      q: "Explain the CSS `white-space` values `normal`, `nowrap`, `pre`, and `pre-wrap`.",
      ans: "**Step 1 — `normal`:** Collapses multiple spaces/newlines and wraps text at container edges.\n**Step 2 — `nowrap`:** Collapses spaces but prevents line wrapping (text stays on one line).\n**Step 3 — `pre`:** Preserves exact spaces and newlines (like HTML `<pre>`) and does not wrap.\n**Step 4 — `pre-wrap`:** Preserves exact spaces and newlines while still wrapping at container edges.\n**Final Answer:** `normal` (collapse+wrap), `nowrap` (collapse+no wrap), `pre` (preserve+no wrap), `pre-wrap` (preserve+wrap)."
    },
    {
      id: "web-u4-s2-q7",
      level: "medium",
      marks: "4M",
      q: "State the **mandatory rule** for the CSS `font` shorthand property and explain the difference between `font-style: italic` and `oblique`.",
      ans: "**Step 1 — `font` Shorthand Rule:** Syntax is `font: [font-style] [font-variant] [font-weight] font-size[/line-height] font-family;`. Both **`font-size` and `font-family` are mandatory** and must appear last in that exact order.\n**Step 2 — `italic` vs. `oblique`:** `italic` selects a true cursive-styled italic typeface designed by the font author; `oblique` mechanically slants the normal upright glyphs.\n**Final Answer:** `font-size` and `font-family` are mandatory and last; `italic` uses a dedicated italic face while `oblique` slants normal glyphs."
    },
    {
      id: "web-u4-s2-q8",
      level: "medium",
      marks: "2M",
      q: "Compare `px`, `pt`, `em`, and `rem` CSS font-size units.",
      ans: "**Step 1:** Identify reference bases:\n- `px`: Absolute screen pixel ($1/96\\text{ in}$; default root = $16\\text{px}$).\n- `pt`: Absolute print point ($1/72\\text{ in}$; $1\\text{pt} \\approx 1.333\\text{px}$, $12\\text{pt} = 16\\text{px}$).\n- `em`: Relative to the **parent** element's computed `font-size` (compounds in nested elements).\n- `rem`: Relative strictly to the **root `<html>`** `font-size` (never compounds).\n**Final Answer:** `px`/`pt` are absolute; `em` scales from parent (compounds); `rem` scales from root `<html>`."
    },
    {
      id: "web-u4-s2-q9",
      level: "hard",
      marks: "6M",
      q: "Given `html { font-size: 16px; }`, outer `div { font-size: 1.5em; }`, inner `p.a { font-size: 1.5em; line-height: 1.5; }` inside `div`, and inner `p.b { font-size: 1.5rem; }` inside `div`, compute the exact pixel `font-size` of `div`, `p.a`, and `p.b`, plus the `line-height` of `p.a` in pixels.",
      ans: "**Step 1 — Outer `div` (`1.5em`):** Parent is `<html>` ($16\\text{px}$), so `div` = $1.5 \\times 16\\text{px} = 24\\text{px}$.\n**Step 2 — Inner `p.a` (`1.5em`):** `em` compounds from its parent `div` ($24\\text{px}$), so `p.a` = $1.5 \\times 24\\text{px} = 36\\text{px}$.\n**Step 3 — `line-height` of `p.a` (`1.5` unitless):** $1.5 \\times 36\\text{px} = 54\\text{px}$.\n**Step 4 — Inner `p.b` (`1.5rem`):** `rem` always references root `<html>` ($16\\text{px}$), so `p.b` = $1.5 \\times 16\\text{px} = 24\\text{px}$.\n**Final Answer:** `div` = $24\\text{px}$, `p.a` = $36\\text{px}$ (`line-height` = $54\\text{px}$), `p.b` = $24\\text{px}$."
    },
    {
      id: "web-u4-s2-q10",
      level: "hard",
      marks: "4M",
      q: "Explain the syntax of `text-shadow` and `text-decoration`, and state why a **unitless `line-height`** (e.g., `1.5`) is recommended over `1.5em` or `24px`.",
      ans: "**Step 1 — `text-shadow`:** `text-shadow: h-offset v-offset blur-radius color;` (e.g., `2px 2px 4px #64748b`).\n**Step 2 — `text-decoration`:** Shorthand for `text-decoration-line` (`none`, `underline`, `overline`, `line-through`), `-style`, and `-color`.\n**Step 3 — Unitless `line-height`:** A unitless multiplier (`1.5`) inherits as a ratio so each child element computes `1.5 * its own font-size`, whereas `1.5em` or `24px` inherits a fixed pixel value that can cause overlapping lines in larger headings.\n**Final Answer:** Unitless `line-height` scales proportionally with each descendant's own font size."
    }
  ],
  "web-u4-s3": [
    {
      id: "web-u4-s3-q1",
      level: "easy",
      marks: "2M",
      q: "Name the **four concentric layers** of the CSS Box Model from innermost to outermost.",
      ans: "**Step 1:** Order the layers from inside out:\n1. **Content** (text, images, child elements)\n2. **Padding** (transparent inner cushion; inherits background)\n3. **Border** (visible perimeter around padding and content)\n4. **Margin** (transparent outer buffer separating neighboring elements)\n**Final Answer:** Content $\\rightarrow$ Padding $\\rightarrow$ Border $\\rightarrow$ Margin."
    },
    {
      id: "web-u4-s3-q2",
      level: "easy",
      marks: "2M",
      q: "Explain the **TRBL Shorthand Rule** for `padding` and `margin` with 1, 2, 3, and 4 values.",
      ans: "**Step 1:** Decode clockwise Top-Right-Bottom-Left (TRBL):\n- **1 value (`10px`):** All 4 sides = `10px`.\n- **2 values (`10px 20px`):** Top/Bottom = `10px`, Left/Right = `20px`.\n- **3 values (`10px 20px 30px`):** Top = `10px`, Left/Right = `20px`, Bottom = `30px`.\n- **4 values (`10px 20px 30px 40px`):** Top `10px`, Right `20px`, Bottom `30px`, Left `40px`.\n**Final Answer:** 1 = all; 2 = TB/LR; 3 = T/LR/B; 4 = T/R/B/L clockwise."
    },
    {
      id: "web-u4-s3-q3",
      level: "easy",
      marks: "1M",
      q: "What is the default angle direction of `linear-gradient(red, blue)` when no angle is specified?",
      ans: "**Step 1:** Recall the CSS Linear Gradient Angle Compass: `0deg` = `to top`, `90deg` = `to right`, `180deg` = `to bottom` (default).\n**Final Answer:** `180deg` (top to bottom)."
    },
    {
      id: "web-u4-s3-q4",
      level: "easy",
      marks: "2M",
      q: "How does `outline` differ from `border` in the CSS Box Model?",
      ans: "**Step 1:** Compare layout impact:\n- `border` sits between padding and margin and **adds to total box dimensions**.\n- `outline` is drawn outside the border edge, **takes up zero layout space**, and does not affect box dimensions.\n**Final Answer:** `outline` is drawn outside the border and does not occupy layout space or change box size."
    },
    {
      id: "web-u4-s3-q5",
      level: "medium",
      marks: "4M",
      q: "Convert `rgb(27, 54, 93)` to a **6-digit Hexadecimal color code** step by step.",
      ans: "**Step 1 — Red (`27`):** $27 \\div 16 = 1$ remainder $11$ (`B`) $\\Rightarrow$ `1B`.\n**Step 2 — Green (`54`):** $54 \\div 16 = 3$ remainder $6$ (`6`) $\\Rightarrow$ `36`.\n**Step 3 — Blue (`93`):** $93 \\div 16 = 5$ remainder $13$ (`D`) $\\Rightarrow$ `5D`.\n**Final Answer:** `#1B365D`."
    },
    {
      id: "web-u4-s3-q6",
      level: "medium",
      marks: "4M",
      q: "Explain **Vertical Margin Collapsing** with a numerical example (`margin-bottom: 20px` above `margin-top: 30px`).",
      ans: "**Step 1 — Rule:** When two vertical block margins touch, they do NOT add together; they collapse into the single larger margin: $\\text{Final Gap} = \\max(M_1, M_2)$.\n**Step 2 — Calculation:** $\\max(20\\text{px}, 30\\text{px}) = 30\\text{px}$ (not $50\\text{px}$).\n*(Note: Horizontal margins never collapse.)*\n**Final Answer:** The vertical gap collapses to $30\\text{px}$."
    },
    {
      id: "web-u4-s3-q7",
      level: "medium",
      marks: "4M",
      q: "Compare **Linear**, **Radial**, and **Conic** CSS gradients with syntax examples.",
      ans: "**Step 1 — `linear-gradient`:** Transitions colors along a straight line/angle: `linear-gradient(135deg, #1B365D 0%, #0F766E 100%)`.\n**Step 2 — `radial-gradient`:** Radiates outward from a center point: `radial-gradient(circle, #1b365d, #0f766e)`.\n**Step 3 — `conic-gradient`:** Sweeps color transitions rotationally around a center point (like a pie chart): `conic-gradient(from 0deg at center, red, yellow, green, blue, red)`.\n**Final Answer:** Linear = straight axis; Radial = center outward; Conic = rotational sweep around center."
    },
    {
      id: "web-u4-s3-q8",
      level: "medium",
      marks: "2M",
      q: "Compare **Normal Flow**, **CSS Flexbox (`display: flex`)**, and **CSS Grid (`display: grid`)**.",
      ans: "**Step 1 — Normal Flow:** 1D vertical stacking for standard linear document flow.\n**Step 2 — CSS Flexbox:** **1-Dimensional** (Row OR Column) using `justify-content` and `align-items` (ideal for navbars, card rows).\n**Step 3 — CSS Grid:** **2-Dimensional** (Rows AND Columns) using `grid-template-columns` and `grid-template-rows` (ideal for full dashboard layouts).\n**Final Answer:** Normal Flow = linear stacking; Flexbox = 1D; Grid = 2D."
    },
    {
      id: "web-u4-s3-q9",
      level: "hard",
      marks: "6M",
      q: "A `<div>` has `width: 300px; height: 150px; padding: 15px 20px; border: 5px solid navy; margin: 10px 25px;`. Calculate **Visible Width**, **Visible Height**, and **Total Horizontal Space** under both (a) `box-sizing: content-box` and (b) `box-sizing: border-box`.",
      ans: "**Step 1 — Extract Values:** $P_T=P_B=15\\text{px}$, $P_L=P_R=20\\text{px}$; $B=5\\text{px}$ all sides; $M_L=M_R=25\\text{px}$.\n**Step 2 — (a) `content-box` (Default):**\n- Visible Width = $300 + 20 + 20 + 5 + 5 = 350\\text{px}$\n- Visible Height = $150 + 15 + 15 + 5 + 5 = 190\\text{px}$\n- Total Horizontal Space = $350 + 25 + 25 = 400\\text{px}$\n**Step 3 — (b) `border-box`:**\n- Visible Width = $300\\text{px}$ (Content Width = $300 - 50 = 250\\text{px}$)\n- Visible Height = $150\\text{px}$ (Content Height = $150 - 40 = 110\\text{px}$)\n- Total Horizontal Space = $300 + 25 + 25 = 350\\text{px}$\n**Final Answer:** `content-box`: $350\\times 190\\text{px}$ (total $400\\text{px}$); `border-box`: $300\\times 150\\text{px}$ (total $350\\text{px}$)."
    },
    {
      id: "web-u4-s3-q10",
      level: "hard",
      marks: "4M",
      q: "In **CSS Multi-Column Layout**, write the formula for effective column width $W_{\\text{col}}$ and compute it for a `640px` container with `N = 3` columns and `column-gap: 20px`.",
      ans: "**Step 1 — Formula:** $W_{\\text{col}} = \\frac{W_{\\text{container}} - (N - 1) \\times \\text{column-gap}}{N}$.\n**Step 2 — Substitute Values:**\n$$W_{\\text{col}} = \\frac{640 - (3 - 1) \\times 20}{3} = \\frac{640 - 40}{3} = \\frac{600}{3} = 200\\text{px}$$\n**Final Answer:** Each of the 3 columns has an effective width of $200\\text{px}$."
    }
  ],
  "web-u4-s4": [
    {
      id: "web-u4-s4-q1",
      level: "easy",
      marks: "2M",
      q: "Compare `display: block`, `display: inline`, and `display: inline-block` on line breaks and `width`/`height` support.",
      ans: "**Step 1 — `block`:** Starts on a new line; respects `width`, `height`, and all 4 margins/paddings.\n**Step 2 — `inline`:** Flows on the same line; **ignores `width`/`height`** and top/bottom margins.\n**Step 3 — `inline-block`:** Flows on the same line **AND respects `width`, `height`, and all 4 margins/paddings**.\n**Final Answer:** `block` = new line + sized; `inline` = same line + unsized; `inline-block` = same line + sized."
    },
    {
      id: "web-u4-s4-q2",
      level: "easy",
      marks: "2M",
      q: "What is the default `position` value of every HTML element, and what happens if you apply `top: 20px;` and `z-index: 10;` to it?",
      ans: "**Step 1:** Default value is `position: static`.\n**Step 2:** Effect of offsets: On `static` elements, offset properties (`top`, `right`, `bottom`, `left`) and `z-index` are completely **inactive (ignored)**.\n**Final Answer:** Default is `static`; `top` and `z-index` have no effect."
    },
    {
      id: "web-u4-s4-q3",
      level: "easy",
      marks: "1M",
      q: "Which CSS property controls the **vertical stacking order (depth)** of overlapping positioned elements?",
      ans: "**Step 1:** Recall the Z-axis stacking property.\n`z-index` accepts integers (negative, 0, positive); higher `z-index` paints on top of lower `z-index`.\n**Final Answer:** `z-index`."
    },
    {
      id: "web-u4-s4-q4",
      level: "easy",
      marks: "2M",
      q: "What does `clear: both;` do when applied to a page footer below floated columns?",
      ans: "**Step 1:** Explain `clear: both;`.\nIt prevents the footer from sitting beside any preceding `float: left` or `float: right` elements, forcing it down onto a fresh line below all floats.\n**Final Answer:** `clear: both;` forces the element below all preceding left and right floated boxes."
    },
    {
      id: "web-u4-s4-q5",
      level: "medium",
      marks: "4M",
      q: "Compare `display: none;`, `visibility: hidden;`, and `opacity: 0;` across **Space Reserved**, **Click Events**, and **Browser Reflow**.",
      ans: "**Step 1 — `display: none;`:** Space Reserved = **NO** (collapsed); Click Events = **No**; Triggers Reflow = **YES** (heavy layout recomputation).\n**Step 2 — `visibility: hidden;`:** Space Reserved = **YES** (blank hole kept); Click Events = **No**; Triggers Reflow = **NO** (repaint only).\n**Step 3 — `opacity: 0;`:** Space Reserved = **YES**; Click Events = **YES** (still clickable); Triggers Reflow = **NO** (GPU compositor; fastest).\n**Final Answer:** `display: none` collapses space; `visibility: hidden` keeps an unclickable hole; `opacity: 0` keeps a clickable transparent box."
    },
    {
      id: "web-u4-s4-q6",
      level: "medium",
      marks: "4M",
      q: "Compare all **five CSS `position` schemes**: `static`, `relative`, `absolute`, `fixed`, and `sticky`.",
      ans: "**Step 1 — `static`:** Normal flow; offsets inactive.\n**Step 2 — `relative`:** Stays in normal flow (space kept); shifted relative to its own normal position; acts as anchor for `absolute` children.\n**Step 3 — `absolute`:** Removed from flow (no space kept); positioned relative to nearest non-static ancestor (else `<html>`).\n**Step 4 — `fixed`:** Removed from flow; anchored to browser viewport; stays pinned during scroll.\n**Step 5 — `sticky`:** Acts `relative` until scroll reaches threshold (e.g., `top: 0`), then locks like `fixed` within its parent.\n**Final Answer:** `static` (normal), `relative` (self-offset), `absolute` (ancestor-offset), `fixed` (viewport-locked), `sticky` (scroll-threshold hybrid)."
    },
    {
      id: "web-u4-s4-q7",
      level: "medium",
      marks: "4M",
      q: "Explain the **Parent Container Collapse Problem** with CSS `float` and give **three** standard solutions.",
      ans: "**Step 1 — Problem:** Because floated children are removed from normal document flow, a parent container holding *only* floated elements collapses to `height: 0px`.\n**Step 2 — Three Solutions:**\n1. **Overflow Method:** Set `overflow: auto;` or `overflow: hidden;` on the parent to create a new Block Formatting Context (BFC).\n2. **Clearfix Hack (Best Practice):** `.clearfix::after { content: \"\"; display: table; clear: both; }` on the parent.\n3. **Empty Clearing Element (Legacy):** Add `<div style=\"clear: both;\"></div>` as the last child inside the parent.\n**Final Answer:** Floated children exit normal flow causing `0px` parent height; fix via `overflow: auto/hidden`, `.clearfix::after`, or a clearing `<div>`."
    },
    {
      id: "web-u4-s4-q8",
      level: "medium",
      marks: "2M",
      q: "Why is `position: relative;` commonly added to a parent card even without `top`/`left` offsets?",
      ans: "**Step 1:** Recall how `position: absolute` resolves its reference coordinate system.\nAn `absolute` child positions itself relative to its nearest **non-static** ancestor. Adding `position: relative;` to the parent card makes that card the `(0, 0)` containing block for its `absolute` children without moving the card itself.\n**Final Answer:** It establishes the parent as the containing block for `position: absolute` children."
    },
    {
      id: "web-u4-s4-q9",
      level: "hard",
      marks: "6M",
      q: "A parent `.card` (`position: relative; width: 400px; height: 200px;`) starts at screen coordinates `(50, 100)`. Inside it are Box A (`position: absolute; top: 20px; left: 30px; z-index: 2;`) and Box B (`position: absolute; top: 25px; left: 40px; z-index: 5;`). Find their exact screen coordinates and which box paints on top.",
      ans: "**Step 1 — Containing Block:** Since `.card` has `position: relative`, its top-left `(50, 100)` is the `(0, 0)` origin for both absolute children.\n**Step 2 — Box A Screen Coordinates:**\n- $x_A = 50 + 30 = 80\\text{px}$, $y_A = 100 + 20 = 120\\text{px}$ $\\rightarrow$ `(80, 120)`.\n**Step 3 — Box B Screen Coordinates:**\n- $x_B = 50 + 40 = 90\\text{px}$, $y_B = 100 + 25 = 125\\text{px}$ $\\rightarrow$ `(90, 125)`.\n**Step 4 — Stacking Order:** Since `z-index` of Box B ($5$) $>$ Box A ($2$), **Box B** paints on top in the overlapping region.\n**Final Answer:** Box A at `(80, 120)`, Box B at `(90, 125)`; Box B renders on top."
    },
    {
      id: "web-u4-s4-q10",
      level: "hard",
      marks: "4M",
      q: "What happens to a `position: absolute` element if **none** of its ancestor elements have `position` set to `relative`, `absolute`, `fixed`, or `sticky`?",
      ans: "**Step 1:** Trace the ancestor chain lookup: the browser walks upward looking for a positioned (non-`static`) ancestor.\n**Step 2:** Fallback: If no positioned ancestor exists, the element positions itself relative to the **initial containing block (`<html>` document)**.\n**Final Answer:** It falls back to positioning relative to the root `<html>` initial containing block."
    }
  ],
  "web-u4-s5": [
    {
      id: "web-u4-s5-q1",
      level: "easy",
      marks: "2M",
      q: "Why should CSS borders be applied to `table, th, td` together rather than `table` alone?",
      ans: "**Step 1:** Explain `table` border behavior.\nApplying `border: 1px solid #1b365d;` to `table` alone draws only the outer perimeter box; adding `th, td` draws the internal cell grid lines.\n**Final Answer:** `table` draws only the outer border; `th, td` are needed for internal cell grid lines."
    },
    {
      id: "web-u4-s5-q2",
      level: "easy",
      marks: "2M",
      q: "Distinguish between `border-collapse: separate` and `border-collapse: collapse`.",
      ans: "**Step 1 — `separate` (Default):** Every cell draws its own 4-sided border, creating double lines separated by `border-spacing`.\n**Step 2 — `collapse`:** Adjacent cell borders merge into a single crisp shared grid line with no gap.\n**Final Answer:** `separate` keeps double cell borders; `collapse` merges adjacent borders into one line."
    },
    {
      id: "web-u4-s5-q3",
      level: "easy",
      marks: "1M",
      q: "Under what condition do `border-spacing` and `empty-cells: hide` work in CSS tables?",
      ans: "**Step 1:** Recall the CSS table specification rule.\nBoth `border-spacing` and `empty-cells` work **only when `border-collapse: separate` is active** (they have no effect under `border-collapse: collapse`).\n**Final Answer:** Only when `border-collapse: separate` is active."
    },
    {
      id: "web-u4-s5-q4",
      level: "easy",
      marks: "2M",
      q: "Write the CSS selector to apply **zebra striping** (light gray `#f1f5f9` background) to even table body rows.",
      ans: "**Step 1:** Use the structural `:nth-child(even)` pseudo-class on `tbody tr`:\n```css\ntbody tr:nth-child(even) {\n  background-color: #f1f5f9;\n}\n```\n**Final Answer:** `tbody tr:nth-child(even) { background-color: #f1f5f9; }`."
    },
    {
      id: "web-u4-s5-q5",
      level: "medium",
      marks: "4M",
      q: "Compare `table-layout: auto` (default) and `table-layout: fixed` across Column Width Basis, Rendering Speed, and Long Unbreakable Words.",
      ans: "**Step 1 — Column Width Basis:** `auto` scans every cell and sizes columns by the widest content; `fixed` uses only `<table>` and first-row (`<th>`/`<col>`) widths.\n**Step 2 — Rendering Speed:** `auto` is slower (waits for the full table to load); `fixed` is faster (renders progressively row-by-row).\n**Step 3 — Long Unbreakable Words:** `auto` stretches the column wider; `fixed` obeys declared widths and wraps/clips via `overflow`.\n**Final Answer:** `auto` is content-driven and slower; `fixed` is header-driven, faster, and enforces predictable widths."
    },
    {
      id: "web-u4-s5-q6",
      level: "medium",
      marks: "4M",
      q: "Write CSS to convert an HTML `<ul class=\"navbar\">` into a **horizontal navigation bar** with dark navy background (`#1b365d`), white links, `12px 18px` padding, and `#0f766e` hover highlight.",
      ans: "**Step 1:** Remove bullets, prevent parent collapse with `overflow: hidden`, float `<li>` left, and make `<a>` `display: block`:\n```css\nul.navbar {\n  list-style-type: none;\n  margin: 0; padding: 0;\n  background-color: #1b365d;\n  overflow: hidden;\n}\nul.navbar li { float: left; }\nul.navbar li a {\n  display: block;\n  color: #ffffff;\n  text-decoration: none;\n  padding: 12px 18px;\n}\nul.navbar li a:hover { background-color: #0f766e; }\n```\n**Final Answer:** Uses `list-style-type: none`, `overflow: hidden`, `float: left` on `li`, and `display: block` on `a`."
    },
    {
      id: "web-u4-s5-q7",
      level: "medium",
      marks: "2M",
      q: "What do `caption-side: bottom;` and `<div style=\"overflow-x: auto;\">` achieve for HTML tables?",
      ans: "**Step 1 — `caption-side: bottom;`:** Moves the table's `<caption>` title below the table instead of the default `top`.\n**Step 2 — `overflow-x: auto;`:** Wraps wide tables so narrow mobile screens scroll horizontally without breaking the page layout.\n**Final Answer:** `caption-side: bottom` places the caption underneath; `overflow-x: auto` enables responsive horizontal scrolling."
    },
    {
      id: "web-u4-s5-q8",
      level: "medium",
      marks: "2M",
      q: "In the horizontal navbar CSS `ul.navbar li a { display: block; padding: 12px 18px; }`, why is `display: block` important?",
      ans: "**Step 1:** Recall inline vs. block link behavior.\nBy default `<a>` is `inline`, so vertical padding doesn't expand its clickable hit area properly. Setting `display: block` makes the **entire padded rectangle** clickable.\n**Final Answer:** `display: block` makes the full padded box clickable, not just the text."
    },
    {
      id: "web-u4-s5-q9",
      level: "hard",
      marks: "6M",
      q: "Write a complete exam-ready CSS stylesheet for `table.marks` featuring: 100% width, `fixed` layout, collapsed borders, bottom caption, `#1b365d` header with white text, `#cbd5e1` cell borders, `8px 10px` cell padding, zebra striping (`#f8fafc`), and row hover (`#e2e8f0`).",
      ans: "**Step 1:** Configure table-level layout, border collapsing, and caption placement.\n**Step 2:** Style `th, td` borders, padding, and alignment, plus header, zebra, and hover states:\n```css\ntable.marks {\n  width: 100%;\n  table-layout: fixed;\n  border-collapse: collapse;\n  caption-side: bottom;\n}\ntable.marks th, table.marks td {\n  border: 1px solid #cbd5e1;\n  padding: 8px 10px;\n  text-align: left;\n  vertical-align: middle;\n}\ntable.marks th { background-color: #1b365d; color: #ffffff; }\ntable.marks tbody tr:nth-child(even) { background-color: #f8fafc; }\ntable.marks tbody tr:hover { background-color: #e2e8f0; }\n```\n**Final Answer:** Combines `table-layout: fixed`, `border-collapse: collapse`, `caption-side: bottom`, and `:nth-child(even)`/`:hover` rules."
    },
    {
      id: "web-u4-s5-q10",
      level: "hard",
      marks: "4M",
      q: "Summarize **four high-yield CSS exam constants/formulas** covering Specificity, Box Model (`content-box` vs. `border-box`), Typography, and Gradients.",
      ans: "**Step 1 — Specificity Tuple:** `(a, b, c, d)` = Inline `(1,0,0,0)` $>$ ID `(0,1,0,0)` $>$ Class `(0,0,1,0)` $>$ Element `(0,0,0,1)` $>$ Universal `(0,0,0,0)`.\n**Step 2 — Box Model:** `content-box` Total Width = $\\text{width} + P_L + P_R + B_L + B_R$; `border-box` Total Width = $\\text{width}$.\n**Step 3 — Typography Constants:** Root default = $16\\text{px} = 1\\text{rem} = 12\\text{pt}$; `normal` = $400$, `bold` = $700$.\n**Step 4 — Color & Gradient Constants:** RGB = $0-255$ (`00`-`FF` Hex); Linear gradient $0^\\circ$ = Up, $90^\\circ$ = Right, $180^\\circ$ = Down (default).\n**Final Answer:** Specificity `(a,b,c,d)`, Box Model width equations, $16\\text{px}=1\\text{rem}=12\\text{pt}$, and $180^\\circ$ default gradient."
    }
  ]
};
