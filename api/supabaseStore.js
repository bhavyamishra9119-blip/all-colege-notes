/**
 * =========================================================================
 * SUPABASE POSTGRESQL REST STORE (api/supabaseStore.js)
 * =========================================================================
 * Zero-dependency PostgREST client using SUPABASE_URL + SUPABASE_SERVICE_ROLE_KEY.
 * Replaces api.restful-api.dev for users, telemetry, visitors, controls & doubts.
 * =========================================================================
 */

function getSupabaseConfig() {
  const url = (process.env.SUPABASE_URL || '')
    .trim()
    .replace(/\/+$/, '')
    .replace(/\/rest\/v1$/i, '');
  const serviceKey = (process.env.SUPABASE_SERVICE_ROLE_KEY || '').trim();
  return { url, serviceKey, enabled: Boolean(url && serviceKey) };
}

function isSupabaseConfigured() {
  return getSupabaseConfig().enabled;
}

async function sbFetch(path, { method = 'GET', body = undefined, prefer = null, timeoutMs = 4500 } = {}) {
  const { url, serviceKey, enabled } = getSupabaseConfig();
  if (!enabled) throw new Error('Supabase is not configured');

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);

  const headers = {
    apikey: serviceKey,
    'Content-Type': 'application/json'
  };
  // Legacy service_role JWTs (eyJ...) require Authorization: Bearer, whereas new sb_secret_ keys must ONLY use apikey
  if (!serviceKey.startsWith('sb_secret_')) {
    headers.Authorization = `Bearer ${serviceKey}`;
  }
  if (prefer) {
    headers.Prefer = prefer;
  }

  try {
    const res = await fetch(`${url}/rest/v1${path}`, {
      method,
      headers,
      body: body !== undefined ? JSON.stringify(body) : undefined,
      signal: controller.signal
    });
    clearTimeout(timer);

    if (!res.ok) {
      const errText = await res.text().catch(() => '');
      throw new Error(`Supabase HTTP ${res.status}: ${errText.slice(0, 180)}`);
    }

    if (res.status === 204) return null;
    const text = await res.text();
    return text ? JSON.parse(text) : null;
  } catch (err) {
    clearTimeout(timer);
    throw err;
  }
}

function sanitizePublicUser(row) {
  if (!row) return null;
  return {
    username: row.username,
    role: row.role || 'student',
    isSuperAdmin: Boolean(row.is_super_admin ?? row.isSuperAdmin),
    bio: row.bio || 'Verified Student Account',
    lastDevice: row.last_device || row.lastDevice || 'Web / Mobile',
    activeDevices: Array.isArray(row.active_devices) ? row.active_devices : (Array.isArray(row.activeDevices) ? row.activeDevices : []),
    createdAt: row.created_at || row.createdAt || new Date().toISOString(),
    updatedAt: row.updated_at || row.updatedAt || new Date().toISOString()
  };
}

// -------------------------------------------------------------------------
// 1. PORTAL USERS
// -------------------------------------------------------------------------
async function getUsers() {
  const rows = await sbFetch('/portal_users?select=username,role,is_super_admin,bio,last_device,active_devices,created_at,updated_at&order=created_at.asc');
  return Array.isArray(rows) ? rows.map(sanitizePublicUser) : [];
}

async function upsertUser(user) {
  const clean = String(user.username || '').trim();
  if (!clean) throw new Error('Username is required');
  const now = new Date().toISOString();
  const isAdmin = clean.toLowerCase() === 'bhavya mishra' || Boolean(user.isSuperAdmin);

  const payload = {
    username: clean,
    role: isAdmin ? 'superadmin' : (user.role || 'student'),
    is_super_admin: isAdmin,
    bio: user.bio || 'Verified Student Account',
    last_device: user.lastDevice || user.device || 'Web / Mobile',
    active_devices: Array.isArray(user.activeDevices) ? user.activeDevices : [],
    updated_at: now
  };
  if (user.salt) payload.password_salt = String(user.salt);
  if (user.passwordHash) payload.password_hash = String(user.passwordHash);

  const rows = await sbFetch('/portal_users?on_conflict=username', {
    method: 'POST',
    prefer: 'resolution=merge-duplicates,return=representation',
    body: payload
  });
  return Array.isArray(rows) && rows[0] ? sanitizePublicUser(rows[0]) : sanitizePublicUser(payload);
}

