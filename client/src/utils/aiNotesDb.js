/**
 * =========================================================================
 * INDEXEDDB PERSISTENCE ENGINE FOR AI NOTES & CHAT HISTORY (aiNotesDb.js)
 * =========================================================================
 * Replaces ~5 MB synchronous localStorage limits for heavy AI-generated
 * notes, Mermaid flowcharts, SVG schematics, and conversation transcripts.
 * Automatically migrates legacy localStorage entries on first load.
 * =========================================================================
 */

import { getApiUrl, getActiveAuthToken } from './cloudSync';

const DB_NAME = 'AllCollegeNotesAI_DB';
const DB_VERSION = 1;
const STORE_NOTES = 'saved_notes';
const STORE_META = 'ai_meta';

const LEGACY_NOTES_KEY = 'college_notes_ai_saved_notes_v1';
const LEGACY_CHAT_KEY = 'college_notes_ai_chat_history_v1';

let dbPromise = null;

function openAiDb() {
  if (typeof indexedDB === 'undefined') {
    return Promise.reject(new Error('IndexedDB unavailable'));
  }
  if (dbPromise) return dbPromise;

  dbPromise = new Promise((resolve, reject) => {
    const req = indexedDB.open(DB_NAME, DB_VERSION);
    req.onupgradeneeded = (event) => {
      const db = event.target.result;
      if (!db.objectStoreNames.contains(STORE_NOTES)) {
        db.createObjectStore(STORE_NOTES, { keyPath: 'id' });
      }
      if (!db.objectStoreNames.contains(STORE_META)) {
        db.createObjectStore(STORE_META, { keyPath: 'key' });
      }
    };
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error || new Error('Failed to open IndexedDB'));
  });

  return dbPromise;
}

async function migrateLegacyStorageIfNeeded() {
  try {
    const db = await openAiDb();
    const rawNotes = localStorage.getItem(LEGACY_NOTES_KEY);
    if (rawNotes) {
      const parsed = JSON.parse(rawNotes);
      if (Array.isArray(parsed) && parsed.length > 0) {
        const tx = db.transaction(STORE_NOTES, 'readwrite');
        const store = tx.objectStore(STORE_NOTES);
        parsed.forEach((n) => {
          if (n && n.id) store.put(n);
        });
        await new Promise((res, rej) => {
          tx.oncomplete = res;
          tx.onerror = rej;
        });
      }
      localStorage.removeItem(LEGACY_NOTES_KEY);
    }

    const rawChat = localStorage.getItem(LEGACY_CHAT_KEY);
    if (rawChat) {
      const parsedChat = JSON.parse(rawChat);
      if (Array.isArray(parsedChat) && parsedChat.length > 0) {
        const tx = db.transaction(STORE_META, 'readwrite');
        tx.objectStore(STORE_META).put({ key: 'chat_history', value: parsedChat.slice(-40) });
        await new Promise((res, rej) => {
          tx.oncomplete = res;
          tx.onerror = rej;
        });
      }
      localStorage.removeItem(LEGACY_CHAT_KEY);
    }
  } catch {
    // Non-fatal: fallback handles unavailable IndexedDB
  }
}

export async function idbGetSavedNotes() {
  await migrateLegacyStorageIfNeeded();
  let localNotes = [];
  try {
    const db = await openAiDb();
    const tx = db.transaction(STORE_NOTES, 'readonly');
    const store = tx.objectStore(STORE_NOTES);
    localNotes = await new Promise((resolve, reject) => {
      const req = store.getAll();
      req.onsuccess = () => resolve(req.result || []);
      req.onerror = () => reject(req.error);
    });
  } catch {
    try {
      const raw = localStorage.getItem(LEGACY_NOTES_KEY);
      const parsed = raw ? JSON.parse(raw) : [];
      localNotes = Array.isArray(parsed) ? parsed : [];
    } catch {
      localNotes = [];
    }
  }

  // Merge cloud-synced notes when user is signed in
  const token = getActiveAuthToken();
  if (token) {
    try {
      const res = await fetch(getApiUrl('/api/user/notes'), {
        headers: { Authorization: `Bearer ${token}` }
      });
      if (res.ok) {
        const data = await res.json();
        const cloudNotes = Array.isArray(data?.notes) ? data.notes : [];
        if (cloudNotes.length > 0) {
          const mergedMap = new Map();
          for (const n of localNotes) mergedMap.set(n.id, n);
          for (const c of cloudNotes) {
            const existing = mergedMap.get(c.id);
            if (!existing || new Date(c.updatedAt || 0) >= new Date(existing.updatedAt || 0)) {
              mergedMap.set(c.id, c);
            }
          }
          localNotes = Array.from(mergedMap.values());
          // Cache merged cloud notes locally into IndexedDB for offline mobile access
          try {
            const db = await openAiDb();
            const tx = db.transaction(STORE_NOTES, 'readwrite');
            const store = tx.objectStore(STORE_NOTES);
            cloudNotes.forEach((c) => store.put(c));
          } catch {}
        }
      }
    } catch {
      // Offline / non-fatal: local IndexedDB remains intact
    }
  }

  return localNotes.sort((a, b) => new Date(b.updatedAt || b.createdAt || 0) - new Date(a.updatedAt || a.createdAt || 0));
}

