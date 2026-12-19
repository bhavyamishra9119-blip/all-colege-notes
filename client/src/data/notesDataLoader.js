import { preloadSubjectMarkdown, getSectionMarkdown } from '../content/markdownLoader.js';

const SUBJECT_REGISTRY = {
  'sub-beee': {
    canonicalId: 'sub-beee',
    slug: 'beee',
    aliases: ['sub-beee', 'bele-001', 'ee101'],
    detailsKey: 'beeeSubjectDetails',
    unitsKey: 'beeeUnitsData',
    loader: () => import('./beeeNotesData.js')
  },
  'sub-aiml': {
    canonicalId: 'sub-aiml',
    slug: 'aiml',
    aliases: ['sub-aiml', 'bcse-011'],
    detailsKey: 'aimlSubjectDetails',
    unitsKey: 'aimlUnitsData',
    loader: () => import('./aimlNotesData.js')
  },
  'sub-m1': {
    canonicalId: 'sub-m1',
    slug: 'math1',
    aliases: ['sub-m1', 'sub-math1', 'bmat-001', 'math101'],
    detailsKey: 'math1SubjectDetails',
    unitsKey: 'math1UnitsData',
    loader: () => import('./math1NotesData.js')
  },
  'sub-c1': {
    canonicalId: 'sub-c1',
    slug: 'c',
    aliases: ['sub-c1', 'sub-c', 'bcse-008', 'cs102'],
    detailsKey: 'cSubjectDetails',
    unitsKey: 'cUnitsData',
    loader: () => import('./cNotesData.js')
  },
  'sub-webtech': {
    canonicalId: 'sub-webtech',
    slug: 'webtech',
    aliases: ['sub-webtech', 'sub-web', 'bcse-012'],
    detailsKey: 'webTechSubjectDetails',
    unitsKey: 'webTechUnitsData',
    loader: () => import('./webTechNotesData.js')
  },
  'sub-p1': {
    canonicalId: 'sub-p1',
    slug: 'physics',
    aliases: ['sub-p1', 'sub-physics', 'phys102', 'bphy-001'],
    detailsKey: 'physicsSubjectDetails',
    unitsKey: 'physicsUnitsData',
    loader: () => import('./physicsNotesData.js')
  },
  'sub-py': {
    canonicalId: 'sub-py',
    slug: 'python',
    aliases: ['sub-py', 'sub-python', 'bcse-004'],
    detailsKey: 'pythonSubjectDetails',
    unitsKey: 'pythonUnitsData',
    loader: () => import('./pythonNotesData.js')
  },
  'sub-dsa-bcse007': {
    canonicalId: 'sub-dsa-bcse007',
    slug: 'dsa',
    aliases: ['sub-dsa-bcse007', 'sub-bcse007', 'bcse-007'],
    detailsKey: 'dsaSubjectDetails',
    unitsKey: 'dsaUnitsData',
    loader: () => import('./dsaNotesData.js')
  },
  'sub-bca-c': {
    canonicalId: 'sub-bca-c',
    slug: 'bca-c',
    aliases: ['sub-bca-c', 'bca-c101'],
    detailsKey: 'bcaCSubjectDetails',
    unitsKey: 'bcaCUnitsData',
    loader: () => import('./bcaCNotesData.js')
  },
  'sub-bca-cf': {
    canonicalId: 'sub-bca-cf',
    slug: 'bca-cf',
    aliases: ['sub-bca-cf', 'bca-c102'],
    detailsKey: 'bcaCFSubjectDetails',
    unitsKey: 'bcaCFUnitsData',
    loader: () => import('./bcaCFNotesData.js')
  },
  'sub-bca-de': {
    canonicalId: 'sub-bca-de',
    slug: 'bca-de',
    aliases: ['sub-bca-de', 'bca-c103'],
    detailsKey: 'bcaDESubjectDetails',
    unitsKey: 'bcaDEUnitsData',
    loader: () => import('./bcaDENotesData.js')
  },
  'sub-bca-it': {
    canonicalId: 'sub-bca-it',
    slug: 'bca-it',
    aliases: ['sub-bca-it', 'bca-c104'],
    detailsKey: 'bcaITSubjectDetails',
    unitsKey: 'bcaITUnitsData',
    loader: () => import('./bcaITNotesData.js')
  },
  'sub-bca-eng': {
    canonicalId: 'sub-bca-eng',
    slug: 'bca-eng',
    aliases: ['sub-bca-eng', 'bca-c105'],
    detailsKey: 'bcaEngSubjectDetails',
    unitsKey: 'bcaEngUnitsData',
    loader: () => import('./bcaEngNotesData.js')
  },
  'sub-bca-uhv': {
    canonicalId: 'sub-bca-uhv',
    slug: 'bca-uhv',
    aliases: ['sub-bca-uhv', 'bca-c106'],
    detailsKey: 'bcaUHVSubjectDetails',
    unitsKey: 'bcaUHVUnitsData',
    loader: () => import('./bcaUHVNotesData.js')
  }
};

const notesResultCache = new Map();

export function resolveNotesSubjectEntry(subjectId) {
  const norm = String(subjectId || '').toLowerCase().trim();
  for (const entry of Object.values(SUBJECT_REGISTRY)) {
    if (entry.aliases.includes(norm)) return entry;
  }
  return SUBJECT_REGISTRY['sub-beee'];
}

export async function loadSubjectNotes(subjectId) {
  const entry = resolveNotesSubjectEntry(subjectId);
  if (notesResultCache.has(entry.canonicalId)) {
    return notesResultCache.get(entry.canonicalId);
  }

  const mdMap = await preloadSubjectMarkdown(entry.slug);
  const mod = await entry.loader();
  const subjectDetails = mod[entry.detailsKey] || {};
  const rawUnits = mod[entry.unitsKey] || [];

  const unitsData = rawUnits.map((u) => ({
    ...u,
    sections: (u.sections || []).map((s) => ({
      ...s,
      content: (s.content && s.content.length > 0) ? s.content : (mdMap[s.sectionId] || getSectionMarkdown(entry.slug, s.sectionId))
    }))
  }));

  const resolved = { subjectDetails, unitsData, slug: entry.slug, canonicalId: entry.canonicalId };
  notesResultCache.set(entry.canonicalId, resolved);
  return resolved;
}
