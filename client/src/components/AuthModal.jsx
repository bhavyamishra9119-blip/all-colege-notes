import React, { useEffect, useRef, useState } from 'react';
import {
  X,
  ShieldCheck,
  UserCheck,
  UserPlus,
  Crown,
  LogOut,
  Sparkles,
  Lock,
  Eye,
  EyeOff,
  ArrowRight,
  User,
  Mail,
  KeyRound,
  Cpu,
  Cloud,
  Pencil,
  Check
} from 'lucide-react';
import {
  loginStudentAccount,
  registerStudentAccount,
  loginWithGoogleCredential,
  updateStudentUsername,
  getOAuthStartUrl,
  setUserToken,
  VERCEL_PROD_ORIGIN,
  loginAdminWithServer,
  logoutAllSessions
} from '../utils/cloudSync';

const SOCIAL_OAUTH_META = [
  {
    id: 'github',
    label: 'GitHub',
    svg: (
      <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M12 0C5.37 0 0 5.37 0 12c0 5.3 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61-.546-1.385-1.335-1.755-1.335-1.755-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 21.795 24 17.295 24 12c0-6.63-5.37-12-12-12z" />
      </svg>
    )
  },
  {
    id: 'microsoft',
    label: 'Microsoft',
    svg: (
      <svg width="14" height="14" viewBox="0 0 21 21" aria-hidden="true">
        <rect x="1" y="1" width="9" height="9" fill="#f25022" />
        <rect x="11" y="1" width="9" height="9" fill="#7fba00" />
        <rect x="1" y="11" width="9" height="9" fill="#00a4ef" />
        <rect x="11" y="11" width="9" height="9" fill="#ffb900" />
      </svg>
    )
  },
  {
    id: 'discord',
    label: 'Discord',
    svg: (
      <svg width="15" height="15" viewBox="0 0 24 24" fill="#818cf8" aria-hidden="true">
        <path d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0 .031.057 19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028c.462-.63.874-1.295 1.226-1.994a.076.076 0 0 0-.041-.106 13.107 13.107 0 0 1-1.872-.892.077.077 0 0 1-.008-.128 10.2 10.2 0 0 0 .372-.292.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127 12.299 12.299 0 0 1-1.873.892.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.839 19.839 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.03z" />
      </svg>
    )
  },
  {
    id: 'linkedin',
    label: 'LinkedIn',
    svg: (
      <svg width="14" height="14" viewBox="0 0 24 24" fill="#38bdf8" aria-hidden="true">
        <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
      </svg>
    )
  },
  {
    id: 'facebook',
    label: 'Facebook',
    svg: (
      <svg width="14" height="14" viewBox="0 0 24 24" fill="#60a5fa" aria-hidden="true">
        <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
      </svg>
    )
  }
];

