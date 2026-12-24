> 🟢 **EXAM WEIGHTAGE:** 24–28 Marks | Strictly Aligned with Official 2026–27 Curriculum

```mermaid
flowchart LR
    D1["1. Client Browser"] --> D2["2. Local Host Cache"]
    D2 --> D3["3. Recursive DNS Resolver (ISP / 8.8.8.8)"]
    D3 --> D4["4. Root Nameserver (.)"]
    D4 --> D5["5. TLD Nameserver (.com / .edu)"]
    D5 --> D6["6. Authoritative Nameserver"]
    D6 --> D7["7. IP Address Returned to Browser"]

    style D1 fill:#eff6ff,stroke:#2563eb,color:#1e3a8a
    style D2 fill:#dbeafe,stroke:#2563eb,color:#1e3a8a
    style D3 fill:#ecfdf5,stroke:#16a34a,color:#14532d
    style D4 fill:#fef3c7,stroke:#d97706,color:#92400e
    style D5 fill:#fff7ed,stroke:#ea580c,color:#7c2d12
    style D6 fill:#faf5ff,stroke:#9333ea,color:#581c87
    style D7 fill:#f0fdf4,stroke:#16a34a,color:#14532d
```

> 🖼️ **Figure 1.2: 5-Tier Hierarchical DNS Resolution Pipeline Architecture**

> 📊 **Table 7 (Continued): Additional Standard HTTP Methods (`DELETE` and `HEAD`)**

| HTTP Method | Purpose / Action | Key Technical Properties (Exam Notes) |
| :--- | :--- | :--- |
| **`DELETE`** | Removes the specified resource from the server | Idempotent; deletes the resource identified by the target URL |
| **`HEAD`** | Identical to `GET` but returns headers only (no body) | Used to quickly check file existence, size (`Content-Length`), or last-modified timestamp |

> 📊 **Table 8: Five HTTP Status Code Classes & Must-Know Exam Codes**

| Class Category | Meaning | High-Yield Status Codes & Definitions |
| :--- | :--- | :--- |
| **`1xx`** | **Informational** | `100 Continue`, `101 Switching Protocols` (request received, continuing process) |
| **`2xx`** | **Success** | `200 OK` (standard success), `201 Created` (new resource saved), `204 No Content` |
| **`3xx`** | **Redirection** | `301 Moved Permanently`, `302 Found` (temporary redirect), `304 Not Modified` (use browser cache) |
| **`4xx`** | **Client Error** | `400 Bad Request`, `401 Unauthorized`, `403 Forbidden`, `404 Not Found` (wrong URL) |
| **`5xx`** | **Server Error** | `500 Internal Server Error`, `502 Bad Gateway`, `503 Service Unavailable`, `504 Gateway Timeout` |

---

#### 7.4 HTTP vs. HTTPS & Evolution of HTTP Versions

- **HTTP vs. HTTPS (HTTP Secure):** Plain HTTP sends headers, cookies, and passwords as readable text (vulnerable to sniffing and Man-in-the-Middle attacks on public Wi-Fi).
- **HTTPS Security Goals:** Wraps HTTP inside **TLS/SSL** encryption over TCP Port 443 to guarantee:
  - **Confidentiality:** Encrypts payload data so eavesdroppers cannot read it.
  - **Integrity:** Detects tampering during transit.
  - **Authentication:** Verifies server identity via digital certificates issued by trusted Certificate Authorities (**CA**).
- **HTTP Version Evolution:**
  - **HTTP/1.0 (1996):** Non-persistent TCP connections (1 connection per file — slow).
  - **HTTP/1.1 (1997):** Persistent connections (**Keep-Alive**), `Host` header (virtual hosting), chunked transfers, and caching controls.
  - **HTTP/2 (2015):** Binary framing, **multiplexing** (multiple simultaneous requests over one TCP connection), and **HPACK** (HTTP/2 Header Compression).
  - **HTTP/3 (2022):** Replaces TCP with **QUIC** (Quick UDP Internet Connections) over UDP, eliminating TCP head-of-line blocking and delivering faster mobile handshakes.

---

### 8. Searching and Web-Casting Techniques

#### 8.1 Web Searching Techniques & Search Engine Architecture

- **Why Searching Techniques Matter:** With billions of web pages online, **Search Engines** (Google, Bing, DuckDuckGo) locate relevant documents in milliseconds.
- **Three Core Operational Stages of a Search Engine:**
  1. **Stage 1 — Crawling (Web Crawlers / Spiders / Bots):** Automated bots browse the Web from seed URLs, download pages, and recursively follow links while respecting each site's `robots.txt` rules.
  2. **Stage 2 — Indexing (Inverted Index Construction):** The indexer parses HTML, strips stop words (*the, is, of*), stems keywords, and builds an **Inverted Index** (mapping each keyword to matching URLs and positions) for sub-second lookup.
  3. **Stage 3 — Query Processing & Ranking (Retrieval):** Looks up query terms in the inverted index and sorts pages by relevance using signals like keyword match, hyperlink authority (**PageRank**), freshness, and page quality.
