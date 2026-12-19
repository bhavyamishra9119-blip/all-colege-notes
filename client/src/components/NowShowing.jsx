/* =========================================================================
   SECTION 1: SEMESTER NOTES & SUBJECTS CATALOG (NowShowing.jsx)
   =========================================================================
   EDIT THIS FILE to:
   1. Change the top Featured Subject banner layout
   2. Edit Year filter tabs (1st Year, 2nd Year, 3rd Year, 4th Year)
   3. Edit Semester filter pills (Semester 1 through 8)
   4. Customize the Subject Cards grid (course code badges, units pills)
   5. Modify the Search bar behavior
   ========================================================================= */

import React, { useState, useRef, useEffect } from 'react';
import { 
  BookOpen, 
  FileText, 
  Download, 
  Search, 
  GraduationCap, 
  CheckCircle, 
  Clock, 
  Layers, 
  ChevronRight,
  Sparkles,
  ClipboardCheck,
  Bot,
  HardDriveDownload,
  History
} from 'lucide-react';
import { initialSubjects, academicYears } from '../data/mockData';
import { downloadPdf } from '../utils/pdfDownloadHelper';
import { loadSubjectNotes } from '../data/notesDataLoader';
import HeroWebGLSlides from './HeroWebGLSlides';
import ProgramSwitcher from './ProgramSwitcher';

/* -------------------------------------------------------------------------
   ACTIVE 5 CORE SUBJECTS (All other subject cards are inactive / dead)
   1. Basic Electrical & Electronics Engineering (sub-beee)
   2. Fundamentals of AI & ML (sub-aiml)
   3. Mathematics I (sub-m1)
   4. Computational & Problem Solving in C (sub-c1)
   5. Fundamentals of Web Technologies (sub-webtech)
   6. Applied Physics (sub-p1 / PHYS102 / BPHY-001)
   ------------------------------------------------------------------------- */
const ACTIVE_SUBJECT_IDS = new Set([
  'sub-beee',
  'sub-aiml',
  'sub-m1',
  'sub-c1',
  'sub-webtech',
  'sub-p1',
  'sub-physics',
  'sub-py',
  'sub-python',
  'sub-dsa-bcse007',
  'sub-bcse007',
  'sub-bca-c',
  'sub-bca-cf',
  'sub-bca-de',
  'sub-bca-it',
  'sub-bca-eng',
  'sub-bca-uhv'
]);

export const isSubjectCardActive = (sub) => {
  if (!sub) return false;
  // Explicitly dead cards: AI, CS601, and CS301 (Data Structures & Algorithms)
  if (sub.id === 'sub-ai' || sub.code === 'CS601') return false;
  if (sub.id === 'sub-dsa' || sub.code === 'CS301') return false;

  if (ACTIVE_SUBJECT_IDS.has(sub.id)) return true;

  const code = (sub.code || '').toUpperCase().trim();
  if (code === 'BELE-001' || code === 'EE101') return true;
  if (code === 'BCSE-011') return true;
  if (code === 'BMAT-001') return true;
  if (code === 'BCSE-008' || code === 'CS102') return true;
  if (code === 'BCSE-012') return true;
  if (code === 'PHYS102' || code === 'BPHY-001') return true;
  if (code === 'BCSE-004' || code === 'PYTHON') return true;
  if (code === 'BCSE-007') return true;
  if (code === 'BCA-C101' || code === 'BCA-C102' || code === 'BCA-C103' || code === 'BCA-C104' || code === 'BCA-C105' || code === 'BCA-C106') return true;

  return false;
};

