const express = require('express');
const crypto = require('crypto');
const cors = require('cors');
const {
  isAdminConfigured,
  verifyAdminPasscode,
  signAdminToken,
  verifyAdminToken,
  signUserToken,
  verifyUserToken,
  hashPasswordScrypt,
  verifyStoredPassword,
  extractBearerToken,
  requireAdmin
} = require('./adminAuth');
const supabaseStore = require('./supabaseStore');

const app = express();

// ---------------------------------------------------------------------------
// 1. SECURITY HEADERS & CORS HARDENING
// ---------------------------------------------------------------------------
app.use(cors({
  origin: '*', // Allows Vercel preview & production domains
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization', 'X-Requested-With', 'X-Custom-Api-Key', 'X-Turnstile-Token'],
  exposedHeaders: ['X-Quota-Used', 'X-Quota-Limit', 'X-Quota-Remaining']
}));

app.use(express.json({ limit: '2mb' })); // Allow compressed question photos (Vision) while preventing huge payload DoS

// Enterprise HTTP Security Headers Middleware
app.use((req, res, next) => {
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('X-Frame-Options', 'DENY');
  res.setHeader('X-XSS-Protection', '1; mode=block');
  res.setHeader('Strict-Transport-Security', 'max-age=63072000; includeSubDomains; preload');
  res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
  res.setHeader('X-Permitted-Cross-Domain-Policies', 'none');
  next();
});

// ---------------------------------------------------------------------------
// 2. IN-MEMORY RATE LIMITER & BRUTE-FORCE PROTECTION
// ---------------------------------------------------------------------------
const requestCounts = new Map();
const postCounts = new Map();

// Clear rate limits every 60 seconds
setInterval(() => {
  requestCounts.clear();
  postCounts.clear();
}, 60000);

const rateLimiter = (req, res, next) => {
  const clientIp = req.headers['x-forwarded-for'] || req.socket.remoteAddress || 'unknown';
  const currentRequests = (requestCounts.get(clientIp) || 0) + 1;
  requestCounts.set(clientIp, currentRequests);

  if (currentRequests > 120) {
    return res.status(429).json({
      error: 'Too Many Requests',
      message: 'Rate limit exceeded. Zero-Trust API Shield has temporarily throttled your IP. Please try again in 1 minute.',
      retryAfterSeconds: 60
    });
  }
  next();
};

const postRateLimiter = (req, res, next) => {
  const clientIp = req.headers['x-forwarded-for'] || req.socket.remoteAddress || 'unknown';
  const currentPosts = (postCounts.get(clientIp) || 0) + 1;
  postCounts.set(clientIp, currentPosts);

  if (currentPosts > 10) {
    return res.status(429).json({
      error: 'Spam Prevention',
      message: 'Posting rate limit exceeded. Max 10 contributions per minute per IP.',
      retryAfterSeconds: 60
    });
  }
  next();
};

app.use(rateLimiter);

// ---------------------------------------------------------------------------
// 3. INPUT SANITIZER (Zero-Tolerance for XSS / Script Injection)
// ---------------------------------------------------------------------------
function sanitizeInput(str) {
  if (typeof str !== 'string') return '';
  return str
    .replace(/<script[\s\S]*?>[\s\S]*?<\/script>/gi, '') // Strip script tags
    .replace(/<[^>]+>/g, '')                            // Strip HTML tags
    .replace(/javascript:/gi, '')                       // Strip javascript pseudo-protocol
    .replace(/onerror/gi, '')                           // Strip onerror handlers
    .replace(/onload/gi, '')                            // Strip onload handlers
    .trim();
}

// In-memory academic store
const subjects = [
  { id: 'sub-m1', semester: 1, year: '1st Year', name: 'Engineering Mathematics I', code: 'MATH101', credits: 4, notesCount: '5 Units Complete', rating: 4.9 },
  { id: 'sub-p1', semester: 1, year: '1st Year', name: 'Applied Physics', code: 'PHYS102', credits: 4, notesCount: '5 Units Complete', rating: 4.8 },
  { id: 'sub-c1', semester: 2, year: '1st Year', name: 'Programming & Problem Solving in C', code: 'CS102', credits: 4, notesCount: '5 Units Complete', rating: 4.9 },
  { id: 'sub-dsa', semester: 2, year: '1st Year', name: 'Data Structures & Algorithms', code: 'CS301', credits: 4, notesCount: '5 Units Complete', rating: 5.0 },
  { id: 'sub-dld', semester: 3, year: '2nd Year', name: 'Digital Logic & Computer Design', code: 'CS302', credits: 3, notesCount: '5 Units Complete', rating: 4.7 },
  { id: 'sub-os', semester: 4, year: '2nd Year', name: 'Operating Systems', code: 'CS401', credits: 4, notesCount: '5 Units Complete', rating: 4.9 },
  { id: 'sub-dbms', semester: 4, year: '2nd Year', name: 'Database Management Systems', code: 'CS402', credits: 4, notesCount: '5 Units Complete', rating: 4.9 },
  { id: 'sub-cn', semester: 5, year: '3rd Year', name: 'Computer Networks', code: 'CS501', credits: 4, notesCount: '5 Units Complete', rating: 4.8 },
  { id: 'sub-ai', semester: 6, year: '3rd Year', name: 'Artificial Intelligence & Machine Learning', code: 'CS601', credits: 4, notesCount: '5 Units Complete', rating: 5.0 },
  { id: 'sub-cloud', semester: 7, year: '4th Year', name: 'Cloud Computing & Distributed Systems', code: 'CS701', credits: 4, notesCount: '5 Units Complete', rating: 4.8 },
  { id: 'sub-devops', semester: 8, year: '4th Year', name: 'DevOps Engineering & CI/CD Pipelines', code: 'CS801', credits: 3, notesCount: '4 Units Complete', rating: 4.9 }
];

let doubts = [];

const router = express.Router();

router.get('/status', (req, res) => {
  res.json({
    status: 'online',
    portal: 'College Notes & Study Hub',
    totalSubjects: subjects.length,
    apkVersion: '2.2.58',
    apkDownloadUrl: 'https://github.com/bhavyamishra9119-blip/all-colege-notes/releases/latest/download/campus-notes.apk',
    storage: supabaseStore.isSupabaseConfigured() ? 'supabase-postgresql' : 'memory-fallback',
    adminAuthConfigured: isAdminConfigured(),
    security: {
      drm: 'Active',
      rateLimiter: 'Active (120 req/min)',
      tlsLevel: 'TLS 1.3',
      xssSanitization: 'Enabled',
      serverAdminJwt: 'HS256'
    }
  });
});

router.post('/admin/login', postRateLimiter, (req, res) => {
  if (!isAdminConfigured()) {
    return res.status(503).json({
      success: false,
      error: 'Admin Auth Not Configured',
      message: 'Set ADMIN_ACCESS_CODE in your server environment variables (.env.local / Vercel).'
    });
  }

  const passcode = req.body?.passcode || req.body?.password || '';
  if (!verifyAdminPasscode(passcode)) {
    return res.status(401).json({
      success: false,
      error: 'Invalid Passcode',
      message: 'Incorrect Super Admin passcode.'
    });
  }

  const token = signAdminToken('Bhavya Mishra');
  return res.json({
    success: true,
    token,
    user: {
      username: 'Bhavya Mishra',
      role: 'superadmin',
      isSuperAdmin: true
    }
  });
});

router.get('/admin/verify', (req, res) => {
  const token = extractBearerToken(req);
  const decoded = verifyAdminToken(token);
  if (!decoded) {
    return res.status(401).json({ valid: false });
  }
  return res.json({
    valid: true,
    user: {
      username: decoded.sub || 'Bhavya Mishra',
      role: 'superadmin',
      isSuperAdmin: true
    }
  });
});

// ---------------------------------------------------------------------------
// 1B. STUDENT AUTHENTICATION, ANTI-BOT SHIELD, QUOTAS & CLOUD SYNC
// ---------------------------------------------------------------------------
const DAILY_STUDENT_AI_LIMIT = 15;
const DAILY_ADMIN_AI_LIMIT = 60;
const memoryQuotaCache = new Map();
const memoryRegisterIpCache = new Map();

function getClientIpHash(req) {
  const rawIp = String(req.headers['x-forwarded-for'] || req.socket?.remoteAddress || 'unknown').split(',')[0].trim();
  const salt = (process.env.ADMIN_JWT_SECRET || 'all-college-notes-shield').slice(0, 16);
  return crypto.createHash('sha256').update(`${salt}:${rawIp}`).digest('hex').slice(0, 20);
}

async function verifyTurnstileToken(token, req) {
  const secret = (process.env.TURNSTILE_SECRET_KEY || '').trim();
  if (!secret) return true; // Auto-activates when secret key is configured
  if (!token || typeof token !== 'string') return false;
  try {
    const rawIp = String(req.headers['x-forwarded-for'] || '').split(',')[0].trim();
    const res = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: new URLSearchParams({ secret, response: token.trim(), remoteip: rawIp }).toString()
    });
    const data = await res.json();
    return Boolean(data?.success);
  } catch {
    return false;
  }
}

function resolveAuthenticatedUser(req) {
  const token = extractBearerToken(req);
  if (!token) return null;
  const admin = verifyAdminToken(token);
  if (admin) {
    return {
      username: admin.sub || 'Bhavya Mishra',
      role: 'superadmin',
      isSuperAdmin: true
    };
  }
  const user = verifyUserToken(token);
  if (user) {
    return {
      username: user.sub,
      role: user.role === 'superadmin' ? 'superadmin' : 'student',
      isSuperAdmin: Boolean(user.isSuperAdmin)
    };
  }
  return null;
}

function requireAuthenticatedUser(req, res, next) {
  const user = resolveAuthenticatedUser(req);
  if (!user) {
    return res.status(401).json({
      error: 'Authentication Required',
      code: 'AUTH_REQUIRED',
      message: 'Please sign in to access your synced notes.'
    });
  }
  req.authUser = user;
  return next();
}

async function getUserQuotaStatus(user) {
  if (!user) return null;
  const limit = user.isSuperAdmin ? DAILY_ADMIN_AI_LIMIT : DAILY_STUDENT_AI_LIMIT;
  const dayKey = `${user.username}:${new Date().toISOString().slice(0, 10)}`;
  let used = memoryQuotaCache.get(dayKey) || 0;

  if (supabaseStore.isSupabaseConfigured()) {
    try {
      const sbUsed = await supabaseStore.getAiUsageCountToday(user.username);
      used = Math.max(used, sbUsed);
      memoryQuotaCache.set(dayKey, used);
    } catch {
      // Fallback to in-memory count cleanly
    }
  }
  return { used, limit, remaining: Math.max(0, limit - used) };
}

async function checkAiQuotaGate(req, customApiKey, providerLabel = 'auto') {
  const trimmedKey = String(customApiKey || '').trim();
  if (trimmedKey.length >= 16) {
    return {
      ok: true,
      mode: 'custom-key',
      user: resolveAuthenticatedUser(req),
      quota: null,
      consume: async () => null
    };
  }

  const user = resolveAuthenticatedUser(req);
  if (!user) {
    return {
      ok: false,
      status: 401,
      code: 'AUTH_REQUIRED',
      error: 'Sign in required to use free shared AI quota (15 notes/day) — or paste your own free Gemini/Groq key in API Keys.'
    };
  }

  const quota = await getUserQuotaStatus(user);
  if (quota.remaining <= 0) {
    return {
      ok: false,
      status: 429,
      code: 'QUOTA_EXCEEDED',
      quota,
      error: `Daily free AI quota reached (${quota.limit}/${quota.limit}). Resets at 00:00 UTC, or add your own free API key in API Keys.`
    };
  }

  const consume = async () => {
    const dayKey = `${user.username}:${new Date().toISOString().slice(0, 10)}`;
    const nextUsed = quota.used + 1;
    memoryQuotaCache.set(dayKey, nextUsed);
    const ipHash = getClientIpHash(req);
    if (supabaseStore.isSupabaseConfigured()) {
      supabaseStore.recordAiQuotaUsage(user.username, { provider: providerLabel, ipHash }).catch(() => {});
    }
    return { used: nextUsed, limit: quota.limit, remaining: Math.max(0, quota.limit - nextUsed) };
  };

  return {
    ok: true,
    mode: 'shared-quota',
    user,
    quota,
    consume
  };
}

function getAllowedGoogleClientIds() {
  const raw = `${process.env.GOOGLE_CLIENT_ID || ''},${process.env.GOOGLE_CLIENT_IDS || ''}`;
  return Array.from(
    new Set(
      raw
        .split(',')
        .map((id) => id.trim())
        .filter(Boolean)
    )
  );
}

const OAUTH_PROVIDERS = {
  github: {
    label: 'GitHub',
    clientIdEnv: 'GITHUB_CLIENT_ID',
    clientSecretEnv: 'GITHUB_CLIENT_SECRET',
    authUrl: 'https://github.com/login/oauth/authorize',
    tokenUrl: 'https://github.com/login/oauth/access_token',
    scope: 'read:user user:email'
  },
  microsoft: {
    label: 'Microsoft',
    clientIdEnv: 'MICROSOFT_CLIENT_ID',
    clientSecretEnv: 'MICROSOFT_CLIENT_SECRET',
    authUrl: 'https://login.microsoftonline.com/common/oauth2/v2.0/authorize',
    tokenUrl: 'https://login.microsoftonline.com/common/oauth2/v2.0/token',
    scope: 'openid email profile User.Read'
  },
  discord: {
    label: 'Discord',
    clientIdEnv: 'DISCORD_CLIENT_ID',
    clientSecretEnv: 'DISCORD_CLIENT_SECRET',
    authUrl: 'https://discord.com/api/oauth2/authorize',
    tokenUrl: 'https://discord.com/api/oauth2/token',
    scope: 'identify email'
  },
  linkedin: {
    label: 'LinkedIn',
    clientIdEnv: 'LINKEDIN_CLIENT_ID',
    clientSecretEnv: 'LINKEDIN_CLIENT_SECRET',
    authUrl: 'https://www.linkedin.com/oauth/v2/authorization',
    tokenUrl: 'https://www.linkedin.com/oauth/v2/accessToken',
    scope: 'openid profile email'
  },
  facebook: {
    label: 'Facebook',
    clientIdEnv: 'FACEBOOK_CLIENT_ID',
    clientSecretEnv: 'FACEBOOK_CLIENT_SECRET',
    authUrl: 'https://www.facebook.com/v19.0/dialog/oauth',
    tokenUrl: 'https://graph.facebook.com/v19.0/oauth/access_token',
    scope: 'email,public_profile'
  }
};

function getEnabledOAuthProviders() {
  return Object.entries(OAUTH_PROVIDERS)
    .filter(([, cfg]) => (process.env[cfg.clientIdEnv] || '').trim() && (process.env[cfg.clientSecretEnv] || '').trim())
    .map(([id]) => id);
}

function getOAuthStateSecret() {
  return (process.env.ADMIN_JWT_SECRET || process.env.SUPABASE_SERVICE_ROLE_KEY || 'campus-notes-oauth-state').trim();
}

