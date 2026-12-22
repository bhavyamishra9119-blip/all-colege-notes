/**
 * Deterministic JS Math & Circuit Verifier (Zero-bloat alternative to WASM Pyodide)
 * - Solves real & complex linear systems (Gaussian elimination with partial pivoting)
 * - Evaluates determinants & rank
 * - Solves AC Series R-L-C & phasor arithmetic
 * - Solves arbitrary DC multi-mesh circuits via Modified Nodal Analysis (MNA)
 */

const EPS = 1e-10;

export function roundClean(val, digits = 4) {
  if (!Number.isFinite(val)) return 0;
  const f = Math.pow(10, digits);
  const rounded = Math.round(val * f) / f;
  return Math.abs(rounded) < 1e-9 ? 0 : rounded;
}

export function fmtNum(val, digits = 3) {
  const n = roundClean(val, digits);
  return Number.isInteger(n) ? String(n) : n.toFixed(digits).replace(/\.?0+$/, '');
}

// ----------------------------------------------------------------------------
// 1. REAL LINEAR SYSTEM SOLVER & DETERMINANT / RANK (Gaussian Elimination)
// ----------------------------------------------------------------------------
export function solveLinearSystem(matrixA, vectorB) {
  if (!Array.isArray(matrixA) || matrixA.length === 0) {
    return { ok: false, error: 'Matrix A must be a non-empty 2D array.' };
  }
  const n = matrixA.length;
  for (let i = 0; i < n; i++) {
    if (!Array.isArray(matrixA[i]) || matrixA[i].length !== n) {
      return { ok: false, error: `Matrix A must be square (${n}x${n}).` };
    }
  }
  if (!Array.isArray(vectorB) || vectorB.length !== n) {
    return { ok: false, error: `Vector b must have length ${n}.` };
  }

  const M = matrixA.map((row, i) => [...row.map(Number), Number(vectorB[i])]);
  let detSign = 1;
  let detProd = 1;
  let rank = 0;

  for (let col = 0; col < n; col++) {
    let pivotRow = col;
    let maxAbs = Math.abs(M[col][col]);
    for (let r = col + 1; r < n; r++) {
      const v = Math.abs(M[r][col]);
      if (v > maxAbs) {
        maxAbs = v;
        pivotRow = r;
      }
    }

    if (maxAbs < EPS) {
      detProd = 0;
      continue;
    }

    if (pivotRow !== col) {
      [M[col], M[pivotRow]] = [M[pivotRow], M[col]];
      detSign *= -1;
    }

    const pivot = M[col][col];
    detProd *= pivot;
    rank++;

    for (let r = col + 1; r < n; r++) {
      const factor = M[r][col] / pivot;
      if (Math.abs(factor) < EPS) continue;
      for (let c = col; c <= n; c++) {
        M[r][c] -= factor * M[col][c];
      }
    }
  }

  const determinant = roundClean(detSign * detProd, 6);
  if (rank < n || Math.abs(determinant) < EPS) {
    return { ok: false, singular: true, determinant: 0, rank, error: 'System is singular or underdetermined.' };
  }

  const x = new Array(n).fill(0);
  for (let i = n - 1; i >= 0; i--) {
    let sum = M[i][n];
    for (let j = i + 1; j < n; j++) {
      sum -= M[i][j] * x[j];
    }
    x[i] = roundClean(sum / M[i][i], 6);
  }

  const maxResidual = matrixA.reduce((acc, row, i) => {
    const lhs = row.reduce((s, val, j) => s + Number(val) * x[j], 0);
    return Math.max(acc, Math.abs(lhs - Number(vectorB[i])));
  }, 0);

  return {
    ok: true,
    solution: x,
    determinant,
    rank,
    maxResidual: roundClean(maxResidual, 8)
  };
}

export function computeMatrixDeterminant(matrixA) {
  if (!Array.isArray(matrixA) || matrixA.length === 0) return { ok: false, error: 'Empty matrix' };
  const n = matrixA.length;
  const zeroVec = new Array(n).fill(0);
  const M = matrixA.map((row) => row.map(Number));
  if (M.some((r) => !Array.isArray(r) || r.length !== n || r.some(Number.isNaN))) {
    return { ok: false, error: 'Invalid numeric square matrix.' };
  }
  const res = solveLinearSystem(M, zeroVec);
  return { ok: true, determinant: res.determinant, rank: res.rank };
}

// ----------------------------------------------------------------------------
// 2. COMPLEX NUMBER & AC PHASOR / RLC SOLVER
// ----------------------------------------------------------------------------
export function cplx(re = 0, im = 0) {
  return { re: Number(re) || 0, im: Number(im) || 0 };
}

