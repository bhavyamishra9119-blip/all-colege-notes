import fs from 'fs';
import path from 'path';
import crypto from 'crypto';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const clientDir = path.resolve(__dirname, '..');
const contentDir = path.join(clientDir, 'src', 'content');
const outFile = path.join(clientDir, 'src', 'data', 'flashcardsIndex.json');

const SUBJECT_META = {
  beee: { id: 'sub-beee', code: 'BELE-001', name: 'BEEE', program: 'BTECH' },
  math1: { id: 'sub-m1', code: 'BMAT-001', name: 'Mathematics I', program: 'BTECH' },
  c: { id: 'sub-c1', code: 'BCSE-008', name: 'C Programming', program: 'BTECH' },
  aiml: { id: 'sub-aiml', code: 'BCSE-011', name: 'AI & ML', program: 'BTECH' },
  webTech: { id: 'sub-webtech', code: 'BCSE-012', name: 'Web Technologies', program: 'BTECH' },
  physics: { id: 'sub-physics', code: 'BPHY-001', name: 'Applied Physics', program: 'BTECH' },
  python: { id: 'sub-python', code: 'BCSE-004', name: 'Python', program: 'BTECH' },
  dsa: { id: 'sub-dsa', code: 'BCSE-007', name: 'Data Structures', program: 'BTECH' },
  'bca-c': { id: 'sub-bca-c', code: 'BCA-C101', name: 'C Programming (BCA)', program: 'BCA' },
  'bca-cf': { id: 'sub-bca-cf', code: 'BCA-C102', name: 'Computer Fundamentals', program: 'BCA' },
  'bca-de': { id: 'sub-bca-de', code: 'BCA-C103', name: 'Digital Electronics', program: 'BCA' },
  'bca-it': { id: 'sub-bca-it', code: 'BCA-C104', name: 'Intro to IT', program: 'BCA' },
  'bca-eng': { id: 'sub-bca-eng', code: 'BCA-C105', name: 'English', program: 'BCA' },
  'bca-uhv': { id: 'sub-bca-uhv', code: 'BCA-C106', name: 'Universal Human Values', program: 'BCA' }
};