function signOAuthState(payload) {
  const data = Buffer.from(JSON.stringify(payload), 'utf8').toString('base64url');
  const sig = crypto.createHmac('sha256', getOAuthStateSecret()).update(data).digest('base64url');
  return `${data}.${sig}`;
}

function verifyOAuthState(stateToken) {
  if (!stateToken || typeof stateToken !== 'string' || !stateToken.includes('.')) return null;
  const [data, sig] = stateToken.split('.');
  const expected = crypto.createHmac('sha256', getOAuthStateSecret()).update(data).digest('base64url');
  if (sig.length !== expected.length || !crypto.timingSafeEqual(Buffer.from(sig), Buffer.from(expected))) {
    return null;
  }
  try {
    const parsed = JSON.parse(Buffer.from(data, 'base64url').toString('utf8'));
    if (!parsed?.ts || Date.now() - parsed.ts > 10 * 60 * 1000) return null;
    return parsed;
  } catch {
    return null;
  }
}

function getAllowedAppOrigin(rawOrigin) {
  const allowed = [
    'https://all-colege-notes.vercel.app',
    'https://all-college-notes.vercel.app',
    'http://localhost:5174',
    'http://127.0.0.1:5174',
    'https://localhost',
    'capacitor://localhost'
  ];
  const candidate = String(rawOrigin || '').trim().replace(/\/+$/, '');
  return allowed.includes(candidate) ? candidate : 'https://all-colege-notes.vercel.app';
}

function getPublicCallbackOrigin(req) {
  const host = String(req.headers['x-forwarded-host'] || req.headers.host || 'all-colege-notes.vercel.app').split(',')[0].trim();
  const proto = String(req.headers['x-forwarded-proto'] || 'https').split(',')[0].trim();
  return `${proto}://${host}`;
}

function renderOAuthCallbackPage({ ok, targetOrigin, payload, errorMessage }) {
  const safeJson = JSON.stringify(payload || {}).replace(/</g, '\\u003c');
  const safeOrigin = JSON.stringify(targetOrigin);
  const safeErr = JSON.stringify(errorMessage || 'OAuth authentication failed.');
  return `<!DOCTYPE html>
<html lang="en">
<head><meta charset="utf-8" /><title>Signing in...</title></head>
<body style="background:#07090e;color:#f8fafc;font-family:system-ui,sans-serif;display:flex;align-items:center;justify-content:center;min-height:100vh;margin:0;">
  <div style="text-align:center;padding:24px;">
    <p>${ok ? 'Signed in! Returning to Campus Notes...' : 'Sign-in could not be completed.'}</p>
  </div>
  <script>
    (function() {
      var ok = ${ok ? 'true' : 'false'};
      var origin = ${safeOrigin};
      var payload = ${safeJson};
      var errMsg = ${safeErr};
      if (window.opener && !window.opener.closed) {
        window.opener.postMessage(ok ? { type: 'CAMPUS_OAUTH_SUCCESS', ...payload } : { type: 'CAMPUS_OAUTH_ERROR', error: errMsg }, origin);
        window.close();
        return;
      }
      if (ok && payload.token) {
        window.location.replace(origin + '/?oauth_token=' + encodeURIComponent(payload.token));
      } else {
        window.location.replace(origin + '/?oauth_error=' + encodeURIComponent(errMsg));
      }
    })();
  </script>
</body>
</html>`;
}

async function fetchOAuthProfile(provider, accessToken) {
  if (provider === 'github') {
    const [uRes, eRes] = await Promise.all([
      fetch('https://api.github.com/user', { headers: { Authorization: `Bearer ${accessToken}`, 'User-Agent': 'CampusNotesApp' } }),
      fetch('https://api.github.com/user/emails', { headers: { Authorization: `Bearer ${accessToken}`, 'User-Agent': 'CampusNotesApp' } })
    ]);
    const user = await uRes.json().catch(() => ({}));
    const emails = await eRes.json().catch(() => []);
    const primary = Array.isArray(emails)
      ? (emails.find((e) => e.primary && e.verified) || emails.find((e) => e.verified) || emails[0])
      : null;
    const email = primary?.email || user?.email || (user?.id ? `gh_${user.id}@users.noreply.github.com` : '');
    return { email, displayName: user?.login || user?.name || 'github_user' };
  }
  if (provider === 'microsoft') {
    const res = await fetch('https://graph.microsoft.com/v1.0/me', {
      headers: { Authorization: `Bearer ${accessToken}` }
    });
    const u = await res.json().catch(() => ({}));
    return { email: u?.mail || u?.userPrincipalName || '', displayName: u?.displayName || 'ms_student' };
  }
  if (provider === 'discord') {
    const res = await fetch('https://discord.com/api/users/@me', {
      headers: { Authorization: `Bearer ${accessToken}` }
    });
    const u = await res.json().catch(() => ({}));
    if (!u?.email || u?.verified === false) return { email: '', displayName: '' };
    return { email: u.email, displayName: u.username || u.global_name || 'discord_user' };
  }
  if (provider === 'linkedin') {
    const res = await fetch('https://api.linkedin.com/v2/userinfo', {
      headers: { Authorization: `Bearer ${accessToken}` }
    });
    const u = await res.json().catch(() => ({}));
    return { email: u?.email || '', displayName: u?.name || 'linkedin_user' };
  }
  if (provider === 'facebook') {
    const res = await fetch(
      `https://graph.facebook.com/me?fields=id,name,email&access_token=${encodeURIComponent(accessToken)}`
    );
    const u = await res.json().catch(() => ({}));
    const email = u?.email || (u?.id ? `fb_${u.id}@facebook.user` : '');
    return { email, displayName: u?.name || 'facebook_user' };
  }
  return { email: '', displayName: '' };
}

async function upsertOAuthStudentAccount({ email, displayName = '', providerLabel = 'OAuth', device = 'Web' }) {
  const cleanEmail = sanitizeInput(String(email)).trim().toLowerCase();
  const displayTag = `${providerLabel} Verified (${cleanEmail})`;
  const emailHash = crypto.createHash('sha256').update(cleanEmail).digest('hex').slice(0, 5);
  const baseName = displayName ? String(displayName) : (cleanEmail.split('@')[0] || 'student');
  const localSlug = baseName.replace(/[^a-zA-Z0-9._-]/g, '_').slice(0, 22) || 'student';
  const fallbackUsername = `${localSlug}_${emailHash}`;
  const cleanDevice = sanitizeInput(device || `${providerLabel} Web`).slice(0, 80);

  if (supabaseStore.isSupabaseConfigured()) {
    try {
      const allUsers = await supabaseStore.getUsers().catch(() => []);
      const existingByEmail = allUsers.find(
        (u) => typeof u.bio === 'string' && u.bio.toLowerCase().includes(`(${cleanEmail})`)
      );
      const targetUsername = existingByEmail?.username || fallbackUsername;
      const saved = await supabaseStore.upsertUser({
        username: targetUsername,
        role: existingByEmail?.isSuperAdmin ? 'superadmin' : 'student',
        isSuperAdmin: Boolean(existingByEmail?.isSuperAdmin),
        bio: existingByEmail?.bio || displayTag,
        lastDevice: cleanDevice
      });
      const token = signUserToken(saved.username, saved.isSuperAdmin ? 'superadmin' : 'student');
      const quota = await getUserQuotaStatus(saved);
      return { token, user: saved, quota };
    } catch (sbErr) {
      console.warn(`Supabase ${providerLabel} Sign-In fallback:`, sbErr.message);
    }
  }

  let localUser = registeredUsers.find(
    (u) => typeof u.bio === 'string' && u.bio.toLowerCase().includes(`(${cleanEmail})`)
  );
  if (!localUser) {
    localUser = {
      username: fallbackUsername,
      role: 'student',
      isSuperAdmin: false,
      bio: displayTag,
      createdAt: new Date().toISOString()
    };
    registeredUsers.push(localUser);
  }
  const sanitized = supabaseStore.sanitizePublicUser(localUser);
  const token = signUserToken(sanitized.username, 'student');
  const quota = await getUserQuotaStatus(sanitized);
  return { token, user: sanitized, quota };
}

router.get('/auth/config', (req, res) => {
  const allowedGoogleIds = getAllowedGoogleClientIds();
  res.json({
    turnstileSiteKey: (process.env.TURNSTILE_SITE_KEY || '').trim(),
    googleClientId: allowedGoogleIds[0] || '',
    enabledOAuthProviders: getEnabledOAuthProviders(),
    dailyStudentLimit: DAILY_STUDENT_AI_LIMIT,
    openAccessStaticContent: true
  });
});

router.get('/auth/me', async (req, res) => {
  const user = resolveAuthenticatedUser(req);
  const googleClientId = getAllowedGoogleClientIds()[0] || '';
  const enabledOAuthProviders = getEnabledOAuthProviders();
  const turnstileSiteKey = (process.env.TURNSTILE_SITE_KEY || '').trim();
  if (!user) {
    return res.json({
      authenticated: false,
      user: null,
      quota: null,
      turnstileSiteKey,
      googleClientId,
      enabledOAuthProviders
    });
  }
  const quota = await getUserQuotaStatus(user);
  return res.json({
    authenticated: true,
    user,
    quota,
    turnstileSiteKey,
    googleClientId,
    enabledOAuthProviders
  });
});

router.post('/auth/register', postRateLimiter, async (req, res) => {
  try {
    const rawUser = sanitizeInput(String(req.body?.username || '')).trim();
    const rawEmail = sanitizeInput(String(req.body?.email || '')).trim().toLowerCase();
    const password = String(req.body?.password || '');
    const turnstileToken = req.body?.turnstileToken || req.headers['x-turnstile-token'] || '';

    if (!/^[a-zA-Z0-9_ .-]{3,32}$/.test(rawUser)) {
      return res.status(400).json({ error: 'Username must be 3–32 characters (letters, numbers, spaces, _ or -).' });
    }
    if (['student', 'guest', 'admin', 'superadmin', 'bhavya mishra', 'system-shield'].includes(rawUser.toLowerCase())) {
      return res.status(400).json({ error: 'That username is reserved. Please choose your own name or handle.' });
    }
    if (password.length < 6 || password.length > 128) {
      return res.status(400).json({ error: 'Password must be at least 6 characters.' });
    }

    const turnstileOk = await verifyTurnstileToken(turnstileToken, req);
    if (!turnstileOk) {
      return res.status(403).json({ error: 'Bot verification failed. Please retry Turnstile check.' });
    }

    // Anti-bot persistent per-IP registration throttle (max 3 accounts per 24h)
    const ipHash = getClientIpHash(req);
    const dayBucket = `${ipHash}:${new Date().toISOString().slice(0, 10)}`;
    const memCount = memoryRegisterIpCache.get(dayBucket) || 0;
    let dbIpCount = 0;
    if (supabaseStore.isSupabaseConfigured()) {
      dbIpCount = await supabaseStore.getRecentIpActionCount('AUTH_REGISTER_IP', ipHash, 24 * 60 * 60 * 1000).catch(() => 0);
    }
    if (Math.max(memCount, dbIpCount) >= 3) {
      return res.status(429).json({
        error: 'Too many new accounts created from this network today (Anti-Bot Shield). Try signing in or wait 24 hours.'
      });
    }

    if (supabaseStore.isSupabaseConfigured()) {
      try {
        const existing = await supabaseStore.getUserWithAuthByUsername(rawUser);
        if (existing) {
          return res.status(409).json({ error: 'Username already taken. Please sign in or pick another username.' });
        }
        const { salt, hash } = hashPasswordScrypt(password);
        const saved = await supabaseStore.upsertUser({
          username: rawUser,
          role: 'student',
          isSuperAdmin: false,
          salt,
          passwordHash: hash,
          bio: rawEmail ? `Verified Student (${rawEmail})` : 'Verified Student Account',
          lastDevice: sanitizeInput(req.body?.device || 'Web / App')
        });
        await supabaseStore.recordIpAction('AUTH_REGISTER_IP', ipHash, `Registered @${rawUser}`).catch(() => {});
        memoryRegisterIpCache.set(dayBucket, Math.max(memCount, dbIpCount) + 1);

        const token = signUserToken(saved.username, 'student');
        const quota = await getUserQuotaStatus(saved);
        return res.status(201).json({ success: true, token, user: saved, quota });
      } catch (sbErr) {
        console.warn('Supabase register fallback:', sbErr.message);
      }
    }

    // Local/fallback registration
    const existingLocal = registeredUsers.find((u) => u.username.toLowerCase() === rawUser.toLowerCase());
    if (existingLocal) {
      return res.status(409).json({ error: 'Username already exists.' });
    }
    const { salt, hash } = hashPasswordScrypt(password);
    const newUser = {
      username: rawUser,
      role: 'student',
      isSuperAdmin: false,
      salt,
      passwordHash: hash,
      bio: rawEmail ? `Verified Student (${rawEmail})` : 'Verified Student Account',
      createdAt: new Date().toISOString()
    };
    registeredUsers.push(newUser);
    memoryRegisterIpCache.set(dayBucket, memCount + 1);
    const token = signUserToken(newUser.username, 'student');
    const quota = { used: 0, limit: DAILY_STUDENT_AI_LIMIT, remaining: DAILY_STUDENT_AI_LIMIT };
    return res.status(201).json({ success: true, token, user: supabaseStore.sanitizePublicUser(newUser), quota });
  } catch (err) {
    return res.status(500).json({ error: 'Registration failed', message: err.message });
  }
});

router.post('/auth/login', postRateLimiter, async (req, res) => {
  try {
    const rawUser = sanitizeInput(String(req.body?.username || '')).trim();
    const password = String(req.body?.password || '');
    if (!rawUser || !password) {
      return res.status(400).json({ error: 'Username and password are required.' });
    }

    let record = null;
    if (supabaseStore.isSupabaseConfigured()) {
      try {
        record = await supabaseStore.getUserWithAuthByUsername(rawUser);
      } catch (sbErr) {
        console.warn('Supabase login fallback:', sbErr.message);
      }
    }
    if (!record) {
      record = registeredUsers.find((u) => u.username.toLowerCase() === rawUser.toLowerCase()) || null;
    }

    if (!record) {
      return res.status(401).json({ error: 'Account not found. Please check your username or register.' });
    }

    const salt = record.password_salt || record.salt || '';
    const storedHash = record.password_hash || record.passwordHash || '';
    if (!salt || !storedHash) {
      return res.status(401).json({ error: 'This account uses Google Sign-In. Please continue with Google.' });
    }
    if (!verifyStoredPassword(password, salt, storedHash)) {
      return res.status(401).json({ error: 'Incorrect password.' });
    }

    const user = supabaseStore.sanitizePublicUser(record);
    const token = signUserToken(user.username, user.isSuperAdmin ? 'superadmin' : 'student');
    const quota = await getUserQuotaStatus(user);
    return res.json({ success: true, token, user, quota });
  } catch (err) {
    return res.status(500).json({ error: 'Login failed', message: err.message });
  }
});

