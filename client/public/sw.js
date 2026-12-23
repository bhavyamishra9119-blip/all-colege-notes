// Campus Notes - Offline-First PWA Service Worker (v2.2.38)
// Keeps app shell, fonts, KaTeX, JS chunks, and B.Tech + BCA subject/unit/lab/revision PDFs available offline.

const APP_CACHE = 'campus-notes-app-v2.2.38';
const PDF_CACHE = 'campus-notes-pdfs-v2.2.38';
const RUNTIME_CACHE = 'campus-notes-runtime-v2.2.38';

const SHELL_ASSETS = [
  '/',
  '/index.html',
  '/manifest.webmanifest',
  '/icons/icon-192.png',
  '/icons/icon-512.png',
  '/dsa_banner.jpg'
];

const ALL_OFFLINE_PDFS = [
  '/AIML_notes_handwritten.pdf',
  '/AIML_Short_Notes_Exam_Ready.pdf',
  '/Applied_Physics_Exam_Revision_Sheet.pdf',
  '/Applied_Physics_Master_Notes.pdf',
  '/BCSE008_Computational_and_Problem_Solving_using_C_notes.pdf',
  '/BCSE012_Fundamental_of_Web_Technologies_Long_Notes.pdf',
  '/BEEE_Short_Notes_Exam_Ready.pdf',
  '/BELE001_Basic_Electrical_and_Electronics_Engineering_notes.pdf',
  '/BMAT001_Mathematics_I_MMU_Handwritten_Notes.pdf',
  '/C Programming Exam Revision Sheet.pdf',
  '/Data_Structures_Exam_Revision_Sheet.pdf',
  '/Data_Structures_Master_Notes.pdf',
  '/Mathematics_1_Short_Notes_Exam_Ready.pdf',
  '/Python_Programming_Exam_Revision_Sheet.pdf',
  '/Python_Programming_Master_Notes.pdf',
  '/Web Technologies Exam Revision Sheet.pdf',
  '/BCA_C101_Problem_Solving_C_All_Units_Notes.pdf',
  '/BCA_C102_Computer_Fundamentals_MS_Office_All_Units.pdf',
  '/BCA_C103_Digital_Electronics_All_Units.pdf',
  '/BCA_C104_Intro_to_IT_All_Units.pdf',
  '/BCA_C105_English_All_Units.pdf',
  '/BCA_C106_Universal_Human_Values_All_Units.pdf',
  '/pdfs/BCSE001_C_Programming_Lab_Manual.pdf',
  '/pdfs/BCSE007_DSA_Lab_Manual.pdf',
  '/pdfs/BCSE011_AIML_Lab_Manual.pdf',
  '/pdfs/BCSE013_Web_Tech_Lab_Manual.pdf',
  '/pdfs/BELE001_BEEE_Lab_Manual.pdf',
  '/pdfs/units/BCA-C101_Unit_1.pdf',
  '/pdfs/units/BCA-C101_Unit_2.pdf',
  '/pdfs/units/BCA-C101_Unit_3.pdf',
  '/pdfs/units/BCA-C101_Unit_4.pdf',
  '/pdfs/units/BCA-C102_Unit_1.pdf',
  '/pdfs/units/BCA-C102_Unit_2.pdf',
  '/pdfs/units/BCA-C102_Unit_3.pdf',
  '/pdfs/units/BCA-C102_Unit_4.pdf',
  '/pdfs/units/BCA-C103_Unit_1.pdf',
  '/pdfs/units/BCA-C103_Unit_2.pdf',
  '/pdfs/units/BCA-C103_Unit_3.pdf',
  '/pdfs/units/BCA-C103_Unit_4.pdf',
  '/pdfs/units/BCA-C104_Unit_1.pdf',
  '/pdfs/units/BCA-C104_Unit_2.pdf',
  '/pdfs/units/BCA-C104_Unit_3.pdf',
  '/pdfs/units/BCA-C104_Unit_4.pdf',
  '/pdfs/units/BCA-C105_Unit_1.pdf',
  '/pdfs/units/BCA-C105_Unit_2.pdf',
  '/pdfs/units/BCA-C105_Unit_3.pdf',
  '/pdfs/units/BCA-C105_Unit_4.pdf',
  '/pdfs/units/BCA-C106_Unit_1.pdf',
  '/pdfs/units/BCA-C106_Unit_2.pdf',
  '/pdfs/units/BCA-C106_Unit_3.pdf',
  '/pdfs/units/BCA-C106_Unit_4.pdf',
  '/pdfs/units/BCSE-004_Unit_1.pdf',
  '/pdfs/units/BCSE-004_Unit_2.pdf',
  '/pdfs/units/BCSE-004_Unit_3.pdf',
  '/pdfs/units/BCSE-004_Unit_4.pdf',
  '/pdfs/units/BCSE-007_Unit_1.pdf',
  '/pdfs/units/BCSE-007_Unit_2.pdf',
  '/pdfs/units/BCSE-007_Unit_3.pdf',
  '/pdfs/units/BCSE-007_Unit_4.pdf',
  '/pdfs/units/BCSE-008_Unit_1.pdf',
  '/pdfs/units/BCSE-008_Unit_2.pdf',
  '/pdfs/units/BCSE-008_Unit_3.pdf',
  '/pdfs/units/BCSE-008_Unit_4.pdf',
  '/pdfs/units/BCSE-011_Unit_1.pdf',
  '/pdfs/units/BCSE-011_Unit_2.pdf',
  '/pdfs/units/BCSE-011_Unit_3.pdf',
  '/pdfs/units/BCSE-011_Unit_4.pdf',
  '/pdfs/units/BCSE-012_Unit_1.pdf',
  '/pdfs/units/BCSE-012_Unit_2.pdf',
  '/pdfs/units/BCSE-012_Unit_3.pdf',
  '/pdfs/units/BCSE-012_Unit_4.pdf',
  '/pdfs/units/BELE-001_Unit_1.pdf',
  '/pdfs/units/BELE-001_Unit_2.pdf',
  '/pdfs/units/BELE-001_Unit_3.pdf',
  '/pdfs/units/BELE-001_Unit_4.pdf',
  '/pdfs/units/BMAT-001_Unit_1.pdf',
  '/pdfs/units/BMAT-001_Unit_2.pdf',
  '/pdfs/units/BMAT-001_Unit_3.pdf',
  '/pdfs/units/BMAT-001_Unit_4.pdf',
  '/pdfs/units/BPHY-001_Unit_1.pdf',
  '/pdfs/units/BPHY-001_Unit_2.pdf',
  '/pdfs/units/BPHY-001_Unit_3.pdf',
  '/pdfs/units/BPHY-001_Unit_4.pdf'
];