async function syncUsers(incomingList = []) {
  if (!Array.isArray(incomingList) || incomingList.length === 0) {
    return getUsers();
  }
  const now = new Date().toISOString();
  const rowsToUpsert = incomingList
    .filter((u) => u && u.username && String(u.username).trim())
    .map((u) => {
      const clean = String(u.username).trim();
      const isAdmin = clean.toLowerCase() === 'bhavya mishra' || Boolean(u.isSuperAdmin);
      const row = {
        username: clean,
        role: isAdmin ? 'superadmin' : (u.role || 'student'),
        is_super_admin: isAdmin,
        bio: u.bio || 'Verified Student Account',
        last_device: u.lastDevice || u.device || 'Web / Mobile',
        active_devices: Array.isArray(u.activeDevices) ? u.activeDevices : [],
        updated_at: u.updatedAt || now
      };
      if (u.salt) row.password_salt = String(u.salt);
      if (u.passwordHash) row.password_hash = String(u.passwordHash);
      return row;
    });

  if (rowsToUpsert.length > 0) {
    await sbFetch('/portal_users?on_conflict=username', {
      method: 'POST',
      prefer: 'resolution=merge-duplicates',
      body: rowsToUpsert
    });
  }
  return getUsers();
}

async function updateUserPasswordHash(username, { salt, passwordHash }) {
  const clean = String(username || '').trim();
  const now = new Date().toISOString();
  const rows = await sbFetch('/portal_users?on_conflict=username', {
    method: 'POST',
    prefer: 'resolution=merge-duplicates,return=representation',
    body: {
      username: clean,
      password_salt: salt || null,
      password_hash: passwordHash || null,
      role: 'student',
      is_super_admin: false,
      updated_at: now
    }
  });
  return Array.isArray(rows) && rows[0] ? sanitizePublicUser(rows[0]) : null;
}

async function deleteUserByUsername(username) {
  const clean = String(username || '').trim();
  await sbFetch(`/portal_users?username=ilike.${encodeURIComponent(clean)}`, {
    method: 'DELETE'
  });
  return getUsers();
}

// -------------------------------------------------------------------------
// 2. TELEMETRY EVENTS & SYSTEM INTERNAL STORAGE HELPERS
// -------------------------------------------------------------------------
const INTERNAL_SYSTEM_ACTIONS = new Set(['AI_SAVED_NOTE', 'AI_QUOTA_USE', 'AUTH_REGISTER_IP']);

function mapTelemetryRow(r) {
  return {
    id: r.id,
    username: r.username,
    action: r.action,
    resource: r.resource,
    details: r.details,
    device: r.device,
    badgeColor: r.badge_color || '#00f0ff',
    timestamp: r.created_at,
    ...(r.metadata && typeof r.metadata === 'object' ? r.metadata : {})
  };
}

async function getTelemetryEvents(limit = 250) {
  const rows = await sbFetch(`/telemetry_events?action=not.in.(AI_SAVED_NOTE,AI_QUOTA_USE,AUTH_REGISTER_IP)&select=*&order=created_at.desc&limit=${limit}`);
  return Array.isArray(rows) ? rows.map(mapTelemetryRow) : [];
}

async function insertTelemetryEvent(evt) {
  const payload = {
    id: evt.id,
    username: evt.username || 'Guest',
    action: evt.action || 'VIEW',
    resource: evt.resource || 'Academic Portal',
    details: evt.details || '',
    device: evt.device || 'Device',
    badge_color: evt.badgeColor || '#00f0ff',
    metadata: evt.metadata || {},
    created_at: evt.timestamp || new Date().toISOString()
  };
  await sbFetch('/telemetry_events', {
    method: 'POST',
    body: payload
  });
  return evt;
}