export default function AuthModal({
  isOpen,
  onClose,
  currentUser,
  aiQuota,
  turnstileSiteKey = '',
  googleClientId = '',
  enabledOAuthProviders = [],
  initialTab = 'login',
  reasonMessage = '',
  onAuthSuccess,
  onLogout
}) {
  const [mode, setMode] = useState(initialTab); // 'login' | 'register' | 'admin'
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [adminPasscode, setAdminPasscode] = useState('');
  const [showAdminPass, setShowAdminPass] = useState(false);
  const [turnstileToken, setTurnstileToken] = useState('');
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [editingUsername, setEditingUsername] = useState(false);
  const [newUsernameInput, setNewUsernameInput] = useState('');
  const [usernameSuccessMsg, setUsernameSuccessMsg] = useState('');
  const [pointerPos, setPointerPos] = useState({ x: 50, y: 50 });

  const turnstileRef = useRef(null);
  const turnstileWidgetIdRef = useRef(null);
  const googleBtnRef = useRef(null);

  useEffect(() => {
    if (isOpen) {
      setMode(initialTab || 'login');
      setErrorMsg('');
      setUsernameSuccessMsg('');
      setEditingUsername(false);
      setNewUsernameInput(currentUser?.username || '');
      setShowPassword(false);
      setShowAdminPass(false);
    }
  }, [isOpen, initialTab, currentUser?.username]);

  // Dynamically load & render Google Sign-In ONLY if GOOGLE_CLIENT_ID is configured on backend
  useEffect(() => {
    if (!isOpen || !googleClientId || !googleBtnRef.current) return;
    if (mode !== 'login' && mode !== 'register') return;
    const isSignedInNow = Boolean(currentUser && currentUser.username && currentUser.username !== 'Student');
    if (isSignedInNow) return;

    const initGoogleButton = () => {
      if (!window.google?.accounts?.id || !googleBtnRef.current) return;
      try {
        window.google.accounts.id.initialize({
          client_id: googleClientId,
          callback: async (response) => {
            if (!response?.credential) return;
            setLoading(true);
            setErrorMsg('');
            try {
              const data = await loginWithGoogleCredential(response.credential);
              onAuthSuccess?.(data.user, data.quota || null);
              onClose();
            } catch (err) {
              setErrorMsg(err?.message || 'Google Sign-In failed.');
            } finally {
              setLoading(false);
            }
          }
        });
        googleBtnRef.current.innerHTML = '';
        window.google.accounts.id.renderButton(googleBtnRef.current, {
          theme: 'filled_black',
          size: 'large',
          shape: 'pill',
          text: 'continue_with',
          width: Math.min(340, googleBtnRef.current.offsetWidth || 320)
        });
      } catch {}
    };

    if (window.google?.accounts?.id) {
      initGoogleButton();
      return;
    }

    const gScriptId = 'google-gsi-client';
    let script = document.getElementById(gScriptId);
    if (!script) {
      script = document.createElement('script');
      script.id = gScriptId;
      script.src = 'https://accounts.google.com/gsi/client';
      script.async = true;
      script.defer = true;
      script.onload = initGoogleButton;
      document.head.appendChild(script);
    } else {
      script.addEventListener('load', initGoogleButton);
      return () => script.removeEventListener('load', initGoogleButton);
    }
  }, [isOpen, mode, googleClientId, currentUser, onAuthSuccess, onClose]);

  // Dynamically load & render Cloudflare Turnstile ONLY if site key is configured on backend
  useEffect(() => {
    if (!isOpen || mode !== 'register' || !turnstileSiteKey || !turnstileRef.current) return;

    const renderWidget = () => {
      if (!window.turnstile || !turnstileRef.current) return;
      try {
        if (turnstileWidgetIdRef.current !== null) {
          window.turnstile.remove(turnstileWidgetIdRef.current);
        }
        turnstileWidgetIdRef.current = window.turnstile.render(turnstileRef.current, {
          sitekey: turnstileSiteKey,
          theme: 'dark',
          callback: (tok) => setTurnstileToken(tok),
          'expired-callback': () => setTurnstileToken('')
        });
      } catch {}
    };

    if (window.turnstile) {
      renderWidget();
      return;
    }

    const scriptId = 'cf-turnstile-script';
    let script = document.getElementById(scriptId);
    if (!script) {
      script = document.createElement('script');
      script.id = scriptId;
      script.src = 'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit';
      script.async = true;
      script.defer = true;
      script.onload = renderWidget;
      document.head.appendChild(script);
    } else {
      script.addEventListener('load', renderWidget);
    }
  }, [isOpen, mode, turnstileSiteKey]);

  // Listen for OAuth popup completion messages from /api/auth/oauth/:provider/callback
  useEffect(() => {
    if (!isOpen) return;
    const onMessage = (event) => {
      if (event.origin !== VERCEL_PROD_ORIGIN && event.origin !== window.location.origin) return;
      if (event.data?.type === 'CAMPUS_OAUTH_SUCCESS' && event.data?.token) {
        setUserToken(event.data.token, event.data.user);
        onAuthSuccess?.(event.data.user, event.data.quota || null);
        setLoading(false);
        onClose();
      } else if (event.data?.type === 'CAMPUS_OAUTH_ERROR') {
        setLoading(false);
        setErrorMsg(event.data.error || 'Social sign-in failed.');
      }
    };
    window.addEventListener('message', onMessage);
    return () => window.removeEventListener('message', onMessage);
  }, [isOpen, onAuthSuccess, onClose]);

  if (!isOpen) return null;

  const isSignedIn = Boolean(currentUser && currentUser.username && currentUser.username !== 'Student');
  const activeTabIdx = mode === 'login' ? 0 : mode === 'register' ? 1 : 2;
  const activeSocialProviders = SOCIAL_OAUTH_META.filter((p) => enabledOAuthProviders.includes(p.id));
  const hasAnySocialAuth = Boolean(googleClientId) || activeSocialProviders.length > 0;

  const handleOAuthPopup = (providerId) => {
    const startUrl = getOAuthStartUrl(providerId);
    const width = 520;
    const height = 640;
    const left = Math.round(window.screenX + (window.outerWidth - width) / 2);
    const top = Math.round(window.screenY + (window.outerHeight - height) / 2);
    const popup = window.open(
      startUrl,
      `campus_oauth_${providerId}`,
      `width=${width},height=${height},left=${left},top=${top},resizable=yes,scrollbars=yes`
    );
    if (!popup) {
      window.location.href = startUrl;
    }
  };

  const passwordStrength = (() => {
    if (!password) return 0;
    let score = 0;
    if (password.length >= 6) score += 1;
    if (password.length >= 10) score += 1;
    if (/[A-Z]/.test(password) && /[0-9!@#$%^&*]/.test(password)) score += 1;
    return score;
  })();

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = Math.round(((e.clientX - rect.left) / Math.max(1, rect.width)) * 100);
    const y = Math.round(((e.clientY - rect.top) / Math.max(1, rect.height)) * 100);
    setPointerPos({ x, y });
  };

  const handleStudentLogin = async (e) => {
    e.preventDefault();
    if (!username.trim() || !password) return;
    setLoading(true);
    setErrorMsg('');
    try {
      const data = await loginStudentAccount({ username: username.trim(), password });
      onAuthSuccess?.(data.user, data.quota || null);
      onClose();
    } catch (err) {
      setErrorMsg(err?.message || 'Sign in failed.');
    } finally {
      setLoading(false);
    }
  };

  const handleStudentRegister = async (e) => {
    e.preventDefault();
    if (!username.trim() || password.length < 6) {
      setErrorMsg('Choose a username (3+ chars) and password (6+ chars).');
      return;
    }
    if (turnstileSiteKey && !turnstileToken) {
      setErrorMsg('Please complete the verification check first.');
      return;
    }
    setLoading(true);
    setErrorMsg('');
    try {
      const data = await registerStudentAccount({
        username: username.trim(),
        email: email.trim(),
        password,
        turnstileToken
      });
      onAuthSuccess?.(data.user, data.quota || null);
      onClose();
    } catch (err) {
      setErrorMsg(err?.message || 'Registration failed.');
    } finally {
      setLoading(false);
    }
  };

  const handleAdminLogin = async (e) => {
    e.preventDefault();
    if (!adminPasscode.trim()) return;
    setLoading(true);
    setErrorMsg('');
    try {
      const adminUser = await loginAdminWithServer(adminPasscode.trim());
      try {
        localStorage.setItem('college_notes_admin_session', JSON.stringify(adminUser));
      } catch {}
      onAuthSuccess?.(adminUser, { used: 0, limit: 60, remaining: 60 });
      onClose();
    } catch (err) {
      setErrorMsg(err?.message || 'Incorrect admin passcode.');
    } finally {
      setLoading(false);
    }
  };

  const handleSignOut = () => {
    logoutAllSessions();
    onLogout?.();
    onClose();
  };

  const handleSaveUsername = async (e) => {
    e.preventDefault();
    const cleaned = newUsernameInput.trim();
    if (!/^[a-zA-Z0-9_ .-]{3,32}$/.test(cleaned)) {
      setErrorMsg('Username must be 3–32 characters (letters, numbers, spaces, _, . or -).');
      return;
    }
    setLoading(true);
    setErrorMsg('');
    setUsernameSuccessMsg('');
    try {
      const data = await updateStudentUsername(cleaned);
      onAuthSuccess?.(data.user, data.quota || aiQuota || null);
      setEditingUsername(false);
      setUsernameSuccessMsg('Username updated!');
    } catch (err) {
      setErrorMsg(err?.message || 'Could not update username.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-stage-backdrop" onClick={onClose}>
      <div
        className="auth-kaleido-shell"
        onClick={(e) => e.stopPropagation()}
        onMouseMove={handleMouseMove}
        style={{ '--mx': `${pointerPos.x}%`, '--my': `${pointerPos.y}%` }}
      >
        {/* Animated liquid aurora background layers */}
        <div className="auth-aurora-bg" aria-hidden="true">
          <div className="auth-blob blob-cyan" />
          <div className="auth-blob blob-purple" />
          <div className="auth-blob blob-coral" />
          <div className="auth-spotlight" />
          <div className="auth-grid-overlay" />
        </div>

        <button
          type="button"
          className="auth-floating-close"
          onClick={onClose}
          aria-label="Close sign in dialog"
        >
          <X size={17} />
        </button>

        {/* Left Kaleido-Inspired Editorial Brand Showcase */}
        <div className="auth-showcase-col">
          <div className="auth-brand-pill">
            <Sparkles size={14} />
            <span>BHAVYA AI ECOSYSTEM</span>
          </div>

          <h2 className="auth-hero-headline">
            Every formula, diagram &amp; AI note you need, in one place.
          </h2>
          <p className="auth-hero-copy">
            Static notes, PYQs &amp; labs stay 100% open forever. Signing in protects shared AI
            capacity from bots and unlocks your personal cloud workspace.
          </p>

          <div className="auth-feature-pills">
            <div className="auth-feature-chip">
              <Cpu size={14} color="#38bdf8" />
              <span>15 Free AI Notes / Day</span>
            </div>
            <div className="auth-feature-chip">
              <Cloud size={14} color="#a78bfa" />
              <span>Cross-Device Sync</span>
            </div>
            <div className="auth-feature-chip">
              <ShieldCheck size={14} color="#34d399" />
              <span>Anti-Bot Protected</span>
            </div>
          </div>
        </div>

        {/* Right Interactive Frosted-Glass Login Card */}
        <div className="auth-glass-card">
          {isSignedIn ? (
            <div className="auth-form-anim" key="profile">
              <div className="auth-card-head">
                <h2>Welcome back</h2>
                <p>Active verified session on All College Notes</p>
              </div>

              <div className="ai-auth-profile-card">
                <div className="ai-auth-profile-top">
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
                      <div style={{ fontSize: '1.05rem', fontWeight: 800, color: '#ffffff', wordBreak: 'break-word' }}>
                        @{currentUser.username}
                      </div>
                      {!currentUser.isSuperAdmin && !editingUsername && (
                        <button
                          type="button"
                          onClick={() => {
                            setNewUsernameInput(currentUser.username || '');
                            setEditingUsername(true);
                            setErrorMsg('');
                            setUsernameSuccessMsg('');
                          }}
                          title="Change username"
                          style={{
                            display: 'inline-flex',
                            alignItems: 'center',
                            gap: '4px',
                            background: 'rgba(56, 189, 248, 0.14)',
                            border: '1px solid rgba(56, 189, 248, 0.35)',
                            color: '#38bdf8',
                            borderRadius: '6px',
                            padding: '3px 8px',
                            fontSize: '0.72rem',
                            fontWeight: 600,
                            cursor: 'pointer'
                          }}
                        >
                          <Pencil size={11} />
                          <span>Edit</span>
                        </button>
                      )}
                    </div>
                    <div style={{ fontSize: '0.78rem', color: currentUser.isSuperAdmin ? '#fde047' : '#67e8f9', marginTop: '3px' }}>
                      {currentUser.isSuperAdmin ? '👑 Super Admin Access' : '🎓 Verified Student'}
                    </div>
                  </div>
                  <button type="button" className="auth-signout-btn" onClick={handleSignOut}>
                    <LogOut size={14} />
                    <span>Sign Out</span>
                  </button>
                </div>

                {editingUsername && !currentUser.isSuperAdmin && (
                  <form onSubmit={handleSaveUsername} style={{ marginTop: '12px', display: 'flex', gap: '8px', alignItems: 'center', flexWrap: 'wrap' }}>
                    <input
                      type="text"
                      value={newUsernameInput}
                      onChange={(e) => setNewUsernameInput(e.target.value)}
                      placeholder="New username (3–32 chars)"
                      minLength={3}
                      maxLength={32}
                      required
                      autoFocus
                      style={{
                        flex: '1 1 160px',
                        minWidth: 0,
                        background: 'rgba(7, 9, 14, 0.75)',
                        border: '1px solid rgba(56, 189, 248, 0.4)',
                        borderRadius: '8px',
                        padding: '8px 10px',
                        color: '#f8fafc',
                        fontSize: '0.85rem',
                        outline: 'none'
                      }}
                    />
                    <button
                      type="submit"
                      disabled={loading}
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '4px',
                        background: '#00f0ff',
                        color: '#07090e',
                        border: 'none',
                        borderRadius: '8px',
                        padding: '8px 12px',
                        fontSize: '0.8rem',
                        fontWeight: 700,
                        cursor: loading ? 'wait' : 'pointer'
                      }}
                    >
                      <Check size={14} />
                      <span>{loading ? 'Saving...' : 'Save'}</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => { setEditingUsername(false); setErrorMsg(''); }}
                      style={{
                        background: 'rgba(255,255,255,0.06)',
                        color: '#cbd5e1',
                        border: '1px solid rgba(255,255,255,0.14)',
                        borderRadius: '8px',
                        padding: '8px 10px',
                        fontSize: '0.8rem',
                        cursor: 'pointer'
                      }}
                    >
                      Cancel
                    </button>
                  </form>
                )}

                {errorMsg && <div className="auth-error-shake" style={{ marginTop: '10px', marginBottom: 0 }}>{errorMsg}</div>}
                {usernameSuccessMsg && (
                  <div style={{ marginTop: '10px', fontSize: '0.78rem', color: '#6ee7b7', fontWeight: 600 }}>
                    ✅ {usernameSuccessMsg}
                  </div>
                )}

                {aiQuota && (
                  <div className="ai-auth-quota-box">
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.78rem', marginBottom: '6px' }}>
                      <span style={{ color: 'rgba(255,255,255,0.78)' }}>Daily Free AI Quota</span>
                      <strong style={{ color: aiQuota.remaining > 0 ? '#6ee7b7' : '#fca5a5' }}>
                        {aiQuota.remaining} / {aiQuota.limit} left
                      </strong>
                    </div>
                    <div className="ai-auth-quota-track">
                      <div
                        className="ai-auth-quota-fill"
                        style={{ width: `${Math.max(0, Math.min(100, (aiQuota.remaining / Math.max(1, aiQuota.limit)) * 100))}%` }}
                      />
                    </div>
                  </div>
                )}
              </div>
            </div>
          ) : (
            <>
              <div className="auth-card-head">
                <h2>
                  {mode === 'login' ? 'Sign in' : mode === 'register' ? 'Create account' : 'Admin access'}
                </h2>
                <p>
                  {mode === 'login'
                    ? 'Good to see you again.'
                    : mode === 'register'
                      ? 'Start building verified notes in seconds.'
                      : 'Verify Super Admin passcode.'}
                </p>
              </div>

              {reasonMessage && (
                <div className="ai-auth-notice">
                  <Lock size={14} style={{ flexShrink: 0, marginTop: '2px' }} />
                  <span>{reasonMessage}</span>
                </div>
              )}

              {/* Sliding Animated Mode Switcher */}
              <div className="auth-sliding-tabs">
                <div
                  className="auth-tab-slider"
                  style={{ transform: `translateX(${activeTabIdx * 100}%)` }}
                />
                <button
                  type="button"
                  className={mode === 'login' ? 'active' : ''}
                  onClick={() => { setMode('login'); setErrorMsg(''); }}
                >
                  <UserCheck size={13} /> Sign In
                </button>
                <button
                  type="button"
                  className={mode === 'register' ? 'active' : ''}
                  onClick={() => { setMode('register'); setErrorMsg(''); }}
                >
                  <UserPlus size={13} /> Register
                </button>
                <button
                  type="button"
                  className={mode === 'admin' ? 'active' : ''}
                  onClick={() => { setMode('admin'); setErrorMsg(''); }}
                >
                  <Crown size={13} /> Admin
                </button>
              </div>

              {errorMsg && <div className="auth-error-shake">{errorMsg}</div>}

              {hasAnySocialAuth && (mode === 'login' || mode === 'register') && (
                <div style={{ marginBottom: '14px' }}>
                  {googleClientId && (
                    <div
                      ref={googleBtnRef}
                      style={{ display: 'flex', justifyContent: 'center', minHeight: '42px', marginBottom: activeSocialProviders.length ? '8px' : 0 }}
                    />
                  )}
                  {activeSocialProviders.length > 0 && (
                    <div
                      style={{
                        display: 'grid',
                        gridTemplateColumns: activeSocialProviders.length === 1 ? '1fr' : 'repeat(auto-fit, minmax(112px, 1fr))',
                        gap: '8px'
                      }}
                    >
                      {activeSocialProviders.map((provider) => (
                        <button
                          key={provider.id}
                          type="button"
                          onClick={() => handleOAuthPopup(provider.id)}
                          disabled={loading}
                          style={{
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            gap: '7px',
                            padding: '9px 10px',
                            borderRadius: '999px',
                            background: 'rgba(255, 255, 255, 0.06)',
                            border: '1px solid rgba(255, 255, 255, 0.14)',
                            color: '#f8fafc',
                            fontSize: '0.8rem',
                            fontWeight: 600,
                            cursor: loading ? 'wait' : 'pointer',
                            transition: 'background 0.18s ease, border-color 0.18s ease'
                          }}
                        >
                          {provider.svg}
                          <span>{provider.label}</span>
                        </button>
                      ))}
                    </div>
                  )}
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '10px',
                      margin: '12px 0 4px',
                      color: '#64748b',
                      fontSize: '0.72rem',
                      textTransform: 'uppercase',
                      letterSpacing: '0.08em'
                    }}
                  >
                    <span style={{ flex: 1, height: '1px', background: 'rgba(255,255,255,0.08)' }} />
                    <span>or use account</span>
                    <span style={{ flex: 1, height: '1px', background: 'rgba(255,255,255,0.08)' }} />
                  </div>
                </div>
              )}

              {mode === 'login' && (
                <form onSubmit={handleStudentLogin} className="auth-form-anim" key="login">
                  <div className="auth-field">
                    <label htmlFor="auth-login-user">Username</label>
                    <div className="auth-input-wrap">
                      <User size={15} className="auth-input-icon" />
                      <input
                        id="auth-login-user"
                        type="text"
                        value={username}
                        onChange={(e) => setUsername(e.target.value)}
                        placeholder="e.g. rohit_ece26"
                        autoComplete="username"
                        required
                      />
                    </div>
                  </div>

                  <div className="auth-field">
                    <label htmlFor="auth-login-pass">Password</label>
                    <div className="auth-input-wrap">
                      <Lock size={15} className="auth-input-icon" />
                      <input
                        id="auth-login-pass"
                        type={showPassword ? 'text' : 'password'}
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        placeholder="••••••••"
                        autoComplete="current-password"
                        required
                      />
                      <button
                        type="button"
                        className="auth-eye-btn"
                        onClick={() => setShowPassword((s) => !s)}
                        aria-label={showPassword ? 'Hide password' : 'Show password'}
                      >
                        {showPassword ? <EyeOff size={15} /> : <Eye size={15} />}
                      </button>
                    </div>
                  </div>

                  <button type="submit" className="auth-cta-btn" disabled={loading}>
                    <span>{loading ? 'Signing in...' : 'Sign in'}</span>
                    <ArrowRight size={16} className="auth-cta-arrow" />
                  </button>

                  <div className="auth-switch-foot">
                    New here?{' '}
                    <button type="button" onClick={() => { setMode('register'); setErrorMsg(''); }}>
                      Create an account
                    </button>
                  </div>
                </form>
              )}

              {mode === 'register' && (
                <form onSubmit={handleStudentRegister} className="auth-form-anim" key="register">
                  <div className="auth-field">
                    <label htmlFor="auth-reg-user">Username (3–32 chars)</label>
                    <div className="auth-input-wrap">
                      <User size={15} className="auth-input-icon" />
                      <input
                        id="auth-reg-user"
                        type="text"
                        value={username}
                        onChange={(e) => setUsername(e.target.value)}
                        placeholder="e.g. ananya_cse"
                        autoComplete="username"
                        required
                      />
                    </div>
                  </div>

                  <div className="auth-field">
                    <label htmlFor="auth-reg-email">College Email (optional)</label>
                    <div className="auth-input-wrap">
                      <Mail size={15} className="auth-input-icon" />
                      <input
                        id="auth-reg-email"
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="you@college.edu"
                        autoComplete="email"
                      />
                    </div>
                  </div>

                  <div className="auth-field">
                    <label htmlFor="auth-reg-pass">Password (min 6 chars)</label>
                    <div className="auth-input-wrap">
                      <Lock size={15} className="auth-input-icon" />
                      <input
                        id="auth-reg-pass"
                        type={showPassword ? 'text' : 'password'}
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        placeholder="At least 6 characters"
                        autoComplete="new-password"
                        required
                      />
                      <button
                        type="button"
                        className="auth-eye-btn"
                        onClick={() => setShowPassword((s) => !s)}
                        aria-label={showPassword ? 'Hide password' : 'Show password'}
                      >
                        {showPassword ? <EyeOff size={15} /> : <Eye size={15} />}
                      </button>
                    </div>
                    {password && (
                      <div className="auth-pw-meter">
                        <div className={`bar ${passwordStrength >= 1 ? 's1' : ''}`} />
                        <div className={`bar ${passwordStrength >= 2 ? 's2' : ''}`} />
                        <div className={`bar ${passwordStrength >= 3 ? 's3' : ''}`} />
                      </div>
                    )}
                  </div>

                  {turnstileSiteKey && <div ref={turnstileRef} style={{ marginTop: '2px' }} />}

                  <button type="submit" className="auth-cta-btn" disabled={loading}>
                    <span>{loading ? 'Creating account...' : 'Create free account'}</span>
                    <ArrowRight size={16} className="auth-cta-arrow" />
                  </button>

                  <div className="auth-switch-foot">
                    Already have an account?{' '}
                    <button type="button" onClick={() => { setMode('login'); setErrorMsg(''); }}>
                      Sign in
                    </button>
                  </div>
                </form>
              )}

              {mode === 'admin' && (
                <form onSubmit={handleAdminLogin} className="auth-form-anim" key="admin">
                  <div className="auth-field">
                    <label htmlFor="auth-admin-pass">Super Admin Access Code</label>
                    <div className="auth-input-wrap">
                      <KeyRound size={15} className="auth-input-icon" />
                      <input
                        id="auth-admin-pass"
                        type={showAdminPass ? 'text' : 'password'}
                        value={adminPasscode}
                        onChange={(e) => setAdminPasscode(e.target.value)}
                        placeholder="Enter admin passcode"
                        required
                      />
                      <button
                        type="button"
                        className="auth-eye-btn"
                        onClick={() => setShowAdminPass((s) => !s)}
                        aria-label={showAdminPass ? 'Hide passcode' : 'Show passcode'}
                      >
                        {showAdminPass ? <EyeOff size={15} /> : <Eye size={15} />}
                      </button>
                    </div>
                  </div>

                  <button type="submit" className="auth-cta-btn" disabled={loading}>
                    <span>{loading ? 'Verifying...' : 'Unlock Super Admin'}</span>
                    <ArrowRight size={16} className="auth-cta-arrow" />
                  </button>
                </form>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
}