- **Three Categories of Web Search Tools:**
  - **Crawler-Based Search Engines (Google, Bing):** Automatically crawl and index pages via bots; offer the broadest coverage.
  - **Web Directories (Human-Edited Catalogs, e.g., Curlie / early Yahoo Directory):** Websites manually reviewed and grouped into hierarchical topics by human editors.
  - **Meta-Search Engines (Dogpile, Startpage, SearX):** Maintain no massive index of their own; forward queries to multiple search engines simultaneously and merge results.

> 📊 **Table 9: Essential Boolean & Advanced Web Search Operators (Worked Examples)**

| Operator | Functional Meaning | Worked Query Example & Expected Effect |
| :--- | :--- | :--- |
| **`AND`** (implicit space) | **Narrows results:** must contain all terms | `HTTP AND stateless` → Pages discussing both HTTP and statelessness |
| **`OR`** | **Broadens results:** contains either term | `Apache OR Nginx` → Pages covering Apache, Nginx, or both |
| **`-` / `NOT`** | **Excludes** unwanted terms | `web server -IIS` → Web server articles excluding Microsoft IIS |
| **`"exact phrase"`** | Matches **exact** word sequence | `"Hypertext Transfer Protocol"` → Only exact phrase matches |
| **`site:`** | Restricts search to a **specific domain** | `site:nptel.ac.in web technologies` → Results strictly inside NPTEL |
| **`filetype:`** | Restricts results to a **file extension** | `HTTP notes filetype:pdf` → Returns downloadable PDF documents only |

#### 8.2 Web-Casting Techniques (Push vs. Pull Delivery)

- **Definition:** **Web-Casting (Webcasting)** broadcasts live or pre-recorded digital media (audio, video, news alerts, stock tickers, webinars) over IP networks simultaneously to many dispersed viewers.
- **Pull Technology vs. Push Technology (Core Exam Concept):**
  - **Pull Technology (Traditional Web Browsing):** The client initiates every request whenever the user clicks a link or refreshes (standard HTTP `GET`).
  - **Push Technology (Web-Casting Model):** After one subscription, the server automatically pushes real-time updates or streams without manual reloads (live webinars, breaking news alerts, stock tickers, **WebSockets**, **SSE** — Server-Sent Events).
- **Two Delivery Modes of Web-Casting:**
  1. **Live Webcasting (Real-Time Streaming):** Captures live audio/video, encodes it into compressed packets, distributes via a **CDN**, and streams to viewers in real time.
  2. **On-Demand Webcasting (Pre-Recorded / VoD — Video on Demand & Podcasting):** Stores encoded media files on servers so users can play, pause, and rewind anytime (e.g., NPTEL lecture archives).
- **Key Web-Casting Distribution & Syndication Methods:**
  - **Unicast Streaming:** Server sends a separate packet stream to each viewer; universally supported over HTTP/HLS/DASH and scaled using CDNs.
  - **IP Multicast Streaming:** Server sends one stream that routers replicate at branching points for subscribed receivers (saves backbone bandwidth; used in campus/enterprise **IPTV** — Internet Protocol Television).
  - **RSS / Atom Web Feeds (RSS — Really Simple Syndication):** Standardized XML feeds polled by aggregators to pull updated headlines and podcasts automatically.
  - **Streaming Protocols:** **HLS** (HTTP Live Streaming) and **MPEG-DASH** (Moving Picture Experts Group Dynamic Adaptive Streaming over HTTP) split video into adaptive HTTP chunks; **RTMP** (Real-Time Messaging Protocol) handles live ingest; **WebRTC** (Web Real-Time Communication) enables ultra-low-latency interactive video.

---

#### 💻 Written Code Example & Layout: URL Anatomy & Query Parameter Parsing

<!-- URL Anatomy & Query Parameter Parsing -->
```html
<!-- Standard URL Structure -->
<!-- https://sub.example.com:8080/path/to/page.html?user=alice&id=101#section2 -->
<div id="urlDisplay"></div>
```
```javascript
const currentUrl = new URL(window.location.href);
const userId = currentUrl.searchParams.get('id');
const section = currentUrl.hash;
console.log('Parsed Query Param ID:', userId, 'Hash Fragment:', section);
```

**Visual Rendered Behavior:**
<div class='pdf-callout' style='background: #f0fdf4; border-left-color: #16a34a;'>🌐 <strong>Browser Output:</strong> Parses protocol, hostname, port, pathname, search params, and hash fragment using the native URL Web API.</div>

> 📌 **IMPORTANT NOTES & EXAM HIGHLIGHTS:**
>
> - **Query parameters (`?key=val`) are separated by ampersands (`&`).**
> - **Hash fragment (`#id`) navigates client-side without re-requesting the server.**

