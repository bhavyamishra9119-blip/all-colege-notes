import React, { useEffect, useRef, useState } from 'react';
import { X, ShieldCheck, UserCheck, UserPlus, Crown, LogOut, Sparkles, Lock } from 'lucide-react';
import {
  loginStudentAccount,
  registerStudentAccount,
  loginAdminWithServer,
  logoutAllSessions
} from '../utils/cloudSync';

export default function AuthModal({
  isOpen,
  onClose,
  currentUser,
  aiQuota,
  turnstileSiteKey = '',
  initialTab = 'login',
  reasonMessage = '',
  onAuthSuccess,
  onLogout
}) {
  const [mode, setMode] = useState(initialTab); // 'login' | 'register' | 'admin'
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [adminPasscode, setAdminPasscode] = useState('');
  const [turnstileToken, setTurnstileToken] = useState('');
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const turnstileRef = useRef(null);
  const turnstileWidgetIdRef = useRef(null);

  useEffect(() => {
    if (isOpen) {
      setMode(initialTab || 'login');
      setErrorMsg('');
    }
  }, [isOpen, initialTab]);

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

  return (
    <div className="ai-diagram-modal-backdrop" onClick={onClose} style={{ zIndex: 10050 }}>
      <div className="glass-panel ai-auth-modal" onClick={(e) => e.stopPropagation()}>
        <div className="ai-auth-header">
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <ShieldCheck size={18} color="#00f0ff" />
            <h3 style={{ margin: 0, fontSize: '1.05rem', color: 'var(--text-main)' }}>
              {isSignedIn ? 'Student Account & AI Quota' : 'Sign In to Bhavya AI Studio'}
            </h3>
          </div>
          <button type="button" className="btn-outline" onClick={onClose} style={{ padding: '4px 8px' }}>
            <X size={16} />
          </button>
        </div>

        <p className="ai-auth-sub">
          Static notes, PYQs & lab manuals are always open free. Student sign-in stops bot abuse, unlocks{' '}
          <strong>15 free AI notes/day</strong>, and syncs Saved Notes across Web & Android.
        </p>

        {reasonMessage && (
          <div className="ai-auth-notice">
            <Lock size={14} />
            <span>{reasonMessage}</span>
          </div>
        )}

        {isSignedIn ? (
          <div className="ai-auth-profile-card">
            <div className="ai-auth-profile-top">
              <div>
                <div style={{ fontSize: '0.98rem', fontWeight: 800, color: '#f8fafc' }}>
                  @{currentUser.username}
                </div>
                <div style={{ fontSize: '0.76rem', color: currentUser.isSuperAdmin ? '#fbbf24' : '#67e8f9', marginTop: '2px' }}>
                  {currentUser.isSuperAdmin ? '👑 Super Admin' : '🎓 Verified Student'}
                </div>
              </div>
              <button type="button" className="btn-outline ai-icon-btn" onClick={handleSignOut}>
                <LogOut size={14} />
                <span>Sign Out</span>
              </button>
            </div>

            {aiQuota && (
              <div className="ai-auth-quota-box">
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.78rem', marginBottom: '6px' }}>
                  <span style={{ color: '#cbd5e1' }}>Today&apos;s Free AI Quota</span>
                  <strong style={{ color: aiQuota.remaining > 0 ? '#34d399' : '#f87171' }}>
                    {aiQuota.remaining} / {aiQuota.limit} remaining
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
        ) : (
          <>
            <div className="ai-auth-tabs">
              <button
                type="button"
                className={mode === 'login' ? 'active' : ''}
                onClick={() => { setMode('login'); setErrorMsg(''); }}
              >
                <UserCheck size={14} /> Sign In
              </button>
              <button
                type="button"
                className={mode === 'register' ? 'active' : ''}
                onClick={() => { setMode('register'); setErrorMsg(''); }}
              >
                <UserPlus size={14} /> Create Account
              </button>
              <button
                type="button"
                className={mode === 'admin' ? 'active' : ''}
                onClick={() => { setMode('admin'); setErrorMsg(''); }}
              >
                <Crown size={14} /> Admin
              </button>
            </div>

            {errorMsg && <div className="ai-error-banner">{errorMsg}</div>}

            {mode === 'login' && (
              <form onSubmit={handleStudentLogin} className="ai-settings-fields">
                <label>
                  <span>Username</span>
                  <input
                    type="text"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    placeholder="e.g. rohit_ece26"
                    autoComplete="username"
                    required
                  />
                </label>
                <label>
                  <span>Password</span>
                  <input
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Enter password"
                    autoComplete="current-password"
                    required
                  />
                </label>
                <button type="submit" className="ai-primary-btn" disabled={loading}>
                  <Sparkles size={15} /> {loading ? 'Signing In...' : 'Sign In & Unlock AI Studio'}
                </button>
              </form>
            )}

            {mode === 'register' && (
              <form onSubmit={handleStudentRegister} className="ai-settings-fields">
                <label>
                  <span>Choose Username (3–32 chars)</span>
                  <input
                    type="text"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    placeholder="e.g. ananya_cse"
                    autoComplete="username"
                    required
                  />
                </label>
                <label>
                  <span>College / Personal Email (optional)</span>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="name@college.edu"
                    autoComplete="email"
                  />
                </label>
                <label>
                  <span>Password (min 6 characters)</span>
                  <input
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="At least 6 characters"
                    autoComplete="new-password"
                    required
                  />
                </label>
                {turnstileSiteKey && (
                  <div ref={turnstileRef} style={{ marginTop: '4px' }} />
                )}
                <button type="submit" className="ai-primary-btn" disabled={loading}>
                  <UserPlus size={15} /> {loading ? 'Creating Account...' : 'Create Free Student Account'}
                </button>
              </form>
            )}

            {mode === 'admin' && (
              <form onSubmit={handleAdminLogin} className="ai-settings-fields">
                <label>
                  <span>Admin Access Passcode</span>
                  <input
                    type="password"
                    value={adminPasscode}
                    onChange={(e) => setAdminPasscode(e.target.value)}
                    placeholder="Enter Super Admin access code"
                    required
                  />
                </label>
                <button type="submit" className="ai-primary-btn" disabled={loading}>
                  <Crown size={15} /> {loading ? 'Verifying...' : 'Unlock Super Admin Mode'}
                </button>
              </form>
            )}
          </>
        )}
      </div>
    </div>
  );
}