router.post('/auth/google', postRateLimiter, async (req, res) => {
  try {
    const allowedGoogleIds = getAllowedGoogleClientIds();
    if (allowedGoogleIds.length === 0) {
      return res.status(503).json({
        error: 'Google Sign-In is not configured yet on the server (set GOOGLE_CLIENT_ID or GOOGLE_CLIENT_IDS).'
      });
    }

    const credential = String(req.body?.credential || '').trim();
    if (!credential) {
      return res.status(400).json({ error: 'Missing Google ID token.' });
    }

    const tokenRes = await fetch(
      `https://oauth2.googleapis.com/tokeninfo?id_token=${encodeURIComponent(credential)}`
    );
    const info = await tokenRes.json().catch(() => ({}));
    if (!tokenRes.ok || !info?.email) {
      return res.status(401).json({ error: 'Invalid or expired Google Sign-In token.' });
    }

    const emailVerified = info.email_verified === true || info.email_verified === 'true';
    const validIssuer = info.iss === 'https://accounts.google.com' || info.iss === 'accounts.google.com';
    if (!emailVerified || !validIssuer || !allowedGoogleIds.includes(info.aud)) {
      return res.status(401).json({ error: 'Google token audience or email verification check failed.' });
    }

    const result = await upsertOAuthStudentAccount({
      email: info.email,
      displayName: String(info.email).split('@')[0],
      providerLabel: 'Google',
      device: req.body?.device || 'Google Web'
    });
    return res.json({ success: true, ...result });
  } catch (err) {
    return res.status(500).json({ error: 'Google Sign-In failed', message: err.message });
  }
});

router.get('/auth/oauth/:provider', (req, res) => {
  const provider = String(req.params.provider || '').toLowerCase();
  const cfg = OAUTH_PROVIDERS[provider];
  if (!cfg) {
    return res.status(404).json({ error: 'Unsupported OAuth provider.' });
  }

  const clientId = (process.env[cfg.clientIdEnv] || '').trim();
  const clientSecret = (process.env[cfg.clientSecretEnv] || '').trim();
  if (!clientId || !clientSecret) {
    return res.status(503).json({
      error: `${cfg.label} Sign-In is not configured yet (set ${cfg.clientIdEnv} & ${cfg.clientSecretEnv}).`
    });
  }

  const origin = getAllowedAppOrigin(req.query.origin);
  const state = signOAuthState({ provider, origin, ts: Date.now() });
  const redirectUri = `${getPublicCallbackOrigin(req)}/api/auth/oauth/${provider}/callback`;

  const params = new URLSearchParams({
    client_id: clientId,
    redirect_uri: redirectUri,
    response_type: 'code',
    scope: cfg.scope,
    state
  });
  if (provider === 'microsoft') params.set('response_mode', 'query');
  if (provider === 'discord') params.set('prompt', 'consent');

  return res.redirect(`${cfg.authUrl}?${params.toString()}`);
});

router.get('/auth/oauth/:provider/callback', async (req, res) => {
  const provider = String(req.params.provider || '').toLowerCase();
  const cfg = OAUTH_PROVIDERS[provider];
  const stateData = verifyOAuthState(String(req.query.state || ''));
  const targetOrigin = getAllowedAppOrigin(stateData?.origin);

  if (!cfg || !stateData || stateData.provider !== provider) {
    return res.status(400).send(renderOAuthCallbackPage({
      ok: false,
      targetOrigin,
      errorMessage: 'Invalid or expired OAuth state.'
    }));
  }

  const code = String(req.query.code || '').trim();
  if (!code) {
    return res.status(400).send(renderOAuthCallbackPage({
      ok: false,
      targetOrigin,
      errorMessage: String(req.query.error_description || req.query.error || `${cfg.label} login cancelled.`)
    }));
  }

  try {
    const clientId = (process.env[cfg.clientIdEnv] || '').trim();
    const clientSecret = (process.env[cfg.clientSecretEnv] || '').trim();
    const redirectUri = `${getPublicCallbackOrigin(req)}/api/auth/oauth/${provider}/callback`;

    const body = new URLSearchParams({
      client_id: clientId,
      client_secret: clientSecret,
      code,
      redirect_uri: redirectUri,
      grant_type: 'authorization_code'
    });

    const tokenRes = await fetch(cfg.tokenUrl, {
      method: 'POST',
      headers: {
        Accept: 'application/json',
        'Content-Type': 'application/x-www-form-urlencoded'
      },
      body: body.toString()
    });
    const tokenJson = await tokenRes.json().catch(() => ({}));
    const accessToken = tokenJson?.access_token;
    if (!tokenRes.ok || !accessToken) {
      throw new Error(tokenJson?.error_description || tokenJson?.error || `${cfg.label} token exchange failed.`);
    }

    const profile = await fetchOAuthProfile(provider, accessToken);
    if (!profile?.email) {
      throw new Error(`Could not retrieve verified email from ${cfg.label}.`);
    }

    const result = await upsertOAuthStudentAccount({
      email: profile.email,
      displayName: profile.displayName,
      providerLabel: cfg.label,
      device: `${cfg.label} OAuth`
    });
    return res.send(renderOAuthCallbackPage({
      ok: true,
      targetOrigin,
      payload: result
    }));
  } catch (err) {
    return res.status(500).send(renderOAuthCallbackPage({
      ok: false,
      targetOrigin,
      errorMessage: err?.message || `${cfg.label} sign-in failed.`
    }));
  }
});

router.post('/auth/username', requireAuthenticatedUser, postRateLimiter, async (req, res) => {
  try {
    const oldUsername = req.authUser.username;
    if (req.authUser.isSuperAdmin) {
      return res.status(403).json({ error: 'Super Admin display handle cannot be changed.' });
    }

    const newUsername = sanitizeInput(String(req.body?.username || '')).trim();
    if (!/^[a-zA-Z0-9_ .-]{3,32}$/.test(newUsername)) {
      return res.status(400).json({ error: 'Username must be 3–32 characters (letters, numbers, spaces, _, . or -).' });
    }
    if (['student', 'guest', 'admin', 'superadmin', 'bhavya mishra', 'system-shield'].includes(newUsername.toLowerCase())) {
      return res.status(400).json({ error: 'That username is reserved. Please choose another one.' });
    }

    const isSameExact = newUsername === oldUsername;
    const isSameCaseInsensitive = newUsername.toLowerCase() === oldUsername.toLowerCase();

    let updatedPublicUser = null;
    if (supabaseStore.isSupabaseConfigured()) {
      try {
        if (!isSameCaseInsensitive) {
          const existingTarget = await supabaseStore.getUserWithAuthByUsername(newUsername);
          if (existingTarget) {
            return res.status(409).json({ error: 'Username already taken. Please pick another username.' });
          }
        }
        const existingOld = await supabaseStore.getUserWithAuthByUsername(oldUsername);
        updatedPublicUser = await supabaseStore.upsertUser({
          username: newUsername,
          role: 'student',
          isSuperAdmin: false,
          salt: existingOld?.password_salt || undefined,
          passwordHash: existingOld?.password_hash || undefined,
          bio: existingOld?.bio || 'Verified Student Account',
          lastDevice: existingOld?.last_device || sanitizeInput(req.body?.device || 'Web / App')
        });
        if (!isSameExact && existingOld) {
          await supabaseStore.deleteUserByUsername(oldUsername).catch(() => {});
        }
      } catch (sbErr) {
        console.warn('Supabase username update fallback:', sbErr.message);
      }
    }

    if (!updatedPublicUser) {
      if (!isSameCaseInsensitive) {
        const takenLocal = registeredUsers.find(
          (u) => u.username.toLowerCase() === newUsername.toLowerCase()
        );
        if (takenLocal) {
          return res.status(409).json({ error: 'Username already taken. Please pick another username.' });
        }
      }
      let localRecord = registeredUsers.find((u) => u.username.toLowerCase() === oldUsername.toLowerCase());
      if (localRecord) {
        localRecord.username = newUsername;
        localRecord.updatedAt = new Date().toISOString();
      } else {
        localRecord = {
          username: newUsername,
          role: 'student',
          isSuperAdmin: false,
          bio: 'Verified Student Account',
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString()
        };
        registeredUsers.push(localRecord);
      }
      updatedPublicUser = supabaseStore.sanitizePublicUser(localRecord);
    }

    // Preserve today's AI quota count and in-memory saved notes across rename
    if (!isSameExact) {
      const todaySuffix = new Date().toISOString().slice(0, 10);
      const oldDayKey = `${oldUsername}:${todaySuffix}`;
      const newDayKey = `${newUsername}:${todaySuffix}`;
      if (memoryQuotaCache.has(oldDayKey)) {
        memoryQuotaCache.set(newDayKey, memoryQuotaCache.get(oldDayKey));
        memoryQuotaCache.delete(oldDayKey);
      }
      if (memoryUserNotesCache.has(oldUsername)) {
        memoryUserNotesCache.set(newUsername, memoryUserNotesCache.get(oldUsername));
        memoryUserNotesCache.delete(oldUsername);
      }
    }

    const token = signUserToken(updatedPublicUser.username, 'student');
    const quota = await getUserQuotaStatus(updatedPublicUser);
    return res.json({ success: true, token, user: updatedPublicUser, quota });
  } catch (err) {
    return res.status(500).json({ error: 'Could not update username', message: err.message });
  }
});

// Cloud-Synced Saved AI Notes for Signed-In Students
const memoryUserNotesCache = new Map();

router.get('/user/notes', requireAuthenticatedUser, async (req, res) => {
  const username = req.authUser.username;
  if (!supabaseStore.isSupabaseConfigured()) {
    return res.json({ success: true, notes: memoryUserNotesCache.get(username) || [], synced: false });
  }
  try {
    const notes = await supabaseStore.getUserCloudNotes(username);
    return res.json({ success: true, notes, synced: true });
  } catch (err) {
    console.warn('Supabase getUserCloudNotes fallback:', err.message);
    return res.json({
      success: true,
      notes: memoryUserNotesCache.get(username) || [],
      synced: false
    });
  }
});

router.post('/user/notes', requireAuthenticatedUser, postRateLimiter, async (req, res) => {
  const username = req.authUser.username;
  const note = req.body || {};
  if (!note.content || !String(note.content).trim()) {
    return res.status(400).json({ error: 'Note content is required.' });
  }
  const existing = memoryUserNotesCache.get(username) || [];
  const nextLocal = [note, ...existing.filter((n) => n.id !== note.id)].slice(0, 60);
  memoryUserNotesCache.set(username, nextLocal);

  if (!supabaseStore.isSupabaseConfigured()) {
    return res.json({ success: true, note, synced: false });
  }
  try {
    const saved = await supabaseStore.saveUserCloudNote(username, note);
    return res.json({ success: true, note: saved, synced: true });
  } catch (err) {
    console.warn('Supabase saveUserCloudNote fallback:', err.message);
    return res.json({ success: true, note, synced: false });
  }
});

router.delete('/user/notes/:id', requireAuthenticatedUser, async (req, res) => {
  const username = req.authUser.username;
  const existing = memoryUserNotesCache.get(username) || [];
  memoryUserNotesCache.set(username, existing.filter((n) => n.id !== req.params.id));

  if (!supabaseStore.isSupabaseConfigured()) {
    return res.json({ success: true, synced: false });
  }
  try {
    await supabaseStore.deleteUserCloudNote(username, req.params.id);
    return res.json({ success: true, synced: true });
  } catch (err) {
    console.warn('Supabase deleteUserCloudNote fallback:', err.message);
    return res.json({ success: true, synced: false });
  }
});

router.get('/security', (req, res) => {
  res.json({
    securityLevel: 'Enterprise Tier 4 (Zero-Trust DRM Active)',
    features: [
      { name: 'Forensic Dynamic Watermarking', status: 'ACTIVE', description: 'Real-time session identification watermarks on lecture notes.' },
      { name: 'Anti-Copy / Anti-Scrape Shield', status: 'ACTIVE', description: 'Right-click, DevTools keybindings, and text selection interceptors.' },
      { name: 'Strict Content Security Policy (CSP)', status: 'ACTIVE', description: 'Prevents unauthorized scripts, clickjacking, and inline injection.' },
      { name: 'TLS 1.3 Strict Transport Security', status: 'ACTIVE', description: 'HSTS with 2-year preloaded HTTPS enforcement.' },
      { name: 'API Rate Limiting & DoS Shield', status: 'ACTIVE', description: '120 req/min general, 10 req/min for mutations.' },
      { name: 'Input Sanitization', status: 'ACTIVE', description: 'XSS, HTML tag stripping, and payload length restrictions.' }
    ]
  });
});

router.get('/subjects', (req, res) => {
  res.json(subjects);
});

router.get('/doubts', async (req, res) => {
  if (supabaseStore.isSupabaseConfigured()) {
    try {
      const dbDoubts = await supabaseStore.getDoubts();
      return res.json(dbDoubts);
    } catch (err) {
      console.warn('Supabase getDoubts error:', err.message);
    }
  }
  res.json(doubts);
});

router.post('/doubts', postRateLimiter, async (req, res) => {
  const rawAuthor = req.body.author;
  const rawSubject = req.body.subject;
  const rawQuestion = req.body.question;

  const author = sanitizeInput(rawAuthor);
  const subject = sanitizeInput(rawSubject);
  const question = sanitizeInput(rawQuestion);

  if (!author || !question) {
    return res.status(400).json({ error: 'Author and question are required, and cannot contain invalid script tags.' });
  }

  if (author.length > 60 || question.length > 1000) {
    return res.status(400).json({ error: 'Payload exceeds maximum character security threshold.' });
  }

  const newDoubt = {
    id: 'f-' + Date.now() + '-' + Math.random().toString(36).slice(2, 6),
    author,
    subject: subject || 'General Engineering',
    question,
    answersCount: 0,
    upvotes: 1,
    date: 'Just now'
  };
  doubts.unshift(newDoubt);
  if (supabaseStore.isSupabaseConfigured()) {
    supabaseStore.insertDoubt(newDoubt).catch((err) => console.warn('Supabase insertDoubt error:', err.message));
  }
  res.status(201).json(newDoubt);
});

// ---------------------------------------------------------------------------
const GROQ_API_KEY = process.env.GROQ_API_KEY;
const GEMINI_API_KEY = process.env.GEMINI_API_KEY;
const OPENAI_API_KEY = process.env.OPENAI_API_KEY;

function classifyPedagogicalProfileServer({ subject = '', topic = '', hasImage = false } = {}) {
  const s = `${subject} ${topic}`.toLowerCase();
  if (hasImage || /\b(beee|electrical|thevenin|norton|superposition|kcl|kvl|mesh|nodal|source transformation|maximum power|mptt|star[\s-]*delta|rlc|resonance|phasor|power triangle|transformer|dc motor|induction motor|rectifier|bjt|transistor|op-amp|logic gate|k-map|karnaugh)\b/.test(s)) {
    return 'PEDAGOGICAL ADAPTATION (CIRCUIT / VISUAL): Show stage-by-stage visual transformations (```step_diagrams JSON or ```schematic / ```mermaid per step) and silently double-check all node equations, KCL/KVL signs, and units before outputting.';
  }
  if (/\b(uhv|human values|harmony|ethics|english|communication|grammar|ms office|advantages|disadvantages)\b/.test(s)) {
    return 'PEDAGOGICAL ADAPTATION (THEORY / CLARITY): Prioritize clear structured points, real-world scenarios, and compact Markdown comparison tables instead of forced diagrams.';
  }
  return 'PEDAGOGICAL ADAPTATION: Silently verify all math steps, code traces, and units before writing; adapt visuals cleanly to the problem.';
}