export function cplxFromPolar(mag = 0, angleDeg = 0) {
  const rad = (Number(angleDeg) * Math.PI) / 180;
  return { re: Number(mag) * Math.cos(rad), im: Number(mag) * Math.sin(rad) };
}

export function cplxToPolar(z) {
  const mag = Math.hypot(z.re, z.im);
  const deg = (Math.atan2(z.im, z.re) * 180) / Math.PI;
  return { mag: roundClean(mag, 4), deg: roundClean(deg, 2) };
}

export const cAdd = (a, b) => ({ re: a.re + b.re, im: a.im + b.im });
export const cSub = (a, b) => ({ re: a.re - b.re, im: a.im - b.im });
export const cMul = (a, b) => ({ re: a.re * b.re - a.im * b.im, im: a.re * b.im + a.im * b.re });
export const cDiv = (a, b) => {
  const den = b.re * b.re + b.im * b.im;
  if (den < EPS) return { re: NaN, im: NaN };
  return { re: (a.re * b.re + a.im * b.im) / den, im: (a.im * b.re - a.re * b.im) / den };
};

export function solveSeriesRlc({ r = 0, l = 0, c = 0, freqHz = 50, vRms = 230, xl = null, xc = null } = {}) {
  const R = Number(r) || 0;
  const f = Number(freqHz) || 50;
  const omega = 2 * Math.PI * f;
  const XL = xl !== null && xl !== undefined ? Number(xl) : omega * (Number(l) || 0);
  const XC = xc !== null && xc !== undefined ? Number(xc) : (Number(c) > 0 ? 1 / (omega * Number(c)) : 0);
  const X = XL - XC;
  const Z = Math.hypot(R, X);
  const phiDeg = (Math.atan2(X, R) * 180) / Math.PI;
  const pf = Z > EPS ? R / Z : 1;
  const I = Z > EPS ? Number(vRms) / Z : 0;
  const P = Number(vRms) * I * pf;
  const Q = Number(vRms) * I * Math.sin((phiDeg * Math.PI) / 180);
  const S = Number(vRms) * I;
  const fr = Number(l) > 0 && Number(c) > 0 ? 1 / (2 * Math.PI * Math.sqrt(Number(l) * Number(c))) : null;

  return {
    ok: true,
    R: roundClean(R, 4),
    XL: roundClean(XL, 4),
    XC: roundClean(XC, 4),
    X: roundClean(X, 4),
    Z: roundClean(Z, 4),
    phiDeg: roundClean(phiDeg, 2),
    powerFactor: roundClean(pf, 4),
    pfNature: X > 0.001 ? 'Lagging (Inductive)' : X < -0.001 ? 'Leading (Capacitive)' : 'Unity (Resonant)',
    currentRms: roundClean(I, 4),
    activePowerW: roundClean(P, 3),
    reactivePowerVAR: roundClean(Q, 3),
    apparentPowerVA: roundClean(S, 3),
    resonantFreqHz: fr ? roundClean(fr, 3) : null
  };
}

// ----------------------------------------------------------------------------
// 3. MODIFIED NODAL ANALYSIS (MNA) FOR ARBITRARY DC CIRCUITS
// ----------------------------------------------------------------------------
/**
 * Solves a DC circuit netlist defined by branches connecting named/numbered nodes.
 * Ground/reference node defaults to '0' or 'GND' or the first detected node if unspecified.
 * Supported branch kinds: 'resistor', 'vsource', 'isource', 'wire', 'switch'
 * - resistor: { from, to, value } (ohms)
 * - isource:  { from, to, value } (amps flowing from -> to)
 * - vsource:  { from, to, value } (volts, '+' at `to`, '-' at `from`)
 * - wire/closed switch: { from, to, closed?: boolean }
 */