async function preCacheUrlList(urlList = [], concurrency = 3) {
  const cache = await caches.open(PDF_CACHE);
  let cachedCount = 0;

  for (let i = 0; i < urlList.length; i += concurrency) {
    const batch = urlList.slice(i, i + concurrency);
    await Promise.all(
      batch.map(async (pdfPath) => {
        if (!pdfPath) return;
        const encodedUrl = encodeURI(pdfPath);
        try {
          const existing = await cache.match(encodedUrl, { ignoreSearch: true });
          if (existing) {
            cachedCount += 1;
            return;
          }
          const res = await fetch(encodedUrl, { cache: 'no-cache' });
          if (res && res.ok) {
            await cache.put(encodedUrl, res.clone());
            cachedCount += 1;
          }
        } catch {
          // Retry silently next session if user is currently offline
        }
      })
    );
  }

  return { total: urlList.length, cached: cachedCount };
}

function preCacheAllPdfsInBatches(concurrency = 3) {
  return preCacheUrlList(ALL_OFFLINE_PDFS, concurrency);
}

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(APP_CACHE).then((cache) => cache.addAll(SHELL_ASSETS).catch(() => {}))
  );
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  const keepCaches = new Set([APP_CACHE, PDF_CACHE, RUNTIME_CACHE]);
  event.waitUntil(
    (async () => {
      const keys = await caches.keys();
      await Promise.all(keys.map((k) => (!keepCaches.has(k) ? caches.delete(k) : Promise.resolve())));
      await self.clients.claim();
      // Gently warm offline PDF cache in the background without blocking app startup
      preCacheAllPdfsInBatches(3).catch(() => {});
    })()
  );
});

