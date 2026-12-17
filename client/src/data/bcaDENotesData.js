import { getSectionMarkdown } from '../content/markdownLoader.js';

export const bcaDESubjectDetails = {
  id: 'sub-bca-de',
  program: 'BCA',
  semester: 1,
  year: '1st Year',
  name: 'Digital Electronics',
  code: 'BCA-C103',
  credits: 4,
  instructor: 'Department of Computer Applications (BCA)',
  notesCount: '4 Units Comprehensive BCA Syllabus Notes & Solved Examples',
  rating: 5.0,
  description:
    'Complete BCA Digital Electronics syllabus: Decimal/Binary/Octal/Hex Conversions & Codes (8421, BCD, Excess-3, Gray, ASCII, EBCDIC), Complement Subtraction & Binary Arithmetic, Boolean Algebra & De Morgan Theorems, 7 Logic Gates, Half/Full Adders & Subtractors, SOP/POS & K-Maps with Don\'t Cares, MUX/DEMUX/Decoders/Encoders & IC Characteristics, Flip-Flops (RS, D, T, JK, Master-Slave) & Clocks, Shift Registers (SISO/SIPO/PISO/PIPO), and Counters (Ripple, Synchronous, MOD-N, Ring, Johnson, Up/Down).',
  banner: '/images/beee.jpg'
};

const unitsMeta = [
  {
    unitNum: 1,
    title: 'Number Systems, Binary Arithmetic & Boolean Algebra',
    examWeightage: '20 - 25 Marks',
    readingTime: '35 mins',
    summary:
      'Decimal, Binary, Octal & Hexadecimal conversions & arithmetic; 8421, BCD, Excess-3, Gray, ASCII & EBCDIC codes; Base and (Base−1) complement subtraction, Binary Multiplication & Division; Boolean laws, duality & De Morgan theorems.',
    sections: [
      { sectionId: 'bca-de-u1-s1', title: '1. Number Systems, Base Conversions & Binary Codes' },
      { sectionId: 'bca-de-u1-s2', title: '2. Computer Arithmetic (Complements, Mult & Division)' },
      { sectionId: 'bca-de-u1-s3', title: '3. Boolean Algebra Laws, Theorems & De Morgan' }
    ]
  },
  {
    unitNum: 2,
    title: 'Logic Gates, Adders/Subtractors & K-Map Simplification',
    examWeightage: '20 - 25 Marks',
    readingTime: '35 mins',
    summary:
      'OR, AND, NOT, NAND, NOR, XOR, XNOR gates & universal gate synthesis; Half/Full Adder & Subtractor; SOP/POS canonical forms, Minterms, Maxterms, Truth Tables & Karnaugh Map simplification with Don\'t Care conditions.',
    sections: [
      { sectionId: 'bca-de-u2-s1', title: '1. Logic Gates, Universal Gates & Adders/Subtractors' },
      { sectionId: 'bca-de-u2-s2', title: '2. SOP/POS, Canonical Forms & K-Maps with Don\'t Cares' }
    ]
  },
  {
    unitNum: 3,
    title: 'Combinational Circuits, IC Specs & Sequential Flip-Flops',
    examWeightage: '20 - 25 Marks',
    readingTime: '35 mins',
    summary:
      'MUX, DEMUX, BCD-to-Decimal Decoder, Encoders, Decimal-to-BCD, and Digital IC characteristics (Fan-in, Fan-out, Delay, Noise Margin, Power); RS Latch, RS/D/T/JK & JK Master-Slave Flip-Flops, Race-Around & Clock waveforms.',
    sections: [
      { sectionId: 'bca-de-u3-s1', title: '1. MUX, DEMUX, Decoders, Encoders & IC Characteristics' },
      { sectionId: 'bca-de-u3-s2', title: '2. Latches, Flip-Flops (RS, D, T, JK, M/S) & Clocks' }
    ]
  },
  {
    unitNum: 4,
    title: 'Shift Registers & Digital Counters',
    examWeightage: '20 - 25 Marks',
    readingTime: '35 mins',
    summary:
      'SISO, SIPO, PISO & PIPO Shift Registers; Asynchronous (Ripple) vs Synchronous Counters, Modulo-N (MOD-N) Counter design, Ring Counter, Johnson Counter, Up-Counter & Down-Counter.',
    sections: [
      { sectionId: 'bca-de-u4-s1', title: '1. Shift Registers (SISO, SIPO, PISO, PIPO)' },
      { sectionId: 'bca-de-u4-s2', title: '2. Counters (Ripple, Sync, MOD-N, Ring, Johnson, Up/Down)' }
    ]
  }
];

export const bcaDEUnitsData = unitsMeta.map((u) => ({
  ...u,
  sections: u.sections.map((s) => ({
    ...s,
    content: getSectionMarkdown('bca-de', s.sectionId)
  }))
}));
