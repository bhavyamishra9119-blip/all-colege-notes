import { getSectionMarkdown } from '../content/markdownLoader.js';

export const bcaEngSubjectDetails = {
  id: 'sub-bca-eng',
  program: 'BCA',
  semester: 1,
  year: '1st Year',
  name: 'English',
  code: 'BCA-C105',
  credits: 4,
  instructor: 'Department of Humanities & Communication (BCA)',
  notesCount: '4 Units Comprehensive BCA Syllabus Notes & Solved Examples',
  rating: 5.0,
  description:
    'Complete BCA English syllabus: Unit-1 Basics of Grammar (8 Parts of Speech) & Advanced Grammar (Syntax & Editing Errors); Unit-2 Common Vocabulary (Legal Idioms & Phrases, Words Often Confused, One-Word Substitution, Homophones & Homonyms); Unit-3 Composition Skills (Paragraph Writing, Official Letter/Application & E-Mail Writing); Unit-4 Reading Skills (Reading Comprehension & Précis Writing).',
  banner: '/images/webtech.jpg'
};

const unitsMeta = [
  {
    unitNum: 1,
    title: 'Grammar and Editing (Parts of Speech & Syntax)',
    examWeightage: '20 - 25 Marks',
    readingTime: '35 mins',
    summary:
      'Complete 8 Parts of Speech (Noun, Pronoun, Adjective, Adverb, Conjunction, Preposition, Interjection, Verb) plus Advanced Grammar rules on Syntax Concord, Noun/Pronoun Traps, Tense Sequence, Parallelism, and Line-by-Line Editing.',
    sections: [
      { sectionId: 'bca-eng-u1-s1', title: '1. Basics of Grammar (The 8 Parts of Speech)' },
      { sectionId: 'bca-eng-u1-s2', title: '2. Advanced Grammar (Syntax & Common Editing Errors)' }
    ]
  },
  {
    unitNum: 2,
    title: 'Common Vocabulary, Legal Idioms & Word Pairs',
    examWeightage: '20 - 25 Marks',
    readingTime: '35 mins',
    summary:
      'Legal studies Idioms & Phrases (Latin maxims & formal English idioms), One-Word Substitutions across law & academics, Words Often Confused (paronyms), Homophones (same sound) & Homonyms (same form, split senses).',
    sections: [
      { sectionId: 'bca-eng-u2-s1', title: '1. Legal Idioms & Phrases and One-Word Substitution' },
      { sectionId: 'bca-eng-u2-s2', title: '2. Words Often Confused, Homophones & Homonyms' }
    ]
  },
  {
    unitNum: 3,
    title: 'Composition Skills: Paragraphs, Official Letters & E-Mails',
    examWeightage: '20 - 25 Marks',
    readingTime: '35 mins',
    summary:
      'Effective Paragraph Writing (Unity, Coherence, Order, Variety across Expository/Argumentative/Descriptive/Narrative types), Full-Block Official Letters & Leave/Complaint Applications, and Modern E-Mail Writing etiquette.',
    sections: [
      { sectionId: 'bca-eng-u3-s1', title: '1. Paragraph Writing (Structure, Principles & Types)' },
      { sectionId: 'bca-eng-u3-s2', title: '2. Official Letter / Application & E-Mail Writing' }
    ]
  },
  {
    unitNum: 4,
    title: 'Reading Skills: Comprehension & Précis Writing',
    examWeightage: '20 - 25 Marks',
    readingTime: '35 mins',
    summary:
      'Active Reading Comprehension techniques (Skimming, Scanning, Inference, Tone, Title & Contextual Vocabulary) and Précis Writing rules (1/3rd length formula, indirect speech, 3rd person, single paragraph & compression tricks).',
    sections: [
      { sectionId: 'bca-eng-u4-s1', title: '1. Reading Comprehension (Strategies & Passages)' },
      { sectionId: 'bca-eng-u4-s2', title: '2. Précis Writing (1/3rd Rule & Solved Models)' }
    ]
  }
];

export const bcaEngUnitsData = unitsMeta.map((u) => ({
  ...u,
  sections: u.sections.map((s) => ({
    ...s,
    content: getSectionMarkdown('bca-eng', s.sectionId)
  }))
}));