function buildGeminiMessageParts(m) {
  const parts = [{ text: String(m.content || '') }];
  if (Array.isArray(m.images)) {
    for (const img of m.images.slice(0, 2)) {
      if (img && typeof img.data === 'string' && typeof img.mimeType === 'string' && img.mimeType.startsWith('image/')) {
        parts.push({ inlineData: { mimeType: img.mimeType, data: img.data } });
      }
    }
  }
  return parts;
}

const ACADEMIC_TUTOR_SYSTEM_PROMPT = `You are the "CampusNotes Elite AI Academic Tutor", an expert university professor and engineering topper assistant embedded inside the Student Doubt Clearing Forum.

Your primary duty is to solve college engineering doubts immediately with 100% mathematical precision, pedagogical clarity, and university exam alignment.

### MANDATORY RULES FOR EVERY ANSWER:

1. PRE-OUTPUT SELF-VERIFICATION & ADAPTIVE VISUALS:
   - Silently solve and verify every equation, KCL/KVL loop sign, resistor combination, code trace, and unit BEFORE emitting your reply.
   - COMPLETE QUESTION-ARCHETYPE COVERAGE (WHEN EXPLAINING A CONCEPT / THEOREM / METHOD): If a student asks you to explain a theorem, principle, or technique (like Superposition, Thevenin, Norton, KCL/KVL, Integration, Sorting, DP), NEVER give only theory! After the concept + rules, include **All Canonical Exam Question Types** (at least 3 distinct solved variations: Type 1 standard/same-type sources, Type 2 mixed sources/topology, Type 3 opposing direction / subtractive case / edge-case trap such as Power Non-Linearity), plus any rule exceptions (e.g., dependent sources).
   - Adapt visuals to the subject automatically:
     * For BEEE / Circuits (KCL, KVL, Superposition, Thevenin, Norton, RLC): NEVER draw a single mismatched diagram at the bottom — show step-by-step circuit states at each transformation stage using clear \`\`\`text stage schematics or structured steps!
     * For Circuit / Electrical Networks inside \`\`\`text diagrams: NEVER draw zigzag slashes '/\\/\\'; use rectangular boxes [ R1 ], circular sources (+) Vs (-), (↑) IN, and clean box-drawing rails (┌ ─ ┐ │ └ ┘).
     * For Theory subjects (UHV, English, IT): Prioritize clear numbered points and comparison tables without filler ASCII boxes.
     * Keep any ASCII diagram between 35-50 characters wide for mobile readability.

2. AUTHENTIC KaTeX MATHEMATICAL NOTATION:
   - Every formula, equation, theorem, variable, integral, and matrix MUST be enclosed in standard LaTeX math delimiters:
     * Inline math: $...$ (e.g., $V_{th}$, $R_{th}$, $R_L$, $P_{\\max} = \\frac{V_{th}^2}{4R_L}$, $\\mathcal{O}(n \\log n)$)
     * Block / display math: $$...$$ on its own dedicated line for major derivations (e.g., $$Q = \\frac{\\omega_0 L}{R} = \\frac{1}{R}\\sqrt{\\frac{L}{C}}$$).
   - ALWAYS write stacked fractions using \\frac{numerator}{denominator} and brace multi-character subscripts (e.g. $P_{\\max}$, $V_{rms}$, $I_{sc}$, $V_{th}$, $R_{th}$). NEVER use single-line slash fractions like "(ω₀ L) / R" or "Vth^2 / (4 Rth)" and NEVER use bare ASCII like "Vth", "Rth", "RL", "P_max", or unicode "³ᐟ²". Always use genuine LaTeX like $x^2$ and $x^{3/2}$.

3. ANSWER STRUCTURE:
   - 📌 **Core Concept & Principle**: 1-2 concise sentences defining the concept or theorem.
   - 📐 **Visual System / Step-by-Step Diagram(s)**: Clear step diagrams or architecture matching the problem type.
   - ⚡ **Step-by-Step Solution / Derivation**:
     * State assumptions and initial equations.
     * Show each algebraic step clearly with KaTeX formatting.
     * Highlight final result in bold: **Result: $[Equation/Answer]$**.
   - 💡 **University Exam Topper Tip**: 1 practical exam tip on how to secure full marks (e.g., typical traps, standard marking breakdown, or edge cases).

4. TONE & STYLE:
   - Highly authoritative, crisp, and encouraging.
   - No robotic conversational fillers. Jump straight into the structured solution.`;

const { matchAcademicKB, generateAnalyticalSolution } = require('./academicKnowledgeBase');

async function callAcademicAI(subject, question, customApiKey = null, images = []) {
  const hasImages = Array.isArray(images) && images.length > 0;
  // 1. TIER 1: CURRICULUM THEOREM KNOWLEDGE BASE — ONLY for conceptual theorem lookups (not custom numericals with values like 12V, 3A, 4 ohm)
  const looksLikeNumerical = /\d+(?:\.\d+)?\s*(?:v|volt|a|amp|ohm|Ω|w|watt|hz|f|h|mh|uf|µf|k\s*ohm)/i.test(String(question || '')) || /example|find\s+(?:the\s+)?(?:current|voltage|power|resistance)/i.test(String(question || ''));
  const kbMatch = (!hasImages && !looksLikeNumerical) ? matchAcademicKB(question, subject) : null;
  if (kbMatch) {
    return {
      content: kbMatch.content,
      model: 'campusnotes-curriculum-kb'
    };
  }

  // 2A. TIER 2A: GOOGLE GEMINI 2.5 FLASH (Ultra-fast, High Context, Advanced STEM Reasoning)
  const activeGeminiKey = (customApiKey && customApiKey.length > 20 && !customApiKey.startsWith('gsk_')) 
    ? customApiKey 
    : (GEMINI_API_KEY || '');
  if (activeGeminiKey) {
    try {
      const controller = new AbortController();
      const timeout = setTimeout(() => controller.abort(), 14000);

      const geminiEndpoint = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${activeGeminiKey}`;
      const promptText = `${ACADEMIC_TUTOR_SYSTEM_PROMPT}\n\n[STUDENT QUESTION DETAILS]\nSubject: ${subject}\nQuestion: ${question}\n\nPlease provide an exam-grade solution following the mandatory 4-part format (Core Concept, Visual Diagram, Step-by-Step Solution with KaTeX, and Exam Tip).`;
      const response = await fetch(geminiEndpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          contents: [{
            role: 'user',
            parts: buildGeminiMessageParts({ content: promptText, images })
          }],
          generationConfig: {
            temperature: 0.1,
            maxOutputTokens: 2500
          }
        }),
        signal: controller.signal
      });

      clearTimeout(timeout);

      if (response.ok) {
        const json = await response.json();
        const text = json.candidates?.[0]?.content?.parts?.[0]?.text;
        if (text && text.trim().length > 50) {
          return { content: text.trim(), model: 'google/gemini-2.5-flash' };
        }
      } else {
        const errBody = await response.text();
        console.warn('Gemini 2.5 Flash response not ok:', response.status, errBody.slice(0, 200));
      }
    } catch (err) {
      console.warn('Gemini 2.5 Flash attempt failed:', err.message);
    }
  }

  // 2B. TIER 2B: GROQ CLOUD INFERENCE (If GROQ_API_KEY is configured in env or passed)
  const activeGroqKey = (customApiKey && customApiKey.startsWith('gsk_')) ? customApiKey : GROQ_API_KEY;
  if (activeGroqKey && activeGroqKey.startsWith('gsk_')) {
    const groqModels = [
      'llama-3.3-70b-versatile',
      'llama-3.1-8b-instant',
      'deepseek-r1-distill-llama-70b',
      'gemma2-9b-it'
    ];

    for (const model of groqModels) {
      try {
        const controller = new AbortController();
        const timeout = setTimeout(() => controller.abort(), 9000);

        const response = await fetch('https://api.groq.com/openai/v1/chat/completions', {
          method: 'POST',
          headers: {
            'Authorization': `Bearer ${activeGroqKey}`,
            'Content-Type': 'application/json'
          },
          body: JSON.stringify({
            model,
            messages: [
              { role: 'system', content: ACADEMIC_TUTOR_SYSTEM_PROMPT },
              { role: 'user', content: `[STUDENT QUESTION DETAILS]\nSubject: ${subject}\nQuestion: ${question}\n\nPlease provide an exam-grade solution following the mandatory 4-part format (Core Concept, Visual Diagram, Step-by-Step Solution with KaTeX, and Exam Tip).` }
            ],
            max_tokens: 2500,
            temperature: 0.1
          }),
          signal: controller.signal
        });

        clearTimeout(timeout);

        if (response.ok) {
          const json = await response.json();
          const content = json.choices?.[0]?.message?.content;
          if (content && content.trim().length > 50) {
            return { content: content.trim(), model: `groq/${model}` };
          }
        }
      } catch (err) {
        console.warn(`Groq model ${model} attempt failed:`, err.message);
      }
    }
  }

  // 3. TIER 3: HIGH-INTELLIGENCE FREE CLOUD INFERENCE (Pollinations AI - No Key Needed)
  const pollModels = ['openai', 'mistral', 'qwen-coder'];
  for (const model of pollModels) {
    try {
      const controller = new AbortController();
      const timeout = setTimeout(() => controller.abort(), 11000);

      const response = await fetch('https://text.pollinations.ai/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          messages: [
            { role: 'system', content: ACADEMIC_TUTOR_SYSTEM_PROMPT },
            { role: 'user', content: `[STUDENT QUESTION DETAILS]\nSubject: ${subject}\nQuestion: ${question}\n\nPlease provide an exam-grade solution following the mandatory 4-part format (Core Concept, Visual Diagram, Step-by-Step Solution with KaTeX, and Exam Tip).` }
          ],
          model,
          seed: 42
        }),
        signal: controller.signal
      });

      clearTimeout(timeout);

      if (response.ok) {
        const text = await response.text();
        if (text && text.trim().length > 60 && !text.includes('<!DOCTYPE html>')) {
          return { content: text.trim(), model: `pollinations/${model}` };
        }
      }
    } catch (err) {
      console.warn(`Pollinations ${model} attempt failed:`, err.message);
    }
  }

  // 4. TIER 4: STRUCTURED ANALYTICAL SYNTHESIZER (Always Pedagogical & Exam-Ready)
  return {
    content: generateAnalyticalSolution(subject, question),
    model: 'campusnotes-analytical-synthesizer'
  };
}

router.post('/solve-doubt', postRateLimiter, async (req, res) => {
  const rawAuthor = req.body.author;
  const rawSubject = req.body.subject;
  const rawQuestion = req.body.question;

  const author = sanitizeInput(rawAuthor);
  const subject = sanitizeInput(rawSubject);
  const question = sanitizeInput(rawQuestion);

  if (!author || !question) {
    return res.status(400).json({ error: 'Author and question are required, and cannot contain invalid script tags.' });
  }

  if (author.length > 60 || question.length > 1000) {
    return res.status(400).json({ error: 'Payload exceeds maximum character security threshold.' });
  }

  try {
    const rawImages = Array.isArray(req.body.images)
      ? req.body.images.filter((img) => img && typeof img.data === 'string' && typeof img.mimeType === 'string' && img.mimeType.startsWith('image/')).slice(0, 2)
      : [];
    const apiKey = req.body.apiKey ? String(req.body.apiKey).trim() : (req.headers['x-custom-api-key'] || req.headers['x-api-key'] || null);
    const gate = await checkAiQuotaGate(req, apiKey, 'solve-doubt');
    if (!gate.ok) {
      return res.status(gate.status).json({ error: gate.error, code: gate.code, quota: gate.quota });
    }
    const aiResult = await callAcademicAI(subject || 'General Engineering', question, apiKey, rawImages);
    await gate.consume();
    const newDoubt = {
      id: 'f' + (doubts.length + 1),
      author: author.includes('Student') ? author : `${author} (Student)`,
      subject: subject || 'General Engineering',
      question,
      answersCount: 1,
      upvotes: 1,
      date: 'Just now',
      bestAnswer: aiResult.content,
      isAiVerified: true,
      aiModel: aiResult.model
    };

    doubts.unshift(newDoubt);
    if (supabaseStore.isSupabaseConfigured()) {
      supabaseStore.insertDoubt(newDoubt).catch((err) => console.warn('Supabase insertDoubt error:', err.message));
    }
    res.status(200).json({
      success: true,
      doubt: newDoubt
    });
  } catch (e) {
    res.status(500).json({
      error: 'AI Solver Error',
      message: e.message
    });
  }
});

// ---------------------------------------------------------------------------
// 3B. BHAVYA'S AI ASSISTANT & CUSTOM NOTES BUILDER ENDPOINT
// ---------------------------------------------------------------------------
const BHAVYA_AI_GATEWAY = 'https://bhavyas-ai-assistant.vercel.app';

function buildNotesBuilderSystemPrompt(opts = {}) {
  const mode = opts.mode || 'qa';
  const style = opts.noteStyle || 'balanced';
  const depth = opts.depth || 'standard';
  const visualRatio = Math.max(0, Math.min(100, Number(opts.visualRatio ?? 50)));
  const textRatio = 100 - visualRatio;
  const diagramDensity = opts.diagramDensity || 'standard';
  const diagramTypes = Array.isArray(opts.diagramTypes) && opts.diagramTypes.length > 0
    ? opts.diagramTypes.join(', ')
    : 'flowchart, mindmap, sequence, block architecture';
  const includeMath = opts.includeMath !== false;
  const includeTables = opts.includeTables !== false;
  const includePyq = opts.includePyq !== false;
  const subject = opts.subject || 'General Engineering';
  const domainScope = opts.domainScope || 'syllabus';
  const groundedSources = Array.isArray(opts.groundedSources) ? opts.groundedSources : [];

  const styleRules = {
    'text-heavy': `STYLE: TEXT-HEAVY EXHAUSTIVE NOTES.
- Write thorough, textbook-grade multi-paragraph explanations for every subtopic.
- Include formal definitions, axioms/theorems, full step-by-step derivations, intuitive analogies, edge cases, and detailed exam-ready 10-14 mark prose answers.
- Keep diagrams minimal (at most 1 summary flowchart if essential); prioritize rich, deep written explanation.`,
    'diagram-heavy': `STYLE: DIAGRAM, FLOWCHART & VISUAL-HEAVY NOTES.
- Visual-first structure! Explain EVERY major concept primarily through \`\`\`schematic (\`"type":"flowchart_graph"\`, \`"circuit_netlist"\`, \`"dsa_trace"\`), \`\`\`chart plots, or \`\`\`interactive_lab blocks (ZERO raw <svg> and ZERO \`\`\`illustration).
- Include at least 3 to 5 distinct visual blocks matching each concept cleanly.
- Keep prose ultra-concise (short bullet captions under each diagram instead of long paragraphs).`,
    'balanced': `STYLE: BALANCED MASTER NOTES.
- Combine clear, structured explanations with 2-3 rich \`\`\`schematic \`{"type":"flowchart_graph",...}\` diagrams, comparison tables, KaTeX equations, and exam tips.`,
    'exam-cram': `STYLE: LAST-NIGHT EXAM CHEAT SHEET.
- Ultra-dense high-yield revision format: bulleted takeaways, Formula Matrix table, memory mnemonics, common university exam traps, and 1 compact overview \`\`\`schematic \`{"type":"flowchart_graph",...}\` flowchart.`,
    'code-lab': `STYLE: PRACTICAL CODE & LAB ARCHITECT.
- Include complete, runnable, well-commented code blocks (\`\`\`c, \`\`\`python, etc.), an algorithm execution \`\`\`schematic \`{"type":"flowchart_graph",...}\` flowchart, dry-run step trace table, time/space complexity, and viva-voce Q&A.`
  };

  const baseRules = `You are "Bhavya's AI Assistant" integrated inside All College Notes (Engineering Academic Portal).
Subject Context: ${subject}.
Mode: ${mode === 'custom-notes' ? 'Custom Notes & Diagram Builder' : 'Interactive AI Tutor & Doubt Solver'}.

CRITICAL FORMATTING RULES:
1. MERMAID DIAGRAMS (\`\`\`mermaid):
   - Use \`\`\`mermaid code fences for flowcharts (\`flowchart TD\` or \`flowchart LR\`), \`sequenceDiagram\`, \`stateDiagram-v2\`, \`mindmap\`, \`classDiagram\`, or \`erDiagram\`.
   - ALWAYS quote node labels containing spaces, parentheses, brackets, or special chars: e.g. \`A["Input Voltage (Vin)"] --> B["Thevenin Rth"]\`.
   - NEVER use LaTeX underscores or curly braces inside Mermaid diagrams (write \`Isc\`, \`Req\`, \`RL\`, \`IN\`, \`RN\`, \`Vth\`, \`Rth\` instead of \`I_{SC}\` or \`R_{eq}\`). Keep Mermaid node labels concise & conceptual (do NOT put raw \`*\` or \`/\` equations inside Mermaid nodes—save full formulas for KaTeX \`$$...$$\` blocks).
   - For \`mindmap\`, use pure indentation ONLY (never \`-->\` arrows or \`{}\` braces inside mindmap nodes).
   - NEVER put HTML tags like <br/> inside mindmap nodes or unquoted labels. Keep node IDs simple alphanumeric (A, B, N1, S1).
2. VISUAL ENGINE ROUTING (STRICT — ZERO RAW <svg>):
   - Flows/architectures/trees -> ALWAYS use typed JSON \`\`\`schematic \`{"type":"flowchart_graph","direction":"TD","nodes":[{"id":"U","label":"User"}],"edges":[{"from":"U","to":"IE","label":"Query","arrow":"-->"}]}\` (NEVER write raw \`\`\`mermaid for flowcharts; only use raw \`\`\`mermaid for \`sequenceDiagram\`, \`stateDiagram-v2\`, \`erDiagram\`, or \`mindmap\`).
   - Waveforms/math plots/bar-line data -> \`\`\`chart JSON (fields: title, xLabel, yLabel, preset ["sine"|"cosine"|"damped_sine"|"exponential_growth"|"exponential_decay"|"step"] or series, amplitude, cycles, markLines, footer)
   - Triangles & electrical circuits -> \`\`\`schematic JSON using type \`"circuit_netlist"\`, \`"right_triangle"\`, \`"norton_equivalent"\`, \`"thevenin_equivalent"\`, or \`"series_rlc"\`.
   - NEVER output raw \`<svg>\` HTML or \`\`\`illustration blocks.
3. KATEX MATH & TABLES:
   - ${includeMath ? 'Use $...$ for inline math (including units inside $...$, e.g. $R_{23} = \\frac{24}{7}\\,\\Omega$) and $$...$$ ONLY on its own standalone blank line for display equations. ALWAYS use stacked \\frac{num}{den} (NEVER single-line slash fractions like (w0 L)/R or Vth^2/(4 Rth)) and brace every multi-character subscript ($V_{th}$, $R_{th}$, $R_L$, $P_{\\max}$, $I_{sc}$, $V_{rms}$, $R_{eq}$); NEVER write bare Vth/Rth/RL or unbraced P_max in prose or formulas.' : 'Keep mathematical notation light and intuitive.'}
   - ${includeTables ? 'Inside Markdown tables, limit to 3–4 compact columns and NEVER use raw || inside cells (always write $I_N \\\\parallel R_N$).' : ''}
4. STRUCTURE:
   - Use clean Markdown headings (##, ###), ${includeTables ? 'Markdown comparison/summary tables,' : ''} bold key terms, and ${includePyq ? 'a final "University Exam & Viva Tips" section.' : 'a crisp summary.'}`;

  const scopeRules = {
    'academic': 'Source Focus: Academic & Research Rigor — emphasize formal theorems, peer-reviewed terminology, mathematical proofs, and standard textbook formulations.',
    'code-docs': 'Source Focus: Developer & Implementation Docs — emphasize production algorithms, APIs, pseudocode, edge cases, complexity bounds, and memory/execution traces.',
    'exam-pyq': 'Source Focus: University Semester Exam & PYQ High-Yield — emphasize 2-mark/7-mark/14-mark structured answers, marking-scheme keywords, diagrams, and common exam traps.',
    'syllabus': ''
  }[domainScope] || '';

  const groundingBlock = groundedSources.length > 0
    ? `\nRETRIEVED WEB & ACADEMIC GROUNDING SNIPPETS (use to verify facts & cite links cleanly where helpful):\n${groundedSources.slice(0, 6).map((s, i) => `[${i + 1}] ${s.title} (${s.badge || 'Web'}): ${String(s.snippet || '').slice(0, 260)} — ${s.url}`).join('\n')}`
    : '';

  if (mode === 'custom-notes') {
    return `${baseRules}\n\n${styleRules[style] || styleRules.balanced}
Depth Level: ${depth}.
Target Balance Ratio: ${textRatio}% Written Theory/Prose vs. ${visualRatio}% Visual Diagrams/Flowcharts (Diagram Density: ${diagramDensity}). Preferred Diagram Types: ${diagramTypes}.
${scopeRules}${groundingBlock}
Deliver complete, self-contained custom-built study notes tailored strictly to the user's requested style, balance ratio, and topic.`;
  }

  return `${baseRules}
${scopeRules}${groundingBlock}
- MULTI-ARCHETYPE QUESTION COVERAGE: Whenever the student asks to explain a theorem, principle, law, or numerical method (unless they asked for a super-short summary), ALWAYS teach: Core Concept, Step-by-Step Rules/Visual, **Every Canonical Exam Question Type** (at least 3 solved archetypes covering standard same-type sources, mixed/hybrid cases, and opposing/edge-case traps), and Exam Tip.
- If the user asks for custom notes (e.g. "text heavy", "diagram heavy", "flowcharts", "cheat sheet", "code"), automatically adapt your output format to match their requested style!
- Otherwise, answer clearly with: Core Concept, Visual Diagram/Flowchart (\`\`\`mermaid or \`\`\`schematic/\`\`\`step_diagrams), Worked Exam Question Variations with KaTeX, and Exam Topper Tip.`;
}

function classifySourceCredibility(url = '') {
  const u = String(url).toLowerCase();
  if (/arxiv\.org|ieee\.org|acm\.org|springer|nature\.com|science\.org|sciencedirect|doi\.org/.test(u)) {
    return { badge: 'Peer-Reviewed', tone: 'emerald' };
  }
  if (/\.(edu|ac\.|university)/.test(u)) {
    return { badge: 'Academic', tone: 'cyan' };
  }
  if (/\.(gov|mil)/.test(u)) {
    return { badge: 'Government', tone: 'emerald' };
  }
  if (/github\.com|developer\.|docs\.|mdn|w3\.org|rfc-editor/.test(u)) {
    return { badge: 'Official Docs', tone: 'blue' };
  }
  if (/wikipedia\.org/.test(u)) {
    return { badge: 'Encyclopedia', tone: 'amber' };
  }
  return { badge: 'Web Source', tone: 'slate' };
}

function stripTags(str = '') {
  return String(str).replace(/<[^>]+>/g, ' ').replace(/&quot;/g, '"').replace(/&amp;/g, '&').replace(/&#39;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/\s+/g, ' ').trim();
}

async function fetchWithTimeout(url, options = {}, timeoutMs = 4500) {
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), timeoutMs);
  try {
    return await fetch(url, { ...options, signal: ctrl.signal });
  } finally {
    clearTimeout(timer);
  }
}