async function clearTelemetryEvents() {
  // Delete only general telemetry logs — preserve AI quota, anti-bot IP, and cloud-synced saved notes
  await sbFetch('/telemetry_events?action=not.in.(AI_SAVED_NOTE,AI_QUOTA_USE,AUTH_REGISTER_IP)', {
    method: 'DELETE'
  });
}

// -------------------------------------------------------------------------
// 2B. AUTH LOOKUPS, PERSISTENT AI QUOTAS & CLOUD SAVED NOTES
// -------------------------------------------------------------------------
async function getUserWithAuthByUsername(username) {
  const clean = String(username || '').trim();
  if (!clean) return null;
  const rows = await sbFetch(`/portal_users?username=ilike.${encodeURIComponent(clean)}&select=*&limit=1`);
  return Array.isArray(rows) && rows[0] ? rows[0] : null;
}

async function getAiUsageCountToday(username) {
  const d = new Date();
  const utcMidnight = new Date(Date.UTC(d.getUTCFullYear(), d.getUTCMonth(), d.getUTCDate())).toISOString();
  const rows = await sbFetch(
    `/telemetry_events?username=eq.${encodeURIComponent(username)}&action=eq.AI_QUOTA_USE&created_at=gte.${encodeURIComponent(utcMidnight)}&select=id`
  );
  return Array.isArray(rows) ? rows.length : 0;
}

async function recordAiQuotaUsage(username, { provider = 'auto', ipHash = '' } = {}) {
  await insertTelemetryEvent({
    id: `quota-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
    username,
    action: 'AI_QUOTA_USE',
    resource: provider,
    details: 'Authenticated AI quota consumption',
    device: ipHash || 'verified-client',
    badgeColor: '#00f0ff',
    metadata: { provider, ipHash }
  });
}

async function getRecentIpActionCount(action, ipHash, windowMs) {
  const sinceIso = new Date(Date.now() - windowMs).toISOString();
  const rows = await sbFetch(
    `/telemetry_events?action=eq.${encodeURIComponent(action)}&device=eq.${encodeURIComponent(ipHash)}&created_at=gte.${encodeURIComponent(sinceIso)}&select=id`
  );
  return Array.isArray(rows) ? rows.length : 0;
}

async function recordIpAction(action, ipHash, details = '') {
  await insertTelemetryEvent({
    id: `ip-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
    username: 'system-shield',
    action,
    resource: ipHash,
    details,
    device: ipHash,
    badgeColor: '#f59e0b'
  });
}

async function getUserCloudNotes(username, limit = 60) {
  const rows = await sbFetch(
    `/telemetry_events?username=eq.${encodeURIComponent(username)}&action=eq.AI_SAVED_NOTE&select=id,resource,metadata,created_at&order=created_at.desc&limit=${limit}`
  );
  if (!Array.isArray(rows)) return [];
  return rows.map((r) => ({
    id: r.resource || r.id,
    title: r.metadata?.title || 'Saved Study Note',
    subject: r.metadata?.subject || 'General Engineering',
    noteStyle: r.metadata?.noteStyle || 'balanced',
    visualPercent: Number.isFinite(Number(r.metadata?.visualPercent)) ? Number(r.metadata.visualPercent) : 50,
    depthScore: Number.isFinite(Number(r.metadata?.depthScore)) ? Number(r.metadata.depthScore) : 55,
    depthKey: r.metadata?.depthKey || 'semester_standard',
    domainScope: r.metadata?.domainScope || 'syllabus',
    outputLanguage: r.metadata?.outputLanguage || 'English',
    groundedSources: Array.isArray(r.metadata?.groundedSources) ? r.metadata.groundedSources : [],
    content: r.metadata?.content || '',
    model: r.metadata?.model || "Bhavya's AI Assistant",
    createdAt: r.metadata?.createdAt || r.created_at,
    updatedAt: r.metadata?.updatedAt || r.created_at
  }));
}

