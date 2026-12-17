// Lazy-loaded Assignment & Practice Question Banks (code-split per subject)
import { beeeUnitsData, beeeSubjectDetails } from '../beeeNotesData';
import { math1UnitsData, math1SubjectDetails } from '../math1NotesData';
import { cUnitsData, cSubjectDetails } from '../cNotesData';
import { aimlUnitsData, aimlSubjectDetails } from '../aimlNotesData';
import { webTechUnitsData, webTechSubjectDetails } from '../webTechNotesData';
import { physicsUnitsData, physicsSubjectDetails } from '../physicsNotesData';
import { pythonUnitsData, pythonSubjectDetails } from '../pythonNotesData';
import { dsaUnitsData, dsaSubjectDetails } from '../dsaNotesData';
import { bcaCUnitsData, bcaCSubjectDetails } from '../bcaCNotesData';
import { bcaCFUnitsData, bcaCFSubjectDetails } from '../bcaCFNotesData';
import { bcaDEUnitsData, bcaDESubjectDetails } from '../bcaDENotesData';
import { bcaITUnitsData, bcaITSubjectDetails } from '../bcaITNotesData';
import { bcaEngUnitsData, bcaEngSubjectDetails } from '../bcaEngNotesData';
import { bcaUHVUnitsData, bcaUHVSubjectDetails } from '../bcaUHVNotesData';

export const ASSIGNMENT_SUBJECTS = [
  {
    key: 'math1',
    program: 'BTECH',
    id: math1SubjectDetails.id,
    code: math1SubjectDetails.code,
    name: math1SubjectDetails.name,
    shortName: 'Mathematics I',
    units: math1UnitsData
  },
  {
    key: 'beee',
    program: 'BTECH',
    id: beeeSubjectDetails.id,
    code: beeeSubjectDetails.code,
    name: beeeSubjectDetails.name,
    shortName: 'BEEE',
    units: beeeUnitsData
  },
  {
    key: 'c',
    program: 'BTECH',
    id: cSubjectDetails.id,
    code: cSubjectDetails.code,
    name: cSubjectDetails.name,
    shortName: 'C Programming',
    units: cUnitsData
  },
  {
    key: 'aiml',
    program: 'BTECH',
    id: aimlSubjectDetails.id,
    code: aimlSubjectDetails.code,
    name: aimlSubjectDetails.name,
    shortName: 'AI & ML',
    units: aimlUnitsData
  },
  {
    key: 'webTech',
    program: 'BTECH',
    id: webTechSubjectDetails.id,
    code: webTechSubjectDetails.code,
    name: webTechSubjectDetails.name,
    shortName: 'Web Tech',
    units: webTechUnitsData
  },
  {
    key: 'physics',
    program: 'BTECH',
    id: physicsSubjectDetails.id,
    code: physicsSubjectDetails.code,
    name: physicsSubjectDetails.name,
    shortName: 'Applied Physics',
    units: physicsUnitsData
  },
  {
    key: 'python',
    program: 'BTECH',
    id: pythonSubjectDetails.id,
    code: pythonSubjectDetails.code,
    name: pythonSubjectDetails.name,
    shortName: 'Python',
    units: pythonUnitsData
  },
  {
    key: 'dsa',
    program: 'BTECH',
    id: dsaSubjectDetails.id,
    code: dsaSubjectDetails.code,
    name: dsaSubjectDetails.name,
    shortName: 'DSA',
    units: dsaUnitsData
  },
  {
    key: 'bcaC',
    program: 'BCA',
    id: bcaCSubjectDetails.id,
    code: bcaCSubjectDetails.code,
    name: bcaCSubjectDetails.name,
    shortName: 'Problem Solving in C (BCA)',
    units: bcaCUnitsData
  },
  {
    key: 'bcaCF',
    program: 'BCA',
    id: bcaCFSubjectDetails.id,
    code: bcaCFSubjectDetails.code,
    name: bcaCFSubjectDetails.name,
    shortName: 'Computer Fundamentals & MS Office (BCA)',
    units: bcaCFUnitsData
  },
  {
    key: 'bcaDE',
    program: 'BCA',
    id: bcaDESubjectDetails.id,
    code: bcaDESubjectDetails.code,
    name: bcaDESubjectDetails.name,
    shortName: 'Digital Electronics (BCA)',
    units: bcaDEUnitsData
  },
  {
    key: 'bcaIT',
    program: 'BCA',
    id: bcaITSubjectDetails.id,
    code: bcaITSubjectDetails.code,
    name: bcaITSubjectDetails.name,
    shortName: 'Introduction to IT (BCA)',
    units: bcaITUnitsData
  },
  {
    key: 'bcaEng',
    program: 'BCA',
    id: bcaEngSubjectDetails.id,
    code: bcaEngSubjectDetails.code,
    name: bcaEngSubjectDetails.name,
    shortName: 'English (BCA)',
    units: bcaEngUnitsData
  },
  {
    key: 'bcaUHV',
    program: 'BCA',
    id: bcaUHVSubjectDetails.id,
    code: bcaUHVSubjectDetails.code,
    name: bcaUHVSubjectDetails.name,
    shortName: 'Universal Human Values (BCA)',
    units: bcaUHVUnitsData
  }
];