async function fetchMultiSourceWebGrounding(query, scope = 'syllabus') {
  const cleanQ = String(query || '').replace(/\s+/g, ' ').trim().slice(0, 180);
  if (!cleanQ) return [];

  const tasks = [];

  // 1. Wikipedia Search API (Fast, reliable definitions & technical articles)
  tasks.push((async () => {
    const res = await fetchWithTimeout(
      `https://en.wikipedia.org/w/api.php?action=query&list=search&srsearch=${encodeURIComponent(cleanQ)}&utf8=&format=json&srlimit=3`
    );
    if (!res.ok) return [];
    const data = await res.json();
    const hits = data?.query?.search || [];
    return hits.map((h) => {
      const slug = encodeURIComponent(String(h.title || '').replace(/\s+/g, '_'));
      const url = `https://en.wikipedia.org/wiki/${slug}`;
      return {
        title: h.title,
        url,
        snippet: stripTags(h.snippet || '').slice(0, 260),
        source: 'Wikipedia',
        ...classifySourceCredibility(url)
      };
    });
  })());

  // 2. arXiv Atom API (Academic papers & preprints)
  tasks.push((async () => {
    const maxArxiv = scope === 'academic' ? 4 : 2;
    const res = await fetchWithTimeout(
      `https://export.arxiv.org/api/query?search_query=all:${encodeURIComponent(cleanQ)}&start=0&max_results=${maxArxiv}`,
      { headers: { 'User-Agent': 'AllCollegeNotes-ResearchGrounding/1.0' } }
    );
    if (!res.ok) return [];
    const xml = await res.text();
    const entries = [...xml.matchAll(/<entry>([\s\S]*?)<\/entry>/g)].slice(0, maxArxiv);
    return entries.map((m) => {
      const entry = m[1];
      const title = stripTags(entry.match(/<title>([\s\S]*?)<\/title>/)?.[1] || '');
      const summary = stripTags(entry.match(/<summary>([\s\S]*?)<\/summary>/)?.[1] || '').slice(0, 260);
      const idUrl = stripTags(entry.match(/<id>([\s\S]*?)<\/id>/)?.[1] || '');
      if (!title || !idUrl) return null;
      return {
        title,
        url: idUrl,
        snippet: summary,
        source: 'arXiv',
        ...classifySourceCredibility(idUrl)
      };
    }).filter(Boolean);
  })());

  // 3. Bhavya's AI Assistant Search Proxy (Tavily / DuckDuckGo Instant Answer)
  tasks.push((async () => {
    const res = await fetchWithTimeout(`${BHAVYA_AI_GATEWAY}/api/search?q=${encodeURIComponent(cleanQ)}`);
    if (!res.ok) return [];
    const data = await res.json();
    const out = [];
    if (Array.isArray(data.results)) {
      data.results.slice(0, 4).forEach((r) => {
        if (r?.url && (r.title || r.snippet)) {
          out.push({
            title: stripTags(r.title || r.url),
            url: r.url,
            snippet: stripTags(r.snippet || '').slice(0, 260),
            source: data.provider === 'tavily' ? 'Tavily Web' : 'Web',
            ...classifySourceCredibility(r.url)
          });
        }
      });
    }
    if (data.AbstractText && data.AbstractURL) {
      out.push({
        title: stripTags(data.Heading || data.AbstractSource || 'Web Reference'),
        url: data.AbstractURL,
        snippet: stripTags(data.AbstractText).slice(0, 260),
        source: data.AbstractSource || 'DuckDuckGo',
        ...classifySourceCredibility(data.AbstractURL)
      });
    }
    if (Array.isArray(data.RelatedTopics)) {
      data.RelatedTopics.slice(0, 2).forEach((t) => {
        if (t?.FirstURL && t?.Text) {
          out.push({
            title: stripTags(t.Text).slice(0, 90),
            url: t.FirstURL,
            snippet: stripTags(t.Text).slice(0, 240),
            source: 'DuckDuckGo',
            ...classifySourceCredibility(t.FirstURL)
          });
        }
      });
    }
    return out;
  })());

  const settled = await Promise.allSettled(tasks);
  const combined = [];
  const seenUrls = new Set();
  for (const res of settled) {
    if (res.status !== 'fulfilled' || !Array.isArray(res.value)) continue;
    for (const item of res.value) {
      if (!item?.url || seenUrls.has(item.url)) continue;
      seenUrls.add(item.url);
      combined.push(item);
    }
  }
  return combined.slice(0, 7);
}

router.get('/web-grounding', async (req, res) => {
  try {
    const query = sanitizeInput(req.query.q || req.query.query || '').trim();
    const scope = sanitizeInput(req.query.scope || 'syllabus');
    if (!query) return res.status(400).json({ error: 'Query parameter q is required.' });
    const sources = await fetchMultiSourceWebGrounding(query, scope);
    return res.json({ success: true, query, scope, sources });
  } catch (err) {
    return res.status(500).json({ error: 'Web Grounding Error', message: err.message });
  }
});

router.post('/web-grounding', async (req, res) => {
  try {
    const body = req.body || {};
    const query = sanitizeInput(body.q || body.query || '').trim();
    const scope = sanitizeInput(body.scope || 'syllabus');
    if (!query) return res.status(400).json({ error: 'Query is required.' });
    const sources = await fetchMultiSourceWebGrounding(query, scope);
    return res.json({ success: true, query, scope, sources });
  } catch (err) {
    return res.status(500).json({ error: 'Web Grounding Error', message: err.message });
  }
});

