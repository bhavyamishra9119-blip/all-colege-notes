import fs from 'fs';
import path from 'path';
import { fileURLToPath, pathToFileURL } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const contentDir = path.resolve(__dirname, '../src/content');
const dataDir = path.resolve(__dirname, '../src/data');
const outFile = path.resolve(__dirname, '../src/data/sectionSearchIndex.json');

const SLUG_TO_SUBJECT = {
  beee: { subjectId: 'sub-beee', code: 'BELE-001', name: 'Basic Electrical & Electronics Engineering', program: 'BTECH' },
  aiml: { subjectId: 'sub-aiml', code: 'BCSE-011', name: 'Fundamentals of AI & ML', program: 'BTECH' },
  math1: { subjectId: 'sub-m1', code: 'BMAT-001', name: 'Mathematics I', program: 'BTECH' },
  c: { subjectId: 'sub-c1', code: 'BCSE-008', name: 'Computational & Problem Solving in C', program: 'BTECH' },
  webTech: { subjectId: 'sub-webtech', code: 'BCSE-012', name: 'Fundamentals of Web Technologies', program: 'BTECH' },
  physics: { subjectId: 'sub-p1', code: 'PHYS102', name: 'Applied Physics', program: 'BTECH' },
  python: { subjectId: 'sub-py', code: 'BCSE-004', name: 'Python Programming', program: 'BTECH' },
  dsa: { subjectId: 'sub-dsa-bcse007', code: 'BCSE-007', name: 'Data Structures & Algorithms', program: 'BTECH' },
  'bca-c': { subjectId: 'sub-bca-c', code: 'BCA-C101', name: 'Problem Solving using C', program: 'BCA' },
  'bca-cf': { subjectId: 'sub-bca-cf', code: 'BCA-C102', name: 'Computer Fundamentals & MS Office', program: 'BCA' },
  'bca-de': { subjectId: 'sub-bca-de', code: 'BCA-C103', name: 'Digital Electronics', program: 'BCA' },
  'bca-it': { subjectId: 'sub-bca-it', code: 'BCA-C104', name: 'Introduction to Information Technology', program: 'BCA' },
  'bca-eng': { subjectId: 'sub-bca-eng', code: 'BCA-C105', name: 'English', program: 'BCA' },
  'bca-uhv': { subjectId: 'sub-bca-uhv', code: 'BCA-C106', name: 'Universal Human Values', program: 'BCA' }
};

const CODE_OR_KEY_TO_META = {
  'BELE-001': SLUG_TO_SUBJECT.beee,
  'EE101': SLUG_TO_SUBJECT.beee,
  'BCSE-011': SLUG_TO_SUBJECT.aiml,
  'BMAT-001': SLUG_TO_SUBJECT.math1,
  'BCSE-008': SLUG_TO_SUBJECT.c,
  'BCSE-001': SLUG_TO_SUBJECT.c,
  'CS102': SLUG_TO_SUBJECT.c,
  'BCSE-012': SLUG_TO_SUBJECT.webTech,
  'PHYS102': SLUG_TO_SUBJECT.physics,
  'BPHY-001': SLUG_TO_SUBJECT.physics,
  'BCSE-004': SLUG_TO_SUBJECT.python,
  'PYTHON': SLUG_TO_SUBJECT.python,
  'BCSE-007': SLUG_TO_SUBJECT.dsa,
  'BCA-C101': SLUG_TO_SUBJECT['bca-c'],
  'BCA-C102': SLUG_TO_SUBJECT['bca-cf'],
  'BCA-C103': SLUG_TO_SUBJECT['bca-de'],
  'BCA-C104': SLUG_TO_SUBJECT['bca-it'],
  'BCA-C105': SLUG_TO_SUBJECT['bca-eng'],
  'BCA-C106': SLUG_TO_SUBJECT['bca-uhv'],
  beee: SLUG_TO_SUBJECT.beee,
  aiml: SLUG_TO_SUBJECT.aiml,
  math1: SLUG_TO_SUBJECT.math1,
  c: SLUG_TO_SUBJECT.c,
  webTech: SLUG_TO_SUBJECT.webTech,
  physics: SLUG_TO_SUBJECT.physics,
  python: SLUG_TO_SUBJECT.python,
  dsa: SLUG_TO_SUBJECT.dsa,
  bcaC: SLUG_TO_SUBJECT['bca-c'],
  bcaCF: SLUG_TO_SUBJECT['bca-cf'],
  bcaDE: SLUG_TO_SUBJECT['bca-de'],
  bcaIT: SLUG_TO_SUBJECT['bca-it'],
  bcaEng: SLUG_TO_SUBJECT['bca-eng'],
  bcaUHV: SLUG_TO_SUBJECT['bca-uhv']
};

