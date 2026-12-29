/* =========================================================================
   MAIN APP ROUTER & LAYOUT CONTAINER (App.jsx)
   =========================================================================
   EDIT THIS FILE to:
   1. Change default opening tab (`activeTab` state, defaults to 'subjects-notes')
   2. Map or add tabs in `renderActiveSection()`
   3. Edit page headers & breadcrumbs in `getSectionTitle()`
   4. Customize top navbar quick-action buttons (e.g. "Download Notes")
   ========================================================================= */

import React, { useState, useEffect, useRef } from 'react';
import Sidebar from './components/Sidebar';
import NowShowing from './components/NowShowing';
import ProgramSwitcher from './components/ProgramSwitcher';
const SensoryLab = React.lazy(() => import('./components/SensoryLab'));
const ExamRevision = React.lazy(() => import('./components/ExamRevision'));
const ExpectedQuestionPapers = React.lazy(() => import('./components/ExpectedQuestionPapers'));
const LabManuals = React.lazy(() => import('./components/LabManuals'));
const SuperAdminPanel = React.lazy(() => import('./components/SuperAdminPanel'));
const QuickSearchPalette = React.lazy(() => import('./components/QuickSearchPalette'));
const DownloadApp = React.lazy(() => import('./components/DownloadApp'));
const AINotesStudio = React.lazy(() => import('./components/AINotesStudio'));
const Assignments = React.lazy(() => import('./components/Assignments'));
import { initialSubjects } from './data/mockData';
import { Menu, ChevronLeft, ChevronRight, BookOpen, Sparkles, Code2, ClipboardCheck, Search, Crown, ArrowUp, Smartphone, Bot, UserCheck } from 'lucide-react';
import { App as CapApp } from '@capacitor/app';
import { Capacitor } from '@capacitor/core';
import AuthModal from './components/AuthModal';
import {
  pullCloudControls,
  authBroadcastChannel,
  getApiUrl,
  setUserToken,
  loginAdminWithServer,
  verifyAdminSessionWithServer,
  fetchCurrentAuthSession,
  getSavedUserSession,
  clearAdminToken
} from './utils/cloudSync';
import { recordVisit } from './utils/visitorTracker';
import './App.css';

