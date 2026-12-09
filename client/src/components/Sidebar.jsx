/* =========================================================================
   SIDEBAR NAVIGATION COMPONENT (Sidebar.jsx)
   ========================================================================= */

import React, { useEffect, useState } from 'react';
import { Capacitor } from '@capacitor/core';
import {
  BookOpen,
  Crown,
  Menu,
  Sparkles,
  Code2,
  ClipboardCheck,
  Smartphone,
  Bot,
  UserCheck,
  Search,
  FolderOpen,
  Key,
  ChevronRight,
  X
} from 'lucide-react';

export default function Sidebar({
  currentUser,
  aiQuota = null,
  onOpenAuthModal,
  activeTab,
  setActiveTab,
  subjects = [],
  onSelectSubject,
  onOpenQuickSearch,
  onOpenAiStudio,
  isOpen,
  setIsOpen,
  isCollapsed = false,
  onToggleCollapse
}) {
  const isSuperAdmin =
    (currentUser?.username?.toLowerCase() === 'bhavya mishra') ||
    (currentUser?.role === 'superadmin') ||
    (currentUser?.isSuperAdmin === true);

  const isNative = Capacitor.isNativePlatform();

  // Detect <= 768px where the mobile bottom nav bar handles the 5 main tabs
  const [isMobileNavActive, setIsMobileNavActive] = useState(() =>
    typeof window !== 'undefined' ? window.innerWidth <= 768 : false
  );

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const mq = window.matchMedia('(max-width: 768px)');
    const onChange = (e) => setIsMobileNavActive(e.matches);
    setIsMobileNavActive(mq.matches);
    mq.addEventListener?.('change', onChange);
    return () => mq.removeEventListener?.('change', onChange);
  }, []);

  const desktopNavSections = [
    { id: 'subjects-notes', label: 'Semester Notes', icon: BookOpen },
    { id: 'ai-studio', label: "Bhavya's AI Studio", icon: Bot },
    { id: 'short-notes', label: 'Exam Revision', icon: Sparkles },
    { id: 'question-papers', label: 'Expected Papers', icon: ClipboardCheck },
    { id: 'downloads-lab', label: 'Lab Manuals', icon: Code2 }
  ];

  const utilityItems = [
    {
      id: 'quick-search',
      label: 'Search Everything',
      icon: Search,
      onClick: () => {
        setIsOpen(false);
        onOpenQuickSearch?.();
      }
    },
    {
      id: 'saved-ai-notes',
      label: 'Saved AI Notes',
      icon: FolderOpen,
      onClick: () => {
        setIsOpen(false);
        onOpenAiStudio?.({ mode: 'saved' });
      }
    },
    {
      id: 'api-keys',
      label: 'AI Provider Keys',
      icon: Key,
      onClick: () => {
        setIsOpen(false);
        onOpenAiStudio?.({ mode: 'settings' });
      }
    },
    ...(!isNative
      ? [
          {
            id: 'download-app',
            label: 'Download Android App',
            icon: Smartphone,
            badge: 'APK',
            isActive: activeTab === 'download-app',
            onClick: () => {
              setActiveTab('download-app');
              setIsOpen(false);
            }
          }
        ]
      : []),
    ...(isSuperAdmin
      ? [
          {
            id: 'admin-panel',
            label: 'Super Admin Panel',
            icon: Crown,
            badge: 'ADMIN',
            isActive: activeTab === 'admin-panel',
            onClick: () => {
              setActiveTab('admin-panel');
              setIsOpen(false);
            }
          }
        ]
      : [])
  ];

  return (
    <>
      {/* Mobile Drawer Overlay */}
      {isOpen && (
        <div
          onClick={() => setIsOpen(false)}
          style={{
            position: 'fixed',
            inset: 0,
            background: 'rgba(0,0,0,0.7)',
            zIndex: 90
          }}
        />
      )}

      <aside className={`sidebar ${isOpen ? 'open' : ''} ${isCollapsed ? 'collapsed' : ''}`}>
        {/* -----------------------------------------------------------------
           BRAND HEADER & PORTAL LOGO
           ----------------------------------------------------------------- */}
        <div className="brand-header" style={{ position: 'relative' }}>
          <div className="brand-logo-glow" title="Campus Notes Portal">
            <BookOpen size={22} color="#07090e" strokeWidth={2.5} />
          </div>
          {!isCollapsed && (
            <div className="brand-text">
              <h1>CAMPUS NOTES</h1>
            </div>
          )}

          {/* Desktop Collapse Toggle Button (hidden on mobile drawer where X exists) */}
          {onToggleCollapse && (
            <button
              type="button"
              className="desktop-only-collapse-btn"
              onClick={onToggleCollapse}
              title={isCollapsed ? 'Expand Sidebar (☰)' : 'Collapse Sidebar (☰)'}
              style={{
                marginLeft: isCollapsed ? 0 : 'auto',
                flexShrink: 0,
                background: 'rgba(255,255,255,0.06)',
                border: '1px solid var(--border-dim)',
                color: 'var(--neon-cyan)',
                borderRadius: '6px',
                padding: '6px',
                cursor: 'pointer',
                alignItems: 'center',
                justifyContent: 'center'
              }}
            >
              <Menu size={18} />
            </button>
          )}

          {/* Mobile Drawer Close Button */}
          {isOpen && (
            <button
              type="button"
              onClick={() => setIsOpen(false)}
              className="btn-outline"
              style={{ marginLeft: 'auto', padding: '6px', border: 'none' }}
              aria-label="Close Menu"
            >
              <X size={20} />
            </button>
          )}
        </div>

        {/* -----------------------------------------------------------------
           SCROLLABLE MENU:
           - Desktop: Primary 5 tabs + Quick Subject Jump + Study Tools
           - Mobile (<=768px): Bottom bar handles the 5 main tabs, so drawer
             focuses cleanly on Quick Subject Jump + Study Tools (no duplication!)
           ----------------------------------------------------------------- */}
        <nav className="nav-menu custom-scroll">
          {!isMobileNavActive && (
            <>
              {desktopNavSections.map((item) => {
                const Icon = item.icon;
                const isActive = activeTab === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    className={`nav-item ${isActive ? 'active' : ''}`}
                    onClick={() => {
                      setActiveTab(item.id);
                      setIsOpen(false);
                    }}
                  >
                    <Icon size={19} className="nav-icon" />
                    <span style={{ flex: 1, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                      {item.label}
                    </span>
                    {isActive && <div className="nav-indicator" />}
                  </button>
                );
              })}
            </>
          )}

          {/* Direct Subject Jump (All 8 Core Subjects) */}
          {!isCollapsed && subjects.length > 0 && (
            <div className="sidebar-group">
              <div className="sidebar-section-label">QUICK SUBJECT JUMP</div>
              {subjects.map((sub) => (
                <button
                  key={sub.id}
                  type="button"
                  className="sidebar-sub-item"
                  onClick={() => {
                    onSelectSubject?.(sub);
                    setIsOpen(false);
                  }}
                >
                  <span className="sidebar-sub-code">{sub.code}</span>
                  <span className="sidebar-sub-name">{sub.shortName || sub.name}</span>
                  <ChevronRight size={13} style={{ opacity: 0.45, flexShrink: 0 }} />
                </button>
              ))}
            </div>
          )}

          {/* Study Tools, Saved Notes, Search, Keys & Admin */}
          <div className="sidebar-group">
            {!isCollapsed && <div className="sidebar-section-label">TOOLS &amp; RESOURCES</div>}
            {utilityItems.map((item) => {
              const Icon = item.icon;
              return (
                <button
                  key={item.id}
                  type="button"
                  className={`nav-item ${item.isActive ? 'active' : ''}`}
                  onClick={item.onClick}
                >
                  <Icon
                    size={18}
                    className="nav-icon"
                    style={{ color: item.id === 'admin-panel' ? '#f59e0b' : undefined }}
                  />
                  <span
                    style={{
                      flex: 1,
                      whiteSpace: 'nowrap',
                      overflow: 'hidden',
                      textOverflow: 'ellipsis',
                      color: item.id === 'admin-panel' ? (item.isActive ? '#fef08a' : '#f59e0b') : undefined,
                      fontWeight: item.id === 'admin-panel' ? 700 : undefined
                    }}
                  >
                    {item.label}
                  </span>
                  {item.badge && !isCollapsed && (
                    <span
                      className={item.badge === 'ADMIN' ? 'badge-amber' : 'badge-neon'}
                      style={{ padding: '2px 6px', fontSize: '0.62rem' }}
                    >
                      {item.badge}
                    </span>
                  )}
                  {item.isActive && <div className="nav-indicator" />}
                </button>
              );
            })}
          </div>
        </nav>

        {/* -----------------------------------------------------------------
           SIDEBAR FOOTER (Account & Daily AI Quota — safely padded on mobile)
           ----------------------------------------------------------------- */}
        <div className="sidebar-footer">
          {!isCollapsed && onOpenAuthModal && (
            <button
              type="button"
              className="sidebar-auth-btn"
              onClick={() => {
                onOpenAuthModal();
                setIsOpen(false);
              }}
            >
              <UserCheck size={16} color="#00f0ff" />
              <div style={{ textAlign: 'left', flex: 1, minWidth: 0 }}>
                <div style={{ fontSize: '0.8rem', fontWeight: 700, color: '#f8fafc', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                  {currentUser?.username && currentUser.username !== 'Student' ? `@${currentUser.username}` : 'Sign In for AI Quota'}
                </div>
                <div style={{ fontSize: '0.7rem', color: '#94a3b8' }}>
                  {currentUser?.username && currentUser.username !== 'Student'
                    ? (aiQuota ? `${aiQuota.remaining}/${aiQuota.limit} AI notes left today` : 'Verified Account')
                    : 'Free 15/day + Cloud Sync'}
                </div>
              </div>
            </button>
          )}
        </div>
      </aside>
    </>
  );
}