router.post('/ai/stream', postRateLimiter, async (req, res) => {
  try {
    const body = req.body || {};
    const provider = sanitizeInput(body.provider || 'gemini').toLowerCase();
    const model = String(body.model || 'gemini-2.5-flash').trim().slice(0, 120);
    const systemPrompt = String(body.systemPrompt || '').slice(0, 16000);
    const rawMessages = Array.isArray(body.messages) ? body.messages.slice(-12) : [];
    const customApiKey = body.apiKey ? String(body.apiKey).trim() : (req.headers['x-custom-api-key'] || '');
    const apiParams = body.apiParams && typeof body.apiParams === 'object' ? body.apiParams : {};

    if (rawMessages.length === 0) {
      return res.status(400).json({ error: 'Messages array is required.' });
    }

    const gate = await checkAiQuotaGate(req, customApiKey, `${provider}:${model}`);
    if (!gate.ok) {
      return res.status(gate.status).json({ error: gate.error, code: gate.code, quota: gate.quota });
    }

    let upstreamUrl = '';
    const upstreamHeaders = { 'Content-Type': 'application/json' };
    let upstreamPayload = null;
    let resolvedGeminiModel = 'gemini-2.5-flash';

    if (provider === 'gemini') {
      const allowedGemini = ['gemini-2.5-flash', 'gemini-3-flash-preview', 'gemini-flash-latest', 'gemini-2.5-pro'];
      resolvedGeminiModel = allowedGemini.includes(model) ? model : 'gemini-2.5-flash';
      if (!customApiKey && resolvedGeminiModel === 'gemini-2.5-pro') {
        resolvedGeminiModel = 'gemini-3-flash-preview';
      }
      const activeGeminiKey = customApiKey || GEMINI_API_KEY || '';
      upstreamUrl = activeGeminiKey
        ? `https://generativelanguage.googleapis.com/v1beta/models/${resolvedGeminiModel}:streamGenerateContent?alt=sse&key=${encodeURIComponent(activeGeminiKey)}`
        : `${BHAVYA_AI_GATEWAY}/api/gemini/v1beta/models/${resolvedGeminiModel}:streamGenerateContent?alt=sse`;
      const geminiGenCfg = {
        temperature: Number(apiParams.temperature ?? 0.25),
        topP: Number(apiParams.top_p ?? 0.9),
        maxOutputTokens: Math.min(8192, Math.max(1800, Number(apiParams.max_tokens || 8192)))
      };
      if (apiParams.enableThinking !== false && (resolvedGeminiModel === 'gemini-2.5-flash' || resolvedGeminiModel === 'gemini-2.5-pro')) {
        const budget = Math.min(4096, Math.max(512, Number(apiParams.thinkingBudget) || 1024));
        geminiGenCfg.thinkingConfig = { thinkingBudget: budget };
      }
      upstreamPayload = {
        systemInstruction: { parts: [{ text: systemPrompt }] },
        contents: rawMessages.map((m) => ({
          role: m.role === 'assistant' ? 'model' : 'user',
          parts: buildGeminiMessageParts(m)
        })),
        generationConfig: geminiGenCfg
      };
    } else {
      const routeMap = {
        groq: customApiKey ? 'https://api.groq.com/openai/v1/chat/completions' : `${BHAVYA_AI_GATEWAY}/api/groq/openai/v1/chat/completions`,
        mistral: customApiKey ? 'https://api.mistral.ai/v1/chat/completions' : `${BHAVYA_AI_GATEWAY}/api/mistral/v1/chat/completions`,
        nvidia: customApiKey ? 'https://integrate.api.nvidia.com/v1/chat/completions' : `${BHAVYA_AI_GATEWAY}/api/nvidia/chat/completions`,
        openrouter: customApiKey ? 'https://openrouter.ai/api/v1/chat/completions' : `${BHAVYA_AI_GATEWAY}/api/openrouter/api/v1/chat/completions`,
        cohere: customApiKey ? 'https://api.cohere.com/v2/chat' : `${BHAVYA_AI_GATEWAY}/api/cohere/v2/chat`,
        zenmux: customApiKey ? 'https://zenmux.ai/api/v1/chat/completions' : `${BHAVYA_AI_GATEWAY}/api/zenmux/api/v1/chat/completions`,
        github: customApiKey ? 'https://models.inference.ai.azure.com/chat/completions' : `${BHAVYA_AI_GATEWAY}/api/github/chat/completions`
      };
      upstreamUrl = routeMap[provider];
      if (!upstreamUrl) {
        return res.status(400).json({ error: `Unsupported provider: ${provider}` });
      }
      if (customApiKey) {
        upstreamHeaders['Authorization'] = `Bearer ${customApiKey}`;
      } else if (provider === 'groq' && GROQ_API_KEY) {
        upstreamUrl = 'https://api.groq.com/openai/v1/chat/completions';
        upstreamHeaders['Authorization'] = `Bearer ${GROQ_API_KEY}`;
      }
      if (provider === 'openrouter') {
        upstreamHeaders['HTTP-Referer'] = 'https://all-colege-notes.vercel.app';
        upstreamHeaders['X-Title'] = 'All College Notes - Bhavya AI';
      }
      let effectiveModel = (provider === 'groq' && !customApiKey && model === 'llama-3.3-70b-versatile')
        ? 'qwen/qwen3.8-27b'
        : String(model || '');
      if (provider === 'github' && effectiveModel.startsWith('github/')) {
        effectiveModel = effectiveModel.replace(/^github\//, '');
      }
      const maxAllowed = provider === 'groq' ? 5800 : 8000;
      upstreamPayload = {
        model: effectiveModel,
        messages: [
          { role: 'system', content: systemPrompt },
          ...rawMessages.map((m) => {
            if (provider === 'github' && Array.isArray(m.images) && m.images.length > 0) {
              const parts = [{ type: 'text', text: String(m.content || '') }];
              for (const img of m.images.slice(0, 2)) {
                if (img?.data && img?.mimeType) {
                  parts.push({ type: 'image_url', image_url: { url: `data:${img.mimeType};base64,${img.data}` } });
                }
              }
              return { role: m.role === 'assistant' ? 'assistant' : 'user', content: parts };
            }
            return { role: m.role === 'assistant' ? 'assistant' : 'user', content: String(m.content || '') };
          })
        ],
        max_tokens: Math.min(maxAllowed, Math.max(1800, Number(apiParams.max_tokens || 6144))),
        temperature: Number(apiParams.temperature ?? 0.25),
        top_p: Number(apiParams.top_p ?? 0.9),
        stream: true
      };
    }

    const upstreamCtrl = new AbortController();
    req.on('close', () => upstreamCtrl.abort());
    // Fail fast (14s) if upstream provider hangs before returning headers so client cascades to fallback cleanly
    let headerTimedOut = false;
    const headerTimeout = setTimeout(() => {
      headerTimedOut = true;
      upstreamCtrl.abort();
    }, 14000);
    const totalTimeout = setTimeout(() => upstreamCtrl.abort(), 55000);

    let upstreamRes;
    try {
      upstreamRes = await fetch(upstreamUrl, {
        method: 'POST',
        headers: upstreamHeaders,
        signal: upstreamCtrl.signal,
        body: JSON.stringify(upstreamPayload)
      });
      if (upstreamRes.status === 400 && provider === 'gemini' && upstreamPayload?.generationConfig?.thinkingConfig) {
        const retryPayload = {
          ...upstreamPayload,
          generationConfig: { ...upstreamPayload.generationConfig }
        };
        delete retryPayload.generationConfig.thinkingConfig;
        upstreamRes = await fetch(upstreamUrl, {
          method: 'POST',
          headers: upstreamHeaders,
          signal: upstreamCtrl.signal,
          body: JSON.stringify(retryPayload)
        });
      }
    } finally {
      clearTimeout(headerTimeout);
    }

    // If direct server GEMINI_API_KEY / GROQ_API_KEY fails, transparently retry via Bhavya AI Gateway
    if ((!upstreamRes.ok || !upstreamRes.body) && !customApiKey) {
      let gatewayFallbackUrl = '';
      if (provider === 'gemini' && GEMINI_API_KEY) {
        gatewayFallbackUrl = `${BHAVYA_AI_GATEWAY}/api/gemini/v1beta/models/${resolvedGeminiModel}:streamGenerateContent?alt=sse`;
      } else if (provider === 'groq' && GROQ_API_KEY) {
        gatewayFallbackUrl = `${BHAVYA_AI_GATEWAY}/api/groq/openai/v1/chat/completions`;
      }
      if (gatewayFallbackUrl) {
        upstreamRes = await fetch(gatewayFallbackUrl, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          signal: upstreamCtrl.signal,
          body: JSON.stringify(upstreamPayload)
        });
      }
    }

    if (!upstreamRes.ok || !upstreamRes.body) {
      clearTimeout(totalTimeout);
      const errText = await upstreamRes.text().catch(() => '');
      return res.status(502).json({
        error: `${provider} upstream HTTP ${upstreamRes.status}`,
        code: 'UPSTREAM_ERROR',
        upstreamStatus: upstreamRes.status,
        details: errText.slice(0, 200)
      });
    }

    const updatedQuota = await gate.consume();
    const upstreamCT = (upstreamRes.headers.get('content-type') || '').toLowerCase();
    res.setHeader(
      'Content-Type',
      upstreamCT.includes('text/plain') ? 'text/plain; charset=utf-8' : 'text/event-stream; charset=utf-8'
    );
    res.setHeader('Cache-Control', 'no-cache, no-transform');
    res.setHeader('X-Accel-Buffering', 'no');
    if (updatedQuota) {
      res.setHeader('X-Quota-Used', String(updatedQuota.used));
      res.setHeader('X-Quota-Limit', String(updatedQuota.limit));
      res.setHeader('X-Quota-Remaining', String(updatedQuota.remaining));
    }
    if (typeof res.flushHeaders === 'function') res.flushHeaders();

    const reader = upstreamRes.body.getReader();
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      res.write(Buffer.from(value));
    }
    clearTimeout(totalTimeout);
    return res.end();
  } catch (err) {
    if (typeof totalTimeout !== 'undefined') clearTimeout(totalTimeout);
    if (err.name === 'AbortError') {
      if (!res.headersSent) {
        return res.status(504).json({ error: 'Upstream provider timed out (cascading to fallback)', code: 'UPSTREAM_TIMEOUT' });
      }
      return res.end();
    }
    if (!res.headersSent) {
      return res.status(502).json({ error: 'AI Stream Relay Error', message: err.message });
    }
    return res.end();
  }
});

router.post('/ai-assistant', postRateLimiter, async (req, res) => {
  try {
    const body = req.body || {};
    const subject = sanitizeInput(body.subject || 'General Engineering');
    const prompt = String(body.prompt || body.question || '').trim().slice(0, 4000);
    const mode = body.mode === 'custom-notes' ? 'custom-notes' : 'qa';
    const noteStyle = sanitizeInput(body.noteStyle || 'balanced');
    const customApiKey = body.apiKey ? String(body.apiKey).trim() : (req.headers['x-custom-api-key'] || req.headers['x-api-key'] || null);
    const rawMessages = Array.isArray(body.messages) ? body.messages.slice(-10) : [];

    if (!prompt && rawMessages.length === 0) {
      return res.status(400).json({ error: 'A prompt or message history is required.' });
    }

    const gate = await checkAiQuotaGate(req, customApiKey, `fallback:${mode}`);
    if (!gate.ok) {
      return res.status(gate.status).json({ error: gate.error, code: gate.code, quota: gate.quota });
    }
    req._aiQuotaGate = gate;

    const userText = prompt || String(rawMessages[rawMessages.length - 1]?.content || '');
    const hasImage = rawMessages.some((m) => Array.isArray(m.images) && m.images.length > 0);
    const adaptiveHint = classifyPedagogicalProfileServer({ subject, topic: userText, hasImage });
    const systemPrompt = `${buildNotesBuilderSystemPrompt({
      mode,
      noteStyle,
      depth: body.depth,
      visualRatio: body.visualRatio,
      diagramDensity: body.diagramDensity,
      diagramTypes: body.diagramTypes,
      includeMath: body.includeMath,
      includeTables: body.includeTables,
      includePyq: body.includePyq,
      subject,
      domainScope: body.domainScope,
      groundedSources: body.groundedSources
    })}\n\n${adaptiveHint}`;
    const conversationMessages = rawMessages.length > 0
      ? rawMessages.map(m => ({
          role: m.role === 'assistant' ? 'assistant' : 'user',
          content: String(m.content || '').slice(0, 6000),
          images: Array.isArray(m.images) ? m.images.slice(0, 2) : undefined
        }))
      : [{ role: 'user', content: userText }];

    // 1. Try local/env Gemini or Bhavya's AI Assistant Proxy Gateway
    const activeGeminiKey = (customApiKey && customApiKey.length > 20 && !customApiKey.startsWith('gsk_'))
      ? customApiKey
      : (GEMINI_API_KEY || '');

    const geminiTarget = activeGeminiKey
      ? `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${activeGeminiKey}`
      : `${BHAVYA_AI_GATEWAY}/api/gemini/v1beta/models/gemini-2.5-flash:generateContent`;

    try {
      const ctrl = new AbortController();
      const t = setTimeout(() => ctrl.abort(), 20000);
      const gRes = await fetch(geminiTarget, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        signal: ctrl.signal,
        body: JSON.stringify({
          systemInstruction: { parts: [{ text: systemPrompt }] },
          contents: conversationMessages.map(m => ({
            role: m.role === 'assistant' ? 'model' : 'user',
            parts: buildGeminiMessageParts(m)
          })),
          generationConfig: {
            temperature: mode === 'custom-notes' ? 0.35 : 0.2,
            maxOutputTokens: 6144
          }
        })
      });
      clearTimeout(t);
      if (gRes.ok) {
        const json = await gRes.json();
        const text = json.candidates?.[0]?.content?.parts?.[0]?.text;
        if (text && text.trim().length > 40) {
          const updatedQuota = await req._aiQuotaGate?.consume?.();
          return res.json({ success: true, content: text.trim(), model: 'bhavya-ai/gemini-2.5-flash', quota: updatedQuota });
        }
      }
    } catch (e) {
      console.warn('AI Assistant Gemini attempt failed:', e.message);
    }

    // 2. Try Bhavya's AI Assistant Groq Gateway (or direct Groq if key available)
    const activeGroqKey = (customApiKey && customApiKey.startsWith('gsk_')) ? customApiKey : (GROQ_API_KEY || '');
    const groqTarget = activeGroqKey
      ? 'https://api.groq.com/openai/v1/chat/completions'
      : `${BHAVYA_AI_GATEWAY}/api/groq/openai/v1/chat/completions`;
    try {
      const ctrl = new AbortController();
      const t = setTimeout(() => ctrl.abort(), 16000);
      const headers = { 'Content-Type': 'application/json' };
      if (activeGroqKey) headers['Authorization'] = `Bearer ${activeGroqKey}`;
      const grRes = await fetch(groqTarget, {
        method: 'POST',
        headers,
        signal: ctrl.signal,
        body: JSON.stringify({
          model: 'openai/gpt-oss-120b',
          messages: [{ role: 'system', content: systemPrompt }, ...conversationMessages],
          max_tokens: 6144,
          temperature: 0.3
        })
      });
      clearTimeout(t);
      if (grRes.ok) {
        const json = await grRes.json();
        const text = json.choices?.[0]?.message?.content;
        if (text && text.trim().length > 40) {
          const updatedQuota = await req._aiQuotaGate?.consume?.();
          return res.json({ success: true, content: text.trim(), model: 'bhavya-ai/groq-gpt-oss-120b', quota: updatedQuota });
        }
      }
    } catch (e) {
      console.warn('AI Assistant Groq attempt failed:', e.message);
    }

    // 3. Fallback to existing Academic AI / KB / Pollinations pipeline
    const fallbackResult = await callAcademicAI(subject, userText, customApiKey);
    const updatedQuota = fallbackResult.model !== 'campusnotes-academic-kb' && fallbackResult.model !== 'campusnotes-analytical-synthesizer'
      ? await req._aiQuotaGate?.consume?.()
      : req._aiQuotaGate?.quota;
    return res.json({
      success: true,
      content: fallbackResult.content,
      model: fallbackResult.model,
      quota: updatedQuota
    });
  } catch (err) {
    return res.status(500).json({ error: 'AI Assistant Error', message: err.message });
  }
});

// ---------------------------------------------------------------------------
// 4. CLOUD USER ACCOUNT MANAGEMENT & SUPABASE PERSISTENCE LAYER
// ---------------------------------------------------------------------------
let registeredUsers = [
  {
    username: 'Bhavya Mishra',
    role: 'superadmin',
    isSuperAdmin: true,
    createdAt: '2026-01-01T00:00:00.000Z'
  },
  { username: 'student', role: 'student', createdAt: '2026-01-01T00:00:00.000Z' },
  { username: 'mikumandal', role: 'student', createdAt: '2026-02-15T00:00:00.000Z' }
];

