import assert from 'node:assert/strict';
import {
  formatForMermaidLabel,
  normalizeDiagramSpecStrings,
  normalizeRawMathToHtmlTags,
  replaceLatexSymbols
} from '../src/utils/diagramTextNormalizer.js';
import { repairMermaidBlock } from '../src/utils/notesPromptEngine.js';

// 1. Preserve snake_case code identifiers while normalizing true math variables
assert.equal(normalizeRawMathToHtmlTags('binary_search(arr, x_0)'), 'binary_search(arr, x<sub>0</sub>)');
assert.equal(normalizeRawMathToHtmlTags('quick_sort & max_heap'), 'quick_sort & max_heap');

// 2. Preserve literal currency & Excel cell references ($100, $A$1, $A1 or A$1)
assert.equal(replaceLatexSymbols('Absolute: $A$1 and Mixed: $A1 or A$1'), 'Absolute: $A$1 and Mixed: $A1 or A$1');
assert.equal(normalizeRawMathToHtmlTags('Cost is $100 and $V_{th}$ = 5\\Omega'), 'Cost is $100 and V<sub>th</sub> = 5Ω');

// 3. Mermaid label wrapping + Unicode formatting (htmlLabels: false compatible)
assert.equal(
  formatForMermaidLabel('Find $V_{th}$ across $R_1$ for cost $100', 22),
  'Find Vth across R₁ for<br/>cost $100'
);

// 4. Multi-line Mermaid repair preserves structure, double quotes, and wraps long labels
const repaired = repairMermaidBlock(
  'flowchart LR\nA[Start binary_search] --> B["Compute $V_{th}$ across $R_1$ ($100) very accurately"]\nC[Compare $x^2$ and $R_{eq}$ with \\Omega]'
);
assert.match(repaired, /^flowchart LR\n/m);
assert.match(repaired, /A\["Start binary_search"\]/);
assert.match(repaired, /Vth/);
assert.match(repaired, /\$100/);
assert.match(repaired, /x²/);
assert.match(repaired, /Ω/);
assert.match(repaired, /<br\/>/);

// 5. Schematic JSON label normalization preserves structural keys
const normSpec = normalizeDiagramSpecStrings({
  type: 'right_triangle',
  title: 'Impedance ($Z = \\sqrt{R^2 + X_L^2}$)',
  angleLabel: '\\theta',
  baseLabel: 'R = 4\\Omega'
});
assert.equal(normSpec.type, 'right_triangle');
assert.equal(normSpec.angleLabel, 'θ');
assert.equal(normSpec.baseLabel, 'R = 4Ω');

console.log('Diagram normalizer unit tests passed: all 5 assertion groups verified.');