function stripFencesAndVisuals(md) {
  return String(md || '')
    .replace(/```[\s\S]*?```/g, '')
    .replace(/<step-diagrams[\s\S]*?<\/step-diagrams>/gi, '')
    .replace(/<svg[\s\S]*?<\/svg>/gi, '')
    .replace(/<div class="visual-[\s\S]*?<\/div>\s*<\/div>/gi, '');
}

function isCleanCardText(txt) {
  const s = String(txt || '').trim();
  if (s.length < 6 || s.length > 360) return false;
  if (/<(?:svg|div|table|step|script|iframe|path|rect|circle)/i.test(s)) return false;
  if (/^\s*[-:|=]+\s*$/.test(s)) return false;
  // Reject unbalanced $ delimiters
  const dollars = (s.replace(/\\\$/g, '').match(/\$/g) || []).length;
  if (dollars % 2 !== 0) return false;
  return true;
}

function cleanCell(cell) {
  return String(cell || '')
    .replace(/<br\s*\/?>/gi, ' · ')
    .replace(/\s+/g, ' ')
    .trim();
}

function makeStableCardId(subjectId, unitNum, frontText) {
  const hash = crypto
    .createHash('sha1')
    .update(`${subjectId}|u${unitNum}|${String(frontText || '').toLowerCase()}`)
    .digest('hex')
    .slice(0, 10);
  return `${subjectId}-u${unitNum}-${hash}`;
}

function extractCardsFromMarkdown(rawMd, meta, unitNum) {
  const clean = stripFencesAndVisuals(rawMd);
  const lines = clean.split(/\r?\n/);
  const cards = [];
  const seenFronts = new Set();
  const seenIds = new Set();

  const pushCard = (kind, front, back) => {
    const f = cleanCell(front);
    const b = cleanCell(back);
    if (!isCleanCardText(f) || !isCleanCardText(b)) return;
    if (f.toLowerCase() === b.toLowerCase()) return;
    const dedup = f.toLowerCase().slice(0, 80);
    if (seenFronts.has(dedup)) return;
    seenFronts.add(dedup);
    let id = makeStableCardId(meta.id, unitNum, f);
    if (seenIds.has(id)) {
      let n = 2;
      while (seenIds.has(`${id}-${n}`)) n += 1;
      id = `${id}-${n}`;
    }
    seenIds.add(id);
    cards.push({
      id,
      subjectId: meta.id,
      subjectCode: meta.code,
      subjectName: meta.name,
      program: meta.program,
      unit: unitNum,
      kind,
      front: f,
      back: b
    });
  };

  // 1. Extract high-yield callout bullets (Exam Traps & Important Highlights)
  let inCallout = null;
  for (const line of lines) {
    const trimmed = line.trim();
    if (/^>\s*(?:⚠️|🚨).*(?:MISTAKES|TRAP|AVOID)/i.test(trimmed)) {
      inCallout = 'Exam Trap';
      continue;
    }
    if (/^>\s*(?:📌|⚡).*(?:IMPORTANT|HIGHLIGHT|EXAM)/i.test(trimmed)) {
      inCallout = 'Key Rule';
      continue;
    }
    if (inCallout) {
      if (!trimmed.startsWith('>')) {
        inCallout = null;
        continue;
      }
      const bullet = trimmed.replace(/^>\s*[-*]?\s*/, '').trim();
      if (!bullet) continue;
      const colonIdx = bullet.indexOf(':');
      if (colonIdx > 4 && colonIdx < 80) {
        const title = bullet.slice(0, colonIdx).replace(/\*\*/g, '').trim();
        const body = bullet.slice(colonIdx + 1).trim();
        if (title && body) {
          pushCard(inCallout, `${inCallout}: ${title}`, body);
        }
      } else if (bullet.length >= 24) {
        pushCard(inCallout, `${inCallout} (${meta.name} Unit ${unitNum})`, bullet);
      }
    }
  }

  // 2. Extract clean 2-3 column comparison / formula table rows
  let tableHeaders = null;
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i].trim();
    if (line.startsWith('|') && line.endsWith('|')) {
      const cells = line.slice(1, -1).split('|').map(cleanCell);
      if (cells.every((c) => /^:?-{2,}:?$/.test(c))) continue;
      if (!tableHeaders) {
        tableHeaders = cells;
        continue;
      }
      if (cells.length >= 2 && cells.length <= 4 && cells[0] && cells[1]) {
        const col0 = cells[0].replace(/\*\*/g, '').trim();
        const h1 = (tableHeaders[1] || 'Details').replace(/\*\*/g, '').trim();
        const rest = cells.slice(1).filter(Boolean).join(' · ');
        const isFormula = /formula|equation|law|complexity|derivative/i.test(tableHeaders.join(' '));
        pushCard(
          isFormula ? 'Formula' : 'Concept',
          `${col0} — ${h1}?`,
          rest
        );
      }
    } else {
      tableHeaders = null;
    }
  }

  // Cap per unit to keep deck focused and high-signal (up to 14 cards per unit)
  return cards.slice(0, 14);
}

const allCards = [];
for (const folder of Object.keys(SUBJECT_META)) {
  const dir = path.join(contentDir, folder);
  if (!fs.existsSync(dir)) continue;
  const meta = SUBJECT_META[folder];
  const files = fs.readdirSync(dir).filter((f) => f.endsWith('.md') && !f.includes('solved-exam')).sort();
  const unitBuckets = { 1: [], 2: [], 3: [], 4: [] };

  for (const file of files) {
    const uMatch = file.match(/u(\d+)/i);
    const unitNum = uMatch ? Math.min(4, Math.max(1, Number(uMatch[1]))) : 1;
    const raw = fs.readFileSync(path.join(dir, file), 'utf8');
    unitBuckets[unitNum].push(...extractCardsFromMarkdown(raw, meta, unitNum));
  }

  for (const u of [1, 2, 3, 4]) {
    allCards.push(...unitBuckets[u].slice(0, 16));
  }
}

fs.writeFileSync(outFile, JSON.stringify(allCards, null, 2));
console.log(`Generated ${allCards.length} high-yield flashcards across ${new Set(allCards.map((c) => c.subjectId)).size} subjects -> ${path.relative(clientDir, outFile)}`);
