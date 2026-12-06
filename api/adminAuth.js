const crypto = require('crypto');

const EPHEMERAL_SECRET = crypto.randomBytes(32).toString('hex');

function getJwtSecret() {
  return (
    process.env.ADMIN_JWT_SECRET ||
    process.env.SUPABASE_SERVICE_ROLE_KEY ||
    EPHEMERAL_SECRET
  );
}

function base64UrlEncode(input) {
  const buf = Buffer.isBuffer(input) ? input : Buffer.from(String(input), 'utf8');
  return buf.toString('base64').replace(/=/g, '').replace(/\+/g, '-').replace(/\//g, '_');
}

function base64UrlDecode(str) {
  const padded = str.replace(/-/g, '+').replace(/_/g, '/') + '==='.slice((str.length + 3) % 4);
  return Buffer.from(padded, 'base64').toString('utf8');
}

function timingSafeStringEqual(a, b) {
  const bufA = Buffer.from(String(a), 'utf8');
  const bufB = Buffer.from(String(b), 'utf8');
  if (bufA.length !== bufB.length) return false;
  return crypto.timingSafeEqual(bufA, bufB);
}

function isAdminConfigured() {
  return Boolean(
    (process.env.ADMIN_ACCESS_CODE && process.env.ADMIN_ACCESS_CODE.trim()) ||
    (process.env.ADMIN_ACCESS_CODE_SHA256 && process.env.ADMIN_ACCESS_CODE_SHA256.trim())
  );
}

function verifyAdminPasscode(submittedPasscode) {
  if (!submittedPasscode || typeof submittedPasscode !== 'string') return false;
  const candidate = submittedPasscode.trim();
  if (!candidate) return false;

  const expectedCode = process.env.ADMIN_ACCESS_CODE?.trim();
  if (expectedCode) {
    return timingSafeStringEqual(candidate, expectedCode);
  }

  const expectedHash = process.env.ADMIN_ACCESS_CODE_SHA256?.trim().toLowerCase();
  if (expectedHash) {
    const actualHash = crypto.createHash('sha256').update(candidate).digest('hex').toLowerCase();
    return timingSafeStringEqual(actualHash, expectedHash);
  }

  return false;
}

function signAdminToken(username = 'Bhavya Mishra', ttlSeconds = 12 * 60 * 60) {
  const nowSec = Math.floor(Date.now() / 1000);
  const header = base64UrlEncode(JSON.stringify({ alg: 'HS256', typ: 'JWT' }));
  const payload = base64UrlEncode(
    JSON.stringify({
      sub: username,
      role: 'superadmin',
      isSuperAdmin: true,
      iat: nowSec,
      exp: nowSec + ttlSeconds
    })
  );
  const signature = crypto
    .createHmac('sha256', getJwtSecret())
    .update(`${header}.${payload}`)
    .digest();
  return `${header}.${payload}.${base64UrlEncode(signature)}`;
}

function verifyAdminToken(token) {
  if (!token || typeof token !== 'string') return null;
  const parts = token.trim().split('.');
  if (parts.length !== 3) return null;

  const [header, payload, sig] = parts;
  const expectedSig = base64UrlEncode(
    crypto.createHmac('sha256', getJwtSecret()).update(`${header}.${payload}`).digest()
  );

  if (!timingSafeStringEqual(sig, expectedSig)) {
    return null;
  }

  try {
    const decoded = JSON.parse(base64UrlDecode(payload));
    const nowSec = Math.floor(Date.now() / 1000);
    if (!decoded || typeof decoded.exp !== 'number' || decoded.exp <= nowSec) {
      return null;
    }
    if (!decoded.isSuperAdmin && decoded.role !== 'superadmin') {
      return null;
    }
    return decoded;
  } catch {
    return null;
  }
}

function extractBearerToken(req) {
  const authHeader = req.headers.authorization || req.headers.Authorization || '';
  if (typeof authHeader === 'string' && authHeader.toLowerCase().startsWith('bearer ')) {
    return authHeader.slice(7).trim();
  }
  return null;
}

function requireAdmin(req, res, next) {
  if (!isAdminConfigured()) {
    return res.status(503).json({
      error: 'Admin Auth Not Configured',
      message: 'Server ADMIN_ACCESS_CODE environment variable is not configured.'
    });
  }

  const token = extractBearerToken(req);
  const decoded = verifyAdminToken(token);
  if (!decoded) {
    return res.status(401).json({
      error: 'Unauthorized',
      message: 'Valid Super Admin Bearer token is required.'
    });
  }

  req.adminUser = decoded;
  return next();
}

function signUserToken(username, role = 'student', ttlSeconds = 7 * 24 * 60 * 60) {
  const cleanUser = String(username || '').trim();
  const isSuper = role === 'superadmin';
  const nowSec = Math.floor(Date.now() / 1000);
  const header = base64UrlEncode(JSON.stringify({ alg: 'HS256', typ: 'JWT' }));
  const payload = base64UrlEncode(
    JSON.stringify({
      sub: cleanUser,
      role: isSuper ? 'superadmin' : 'student',
      isSuperAdmin: isSuper,
      iat: nowSec,
      exp: nowSec + ttlSeconds
    })
  );
  const signature = crypto
    .createHmac('sha256', getJwtSecret())
    .update(`${header}.${payload}`)
    .digest();
  return `${header}.${payload}.${base64UrlEncode(signature)}`;
}

function verifyUserToken(token) {
  if (!token || typeof token !== 'string') return null;
  const parts = token.trim().split('.');
  if (parts.length !== 3) return null;

  const [header, payload, sig] = parts;
  const expectedSig = base64UrlEncode(
    crypto.createHmac('sha256', getJwtSecret()).update(`${header}.${payload}`).digest()
  );
  if (!timingSafeStringEqual(sig, expectedSig)) return null;

  try {
    const decoded = JSON.parse(base64UrlDecode(payload));
    const nowSec = Math.floor(Date.now() / 1000);
    if (!decoded || typeof decoded.exp !== 'number' || decoded.exp <= nowSec) return null;
    if (!decoded.sub || typeof decoded.sub !== 'string') return null;
    if (decoded.sub.toLowerCase() === 'student' || decoded.sub.toLowerCase() === 'guest') return null;
    return decoded;
  } catch {
    return null;
  }
}

function hashPasswordScrypt(password, existingSalt = null) {
  const salt = existingSalt || crypto.randomBytes(16).toString('hex');
  const derived = crypto.scryptSync(String(password), salt, 32).toString('hex');
  return { salt, hash: `scrypt:${derived}` };
}

function verifyStoredPassword(password, salt, storedHash) {
  if (!password || !storedHash) return false;
  const cleanPass = String(password);

  // Scrypt format: scrypt:<hex>
  if (String(storedHash).startsWith('scrypt:') && salt) {
    const candidate = crypto.scryptSync(cleanPass, salt, 32).toString('hex');
    const actual = `scrypt:${candidate}`;
    return timingSafeStringEqual(actual, storedHash);
  }

  // Legacy client PBKDF2-100k SHA-256 format
  if (salt && salt !== 'legacy_salt') {
    const derived = crypto.pbkdf2Sync(cleanPass, Buffer.from(salt, 'hex'), 100000, 32, 'sha256').toString('hex');
    if (timingSafeStringEqual(derived, String(storedHash).toLowerCase())) return true;
  }

  // Fallback raw SHA-256
  const sha = crypto.createHash('sha256').update(cleanPass).digest('hex');
  return timingSafeStringEqual(sha, String(storedHash).toLowerCase());
}

module.exports = {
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
};