function cleanText(raw) {
  return String(raw || '')
    .replace(/<svg[\s\S]*?<\/svg>/gi, ' ')
    .replace(/```[\s\S]*?```/g, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/[$`*_#|>]/g, ' ')
    .replace(/\\[a-zA-Z]+/g, ' ')
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/\s+/g, ' ')
    .trim();
}

function cleanHeading(raw) {
  return cleanText(raw).replace(/^\d+(?:\.\d+)*\.?\s*/, '').trim();
}

function resolveMeta(codeOrName, fallbackName = '') {
  const code = String(codeOrName || '').trim().toUpperCase();
  if (CODE_OR_KEY_TO_META[code]) return CODE_OR_KEY_TO_META[code];
  const s = `${codeOrName || ''} ${fallbackName || ''}`.toLowerCase();
  if (s.includes('bca') && s.includes('human values')) return SLUG_TO_SUBJECT['bca-uhv'];
  if (s.includes('bca') && s.includes('english')) return SLUG_TO_SUBJECT['bca-eng'];
  if (s.includes('bca') && s.includes('information technology')) return SLUG_TO_SUBJECT['bca-it'];
  if (s.includes('bca') && s.includes('digital')) return SLUG_TO_SUBJECT['bca-de'];
  if (s.includes('bca') && (s.includes('fundamental') || s.includes('office'))) return SLUG_TO_SUBJECT['bca-cf'];
  if (s.includes('bca') && s.includes('problem solving')) return SLUG_TO_SUBJECT['bca-c'];
  if (s.includes('beee') || s.includes('electrical')) return SLUG_TO_SUBJECT.beee;
  if (s.includes('ai') || s.includes('machine learning') || s.includes('aiml')) return SLUG_TO_SUBJECT.aiml;
  if (s.includes('math')) return SLUG_TO_SUBJECT.math1;
  if (s.includes('web')) return SLUG_TO_SUBJECT.webTech;
  if (s.includes('physics')) return SLUG_TO_SUBJECT.physics;
  if (s.includes('python')) return SLUG_TO_SUBJECT.python;
  if (s.includes('data structure') || s.includes('dsa')) return SLUG_TO_SUBJECT.dsa;
  if (s.includes('problem solving') || s.includes(' c ')) return SLUG_TO_SUBJECT.c;
  return null;
}

const entries = [];
const seenIds = new Set();
const pushEntry = (entry) => {
  if (!entry.title || !entry.subjectId) return;
  let id = entry.id;
  if (seenIds.has(id)) id = `${id}-${entries.length}`;
  seenIds.add(id);
  entries.push({ ...entry, id });
};

// 1. Index ALL 195 Markdown sections, sub-headings, examples, derivations & body keywords
for (const slug of Object.keys(SLUG_TO_SUBJECT)) {
  const dir = path.join(contentDir, slug);
  if (!fs.existsSync(dir)) continue;
  const meta = SLUG_TO_SUBJECT[slug];
  const files = fs.readdirSync(dir).filter((f) => f.endsWith('.md')).sort();
  for (const file of files) {
    const unitMatch = file.match(/u(\d+)/i);
    const unitNum = unitMatch ? Number(unitMatch[1]) || 1 : 1;
    const raw = fs.readFileSync(path.join(dir, file), 'utf8');
    const sectionId = file.replace(/\.md$/, '');
    const isSolvedExam = /solved-exam/i.test(file);

    const firstHeadingMatch = raw.match(/^(#{1,4})\s+(.+)$/m);
    const headings = [...raw.matchAll(/^(#{1,4})\s+(.+)$/gm)]
      .map((m) => ({ level: m[1].length, text: cleanHeading(m[2]), raw: cleanText(m[2]), index: m.index }))
      .filter((h) => h.text.length >= 3);

    const primaryTitle = isSolvedExam
      ? `Solved University Exam Questions (Unit ${unitNum})`
      : (headings[0]?.text || cleanHeading(firstHeadingMatch?.[2] || `${meta.name} Unit ${unitNum}`));

    const plainBodySnippet = cleanText(raw).slice(0, 520);
    const allHeadingWords = headings.map((h) => h.text).join(' ');

    pushEntry({
      id: `sec-${sectionId}`,
      type: 'sections',
      targetTab: 'notes-reader',
      program: meta.program,
      subjectId: meta.subjectId,
      unitNum,
      sectionId,
      title: primaryTitle,
      subtitle: `${meta.code} • ${meta.name} (Unit ${unitNum})`,
      badge: isSolvedExam ? `${meta.code} PYQ` : `${meta.code} U${unitNum}`,
      weightage: isSolvedExam ? 'Solved Exam' : `${headings.length} Subtopics`,
      keywords: `${meta.name} ${meta.code} unit ${unitNum} ${primaryTitle} ${allHeadingWords} ${plainBodySnippet}`
    });

    // Index every h2 / h3 / h4 topic with local context snippet for multi-word deep search
    for (let i = 0; i < headings.length; i++) {
      const h = headings[i];
      if (h.text === primaryTitle) continue;
      const nextIdx = headings[i + 1]?.index ?? raw.length;
      const localBody = cleanText(raw.slice(h.index, Math.min(nextIdx, h.index + 900))).slice(0, 260);
      pushEntry({
        id: `hd-${sectionId}-${i}`,
        type: 'sections',
        targetTab: 'notes-reader',
        program: meta.program,
        subjectId: meta.subjectId,
        unitNum,
        sectionId,
        title: h.text,
        subtitle: `${meta.code} • Unit ${unitNum} — ${primaryTitle}`,
        badge: `${meta.code} U${unitNum}`,
        weightage: `Topic`,
        keywords: `${meta.name} ${meta.code} unit ${unitNum} ${primaryTitle} ${h.text} ${localBody}`
      });
    }

    // Index <example> and <derivation> titles
    for (const m of raw.matchAll(/<(example|derivation)\b[^>]*title="([^"]+)"[^>]*>([\s\S]*?)<\/\1>/gi)) {
      const tag = m[1].toLowerCase();
      const exTitle = cleanText(m[2]);
      const exBody = cleanText(m[3]).slice(0, 240);
      pushEntry({
        id: `${tag}-${sectionId}-${entries.length}`,
        type: 'sections',
        targetTab: 'notes-reader',
        program: meta.program,
        subjectId: meta.subjectId,
        unitNum,
        sectionId,
        title: exTitle,
        subtitle: `${meta.code} • Unit ${unitNum} ${tag === 'derivation' ? 'Derivation' : 'Worked Example'}`,
        badge: tag === 'derivation' ? 'DERIVATION' : 'EXAMPLE',
        weightage: `Unit ${unitNum}`,
        keywords: `${meta.name} ${meta.code} unit ${unitNum} ${exTitle} ${exBody}`
      });
    }
  }
}

// 2. Index Assignments across all 14 subjects
const ASSIGN_FILES = [
  { file: 'beeeAssignments.js', meta: SLUG_TO_SUBJECT.beee },
  { file: 'math1Assignments.js', meta: SLUG_TO_SUBJECT.math1 },
  { file: 'cAssignments.js', meta: SLUG_TO_SUBJECT.c },
  { file: 'aimlAssignments.js', meta: SLUG_TO_SUBJECT.aiml },
  { file: 'webTechAssignments.js', meta: SLUG_TO_SUBJECT.webTech },
  { file: 'physicsAssignments.js', meta: SLUG_TO_SUBJECT.physics },
  { file: 'pythonAssignments.js', meta: SLUG_TO_SUBJECT.python },
  { file: 'dsaAssignments.js', meta: SLUG_TO_SUBJECT.dsa },
  { file: 'bcaCAssignments.js', meta: SLUG_TO_SUBJECT['bca-c'] },
  { file: 'bcaCFAssignments.js', meta: SLUG_TO_SUBJECT['bca-cf'] },
  { file: 'bcaDEAssignments.js', meta: SLUG_TO_SUBJECT['bca-de'] },
  { file: 'bcaITAssignments.js', meta: SLUG_TO_SUBJECT['bca-it'] },
  { file: 'bcaEngAssignments.js', meta: SLUG_TO_SUBJECT['bca-eng'] },
  { file: 'bcaUHVAssignments.js', meta: SLUG_TO_SUBJECT['bca-uhv'] }
];

for (const { file, meta } of ASSIGN_FILES) {
  const full = path.join(dataDir, 'assignments', file);
  if (!fs.existsSync(full)) continue;
  const mod = await import(pathToFileURL(full).href);
  const bank = mod.default || {};
  for (const [secKey, qList] of Object.entries(bank)) {
    if (!Array.isArray(qList)) continue;
    const uMatch = secKey.match(/u(\d+)/i);
    const unitNum = uMatch ? Number(uMatch[1]) || 1 : 1;
    for (const qObj of qList) {
      const qClean = cleanText(qObj.q || '');
      if (!qClean) continue;
      pushEntry({
        id: `asg-${qObj.id || `${secKey}-${entries.length}`}`,
        type: 'assignments',
        targetTab: 'assignments',
        program: meta.program,
        subjectId: meta.subjectId,
        unitNum,
        sectionId: secKey,
        title: qClean.slice(0, 110) + (qClean.length > 110 ? '…' : ''),
        subtitle: `${meta.code} Assignment • Unit ${unitNum} (${qObj.marks || 'Practice'})`,
        badge: `ASSIGNMENT ${qObj.marks || ''}`.trim(),
        weightage: qObj.level ? qObj.level.toUpperCase() : 'Practice',
        keywords: `${meta.name} ${meta.code} assignment unit ${unitNum} ${qClean} ${cleanText(qObj.ans || '').slice(0, 180)}`
      });
    }
  }
}

// 3. Index Exam Revision Notes
try {
  const revMod = await import(pathToFileURL(path.join(dataDir, 'examRevisionNotesData.js')).href);
  const list = revMod.examRevisionNotes || [];
  for (const item of list) {
    const meta = resolveMeta(item.code, item.subject);
    if (!meta) continue;
    for (const u of item.units || []) {
      const unitNum = Number(u.unitNum) || 1;
      for (const kt of u.keyTheories || []) {
        const term = cleanText(kt.term);
        if (!term) continue;
        pushEntry({
          id: `rev-${item.id}-u${unitNum}-${entries.length}`,
          type: 'revision',
          targetTab: 'short-notes',
          program: meta.program,
          subjectId: meta.subjectId,
          unitNum,
          title: term,
          subtitle: `${meta.code} Exam Revision • Unit ${unitNum}: ${cleanText(u.title)}`,
          badge: 'REVISION',
          weightage: u.weightage || 'High Yield',
          keywords: `${meta.name} ${meta.code} revision ${term} ${cleanText(kt.definition).slice(0, 200)}`
        });
      }
    }
  }
} catch (err) {
  console.warn('Revision index skipped:', err.message);
}

// 4. Index Expected Question Papers
try {
  const qpMod = await import(pathToFileURL(path.join(dataDir, 'questionPapersData.js')).href);
  const papers = qpMod.expectedQuestionPapers || [];
  for (const p of papers) {
    const meta = resolveMeta(p.code, p.subject);
    if (!meta) continue;
    const allQs = [
      ...(p.sectionA?.questions || []),
      ...((p.sectionB?.units || []).flatMap((u) => u.questions || []))
    ];
    for (const q of allQs) {
      const qTxt = cleanText(q.question || q.q || '');
      if (!qTxt) continue;
      const uMatch = String(q.unit || '').match(/(\d+)/);
      const unitNum = uMatch ? Number(uMatch[1]) : 1;
      pushEntry({
        id: `pyq-${p.id}-${entries.length}`,
        type: 'papers',
        targetTab: 'question-papers',
        program: meta.program,
        subjectId: meta.subjectId,
        unitNum,
        title: qTxt.slice(0, 110) + (qTxt.length > 110 ? '…' : ''),
        subtitle: `${meta.code} Expected PYQ • ${q.qNum || ''} (${q.marks || 2}M)`,
        badge: 'PYQ PAPER',
        weightage: q.expectedFrequency || `${q.marks || 2} Marks`,
        keywords: `${meta.name} ${meta.code} pyq question paper ${qTxt} ${cleanText(q.modelAnswer || '').slice(0, 160)}`
      });
    }
  }
} catch (err) {
  console.warn('Question papers index skipped:', err.message);
}

// 5. Index Lab Manuals
try {
  const labMod = await import(pathToFileURL(path.join(dataDir, 'labManualsData.js')).href);
  const manuals = labMod.comprehensiveLabManuals || [];
  for (const man of manuals) {
    const meta = resolveMeta(man.code, man.subject || man.title);
    if (!meta) continue;
    for (const exp of man.experiments || []) {
      const expTitle = cleanText(exp.title);
      if (!expTitle) continue;
      pushEntry({
        id: `lab-${man.id}-${exp.expNo || entries.length}`,
        type: 'labs',
        targetTab: 'downloads-lab',
        program: meta.program,
        subjectId: meta.subjectId,
        unitNum: 1,
        title: `Exp ${exp.expNo}: ${expTitle}`,
        subtitle: `${meta.code} Lab Manual • ${cleanText(man.subject || man.title)}`,
        badge: 'LAB EXP',
        weightage: 'Practical',
        keywords: `${meta.name} ${meta.code} lab experiment ${expTitle} ${cleanText(exp.objective || '').slice(0, 180)}`
      });
    }
  }
} catch (err) {
  console.warn('Lab manuals index skipped:', err.message);
}

fs.writeFileSync(outFile, JSON.stringify(entries, null, 2), 'utf8');
console.log(`Generated ${entries.length} full-curriculum search index entries -> ${path.relative(process.cwd(), outFile)}`);