export async function idbSaveCustomNote(note) {
  const entry = {
    id: note.id || `ainote-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
    title: note.title || 'Custom AI Study Notes',
    subject: note.subject || 'General Engineering',
    noteStyle: note.noteStyle || 'balanced',
    visualPercent: Number.isFinite(Number(note.visualPercent)) ? Number(note.visualPercent) : 50,
    depthScore: Number.isFinite(Number(note.depthScore)) ? Number(note.depthScore) : 55,
    depthKey: note.depthKey || 'semester_standard',
    domainScope: note.domainScope || 'syllabus',
    outputLanguage: note.outputLanguage || 'English',
    groundedSources: Array.isArray(note.groundedSources) ? note.groundedSources : [],
    content: note.content || '',
    model: note.model || "Bhavya's AI Assistant",
    createdAt: note.createdAt || new Date().toISOString(),
    updatedAt: new Date().toISOString()
  };

  try {
    const db = await openAiDb();
    const tx = db.transaction(STORE_NOTES, 'readwrite');
    tx.objectStore(STORE_NOTES).put(entry);
    await new Promise((res, rej) => {
      tx.oncomplete = res;
      tx.onerror = rej;
    });
  } catch {
    try {
      const raw = localStorage.getItem(LEGACY_NOTES_KEY);
      const existing = raw ? JSON.parse(raw) : [];
      const next = [entry, ...existing.filter((n) => n.id !== entry.id)].slice(0, 50);
      localStorage.setItem(LEGACY_NOTES_KEY, JSON.stringify(next));
    } catch {}
  }
  const token = getActiveAuthToken();
  if (token) {
    fetch(getApiUrl('/api/user/notes'), {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`
      },
      body: JSON.stringify(entry)
    }).catch(() => {});
  }

  return entry;
}

export async function idbDeleteCustomNote(id) {
  const token = getActiveAuthToken();
  if (token) {
    await fetch(getApiUrl(`/api/user/notes/${encodeURIComponent(id)}`), {
      method: 'DELETE',
      headers: { Authorization: `Bearer ${token}` }
    }).catch(() => {});
  }

  try {
    const db = await openAiDb();
    const tx = db.transaction(STORE_NOTES, 'readwrite');
    tx.objectStore(STORE_NOTES).delete(id);
    await new Promise((res, rej) => {
      tx.oncomplete = res;
      tx.onerror = rej;
    });
  } catch {
    try {
      const raw = localStorage.getItem(LEGACY_NOTES_KEY);
      const existing = raw ? JSON.parse(raw) : [];
      localStorage.setItem(LEGACY_NOTES_KEY, JSON.stringify(existing.filter((n) => n.id !== id)));
    } catch {}
  }
  return idbGetSavedNotes();
}

export async function idbGetChatHistory() {
  await migrateLegacyStorageIfNeeded();
  try {
    const db = await openAiDb();
    const tx = db.transaction(STORE_META, 'readonly');
    const record = await new Promise((resolve, reject) => {
      const req = tx.objectStore(STORE_META).get('chat_history');
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => reject(req.error);
    });
    return Array.isArray(record?.value) ? record.value : [];
  } catch {
    try {
      const raw = localStorage.getItem(LEGACY_CHAT_KEY);
      const parsed = raw ? JSON.parse(raw) : [];
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  }
}

export async function idbSaveChatHistory(messages) {
  const trimmed = (messages || []).slice(-60);
  try {
    const db = await openAiDb();
    const tx = db.transaction(STORE_META, 'readwrite');
    tx.objectStore(STORE_META).put({ key: 'chat_history', value: trimmed });
    await new Promise((res, rej) => {
      tx.oncomplete = res;
      tx.onerror = rej;
    });
  } catch {
    try {
      localStorage.setItem(LEGACY_CHAT_KEY, JSON.stringify(trimmed.slice(-20)));
    } catch {}
  }
}