async function saveUserCloudNote(username, note) {
  const noteId = String(note.id || `ainote-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`);
  const rowId = `note_${username.toLowerCase().replace(/[^a-z0-9]/g, '_')}_${noteId}`;
  const now = new Date().toISOString();
  await sbFetch('/telemetry_events?on_conflict=id', {
    method: 'POST',
    prefer: 'resolution=merge-duplicates',
    body: {
      id: rowId,
      username,
      action: 'AI_SAVED_NOTE',
      resource: noteId,
      details: String(note.title || 'Saved Note').slice(0, 120),
      device: 'cloud-sync',
      badge_color: '#10b981',
      metadata: {
        title: note.title || 'Custom AI Study Notes',
        subject: note.subject || 'General Engineering',
        noteStyle: note.noteStyle || 'balanced',
        visualPercent: Number.isFinite(Number(note.visualPercent)) ? Number(note.visualPercent) : 50,
        depthScore: Number.isFinite(Number(note.depthScore)) ? Number(note.depthScore) : 55,
        depthKey: note.depthKey || 'semester_standard',
        domainScope: note.domainScope || 'syllabus',
        outputLanguage: note.outputLanguage || 'English',
        groundedSources: Array.isArray(note.groundedSources) ? note.groundedSources : [],
        content: String(note.content || '').slice(0, 90000),
        model: note.model || "Bhavya's AI Assistant",
        createdAt: note.createdAt || now,
        updatedAt: now
      },
      created_at: now
    }
  });
  return { ...note, id: noteId, updatedAt: now };
}

async function deleteUserCloudNote(username, noteId) {
  await sbFetch(
    `/telemetry_events?username=eq.${encodeURIComponent(username)}&action=eq.AI_SAVED_NOTE&resource=eq.${encodeURIComponent(noteId)}`,
    { method: 'DELETE' }
  );
}

// -------------------------------------------------------------------------
// 3. SYSTEM CONTROLS
// -------------------------------------------------------------------------
async function getControls() {
  const rows = await sbFetch('/system_controls?id=eq.default&select=*');
  const row = Array.isArray(rows) ? rows[0] : null;
  if (!row) {
    return {
      announcement: '',
      announcementActive: false,
      maintenanceMode: false,
      updatedAt: new Date().toISOString()
    };
  }
  return {
    announcement: row.announcement || '',
    announcementActive: Boolean(row.announcement_active),
    maintenanceMode: Boolean(row.maintenance_mode),
    updatedAt: row.updated_at || new Date().toISOString()
  };
}

async function saveControls(controls) {
  const now = new Date().toISOString();
  const payload = {
    id: 'default',
    announcement: controls.announcement || '',
    announcement_active: Boolean(controls.announcementActive),
    maintenance_mode: Boolean(controls.maintenanceMode),
    updated_at: now
  };
  await sbFetch('/system_controls?on_conflict=id', {
    method: 'POST',
    prefer: 'resolution=merge-duplicates',
    body: payload
  });
  return {
    announcement: payload.announcement,
    announcementActive: payload.announcement_active,
    maintenanceMode: payload.maintenance_mode,
    updatedAt: now
  };
}