> ⚠️ **MISTAKES TO AVOID:**
>
> - **Exposing API secret keys in query parameters.**
> - **Forgetting URL encoding (`encodeURIComponent`) on user inputs containing spaces or symbols.**

---

<example level="easy" title="Easy: Matching HTTP Status Codes & Boolean Search Queries">
**Question:**
1. Match each HTTP status code to its exact meaning: `201`, `304`, `404`, `503`.
2. Write a Google search query using Boolean/advanced operators to find **PDF** lecture notes on **HTTP** hosted strictly on **`nptel.ac.in`**, excluding **IIS**.

**Step-by-Step Solution:**
1. **HTTP Status Codes:**
   - `201 Created`: Server successfully created a new resource (typically after `POST`).
   - `304 Not Modified`: Resource unchanged; browser can reuse its cached copy.
   - `404 Not Found`: Client error — requested URL does not exist on the server.
   - `503 Service Unavailable`: Server error — server is temporarily overloaded or down for maintenance.
2. **Advanced Search Query:**
   - `HTTP "lecture notes" site:nptel.ac.in filetype:pdf -IIS`

<div class="example-answer-box">
🎯 **Verified Result:** `201`=Created, `304`=Cached/Not Modified, `404`=Not Found, `503`=Service Unavailable; Query = `HTTP "lecture notes" site:nptel.ac.in filetype:pdf -IIS`.
</div>
</example>

<example level="medium" title="Medium: Safe URL Construction & Query Parsing with JavaScript URL API">
**Question:**
A search widget needs to send a user query `q = "HTTP/2 & QUIC"` and `page = 2` to `https://search.college.edu/find`.
1. Why is string concatenation (`"...?q=" + q`) dangerous here?
2. Write clean JavaScript using `URL` and `URLSearchParams` to build the properly encoded URL and then extract `q` and `page` back on the results page.

**Step-by-Step Solution:**
1. **Why Concatenation Fails:** The character `&` inside `"HTTP/2 & QUIC"` would be misinterpreted as a parameter delimiter, truncating `q` to `"HTTP/2 "` and creating a broken parameter.
2. **Native `URL` & `URLSearchParams` Code:**
```javascript
// Building a safely encoded URL
const endpoint = new URL('https://search.college.edu/find');
endpoint.searchParams.set('q', 'HTTP/2 & QUIC');
endpoint.searchParams.set('page', '2');
console.log(endpoint.toString());
// Output: https://search.college.edu/find?q=HTTP%2F2+%26+QUIC&page=2

// Parsing parameters back
const parsed = new URL(endpoint.toString());
const query = parsed.searchParams.get('q');       // "HTTP/2 & QUIC"
const pageNum = Number(parsed.searchParams.get('page')); // 2
```

<div class="example-answer-box">
🎯 **Verified Result:** `URLSearchParams.set()` automatically percent-encodes `&` as `%26` and `/` as `%2F`, producing `...find?q=HTTP%2F2+%26+QUIC&page=2` and decoding it cleanly via `.get()`.
</div>
</example>

<example level="hard" title="Hard: Comparing HTTP/1.1, HTTP/2, and HTTP/3 & Designing a Push Webcast">
**Question:**
A university plans to broadcast a live convocation to $15,000$ concurrent viewers with real-time chat/alerts.
1. Explain why **HTTP/3 (QUIC over UDP)** outperforms **HTTP/1.1** and **HTTP/2** on lossy mobile networks.
2. Design the delivery architecture contrasting **Pull** vs. **Push** (choosing appropriate protocols for video vs. live alerts) and explain why **Unicast + CDN** is preferred over raw **IP Multicast** on the public Internet.

**Step-by-Step Solution:**
1. **HTTP Version Performance:**
   - **HTTP/1.1** suffers from application-layer head-of-line (HoL) blocking per TCP socket.
   - **HTTP/2** multiplexes streams over one TCP connection, but a single lost TCP packet still stalls *all* streams (TCP HoL blocking).
   - **HTTP/3** runs over **QUIC (UDP)** with independent streams and faster 0-RTT (Zero Round-Trip Time)/1-RTT (One Round-Trip Time) handshakes, so packet loss in one stream does not block others.
2. **Web-Casting Architecture:**
   - **Video Stream (Adaptive Pull over CDN):** Live camera → H.264 (Advanced Video Coding) encoder → RTMP ingest → Media Server segments video into **HLS / MPEG-DASH** chunks cached on CDN edge nodes. Viewers pull adaptive bitrate chunks via **Unicast HTTP/HTTPS** because public Internet routers generally block **IP Multicast**.
   - **Live Alerts/Chat (Push):** Use **WebSockets** or **Server-Sent Events (SSE)** so the server pushes breaking announcements instantly without page reloads.

<div class="example-answer-box">
🎯 **Verified Result:** HTTP/3 eliminates TCP head-of-line blocking via QUIC/UDP; use Unicast **HLS/DASH** over a CDN for scalable live video and **WebSockets/SSE** for real-time Push alerts.
</div>
</example>