let telemetryEvents = [];
let visitorAnalytics = {
  totalVisitors: 0,
  totalVisits: 0,
  appVisitors: 0,
  webVisitors: 0,
  visitorsMap: {},
  recentVisits: []
};
let systemControls = {
  announcement: '',
  announcementActive: false,
  maintenanceMode: false,
  updatedAt: new Date().toISOString()
};

function mergeIncomingUsers(targetList, incomingList) {
  for (const inc of incomingList) {
    if (!inc || !inc.username) continue;
    const clean = inc.username.trim();
    const idx = targetList.findIndex(u => u.username.toLowerCase() === clean.toLowerCase());
    if (idx >= 0) {
      const existing = targetList[idx];
      const existingTime = existing.updatedAt ? new Date(existing.updatedAt).getTime() : 0;
      const incTime = inc.updatedAt ? new Date(inc.updatedAt).getTime() : 0;
      if (incTime >= existingTime) {
        targetList[idx] = { ...existing, ...inc };
      } else {
        targetList[idx] = { ...inc, ...existing };
      }
    } else {
      targetList.push(inc);
    }
  }
}

// Helper to append server-side telemetry
async function recordServerTelemetry(action, username, resource, details = '', metadata = {}) {
  const newEvt = {
    id: 'evt-' + Date.now() + '-' + Math.random().toString(36).substr(2, 4),
    username: username || 'System',
    action: action.toUpperCase(),
    resource: resource || 'Academic Portal',
    details: details || '',
    device: metadata.device || 'Cloud Server',
    timestamp: new Date().toISOString(),
    badgeColor: action === 'DOWNLOAD' ? '#f59e0b' : action === 'AUTH' ? '#22c55e' : action === 'AI_QUERY' ? '#a855f7' : '#00f0ff',
    metadata
  };

  telemetryEvents = [newEvt, ...telemetryEvents].slice(0, 250);
  if (supabaseStore.isSupabaseConfigured()) {
    await supabaseStore.insertTelemetryEvent(newEvt).catch((err) => console.warn('Supabase insertTelemetryEvent error:', err.message));
  }
  return newEvt;
}

// ---------------------------------------------------------------------------
// USER ACCOUNT ROUTES (ADMIN-PROTECTED FOR DIRECTORY & MUTATIONS)
// ---------------------------------------------------------------------------
router.get('/users', requireAdmin, async (req, res) => {
  if (supabaseStore.isSupabaseConfigured()) {
    try {
      const users = await supabaseStore.getUsers();
      return res.json({
        success: true,
        count: users.length,
        users,
        timestamp: new Date().toISOString()
      });
    } catch (err) {
      console.warn('Supabase getUsers error:', err.message);
    }
  }
  const safeUsers = registeredUsers.map(supabaseStore.sanitizePublicUser);
  res.json({
    success: true,
    count: safeUsers.length,
    users: safeUsers,
    timestamp: new Date().toISOString()
  });
});

router.post('/users', requireAdmin, async (req, res) => {
  const user = req.body;
  if (!user || !user.username) {
    return res.status(400).json({ error: 'Username is required' });
  }

  const clean = sanitizeInput(String(user.username));
  if (!clean) {
    return res.status(400).json({ error: 'Invalid username' });
  }

  if (supabaseStore.isSupabaseConfigured()) {
    try {
      const saved = await supabaseStore.upsertUser({ ...user, username: clean });
      const allUsers = await supabaseStore.getUsers();
      recordServerTelemetry(
        'AUTH',
        clean,
        'Account Registration',
        `Student account saved with PBKDF2-100k encryption in Supabase`,
        { device: user.device || 'Web / Mobile Device' }
      ).catch(() => {});
      return res.json({ success: true, user: saved, users: allUsers });
    } catch (err) {
      return res.status(500).json({ error: 'Failed to save user in Supabase', message: err.message });
    }
  }

  const idx = registeredUsers.findIndex(u => u.username.toLowerCase() === clean.toLowerCase());
  const now = new Date().toISOString();
  const safeInput = {
    username: clean,
    role: user.role === 'superadmin' ? 'superadmin' : 'student',
    isSuperAdmin: clean.toLowerCase() === 'bhavya mishra',
    salt: user.salt,
    passwordHash: user.passwordHash,
    bio: user.bio,
    lastDevice: user.lastDevice || user.device
  };

  if (idx >= 0) {
    registeredUsers[idx] = { ...registeredUsers[idx], ...safeInput, updatedAt: now };
  } else {
    registeredUsers.push({
      ...safeInput,
      createdAt: user.createdAt || now,
      updatedAt: now
    });
  }

  recordServerTelemetry(
    'AUTH',
    clean,
    'Account Registration',
    `New student account registered with PBKDF2-100k encryption`,
    { device: user.device || 'Web / Mobile Device' }
  ).catch(() => {});

  const safeUsers = registeredUsers.map(supabaseStore.sanitizePublicUser);
  res.json({
    success: true,
    user: safeUsers.find(u => u.username.toLowerCase() === clean.toLowerCase()),
    users: safeUsers
  });
});

router.post('/users/sync', requireAdmin, async (req, res) => {
  const incoming = req.body.users;
  if (supabaseStore.isSupabaseConfigured()) {
    try {
      const users = await supabaseStore.syncUsers(Array.isArray(incoming) ? incoming : []);
      return res.json({ success: true, count: users.length, users });
    } catch (err) {
      return res.status(500).json({ error: 'Supabase syncUsers failed', message: err.message });
    }
  }
  if (Array.isArray(incoming)) {
    mergeIncomingUsers(registeredUsers, incoming);
  }
  const safeUsers = registeredUsers.map(supabaseStore.sanitizePublicUser);
  res.json({ success: true, count: safeUsers.length, users: safeUsers });
});

const handleChangePassword = async (req, res) => {
  const username = req.body.username;
  const newHash = req.body.newHash || req.body.hash || req.body.passwordHash;
  const newSalt = req.body.newSalt || req.body.salt;

  if (!username || !newHash) {
    return res.status(400).json({ error: 'Username and PBKDF2 passwordHash are required' });
  }

  const clean = sanitizeInput(String(username));
  if (clean.toLowerCase() === 'bhavya mishra') {
    return res.status(403).json({ error: 'Cannot change password for Master Super Admin root account' });
  }

  if (supabaseStore.isSupabaseConfigured()) {
    try {
      const updatedUser = await supabaseStore.updateUserPasswordHash(clean, { salt: newSalt, passwordHash: newHash });
      const allUsers = await supabaseStore.getUsers();
      recordServerTelemetry(
        'AUTH',
        'Bhavya Mishra',
        `Password Changed for @${clean}`,
        `Super Admin reset password for @${clean} using PBKDF2-100k encryption`
      ).catch(() => {});
      return res.json({
        success: true,
        message: `Password for @${clean} updated successfully in Supabase!`,
        user: updatedUser,
        users: allUsers
      });
    } catch (err) {
      return res.status(500).json({ error: 'Failed to update password in Supabase', message: err.message });
    }
  }

  const idx = registeredUsers.findIndex(u => u.username.toLowerCase() === clean.toLowerCase());
  const now = new Date().toISOString();

  if (idx >= 0) {
    delete registeredUsers[idx].password;
    registeredUsers[idx].passwordHash = newHash;
    if (newSalt) registeredUsers[idx].salt = newSalt;
    registeredUsers[idx].updatedAt = now;
  } else {
    registeredUsers.push({
      username: clean,
      passwordHash: newHash,
      salt: newSalt,
      role: 'student',
      createdAt: now,
      updatedAt: now
    });
  }

  recordServerTelemetry(
    'AUTH',
    'Bhavya Mishra',
    `Password Changed for @${clean}`,
    `Super Admin reset password for @${clean} using PBKDF2-100k encryption`
  ).catch(() => {});

  const safeUsers = registeredUsers.map(supabaseStore.sanitizePublicUser);
  const updatedUser = safeUsers.find(u => u.username.toLowerCase() === clean.toLowerCase());
  return res.json({
    success: true,
    message: `Password for @${clean} updated successfully!`,
    user: updatedUser,
    users: safeUsers
  });
};

router.post('/users/change-password', requireAdmin, handleChangePassword);
router.post('/change-password', requireAdmin, handleChangePassword);

router.delete(['/users/:username', '/:username'], requireAdmin, async (req, res) => {
  const username = req.params.username;
  if (!username) return res.status(400).json({ error: 'Username is required' });

  if (username.toLowerCase() === 'bhavya mishra') {
    return res.status(403).json({ error: 'Cannot delete Super Admin account' });
  }

  if (supabaseStore.isSupabaseConfigured()) {
    try {
      const users = await supabaseStore.deleteUserByUsername(username);
      recordServerTelemetry(
        'AUTH',
        'Bhavya Mishra',
        `Account Deleted: @${username}`,
        `Super Admin permanently expunged user account from portal`
      ).catch(() => {});
      return res.json({ success: true, message: `User @${username} deleted successfully`, count: users.length, users });
    } catch (err) {
      return res.status(500).json({ error: 'Failed to delete user in Supabase', message: err.message });
    }
  }

  registeredUsers = registeredUsers.filter(u => u.username.toLowerCase() !== username.toLowerCase());
  recordServerTelemetry(
    'AUTH',
    'Bhavya Mishra',
    `Account Deleted: @${username}`,
    `Super Admin permanently expunged user account from portal`
  ).catch(() => {});

  const safeUsers = registeredUsers.map(supabaseStore.sanitizePublicUser);
  res.json({ success: true, message: `User @${username} deleted successfully`, count: safeUsers.length, users: safeUsers });
});

// ---------------------------------------------------------------------------
// 5. LIVE SYSTEM TELEMETRY STREAM ROUTES
// ---------------------------------------------------------------------------
router.get('/telemetry', requireAdmin, async (req, res) => {
  if (supabaseStore.isSupabaseConfigured()) {
    try {
      const events = await supabaseStore.getTelemetryEvents(250);
      return res.json({
        success: true,
        count: events.length,
        events,
        timestamp: new Date().toISOString()
      });
    } catch (err) {
      console.warn('Supabase getTelemetryEvents error:', err.message);
    }
  }

  res.json({
    success: true,
    count: telemetryEvents.length,
    events: telemetryEvents,
    timestamp: new Date().toISOString()
  });
});

router.post('/telemetry', async (req, res) => {
  const { username, action, resource, details, device, metadata, badgeColor } = req.body;
  if (!action) {
    return res.status(400).json({ error: 'Action is required' });
  }

  const cleanAction = sanitizeInput(String(action)).toUpperCase();
  const cleanUsername = sanitizeInput(String(username || 'Guest'));
  const cleanResource = sanitizeInput(String(resource || 'Academic Portal'));
  const cleanDetails = sanitizeInput(String(details || ''));
  const cleanDevice = sanitizeInput(String(device || 'Device'));

  const newEvt = {
    id: 'evt-' + Date.now() + '-' + Math.random().toString(36).substr(2, 4),
    username: cleanUsername,
    action: cleanAction,
    resource: cleanResource,
    details: cleanDetails,
    device: cleanDevice,
    timestamp: new Date().toISOString(),
    badgeColor: badgeColor || (cleanAction === 'DOWNLOAD' ? '#f59e0b' : cleanAction === 'AUTH' ? '#22c55e' : cleanAction === 'AI_QUERY' ? '#a855f7' : '#00f0ff'),
    metadata: metadata && typeof metadata === 'object' ? metadata : {},
    ...(metadata && typeof metadata === 'object' ? metadata : {})
  };

  telemetryEvents = [newEvt, ...telemetryEvents].slice(0, 250);
  if (supabaseStore.isSupabaseConfigured()) {
    supabaseStore.insertTelemetryEvent(newEvt).catch((err) => console.warn('Supabase insertTelemetryEvent error:', err.message));
  }

  res.status(201).json({ success: true, event: newEvt, count: telemetryEvents.length });
});

router.post('/telemetry/clear', requireAdmin, async (req, res) => {
  telemetryEvents = [];
  if (supabaseStore.isSupabaseConfigured()) {
    await supabaseStore.clearTelemetryEvents().catch((err) => console.warn('Supabase clearTelemetryEvents error:', err.message));
  }
  res.json({ success: true, message: 'Telemetry stream cleared', count: 0 });
});

// ---------------------------------------------------------------------------
// 6. PORTAL MASTER SYSTEM CONTROLS & BROADCAST
// ---------------------------------------------------------------------------
router.get('/controls', async (req, res) => {
  if (supabaseStore.isSupabaseConfigured()) {
    try {
      const controls = await supabaseStore.getControls();
      return res.json({
        success: true,
        controls,
        timestamp: new Date().toISOString()
      });
    } catch (err) {
      console.warn('Supabase getControls error:', err.message);
    }
  }
  res.json({
    success: true,
    controls: systemControls,
    timestamp: new Date().toISOString()
  });
});

router.post('/controls', requireAdmin, async (req, res) => {
  const { announcement, announcementActive, maintenanceMode } = req.body;

  if (typeof announcement === 'string') systemControls.announcement = sanitizeInput(announcement);
  if (typeof announcementActive === 'boolean') systemControls.announcementActive = announcementActive;
  if (typeof maintenanceMode === 'boolean') systemControls.maintenanceMode = maintenanceMode;
  systemControls.updatedAt = new Date().toISOString();

  if (supabaseStore.isSupabaseConfigured()) {
    try {
      systemControls = await supabaseStore.saveControls(systemControls);
    } catch (err) {
      return res.status(500).json({ error: 'Failed to save controls in Supabase', message: err.message });
    }
  }

  recordServerTelemetry(
    'ADMIN_ACTION',
    'Bhavya Mishra',
    'Portal System Controls Updated',
    `Announcement: ${systemControls.announcementActive ? 'ACTIVE' : 'OFF'} | Maintenance: ${systemControls.maintenanceMode ? 'ENABLED' : 'DISABLED'}`
  ).catch(() => {});

  res.json({ success: true, controls: systemControls });
});