self.addEventListener('message', (event) => {
  if (event.data?.type === 'CACHE_ALL_PDFS') {
    preCacheAllPdfsInBatches(4).then((stats) => {
      event.ports?.[0]?.postMessage(stats);
    });
  } else if (event.data?.type === 'CACHE_SUBJECT_PDFS' && Array.isArray(event.data.urls)) {
    preCacheUrlList(event.data.urls, 3).then((stats) => {
      event.ports?.[0]?.postMessage({ ok: true, ...stats });
    });
  }
});

async function servePdfOfflineReady(request) {
  const cache = await caches.open(PDF_CACHE);
  const url = new URL(request.url);
  const encodedKey = encodeURI(decodeURI(url.pathname));
  const cachedFull =
    (await cache.match(request, { ignoreSearch: true })) ||
    (await cache.match(encodedKey, { ignoreSearch: true }));

  const rangeHeader = request.headers.get('range');
  if (cachedFull) {
    if (rangeHeader) {
      const buf = await cachedFull.arrayBuffer();
      const total = buf.byteLength;
      const match = /bytes=(\d+)-(\d*)/.exec(rangeHeader);
      if (match) {
        const start = Math.min(Number(match[1]) || 0, Math.max(0, total - 1));
        const end = match[2] ? Math.min(Number(match[2]), total - 1) : total - 1;
        return new Response(buf.slice(start, end + 1), {
          status: 206,
          statusText: 'Partial Content',
          headers: {
            'Content-Type': 'application/pdf',
            'Content-Range': `bytes ${start}-${end}/${total}`,
            'Content-Length': String(end - start + 1),
            'Accept-Ranges': 'bytes'
          }
        });
      }
    }
    return cachedFull;
  }

  const networkRes = await fetch(request);
  if (networkRes && networkRes.status === 200) {
    await cache.put(encodedKey, networkRes.clone());
  }
  return networkRes;
}

self.addEventListener('fetch', (event) => {
  const { request } = event;
  if (request.method !== 'GET') return;

  const url = new URL(request.url);
  const isSameOrigin = url.origin === self.location.origin;

  // Never cache live API responses or external APK installer downloads
  if (!isSameOrigin || url.pathname.startsWith('/api/') || url.pathname.endsWith('.apk')) {
    return;
  }

  // Offline-First Cache + Range Support for all 58 Subject, Unit, Revision & Lab PDFs
  if (url.pathname.toLowerCase().endsWith('.pdf')) {
    event.respondWith(servePdfOfflineReady(request));
    return;
  }

  // Immutable Vite hashed assets & icons: Cache-First with background fill
  if (url.pathname.startsWith('/assets/') || url.pathname.startsWith('/icons/') || url.pathname.startsWith('/images/')) {
    event.respondWith(
      caches.match(request).then(async (cached) => {
        if (cached) return cached;
        const netRes = await fetch(request);
        if (netRes && netRes.status === 200) {
          const cache = await caches.open(RUNTIME_CACHE);
          cache.put(request, netRes.clone());
        }
        return netRes;
      })
    );
    return;
  }

  // Navigation & dynamic HTML: Network-First with offline shell fallback
  event.respondWith(
    fetch(request)
      .then(async (networkResponse) => {
        if (networkResponse && networkResponse.status === 200 && networkResponse.type === 'basic') {
          const cache = await caches.open(APP_CACHE);
          cache.put(request, networkResponse.clone());
        }
        return networkResponse;
      })
      .catch(async () => {
        const cachedResponse = await caches.match(request);
        if (cachedResponse) return cachedResponse;
        if (request.mode === 'navigate') {
          return (await caches.match('/')) || (await caches.match('/index.html'));
        }
        return new Response('Offline', { status: 503, statusText: 'Offline' });
      })
  );
});
