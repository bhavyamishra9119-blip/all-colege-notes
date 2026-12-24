import React, { useState, useEffect, useRef, useMemo } from 'react';
import { Search, X, BookOpen, Zap, Compass, ArrowRight, CornerDownLeft, Sparkles, Hash, Bot, FileText } from 'lucide-react';
import { ACADEMIC_THEOREM_KB } from '../data/academicKnowledgeBase';
import SECTION_SEARCH_INDEX from '../data/sectionSearchIndex.json';

const SUBJECT_ID_MAP = {
  'math': 'sub-m1',
  'beee': 'sub-beee',
  'electrical': 'sub-beee',
  'physics': 'sub-p1',
  'python': 'sub-py',
  'c': 'sub-c1',
  'web': 'sub-webtech',
  'aiml': 'sub-aiml',
  'dsa': 'sub-dsa-bcse007',
  'data structures': 'sub-dsa-bcse007',
  'bca-c': 'sub-bca-c',
  'bca c': 'sub-bca-c',
  'bca-cf': 'sub-bca-cf',
  'computer fundamentals': 'sub-bca-cf',
  'ms office': 'sub-bca-cf',
  'bca-de': 'sub-bca-de',
  'digital electronics': 'sub-bca-de',
  'bca-it': 'sub-bca-it',
  'information technology': 'sub-bca-it',
  'bca-eng': 'sub-bca-eng',
  'english': 'sub-bca-eng',
  'bca-uhv': 'sub-bca-uhv',
  'universal human values': 'sub-bca-uhv'
};