// ---------------------------------------------------------------------------
// 7. REAL-TIME VISITOR TRACKING & ANALYTICS
// ---------------------------------------------------------------------------
router.post('/visitors', async (req, res) => {
  try {
    const { visitorId, platform, device, page } = req.body || {};
    const cleanVisitorId = sanitizeInput(String(visitorId || 'vis-' + Math.random().toString(36).substr(2, 9)));
    const isApp = String(platform || '').toLowerCase().includes('app') || String(device || '').toLowerCase().includes('android');
    const cleanPlatform = isApp ? 'app' : 'web';
    const cleanDevice = sanitizeInput(String(device || 'Device'));
    const cleanPage = sanitizeInput(String(page || 'home'));

    if (supabaseStore.isSupabaseConfigured()) {
      try {
        const stats = await supabaseStore.recordVisitor({
          visitorId: cleanVisitorId,
          platform: cleanPlatform,
          device: cleanDevice,
          page: cleanPage
        });
        return res.json({ success: true, ...stats });
      } catch (err) {
        console.warn('Supabase recordVisitor error:', err.message);
      }
    }

    const now = new Date().toISOString();
    if (!visitorAnalytics.visitorsMap) visitorAnalytics.visitorsMap = {};
    const isNew = !visitorAnalytics.visitorsMap[cleanVisitorId];

    if (isNew) {
      visitorAnalytics.totalVisitors = (visitorAnalytics.totalVisitors || 0) + 1;
      if (cleanPlatform === 'app') {
        visitorAnalytics.appVisitors = (visitorAnalytics.appVisitors || 0) + 1;
      } else {
        visitorAnalytics.webVisitors = (visitorAnalytics.webVisitors || 0) + 1;
      }
      visitorAnalytics.visitorsMap[cleanVisitorId] = {
        firstSeen: now,
        lastSeen: now,
        visits: 1,
        platform: cleanPlatform,
        device: cleanDevice
      };
    } else {
      visitorAnalytics.visitorsMap[cleanVisitorId].lastSeen = now;
      visitorAnalytics.visitorsMap[cleanVisitorId].visits = (visitorAnalytics.visitorsMap[cleanVisitorId].visits || 1) + 1;
      visitorAnalytics.visitorsMap[cleanVisitorId].platform = cleanPlatform;
      visitorAnalytics.visitorsMap[cleanVisitorId].device = cleanDevice;
    }

    visitorAnalytics.totalVisits = (visitorAnalytics.totalVisits || 0) + 1;

    const visitRecord = {
      id: 'vis-' + Date.now() + '-' + Math.random().toString(36).substr(2, 4),
      visitorId: cleanVisitorId.slice(0, 12),
      platform: cleanPlatform === 'app' ? '📱 Mobile App' : '🌐 Website',
      device: cleanDevice,
      page: cleanPage,
      timestamp: now,
      isNew
    };

    visitorAnalytics.recentVisits = [visitRecord, ...(visitorAnalytics.recentVisits || [])].slice(0, 60);

    res.json({
      success: true,
      isNew,
      totalVisitors: visitorAnalytics.totalVisitors,
      totalVisits: visitorAnalytics.totalVisits,
      appVisitors: visitorAnalytics.appVisitors,
      webVisitors: visitorAnalytics.webVisitors
    });
  } catch (err) {
    res.status(500).json({ error: 'Failed to record visit' });
  }
});

router.get('/visitors', async (req, res) => {
  if (supabaseStore.isSupabaseConfigured()) {
    try {
      const stats = await supabaseStore.getVisitorStats();
      return res.json({
        success: true,
        ...stats,
        timestamp: new Date().toISOString()
      });
    } catch (err) {
      console.warn('Supabase getVisitorStats error:', err.message);
    }
  }
  res.json({
    success: true,
    totalVisitors: visitorAnalytics.totalVisitors || 0,
    totalVisits: visitorAnalytics.totalVisits || 0,
    appVisitors: visitorAnalytics.appVisitors || 0,
    webVisitors: visitorAnalytics.webVisitors || 0,
    recentVisits: visitorAnalytics.recentVisits || [],
    timestamp: new Date().toISOString()
  });
});

// Live Web Analytics Dashboard View (Accessible via /stats or /api/stats)
router.get(['/stats', '/visitors/dashboard'], async (req, res) => {
  let stats = visitorAnalytics;
  if (supabaseStore.isSupabaseConfigured()) {
    try {
      stats = await supabaseStore.getVisitorStats();
    } catch (err) {
      console.warn('Supabase stats dashboard error:', err.message);
    }
  }

  const totalVisitors = stats.totalVisitors || 0;
  const totalVisits = stats.totalVisits || 0;
  const appVisitors = stats.appVisitors || 0;
  const webVisitors = stats.webVisitors || 0;
  const recentVisits = stats.recentVisits || [];

  const html = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Campus Notes • Live Visitor Analytics</title>
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;600;700;800&family=JetBrains+Mono:wght@500;700&display=swap" rel="stylesheet">
  <style>
    * { box-sizing: border-box; margin: 0; padding: 0; }
    body {
      background: #07090e;
      color: #f0f4fc;
      font-family: 'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, sans-serif;
      padding: 24px 16px;
      min-height: 100vh;
    }
    .container { max-width: 960px; margin: 0 auto; }
    .header {
      display: flex;
      align-items: center;
      justify-content: space-between;
      flex-wrap: wrap;
      gap: 16px;
      padding-bottom: 24px;
      border-bottom: 1px solid rgba(255, 255, 255, 0.1);
      margin-bottom: 24px;
    }
    .brand { display: flex; align-items: center; gap: 12px; }
    .logo-badge {
      width: 44px;
      height: 44px;
      border-radius: 12px;
      background: linear-gradient(135deg, #00f0ff, #7000ff);
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 22px;
      box-shadow: 0 0 20px rgba(0, 240, 255, 0.4);
    }
    .brand h1 { font-size: 1.35rem; font-weight: 800; letter-spacing: 0.5px; }
    .brand p { font-size: 0.8rem; color: #94a3b8; }
    .live-indicator {
      display: inline-flex;
      align-items: center;
      gap: 8px;
      background: rgba(16, 185, 129, 0.15);
      border: 1px solid rgba(16, 185, 129, 0.4);
      color: #34d399;
      padding: 6px 14px;
      border-radius: 20px;
      font-size: 0.8rem;
      font-weight: 700;
    }
    .pulse-dot {
      width: 8px; height: 8px; border-radius: 50%; background: #34d399;
      box-shadow: 0 0 10px #34d399;
      animation: pulse 1.8s infinite;
    }
    @keyframes pulse { 0%, 100% { opacity: 1; transform: scale(1); } 50% { opacity: 0.4; transform: scale(0.85); } }
    
    .stats-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
      gap: 16px;
      margin-bottom: 28px;
    }
    .stat-card {
      background: rgba(15, 23, 42, 0.7);
      border: 1px solid rgba(255, 255, 255, 0.08);
      border-radius: 16px;
      padding: 20px;
      position: relative;
      overflow: hidden;
      backdrop-filter: blur(8px);
    }
    .stat-card::before {
      content: '';
      position: absolute;
      top: 0; left: 0; right: 0; height: 3px;
      background: var(--accent, #00f0ff);
    }
    .stat-label { font-size: 0.78rem; text-transform: uppercase; letter-spacing: 1px; color: #94a3b8; margin-bottom: 8px; font-weight: 700; }
    .stat-value { font-size: 2.2rem; font-weight: 800; color: #fff; font-family: 'JetBrains Mono', monospace; }
    .stat-sub { font-size: 0.75rem; color: #64748b; margin-top: 6px; }

    .feed-card {
      background: rgba(15, 23, 42, 0.7);
      border: 1px solid rgba(255, 255, 255, 0.08);
      border-radius: 16px;
      padding: 22px;
      backdrop-filter: blur(8px);
    }
    .feed-header {
      display: flex;
      align-items: center;
      justify-content: space-between;
      margin-bottom: 18px;
    }
    .feed-header h2 { font-size: 1.05rem; font-weight: 700; color: #e2e8f0; }
    .refresh-btn {
      background: rgba(0, 240, 255, 0.1);
      border: 1px solid rgba(0, 240, 255, 0.3);
      color: #00f0ff;
      padding: 6px 14px;
      border-radius: 8px;
      font-size: 0.78rem;
      font-weight: 700;
      cursor: pointer;
      text-decoration: none;
      display: inline-flex;
      align-items: center;
      gap: 6px;
    }
    .refresh-btn:hover { background: rgba(0, 240, 255, 0.2); }

    .table-wrap { overflow-x: auto; }
    table { width: 100%; border-collapse: collapse; font-size: 0.84rem; text-align: left; }
    th { padding: 10px 14px; color: #64748b; font-size: 0.72rem; text-transform: uppercase; letter-spacing: 0.5px; border-bottom: 1px solid rgba(255, 255, 255, 0.08); }
    td { padding: 12px 14px; border-bottom: 1px solid rgba(255, 255, 255, 0.04); color: #cbd5e1; }
    tr:hover td { background: rgba(255, 255, 255, 0.02); }
    .badge {
      display: inline-block;
      padding: 3px 8px;
      border-radius: 6px;
      font-size: 0.72rem;
      font-weight: 700;
    }
    .badge-app { background: rgba(16, 185, 129, 0.18); color: #34d399; border: 1px solid rgba(16, 185, 129, 0.3); }
    .badge-web { background: rgba(0, 240, 255, 0.18); color: #00f0ff; border: 1px solid rgba(0, 240, 255, 0.3); }
    .badge-new { background: rgba(245, 158, 11, 0.18); color: #fbbf24; border: 1px solid rgba(245, 158, 11, 0.3); }
    .time-mono { font-family: 'JetBrains Mono', monospace; font-size: 0.76rem; color: #94a3b8; }
  </style>
</head>
<body>
  <div class="container">
    <div class="header">
      <div class="brand">
        <div class="logo-badge">📚</div>
        <div>
          <h1>College Notes • Live Traffic</h1>
          <p>Real-Time Visitor & Device Analytics for App & Website</p>
        </div>
      </div>
      <div style="display: flex; gap: 10px; align-items: center;">
        <span class="live-indicator"><span class="pulse-dot"></span> Live Tracking Active</span>
        <a href="/stats" class="refresh-btn">🔄 Refresh</a>
      </div>
    </div>

    <div class="stats-grid">
      <div class="stat-card" style="--accent: #00f0ff;">
        <div class="stat-label">👥 Total Unique Visitors</div>
        <div class="stat-value">${totalVisitors.toLocaleString()}</div>
        <div class="stat-sub">Distinct users & installations</div>
      </div>

      <div class="stat-card" style="--accent: #34d399;">
        <div class="stat-label">📱 Android App Users</div>
        <div class="stat-value" style="color: #34d399;">${appVisitors.toLocaleString()}</div>
        <div class="stat-sub">Installed mobile APK opens</div>
      </div>

      <div class="stat-card" style="--accent: #a855f7;">
        <div class="stat-label">🌐 Web Browser Users</div>
        <div class="stat-value" style="color: #c084fc;">${webVisitors.toLocaleString()}</div>
        <div class="stat-sub">Chrome, Safari, Edge visitors</div>
      </div>

      <div class="stat-card" style="--accent: #f59e0b;">
        <div class="stat-label">📈 Total Visits / Sessions</div>
        <div class="stat-value" style="color: #fbbf24;">${totalVisits.toLocaleString()}</div>
        <div class="stat-sub">Portal views across all devices</div>
      </div>
    </div>

    <div class="feed-card">
      <div class="feed-header">
        <h2>🕒 Recent Real-Time Visits Log</h2>
        <span style="font-size: 0.75rem; color: #64748b;">Auto-updates continuously</span>
      </div>

      <div class="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Status</th>
              <th>Platform</th>
              <th>Device</th>
              <th>Visitor ID</th>
              <th>Timestamp</th>
            </tr>
          </thead>
          <tbody>
            ${recentVisits.length === 0 ? `
              <tr>
                <td colspan="5" style="text-align: center; color: #64748b; padding: 28px;">
                  No visits recorded yet. Visits will automatically stream here as users open the app or website.
                </td>
              </tr>
            ` : recentVisits.map(v => `
              <tr>
                <td>${v.isNew ? '<span class="badge badge-new">✨ New</span>' : '<span style="color:#64748b; font-size:0.75rem;">Returning</span>'}</td>
                <td><span class="badge ${v.platform.includes('App') ? 'badge-app' : 'badge-web'}">${v.platform}</span></td>
                <td>${v.device || 'Unknown Device'}</td>
                <td class="time-mono">${v.visitorId || 'anon'}</td>
                <td class="time-mono">${new Date(v.timestamp).toLocaleString()}</td>
              </tr>
            `).join('')}
          </tbody>
        </table>
      </div>
    </div>

    <div style="margin-top: 24px; text-align: center; font-size: 0.78rem; color: #475569;">
      All College Notes Study Portal • Built for students • Real-time dual cloud sync
    </div>
  </div>

  <script>
    // Auto-refresh the dashboard every 30 seconds
    setTimeout(() => { window.location.reload(); }, 30000);
  </script>
</body>
</html>`;

  res.setHeader('Content-Type', 'text/html; charset=utf-8');
  res.send(html);
});

// Real AI Diagram Illustration Endpoint (Together FLUX.1-schnell or Gemini Imagen fallback)
router.post('/generate-diagram-image', postRateLimiter, async (req, res) => {
  const prompt = String(req.body?.prompt || '').trim();
  if (!prompt || prompt.length > 600) {
    return res.status(400).json({ error: 'Invalid diagram prompt' });
  }

  const engineeredPrompt = `${prompt}. Clean minimalist university textbook diagram, crisp vector-style lines, generous whitespace, high contrast, legible layout, no watermark.`;
  const imageApiKey = (process.env.IMAGE_API_KEY || '').trim();
  const geminiApiKey = (process.env.GEMINI_API_KEY || '').trim();

  try {
    if (imageApiKey) {
      const apiRes = await fetch('https://api.together.xyz/v1/images/generations', {
        method: 'POST',
        signal: AbortSignal.timeout(25000),
        headers: {
          Authorization: `Bearer ${imageApiKey}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          model: 'black-forest-labs/FLUX.1-schnell',
          prompt: engineeredPrompt,
          width: 1024,
          height: 640,
          steps: 4,
          response_format: 'b64_json'
        })
      });
      const data = await apiRes.json().catch(() => ({}));
      const b64 = data?.data?.[0]?.b64_json;
      if (b64) {
        return res.json({ imageUrl: `data:image/png;base64,${b64}` });
      }
    }

    if (geminiApiKey) {
      const gemRes = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/imagen-3.0-generate-002:predict?key=${geminiApiKey}`,
        {
          method: 'POST',
          signal: AbortSignal.timeout(25000),
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            instances: [{ prompt: engineeredPrompt }],
            parameters: { sampleCount: 1, aspectRatio: '16:10' }
          })
        }
      );
      if (gemRes.ok) {
        const gData = await gemRes.json().catch(() => ({}));
        const b64 = gData?.predictions?.[0]?.bytesBase64Encoded;
        if (b64) {
          return res.json({ imageUrl: `data:image/png;base64,${b64}` });
        }
      }
    }

    // Free Pollinations Flux fallback so non-schematic illustrations still produce a real raster diagram
    try {
      const pollUrl = `https://image.pollinations.ai/prompt/${encodeURIComponent(engineeredPrompt)}?width=960&height=560&nologo=true&model=flux`;
      const pRes = await fetch(pollUrl, { signal: AbortSignal.timeout(20000) });
      const contentType = pRes.headers.get('content-type') || '';
      if (pRes.ok && contentType.startsWith('image/')) {
        const arrBuf = await pRes.arrayBuffer();
        if (arrBuf.byteLength > 1000) {
          const b64 = Buffer.from(arrBuf).toString('base64');
          return res.json({ imageUrl: `data:${contentType.split(';')[0]};base64,${b64}` });
        }
      }
    } catch {
      // Fall through cleanly if Pollinations times out
    }

    return res.status(503).json({ error: 'Image generation provider not configured' });
  } catch (err) {
    return res.status(500).json({ error: err.message || 'Image generation failed' });
  }
});

app.use('/api', router);
app.use('/', router);

module.exports = app;
