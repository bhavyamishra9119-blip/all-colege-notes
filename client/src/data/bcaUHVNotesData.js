import { getSectionMarkdown } from '../content/markdownLoader.js';

export const bcaUHVSubjectDetails = {
  id: 'sub-bca-uhv',
  program: 'BCA',
  semester: 1,
  year: '1st Year',
  name: 'Universal Human Values',
  code: 'BCA-C106',
  credits: 4,
  instructor: 'Department of Value Education & Human Ethics (BCA)',
  notesCount: '4 Units Comprehensive BCA Syllabus Notes & Solved Examples',
  rating: 5.0,
  description:
    'Complete BCA Universal Human Values syllabus: Unit-I Value Education Guidelines, Self-Exploration, Natural Acceptance vs Preconditioning, Continuous Happiness & Prosperity, Priority Triad & 4-Level Harmony; Unit-II Human Being as Co-existence of Self (I) & Body, Needs/Activities of I, Sanyam & Health, Prosperity vs Accumulation; Unit-III Justice (9 Universal Values), Trust (Intention vs Competence), Respect vs Differentiation, 4 Human Goals & World Family; Unit-IV 4 Orders of Nature (Recyclability/Self-Regulation), Existence as Co-existence in Space, Ecological Crisis & Competence in Professional Ethics.',
  banner: '/images/aiml.jpg'
};

const unitsMeta = [
  {
    unitNum: 1,
    title: 'Value Education, Self-Exploration & Human Aspirations',
    examWeightage: '20 - 25 Marks',
    readingTime: '35 mins',
    summary:
      '5 Guidelines of Value Education & Values-Skill balance; Self-Exploration via Natural Acceptance & Experiential Validation; Responsibility vs Arbitrariness; Continuous Happiness & Prosperity; Right Understanding -> Relationship -> Physical Facility priority & 4-Level Harmony.',
    sections: [
      { sectionId: 'bca-uhv-u1-s1', title: '1. Value Education, Self-Exploration & Natural Acceptance' },
      { sectionId: 'bca-uhv-u1-s2', title: '2. Continuous Happiness, Prosperity & 4-Level Harmony' }
    ]
  },
  {
    unitNum: 2,
    title: 'Harmony in the Human Being — Self ("I") & Material Body',
    examWeightage: '20 - 25 Marks',
    readingTime: '35 mins',
    summary:
      'Co-existence of sentient Self ("I") and Material Body; Comparison of Needs & Activities (Desiring, Thinking, Selecting); Body as Instrument; Sanyam (Self-Regulation) & Swasthya (Health); Nurturing/Protection/Right Utilization; Prosperity vs Accumulation & Interdependence.',
    sections: [
      { sectionId: 'bca-uhv-u2-s1', title: '1. Co-Existence of Self ("I") & Body and Activities of "I"' },
      { sectionId: 'bca-uhv-u2-s2', title: '2. Sanyam, Health, Prosperity vs Accumulation & Gratitude' }
    ]
  },
  {
    unitNum: 3,
    title: 'Harmony in the Family & Society (Human-Human Relationships)',
    examWeightage: '20 - 25 Marks',
    readingTime: '35 mins',
    summary:
      'Meaning of Justice & 9 Universal Values in Relationships; Foundational Value Trust (Intention vs Competence); Respect (Right Evaluation) vs Differentiation; 4 Comprehensive Human Goals, 5 Dimensions, Undivided Society & Extended-Family Practices.',
    sections: [
      { sectionId: 'bca-uhv-u3-s1', title: '1. Justice, 9 Relationship Values, Trust & Respect' },
      { sectionId: 'bca-uhv-u3-s2', title: '2. Society Harmony, 4 Human Goals & Universal Order' }
    ]
  },
  {
    unitNum: 4,
    title: 'Harmony in Nature, Existence & Professional Ethics',
    examWeightage: '20 - 25 Marks',
    readingTime: '35 mins',
    summary:
      '4 Orders of Nature (Material, Bio, Animal, Human), Recyclability & Self-Regulation; Existence as Co-existence (Units in Space); Ecological Imbalance (Film "Home"), Resource Depletion, Competence in Professional Ethics (a, b, c) & Holistic Tech Case Studies.',
    sections: [
      { sectionId: 'bca-uhv-u4-s1', title: '1. Four Orders of Nature & Existence as Co-Existence' },
      { sectionId: 'bca-uhv-u4-s2', title: '2. Professional Ethics, Holistic Systems & Eco-Responsibility' }
    ]
  }
];

export const bcaUHVUnitsData = unitsMeta.map((u) => ({
  ...u,
  sections: u.sections.map((s) => ({
    ...s,
    content: getSectionMarkdown('bca-uhv', s.sectionId)
  }))
}));