export const getSubjectPdf = (sub) => {
  if (!sub) return { url: '/BELE001_Basic_Electrical_and_Electronics_Engineering_notes.pdf', name: 'BELE001_BEEE_Notes.pdf' };
  const id = (sub.id || '').toLowerCase();
  const code = (sub.code || '').toUpperCase();
  const name = (sub.name || '').toLowerCase();

  if (id === 'sub-bca-uhv' || code === 'BCA-C106') {
    return { url: '/BCA_C106_Universal_Human_Values_All_Units.pdf', name: 'BCA_C106_Universal_Human_Values_All_Units.pdf' };
  }
  if (id === 'sub-bca-eng' || code === 'BCA-C105') {
    return { url: '/BCA_C105_English_All_Units.pdf', name: 'BCA_C105_English_All_Units.pdf' };
  }
  if (id === 'sub-bca-it' || code === 'BCA-C104') {
    return { url: '/BCA_C104_Intro_to_IT_All_Units.pdf', name: 'BCA_C104_Intro_to_IT_All_Units.pdf' };
  }
  if (id === 'sub-bca-de' || code === 'BCA-C103') {
    return { url: '/BCA_C103_Digital_Electronics_All_Units.pdf', name: 'BCA_C103_Digital_Electronics_All_Units.pdf' };
  }
  if (id === 'sub-bca-cf' || code === 'BCA-C102') {
    return { url: '/BCA_C102_Computer_Fundamentals_MS_Office_All_Units.pdf', name: 'BCA_C102_Computer_Fundamentals_MS_Office_All_Units.pdf' };
  }
  if (id === 'sub-bca-c' || code === 'BCA-C101' || sub.program === 'BCA') {
    return { url: '/BCA_C101_Problem_Solving_C_All_Units_Notes.pdf', name: 'BCA_C101_Problem_Solving_C_All_Units_Notes.pdf' };
  }

  if (id.includes('beee') || code.includes('BELE') || name.includes('electrical')) {
    return { url: '/BELE001_Basic_Electrical_and_Electronics_Engineering_notes.pdf', name: 'BELE001_BEEE_Notes.pdf' };
  }
  if (id.includes('aiml') || code.includes('BCSE-011') || code.includes('BCSE011') || name.includes('ai & ml')) {
    return { url: '/AIML_notes_handwritten.pdf', name: 'BCSE011_AIML_Notes.pdf' };
  }
  if (id.includes('m1') || id.includes('math') || code.includes('BMAT') || name.includes('mathematics')) {
    return { url: '/BMAT001_Mathematics_I_MMU_Handwritten_Notes.pdf', name: 'BMAT001_Maths_I_Notes.pdf' };
  }
  if (id.includes('c1') || id.includes('c-prog') || code.includes('BCSE-008') || code.includes('BCSE008') || name.includes('using c')) {
    return { url: '/BCSE008_Computational_and_Problem_Solving_using_C_notes.pdf', name: 'BCSE008_C_Programming_Notes.pdf' };
  }
  if (id.includes('webtech') || code.includes('BCSE-012') || code.includes('BCSE012') || name.includes('web')) {
    return { url: '/BCSE012_Fundamental_of_Web_Technologies_Long_Notes.pdf', name: 'BCSE012_Web_Technologies_Notes.pdf' };
  }
  if (id.includes('p1') || id.includes('phy') || code.includes('PHYS') || code.includes('BPHY') || name.includes('physics')) {
    return { url: '/Applied_Physics_Master_Notes.pdf', name: 'Applied_Physics_Notes.pdf' };
  }
  if (id.includes('py') || code.includes('BCSE-004') || code.includes('BCSE004') || name.includes('python')) {
    return { url: '/Python_Programming_Master_Notes.pdf', name: 'Python_Programming_Notes.pdf' };
  }
  if (id.includes('dsa') || code.includes('BCSE-007') || code.includes('BCSE007') || name.includes('data structure')) {
    return { url: '/Data_Structures_Master_Notes.pdf', name: 'Data_Structures_Notes.pdf' };
  }
  return { url: '/BELE001_Basic_Electrical_and_Electronics_Engineering_notes.pdf', name: `${sub.code || 'College'}_Notes.pdf` };
};

function getSubjectUnitPdfPrefix(sub) {
  const id = (sub?.id || '').toLowerCase();
  const code = (sub?.code || '').toUpperCase();
  if (id === 'sub-bca-c' || code === 'BCA-C101') return 'BCA-C101';
  if (id === 'sub-bca-cf' || code === 'BCA-C102') return 'BCA-C102';
  if (id === 'sub-bca-de' || code === 'BCA-C103') return 'BCA-C103';
  if (id === 'sub-bca-it' || code === 'BCA-C104') return 'BCA-C104';
  if (id === 'sub-bca-eng' || code === 'BCA-C105') return 'BCA-C105';
  if (id === 'sub-bca-uhv' || code === 'BCA-C106') return 'BCA-C106';
  if (id.includes('beee') || code.includes('BELE')) return 'BELE-001';
  if (id.includes('aiml') || code === 'BCSE-011') return 'BCSE-011';
  if (id.includes('m1') || code.includes('BMAT')) return 'BMAT-001';
  if (id.includes('c1') || code === 'BCSE-008') return 'BCSE-008';
  if (id.includes('webtech') || code === 'BCSE-012') return 'BCSE-012';
  if (id.includes('p1') || code.includes('PHYS') || code.includes('BPHY')) return 'BPHY-001';
  if (id.includes('py') || code === 'BCSE-004') return 'BCSE-004';
  if (id.includes('dsa') || code === 'BCSE-007') return 'BCSE-007';
  return null;
}

