> 🟢 **EXAM WEIGHTAGE:** 24 - 28 Marks | Strictly Aligned with Official 2026–27 Curriculum

Client Browser ➔ Local Host Cache ➔ Recursive DNS Resolver (ISP/8.8.8.8) ➔ Root Nameserver (`.`) ➔ TLD Nameserver (`.com`/`.edu`) ➔ Authoritative Nameserver ➔ IP Address Returned to Browser
<div class="pdf-figure-caption">Figure 1.2: 5-Tier Hierarchical DNS Resolution Pipeline Architecture</div>

HTTP
Method Purpose / Action Key Technical Properties (Exam Notes)
DELETE Removes the specified resource
from the server
Idempotent; deletes the resource identified by the target
URL.
HEAD Identical to GET but returns
headers only (no body)
Used to check file existence, size (Content-Length), or
last-modified timestamp quickly.

> 📊 **Table 8: Five HTTP Status Code Classes & Must-Know Exam Codes**

Class
Category
Meaning High-Yield Status Codes & Definitions
1xx Informational 100 Continue, 101 Switching Protocols (request received, continuing
process).
2xx Success 200 OK (standard success), 201 Created (new resource saved), 204 No
Content.
3xx Redirection 301 Moved Permanently, 302 Found (temporary redirect), 304 Not
Modified (use browser cache).
4xx Client Error 400 Bad Request, 401 Unauthorized, 403 Forbidden, 404 Not
Found (wrong URL).
5xx Server Error 500 Internal Server Error, 502 Bad Gateway, 503 Service
Unavailable, 504 Gateway Timeout.

### 7.4 HTTP vs. HTTPS & Evolution of HTTP Versions

- **HTTP vs. HTTPS (HTTP Secure):** Standard HTTP transmits headers, cookies, and passwords in
plain text (vulnerable to eavesdropping and Man-in-the-Middle attacks on public Wi-Fi). HTTPS
wraps HTTP inside TLS/SSL cryptographic encryption over TCP Port 443, guaranteeing three
- **security goals:** Confidentiality (encryption), Integrity (tamper detection), and Authentication
(verified SSL/TLS digital certificates issued by Certificate Authorities).
- **HTTP Version Evolution:** 
HTTP/1.0 (1996): Non-persistent TCP connection (1 connection per resource — slow).
HTTP/1.1 (1997): Persistent connections (Keep-Alive), Host header (virtual hosting),
chunked transfers, caching controls.
HTTP/2 (2015): Binary framing, multiplexing (multiple requests simultaneously over one TCP
connection), HPACK (HTTP/2 Header Compression) header compression.
HTTP/3 (2022): Replaces TCP with QUIC (Quick UDP Internet Connections) over UDP, eliminating TCP head-of-line blocking
and delivering faster mobile handshakes.
- **Unit-I:** Fundamentals of Web Technologies • B.Tech Exam-Ready Study Notes


### 8. Searching and Web-Casting Techniques


### 8.1 Web Searching Techniques & Search Engine Architecture

- **Why Searching Techniques Matter:** With billions of web pages hosted worldwide, users rely on
Search Engines (Google, Bing, DuckDuckGo) to locate relevant documents within milliseconds.
Three Core Operational Stages of a Search Engine:

### 1. Stage 1 — Crawling (Web Crawlers / Spiders / Bots): Automated software agents

continuously browse the Web starting from seed URLs, downloading pages and recursively
following embedded hyperlinks to discover new or updated content (guided by each site's
robots.txt rules).

### 2. Stage 2 — Indexing (Inverted Index Construction): The indexer parses downloaded HTML