export function solveDcNetlistMna({ branches = [], refNode = null } = {}) {
  if (!Array.isArray(branches) || branches.length === 0) {
    return { ok: false, error: 'No circuit branches provided.' };
  }

  const activeBranches = branches.filter((b) => {
    if (!b || b.from === undefined || b.to === undefined) return false;
    if (b.kind === 'switch' && b.closed === false) return false;
    if (b.kind === 'open') return false;
    return true;
  });

  const nodeSet = new Set();
  for (const b of activeBranches) {
    nodeSet.add(String(b.from));
    nodeSet.add(String(b.to));
  }

  const allNodes = [...nodeSet];
  let gnd = refNode !== null && refNode !== undefined ? String(refNode) : null;
  if (!gnd || !nodeSet.has(gnd)) {
    gnd = allNodes.find((n) => /^(0|gnd|ref|bottom)$/i.test(n)) || allNodes[0];
  }

  const nonRefNodes = allNodes.filter((n) => n !== gnd);
  const nodeIndex = new Map(nonRefNodes.map((n, i) => [n, i]));

  const vBranches = activeBranches.filter(
    (b) => b.kind === 'vsource' || b.kind === 'wire' || b.kind === 'switch'
  );
  const numNodes = nonRefNodes.length;
  const numVs = vBranches.length;
  const dim = numNodes + numVs;

  if (dim === 0) {
    return { ok: true, refNode: gnd, nodeVoltages: { [gnd]: 0 }, branchCurrents: [] };
  }

  const G = Array.from({ length: dim }, () => new Array(dim).fill(0));
  const rhs = new Array(dim).fill(0);

  for (const b of activeBranches) {
    const u = nodeIndex.get(String(b.from));
    const v = nodeIndex.get(String(b.to));

    if (b.kind === 'resistor') {
      const r = Number(b.value);
      if (!(r > 0)) continue;
      const g = 1 / r;
      if (u !== undefined) G[u][u] += g;
      if (v !== undefined) G[v][v] += g;
      if (u !== undefined && v !== undefined) {
        G[u][v] -= g;
        G[v][u] -= g;
      }
    } else if (b.kind === 'isource') {
      const iVal = Number(b.value) || 0;
      if (u !== undefined) rhs[u] -= iVal;
      if (v !== undefined) rhs[v] += iVal;
    }
  }

  vBranches.forEach((b, k) => {
    const row = numNodes + k;
    const u = nodeIndex.get(String(b.from)); // '-' terminal
    const v = nodeIndex.get(String(b.to));   // '+' terminal
    const volts = b.kind === 'vsource' ? (Number(b.value) || 0) : 0;
    if (v !== undefined) {
      G[v][row] += 1;
      G[row][v] += 1;
    }
    if (u !== undefined) {
      G[u][row] -= 1;
      G[row][u] -= 1;
    }
    rhs[row] = volts;
  });

  const solved = solveLinearSystem(G, rhs);
  if (!solved.ok) {
    return { ok: false, error: solved.error || 'Circuit is floating or contains a voltage-source loop.' };
  }

  const nodeVoltages = { [gnd]: 0 };
  nonRefNodes.forEach((n, i) => {
    nodeVoltages[n] = roundClean(solved.solution[i], 4);
  });

  let vsIdx = 0;
  const branchResults = activeBranches.map((b) => {
    const vFrom = nodeVoltages[String(b.from)] ?? 0;
    const vTo = nodeVoltages[String(b.to)] ?? 0;
    let current = 0;
    if (b.kind === 'resistor') {
      const r = Number(b.value) || 1;
      current = roundClean((vFrom - vTo) / r, 4);
    } else if (b.kind === 'isource') {
      current = roundClean(Number(b.value) || 0, 4);
    } else if (b.kind === 'vsource' || b.kind === 'wire' || b.kind === 'switch') {
      // MNA auxiliary current leaves '+' (`to`) into the source -> flip sign for from->to convention
      current = roundClean(-solved.solution[numNodes + vsIdx], 4);
      vsIdx++;
    }
    return {
      id: b.id || b.label || `${b.kind}_${b.from}_${b.to}`,
      label: b.label || b.kind,
      kind: b.kind,
      from: String(b.from),
      to: String(b.to),
      voltageDrop: roundClean(vFrom - vTo, 4),
      current
    };
  });

  return {
    ok: true,
    refNode: gnd,
    nodeVoltages,
    branchResults,
    maxResidual: solved.maxResidual
  };
}

// ----------------------------------------------------------------------------
// 4. UNIFIED VERIFIER FOR STRUCTURED AI `math_check` SPECS
// ----------------------------------------------------------------------------
export function verifyStructuredMathSpec(spec = {}) {
  if (!spec || typeof spec !== 'object') {
    return { ok: false, error: 'Invalid verification object.' };
  }
  const mode = String(spec.mode || spec.type || '').toLowerCase();

  if (mode === 'linear_system') {
    return solveLinearSystem(spec.A || spec.matrix, spec.b || spec.rhs);
  }
  if (mode === 'determinant') {
    return computeMatrixDeterminant(spec.A || spec.matrix);
  }
  if (mode === 'series_rlc' || mode === 'ac_rlc') {
    return solveSeriesRlc(spec);
  }
  if (mode === 'dc_netlist' || mode === 'mna') {
    return solveDcNetlistMna({ branches: spec.branches, refNode: spec.refNode });
  }
  return { ok: false, error: `Unsupported verification mode: ${mode}` };
}
