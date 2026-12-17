import { getSectionMarkdown } from '../content/markdownLoader.js';

export const bcaCFSubjectDetails = {
  id: 'sub-bca-cf',
  program: 'BCA',
  semester: 1,
  year: '1st Year',
  name: 'Computer Fundamentals & MS Office',
  code: 'BCA-C102',
  credits: 4,
  instructor: 'Department of Computer Applications (BCA)',
  notesCount: '4 Units Comprehensive BCA Syllabus Notes & Solved Examples',
  rating: 5.0,
  description:
    'Complete BCA Computer Fundamentals & MS Office syllabus: Generations, Block Diagram & AI/Quantum/Neuromorphic Systems, RAM/ROM/Cache & Cloud Auto-Backup, Input/Output & Scanning Devices (OCR/OMR/MICR/AI Projectors), Windows, Microsoft Office 365, MS Word (Mail Merge/Macros/Grammarly), MS Excel (Formulas/Validation/Charts/Copilot), and MS PowerPoint (Master Slide/Animations/AI Tools).',
  banner: '/images/cf_msoffice.jpg'
};

const unitsMeta = [
  {
    unitNum: 1,
    title: 'Computers, Memory Hierarchy & Secondary/Cloud Storage',
    examWeightage: '20 - 25 Marks',
    readingTime: '35 mins',
    summary:
      'Characteristics, advantages/limitations, 5 generations, block diagram, types (Micro to Supercomputer, AI-powered, Quantum & Neuromorphic); Random/Sequential/Cache memory; HDD/SSD, Optical discs (CD/CD-R/CD-RW/DVD), Flash/USB drives & Cloud AI auto-backup (Google Drive, OneDrive Copilot).',
    sections: [
      { sectionId: 'bca-cf-u1-s1', title: '1. Introduction to Computers, Generations & Emerging Systems' },
      { sectionId: 'bca-cf-u1-s2', title: '2. Memory & Hierarchy (Random, Sequential & Cache)' },
      { sectionId: 'bca-cf-u1-s3', title: '3. Secondary Storage, Optical/Flash Media & Cloud AI Backup' }
    ]
  },
  {
    unitNum: 2,
    title: 'Input, Output & Optical Scanning Hardware',
    examWeightage: '20 - 25 Marks',
    readingTime: '35 mins',
    summary:
      'Keyboard, Mouse, Touch screens, Joystick, Electronic pen, Trackball, Voice (Alexa/Siri) & Gesture input; CRT/LCD/TFT monitors, Impact/Non-Impact printers, Drum/Flatbed plotters, Projectors, Smart Boards & AI projectors; Optical scanners, OCR, OMR, Barcode, MICR, Digitizer, Card Readers & Digital cameras.',
    sections: [
      { sectionId: 'bca-cf-u2-s1', title: '1. Input Devices (Pointing, Touch, Voice & Gesture)' },
      { sectionId: 'bca-cf-u2-s2', title: '2. Output Devices (Monitors, Printers, Plotters & AI Projectors)' },
      { sectionId: 'bca-cf-u2-s3', title: '3. Scanning Devices (OCR, OMR, MICR, Digitizer & Cameras)' }
    ]
  },
  {
    unitNum: 3,
    title: 'MS Windows, MS Office 365 & MS Word Mastery',
    examWeightage: '20 - 25 Marks',
    readingTime: '35 mins',
    summary:
      'MS Windows desktop, Control Panel, Accessories, Taskbar, My Computer & Recycle Bin; MS Office elements & Office 365; MS Word menus, shortcuts, formatting, Find & Replace, tables/columns, spell check/thesaurus, file protection, Mail Merge, Macros & Grammarly.',
    sections: [
      { sectionId: 'bca-cf-u3-s1', title: '1. Windows OS, Control Panel, Accessories & Recycle Bin' },
      { sectionId: 'bca-cf-u3-s2', title: '2. MS Office Elements & Microsoft Office 365 Overview' },
      { sectionId: 'bca-cf-u3-s3', title: '3. MS Word (Formatting, Mail Merge, Macros & Grammarly)' }
    ]
  },
  {
    unitNum: 4,
    title: 'MS Excel Analytics & MS PowerPoint with AI Tools',
    examWeightage: '20 - 25 Marks',
    readingTime: '35 mins',
    summary:
      'MS Excel worksheets, formulas/functions, ranges, AutoFill, Freeze Panes, Sort/Filter/Validation/Subtotal, borders/shading, printing, Chart types & Copilot in Excel; MS PowerPoint slides, multimedia, Master Slide, 5 Views, Animation, Action Buttons, handouts & AI tools (Copilot, Canva Magic Design, Speaker Coach).',
    sections: [
      { sectionId: 'bca-cf-u4-s1', title: '1. MS Excel (Formulas, Data Tools, Charts & Copilot AI)' },
      { sectionId: 'bca-cf-u4-s2', title: '2. MS PowerPoint (Master Slide, Views, Animation & AI Tools)' }
    ]
  }
];

export const bcaCFUnitsData = unitsMeta.map((u) => ({
  ...u,
  sections: u.sections.map((s) => ({
    ...s,
    content: getSectionMarkdown('bca-cf', s.sectionId)
  }))
}));