pages, removes stop words (the, is, of), stems keywords, and builds a massive Inverted Index
(like a book's back index mapping every keyword → list of matching URLs and positions) for
sub-second lookup.

### 3. Stage 3 — Query Processing & Ranking (Retrieval): When a user submits a query, the

retrieval engine looks up matching pages in the inverted index and sorts them by relevance
using ranking algorithms (e.g., keyword relevance, hyperlink authority such as PageRank,
freshness, and page quality).
Three Categories of Web Search Tools:
Crawler-Based Search Engines (Google, Bing): Automatically crawl and index pages via
bots; broadest coverage.
Web Directories (Human-Edited Catalogs, e.g., Curlie / early Yahoo Directory): Websites
manually reviewed and organized into hierarchical topic trees by human editors; smaller but
curated.
Meta-Search Engines (Dogpile, Startpage, SearX): Maintain no massive index of their own;
forward the user's query simultaneously to multiple search engines and aggregate/deduplicate
the combined results.

> 📊 **Table 9: Essential Boolean & Advanced Web Search Operators (Worked Examples)**

Operator Functional Meaning Worked Query Example & Expected Effect
AND (implicit
space)
- **Narrows results:** MUST contain
all terms
HTTP AND stateless → Pages discussing both
HTTP and statelessness.
- **OR Broadens results:** contains
either term
Apache OR Nginx → Pages covering Apache, Nginx,
or both.
- / NOT Excludes unwanted terms web server -IIS → Web server articles excluding
Microsoft IIS.
"exact
phrase"
Matches exact word sequence "Hypertext Transfer Protocol" → Only exact
phrase matches.
- **Unit-I:** Fundamentals of Web Technologies • B.Tech Exam-Ready Study Notes

Operator Functional Meaning Worked Query Example & Expected Effect
- **site:** Restricts search to a specific
domain
- **site:** nptel.ac.in web technologies → Results
strictly inside NPTEL.
- **filetype:** Restricts results to a file
extension
- **HTTP notes filetype:** pdf → Returns downloadable
PDF documents only.

### 8.2 Web-Casting Techniques (Push vs. Pull Delivery)

- **Definition:** Web-Casting (Webcasting) is the technique of broadcasting live or pre-recorded
digital content (audio, video, news alerts, financial tickers, webinars) over the Internet
simultaneously to many geographically dispersed receivers—akin to traditional TV/radio
broadcasting delivered via IP networks.
Pull Technology vs. Push Technology (Core Exam Concept):
Pull Technology (Traditional Web Browsing): The client initiates every request whenever the
user actively clicks a link or refreshes a page (e.g., standard HTTP GET browsing).
Push Technology (Web-Casting Model): After an initial user subscription, the server
automatically pushes real-time updates, streams, or alerts to clients without requiring manual
page reloads (e.g., live webinar broadcasts, breaking news push notifications, stock tickers,
WebSockets, Server-Sent Events).
- **Two Delivery Modes of Web-Casting:** 

### 1. Live Webcasting (Real-Time Streaming): Captures audio/video from a live event (university

convocation, live lecture, sports match), encodes it into compressed packets, distributes via a
CDN (Content Delivery Network), and streams to viewers in real time.

### 2. On-Demand Webcasting (Pre-Recorded / VoD (Video on Demand) & Podcasting): Media files are recorded,

encoded, and stored on streaming servers so users can play, pause, and rewind at their
convenience (e.g., NPTEL lecture archives, podcasts).
Key Web-Casting Distribution & Syndication Methods:
- **Unicast Streaming:** Server sends a separate dedicated packet stream to each individual
viewer (simple and universally supported over standard HTTP/HLS/DASH, though server
bandwidth scales linearly with audience size—mitigated using CDNs).
- **IP Multicast Streaming:** Server transmits a single stream that network routers replicate only at
branching points for subscribed receivers (saves massive backbone bandwidth; common inside
enterprise/campus IPTV (Internet Protocol Television) networks).
RSS / Atom Web Feeds (Really Simple Syndication): Standardized XML files published by
news sites and blogs; feed aggregators automatically poll and pull updated headlines/podcasts
to subscribers.
- **Streaming Protocols:** Modern adaptive webcasts use HLS (HTTP Live Streaming) and
MPEG-DASH (Moving Picture Experts Group Dynamic Adaptive Streaming over HTTP — breaking video into small HTTP chunks that adapt quality dynamically to user
bandwidth), alongside RTMP (Real-Time Messaging Protocol — live ingest) and WebRTC (Web Real-Time Communication — ultra-low-latency interactive video).
- **Unit-I:** Fundamentals of Web Technologies • B.Tech Exam-Ready Study Notes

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
- **Query parameters (?key=val) are separated by ampersands (&).**
- **Hash fragment (#id) navigates client-side without re-requesting the server.**

> ⚠️ **MISTAKES TO AVOID:**
> 
- **Exposing API secret keys in query parameters.**
- **Forgetting URL encoding (encodeURIComponent) on user inputs containing spaces or symbols.**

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

