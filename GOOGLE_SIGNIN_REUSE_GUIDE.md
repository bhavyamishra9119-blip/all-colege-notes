# Reusable Google Sign-In Blueprint (Web + Multi-App + Android)

Copy this blueprint whenever adding Google Sign-In to any future React/Express/Vercel/Capacitor project.

---

## 1. Google Cloud Console Setup (Do Once per Project or Shared Project)

1. Open [Google Cloud Console → Credentials](https://console.cloud.google.com/apis/credentials).
2. Configure **OAuth consent screen / Audience**:
   - Choose **External**.
   - Fill in App name, Support email, Developer contact email.
   - Under **Audience**, click **Publish App** so any Gmail user can sign in (not only test emails).
3. Create **Web application** OAuth Client ID (`Create credentials → OAuth client ID → Web application`):
   - **Authorized JavaScript origins:**
     - Add each live site origin (`https://your-site.vercel.app`)
     - Add local dev origin if testing locally (`http://localhost:5174` or `http://localhost:3000`)
   - Leave **Authorized redirect URIs** blank when using in-page Google Identity Services (`gsi/client`).
   - Copy the generated **Client ID** (`xxxxx.apps.googleusercontent.com`).
4. **If adding a Native Android / Capacitor app:**
   - Also create **Android** OAuth Client IDs (`Create credentials → OAuth client ID → Android`) per app with:
     - **Package name** (`applicationId` in `android/app/build.gradle`, e.g., `com.allcollegenotes.app`)
     - **SHA-1 certificate fingerprint** (`keytool -list -v -keystore your-release.jks -alias your-alias`)
   - Pass your **Web Client ID** as `serverClientId` in the Android Google Auth plugin so the ID token verifies cleanly against the same backend endpoint.

---

## 2. Environment Variables (Single or Multiple Apps)

In Vercel / `.env.local`:

```env
# Primary Web Client ID (also exposed safely via GET /api/auth/config)
GOOGLE_CLIENT_ID=your-web-client-id.apps.googleusercontent.com

# Optional: comma-separated extra Client IDs if one backend serves multiple Web/Mobile apps
GOOGLE_CLIENT_IDS=second-app-client-id.apps.googleusercontent.com,third-app-client-id.apps.googleusercontent.com
```

---

## 3. Backend Route (Express / Serverless)

Supports both a single client (`GOOGLE_CLIENT_ID`) and multiple comma-separated client IDs (`GOOGLE_CLIENT_ID` + `GOOGLE_CLIENT_IDS`):

```js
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

router.post('/auth/google', async (req, res) => {
  const allowedIds = getAllowedGoogleClientIds();
  if (allowedIds.length === 0) {
    return res.status(503).json({ error: 'GOOGLE_CLIENT_ID not configured on server.' });
  }

  const credential = String(req.body?.credential || '').trim();
  if (!credential) {
    return res.status(400).json({ error: 'Missing Google ID token.' });
  }

  const verifyRes = await fetch(
    `https://oauth2.googleapis.com/tokeninfo?id_token=${encodeURIComponent(credential)}`
  );
  const info = await verifyRes.json().catch(() => ({}));
  const emailVerified = info.email_verified === true || info.email_verified === 'true';
  const validIssuer = info.iss === 'https://accounts.google.com' || info.iss === 'accounts.google.com';

  if (!verifyRes.ok || !info?.email || !emailVerified || !validIssuer || !allowedIds.includes(info.aud)) {
    return res.status(401).json({ error: 'Invalid or unauthorized Google Sign-In token.' });
  }

  // Upsert user by info.email in your DB and return your signed app JWT
});
```

---

## 4. Frontend Button Loader (React)

1. Load `https://accounts.google.com/gsi/client` dynamically when `googleClientId` is returned from `/api/auth/config`.
2. Call:
```js
window.google.accounts.id.initialize({
  client_id: googleClientId,
  callback: async ({ credential }) => {
    const res = await fetch('/api/auth/google', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ credential })
    });
    const data = await res.json();
    // Save data.token & data.user in your app state/storage
  }
});
window.google.accounts.id.renderButton(buttonContainerEl, {
  theme: 'filled_black',
  size: 'large',
  shape: 'pill',
  text: 'continue_with'
});
```

---

## 5. Checklist for Campus Notes (`com.allcollegenotes.app`)

- **Website Origin:** `https://all-colege-notes.vercel.app`
- **Android Package Name:** `com.allcollegenotes.app`
- **Release Keystore SHA-1:** `F3:EA:D5:E0:D7:CA:89:49:8E:FC:53:E6:09:2C:3C:50:C1:19:F4:D9`
- **Release Keystore SHA-256:** `E3:E4:E9:6F:63:E4:C7:E4:C4:38:D5:96:EA:57:89:AF:D8:58:21:2C:B4:9C:9B:D1:D5:8B:D8:24:DD:62:C2:6A`
