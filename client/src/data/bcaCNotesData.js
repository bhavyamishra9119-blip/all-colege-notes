import { getSectionMarkdown } from '../content/markdownLoader.js';

export const bcaCSubjectDetails = {
  id: 'sub-bca-c',
  program: 'BCA',
  semester: 1,
  year: '1st Year',
  name: 'Problem Solving using C',
  code: 'BCA-C101',
  credits: 4,
  instructor: 'Department of Computer Applications (BCA)',
  notesCount: '4 Units Comprehensive BCA Syllabus Notes & Solved Examples',
  rating: 5,
  description:
    'Complete BCA Problem Solving using C syllabus: Algorithms, Flowcharts & Pseudocode, C Fundamentals & Storage Classes, Decision & Loop Controls, Functions & Recursion, 1D/2D Arrays, Searching/Sorting, Strings & Preprocessor, Pointers (8 Types), Structures/Unions, and Dynamic Memory Allocation.',
  banner: '/images/c_prog.jpg'
};

const unitsMeta = [
  {
    unitNum: 1,
    title: 'Problem Solving, Introduction to C & Core Programming Concepts',
    examWeightage: '20 - 25 Marks',
    readingTime: '35 mins',
    summary:
      'Algorithms, flowcharts, pseudocode, structured planning & debugging; origin of C (BCPL/B/Bell Labs), program structure, syntax vs semantics, RAM memory layout & I/O; storage classes, tokens, operators & precedence, type conversion, and header files.',
    sections: [
      { sectionId: 'bca-c-u1-s1', title: '1. Problem Solving Techniques, Flowcharts & Debugging' },
      { sectionId: 'bca-c-u1-s2', title: '2. Introduction to C Programming, Structure & Memory Layout' },
      { sectionId: 'bca-c-u1-s3', title: '3. Core Concepts: Storage Classes, Operators & Type Conversion' }
    ]
  },
  {
    unitNum: 2,
    title: 'Decision Control, Loops & Functions in C',
    examWeightage: '20 - 25 Marks',
    readingTime: '35 mins',
    summary:
      'Conditional statements (if, if-else, if-else-if, switch, nesting); loop control structures (for, while, do-while, nested loops) & jump statements (break, continue, goto); library vs user-defined functions, prototypes, call by value vs reference, recursion & macros.',
    sections: [
      { sectionId: 'bca-c-u2-s1', title: '1. Decision Control Structures (if, else-if, switch)' },
      { sectionId: 'bca-c-u2-s2', title: '2. Loop Control Structures (for, while, do-while) & Jumps' },
      { sectionId: 'bca-c-u2-s3', title: '3. Functions, Call by Value/Reference, Recursion & Macros' }
    ]
  },
  {
    unitNum: 3,
    title: 'Arrays, Strings & C Preprocessor',
    examWeightage: '20 - 25 Marks',
    readingTime: '30 mins',
    summary:
      '1D & 2D arrays, row-major addressing, searching (Linear/Binary) & sorting (Bubble/Selection); string storage, null terminator, <string.h> functions & manual string manipulation; preprocessor file inclusion and macros with arguments.',
    sections: [
      { sectionId: 'bca-c-u3-s1', title: '1. Arrays (1D & 2D), Searching & Sorting Algorithms' },
      { sectionId: 'bca-c-u3-s2', title: '2. Strings, Null Terminator & String Manipulation' },
      { sectionId: 'bca-c-u3-s3', title: '3. Preprocessor: File Inclusion & Parameterized Macros' }
    ]
  },
  {
    unitNum: 4,
    title: 'Pointers, Structures, Unions & Dynamic Memory Allocation',
    examWeightage: '20 - 25 Marks',
    readingTime: '40 mins',
    summary:
      'Pointer fundamentals, arithmetic, 8 pointer types (Null, Void, Wild, Dangling, Function, Near, Far, Huge), pointers with arrays, double pointers, functions returning pointers, storage classes; structures, nested structs, arrays of structs, unions, pointer-based handling; Heap memory, malloc, calloc, realloc, free.',
    sections: [
      { sectionId: 'bca-c-u4-s1', title: '1. Pointers, Arithmetic, 8 Types, Arrays & Storage Classes' },
      { sectionId: 'bca-c-u4-s2', title: '2. Structures, Nested Structs, Unions & Pointer Handling' },
      { sectionId: 'bca-c-u4-s3', title: '3. Dynamic Memory Allocation (Heap, malloc, calloc, realloc, free)' }
    ]
  }
];

export const bcaCUnitsData = unitsMeta.map((u) => ({
  ...u,
  sections: u.sections.map((s) => ({
    ...s,
    content: getSectionMarkdown('bca-c', s.sectionId)
  }))
}));
