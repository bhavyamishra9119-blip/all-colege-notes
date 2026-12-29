import assert from 'node:assert/strict';
import {
  formatForMermaidLabel,
  normalizeDiagramSpecStrings,
  normalizeRawMathToHtmlTags,
  replaceLatexSymbols
} from '../src/utils/diagramTextNormalizer.js';
import {
  compileFlowchartGraphSpec,
  postProcessGeneratedNote,
  repairMermaidBlock,
  sanitizeStreamingNote
} from '../src/utils/notesPromptEngine.js';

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

// 5. Heal illegal `--` undirected edges outside quotes + literal `\n` inside labels (without corrupting \neq or inline labels)
const expertFlow = repairMermaidBlock(
  'flowchart TD\n  User("User (Non-Expert)") -- UI("User Interface")\n  UI -- IE("Inference Engine\\n(The<br/>Brain)")\n  A["x -- y"] -- yes --> B["a \\neq b"]'
);
assert.match(expertFlow, /User\("User \(Non-Expert\)"\) --- UI\("User Interface"\)/);
assert.match(expertFlow, /UI --- IE\("Inference Engine<br\/>\(The<br\/>Brain\)"\)/);
assert.doesNotMatch(expertFlow, /\\n/);
assert.match(expertFlow, /A\["x -- y"\] -- yes --> B\["a ≠ b"\]/);

// 6. Schematic JSON label normalization preserves structural keys
const normSpec = normalizeDiagramSpecStrings({
  type: 'right_triangle',
  title: 'Impedance ($Z = \\sqrt{R^2 + X_L^2}$)',
  angleLabel: '\\theta',
  baseLabel: 'R = 4\\Omega'
});
assert.equal(normSpec.type, 'right_triangle');
assert.equal(normSpec.angleLabel, 'θ');
assert.equal(normSpec.baseLabel, 'R = 4Ω');

// 7. Compile typed flowchart_graph JSON cleanly to crash-proof Mermaid (never `--` edges or broken `\n`)
const compiledGraph = compileFlowchartGraphSpec({
  type: 'flowchart_graph',
  direction: 'TD',
  nodes: [
    { id: 'U', label: 'User (Non-Expert)', shape: 'round' },
    { id: 'IE', label: 'Inference Engine ($V_{th}$)' }
  ],
  edges: [
    { from: 'U', to: 'IE', label: 'ask query', arrow: '--' }
  ]
});
assert.match(compiledGraph, /^flowchart TD/m);
assert.match(compiledGraph, /U\("User \(Non-Expert\)"\)/);
assert.match(compiledGraph, /IE\["Inference Engine \(Vth\)"\]/);
assert.match(compiledGraph, /U ---\|ask query\| IE/);

// 8. Streaming-safe fence preservation for interactive_lab/step_diagrams & trailing comma cleanup
const streamingLab = sanitizeStreamingNote('# Topic\n\n```interactive_lab\n{"type":"kmap_lab",', { visualPercent: 60 });
assert.ok(streamingLab.endsWith('```interactive_lab\n{"type":"kmap_lab",'), 'Streaming interactive_lab must stay unclosed so live pending card renders');
const processedLab = postProcessGeneratedNote('Figure 2: [missing]\n```interactive_lab\n{"type":"kmap_lab","vars":3,}\n```', { visualPercent: 60 });
assert.ok(!/Figure 2:\s*\[missing\]/i.test(processedLab));
assert.ok(processedLab.includes('{"type":"kmap_lab","vars":3}'));

console.log('Diagram normalizer unit tests passed: all 8 assertion groups verified.');