export default function NowShowing({ activeProgram = 'BTECH', onChangeProgram, onReadNotes, onOpenPapers, onNavigateTab }) {
  /* -----------------------------------------------------------------------
     STATE MANAGEMENT
     - selectedSem: Active Semester filter ('All', '1', '2')
     - searchQuery: User text input in search field
     ----------------------------------------------------------------------- */
  const [selectedSem, setSelectedSem] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const catalogRef = React.useRef(null);
  const [lastRead, setLastRead] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem(`acn_last_read_${activeProgram}`) || localStorage.getItem('acn_last_read') || 'null');
    } catch {
      return null;
    }
  });
  const [offlineSavedMap, setOfflineSavedMap] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('acn_offline_saved') || '{}');
    } catch {
      return {};
    }
  });
  const [savingSubjectId, setSavingSubjectId] = useState(null);

  useEffect(() => {
    const syncLastRead = () => {
      try {
        const raw = localStorage.getItem(`acn_last_read_${activeProgram}`) || localStorage.getItem('acn_last_read');
        setLastRead(raw ? JSON.parse(raw) : null);
      } catch {
        setLastRead(null);
      }
    };
    syncLastRead();
    window.addEventListener('acn-last-read-updated', syncLastRead);
    return () => window.removeEventListener('acn-last-read-updated', syncLastRead);
  }, [activeProgram]);

  const handleSaveSubjectOffline = async (e, sub) => {
    e.stopPropagation();
    if (!sub?.id || savingSubjectId === sub.id) return;
    setSavingSubjectId(sub.id);
    try {
      // 1. Preload & browser-cache the lazy JS/Markdown chunk for this subject
      await loadSubjectNotes(sub.id);
      // 2. Cache Master + Unit 1..4 PDFs via Service Worker (where registered)
      const masterPdf = getSubjectPdf(sub);
      const prefix = getSubjectUnitPdfPrefix(sub);
      const urls = [
        masterPdf?.url,
        ...(prefix ? [1, 2, 3, 4].map((n) => `/pdfs/units/${prefix}_Unit_${n}.pdf`) : [])
      ].filter(Boolean);

      if (navigator?.serviceWorker?.controller && urls.length) {
        await new Promise((resolve) => {
          const channel = new MessageChannel();
          const timer = setTimeout(resolve, 4000);
          channel.port1.onmessage = () => {
            clearTimeout(timer);
            resolve();
          };
          navigator.serviceWorker.controller.postMessage({ type: 'CACHE_SUBJECT_PDFS', urls }, [channel.port2]);
        });
      }
      const next = { ...offlineSavedMap, [sub.id]: Date.now() };
      setOfflineSavedMap(next);
      try { localStorage.setItem('acn_offline_saved', JSON.stringify(next)); } catch {}
    } catch {
      // Soft fail cleanly
    } finally {
      setSavingSubjectId(null);
    }
  };
  
  // Only present verified, active subjects with full notes ready, isolated strictly by degree program
  const activeSubjects = initialSubjects.filter(
    (sub) => isSubjectCardActive(sub) && (sub.program || 'BTECH') === activeProgram
  );

  useEffect(() => {
    setSelectedSem('All');
  }, [activeProgram]);

  /* -----------------------------------------------------------------------
     FILTER LOGIC
     Filters active subjects by Semester and Subject Name / Course Code
     ----------------------------------------------------------------------- */
  const filteredSubjects = activeSubjects.filter(sub => {
    const matchesSem = selectedSem === 'All' || sub.semester === Number(selectedSem);
    const matchesSearch = sub.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          sub.code.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesSem && matchesSearch;
  });

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>

      {/* PART A: HYBRID LIGHTWEIGHT 4DX WEBGL + 3-SECOND AUTO-SLIDES */}
      <HeroWebGLSlides
        onNavigate={(tab) => {
          if (tab === 'question-papers' && onOpenPapers) {
            onOpenPapers();
          } else if (onNavigateTab) {
            onNavigateTab(tab);
          }
        }}
        onScrollToCatalog={() => {
          catalogRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }}
      />

      {/* Continue Where You Left Off Card (if matches active program) */}
      {lastRead && lastRead.id && (lastRead.program || 'BTECH') === activeProgram && (() => {
        const matched = activeSubjects.find((s) => s.id === lastRead.id);
        if (!matched) return null;
        return (
          <div
            className="glass-panel"
            onClick={() => onReadNotes && onReadNotes({ ...matched, targetUnitNum: lastRead.unitNum || 1 })}
            style={{
              padding: '14px 18px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '12px',
              flexWrap: 'wrap',
              cursor: 'pointer',
              borderColor: 'rgba(16, 185, 129, 0.45)',
              background: 'linear-gradient(135deg, rgba(6, 78, 59, 0.35), rgba(15, 23, 42, 0.9))'
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', minWidth: 0 }}>
              <div style={{
                width: 38,
                height: 38,
                borderRadius: '10px',
                background: 'rgba(16, 185, 129, 0.18)',
                border: '1px solid rgba(52, 211, 153, 0.45)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexShrink: 0
              }}>
                <History size={18} color="#34d399" />
              </div>
              <div style={{ minWidth: 0 }}>
                <div style={{ fontSize: '0.7rem', fontWeight: 800, color: '#6ee7b7', textTransform: 'uppercase', letterSpacing: '0.6px' }}>
                  Continue Where You Left Off
                </div>
                <div style={{ fontSize: '0.96rem', fontWeight: 800, color: '#f8fafc', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                  {matched.code}: {matched.name} — Unit {lastRead.unitNum || 1}
                </div>
              </div>
            </div>
            <span style={{
              background: 'linear-gradient(135deg, #10b981, #06b6d4)',
              color: '#04121d',
              padding: '7px 14px',
              borderRadius: '8px',
              fontSize: '0.8rem',
              fontWeight: 800,
              display: 'inline-flex',
              alignItems: 'center',
              gap: '5px',
              flexShrink: 0
            }}>
              Resume Unit {lastRead.unitNum || 1} <ChevronRight size={14} />
            </span>
          </div>
        );
      })()}

      {/* -------------------------------------------------------------------
         PART B: SEMESTER FILTER TABS + SEARCH BAR (Clean, fast, no dead buttons)
         ------------------------------------------------------------------- */}
      <div ref={catalogRef} className="glass-panel" style={{ padding: '18px 20px', display: 'flex', flexDirection: 'column', gap: '14px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '12px' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', flexWrap: 'wrap' }}>
              <h2 style={{ fontSize: '1.25rem', fontWeight: 800, color: '#fff', margin: 0 }}>Subject Catalog</h2>
              {onChangeProgram && (
                <ProgramSwitcher activeProgram={activeProgram} onChangeProgram={onChangeProgram} compact />
              )}
            </div>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.82rem', margin: 0 }}>
              {activeProgram === 'BCA'
                ? 'BCA Program — Syllabus-Strict Lecture Notes, Solved Examples & Practice'
                : 'All 8 Core B.Tech Subjects with Complete Lecture Notes'}
            </p>
          </div>

          {/* Quick Search Input */}
          <div className="catalog-search-wrapper" style={{ minWidth: '260px', flex: '1', maxWidth: '380px', position: 'relative' }}>
            <input
              type="text"
              placeholder="Search by subject name or code (e.g. BEEE, Python)..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              style={{
                width: '100%',
                padding: '9px 14px 9px 36px',
                borderRadius: '8px',
                background: 'rgba(7, 9, 14, 0.85)',
                color: '#fff',
                border: '1px solid var(--border-dim)',
                fontSize: '0.84rem',
                outline: 'none',
                boxSizing: 'border-box'
              }}
            />
            <Search size={15} color="var(--text-dim)" style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)' }} />
          </div>
        </div>

        {/* Active Semester Filter Pills */}
        <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', alignItems: 'center' }}>
          {[
            { id: 'All', label: `All Subjects (${activeSubjects.length})` },
            { id: '1', label: `Semester 1 (${activeSubjects.filter(s => s.semester === 1).length} Subjects)` },
            { id: '2', label: `Semester 2 (${activeSubjects.filter(s => s.semester === 2).length} Subjects)` }
          ]
            .filter((tab) => tab.id === 'All' || activeSubjects.some((s) => s.semester === Number(tab.id)))
            .map(tab => {
            const isSelected = selectedSem === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setSelectedSem(tab.id)}
                style={{
                  padding: '7px 16px',
                  borderRadius: '20px',
                  fontSize: '0.82rem',
                  fontWeight: isSelected ? 800 : 600,
                  cursor: 'pointer',
                  background: isSelected ? 'var(--neon-cyan)' : 'rgba(255,255,255,0.06)',
                  color: isSelected ? '#030a16' : '#e2e8f0',
                  border: isSelected ? 'none' : '1px solid var(--border-dim)',
                  transition: 'all 0.15s ease',
                  userSelect: 'none'
                }}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>


      {/* -------------------------------------------------------------------
         PART C: SUBJECT CARDS GRID
         Renders every filtered subject with unit tags and action buttons
         ------------------------------------------------------------------- */}
      <div>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '18px' }}>
          <div>
            <h3 style={{ fontSize: '1.4rem', fontWeight: 800, color: '#fff' }}>Available Subjects & Unit Notes</h3>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }}>Showing {filteredSubjects.length} subjects for your selection</p>
          </div>
          <span className="badge-neon">{filteredSubjects.length} SUBJECTS</span>
        </div>

        <div className="subject-cards-grid">
          {filteredSubjects.map(sub => {
            return (
              <div 
                key={sub.id}
                className="glass-panel subject-catalog-card"
                onClick={() => onReadNotes && onReadNotes(sub)}
                style={{ cursor: 'pointer', transition: 'transform 0.2s ease, box-shadow 0.2s ease' }}
                title={`Open Notes Reader for ${sub.name}`}
              >
                {/* Subject Thumbnail Banner */}
                <div style={{ position: 'relative', height: '140px', overflow: 'hidden' }}>
                  <img 
                    src={sub.banner || '/images/dsa.jpg'} 
                    alt={sub.name}
                    onError={(e) => {
                      e.currentTarget.onerror = null;
                      e.currentTarget.src = '/images/dsa.jpg';
                    }}
                    style={{ 
                      width: '100%', 
                      height: '100%', 
                      objectFit: 'cover'
                    }}
                  />
                  <div style={{
                    position: 'absolute',
                    top: '10px',
                    right: '10px',
                    background: 'rgba(7,9,14,0.85)',
                    borderRadius: '6px',
                    padding: '4px 8px',
                    fontSize: '0.72rem',
                    fontWeight: 700,
                    color: 'var(--neon-cyan)',
                    border: '1px solid rgba(0,240,255,0.3)'
                  }}>
                    {sub.code}
                  </div>
                  <div style={{
                    position: 'absolute',
                    bottom: '8px',
                    left: '10px',
                    display: 'flex',
                    gap: '6px'
                  }}>
                    <span style={{ background: 'rgba(7,9,14,0.9)', color: 'var(--neon-amber)', fontSize: '0.7rem', padding: '2px 8px', borderRadius: '4px', fontWeight: 600 }}>
                      Semester {sub.semester}
                    </span>
                    <span style={{ background: 'rgba(7,9,14,0.9)', color: '#fff', fontSize: '0.7rem', padding: '2px 8px', borderRadius: '4px' }}>
                      {sub.credits} Credits
                    </span>
                  </div>
                </div>

                {/* Subject Information */}
                <div style={{ padding: '18px', flex: 1, display: 'flex', flexDirection: 'column' }}>
                  <h4 style={{ fontSize: '1.15rem', fontWeight: 800, color: '#fff', marginBottom: '6px' }}>
                    {sub.name}
                  </h4>
                  <p style={{ color: 'var(--text-muted)', fontSize: '0.82rem', marginBottom: '14px', flex: 1, lineHeight: 1.5 }}>
                    {sub.description.slice(0, 95)}...
                  </p>

                  {/* Available Unit Pills */}
                  <div style={{ marginBottom: '16px' }}>
                    <div style={{ fontSize: '0.72rem', color: 'var(--text-dim)', marginBottom: '6px', textTransform: 'uppercase', letterSpacing: '0.5px' }}>
                      Units Available:
                    </div>
                    <div style={{ display: 'flex', gap: '4px', flexWrap: 'wrap' }}>
                      {sub.units.map(u => (
                        <span key={u.num} style={{ background: 'rgba(255,255,255,0.05)', color: 'var(--text-main)', fontSize: '0.68rem', padding: '2px 6px', borderRadius: '4px' }}>
                          U{u.num} ({u.pages}p)
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Card Action Buttons */}
                  <div style={{ borderTop: '1px solid var(--border-dim)', paddingTop: '12px', marginTop: 'auto', display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                    <button 
                      className="btn-primary" 
                      style={{ 
                        flex: 1, 
                        padding: '8px 10px', 
                        fontSize: '0.82rem', 
                        justifyContent: 'center'
                      }}
                      onClick={(e) => {
                        e.stopPropagation();
                        onReadNotes && onReadNotes(sub);
                      }}
                      title="Read Notes"
                    >
                      <BookOpen size={14} /> Read Notes
                    </button>
                    <button
                      type="button"
                      className="btn-outline"
                      onClick={(e) => handleSaveSubjectOffline(e, sub)}
                      style={{
                        padding: '8px 10px',
                        fontSize: '0.78rem',
                        display: 'inline-flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        gap: '4px',
                        cursor: 'pointer',
                        borderColor: offlineSavedMap[sub.id] ? '#38bdf8' : 'rgba(148,163,184,0.35)',
                        color: offlineSavedMap[sub.id] ? '#7dd3fc' : '#cbd5e1',
                        background: offlineSavedMap[sub.id] ? 'rgba(56, 189, 248, 0.14)' : 'transparent',
                        fontWeight: 700
                      }}
                      title={offlineSavedMap[sub.id] ? 'Saved for offline reading' : 'Save notes & PDFs for offline exam access'}
                    >
                      {savingSubjectId === sub.id ? (
                        <span>Saving...</span>
                      ) : offlineSavedMap[sub.id] ? (
                        <><CheckCircle size={13} /> Offline</>
                      ) : (
                        <><HardDriveDownload size={13} /> Save</>
                      )}
                    </button>
                    {onOpenPapers && (
                      <button 
                        type="button"
                        className="btn-outline" 
                        style={{ 
                          padding: '8px 10px', 
                          fontSize: '0.82rem',
                          display: 'inline-flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          cursor: 'pointer',
                          borderColor: '#10b981',
                          color: '#34d399',
                          background: 'rgba(16, 185, 129, 0.1)',
                          fontWeight: 700
                        }}
                        title={`View 2026 Expected Question Paper for ${sub.name}`}
                        onClick={(e) => {
                          e.stopPropagation();
                          onOpenPapers(sub);
                        }}
                      >
                        <ClipboardCheck size={14} /> Papers
                      </button>
                    )}
                    {(() => {
                      const pdf = getSubjectPdf(sub);
                      if (!pdf.url) {
                        return (
                          <button
                            type="button"
                            className="btn-outline"
                            style={{
                              padding: '8px 12px',
                              fontSize: '0.82rem',
                              display: 'inline-flex',
                              alignItems: 'center',
                              justifyContent: 'center',
                              cursor: 'pointer'
                            }}
                            title="Open Notes Reader to Print / Save PDF"
                            onClick={(e) => {
                              e.stopPropagation();
                              onReadNotes && onReadNotes(sub);
                            }}
                          >
                            <Download size={14} color="var(--neon-cyan)" />
                          </button>
                        );
                      }
                      return (
                        <button 
                          type="button"
                          className="btn-outline" 
                          style={{ 
                            padding: '8px 12px', 
                            fontSize: '0.82rem',
                            display: 'inline-flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            textDecoration: 'none',
                            cursor: 'pointer'
                          }}
                          title={`Download ${pdf.name}`}
                          onClick={(e) => {
                            e.stopPropagation();
                            downloadPdf(pdf.url, pdf.name, sub.name);
                          }}
                        >
                          <Download size={14} color="var(--neon-cyan)" />
                        </button>
                      );
                    })()}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
