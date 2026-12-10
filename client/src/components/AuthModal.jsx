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
  loginAdminWithServer,
  logoutAllSessions
} from '../utils/cloudSync';

export default function AuthModal({
  isOpen,
  onClose,
  currentUser,
  aiQuota,
  turnstileSiteKey = '',
  googleClientId = '',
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

  if (!isOpen) return null;

  const isSignedIn = Boolean(currentUser && currentUser.username && currentUser.username !== 'Student');
  const activeTabIdx = mode === 'login' ? 0 : mode === 'register' ? 1 : 2;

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

              {googleClientId && (mode === 'login' || mode === 'register') && (
                <div style={{ marginBottom: '14px' }}>
                  <div
                    ref={googleBtnRef}
                    style={{ display: 'flex', justifyContent: 'center', minHeight: '42px' }}
                  />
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
