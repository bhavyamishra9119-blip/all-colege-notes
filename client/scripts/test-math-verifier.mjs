import assert from 'node:assert/strict';
import {
  solveLinearSystem,
  computeMatrixDeterminant,
  solveSeriesRlc,
  solveDcNetlistMna,
  verifyStructuredMathSpec
} from '../src/utils/mathCircuitVerifier.js';

// 1. 2x2 & 3x3 linear systems
const sys2 = solveLinearSystem([[6, -2], [-2, 8]], [12, 0]);
assert.equal(sys2.ok, true);
assert.ok(Math.abs(sys2.solution[0] - 2.181818) < 1e-4);
assert.ok(Math.abs(sys2.solution[1] - 0.545455) < 1e-4);
assert.equal(sys2.determinant, 44);

// 2. 4x4 determinant
const det4 = computeMatrixDeterminant([
  [2, 1, 0, 0],
  [1, 3, 1, 0],
  [0, 1, 3, 1],
  [0, 0, 1, 2]
]);
assert.equal(det4.ok, true);
assert.equal(det4.determinant, 21);

// 3. Series RLC verification
const rlc = solveSeriesRlc({ r: 30, xl: 60, xc: 20, vRms: 250 });
assert.equal(rlc.ok, true);
assert.equal(rlc.Z, 50);
assert.equal(rlc.currentRms, 5);
assert.equal(rlc.powerFactor, 0.6);

// 4. Multi-source DC Superposition circuit (20V series 4ohm feeding node B, 4ohm load to GND, 3A upward into B)
const mna = solveDcNetlistMna({
  refNode: '0',
  branches: [
    { from: '0', to: 'A', kind: 'vsource', value: 20 },
    { from: 'A', to: 'B', kind: 'resistor', value: 4 },
    { from: 'B', to: '0', kind: 'resistor', value: 4 },
    { from: '0', to: 'B', kind: 'isource', value: 3 }
  ]
});
assert.equal(mna.ok, true);
// Node B voltage: (V_B - 20)/4 + V_B/4 = 3 -> V_B/2 = 8 -> V_B = 16V, load current = 16/4 = 4.0A!
assert.equal(mna.nodeVoltages.B, 16);
const loadBranch = mna.branchResults.find((b) => b.from === 'B' && b.to === '0');
assert.equal(loadBranch.current, 4);

// 5. Unified math_check wrapper
const checked = verifyStructuredMathSpec({ mode: 'series_rlc', r: 3, xl: 4, xc: 0, vRms: 100 });
assert.equal(checked.Z, 5);
assert.equal(checked.currentRms, 20);

console.log('mathCircuitVerifier unit tests passed: all 5 assertions verified.');