export default function QuickSearchPalette({ isOpen, onClose, onSelectResult, onOpenAiStudio, subjects = [], activeProgram = 'BTECH' }) {
  const [query, setQuery] = useState('');
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [filterCategory, setFilterCategory] = useState('all'); // 'all' | 'theorems' | 'units' | 'formulas'
  const inputRef = useRef(null);
  const listRef = useRef(null);

  // Focus input automatically on open
  useEffect(() => {
    if (isOpen) {
      setQuery('');
      setSelectedIndex(0);
      setTimeout(() => inputRef.current?.focus(), 60);
    }
  }, [isOpen]);

  // Global Ctrl+K / Escape keyboard listeners
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (!isOpen) return;
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  // Aggregate searchable items
  const indexedItems = useMemo(() => {
    const items = [];

    // 1. Index All Subject Units
    subjects.forEach(sub => {
      if (Array.isArray(sub.units)) {
        sub.units.forEach(u => {
          items.push({
            id: `unit-${sub.id}-${u.unitNum || u.num || 1}`,
            type: 'units',
            title: `Unit ${u.unitNum || u.num || 1}: ${u.title}`,
            subtitle: `${sub.code} • ${sub.name}`,
            subjectId: sub.id,
            unitNum: u.unitNum || u.num || 1,
            badge: `${sub.code} UNIT ${u.unitNum || u.num || 1}`,
            weightage: u.examWeightage || '25 Marks',
            keywords: `${sub.name} ${sub.code} unit ${u.unitNum || u.num || 1} ${u.title} ${(u.topics || []).join(' ')}`
          });
        });
      }
    });

    // 1.5 Auto-Indexed Markdown Sections, Examples, Assignments, Revision, PYQs & Labs (All 14 Subjects across B.Tech + BCA)
    SECTION_SEARCH_INDEX.forEach((sec) => {
      items.push(sec);
    });

    // 2. Index Academic Knowledge Base Theorems & Concepts
    ACADEMIC_THEOREM_KB.forEach((th, idx) => {
      let matchedSubId = 'sub-beee';
      const subLower = (th.subject || '').toLowerCase();
      if (subLower.includes('math')) matchedSubId = 'sub-m1';
      else if (subLower.includes('physics')) matchedSubId = 'sub-p1';
      else if (subLower.includes('c programming') || subLower.includes('c language')) matchedSubId = 'sub-c1';
      else if (subLower.includes('python')) matchedSubId = 'sub-py';
      else if (subLower.includes('web')) matchedSubId = 'sub-webtech';
      else if (subLower.includes('aiml') || subLower.includes('intelligence')) matchedSubId = 'sub-aiml';
      else if (subLower.includes('dsa') || subLower.includes('data structure') || subLower.includes('algorithm')) matchedSubId = 'sub-dsa-bcse007';

      items.push({
        id: `kb-theorem-${idx}`,
        type: 'theorems',
        title: th.title,
        subtitle: th.subject,
        subjectId: matchedSubId,
        unitNum: 1, // default unit
        badge: 'EXAM THEOREM',
        weightage: 'Verified Syllabus',
        keywords: `${th.title} ${(th.keywords || []).join(' ')} ${th.subject}`
      });
    });

    // 3. Essential Engineering Formulas
    const CORE_FORMULAS = activeProgram === 'BCA'
      ? [
          { name: "5-Segment C RAM Memory Layout (Text, Data, BSS, Heap, Stack)", sub: "sub-bca-c", unit: 1, kw: "memory layout text data bss heap stack" },
          { name: "C Storage Classes (auto, register, static, extern)", sub: "sub-bca-c", unit: 1, kw: "storage class auto register static extern" },
          { name: "Call by Value vs Call by Reference & Recursion", sub: "sub-bca-c", unit: 2, kw: "call by reference recursion switch loop" },
          { name: "2D Array Row-Major Addressing & Binary Search", sub: "sub-bca-c", unit: 3, kw: "row major binary search bubble sort string macro" },
          { name: "8 Pointer Types & Dynamic Memory (malloc, calloc, realloc, free)", sub: "sub-bca-c", unit: 4, kw: "pointer wild dangling void malloc calloc realloc free struct union" },
          { name: "Computer Block Diagram, Generations & Quantum/Neuromorphic", sub: "sub-bca-cf", unit: 1, kw: "generations block diagram alu cu sram dram cache hit ratio ssd drive onedrive copilot" },
          { name: "Input, Output & Optical Scanning (OCR, OMR, MICR, AI Projectors)", sub: "sub-bca-cf", unit: 2, kw: "touch screen resistive capacitive laser inkjet dot matrix plotter ocr omr micr rfid camera" },
          { name: "Windows, Office 365 & MS Word (Mail Merge, Macros, Grammarly)", sub: "sub-bca-cf", unit: 3, kw: "windows control panel recycle bin office 365 word mail merge macro grammarly shortcut" },
          { name: "MS Excel ($A$1, SUM, IF, Validation, Charts) & PowerPoint + AI", sub: "sub-bca-cf", unit: 4, kw: "excel formula absolute reference freeze panes validation chart copilot powerpoint slide master action buttons speaker coach canva" },
          { name: "Number Systems, Gray/X-3/BCD, Complements & De Morgan", sub: "sub-bca-de", unit: 1, kw: "binary octal hex base conversion 8421 bcd excess-3 gray ascii ebcdic 1s 2s 9s 10s complement boolean de morgan" },
          { name: "7 Logic Gates, Half/Full Adders/Subtractors & K-Maps (Don't Cares)", sub: "sub-bca-de", unit: 2, kw: "nand nor xor xnor universal gate half adder full adder half subtractor sop pos minterm maxterm k-map karnaugh don't care" },
          { name: "MUX/DEMUX, BCD-Dec, IC Specs & Flip-Flops (RS, D, T, JK, M/S)", sub: "sub-bca-de", unit: 3, kw: "mux demux decoder encoder bcd decimal fan-in fan-out noise margin latch flip-flop jk master slave race around clock" },
          { name: "Shift Registers (SISO/SIPO/PISO/PIPO) & Counters (MOD-N, Ring, Johnson)", sub: "sub-bca-de", unit: 4, kw: "shift register siso sipo piso pipo ripple asynchronous synchronous mod-n ring johnson up down counter" },
          { name: "IT Components, Internet/Intranet/Extranet, ISPs & Topologies", sub: "sub-bca-it", unit: 1, kw: "information technology components arpanet intranet extranet isp pan lan man wan bus star ring mesh tree hybrid" },
          { name: "Search Engines, Meta-Search, URL, DNS, IPv4/IPv6, Modems & TCP/IP", sub: "sub-bca-it", unit: 2, kw: "web browser directory search engine meta search crawler inverted index url dns ip modem telnet ftp http tcp udp" },
          { name: "E-Mail Architecture (MUA/MTA/MDA), MIME, Newsgroups & SMTP/POP3/IMAP", sub: "sub-bca-it", unit: 3, kw: "email cc bcc mua mta mda mime base64 newsgroups mailing list chat room pgp smtp pop3 imap" },
          { name: "CIA Triad, Malware, Symmetric/Asymmetric, HTTPS, Digital Sign & IDS", sub: "sub-bca-it", unit: 4, kw: "privacy confidentiality integrity availability virus worm trojan ransomware phishing aes rsa https digital signature firewall ids ips" },
          { name: "8 Parts of Speech, Syntax Concord, Parallelism & Editing Rules", sub: "sub-bca-eng", unit: 1, kw: "parts of speech noun pronoun verb adjective adverb preposition conjunction interjection syntax concord editing dangling parallelism" },
          { name: "Legal Idioms (Ab initio, Bona fide, Sub judice), 1-Word & Homophones", sub: "sub-bca-eng", unit: 2, kw: "idioms legal maxims ab initio bona fide mala fide prima facie sub judice ultra vires pro bono caveat emptor perjury affidavit homophones homonyms confused" },
          { name: "Paragraph Unity/Coherence, Full-Block Official Letters & E-Mail Rules", sub: "sub-bca-eng", unit: 3, kw: "paragraph topic sentence unity coherence official letter application full block yours faithfully sincerely email cc bcc attachment" },
          { name: "Reading Comprehension (Skim/Scan/Tone) & 1/3rd Précis Writing Rules", sub: "sub-bca-eng", unit: 4, kw: "reading comprehension skimming scanning inference tone title precis summary one third indirect speech" },
          { name: "Value Education Guidelines, Self-Exploration, Natural Acceptance & Priority Triad", sub: "sub-bca-uhv", unit: 1, kw: "uhv value education self exploration natural acceptance experiential validation happiness prosperity priority triad responsibility" },
          { name: "Co-Existence of Self ('I') & Body, Sanyam/Swasthya & Prosperity vs Accumulation", sub: "sub-bca-uhv", unit: 2, kw: "self body instrument desires sanyam health swasthya prosperity accumulation gratitude interdependence" },
          { name: "Justice (9 Values), Trust (Intention/Competence), Respect & 4 Human Goals", sub: "sub-bca-uhv", unit: 3, kw: "justice nine values trust intention competence respect differentiation resolution fearlessness undivided society world family" },
          { name: "4 Orders of Nature, Existence as Co-Existence & Professional Ethics (a, b, c)", sub: "sub-bca-uhv", unit: 4, kw: "four orders material bio animal human recyclability self-regulation co-existence space professional ethics holistic technology home film" }
        ]
      : [
          { name: "Thevenin Equivalent Theorem (Vth, Rth)", sub: "sub-beee", unit: 1, kw: "thevenin vth rth open circuit terminal voltage" },
          { name: "Norton's Equivalent Current (In, Rn)", sub: "sub-beee", unit: 1, kw: "norton short circuit isc rn" },
          { name: "Maximum Power Transfer Theorem (Pmax = Vth^2 / 4Rth)", sub: "sub-beee", unit: 1, kw: "maximum power transfer theorem rl rth efficiency 50" },
          { name: "AC Series RLC Resonance (fr = 1/2pi*sqrt(LC))", sub: "sub-beee", unit: 2, kw: "resonance rlc series quality factor bandwidth" },
          { name: "Stokes' Phase Reversal & Newton's Rings", sub: "sub-p1", unit: 1, kw: "newton rings stokes lambda 2 diameter dark fringe" },
          { name: "Maxwell's Equations & Displacement Current", sub: "sub-p1", unit: 2, kw: "maxwell equations displacement current amp skin depth" },
          { name: "Schrödinger 1D Infinite Well Wavefunction", sub: "sub-p1", unit: 3, kw: "schrodinger wave equation quantum box energy levels" },
          { name: "Euler's Homogeneous Function Theorem", sub: "sub-m1", unit: 1, kw: "euler homogeneous degree partial differentiation" },
          { name: "Taylor & Maclaurin Power Series", sub: "sub-m1", unit: 2, kw: "taylor maclaurin expansion polynomial series" },
          { name: "Asymptotic Big-O / Omega / Theta Notations", sub: "sub-dsa-bcse007", unit: 1, kw: "big o omega theta asymptotic time complexity" },
          { name: "QuickSort Partition & Recurrence T(n) = 2T(n/2) + O(n)", sub: "sub-dsa-bcse007", unit: 2, kw: "quicksort partition pivot merge sort best worst" }
        ];

    CORE_FORMULAS.forEach((f, idx) => {
      items.push({
        id: `formula-${idx}`,
        type: 'formulas',
        title: f.name,
        subtitle: 'Core University Engineering Formula & Identity',
        subjectId: f.sub,
        unitNum: f.unit,
        badge: 'FORMULA',
        weightage: 'High Yield',
        keywords: `${f.name} ${f.kw}`
      });
    });

    return items;
  }, [subjects, activeProgram]);

  // Filtered & ranked multi-token + typo-tolerant results
  const filteredResults = useMemo(() => {
    const matchesCategory = (item) => {
      if (filterCategory === 'all') return true;
      if (filterCategory === 'concepts') return item.type === 'theorems' || item.type === 'formulas';
      if (filterCategory === 'practice') return item.type === 'assignments' || item.type === 'papers';
      if (filterCategory === 'labs_rev') return item.type === 'labs' || item.type === 'revision';
      return item.type === filterCategory;
    };

    const q = query.trim().toLowerCase();
    if (!q) {
      return indexedItems.filter(matchesCategory).slice(0, 18);
    }

    const tokens = q.split(/\s+/).filter(Boolean);
    const hasEditDist1 = (token, word) => {
      if (token.length < 4 || Math.abs(token.length - word.length) > 1) return false;
      let diffs = 0;
      let i = 0;
      let j = 0;
      while (i < token.length && j < word.length) {
        if (token[i] === word[j]) {
          i++;
          j++;
        } else {
          diffs++;
          if (diffs > 1) return false;
          if (token.length > word.length) i++;
          else if (word.length > token.length) j++;
          else {
            i++;
            j++;
          }
        }
      }
      if (i < token.length || j < word.length) diffs++;
      return diffs <= 1;
    };

    const scored = [];
    for (const item of indexedItems) {
      if (!matchesCategory(item)) continue;
      const tLow = (item.title || '').toLowerCase();
      const sLow = (item.subtitle || '').toLowerCase();
      const kLow = (item.keywords || '').toLowerCase();
      const combined = `${tLow} ${sLow} ${kLow}`;
      let words = null;

      let matchedCount = 0;
      let score = 0;
      for (const tok of tokens) {
        if (tLow.includes(tok)) {
          matchedCount++;
          score += tLow.startsWith(tok) ? 45 : 30;
        } else if (sLow.includes(tok)) {
          matchedCount++;
          score += 18;
        } else if (kLow.includes(tok)) {
          matchedCount++;
          score += 10;
        } else if (tok.length >= 4) {
          if (!words) words = combined.split(/[^a-z0-9]+/).filter((w) => w.length >= 3);
          if (words.some((w) => w.startsWith(tok) || hasEditDist1(tok, w))) {
            matchedCount++;
            score += 7;
          }
        }
      }

      if (matchedCount < tokens.length) continue;

      if (tLow === q) score += 140;
      else if (tLow.startsWith(q)) score += 90;
      else if (tLow.includes(q)) score += 55;
      if (item.type === 'theorems' || item.type === 'formulas') score += 16;
      if (item.type === 'sections' && item.badge && !item.badge.includes('PYQ')) score += 8;
      if (item.badge === 'EXAMPLE' || item.badge === 'DERIVATION') score += 12;
      if (!item.program || item.program === activeProgram) score += 22;

      scored.push({ item, score });
    }

    scored.sort((a, b) => b.score - a.score);
    return scored.slice(0, 22).map((s) => s.item);
  }, [indexedItems, query, filterCategory, activeProgram]);

  // Keyboard navigation
  const handleKeyDown = (e) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setSelectedIndex(prev => (prev + 1) % (filteredResults.length || 1));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setSelectedIndex(prev => (prev - 1 + (filteredResults.length || 1)) % (filteredResults.length || 1));
    } else if (e.key === 'Enter') {
      e.preventDefault();
      if (filteredResults[selectedIndex]) {
        executeSelection(filteredResults[selectedIndex]);
      }
    }
  };

  const executeSelection = (item) => {
    onSelectResult?.({
      subjectId: item.subjectId,
      unitNum: item.unitNum,
      sectionId: item.sectionId,
      topicTitle: item.title,
      targetTab: item.targetTab || 'notes-reader',
      query
    });
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="quick-search-backdrop" onClick={onClose}>
      <div 
        className="quick-search-palette-modal glass-panel" 
        onClick={e => e.stopPropagation()}
      >
        {/* Search Input Bar */}
        <div className="quick-search-header">
          <Search size={20} className="quick-search-icon" />
          <input
            ref={inputRef}
            type="text"
            className="quick-search-input"
            placeholder={
              activeProgram === 'BCA'
                ? 'Search BCA topics, C pointers, legal idioms, K-Maps, UHV... (e.g. malloc, Caveat Emptor, Sanyam)'
                : 'Search theorems, formulas, sections across B.Tech... (e.g. Thevenin, Fourier, Dijkstra)'
            }
            value={query}
            onChange={e => {
              setQuery(e.target.value);
              setSelectedIndex(0);
            }}
            onKeyDown={handleKeyDown}
          />
          <div className="quick-search-badges">
            <span className="search-kbd-pill">ESC to exit</span>
          </div>
          <button className="quick-search-close" onClick={onClose} title="Close search">
            <X size={18} />
          </button>
        </div>

        {/* Category Pills Filter */}
        <div className="quick-search-categories">
          {[
            { id: 'all', label: 'All Results', count: indexedItems.length },
            { id: 'sections', label: 'Notes & Topics', icon: FileText },
            { id: 'concepts', label: 'Theorems & Formulas', icon: Zap },
            { id: 'practice', label: 'Assignments & PYQs', icon: Hash },
            { id: 'labs_rev', label: 'Labs & Revision', icon: BookOpen },
            { id: 'units', label: 'Units', icon: Compass }
          ].map(cat => (
            <button
              key={cat.id}
              className={`search-cat-pill ${filterCategory === cat.id ? 'active' : ''}`}
              onClick={() => {
                setFilterCategory(cat.id);
                setSelectedIndex(0);
              }}
            >
              {cat.icon && <cat.icon size={13} />}
              <span>{cat.label}</span>
            </button>
          ))}
        </div>

        {/* Results List */}
        <div className="quick-search-list" ref={listRef}>
          {filteredResults.length === 0 ? (
            <div className="quick-search-empty">
              <Sparkles size={28} style={{ color: 'var(--neon-cyan)', opacity: 0.7, marginBottom: 8 }} />
              <p style={{ fontWeight: 700, color: '#fff', fontSize: '0.95rem' }}>No direct matches found</p>
              <p style={{ color: 'var(--text-dim)', fontSize: '0.82rem', marginTop: 4 }}>
                Try searching for <em>Thevenin</em>, <em>Taylor series</em>, <em>Maxwell</em>, <em>Unit 1</em>, or ask Bhavya's AI Assistant below.
              </p>
              {onOpenAiStudio && query.trim() && (
                <button
                  type="button"
                  onClick={() => {
                    onOpenAiStudio({ mode: 'builder', style: 'balanced', topic: query.trim() });
                    onClose();
                  }}
                  style={{
                    marginTop: 12,
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '7px',
                    padding: '8px 14px',
                    borderRadius: '8px',
                    border: '1px solid rgba(0, 240, 255, 0.45)',
                    background: 'rgba(0, 240, 255, 0.14)',
                    color: '#67e8f9',
                    fontWeight: 700,
                    fontSize: '0.82rem',
                    cursor: 'pointer'
                  }}
                >
                  <Bot size={15} /> Build Custom AI Notes for "{query.trim()}"
                </button>
              )}
            </div>
          ) : (
            <>
              {filteredResults.map((item, idx) => {
                const isSelected = idx === selectedIndex;
                return (
                  <div
                    key={item.id}
                    className={`quick-search-item ${isSelected ? 'selected' : ''}`}
                    onClick={() => executeSelection(item)}
                    onMouseEnter={() => setSelectedIndex(idx)}
                  >
                    <div className="search-item-icon">
                      {item.type === 'formulas' ? <Zap size={16} /> : item.type === 'sections' ? <FileText size={16} /> : item.type === 'theorems' ? <BookOpen size={16} /> : <Compass size={16} />}
                    </div>

                    <div className="search-item-info">
                      <div className="search-item-title-row">
                        <span className="search-item-title">{item.title}</span>
                        <span className="search-item-badge">{item.badge}</span>
                      </div>
                      <div className="search-item-sub-row">
                        <span className="search-item-subtitle">{item.subtitle}</span>
                        {item.weightage && (
                          <span className="search-item-weightage">• {item.weightage}</span>
                        )}
                      </div>
                    </div>

                    <div className="search-item-action">
                      {isSelected ? (
                        <span className="search-enter-hint">
                          Jump <CornerDownLeft size={13} />
                        </span>
                      ) : (
                        <ArrowRight size={14} className="search-arrow" />
                      )}
                    </div>
                  </div>
                );
              })}
              {onOpenAiStudio && query.trim() && (
                <div
                  className="quick-search-item"
                  onClick={() => {
                    onOpenAiStudio({ mode: 'builder', style: 'balanced', topic: query.trim() });
                    onClose();
                  }}
                >
                  <div className="search-item-icon">
                    <Bot size={16} />
                  </div>
                  <div className="search-item-info">
                    <div className="search-item-title-row">
                      <span className="search-item-title">Ask Bhavya's AI / Build Custom Notes: "{query.trim()}"</span>
                      <span className="search-item-badge">AI STUDIO</span>
                    </div>
                    <div className="search-item-sub-row">
                      <span className="search-item-subtitle">Generate Text-Heavy, Diagram/Flowchart-Heavy, or Exam Cram notes</span>
                    </div>
                  </div>
                  <div className="search-item-action">
                    <ArrowRight size={14} className="search-arrow" />
                  </div>
                </div>
              )}
            </>
          )}
        </div>

        {/* Footer info */}
        <div className="quick-search-footer">
          <div className="footer-keys">
            <span><kbd>↑</kbd> <kbd>↓</kbd> Navigate</span>
            <span><kbd>↵</kbd> Select & Open</span>
            <span><kbd>Esc</kbd> Close</span>
          </div>
          <div className="footer-status">
            <span>⚡ High-Yield Exam KB Indexed</span>
          </div>
        </div>
      </div>
    </div>
  );
}