export default function App() {
  /* -----------------------------------------------------------------------
     0. USER CONTEXT: OPEN ACCESS (NO LOGIN REQUIRED)
     All students access notes freely without any login barriers.
     ----------------------------------------------------------------------- */
  const [currentUser, setCurrentUser] = useState(() => {
    try {
      const savedAdmin = localStorage.getItem('college_notes_admin_session');
      if (savedAdmin) return JSON.parse(savedAdmin);
    } catch (e) {}
    const savedStudent = getSavedUserSession();
    if (savedStudent) return savedStudent;
    return { username: 'Student', role: 'student', isSuperAdmin: false };
  });

  const [aiQuota, setAiQuota] = useState(null);
  const [turnstileSiteKey, setTurnstileSiteKey] = useState('');
  const [googleClientId, setGoogleClientId] = useState('');
  const [enabledOAuthProviders, setEnabledOAuthProviders] = useState([]);
  const [apkUpdateInfo, setApkUpdateInfo] = useState(null);
  const [authModalState, setAuthModalState] = useState({ open: false, tab: 'login', reason: '' });
  const [adminUnlockModal, setAdminUnlockModal] = useState({ open: false, password: '', error: '', loading: false });
  const adminTapRef = useRef({ count: 0, timer: null });

  const openAuthModal = (reason = '', tab = 'login') => {
    setAuthModalState({ open: true, tab, reason: typeof reason === 'string' ? reason : '' });
  };

  const triggerAdminToggle = () => {
    if (currentUser?.isSuperAdmin) {
      const resetUser = { username: 'Student', role: 'student', isSuperAdmin: false };
      setCurrentUser(resetUser);
      localStorage.removeItem('college_notes_admin_session');
      clearAdminToken();
      alert('Switched back to Normal Student Mode');
    } else {
      setAdminUnlockModal({ open: true, password: '', error: '', loading: false });
    }
  };

  const handleFooterSecretTap = () => {
    adminTapRef.current.count += 1;
    clearTimeout(adminTapRef.current.timer);
    if (adminTapRef.current.count >= 5) {
      adminTapRef.current.count = 0;
      triggerAdminToggle();
      return;
    }
    adminTapRef.current.timer = setTimeout(() => {
      adminTapRef.current.count = 0;
    }, 1500);
  };

  const handleAdminUnlockSubmit = async (e) => {
    e.preventDefault();
    if (!adminUnlockModal.password.trim() || adminUnlockModal.loading) return;
    setAdminUnlockModal((p) => ({ ...p, loading: true, error: '' }));
    try {
      const verifiedUser = await loginAdminWithServer(adminUnlockModal.password.trim());
      const adminUser = verifiedUser || { username: 'Bhavya Mishra', role: 'superadmin', isSuperAdmin: true };
      setCurrentUser(adminUser);
      localStorage.setItem('college_notes_admin_session', JSON.stringify(adminUser));
      setAdminUnlockModal({ open: false, password: '', error: '', loading: false });
    } catch (err) {
      setAdminUnlockModal((p) => ({ ...p, loading: false, error: err?.message || 'Incorrect admin code.' }));
    }
  };

  // Universal Global Copy-Code Delegation (Works across AI Studio, Notes Reader, Assignments & Revision)
  useEffect(() => {
    const onGlobalCopyClick = (e) => {
      const btn = e.target.closest('.code-copy-btn');
      if (!btn) return;
      const box = btn.closest('.code-editor-box');
      if (!box) return;
      let rawCode = '';
      try {
        rawCode = decodeURIComponent(box.getAttribute('data-code') || '');
      } catch {
        rawCode = box.querySelector('pre, code')?.textContent || '';
      }
      if (!rawCode) rawCode = box.querySelector('pre, code')?.textContent || '';
      if (!rawCode) return;

      navigator.clipboard?.writeText(rawCode).then(() => {
        btn.classList.add('copied');
        const span = btn.querySelector('.copy-text') || btn;
        const prev = span.textContent;
        span.textContent = 'Copied!';
        setTimeout(() => {
          btn.classList.remove('copied');
          span.textContent = prev || 'Copy';
        }, 1800);
      }).catch(() => {});
    };
    document.addEventListener('click', onGlobalCopyClick);
    return () => document.removeEventListener('click', onGlobalCopyClick);
  }, []);

  // Universal Floating Scroll-to-Top State (triggers when scrolled > 350px)
  const [showScrollTop, setShowScrollTop] = useState(false);
  useEffect(() => {
    const handleWindowScroll = () => {
      setShowScrollTop(window.scrollY > 350);
    };
    window.addEventListener('scroll', handleWindowScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleWindowScroll);
  }, []);

  /* -----------------------------------------------------------------------
     GLOBAL THEME: DIGITAL (clean/paper) <-> CYBER (dark obsidian)
     Synced across documentElement, body, SensoryLab, AI Studio, Revision & Papers.
     ----------------------------------------------------------------------- */
  const [uiTheme, setUiTheme] = useState(() => {
    try {
      const saved = localStorage.getItem('college_notes_theme_mode');
      return saved === 'clean' ? 'clean' : 'cyber';
    } catch (e) {
      return 'cyber';
    }
  });

  useEffect(() => {
    const isDigital = uiTheme === 'clean';
    document.documentElement.setAttribute('data-theme', isDigital ? 'digital' : 'cyber');
    document.body.classList.toggle('theme-clean', isDigital);
    document.body.classList.toggle('theme-paper', isDigital);
    document.body.classList.toggle('theme-cyber', !isDigital);
    document.body.classList.toggle('theme-dark', !isDigital);
    document.body.classList.remove('theme-light');
    try {
      localStorage.setItem('college_notes_theme_mode', uiTheme);
      localStorage.setItem('college_notes_theme', isDigital ? 'light' : 'dark');
    } catch (e) {}
  }, [uiTheme]);

  // Record real-time visitor visit on launch
  useEffect(() => {
    recordVisit('home').catch(() => {});
  }, []);

  // Secret Hotkey: Ctrl+Shift+A (Opens clean Admin Modal instead of browser prompt)
  useEffect(() => {
    const handleAdminKey = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.shiftKey && e.key.toLowerCase() === 'a') {
        e.preventDefault();
        triggerAdminToggle();
      }
    };
    window.addEventListener('keydown', handleAdminKey);
    return () => window.removeEventListener('keydown', handleAdminKey);
  }, [currentUser]);

  // Verify saved Student / Admin session against server on launch & listen for live quota updates
  useEffect(() => {
    let active = true;
    try {
      const params = new URLSearchParams(window.location.search);
      const oauthTok = params.get('oauth_token');
      if (oauthTok) {
        setUserToken(oauthTok);
        window.history.replaceState({}, '', window.location.pathname);
      }
    } catch {}

    fetchCurrentAuthSession().then((session) => {
      if (!active || !session) return;
      if (session.turnstileSiteKey) setTurnstileSiteKey(session.turnstileSiteKey);
      if (session.googleClientId) setGoogleClientId(session.googleClientId);
      if (Array.isArray(session.enabledOAuthProviders)) setEnabledOAuthProviders(session.enabledOAuthProviders);
      if (session.authenticated && session.user) {
        setCurrentUser(session.user);
        setAiQuota(session.quota || null);
      } else if (currentUser?.isSuperAdmin) {
        verifyAdminSessionWithServer().then((verified) => {
          if (!verified && active) {
            setCurrentUser({ username: 'Student', role: 'student', isSuperAdmin: false });
            localStorage.removeItem('college_notes_admin_session');
          }
        }).catch(() => {});
      }
    }).catch(() => {});

    const onQuotaEvent = (e) => {
      if (e?.detail) setAiQuota(e.detail);
    };
    window.addEventListener('bhavya_quota_updated', onQuotaEvent);
    return () => {
      active = false;
      window.removeEventListener('bhavya_quota_updated', onQuotaEvent);
    };
  }, []);

  // Native Android APK version check (compares bundled version against /api/status)
  useEffect(() => {
    if (!Capacitor.isNativePlatform()) return;
    const CURRENT_APK_VERSION = '2.2.53';
    const isNewer = (latest, current) => {
      const a = String(latest || '').split('.').map((n) => parseInt(n, 10) || 0);
      const b = String(current || '').split('.').map((n) => parseInt(n, 10) || 0);
      for (let i = 0; i < Math.max(a.length, b.length); i++) {
        if ((a[i] || 0) > (b[i] || 0)) return true;
        if ((a[i] || 0) < (b[i] || 0)) return false;
      }
      return false;
    };
    fetch(getApiUrl('/api/status'))
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        if (data?.apkVersion && isNewer(data.apkVersion, CURRENT_APK_VERSION)) {
          setApkUpdateInfo({
            version: data.apkVersion,
            url: data.apkDownloadUrl || 'https://github.com/bhavyamishra9119-blip/all-colege-notes/releases/latest/download/campus-notes.apk'
          });
        }
      })
      .catch(() => {});
  }, []);

  // Live Portal Announcement & System Controls from Super Admin
  const [systemControls, setSystemControls] = useState({
    announcement: '',
    announcementActive: false,
    maintenanceMode: false
  });

  useEffect(() => {
    const fetchControls = async () => {
      try {
        const controls = await pullCloudControls();
        if (controls) {
          setSystemControls(controls);
        }
      } catch (e) {}
    };

    const handleInstantControls = (e) => {
      if (e?.detail) {
        setSystemControls(e.detail);
      }
    };

    const handleBroadcastControls = (e) => {
      if (e?.data?.type === 'CONTROLS_UPDATED' && e.data.controls) {
        setSystemControls(e.data.controls);
      }
    };

    const handleVisibilityOrFocus = () => {
      if (document.visibilityState === 'visible') {
        fetchControls();
      }
    };

    fetchControls();
    window.addEventListener('campus-controls-updated', handleInstantControls);
    window.addEventListener('focus', fetchControls);
    document.addEventListener('visibilitychange', handleVisibilityOrFocus);
    authBroadcastChannel.addEventListener('message', handleBroadcastControls);
    const interval = setInterval(fetchControls, 5000);
    return () => {
      window.removeEventListener('campus-controls-updated', handleInstantControls);
      window.removeEventListener('focus', fetchControls);
      document.removeEventListener('visibilitychange', handleVisibilityOrFocus);
      authBroadcastChannel.removeEventListener('message', handleBroadcastControls);
      clearInterval(interval);
    };
  }, []);

  /* -----------------------------------------------------------------------
     1. ACTIVE TAB STATE
     Available values:
     - 'subjects-notes' : Semester Notes & Subject Catalog (Section 1)
     - 'notes-reader'   : In-Browser Notes Reader (Section 2)
     - 'syllabus'       : Official Syllabus & Curriculum (Section 3)
     - 'short-notes'    : Short Notes & Exam Revision Sheets (Section 4)
     - 'downloads-lab'  : Lab Manuals & Download Hub (Section 5)
     - 'doubt-forum'    : Student Q&A Community Forum (Section 6)
     ----------------------------------------------------------------------- */
  const [activeTab, setActiveTab] = useState('subjects-notes');
  const [activeProgram, setActiveProgram] = useState(() => {
    try {
      return localStorage.getItem('acn_active_program') === 'BCA' ? 'BCA' : 'BTECH';
    } catch {
      return 'BTECH';
    }
  });
  const [assignmentTarget, setAssignmentTarget] = useState(null);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);
  const [isUnitsCollapsed, setIsUnitsCollapsed] = useState(false);
  const [selectedSubject, setSelectedSubject] = useState(null);
  const [aiPrefill, setAiPrefill] = useState(null);

  const openAiStudio = (prefillData = null) => {
    if (prefillData) setAiPrefill(prefillData);
    setActiveTab('ai-studio');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Cross-Subject Universal Quick Search Palette (Ctrl+K)
  const [quickSearchOpen, setQuickSearchOpen] = useState(false);

  // Global Hotkey Listener: Ctrl+K (Quick Search)
  useEffect(() => {
    const handleGlobalKeyDown = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setQuickSearchOpen(prev => !prev);
      }
    };

  }, []);

  /* -----------------------------------------------------------------------
     1B. HARDWARE & GESTURE BACK BUTTON NAVIGATION HANDLER
     Prevents accidental app exits:
     - Closes open search palettes or sidebar drawer
     - Returns to 'subjects-notes' (catalog home) if reading or viewing other tabs
     - Requires double-tap within 2s to exit when on home screen
     ----------------------------------------------------------------------- */
  const activeTabRef = useRef(activeTab);
  activeTabRef.current = activeTab;

  const sidebarOpenRef = useRef(sidebarOpen);
  sidebarOpenRef.current = sidebarOpen;

  const quickSearchOpenRef = useRef(quickSearchOpen);
  quickSearchOpenRef.current = quickSearchOpen;

  const lastBackPressTimeRef = useRef(0);
  const [backToastMessage, setBackToastMessage] = useState('');

  // 1. Android Hardware / Gesture Back Button via Capacitor App Plugin
  useEffect(() => {
    let backListenerHandle = null;

    const setupBackListener = async () => {
      try {
        backListenerHandle = await CapApp.addListener('backButton', () => {
          if (quickSearchOpenRef.current) {
            setQuickSearchOpen(false);
            return;
          }
          if (sidebarOpenRef.current) {
            setSidebarOpen(false);
            return;
          }
          if (activeTabRef.current !== 'subjects-notes') {
            setActiveTab('subjects-notes');
            window.scrollTo({ top: 0, behavior: 'smooth' });
            return;
          }

          // If already on the home catalog tab, confirm before exit
          const now = Date.now();
          if (now - lastBackPressTimeRef.current < 2000) {
            CapApp.exitApp().catch(() => {});
          } else {
            lastBackPressTimeRef.current = now;
            setBackToastMessage('Press back again to exit');
            setTimeout(() => setBackToastMessage(''), 2000);
          }
        });
      } catch (e) {
        // Not running in Capacitor native context
      }
    };

    setupBackListener();

    return () => {
      if (backListenerHandle && typeof backListenerHandle.remove === 'function') {
        backListenerHandle.remove();
      }
    };
  }, []);

  // 2. Web Browser History / PopState Back Button Handler
  useEffect(() => {
    const handlePopState = () => {
      if (quickSearchOpenRef.current) {
        setQuickSearchOpen(false);
        window.history.pushState(null, '', window.location.pathname);
        return;
      }
      if (sidebarOpenRef.current) {
        setSidebarOpen(false);
        window.history.pushState(null, '', window.location.pathname);
        return;
      }
      if (activeTabRef.current !== 'subjects-notes') {
        setActiveTab('subjects-notes');
        window.history.pushState(null, '', window.location.pathname);
      }
    };

    window.history.pushState(null, '', window.location.pathname);
    window.addEventListener('popstate', handlePopState);
    return () => {
      window.removeEventListener('popstate', handlePopState);
    };
  }, []);

  /* -----------------------------------------------------------------------
     2. CROSS-SECTION ACTION HANDLERS
     Passes selected subject data from catalog to reader or download hub
     ----------------------------------------------------------------------- */
  const ALLOWED_CORE_IDS = ['sub-beee', 'sub-aiml', 'sub-m1', 'sub-c1', 'sub-webtech', 'sub-p1', 'sub-physics', 'sub-py', 'sub-python', 'sub-dsa-bcse007', 'sub-bcse007', 'sub-bca-c', 'sub-bca-cf', 'sub-bca-de', 'sub-bca-it', 'sub-bca-eng', 'sub-bca-uhv'];
  const isSubjectValid = (subject) => {
    if (!subject) return false;
    // CS301 (Data Structures and Algorithms) is dead as per user instructions
    if (subject.id === 'sub-dsa' || subject.code === 'CS301') return false;
    if (ALLOWED_CORE_IDS.includes(subject.id)) return true;
    const code = (subject.code || '').toUpperCase().trim();
    return ['BELE-001', 'EE101', 'BCSE-011', 'BMAT-001', 'BCSE-008', 'CS102', 'BCSE-012', 'PHYS102', 'BPHY-001', 'BCSE-004', 'PYTHON', 'BCSE-007', 'BCA-C101', 'BCA-C102', 'BCA-C103', 'BCA-C104', 'BCA-C105', 'BCA-C106'].includes(code);
  };

  const handleChangeProgram = (prog) => {
    const next = prog === 'BCA' ? 'BCA' : 'BTECH';
    setActiveProgram(next);
    try {
      localStorage.setItem('acn_active_program', next);
    } catch {}
    setSelectedSubject(null);
    setAssignmentTarget(null);
  };

  const handleOpenNotesReader = (subject) => {
    if (!isSubjectValid(subject)) return;
    if (subject.program) {
      const next = subject.program === 'BCA' ? 'BCA' : 'BTECH';
      setActiveProgram(next);
      try { localStorage.setItem('acn_active_program', next); } catch {}
    }
    setSelectedSubject(subject);
    setActiveTab('notes-reader');
  };

  const handleSelectSearchResult = ({ subjectId, unitNum, sectionId, topicTitle, targetTab, query }) => {
    const matched = initialSubjects.find(s => s.id === subjectId || s.code?.toLowerCase() === subjectId?.toLowerCase()) || initialSubjects[0];
    if (matched?.program) {
      const next = matched.program === 'BCA' ? 'BCA' : 'BTECH';
      setActiveProgram(next);
      try { localStorage.setItem('acn_active_program', next); } catch {}
    }
    const stamp = Date.now();
    if (targetTab === 'assignments') {
      setSelectedSubject(matched);
      setAssignmentTarget({ subject: matched, unitNum: unitNum || 1, sectionId: sectionId || '', topicTitle, searchStamp: stamp });
      setActiveTab('assignments');
      return;
    }
    if (targetTab === 'short-notes' || targetTab === 'question-papers' || targetTab === 'downloads-lab') {
      setSelectedSubject({ ...matched, targetUnitNum: unitNum, targetTopic: topicTitle, searchStamp: stamp });
      setActiveTab(targetTab);
      return;
    }
    setSelectedSubject({
      ...matched,
      targetUnitNum: unitNum || 1,
      targetSectionId: sectionId || '',
      targetTopic: topicTitle || query || '',
      searchStamp: stamp
    });
    setActiveTab('notes-reader');
  };

  /* -----------------------------------------------------------------------
     3. TAB SWITCH ROUTER
     Renders the active component based on `activeTab`
     ----------------------------------------------------------------------- */
  const renderActiveSection = () => {
    switch (activeTab) {
      case 'subjects-notes':
        return (
          <NowShowing 
            activeProgram={activeProgram}
            onChangeProgram={handleChangeProgram}
            onReadNotes={handleOpenNotesReader}
            onOpenAiStudio={openAiStudio}
            onOpenPapers={(sub) => {
              if (sub) setSelectedSubject(sub);
              setActiveTab('question-papers');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            onNavigateTab={(tab) => {
              setActiveTab(tab);
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
          />
        );
      case 'ai-studio':
        return (
          <AINotesStudio
            currentUser={currentUser}
            aiQuota={aiQuota}
            onOpenAuthModal={openAuthModal}
            prefill={aiPrefill}
            onClearPrefill={() => setAiPrefill(null)}
          />
        );
      case 'notes-reader':
        return (
          <SensoryLab 
            currentUser={currentUser}
            activeProgram={activeProgram}
            subjectContext={selectedSubject} 
            isUnitsCollapsed={isUnitsCollapsed}
            setIsUnitsCollapsed={setIsUnitsCollapsed}
            uiTheme={uiTheme}
            onChangeUiTheme={setUiTheme}
            onOpenAiStudio={openAiStudio}
            onNavigateTab={(tab, payload) => {
              if (tab === 'assignments' && payload && payload.sectionId) {
                setAssignmentTarget(payload);
                if (payload.subject) setSelectedSubject(payload.subject);
              } else if (payload) {
                setSelectedSubject(payload);
              }
              setActiveTab(tab);
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
          />
        );
      case 'short-notes':
        return <ExamRevision currentUser={currentUser} initialSubject={selectedSubject} activeProgram={activeProgram} onChangeProgram={handleChangeProgram} />;
      case 'question-papers':
        return <ExpectedQuestionPapers currentUser={currentUser} initialSubject={selectedSubject} activeProgram={activeProgram} onChangeProgram={handleChangeProgram} />;
      case 'downloads-lab':
        return <LabManuals currentUser={currentUser} preselectedSubject={selectedSubject} activeProgram={activeProgram} onChangeProgram={handleChangeProgram} />;
      case 'assignments':
        return (
          <Assignments
            activeProgram={activeProgram}
            onChangeProgram={handleChangeProgram}
            initialTarget={assignmentTarget}
            defaultSubject={selectedSubject}
            onBackToNotes={(sub) => {
              if (sub) setSelectedSubject(sub);
              setActiveTab('notes-reader');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
          />
        );
      case 'admin-panel':
        return <SuperAdminPanel />;
      case 'download-app':
        // Only available on web — redirect native app to home
        if (Capacitor.isNativePlatform()) {
          setActiveTab('subjects-notes');
          return null;
        }
        return <DownloadApp />;
      default:
        return (
          <NowShowing 
            activeProgram={activeProgram}
            onChangeProgram={handleChangeProgram}
            onReadNotes={handleOpenNotesReader}
            onNavigateTab={(tab) => {
              setActiveTab(tab);
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
          />
        );
    }
  };

  /* -----------------------------------------------------------------------
     4. DYNAMIC SECTION TITLES (Top Header Banner)
     ----------------------------------------------------------------------- */
  const getSectionTitle = () => {
    switch (activeTab) {
      case 'subjects-notes': return 'Semester Notes';
      case 'ai-studio': return "Bhavya AI Studio";
      case 'notes-reader': return 'Notes Reader';
      case 'short-notes': return 'Exam Revision';
      case 'question-papers': return 'Question Papers';
      case 'downloads-lab': return 'Lab Manuals';
      case 'assignments': return 'Assignments';
      case 'admin-panel': return 'Admin Center';
      case 'download-app': return 'Campus Notes App';
      default: return 'Academic Portal';
    }
  };

  const isSuperAdmin = (currentUser?.username?.toLowerCase() === 'bhavya mishra') || (currentUser?.role === 'superadmin') || (currentUser?.isSuperAdmin === true) || (currentUser?.role === 'admin');

  return (
    <div className="app-wrapper">
      {/* Collapsible Sidebar Navigation */}
      <Sidebar 
        currentUser={currentUser}
        aiQuota={aiQuota}
        onOpenAuthModal={openAuthModal}
        activeTab={activeTab} 
        setActiveTab={setActiveTab}
        onOpenQuickSearch={() => setQuickSearchOpen(true)}
        onOpenAiStudio={openAiStudio}
        isOpen={sidebarOpen}
        setIsOpen={setSidebarOpen}
        isCollapsed={isSidebarCollapsed}
        onToggleCollapse={() => setIsSidebarCollapsed(!isSidebarCollapsed)}
      />

      <div className={`main-viewport ${isSidebarCollapsed ? 'collapsed' : ''}`}>
        {/* Live Super Admin Global Campus Announcement Banner */}
        {systemControls.announcementActive && systemControls.announcement && (
          <div style={{
            background: 'linear-gradient(90deg, #7c3aed 0%, #2563eb 50%, #06b6d4 100%)',
            color: '#ffffff',
            padding: '7px 18px',
            fontSize: '0.84rem',
            fontWeight: 700,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '8px',
            textAlign: 'center',
            boxShadow: '0 2px 12px rgba(124, 58, 237, 0.4)',
            position: 'relative',
            zIndex: 10
          }}>
            <Sparkles size={14} style={{ flexShrink: 0, animation: 'pulse 1.5s infinite' }} />
            <span>{systemControls.announcement}</span>
          </div>
        )}

        {/* -----------------------------------------------------------------
           5. TOP STICKY NAVBAR
           Clean, streamlined, uncluttered: Title, Search, Stats, Download
           ----------------------------------------------------------------- */}
        <header className="top-navbar">
          <div className="nav-left-group">
            <button 
              className="sidebar-toggle-btn mobile-only-drawer-btn"
              onClick={() => setSidebarOpen(!sidebarOpen)}
              title="Open Navigation Menu"
            >
              <Menu size={20} />
            </button>
            <div className="nav-title-group" style={{ display: 'flex', alignItems: 'center', gap: '12px', flexWrap: 'wrap' }}>
              <h2>{getSectionTitle()}</h2>
              <ProgramSwitcher activeProgram={activeProgram} onChangeProgram={handleChangeProgram} compact />
            </div>
          </div>

          <div className="top-actions">
            {/* Elevated Super Admin Pill (only if Bhavya activated admin mode) */}
            {isSuperAdmin && (
              <button 
                type="button"
                className="nav-admin-pill"
                onClick={() => setActiveTab('admin-panel')}
                title="Super Admin Control Active"
              >
                <Crown size={14} color="#f59e0b" />
                <span className="nav-admin-label">ADMIN</span>
              </button>
            )}

            {/* Account / Sign In & Quota Pill */}
            <button
              type="button"
              className={`nav-auth-pill ${currentUser?.username && currentUser.username !== 'Student' ? 'signed-in' : ''}`}
              onClick={() => openAuthModal()}
              title={
                currentUser?.username && currentUser.username !== 'Student'
                  ? `Signed in as @${currentUser.username}`
                  : 'Sign in free for 15 daily AI notes & cloud sync'
              }
            >
              <UserCheck size={14} />
              <span>
                {currentUser?.username && currentUser.username !== 'Student'
                  ? `@${currentUser.username.split(' ')[0]}${aiQuota ? ` · ${aiQuota.remaining}/${aiQuota.limit}` : ''}`
                  : 'Sign In'}
              </span>
            </button>

            {/* Quick Launch Bhavya's AI Assistant & Notes Builder */}
            <button
              type="button"
              className={`nav-ai-quick-btn ${activeTab === 'ai-studio' ? 'active' : ''}`}
              onClick={() => openAiStudio()}
              title="Open Bhavya's AI Assistant & Custom Notes Builder"
            >
              <Bot size={14} />
              <span className="search-text-desktop">Bhavya AI</span>
            </button>

            {/* Universal Cross-Subject Quick Search Trigger (Ctrl+K) */}
            <button 
              className="nav-search-trigger"
              onClick={() => setQuickSearchOpen(true)}
              title="Search all subjects, theorems & formulas (Ctrl+K)"
            >
              <Search size={14} color="var(--neon-cyan)" />
              <span className="search-text-desktop">Search</span>
              <kbd className="nav-search-kbd">Ctrl+K</kbd>
            </button>
          </div>
        </header>

        {/* Main Content Viewport */}
        <main className="content-container">
          <React.Suspense fallback={
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: '350px', color: 'var(--neon-cyan)', gap: '12px' }}>
              <div className="typing-dot" style={{ width: 10, height: 10, background: 'var(--neon-cyan)', borderRadius: '50%' }}></div>
              <span style={{ fontSize: '0.9rem', letterSpacing: '0.5px', fontFamily: 'var(--font-heading)' }}>Loading Academic Section...</span>
            </div>
          }>
            {renderActiveSection()}
          </React.Suspense>
        </main>

        <footer
          style={{
            padding: '14px 20px 24px',
            textAlign: 'center',
            fontSize: '0.74rem',
            color: '#64748b',
            borderTop: '1px solid rgba(255, 255, 255, 0.05)',
            display: 'flex',
            justifyContent: 'center',
            gap: '16px',
            flexWrap: 'wrap'
          }}
        >
          <span onClick={handleFooterSecretTap} style={{ cursor: 'default', userSelect: 'none' }} title="Campus Notes & AI Ecosystem">
            Campus Notes &amp; AI Ecosystem
          </span>
          <a href="/privacy.html" style={{ color: '#94a3b8', textDecoration: 'none' }}>Privacy Policy</a>
          <a href="/terms.html" style={{ color: '#94a3b8', textDecoration: 'none' }}>Terms of Service</a>
        </footer>
      </div>

      {/* -----------------------------------------------------------------
         6. MOBILE BOTTOM NAVIGATION DOCK (Phones & Small Tablets <= 768px)
         Streamlined 4-tab core navigation: Subjects, Revision, Papers, Labs
         ----------------------------------------------------------------- */}
      <nav className="mobile-bottom-nav" aria-label="Mobile Navigation">
        {[
          { id: 'subjects-notes', label: 'Subjects', icon: BookOpen, matchActive: (tab) => tab === 'subjects-notes' || tab === 'notes-reader' },
          { id: 'ai-studio', label: 'AI Studio', icon: Bot, matchActive: (tab) => tab === 'ai-studio' },
          { id: 'short-notes', label: 'Revision', icon: Sparkles, matchActive: (tab) => tab === 'short-notes' },
          { id: 'question-papers', label: 'Papers', icon: ClipboardCheck, matchActive: (tab) => tab === 'question-papers' },
          { id: 'downloads-lab', label: 'Labs', icon: Code2, matchActive: (tab) => tab === 'downloads-lab' },
        ].map((tab) => {
          const Icon = tab.icon;
          const isActive = tab.matchActive(activeTab);
          return (
            <button
              key={tab.id}
              className={`mobile-bottom-nav-item ${isActive ? 'active' : ''}`}
              onClick={() => {
                setActiveTab(tab.id);
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              type="button"
            >
              <div className="bottom-nav-icon-wrap">
                <Icon size={19} />
              </div>
              <span>{tab.label}</span>
              {isActive && <div className="bottom-nav-glow-pill" />}
            </button>
          );
        })}
      </nav>

      <AuthModal
        isOpen={authModalState.open}
        onClose={() => setAuthModalState((s) => ({ ...s, open: false }))}
        currentUser={currentUser}
        aiQuota={aiQuota}
        turnstileSiteKey={turnstileSiteKey}
        googleClientId={googleClientId}
        enabledOAuthProviders={enabledOAuthProviders}
        initialTab={authModalState.tab}
        reasonMessage={authModalState.reason}
        onAuthSuccess={(user, quota) => {
          setCurrentUser(user);
          if (quota) setAiQuota(quota);
        }}
        onLogout={() => {
          setCurrentUser({ username: 'Student', role: 'student', isSuperAdmin: false });
          setAiQuota(null);
        }}
      />

      {/* Code-Split Lazy Loaded Quick Search Palette (Ctrl+K) */}
      <React.Suspense fallback={null}>
        {quickSearchOpen && (
          <QuickSearchPalette
            isOpen={quickSearchOpen}
            onClose={() => setQuickSearchOpen(false)}
            onSelectResult={handleSelectSearchResult}
            onOpenAiStudio={openAiStudio}
            activeProgram={activeProgram}
            subjects={initialSubjects.filter((s) => s.id !== 'sub-dsa' && s.code !== 'CS301')}
          />
        )}
      </React.Suspense>

      {/* Universal Floating Scroll-to-Top Button */}
      {showScrollTop && (
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="universal-scroll-top-btn"
          aria-label="Scroll back to top"
          title="Scroll back to top"
        >
          <ArrowUp size={20} />
        </button>
      )}

      {/* Mobile & Desktop Super Admin Unlock Modal (Triggered by 5-tap on footer or Ctrl+Shift+A) */}
      {adminUnlockModal.open && (
        <div
          style={{
            position: 'fixed',
            inset: 0,
            background: 'rgba(2, 6, 23, 0.8)',
            backdropFilter: 'blur(6px)',
            zIndex: 10050,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '16px'
          }}
          onClick={() => setAdminUnlockModal({ open: false, password: '', error: '', loading: false })}
        >
          <form
            onSubmit={handleAdminUnlockSubmit}
            onClick={(e) => e.stopPropagation()}
            style={{
              width: '100%',
              maxWidth: '360px',
              background: '#0f172a',
              border: '1px solid rgba(245, 158, 11, 0.45)',
              borderRadius: '14px',
              padding: '20px',
              display: 'flex',
              flexDirection: 'column',
              gap: '12px',
              boxShadow: '0 20px 50px rgba(0, 0, 0, 0.7)'
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#fbbf24', fontWeight: 800, fontSize: '0.96rem' }}>
              <Crown size={18} /> Super Admin Access
            </div>
            <input
              type="password"
              autoFocus
              placeholder="Enter Admin Access Code"
              value={adminUnlockModal.password}
              onChange={(e) => setAdminUnlockModal((p) => ({ ...p, password: e.target.value, error: '' }))}
              style={{
                background: '#020617',
                color: '#f8fafc',
                border: '1px solid rgba(148, 163, 184, 0.3)',
                borderRadius: '8px',
                padding: '10px 12px',
                fontSize: '0.9rem',
                outline: 'none'
              }}
            />
            {adminUnlockModal.error && (
              <div style={{ color: '#fca5a5', fontSize: '0.8rem', fontWeight: 600 }}>{adminUnlockModal.error}</div>
            )}
            <div style={{ display: 'flex', gap: '8px', justifyContent: 'flex-end' }}>
              <button
                type="button"
                onClick={() => setAdminUnlockModal({ open: false, password: '', error: '', loading: false })}
                style={{ background: 'rgba(255,255,255,0.06)', color: '#cbd5e1', border: '1px solid rgba(148,163,184,0.25)', borderRadius: '8px', padding: '7px 14px', cursor: 'pointer', fontSize: '0.82rem', fontWeight: 700 }}
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={adminUnlockModal.loading}
                style={{ background: 'linear-gradient(135deg, #f59e0b, #d97706)', color: '#030712', border: 'none', borderRadius: '8px', padding: '7px 16px', cursor: 'pointer', fontSize: '0.82rem', fontWeight: 800 }}
              >
                {adminUnlockModal.loading ? 'Verifying...' : 'Unlock'}
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Native Android APK Update Toast */}
      {apkUpdateInfo && (
        <div
          style={{
            position: 'fixed',
            bottom: '74px',
            right: '16px',
            left: '16px',
            maxWidth: '420px',
            marginLeft: 'auto',
            background: '#0b1021',
            border: '1px solid rgba(0, 240, 255, 0.45)',
            borderRadius: '12px',
            padding: '10px 14px',
            display: 'flex',
            alignItems: 'center',
            gap: '10px',
            zIndex: 9998,
            boxShadow: '0 10px 30px rgba(0, 0, 0, 0.7)'
          }}
        >
          <Smartphone size={18} color="#00f0ff" style={{ flexShrink: 0 }} />
          <div style={{ flex: 1, fontSize: '0.8rem', color: '#e2e8f0' }}>
            Update <strong>v{apkUpdateInfo.version}</strong> is available
          </div>
          <a
            href={apkUpdateInfo.url}
            target="_blank"
            rel="noopener noreferrer"
            style={{
              background: '#00f0ff',
              color: '#07090e',
              padding: '5px 10px',
              borderRadius: '7px',
              fontSize: '0.75rem',
              fontWeight: 700,
              textDecoration: 'none'
            }}
          >
            Get APK
          </a>
          <button
            type="button"
            onClick={() => setApkUpdateInfo(null)}
            style={{
              background: 'transparent',
              border: 'none',
              color: '#94a3b8',
              cursor: 'pointer',
              fontSize: '1rem',
              lineHeight: 1
            }}
            aria-label="Dismiss update notification"
          >
            ×
          </button>
        </div>
      )}

      {/* Android Back Button Double-Tap Confirmation Toast */}
      {backToastMessage && (
        <div style={{
          position: 'fixed',
          bottom: '84px',
          left: '50%',
          transform: 'translateX(-50%)',
          background: 'rgba(15, 23, 42, 0.94)',
          border: '1px solid rgba(0, 240, 255, 0.4)',
          color: '#f0f4fc',
          padding: '8px 20px',
          borderRadius: '24px',
          fontSize: '0.82rem',
          fontWeight: 600,
          zIndex: 99999,
          boxShadow: '0 4px 20px rgba(0, 0, 0, 0.6)',
          pointerEvents: 'none',
          backdropFilter: 'blur(8px)',
          WebkitBackdropFilter: 'blur(8px)'
        }}>
          {backToastMessage}
        </div>
      )}
    </div>
  );
}