// -------------------------------------------------------------------------
// 4. VISITORS & ANALYTICS
// -------------------------------------------------------------------------
async function recordVisitor({ visitorId, platform, device, page }) {
  const now = new Date().toISOString();
  const existingRows = await sbFetch(`/visitor_profiles?visitor_id=eq.${encodeURIComponent(visitorId)}&select=*`);
  const existing = Array.isArray(existingRows) ? existingRows[0] : null;
  const isNew = !existing;

  if (isNew) {
    await sbFetch('/visitor_profiles', {
      method: 'POST',
      body: {
        visitor_id: visitorId,
        platform,
        device,
        visits: 1,
        first_seen: now,
        last_seen: now
      }
    });
  } else {
    await sbFetch(`/visitor_profiles?visitor_id=eq.${encodeURIComponent(visitorId)}`, {
      method: 'PATCH',
      body: {
        platform,
        device,
        visits: (existing.visits || 1) + 1,
        last_seen: now
      }
    });
  }

  await sbFetch('/visitor_logs', {
    method: 'POST',
    body: {
      id: 'vis-' + Date.now() + '-' + Math.random().toString(36).slice(2, 6),
      visitor_id: visitorId.slice(0, 12),
      platform: platform === 'app' ? '📱 Mobile App' : '🌐 Website',
      device,
      page: page || 'home',
      is_new: isNew,
      created_at: now
    }
  });

  const stats = await getVisitorStats();
  return { isNew, ...stats };
}

async function getVisitorStats() {
  const [profiles, logs] = await Promise.all([
    sbFetch('/visitor_profiles?select=platform,visits'),
    sbFetch('/visitor_logs?select=*&order=created_at.desc&limit=60')
  ]);

  const profArr = Array.isArray(profiles) ? profiles : [];
  const totalVisitors = profArr.length;
  const appVisitors = profArr.filter((p) => p.platform === 'app').length;
  const webVisitors = profArr.filter((p) => p.platform !== 'app').length;
  const totalVisits = profArr.reduce((sum, p) => sum + (Number(p.visits) || 1), 0);

  const recentVisits = (Array.isArray(logs) ? logs : []).map((l) => ({
    id: l.id,
    visitorId: l.visitor_id,
    platform: l.platform,
    device: l.device,
    page: l.page,
    timestamp: l.created_at,
    isNew: Boolean(l.is_new)
  }));

  return {
    totalVisitors,
    totalVisits,
    appVisitors,
    webVisitors,
    recentVisits
  };
}

// -------------------------------------------------------------------------
// 5. COMMUNITY DOUBTS
// -------------------------------------------------------------------------
async function getDoubts(limit = 100) {
  const rows = await sbFetch(`/community_doubts?select=*&order=created_at.desc&limit=${limit}`);
  if (!Array.isArray(rows)) return [];
  return rows.map((r) => ({
    id: r.id,
    author: r.author,
    subject: r.subject,
    question: r.question,
    bestAnswer: r.best_answer,
    isAiVerified: Boolean(r.is_ai_verified),
    aiModel: r.ai_model,
    upvotes: r.upvotes || 1,
    answersCount: r.answers_count || 0,
    date: r.created_at
  }));
}

async function insertDoubt(doubt) {
  await sbFetch('/community_doubts', {
    method: 'POST',
    body: {
      id: doubt.id,
      author: doubt.author,
      subject: doubt.subject || 'General Engineering',
      question: doubt.question,
      best_answer: doubt.bestAnswer || null,
      is_ai_verified: Boolean(doubt.isAiVerified),
      ai_model: doubt.aiModel || null,
      upvotes: doubt.upvotes || 1,
      answers_count: doubt.answersCount || 0,
      created_at: new Date().toISOString()
    }
  });
  return doubt;
}

module.exports = {
  isSupabaseConfigured,
  sanitizePublicUser,
  getUsers,
  upsertUser,
  syncUsers,
  updateUserPasswordHash,
  deleteUserByUsername,
  getTelemetryEvents,
  insertTelemetryEvent,
  clearTelemetryEvents,
  getControls,
  saveControls,
  recordVisitor,
  getVisitorStats,
  getDoubts,
  insertDoubt,
  getUserWithAuthByUsername,
  getAiUsageCountToday,
  recordAiQuotaUsage,
  getRecentIpActionCount,
  recordIpAction,
  getUserCloudNotes,
  saveUserCloudNote,
  deleteUserCloudNote
};
