import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const contentDir = path.resolve(__dirname, '../src/content');
const outFile = path.resolve(__dirname, '../src/data/sectionSearchIndex.json');

const SLUG_TO_SUBJECT = {
  beee: { subjectId: 'sub-beee', code: 'BELE-001', name: 'Basic Electrical & Electronics Engineering', program: 'BTECH' },
  aiml: { subjectId: 'sub-aiml', code: 'BCSE-011', name: 'Fundamentals of AI & ML', program: 'BTECH' },
  math1: { subjectId: 'sub-m1', code: 'BMAT-001', name: 'Mathematics I', program: 'BTECH' },
  c: { subjectId: 'sub-c1', code: 'BCSE-008', name: 'Computational & Problem Solving in C', program: 'BTECH' },
  webtech: { subjectId: 'sub-webtech', code: 'BCSE-012', name: 'Fundamentals of Web Technologies', program: 'BTECH' },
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

function cleanHeading(raw) {
  return String(raw || '')
    .replace(/[`*_]/g, '')
    .replace(/^\d+\.\s*/, '')
    .trim();
}

const entries = [];
for (const slug of Object.keys(SLUG_TO_SUBJECT)) {
  const dir = path.join(contentDir, slug);
  if (!fs.existsSync(dir)) continue;
  const meta = SLUG_TO_SUBJECT[slug];
  const files = fs.readdirSync(dir).filter((f) => f.endsWith('.md')).sort();
  for (const file of files) {
    const unitMatch = file.match(/-u(\d+)-/i);
    if (!unitMatch) continue; // skip solved-exam extras or keep unit num
    const unitNum = Number(unitMatch[1]) || 1;
    const raw = fs.readFileSync(path.join(dir, file), 'utf8');
    const h1 = (raw.match(/^#\s+(.+)$/m) || [])[1];
    const h2s = [...raw.matchAll(/^##\s+(.+)$/gm)].map((m) => cleanHeading(m[1])).filter(Boolean);
    const title = cleanHeading(h1 || file.replace(/\.md$/, ''));
    const sectionId = file.replace(/\.md$/, '');
    if (title) {
      entries.push({
        id: `sec-${sectionId}`,
        type: 'sections',
        program: meta.program,
        subjectId: meta.subjectId,
        unitNum,
        sectionId,
        title,
        subtitle: `${meta.code} • ${meta.name} (Unit ${unitNum})`,
        badge: `${meta.code} U${unitNum}`,
        weightage: h2s.length ? `${h2s.length} Topics` : 'Syllabus Section',
        keywords: `${meta.name} ${meta.code} ${title} ${h2s.join(' ')}`
      });
    }
    for (const heading of h2s.slice(0, 6)) {
      entries.push({
        id: `h2-${sectionId}-${heading.toLowerCase().replace(/[^a-z0-9]+/g, '-').slice(0, 32)}`,
        type: 'sections',
        program: meta.program,
        subjectId: meta.subjectId,
        unitNum,
        sectionId,
        title: heading,
        subtitle: `${meta.code} • Unit ${unitNum} — ${title}`,
        badge: `${meta.code} TOPIC`,
        weightage: `Unit ${unitNum}`,
        keywords: `${meta.name} ${meta.code} ${title} ${heading}`
      });
    }
  }
}

fs.writeFileSync(outFile, JSON.stringify(entries, null, 2), 'utf8');
console.log(`Generated ${entries.length} section search index entries -> ${path.relative(process.cwd(), outFile)}`);