const cache = new Map();

export function resolveAssignmentSubjectKey(subjectContext) {
  if (!subjectContext) return 'math1';
  const id = (subjectContext.id || '').toLowerCase();
  const code = (subjectContext.code || '').toUpperCase();
  const name = (subjectContext.name || '').toLowerCase();
  if (id === 'sub-bca-c' || code === 'BCA-C101' || (subjectContext.program === 'BCA' && name.includes('using c'))) return 'bcaC';
  if (id === 'sub-bca-cf' || code === 'BCA-C102' || name.includes('computer fundamental') || name.includes('ms office')) return 'bcaCF';
  if (id === 'sub-bca-de' || code === 'BCA-C103' || name.includes('digital electronics')) return 'bcaDE';
  if (id === 'sub-bca-it' || code === 'BCA-C104' || name.includes('information technology')) return 'bcaIT';
  if (id === 'sub-bca-eng' || code === 'BCA-C105' || name === 'english') return 'bcaEng';
  if (id === 'sub-bca-uhv' || code === 'BCA-C106' || name.includes('human values')) return 'bcaUHV';
  if (id === 'sub-m1' || code === 'BMAT-001' || name.includes('math')) return 'math1';
  if (id === 'sub-ee1' || code === 'BELE-001' || name.includes('beee') || name.includes('electrical')) return 'beee';
  if (id === 'sub-c1' || code === 'BCSE-008' || name.includes('using c')) return 'c';
  if (id === 'sub-aiml' || code === 'BCSE-011' || name.includes('ai')) return 'aiml';
  if (id === 'sub-webtech' || code === 'BCSE-012' || name.includes('web')) return 'webTech';
  if (id === 'sub-p1' || code === 'PHYS102' || code === 'BPHY-001' || name.includes('physics')) return 'physics';
  if (id === 'sub-py' || code === 'BCSE-004' || name.includes('python')) return 'python';
  if (id === 'sub-dsa-bcse007' || code === 'BCSE-007' || name.includes('data structure')) return 'dsa';
  return 'math1';
}

export async function loadSubjectAssignments(subjectKey) {
  if (cache.has(subjectKey)) return cache.get(subjectKey);
  let mod;
  switch (subjectKey) {
    case 'math1': mod = await import('./math1Assignments.js'); break;
    case 'beee': mod = await import('./beeeAssignments.js'); break;
    case 'c': mod = await import('./cAssignments.js'); break;
    case 'aiml': mod = await import('./aimlAssignments.js'); break;
    case 'webTech': mod = await import('./webTechAssignments.js'); break;
    case 'physics': mod = await import('./physicsAssignments.js'); break;
    case 'python': mod = await import('./pythonAssignments.js'); break;
    case 'dsa': mod = await import('./dsaAssignments.js'); break;
    case 'bcaC': mod = await import('./bcaCAssignments.js'); break;
    case 'bcaCF': mod = await import('./bcaCFAssignments.js'); break;
    case 'bcaDE': mod = await import('./bcaDEAssignments.js'); break;
    case 'bcaIT': mod = await import('./bcaITAssignments.js'); break;
    case 'bcaEng': mod = await import('./bcaEngAssignments.js'); break;
    case 'bcaUHV': mod = await import('./bcaUHVAssignments.js'); break;
    default: mod = await import('./math1Assignments.js'); break;
  }
  const data = mod?.default || {};
  cache.set(subjectKey, data);
  return data;
}
