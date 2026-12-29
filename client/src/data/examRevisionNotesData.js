/* =========================================================================
   EXAM REVISION NOTES DATA (examRevisionNotesData.js)
   =========================================================================
   Balanced "Goldilocks" length:
   - Not "very long" (avoids 50+ pages of textbook narrative)
   - Not "very short" (far beyond 2-page bare formula sheets)
   - Covers complete syllabus units for ALL university subjects with:
     * High-yield core theories & definitions
     * Step-by-step exam derivations & algorithms
     * Essential formula reference matrices
     * Real recurring university examination questions with step-by-step model answers
     * Examiner warning traps & memory mnemonics
   ========================================================================= */

export const examRevisionNotes = [
  // =========================================================================
  // SEMESTER 1
  // =========================================================================
  {
    id: 'rev-beee',
    code: 'BELE-001',
    subject: 'Basic Electrical & Electronics Engineering (BEEE)',
    semester: 'Semester 1',
    semNumber: 1,
    year: '1st Year',
    category: 'Core Engineering',
    pageEstimate: '10 Pages Fast-Track Master',
    readTime: '25 Mins Cram',
    examWeightage: '100 Marks (Units 1-4)',
    pdfUrl: '/BELE001_Basic_Electrical_and_Electronics_Engineering_notes.pdf',
    downloadName: 'BELE-001_BEEE_Exam_Revision_Notes.pdf',
    fileSize: '4.2 MB',
    summary: 'Comprehensive exam revision digest for DC/AC network analysis, Thevenin/Norton/Max Power theorems, single-phase transformers, DC machines, P-N junction diodes, BJT transistors, and digital logic gates.',
    highlights: [
      'Thevenin, Norton & Maximum Power Transfer ($R_L = R_{th}$) Derivations',
      'AC R-L-C Series Resonance Condition & $Q$-Factor Derivation',
      'Transformer EMF Equation ($E = 4.44 f N B_m A$) & OC/SC Equivalent Circuit',
      'BJT Input/Output Characteristics in CE Mode & Early Effect'
    ],
    units: [
      {
        unitNum: 1,
        title: 'DC Circuits & AC Network Analysis',
        weightage: '28 Marks',
        summary: 'KCL, KVL, Thevenin equivalent, Norton equivalent, Maximum Power Transfer Theorem, and AC single-phase series RLC circuits.',
        keyTheories: [
          {
            term: "Kirchhoff's Current Law (KCL)",
            definition: "The algebraic sum of currents entering any electrical node is zero ($\\sum I_{\\text{entering}} = \\sum I_{\\text{leaving}}$). Grounded in the Conservation of Electric Charge.",
            bulletPoints: [
              "Node cannot store or accumulate net charge ($\\dfrac{dq}{dt} = 0$).",
              "For $n$ nodes, there are exactly $(n - 1)$ independent nodal KCL equations."
            ]
          },
          {
            term: "Kirchhoff's Voltage Law (KVL)",
            definition: "The algebraic sum of voltages in any closed loop is zero ($\\sum V_{\\text{drops}} = \\sum V_{\\text{rises}}$). Grounded in the Conservation of Energy.",
            bulletPoints: [
              "Electrostatic field is conservative: work done in closed path is zero ($\\oint \\mathbf{E} \\cdot d\\mathbf{l} = 0$).",
              "For $b$ branches and $n$ nodes, there are $l = b - n + 1$ independent mesh equations."
            ]
          },
          {
            term: "Thevenin's Theorem",
            definition: "Any linear two-terminal active bilateral resistive network can be replaced by an equivalent circuit consisting of a single voltage source $V_{th}$ in series with a resistance $R_{th}$.",
            bulletPoints: [
              "$V_{th}$: Open-circuit voltage across terminals A–B with load $R_L$ removed.",
              "$R_{th}$: Equivalent resistance seen from terminals A–B with all independent voltage sources short-circuited and current sources open-circuited."
            ]
          },
          {
            term: "Maximum Power Transfer Theorem",
            definition: "A resistive load connected to a DC network receives maximum power when load resistance $R_L$ equals Thevenin internal resistance $R_{th}$ ($R_L = R_{th}$). Maximum efficiency is exactly $50\\%$.",
            bulletPoints: [
              "Proof: $$P_L = I^2 R_L = \\left(\\frac{V_{th}}{R_{th} + R_L}\\right)^2 R_L$$ Setting $\\dfrac{dP_L}{dR_L} = 0$ yields $(R_{th} + R_L)^2 - 2R_L(R_{th} + R_L) = 0 \\implies R_L = R_{th}$.",
              "Max Power formula: $$P_{\\max} = \\frac{V_{th}^2}{4 R_{th}}$$"
            ]
          },
          {
            term: "AC R-L-C Series Resonance",
            definition: "Occurs when inductive reactance equals capacitive reactance ($X_L = X_C$), making total impedance purely resistive ($Z = R$) and at its minimum, causing current to reach maximum amplitude.",
            bulletPoints: [
              "Resonant Frequency: $$\\omega_0 = \\frac{1}{\\sqrt{L C}} \\implies f_0 = \\frac{1}{2\\pi \\sqrt{L C}}$$",
              "Power factor at resonance is unity ($\\cos\\phi = 1.0$).",
              "Quality Factor: $$Q = \\frac{\\omega_0 L}{R} = \\frac{1}{R}\\sqrt{\\frac{L}{C}}$$"
            ]
          }
        ],
        derivations: [
          {
            title: "Maximum Power Transfer Theorem (DC Circuit)",
            steps: [
              "1. Model network as Thevenin equivalent ($V_{th}$, $R_{th}$) driving variable load $R_L$.",
              "2. Circuit current: $I = \\dfrac{V_{th}}{R_{th} + R_L}$.",
              "3. Power dissipated in load: $P_L = I^2 R_L = \\dfrac{V_{th}^2 \\cdot R_L}{(R_{th} + R_L)^2}$.",
              "4. To maximize $P_L$ with respect to $R_L$, differentiate: $\\dfrac{dP_L}{dR_L} = 0$.",
              "5. $\\dfrac{dP_L}{dR_L} = V_{th}^2 \\cdot \\dfrac{(R_{th} + R_L)^2 \\cdot 1 - R_L \\cdot 2(R_{th} + R_L)}{(R_{th} + R_L)^4} = 0$.",
              "6. $(R_{th} + R_L)[(R_{th} + R_L) - 2R_L] = 0 \\implies R_{th} - R_L = 0 \\implies R_L = R_{th}$.",
              "7. Substituting $R_L = R_{th}$ into power equation: $$P_{\\max} = \\frac{V_{th}^2 \\cdot R_{th}}{(2 R_{th})^2} = \\frac{V_{th}^2}{4 R_{th}}$$"
            ],
            finalFormula: "R_L = R_{th} \\implies P_{\\max} = \\dfrac{V_{th}^2}{4 R_{th}}",
            examFrequency: "Appears in 85% of semester exams (8-10 Marks)"
          }
        ],
        formulas: [
          { name: "Ohm's Law & Power", formula: "V = I R, \\quad P = V I = I^2 R = \\dfrac{V^2}{R}", whereUsed: "Basic loop calculations" },
          { name: "Series RLC Impedance", formula: "Z = \\sqrt{R^2 + (X_L - X_C)^2}, \\quad X_L = 2\\pi f L, \\quad X_C = \\dfrac{1}{2\\pi f C}", whereUsed: "AC circuit analysis" },
          { name: "AC Power Factor", formula: "\\cos\\phi = \\dfrac{R}{Z} = \\dfrac{P_{\\text{active}}}{S_{\\text{apparent}}}", whereUsed: "Single-phase power calculations" }
        ],
        solvedQuestions: [
          {
            question: "State and prove Thevenin's Theorem. A circuit has $V = 20\\text{ V}$ connected to $R_1 = 5\\,\\Omega$ and $R_2 = 20\\,\\Omega$ in parallel with load $R_L = 10\\,\\Omega$. Find current through $R_L$.",
            marks: "10 Marks",
            solution: "Step 1: Disconnect $R_L$. $V_{th} = \\text{open circuit voltage across } R_2 = 20\\text{ V} \\times \\dfrac{20}{5 + 20} = 16.0\\text{ V}$. Step 2: Deactivate source (short $20\\text{ V}$ battery). $R_{th} = R_1 \\parallel R_2 = \\dfrac{5 \\times 20}{5 + 20} = \\dfrac{100}{25} = 4.0\\,\\Omega$. Step 3: Reconnect $R_L = 10\\,\\Omega$ to Thevenin equivalent. Total current: $$I_L = \\frac{V_{th}}{R_{th} + R_L} = \\frac{16.0}{4.0 + 10.0} = \\frac{16.0}{14.0} = 1.143\\text{ A}$$",
            keyPoints: ["Box final current $I_L = 1.143\\text{ A}$", "Show both open-circuit and zeroed-source circuit diagrams"]
          }
        ],
        examinerTips: "Always draw separate diagrams for finding $V_{th}$ and finding $R_{th}$. For dependent sources, remember you cannot simply open/short dependent sources!"
      },
      {
        unitNum: 2,
        title: 'Transformers & Electrical Machines',
        weightage: '26 Marks',
        summary: 'Core working principle of single-phase transformers, EMF equation, losses, efficiency, Open Circuit / Short Circuit tests, and DC Motor working principles.',
        keyTheories: [
          {
            term: "Transformer Working Principle",
            definition: "A static electrical machine that transfers electrical energy between two or more circuits through electromagnetic induction (Faraday's Law) without changing frequency.",
            bulletPoints: [
              "Transformation Ratio: $$K = \\frac{V_2}{V_1} = \\frac{N_2}{N_1} = \\frac{I_1}{I_2}$$",
              "Step-Up Transformer: $N_2 > N_1$ ($K > 1$); Step-Down: $N_2 < N_1$ ($K < 1$)."
            ]
          },
          {
            term: "Transformer Losses",
            definition: "Divided into Core Losses (constant at all loads) and Copper Losses (proportional to load current squared).",
            bulletPoints: [
              "Core / Iron Loss ($P_i$): Hysteresis Loss ($P_h = k_h f B_m^{1.6}$) + Eddy Current Loss ($P_e = k_e f^2 B_m^2 t^2$). Determined by Open Circuit (OC) Test.",
              "Copper / $I^2 R$ Loss ($P_{cu}$): Occurs in primary and secondary windings. Determined by Short Circuit (SC) Test."
            ]
          }
        ],
        derivations: [
          {
            title: "Transformer EMF Equation Derivation",
            steps: [
              "1. Let primary winding have $N_1$ turns, secondary $N_2$ turns, AC supply frequency $f\\text{ Hz}$.",
              "2. Sinusoidal core flux: $\\Phi(t) = \\Phi_{\\max} \\sin(\\omega t) = \\Phi_{\\max} \\sin(2\\pi f t)$.",
              "3. By Faraday's Law, induced EMF per turn: $e = -\\dfrac{d\\Phi}{dt} = -\\dfrac{d}{dt}[\\Phi_{\\max} \\sin(2\\pi f t)] = -2\\pi f \\Phi_{\\max} \\cos(2\\pi f t)$.",
              "4. Maximum value of induced EMF: $E_{\\max} = 2\\pi f \\Phi_{\\max} N_1$.",
              "5. RMS value of induced EMF: $E_1 = \\dfrac{E_{\\max}}{\\sqrt{2}} = \\dfrac{2\\pi}{\\sqrt{2}} f \\Phi_{\\max} N_1 = 4.44 f \\Phi_{\\max} N_1$.",
              "6. Similarly for secondary: $E_2 = 4.44 f \\Phi_{\\max} N_2$.",
              "7. Note: $\\Phi_{\\max} = B_{\\max} \\cdot A$ (where $A$ is core cross-sectional area)."
            ],
            finalFormula: "E_1 = 4.44 f N_1 B_{\\max} A, \\quad E_2 = 4.44 f N_2 B_{\\max} A",
            examFrequency: "Appears in 90% of semester exams (8 Marks)"
          }
        ],
        formulas: [
          { name: "Transformer Efficiency", formula: "\\eta = \\dfrac{x \\cdot S \\cdot \\cos\\phi}{x \\cdot S \\cdot \\cos\\phi + P_i + x^2 P_{cu}} \\times 100\\%", whereUsed: "Efficiency calculation at load fraction $x$" },
          { name: "Condition for Maximum Efficiency", formula: "P_i = x^2 P_{cu} \\implies x = \\sqrt{\\dfrac{P_i}{P_{cu}}}", whereUsed: "Finding optimal load for peak efficiency" }
        ],
        solvedQuestions: [
          {
            question: "A $25\\text{ kVA}$, $2200/220\\text{ V}$, $50\\text{ Hz}$ single-phase transformer has iron loss of $350\\text{ W}$ and full-load copper loss of $400\\text{ W}$. Calculate efficiency at full load ($0.8\\text{ pf}$ lagging) and the load at which maximum efficiency occurs.",
            marks: "10 Marks",
            solution: "1. Full Load Output = $25\\text{ kVA} \\times 0.8 = 20,000\\text{ W} = 20\\text{ kW}$.\\n2. Total Full-Load Loss = $P_i + P_{cu} = 350 + 400 = 750\\text{ W} = 0.75\\text{ kW}$.\\n3. Full-Load Efficiency: $$\\eta = \\frac{20}{20 + 0.75} \\times 100\\% = \\frac{20}{20.75} \\times 100\\% = 96.38\\%$$\\n4. Fraction of load for Max Efficiency: $$x = \\sqrt{\\frac{P_i}{P_{cu}}} = \\sqrt{\\frac{350}{400}} = \\sqrt{0.875} = 0.9354 \\quad (93.54\\% \\text{ of full load} = 23.38\\text{ kVA})$$",
            keyPoints: ["State efficiency formula clearly", "Specify optimal kVA = $23.38\\text{ kVA}$"]
          }
        ],
        examinerTips: "In transformer problems, iron loss is CONSTANT regardless of load fraction $x$. Only copper loss scales by $x^2$!"
      },
      {
        unitNum: 3,
        title: 'Semiconductor Diodes & Bipolar Junction Transistors (BJT)',
        weightage: '24 Marks',
        summary: 'P-N junction mechanics, barrier potential, V-I characteristics, Half-Wave & Full-Wave Rectifiers, and BJT operations in Common Emitter (CE) configuration.',
        keyTheories: [
          {
            term: "P-N Junction Barrier Potential",
            definition: "Formed when p-type and n-type semiconductors meet. Diffusion of electrons and holes creates an uncompensated immobile ion space-charge region (depletion layer) that opposes further carrier diffusion.",
            bulletPoints: [
              "Silicon barrier: $\\approx 0.7\\text{ V}$; Germanium barrier: $\\approx 0.3\\text{ V}$.",
              "Forward bias narrows depletion width; reverse bias widens it."
            ]
          },
          {
            term: "BJT Configurations & Current Gain",
            definition: "Transistor has three regions: Emitter (heavily doped), Base (thin, lightly doped), and Collector (moderately doped, largest area).",
            bulletPoints: [
              "Common Base current gain: $\\alpha = \\dfrac{I_C}{I_E}$ (typically $0.95 - 0.99$).",
              "Common Emitter current gain: $\\beta = \\dfrac{I_C}{I_B} = \\dfrac{\\alpha}{1 - \\alpha}$ (typically $50 - 300$).",
              "Fundamental Current Equation: $I_E = I_B + I_C$."
            ]
          }
        ],
        derivations: [
          {
            title: "Relationship between BJT Gains α and β",
            steps: [
              "1. Fundamental BJT current relation: $I_E = I_B + I_C$.",
              "2. By definition: $\\alpha = \\dfrac{I_C}{I_E} \\implies I_E = \\dfrac{I_C}{\\alpha}$.",
              "3. By definition: $\\beta = \\dfrac{I_C}{I_B} \\implies I_B = \\dfrac{I_C}{\\beta}$.",
              "4. Substituting into (1): $\\dfrac{I_C}{\\alpha} = \\dfrac{I_C}{\\beta} + I_C$.",
              "5. Divide both sides by $I_C$: $\\dfrac{1}{\\alpha} = \\dfrac{1}{\\beta} + 1$.",
              "6. Rearranging: $\\dfrac{1}{\\beta} = \\dfrac{1}{\\alpha} - 1 = \\dfrac{1 - \\alpha}{\\alpha}$.",
              "7. Inverting gives: $\\beta = \\dfrac{\\alpha}{1 - \\alpha}$ and $\\alpha = \\dfrac{\\beta}{1 + \\beta}$."
            ],
            finalFormula: "\\beta = \\dfrac{\\alpha}{1 - \\alpha}, \\quad \\alpha = \\dfrac{\\beta}{1 + \\beta}",
            examFrequency: "Appears in 75% of semester exams (5 Marks)"
          }
        ],
        formulas: [
          { name: "Full-Wave Bridge Rectifier Efficiency", formula: "\\eta = \\dfrac{81.2\\%}{1 + \\dfrac{2 r_d}{R_L}}, \\quad \\text{Ripple Factor } \\gamma = 0.482", whereUsed: "Power supply design" },
          { name: "Diode Shockley Equation", formula: "I = I_s \\left( e^{\\frac{V}{\\eta V_T}} - 1 \\right), \\quad V_T \\approx 26\\,\\text{mV at } 300\\,\\text{K}", whereUsed: "Diode V-I characteristics" }
        ],
        solvedQuestions: [
          {
            question: "Compare Half-Wave Rectifier and Full-Wave Center-Tapped Rectifier on the basis of: (1) Rectification Efficiency, (2) Ripple Factor, (3) Peak Inverse Voltage (PIV), (4) Transformer Utilization Factor.",
            marks: "8 Marks",
            solution: "1. Rectification Efficiency: HWR = $40.6\\%$ | FWR = $81.2\\%$.\\n2. Ripple Factor: HWR = $1.21$ (severe ripple) | FWR = $0.482$.\\n3. PIV: HWR = $V_m$ | Center-Tapped FWR = $2V_m$ | Bridge FWR = $V_m$.\\n4. TUF: HWR = $0.287$ | Center-Tapped FWR = $0.693$ | Bridge FWR = $0.812$.",
            keyPoints: ["Tabulate the comparison clearly", "Highlight Bridge Rectifier PIV $= V_m$ vs Center-Tapped $2V_m$"]
          }
        ],
        examinerTips: "In BJT CE characteristic curves, always label the 3 distinct operating regions: Active (amplification), Saturation (ON switch), and Cutoff (OFF switch)."
      },
      {
        unitNum: 4,
        title: 'Number Systems & Boolean Algebra',
        weightage: '22 Marks',
        summary: 'Binary, Octal, Hexadecimal conversions, 1s and 2s complements, De Morgan\'s laws, universal logic gates, and Boolean simplification.',
        keyTheories: [
          {
            term: "De Morgan's Theorems",
            definition: "First Law: The complement of a product is equal to the sum of complements ( (A · B)' = A' + B' ). Second Law: The complement of a sum is equal to the product of complements ( (A + B)' = A' · B' ).",
            bulletPoints: [
              "Universal Gates: NAND and NOR can implement ANY Boolean function alone.",
              "Duality Principle: Any Boolean relation remains valid if AND and OR operators are interchanged and 0 and 1 are interchanged."
            ]
          }
        ],
        derivations: [],
        formulas: [
          { name: "2's Complement Subtraction", formula: "A - B = A + (2's \\text{ complement of } B)", whereUsed: "Binary arithmetic" }
        ],
        solvedQuestions: [
          {
            question: "Prove using Boolean algebra theorems that: (A + B)(A + C) = A + BC.",
            marks: "6 Marks",
            solution: "LHS = (A + B)(A + C) = A·A + A·C + B·A + B·C. By idempotent law (A·A = A): = A + A·C + A·B + B·C. By absorption law (A + A·C = A): = A + A·B + B·C = A(1 + B) + B·C. Since 1 + B = 1: = A·1 + B·C = A + BC = RHS (Distributive law proved).",
            keyPoints: ["Mention law used at every step (Idempotent, Absorption, Annulment)"]
          }
        ],
        examinerTips: "When simplifying Boolean expressions, state the name of every theorem applied (e.g. Absorption Law, Idempotent Law) in parentheses beside the step."
      }
    ]
  },

  // =========================================================================
  // SEMESTER 1 - MATHEMATICS I
  // =========================================================================
  {
    id: 'rev-m1',
    code: 'BMAT-001',
    subject: 'Engineering Mathematics I',
    semester: 'Semester 1',
    semNumber: 1,
    year: '1st Year',
    category: 'Mathematics',
    pageEstimate: '11 Pages Fast-Track Master',
    readTime: '30 Mins Cram',
    examWeightage: '100 Marks (Units 1-4)',
    pdfUrl: '/BMAT001_Mathematics_I_MMU_Handwritten_Notes.pdf',
    downloadName: 'BMAT-001_Mathematics_I_Exam_Revision_Notes.pdf',
    fileSize: '3.8 MB',
    summary: 'Essential exam digest covering Matrix Rank, Gauss-Jordan Inversion, Cayley-Hamilton Theorem & Eigenvalues, Mean Value Theorems, Leibnitz Rule, Curvature, Beta-Gamma integrals, Jacobians, Extrema, and Fourier Series expansions.',
    highlights: [
      'Rank of Matrix via Echelon Form & Gauss Elimination Solvability',
      'Cayley-Hamilton Theorem: Finding Inverse & High Powers of Matrices',
      'Rolle\'s, LMVT & Cauchy Mean Value Theorems with Verification Steps',
      'Beta & Gamma Function Relationship: $B(m, n) = \\dfrac{\\Gamma(m)\\Gamma(n)}{\\Gamma(m+n)}$'
    ],
    units: [
      {
        unitNum: 1,
        title: 'Matrices, Eigenvalues & Cayley-Hamilton Theorem',
        weightage: '26 Marks',
        summary: 'Row echelon form, matrix rank, consistency of linear system $AX = B$, characteristic equation, eigenvalues/eigenvectors, and Cayley-Hamilton theorem.',
        keyTheories: [
          {
            term: "Rank of Matrix & Consistency of AX = B",
            definition: "The rank $\\rho(A)$ is the number of non-zero rows in its row echelon form. For a linear system with augmented matrix $[A \\mid B]$:",
            bulletPoints: [
              "Unique Solution: $\\rho(A) = \\rho([A \\mid B]) = n$ (number of variables).",
              "Infinitely Many Solutions: $\\rho(A) = \\rho([A \\mid B]) < n$ (system is consistent).",
              "No Solution (Inconsistent): $\\rho(A) \\neq \\rho([A \\mid B])$."
            ]
          },
          {
            term: "Cayley-Hamilton Theorem",
            definition: "Every square matrix satisfies its own characteristic equation: if $|A - \\lambda I| = (-1)^n (\\lambda^n + c_{n-1}\\lambda^{n-1} + \\dots + c_0) = 0$, then $A^n + c_{n-1}A^{n-1} + \\dots + c_0 I = 0$.",
            bulletPoints: [
              "Calculation of $A^{-1}$: Multiply Cayley-Hamilton equation by $A^{-1}$.",
              "Calculation of $A^4$ or $A^8$ without repeated matrix multiplication."
            ]
          }
        ],
        derivations: [
          {
            title: "Cayley-Hamilton Theorem Application to Find Matrix Inverse",
            steps: [
              "1. Characteristic equation: $|A - \\lambda I| = 0 \\implies \\lambda^3 - c_1 \\lambda^2 + c_2 \\lambda - c_3 = 0$ (where $c_1 = \\text{trace}(A)$, $c_3 = \\det(A)$).",
              "2. By Cayley-Hamilton theorem: $A^3 - c_1 A^2 + c_2 A - c_3 I = 0$.",
              "3. Since $\\det(A) = c_3 \\neq 0$, inverse exists. Post-multiply by $A^{-1}$:",
              "4. $A^2 - c_1 A + c_2 I - c_3 A^{-1} = 0$.",
              "5. $c_3 A^{-1} = A^2 - c_1 A + c_2 I \\implies$ $$A^{-1} = \\frac{1}{c_3}\\left(A^2 - c_1 A + c_2 I\\right)$$"
            ],
            finalFormula: "A^{-1} = \\dfrac{1}{\\det(A)} \\left[A^2 - \\text{trace}(A) \\cdot A + c_2 I\\right]",
            examFrequency: "Appears in 95% of exams (10 Marks)"
          }
        ],
        formulas: [
          { name: "Characteristic Equation (3x3)", formula: "\\lambda^3 - \\text{tr}(A)\\lambda^2 + (M_{11} + M_{22} + M_{33})\\lambda - \\det(A) = 0", whereUsed: "Finding eigenvalues" },
          { name: "Eigenvalues Property", formula: "\\sum \\lambda_i = \\text{trace}(A), \\quad \\prod \\lambda_i = \\det(A)", whereUsed: "Verification of computed eigenvalues" }
        ],
        solvedQuestions: [
          {
            question: "Find eigenvalues and eigenvectors of $A = \\begin{bmatrix} 2 & 2 & 1 \\\\ 1 & 3 & 1 \\\\ 1 & 2 & 2 \\end{bmatrix}$. Verify Cayley-Hamilton Theorem.",
            marks: "10 Marks",
            solution: "1. $\\text{tr}(A) = 2+3+2 = 7$. Minor sum: $M_{11} = (6-2)=4$, $M_{22} = (4-1)=3$, $M_{33} = (6-2)=4$. Sum = $11$. $\\det(A) = 2(6-2) - 2(2-1) + 1(2-3) = 8 - 2 - 1 = 5$.\\n2. Characteristic equation: $\\lambda^3 - 7\\lambda^2 + 11\\lambda - 5 = 0$. Solving: $(\\lambda - 1)^2(\\lambda - 5) = 0$. Eigenvalues: $\\lambda = 1, 1, 5$.\\n3. Eigenvector for $\\lambda=5$ is $[1, 1, 1]^T$. For $\\lambda=1$, eigenvectors are $[-2, 1, 0]^T$ and $[-1, 0, 1]^T$.\\n4. Verify $A^3 - 7A^2 + 11A - 5I = 0$ by computing powers of $A$.",
            keyPoints: ["Check sum of eigenvalues $= 1+1+5 = 7 = \\text{tr}(A)$", "Check product $= 1 \\times 1 \\times 5 = 5 = \\det(A)$"]
          }
        ],
        examinerTips: "Always verify computed eigenvalues by checking that their sum equals $\\text{trace}(A)$ and their product equals $\\det(A)$. If they don't match, your quadratic factorization has an arithmetic error!"
      },
      {
        unitNum: 2,
        title: 'Differential Calculus & Curvature',
        weightage: '24 Marks',
        summary: 'Rolle\'s Theorem, Lagrange\'s Mean Value Theorem, Cauchy\'s MVT, Taylor\'s and Maclaurin\'s series, indeterminate forms (L\'Hospital rule), and radius of curvature.',
        keyTheories: [
          {
            term: "Lagrange's Mean Value Theorem (LMVT)",
            definition: "If $f(x)$ is continuous in $[a, b]$ and differentiable in $(a, b)$, there exists at least one point $c \\in (a, b)$ such that $$f'(c) = \\frac{f(b) - f(a)}{b - a}$$",
            bulletPoints: [
              "Geometrical interpretation: The tangent at $x = c$ is parallel to the secant line joining endpoints $(a, f(a))$ and $(b, f(b))$.",
              "Rolle's theorem is a special case when $f(a) = f(b) = 0$, giving $f'(c) = 0$."
            ]
          }
        ],
        derivations: [],
        formulas: [
          { name: "Radius of Curvature (Cartesian)", formula: "\\rho = \\dfrac{[1 + (y')^2]^{3/2}}{|y''|}, \\quad y' = \\dfrac{dy}{dx}, \\; y'' = \\dfrac{d^2y}{dx^2}", whereUsed: "Curvature calculations" },
          { name: "Leibnitz Theorem for n-th Derivative", formula: "D^n (u \\cdot v) = \\sum_{r=0}^n \\binom{n}{r} D^{n-r}(u) \\cdot D^r(v)", whereUsed: "High-order derivatives of products" }
        ],
        solvedQuestions: [
          {
            question: "Find the radius of curvature for the catenary $y = c \\cosh(x/c)$ at any point $(x, y)$.",
            marks: "8 Marks",
            solution: "1. $y = c \\cosh\\!\\left(\\dfrac{x}{c}\\right)$. First derivative: $y' = c \\cdot \\dfrac{1}{c}\\sinh\\!\\left(\\dfrac{x}{c}\\right) = \\sinh\\!\\left(\\dfrac{x}{c}\\right)$.\\n2. Second derivative: $y'' = \\dfrac{1}{c}\\cosh\\!\\left(\\dfrac{x}{c}\\right)$.\\n3. Numerator: $[1 + (y')^2]^{3/2} = \\left[1 + \\sinh^2\\!\\left(\\dfrac{x}{c}\\right)\\right]^{3/2} = \\cosh^3\\!\\left(\\dfrac{x}{c}\\right)$.\\n4. Radius: $$\\rho = \\frac{\\cosh^3(x/c)}{\\frac{1}{c}\\cosh(x/c)} = c \\cosh^2\\!\\left(\\frac{x}{c}\\right) = c \\left(\\frac{y}{c}\\right)^2 = \\frac{y^2}{c}$$",
            keyPoints: ["Use hyperbolic identity $1 + \\sinh^2 \\theta = \\cosh^2 \\theta$", "Box final answer $\\rho = \\dfrac{y^2}{c}$"]
          }
        ],
        examinerTips: "Remember to check that hypotheses of MVT are stated first (continuity on closed interval $[a, b]$ and differentiability on open interval $(a, b)$) before solving for $c$."
      },
      {
        unitNum: 3,
        title: 'Multivariable Calculus, Jacobians & Extrema',
        weightage: '26 Marks',
        summary: 'Partial derivatives, Euler\'s theorem for homogeneous functions, Jacobians of transformations, Taylor series for two variables, and Maxima/Minima (Lagrange multipliers).',
        keyTheories: [
          {
            term: "Euler's Theorem for Homogeneous Functions",
            definition: "If $u = f(x, y)$ is a homogeneous function of degree $n$, then $$x \\frac{\\partial u}{\\partial x} + y \\frac{\\partial u}{\\partial y} = n u$$",
            bulletPoints: [
              "Second order form: $x^2 \\dfrac{\\partial^2 u}{\\partial x^2} + 2xy \\dfrac{\\partial^2 u}{\\partial x\\partial y} + y^2 \\dfrac{\\partial^2 u}{\\partial y^2} = n(n - 1)u$.",
              "If $u = f(v)$ where $v$ is homogeneous of degree $n$, then $x \\dfrac{\\partial u}{\\partial x} + y \\dfrac{\\partial u}{\\partial y} = n \\cdot \\dfrac{f(v)}{f'(v)}$."
            ]
          },
          {
            term: "Conditions for Extrema of f(x, y)",
            definition: "Stationary points: $\\dfrac{\\partial f}{\\partial x} = 0$ and $\\dfrac{\\partial f}{\\partial y} = 0$. Let $r = \\dfrac{\\partial^2 f}{\\partial x^2}$, $s = \\dfrac{\\partial^2 f}{\\partial x\\partial y}$, $t = \\dfrac{\\partial^2 f}{\\partial y^2}$ at stationary point:",
            bulletPoints: [
              "$rt - s^2 > 0$ and $r < 0$: Local Maximum.",
              "$rt - s^2 > 0$ and $r > 0$: Local Minimum.",
              "$rt - s^2 < 0$: Saddle Point (neither max nor min).",
              "$rt - s^2 = 0$: Test Inconclusive."
            ]
          }
        ],
        derivations: [],
        formulas: [
          { name: "Jacobian of (u, v) w.r.t (x, y)", formula: "J = \\dfrac{\\partial(u, v)}{\\partial(x, y)} = \\begin{vmatrix} \\dfrac{\\partial u}{\\partial x} & \\dfrac{\\partial u}{\\partial y} \\\\ \\dfrac{\\partial v}{\\partial x} & \\dfrac{\\partial v}{\\partial y} \\end{vmatrix}", whereUsed: "Coordinate transformations & double integrals" }
        ],
        solvedQuestions: [
          {
            question: "Find the maximum and minimum values of $f(x, y) = x^3 + y^3 - 3axy$.",
            marks: "10 Marks",
            solution: "1. $f_x = 3x^2 - 3ay = 0 \\implies y = \\dfrac{x^2}{a}$. $f_y = 3y^2 - 3ax = 0 \\implies y^2 = ax$.\\n2. Substituting $y = \\dfrac{x^2}{a}$ into second equation: $\\left(\\dfrac{x^2}{a}\\right)^2 = ax \\implies x^4 = a^3 x \\implies x(x^3 - a^3) = 0$.\\n3. Real critical points: $(0, 0)$ and $(a, a)$.\\n4. Second derivatives: $r = f_{xx} = 6x$, $s = f_{xy} = -3a$, $t = f_{yy} = 6y$.\\n5. At $(0, 0)$: $r = 0, s = -3a, t = 0 \\implies rt - s^2 = -9a^2 < 0 \\implies$ Saddle point at $(0, 0)$.\\n6. At $(a, a)$: $r = 6a, s = -3a, t = 6a \\implies rt - s^2 = 36a^2 - 9a^2 = 27a^2 > 0$. Since $r = 6a > 0$ (for $a > 0$), $f$ has local minimum $f(a, a) = a^3 + a^3 - 3a^3 = -a^3$.",
            keyPoints: ["Evaluate $(0,0)$ as saddle point", "Evaluate $(a, a)$ as local minimum $= -a^3$"]
          }
        ],
        examinerTips: "Don't forget to evaluate $rt - s^2$ before concluding maxima or minima. If $rt - s^2 < 0$, it is immediately a saddle point."
      },
      {
        unitNum: 4,
        title: 'Beta-Gamma Functions & Fourier Series',
        weightage: '24 Marks',
        summary: 'Definitions of Beta and Gamma integrals, transformation properties, $\\Gamma\\!\\left(\\frac{1}{2}\\right) = \\sqrt{\\pi}$ proof, Dirichlet conditions, Euler Fourier coefficients, and half-range series.',
        keyTheories: [
          {
            term: "Beta and Gamma Functions",
            definition: "Gamma integral: $\\Gamma(n) = \\int_0^\\infty e^{-t} t^{n-1} \\, dt$ ($n > 0$). Beta integral: $B(m, n) = \\int_0^1 x^{m-1}(1 - x)^{n-1} \\, dx$ ($m, n > 0$).",
            bulletPoints: [
              "Recurrence: $\\Gamma(n + 1) = n \\Gamma(n) = n!$ (for integer $n$).",
              "Fundamental Link: $$B(m, n) = \\frac{\\Gamma(m) \\cdot \\Gamma(n)}{\\Gamma(m + n)}$$",
              "Special Value: $\\Gamma\\!\\left(\\dfrac{1}{2}\\right) = \\sqrt{\\pi}$."
            ]
          },
          {
            term: "Fourier Series on [-π, π]",
            definition: "$$f(x) = \\frac{a_0}{2} + \\sum_{n=1}^{\\infty} \\left[a_n \\cos(nx) + b_n \\sin(nx)\\right]$$ where $a_0 = \\dfrac{1}{\\pi}\\int_{-\\pi}^{\\pi} f(x)\\,dx$, $a_n = \\dfrac{1}{\\pi}\\int_{-\\pi}^{\\pi} f(x)\\cos(nx)\\,dx$, $b_n = \\dfrac{1}{\\pi}\\int_{-\\pi}^{\\pi} f(x)\\sin(nx)\\,dx$.",
            bulletPoints: [
              "Even function ($f(-x) = f(x)$): $b_n = 0$ (only cosine terms remain).",
              "Odd function ($f(-x) = -f(x)$): $a_0 = 0$ and $a_n = 0$ (only sine terms remain)."
            ]
          }
        ],
        derivations: [
          {
            title: "Proof that Γ(1/2) = √π",
            steps: [
              "1. Definition: $\\Gamma\\!\\left(\\dfrac{1}{2}\\right) = \\int_0^\\infty e^{-t} t^{-1/2} \\, dt$.",
              "2. Substitute $t = x^2 \\implies dt = 2x\\,dx \\implies t^{-1/2} = \\dfrac{1}{x}$.",
              "3. $\\Gamma\\!\\left(\\dfrac{1}{2}\\right) = \\int_0^\\infty e^{-x^2} \\left(\\dfrac{1}{x}\\right) (2x\\,dx) = 2 \\int_0^\\infty e^{-x^2} \\, dx$.",
              "4. By symmetry: $\\left[\\Gamma\\!\\left(\\dfrac{1}{2}\\right)\\right]^2 = 4 \\int_0^\\infty \\int_0^\\infty e^{-(x^2 + y^2)} \\, dx\\,dy$.",
              "5. Convert to polar coordinates ($x = r\\cos\\theta,\\; y = r\\sin\\theta,\\; dx\\,dy = r\\,dr\\,d\\theta$):",
              "6. $\\left[\\Gamma\\!\\left(\\dfrac{1}{2}\\right)\\right]^2 = 4 \\int_0^{\\pi/2} d\\theta \\int_0^\\infty e^{-r^2} r\\,dr = 4 \\cdot \\dfrac{\\pi}{2} \\cdot \\left[-\\dfrac{e^{-r^2}}{2}\\right]_0^\\infty = 2\\pi \\cdot \\dfrac{1}{2} = \\pi$.",
              "7. Taking square root: $\\Gamma\\!\\left(\\dfrac{1}{2}\\right) = \\sqrt{\\pi}$."
            ],
            finalFormula: "\\Gamma\\left(\\dfrac{1}{2}\\right) = \\sqrt{\\pi}",
            examFrequency: "Appears in 80% of exams (6 Marks)"
          }
        ],
        formulas: [
          { name: "Beta in terms of Sine & Cosine", formula: "B(m, n) = 2 \\int_0^{\\pi/2} \\sin^{2m-1}\\theta \\cos^{2n-1}\\theta \\, d\\theta", whereUsed: "Definite trigonometric integrals" }
        ],
        solvedQuestions: [
          {
            question: "Evaluate $\\int_0^{\\pi/2} \\sin^4\\theta \\cos^2\\theta \\, d\\theta$ using Beta-Gamma functions.",
            marks: "6 Marks",
            solution: "1. Standard formula: $$\\int_0^{\\pi/2} \\sin^p\\theta \\cos^q\\theta\\,d\\theta = \\frac{1}{2} B\\!\\left(\\frac{p+1}{2}, \\frac{q+1}{2}\\right)$$\\n2. Here $p = 4, q = 2$, so $\\dfrac{p+1}{2} = \\dfrac{5}{2}$ and $\\dfrac{q+1}{2} = \\dfrac{3}{2}$.\\n3. Integral $= \\dfrac{1}{2} \\cdot \\dfrac{\\Gamma(5/2)\\Gamma(3/2)}{\\Gamma(4)}$. Since $\\Gamma\\!\\left(\\dfrac{5}{2}\\right) = \\dfrac{3}{4}\\sqrt{\\pi}$, $\\Gamma\\!\\left(\\dfrac{3}{2}\\right) = \\dfrac{1}{2}\\sqrt{\\pi}$, and $\\Gamma(4) = 3! = 6$:\\n4. $$\\text{Integral} = \\frac{1}{2} \\cdot \\frac{\\frac{3}{4}\\sqrt{\\pi} \\cdot \\frac{1}{2}\\sqrt{\\pi}}{6} = \\frac{1}{2} \\cdot \\frac{\\frac{3}{8}\\pi}{6} = \\frac{\\pi}{32}$$",
            keyPoints: ["State standard formula", "Box answer $= \\dfrac{\\pi}{32}$"]
          }
        ],
        examinerTips: "Check if the function in Fourier series is even or odd before calculating integrals! If odd, immediately write $a_0 = a_n = 0$ and save 15 minutes of exam time."
      }
    ]
  },

  // =========================================================================
  // SEMESTER 1 - C PROGRAMMING
  // =========================================================================
  {
    id: 'rev-c1',
    code: 'BCSE-008',
    subject: 'Computational and Problem Solving using C',
    semester: 'Semester 1',
    semNumber: 1,
    year: '1st Year',
    category: 'Computer Science',
    pageEstimate: '10 Pages Fast-Track Master',
    readTime: '25 Mins Cram',
    examWeightage: '100 Marks (Units 1-4)',
    pdfUrl: '/BCSE008_Computational_and_Problem_Solving_using_C_notes.pdf',
    downloadName: 'BCSE-008_C_Programming_Exam_Revision_Notes.pdf',
    fileSize: '3.6 MB',
    summary: 'High-yield revision digest for 4-stage C compilation pipeline, memory segmentation (Stack, Heap, Data, Code), storage classes, 2D array row-major addressing, pointers, dynamic memory allocation, structs, and file operations.',
    highlights: [
      'C Compilation Pipeline (Preprocess -> Compile -> Assemble -> Link)',
      'Memory Segmentation Layout: Text, Data, BSS, Heap, Stack',
      'Row-Major vs Column-Major 2D Array Address Offset Formula',
      'Dynamic Memory Allocation: malloc vs calloc vs realloc vs free'
    ],
    units: [
      {
        unitNum: 1,
        title: 'Compilation Pipeline & Program Architecture',
        weightage: '24 Marks',
        summary: 'Preprocessor, compiler, assembler, linker, loader, memory layout of a C program, and basic data types.',
        keyTheories: [
          {
            term: "4-Stage Compilation Pipeline",
            definition: "The process of converting source code (.c) into executable machine code (.exe/.out):",
            bulletPoints: [
              "1. Preprocessing (gcc -E): Macro expansion (#define), file inclusion (#include), conditional compilation (#ifdef), strips comments. Output: .i file.",
              "2. Compilation (gcc -S): Syntactic/semantic analysis, translates C to Assembly instructions. Output: .s file.",
              "3. Assembly (gcc -c): Translates assembly to relocatable binary machine object code. Output: .o/.obj file.",
              "4. Linking (gcc): Resolves external references, binds static/dynamic libraries (printf from libc). Output: executable binary."
            ]
          },
          {
            term: "C Process Memory Segmentation",
            definition: "Operating system divides RAM allocated to a C program into 5 distinct segments:",
            bulletPoints: [
              "1. Text / Code Segment: Read-only machine instructions. Prevents accidental modification.",
              "2. Initialized Data Segment (.data): Global & static variables initialized with non-zero values.",
              "3. Uninitialized Data Segment (.bss): Global & static variables initialized to zero by loader.",
              "4. Heap: Dynamically allocated memory (malloc/calloc). Grows UPWARD toward higher addresses.",
              "5. Stack: Local variables, function call stack frames (activation records). Grows DOWNWARD."
            ]
          }
        ],
        derivations: [],
        formulas: [
          { name: "2D Array Row-Major Addressing", formula: "\\text{Address}(A[i][j]) = B + [ (i - L_1) \\cdot C + (j - L_2) ] \\cdot W", whereUsed: "Finding byte address in 2D array" }
        ],
        solvedQuestions: [
          {
            question: "Given int A[10][20] starting at base address 2000 in row-major order with sizeof(int) = 4 bytes. Calculate address of A[5][12].",
            marks: "6 Marks",
            solution: "1. Formula: Addr(A[i][j]) = Base + (i × Total_Cols + j) × W. 2. Base = 2000, Total_Cols = 20, i = 5, j = 12, W = 4. 3. Offset = (5 × 20 + 12) = 100 + 12 = 112 elements. 4. Byte offset = 112 × 4 = 448 bytes. 5. Addr(A[5][12]) = 2000 + 448 = 2448.",
            keyPoints: ["State formula clearly", "Box answer: Address = 2448"]
          }
        ],
        examinerTips: "Always draw the memory stack diagram when explaining recursion or call by value vs call by reference!"
      },
      {
        unitNum: 2,
        title: 'Pointers, DMA & Storage Classes',
        weightage: '28 Marks',
        summary: 'Pointer arithmetic, pointers to pointers, storage classes (auto, register, static, extern), dynamic memory functions (malloc, calloc, realloc, free), memory leaks, and dangling pointers.',
        keyTheories: [
          {
            term: "Storage Classes in C",
            definition: "Defines the scope (visibility), lifetime (longevity), storage location, and default initial value of variables.",
            bulletPoints: [
              "auto: Stored in Stack; default value Garbage; local scope; destroyed on function exit.",
              "register: Stored in CPU registers; fast access; cannot use address operator &x; local scope.",
              "static: Stored in Data/BSS; default value 0; retains value between function calls.",
              "extern: Stored in Data/BSS; global scope across multiple files; declared with 'extern' keyword."
            ]
          },
          {
            term: "Dynamic Memory: malloc() vs calloc()",
            definition: "Allocates blocks of memory from the Heap segment at runtime.",
            bulletPoints: [
              "malloc(n * sizeof(int)): Allocates single contiguous block of specified bytes; leaves memory UNINITIALIZED (contains garbage).",
              "calloc(n, sizeof(int)): Allocates n blocks of specified size; INITIALIZES ALL BYTES TO ZERO.",
              "free(ptr): Deallocates heap memory. Failing to call free() causes a Memory Leak.",
              "Dangling Pointer: A pointer pointing to memory that has already been deallocated."
            ]
          }
        ],
        derivations: [],
        formulas: [],
        solvedQuestions: [
          {
            question: "Write a program in C to dynamically allocate an array of n integers using calloc, find their sum and average, and prevent memory leaks.",
            marks: "8 Marks",
            solution: "#include <stdio.h>\n#include <stdlib.h>\n\nint main() {\n    int n, *arr, sum = 0;\n    printf(\"Enter size: \");\n    scanf(\"%d\", &n);\n    arr = (int*)calloc(n, sizeof(int));\n    if (arr == NULL) { printf(\"Memory allocation failed!\\n\"); return 1; }\n    for (int i = 0; i < n; i++) {\n        scanf(\"%d\", &arr[i]);\n        sum += arr[i];\n    }\n    printf(\"Sum = %d, Avg = %.2f\\n\", sum, (float)sum / n);\n    free(arr); // Prevent memory leak\n    arr = NULL; // Prevent dangling pointer\n    return 0;\n}",
            keyPoints: ["Check if arr == NULL", "Call free(arr) and set arr = NULL"]
          }
        ],
        examinerTips: "In code writing questions, always include null check `if (ptr == NULL)` after malloc/calloc and call `free(ptr); ptr = NULL;` at the end."
      },
      {
        unitNum: 3,
        title: 'Arrays, Strings & Functions',
        weightage: '25 Marks',
        summary: '1D/2D arrays, row-major address formula, null-terminated strings, string.h functions, call by value vs reference, and recursion.',
        keyTheories: [
          {
            term: "2D Array Row-Major Addressing",
            definition: "C stores 2D arrays contiguously row by row in memory.",
            bulletPoints: [
              "Address Formula: $\\text{Addr}(A[i][j]) = B + (i \\times C + j) \\times w$ where $B$ is base address, $C$ is columns, $w$ is element size in bytes.",
              "Null Terminator: Every C string ends with `'\\0'`; `char s[] = \"Hi\"` takes 3 bytes."
            ]
          },
          {
            term: "Call by Value vs Call by Reference",
            definition: "Controls whether a function modifies the caller's original variable.",
            bulletPoints: [
              "Call by Value: Copies the value; original variable stays unchanged.",
              "Call by Reference: Passes address using pointers (`&x`, `*p`); changes persist outside the function."
            ]
          }
        ],
        derivations: [],
        formulas: [
          { name: "Row-Major 2D Address", formula: "\\text{Addr}(A[i][j]) = B + (i \\times N + j) \\times w", whereUsed: "2D array memory questions" }
        ],
        solvedQuestions: [
          {
            question: "Write a recursive C function to compute factorial of n and state its base and recursive cases.",
            marks: "6 Marks",
            solution: "Base case: if (n <= 1) return 1; Recursive case: return n * fact(n - 1); Each call pushes a frame onto the Call Stack until n reaches 1.",
            keyPoints: ["Show base condition to stop infinite recursion", "Mention stack frame unwinding"]
          }
        ],
        examinerTips: "Always mention the base condition in recursion answers—without it, recursion causes Stack Overflow."
      },
      {
        unitNum: 4,
        title: 'Pointers, Structures & File Handling',
        weightage: '25 Marks',
        summary: 'Pointer arithmetic, double pointers, struct vs union memory layout, enum/typedef, and fopen/fprintf/fscanf/fclose file streams.',
        keyTheories: [
          {
            term: "Structure vs Union",
            definition: "User-defined composite types for grouping heterogeneous data.",
            bulletPoints: [
              "struct: Each member gets separate memory; total size ≥ sum of member sizes (plus padding).",
              "union: All members share the SAME memory location; total size = size of the largest member."
            ]
          },
          {
            term: "File Handling Modes in C",
            definition: "Standard `FILE *fp = fopen(name, mode)` operations.",
            bulletPoints: [
              "`r` (read existing), `w` (create/truncate), `a` (append at end), `r+`/`w+`/`a+` (read + write).",
              "Always check `if (fp == NULL)` and call `fclose(fp)` to flush buffers."
            ]
          }
        ],
        derivations: [],
        formulas: [],
        solvedQuestions: [
          {
            question: "Differentiate between structure and union in C with memory size examples.",
            marks: "8 Marks",
            solution: "For `{ int a; float b; char c; }`: struct reserves 4+4+1(+3 padding) = 12 bytes (all members usable together). union reserves max(4,4,1) = 4 bytes (only one member holds a valid value at a time).",
            keyPoints: ["Give memory layout comparison", "Mention padding alignment"]
          }
        ],
        examinerTips: "When comparing struct and union, draw side-by-side memory blocks—it earns instant full marks."
      }
    ]
  },

  // =========================================================================
  // SEMESTER 1 - FUNDAMENTALS OF AI & ML (BCSE-011) - MMEC SYLLABUS ALIGNED
  // =========================================================================
  {
    id: 'rev-aiml',
    code: 'BCSE-011',
    subject: 'Fundamentals of AI & ML',
    semester: 'Semester 1',
    semNumber: 1,
    year: '1st Year',
    category: 'Artificial Intelligence',
    pageEstimate: '12 Pages Fast-Track Master',
    readTime: '30 Mins Cram',
    examWeightage: '60 Marks (Units 1-4) • 30M Sessional-I (Units 1-2)',
    pdfUrl: '/AIML_notes_handwritten.pdf',
    downloadName: 'BCSE-011_AIML_Exam_Revision_Notes.pdf',
    fileSize: '3.8 MB',
    summary: '100% MMEC syllabus aligned fast-track revision notes covering all 4 units: Foundations of AI & Industry Applications, Searching Algorithms & Knowledge Representation Schemes, Expert Systems Architecture & Knowledge Acquisition, and Machine Learning Workflow with Supervised & Unsupervised Algorithms.',
    highlights: [
      'Unit 1: Evolution of AI, Types (Narrow/General/Super), Key Domains (NLP, CV, ES), AI vs ML vs DL, Healthcare & Smart Cities',
      'Unit 2: BFS vs DFS, Data-Driven vs Goal-Driven Search, A* Heuristic Search, Propositional/Predicate Logic, Resolution Refutation, Semantic Nets & Frames',
      'Unit 3: Expert Systems Architecture, Human Elements, MYCIN/DENDRAL Applications, Feigenbaum Knowledge Acquisition Bottleneck',
      'Unit 4: Supervised/Unsupervised/Reinforcement, ML Lifecycle, ID3 Decision Tree Entropy/Gain, K-Means Clustering & Apriori Mining'
    ],
    units: [
      {
        unitNum: 1,
        title: 'Foundations of Artificial Intelligence',
        weightage: '15 Marks (30M Sessional-I)',
        summary: 'Evolution and definition of AI, Turing Test, Types of AI (ANI, AGI, ASI; Reactive, Limited Memory, Theory of Mind, Self-Aware), Key domains (NLP, Computer Vision, Expert Systems), AI vs ML vs Deep Learning, Characteristics of intelligent systems, Industry applications (Healthcare, Agriculture, Finance, Smart Cities), and Use Cases (Virtual Assistants, Autonomous Systems, Chatbots).',
        keyTheories: [
          {
            term: "Evolution & Definition of AI",
            definition: "Artificial Intelligence is the branch of computer science dedicated to creating computational systems capable of performing cognitive tasks typically requiring human intelligence—including learning, reasoning, visual perception, decision-making, and natural language communication.",
            bulletPoints: [
              "Genesis & Turing Test (1950): Alan Turing proposed the Imitation Game to evaluate machine intelligence via natural conversation.",
              "Dartmouth Conference (1956): John McCarthy, Marvin Minsky, Nathaniel Rochester, and Claude Shannon coined the term 'Artificial Intelligence'.",
              "Golden Era to AI Winters (1970s–1980s): Early symbolic AI (Logic Theorist, GPS) met computational limits; Lighthill report triggered funding freeze; revival via commercial Expert Systems (XCON).",
              "Deep Learning Era (2012–Present): Modern renaissance powered by big data, massive GPU parallelism, and deep neural architectures."
            ]
          },
          {
            term: "Classification & Types of Artificial Intelligence",
            definition: "AI systems are categorized along two primary dimensions: by capability/scope and by functional mechanisms.",
            bulletPoints: [
              "1. By Capability Scope:\n  • Artificial Narrow Intelligence (ANI / Weak AI): Specialized for one specific task (e.g. Siri, AlphaGo, Tesla Autopilot). 100% of current real-world AI is ANI.\n  • Artificial General Intelligence (AGI / Strong AI): Human-level cognitive capability to understand, learn, and generalize across any intellectual task.\n  • Artificial Super Intelligence (ASI): Theoretical future AI surpassing human intellectual capability across all domains.",
              "2. By Functional Architecture:\n  • Reactive Machines: No memory; react purely to present inputs (e.g. IBM Deep Blue).\n  • Limited Memory: Uses past observations to make near-future decisions (e.g. Self-driving cars tracking lane markers and surrounding vehicles).\n  • Theory of Mind: Understands emotions, beliefs, and intentions of other agents (active research).\n  • Self-Aware AI: Possesses conscious self-hood (theoretical)."
            ]
          },
          {
            term: "Difference Between AI, Machine Learning, and Deep Learning",
            definition: "A hierarchical, concentric relationship where AI is the overarching discipline, ML is its statistical subset, and DL is specialized deep neural representation learning.",
            bulletPoints: [
              "Artificial Intelligence (Broadest Circle): The entire umbrella science of synthesizing intelligent machines (includes symbolic logic, search algorithms, expert systems, and ML).",
              "Machine Learning (Middle Circle): Computational algorithms that learn predictive patterns from historical data without being explicitly hand-coded with rigid rules (e.g. Decision Trees, SVM, Linear Regression).",
              "Deep Learning (Innermost Circle): A subfield of ML utilizing multi-layered Artificial Neural Networks (ANNs, CNNs, Transformers) that automatically extract hierarchical feature representations directly from raw data."
            ]
          },
          {
            term: "Key Domains & Industry Applications",
            definition: "Core foundational domains of AI and their high-impact real-world deployment across global sectors.",
            bulletPoints: [
              "Key Domains: Natural Language Processing (NLP: sentiment analysis, translation), Computer Vision (CV: image recognition, medical imaging, face unlock), Expert Systems (rule-based diagnostic and configuration engines).",
              "Healthcare: AI-driven diagnostic imaging (detecting tumors in X-rays/MRIs), predictive patient vitals monitoring, personalized drug discovery.",
              "Agriculture: Precision farming, drone crop-health monitoring, automated soil nutrient and irrigation management.",
              "Finance: Algorithmic high-frequency trading, automated credit scoring, real-time transaction fraud detection.",
              "Smart Cities: Intelligent traffic signal synchronization, energy grid load balancing, automated waste management.",
              "Core Use Cases: Virtual Assistants (Apple Siri, Google Assistant, Amazon Alexa), Autonomous Systems (Waymo Robotaxis, industrial drones), Chatbots (Customer service bots, ChatGPT)."
            ]
          }
        ],
        derivations: [
          {
            title: "Turing Test Behavioral Indistinguishability Criterion",
            steps: [
              "1. An interrogator C communicates with player A (computer) and player B (human) via teletype terminals.",
              "2. C asks unconstrained questions across natural language, philosophy, arithmetic, and ethics.",
              "3. C's objective is to correctly identify which participant is the machine.",
              "4. Alan Turing's Empirical Metric: The machine passes if the interrogator makes no more than 70% correct identifications after 5 minutes of questioning.",
              "5. If judge identification accuracy approaches random guessing probability p = 0.50, the machine exhibits behavioral intelligence indistinguishable from a human."
            ],
            finalFormula: "P(\\text{Correct Identification}) \\approx 0.50 \\implies \\text{Turing Test Passed}",
            examFrequency: "Frequently asked 2M & 4M theory question"
          }
        ],
        formulas: [
          { name: "Hierarchical Relationship", formula: "\\text{Deep Learning} \\subset \\text{Machine Learning} \\subset \\text{Artificial Intelligence}", whereUsed: "Venn diagram classification" }
        ],
        solvedQuestions: [
          {
            question: "Differentiate between Artificial Intelligence (AI), Machine Learning (ML), and Deep Learning (DL) with an illustrative diagram and real-world examples.",
            marks: "6 Marks",
            solution: "1. Definition & Scope: AI is the broad superset of intelligent machines; ML uses statistical algorithms to learn from data; DL uses deep multi-layer neural networks for automatic feature extraction.\\n2. Feature Extraction: In classical ML (e.g. SVM), human engineers must manually extract features; in DL (e.g. CNN), the network learns hierarchical features directly from raw pixels.\\n3. Data Dependency: ML performs well on smaller tabular datasets; DL requires massive data scales to prevent overfitting.\\n4. Real-World Mapping:\\n- Rule-based Chess Engine = Pure AI.\\n- Spam Email Classifier with Naive Bayes = Classical ML.\\n- Autonomous vehicle pedestrian detection with YOLO/CNN = Deep Learning.",
            keyPoints: ["Draw concentric circle Venn diagram", "Highlight manual feature engineering (ML) vs automated representation learning (DL)"]
          },
          {
            question: "Discuss the characteristics of an Intelligent System and outline four real-world use cases across Healthcare, Agriculture, Finance, and Smart Cities.",
            marks: "4 Marks",
            solution: "1. Characteristics: Perception (sensing inputs), Reasoning (inferring conclusions), Learning (improving from experience), Adaptability (handling dynamic changes), and Communication (interacting in human modalities).\\n2. Applications:\\n- Healthcare: AI detection of diabetic retinopathy and early oncology screening.\\n- Agriculture: Autonomous drone spraying targeting only weed-infected crop zones.\\n- Finance: Real-time credit card fraud detection anomaly models.\\n- Smart Cities: Real-time adaptive traffic light scheduling reducing intersection congestion.",
            keyPoints: ["State at least 4 intelligent characteristics", "Provide concrete industry impact examples"]
          }
        ],
        examinerTips: "Always draw the 3 concentric circles for AI-ML-DL and mention the Dartmouth 1956 conference and John McCarthy for history questions."
      },
      {
        unitNum: 2,
        title: 'Searching Algorithms & Knowledge Representation',
        weightage: '15 Marks (30M Sessional-I)',
        summary: 'Searching for solutions, Uninformed search strategies: Breadth-First Search (BFS) and Depth-First Search (DFS), Data-driven (Forward chaining) vs Goal-driven (Backward chaining) search, Heuristic search (A* search algorithm), and Knowledge Representation schemes: Logical (Propositional & Predicate calculus, Unification, Resolution Refutation), Procedural (Production systems), Network (Semantic networks, Conceptual graphs), and Structured (Scripts, Frames, Objects).',
        keyTheories: [
          {
            term: "Searching for Solutions & Uninformed Search (BFS vs DFS)",
            definition: "State space search formalizes a problem as: Initial State, Actions/Operators, Transition Model, Goal State Test, and Path Cost. Uninformed (blind) search explores without domain heuristic guidance.",
            bulletPoints: [
              "Breadth-First Search (BFS): Explores nodes level-by-level using a FIFO queue. Properties: Complete (if branching factor b is finite), Optimal for uniform step cost, Time Complexity O(b^d), Space Complexity O(b^d) (severe memory bottleneck).",
              "Depth-First Search (DFS): Explores deepest unvisited child first using a LIFO stack. Properties: Incomplete (can trap in infinite loops), Not Optimal, Time Complexity O(b^m), Space Complexity O(b · m) (highly memory efficient, linear).",
              "Data-Driven Search (Forward Chaining): Starts from known initial facts/assertions and applies inference rules forward to deduce new facts until the goal is proved (bottom-up).",
              "Goal-Driven Search (Backward Chaining): Starts from the goal hypothesis and works backward to find supporting subgoals and matching axioms (top-down, ideal for diagnosis)."
            ]
          },
          {
            term: "Heuristic Search & The A* Algorithm",
            definition: "Informed search uses heuristic evaluation function h(n) estimating the cost from current state n to the goal state.",
            bulletPoints: [
              "Evaluation Function: f(n) = g(n) + h(n), where g(n) is exact cost from start to n, and h(n) is heuristic estimate to goal.",
              "Admissibility Condition: A heuristic is admissible if it NEVER overestimates the true minimal cost to reach the goal: 0 ≤ h(n) ≤ h*(n) for all n.",
              "Optimality Theorem: A* tree search is optimal if h(n) is admissible. A* graph search is optimal if h(n) is consistent (monotonic: h(n) ≤ c(n, a, n') + h(n')).",
              "Data Structures: OPEN list (priority queue sorted by lowest f(n)) and CLOSED list (visited set)."
            ]
          },
          {
            term: "Knowledge Representation: Four Core Schemes",
            definition: "Formal mechanisms to store and reason over knowledge in symbolic AI:",
            bulletPoints: [
              "1. Logical Representation Scheme:\n  • Propositional Calculus: Boolean propositions connected via AND, OR, NOT, IMPLIES, EQUIVALENT. Simple but lacks entity-relation quantification.\n  • Predicate Calculus (FOPC): Adds predicates, variables, constants, and quantifiers (∀, ∃). Enables expressive statements like ∀x [Human(x) ⇒ Mortal(x)].\n  • Unification & Resolution Refutation: Algorithmic proof technique converting premises to Conjunctive Normal Form (CNF) and deriving the empty clause (contradiction) from negated goal.",
              "2. Procedural Representation Scheme:\n  • Production Systems: Consist of Rule Base (IF premise THEN action), Working Memory (active facts), and Inference Engine (Match-Resolve-Act cycle).",
              "3. Network Representation Scheme:\n  • Semantic Networks: Directed graphs where nodes represent concepts/objects and labeled edges represent relationships (e.g. 'is-a', 'has-a') with property inheritance.\n  • Conceptual Graphs: Bipartite graph representations of natural language assertions (concept nodes and relation nodes).",
              "4. Structured Representation Scheme:\n  • Frames: Record-like structures with named attributes ('slots') and values ('fillers'), default values, and procedural attachments ('demons').\n  • Scripts: Schema for stereotypic sequence of events in a known context (e.g. Restaurant Script: Entry, Ordering, Eating, Paying, Exiting) containing Props, Roles, Entry Conditions, and Scenes."
            ]
          }
        ],
        derivations: [
          {
            title: "Resolution Refutation in Propositional Logic",
            steps: [
              "1. Convert all given KB premises into Conjunctive Normal Form (CNF clauses).",
              "2. Negate the goal theorem: to prove α, add ¬α to the set of clauses.",
              "3. Identify two clauses containing complementary literals (e.g. P and ¬P).",
              "4. Resolve them by generating the resolvent clause without the complementary pair.",
              "5. Repeat until the Empty Clause (Contradiction / □) is derived, proving KB ⊨ α."
            ],
            finalFormula: "(P \\lor Q) \\land (\\neg P \\lor Q) \\land \\neg Q \\implies \\square \\text{ (Contradiction)}",
            examFrequency: "Guaranteed 4M or 6M question in Section C/D"
          }
        ],
        formulas: [
          { name: "A* Evaluation Function", formula: "f(n) = g(n) + h(n)", whereUsed: "Best-first node selection" },
          { name: "Admissibility Constraint", formula: "0 \\le h(n) \\le h^*(n)", whereUsed: "Guaranteeing A* optimality" }
        ],
        solvedQuestions: [
          {
            question: "Compare BFS and DFS across Completeness, Time Complexity, Space Complexity, and Optimality. When is Heuristic search preferred?",
            marks: "6 Marks",
            solution: "| Metric | Breadth-First Search (BFS) | Depth-First Search (DFS) |\\n| :--- | :--- | :--- |\\n| Completeness | Yes (if branching b is finite) | No (can loop in infinite paths) |\\n| Time Complexity | O(b^d) | O(b^m) |\\n| Space Complexity | O(b^d) (Exponential!) | O(b · m) (Linear!) |\\n| Optimality | Yes (for unit step costs) | No |\\nHeuristic search (like A*) is preferred when the state space is too vast for blind search (e.g. chess, shortest path on large maps), because the heuristic function h(n) prunes unpromising search branches and guides the search directly towards the goal.",
            keyPoints: ["Provide complete 4-metric comparison table", "Explain heuristic pruning advantage"]
          },
          {
            question: "Explain Knowledge Representation using Semantic Networks and Frames with an illustrative example of property inheritance.",
            marks: "4 Marks",
            solution: "1. Semantic Network: A graph where nodes represent objects/classes (e.g. Animal, Bird, Canary) and directed edges represent relations ('is-a', 'can-fly', 'color').\\n2. Inheritance: Properties at higher nodes are automatically inherited by lower nodes. Example: Animal has property 'alive=True'; Bird is-a Animal (inherits 'alive=True' and adds 'can-fly=True'); Canary is-a Bird (inherits 'alive=True', 'can-fly=True' and adds 'color=Yellow').\\n3. Exception Handling: If Penguin is-a Bird, the inherited property 'can-fly=True' is overridden locally with 'can-fly=False'.\\n4. Frames: Represent the same structure using slots and fillers (e.g. Frame: Bird; Slot: can-fly; Value: True).",
            keyPoints: ["Define both representation schemes", "Show inheritance hierarchy and exception overriding"]
          }
        ],
        examinerTips: "In A* search numericals, always write down the OPEN and CLOSED lists explicitly at every single step to score full marks."
      },
      {
        unitNum: 3,
        title: 'Expert Systems & Knowledge Engineering',
        weightage: '15 Marks (30M Sessional-II)',
        summary: 'Introduction and structure of expert systems, The human element in expert systems (Domain Expert, Knowledge Engineer, System Engineer, End User), Architecture of expert systems (Knowledge Base, Inference Engine, Explanation Facility, User Interface, Working Memory), Problem areas addressed, Success factors, Types of expert systems, Knowledge Engineering: scope of knowledge, difficulties in knowledge acquisition (Feigenbaum\'s bottleneck), and methods of knowledge acquisition.',
        keyTheories: [
          {
            term: "Introduction & Architecture of Expert Systems",
            definition: "An Expert System (ES) is an interactive, domain-specific AI program that emulates the decision-making and problem-solving capability of a human domain expert using heuristic knowledge and formal inference.",
            bulletPoints: [
              "1. Knowledge Base (KB): Contains domain-specific heuristics and factual rules in the form of IF <condition/antecedent> THEN <action/consequent>.",
              "2. Working Memory (Fact Base): Dynamic global database storing observations, user responses, and deduced intermediate assertions for the active session.",
              "3. Inference Engine: The reasoning brain executing the Match-Resolve-Act cycle: matches rule premises against working memory facts, resolves rule conflicts via strategies (specificity, recency, priority), and fires the chosen rule.",
              "4. Explanation Facility: Answers user transparency queries: 'WHY is this question being asked?' (explains current active rule) and 'HOW was this conclusion derived?' (shows deductive inference rule chain).",
              "5. User Interface: Provides natural, friendly interaction between the non-expert user and the consultation engine."
            ]
          },
          {
            term: "The Human Element in Expert Systems",
            definition: "The four key human stakeholders involved in the conception, development, and operational lifecycle of an expert system:",
            bulletPoints: [
              "1. Domain Expert: The human specialist possessing deep, tacit knowledge, experience, heuristics, and problem-solving skills in the specialized field (e.g. senior oncologist).",
              "2. Knowledge Engineer: The AI professional who interviews the domain expert, translates unstructured human rules of thumb into formal structured representations (rules/frames), and encodes them into the knowledge base.",
              "3. System Engineer / Builder: The software developer who designs the inference algorithms, working memory architecture, and user interface.",
              "4. End User: The practitioner, technician, or student who consults the system to obtain expert advice, diagnosis, or recommendations."
            ]
          },
          {
            term: "Problem Areas Addressed & Types of Expert Systems",
            definition: "Major application categories and structural paradigms of expert systems:",
            bulletPoints: [
              "Problem Areas Addressed:\n  • Interpretation: Analyzing raw sensor data to infer meaning (e.g. DENDRAL for chemical spectroscopy).\n  • Prediction: Forecasting future outcomes from current trends (e.g. financial forecasting).\n  • Diagnosis: Inferring system malfunctions or diseases from observed symptoms (e.g. MYCIN for bacterial blood infections).\n  • Design & Configuration: Synthesizing system configurations that satisfy constraints (e.g. DEC's XCON/R1 for VAX computer systems).\n  • Planning, Monitoring, Instruction & Control.",
              "Types of Expert Systems:\n  • Rule-Based Expert Systems: Most common; knowledge represented as IF-THEN rules.\n  • Frame-Based Expert Systems: Knowledge organized in hierarchical frame records.\n  • Fuzzy Expert Systems: Uses fuzzy logic membership functions to reason under vagueness and linguistic ambiguity.\n  • Neural / Hybrid Expert Systems: Combines connectionist neural pattern recognition with symbolic rule explanation."
            ]
          },
          {
            term: "Knowledge Engineering & Knowledge Acquisition",
            definition: "The process of extracting, structuring, and formalizing knowledge from human experts and empirical sources into a machine-executable knowledge base.",
            bulletPoints: [
              "Scope of Knowledge: Declarative (facts, concepts), Procedural (rules, action sequences), and Heuristic (practical rules of thumb and expert intuition).",
              "The Knowledge Acquisition Bottleneck (Feigenbaum's Bottleneck): The most difficult, time-consuming phase of ES development because human experts rely on tacit, subconscious intuition that is difficult to articulate verbally in discrete rules.",
              "Methods of Knowledge Acquisition:\n  • Structured & Semi-Structured Interviews: Knowledge engineer systematically questions the expert.\n  • Protocol Analysis (Think-Aloud Protocols): Expert speaks their entire thought process aloud while solving a real diagnostic case.\n  • Automated Knowledge Acquisition: Machine learning and rule induction algorithms extracting rules directly from historical case databases."
            ]
          }
        ],
        derivations: [],
        formulas: [
          { name: "Production Rule Formulation", formula: "\\text{IF } \\langle \\text{Antecedent}_1 \\land \\dots \\land \\text{Antecedent}_n \\rangle \\implies \\text{THEN } \\langle \\text{Consequent Action} \\rangle", whereUsed: "Knowledge base rule encoding" }
        ],
        solvedQuestions: [
          {
            question: "Draw the architectural block diagram of an Expert System. Explain the role of the Knowledge Base, Inference Engine, and Explanation Facility.",
            marks: "6 Marks",
            solution: "1. Block Diagram: User <-> User Interface <-> Inference Engine & Explanation Facility <-> Working Memory & Knowledge Base. Knowledge Engineer <-> Knowledge Base via Acquisition module.\\n2. Knowledge Base: Encodes domain expertise as production rules (IF-THEN).\\n3. Inference Engine: Executes the Match-Resolve-Act reasoning cycle to infer new facts from known working memory assertions.\\n4. Explanation Facility: Provides explainability by tracing rule firings to answer 'WHY' a question is needed and 'HOW' a conclusion was reached, building user trust.",
            keyPoints: ["Draw clear block diagram with data flow arrows", "Explain Match-Resolve-Act cycle", "Explain WHY and HOW explanation facilities"]
          },
          {
            question: "Explain the role of the Knowledge Engineer and discuss why Knowledge Acquisition is considered the major bottleneck in Expert System development.",
            marks: "4 Marks",
            solution: "1. Role of Knowledge Engineer: Acts as the conceptual bridge between the domain expert and the computer system—eliciting, structuring, verifying, and encoding expert heuristic knowledge.\\n2. Why it is a Bottleneck: Human experts often use subconscious tacit knowledge that is difficult to articulate in formal terms; experts may disagree; domain rules often have exceptions; and translating spoken jargon into consistent formal production rules requires hundreds of hours of iterative interviews.",
            keyPoints: ["Define Knowledge Engineer's bridge role", "Explain Feigenbaum's tacit knowledge articulacy problem"]
          }
        ],
        examinerTips: "Remember classic expert systems names: MYCIN (medical diagnosis), DENDRAL (molecular structure), and XCON/R1 (computer hardware configuration)."
      },
      {
        unitNum: 4,
        title: 'Introduction to Machine Learning Concepts',
        weightage: '15 Marks (30M Sessional-II)',
        summary: 'Overview of Machine Learning and its significance, Categories of learning: Supervised, Unsupervised, and Reinforcement Learning, ML application areas (Recommendation systems, Automation, Smart devices), Machine Learning workflow and model development lifecycle, Supervised Machine Learning: Classification algorithms & Regression algorithms, Unsupervised Machine Learning: Clustering algorithms and Association algorithms.',
        keyTheories: [
          {
            term: "Overview & Three Paradigms of Machine Learning",
            definition: "Machine Learning (Arthur Samuel, 1959) is the field of study that gives computers the ability to learn without being explicitly programmed, optimizing a performance metric P using experience E over task T.",
            bulletPoints: [
              "1. Supervised Learning: Model learns from labeled dataset D = {(x_i, y_i)}. Objective is to learn a mapping function f: X -> Y that generalizes accurately to unseen test data. Tasks: Classification (discrete classes) and Regression (continuous values).",
              "2. Unsupervised Learning: Model learns from unlabelled data D = {x_i}. Objective is to discover latent patterns, clusters, density distributions, or association rules without ground truth supervision. Tasks: Clustering, Dimensionality Reduction, and Association Rule Mining.",
              "3. Reinforcement Learning: An autonomous agent learns an optimal policy π(s) -> a through trial-and-error interaction with a dynamic environment, receiving scalar rewards or penalties to maximize cumulative long-term return."
            ]
          },
          {
            term: "Machine Learning Workflow & Model Development Lifecycle",
            definition: "The standardized 7-stage engineering pipeline for developing and deploying production ML systems:",
            bulletPoints: [
              "1. Problem Definition: Formulating business objective as an ML task (Classification, Regression, Clustering).",
              "2. Data Collection: Sourcing representative training and validation datasets.",
              "3. Data Preprocessing & Cleaning: Handling missing values, outlier removal, categorical encoding (One-Hot), feature scaling (Min-Max normalization, Standardization).",
              "4. Feature Engineering & Selection: Creating domain features and selecting most predictive subset.",
              "5. Model Selection & Training: Splitting data into Train/Validation/Test sets (e.g. 70/15/15) and fitting parameters.",
              "6. Model Evaluation: Evaluating generalization using appropriate metrics (Accuracy, Precision, Recall, F1-Score, ROC-AUC for classification; MSE, RMSE, R² for regression).",
              "7. Deployment & Continuous Monitoring: Serving model via REST APIs, tracking concept drift and data drift over time."
            ]
          },
          {
            term: "Supervised Learning: Classification vs Regression",
            definition: "The two foundational branches of supervised machine learning:",
            bulletPoints: [
              "Classification: Predicting categorical class labels.\n  • Decision Trees (ID3): Recursively partitions data using Shannon Entropy H(S) = -Σ p_i log₂(p_i) and Information Gain IG(S, A) = H(S) - Σ (|S_v|/|S|) H(S_v). The attribute maximizing Information Gain becomes the split node.\n  • Logistic Regression: Uses the Sigmoid activation function σ(z) = 1 / (1 + e^-z) to map linear inputs into probability scores between 0 and 1 for binary classification.\n  • Support Vector Machines (SVM): Finds the optimal separating hyperplane maximizing the geometric margin M = 2 / ||w|| between classes.\n  • Naive Bayes: Probabilistic classifier applying Bayes' Theorem with strong class-conditional feature independence assumptions.",
              "Regression: Predicting continuous numeric outcomes.\n  • Linear Regression: Fits line/hyperplane y = w^T x + b to minimize Mean Squared Error (MSE) loss L = (1/2N) Σ (y_i - ŷ_i)² via Gradient Descent."
            ]
          },
          {
            term: "Unsupervised Learning: Clustering & Association Mining",
            definition: "Key algorithms for discovering structure in unlabeled data:",
            bulletPoints: [
              "Clustering (K-Means):\n  • Partitions N data points into K clusters. Steps: (1) Randomly initialize K centroids; (2) Assign each point to the closest centroid (Euclidean distance); (3) Recalculate centroids as the mean of assigned points; (4) Repeat until centroids converge.\n  • Elbow Method: Plots Within-Cluster Sum of Squares (WCSS) against K. The 'elbow' bend indicates the optimal balance between compactness and simplicity.",
              "Association Rule Mining (Apriori Algorithm):\n  • Discovers interesting correlations in transactional databases (Market Basket Analysis: 'If customer buys Bread, they also buy Butter with 80% confidence').\n  • Support(A => B) = P(A ∪ B) = (Count of transactions with A and B) / (Total transactions).\n  • Confidence(A => B) = P(B | A) = Support(A ∪ B) / Support(A).\n  • Apriori Downward Closure Property: Any subset of a frequent itemset must also be frequent. If an itemset is infrequent, all of its supersets are immediately pruned!"
            ]
          }
        ],
        derivations: [
          {
            title: "Shannon Entropy & Information Gain Formulation",
            steps: [
              "1. Total Dataset Entropy: H(S) = - \\sum_{i=1}^c p_i \\log_2(p_i), where p_i is probability of class i.",
              "2. Expected Entropy of Attribute A: E(S, A) = \\sum_{v \\in \\text{Values}(A)} \\frac{|S_v|}{|S|} H(S_v).",
              "3. Information Gain: IG(S, A) = H(S) - E(S, A).",
              "4. The ID3 decision tree selects the attribute A* that yields maximum Information Gain: A* = \\arg\\max_A IG(S, A)."
            ],
            finalFormula: "IG(S, A) = H(S) - \\sum_{v} \\frac{|S_v|}{|S|} H(S_v)",
            examFrequency: "Appears in every semester exam numerical (6 Marks)"
          }
        ],
        formulas: [
          { name: "Sigmoid Function", formula: "\\sigma(z) = \\frac{1}{1 + e^{-z}}", whereUsed: "Logistic regression probability squashing" },
          { name: "Association Confidence", formula: "\\text{Confidence}(A \\to B) = \\frac{\\text{Support}(A \\cup B)}{\\text{Support}(A)}", whereUsed: "Apriori market basket analysis" }
        ],
        solvedQuestions: [
          {
            question: "A training dataset has 14 examples: 9 Yes and 5 No. Calculate the total Shannon Entropy H(S). An attribute 'Wind' splits the dataset into Weak (6 Yes, 2 No) and Strong (3 Yes, 3 No). Calculate the Information Gain of Wind.",
            marks: "6 Marks",
            solution: "1. Total Entropy H(S):\\np_+ = 9/14 = 0.643, p_- = 5/14 = 0.357.\\nH(S) = - [ 0.643 \\log_2(0.643) + 0.357 \\log_2(0.357) ] = - [ 0.643(-0.637) + 0.357(-1.486) ] = 0.410 + 0.530 = 0.940 bits.\\n2. Subset Entropies:\\n- Weak (8 samples: 6+, 2-): H(S_{weak}) = - [ (6/8)\\log_2(6/8) + (2/8)\\log_2(2/8) ] = - [ 0.75(-0.415) + 0.25(-2.0) ] = 0.311 + 0.500 = 0.811 bits.\\n- Strong (6 samples: 3+, 3-): Equal split \\implies H(S_{strong}) = 1.000 bits.\\n3. Expected Entropy E(S, Wind):\\nE(S, Wind) = (8/14)(0.811) + (6/14)(1.000) = 0.463 + 0.429 = 0.892 bits.\\n4. Information Gain IG(S, Wind):\\nIG(S, Wind) = H(S) - E(S, Wind) = 0.940 - 0.892 = 0.048 bits.",
            keyPoints: ["Show step-by-step log base 2 calculations", "Box H(S) = 0.940 bits and Gain = 0.048 bits"]
          },
          {
            question: "Describe the K-Means Clustering algorithm with its objective function. Explain how the Elbow Method is used to determine the optimal number of clusters K.",
            marks: "4 Marks",
            solution: "1. Objective Function: Minimize Within-Cluster Sum of Squares (WCSS): J = \\sum_{j=1}^K \\sum_{i \\in S_j} \\|x_i - \\mu_j\\|^2.\\n2. Steps: (a) Initialize K centroids randomly; (b) Assign each point x_i to closest centroid \\mu_j; (c) Recalculate centroids as the arithmetic mean of assigned points: \\mu_j = \\frac{1}{|S_j|} \\sum x_i; (d) Repeat until centroid coordinates stabilize.\\n3. Elbow Method: Plot WCSS against K (K=1, 2, 3...). As K increases, WCSS decreases monotonically. The point where the curve abruptly bends like an elbow indicates diminishing returns, defining the optimal K.",
            keyPoints: ["State WCSS formula", "List 4-step convergence loop", "Sketch and explain Elbow Method plot"]
          }
        ],
        examinerTips: "In numericals, write log₂(x) = ln(x) / ln(2) = ln(x) / 0.6931 on non-programming scientific calculators."
      }
    ]
  },

  // =========================================================================
  // SEMESTER 1 - WEB TECHNOLOGIES
  // =========================================================================
  {
    id: 'rev-webtech',
    code: 'BCSE-012',
    subject: 'Fundamentals of Web Technologies',
    semester: 'Semester 1',
    semNumber: 1,
    year: '1st Year',
    category: 'Computer Science',
    pageEstimate: '9 Pages Fast-Track Master',
    readTime: '20 Mins Cram',
    examWeightage: '100 Marks (Units 1-4)',
    pdfUrl: '/BCSE012_Fundamental_of_Web_Technologies_Long_Notes.pdf',
    downloadName: 'BCSE-012_Web_Technologies_Exam_Revision_Notes.pdf',
    fileSize: '3.1 MB',
    summary: 'High-scoring revision notes for Internet vs WWW architecture, DNS resolution hierarchy, HTTP request-response cycles, semantic HTML5, HTML tables with rowspan/colspan, CSS3 Box Model, and responsive Flexbox layouts.',
    highlights: [
      'DNS Resolution Lifecycle (Browser -> OS Cache -> Recursive Resolver -> Root -> TLD -> Authoritative)',
      'HTTP vs HTTPS & SSL/TLS Handshake Stages',
      'HTML5 Semantic Blueprint (<header>, <nav>, <main>, <article>, <section>, <footer>)',
      'CSS Box Model: Content, Padding, Border, Margin & box-sizing: border-box'
    ],
    units: [
      {
        unitNum: 1,
        title: 'Internet & Web Architecture',
        weightage: '25 Marks',
        summary: 'Internet vs WWW, TCP/IP stack in web communications, DNS resolution process, HTTP methods, and status codes.',
        keyTheories: [
          {
            term: "DNS Resolution Lifecycle",
            definition: "The mechanism that translates human-readable domain names (e.g. mmumullana.org) into machine-routable IP addresses (e.g. 104.21.56.89).",
            bulletPoints: [
              "1. Browser & OS Cache: Checks local cache for recent lookup.",
              "2. Resolving Name Server (ISP/Recursive): Queries on client's behalf.",
              "3. Root Name Server (.): Directs query to top-level domain (.org).",
              "4. TLD Name Server: Directs to authoritative name server for domain.",
              "5. Authoritative Name Server: Returns final A/AAAA record with IP."
            ]
          },
          {
            term: "HTTP Status Code Families",
            definition: "3-digit integer responses returned by web servers indicating transaction outcomes:",
            bulletPoints: [
              "1xx (Informational): 100 Continue, 101 Switching Protocols.",
              "2xx (Success): 200 OK, 201 Created, 204 No Content.",
              "3xx (Redirection): 301 Moved Permanently, 302 Found, 304 Not Modified.",
              "4xx (Client Error): 400 Bad Request, 401 Unauthorized, 403 Forbidden, 404 Not Found.",
              "5xx (Server Error): 500 Internal Server Error, 502 Bad Gateway, 503 Service Unavailable."
            ]
          }
        ],
        derivations: [],
        formulas: [],
        solvedQuestions: [
          {
            question: "Explain the CSS Box Model with a neat diagram. What is the difference between box-sizing: content-box and box-sizing: border-box?",
            marks: "8 Marks",
            solution: "1. The CSS Box Model wraps every HTML element in four layers from inside out: Content -> Padding -> Border -> Margin. 2. content-box (default): width and height apply ONLY to content. Adding 20px padding and 2px border increases the element's actual rendered width on the screen: Total = width + 2*padding + 2*border. 3. border-box: width and height INCLUDE padding and border. If width is 300px, padding and border shrink internal content space so the element NEVER exceeds 300px.",
            keyPoints: ["Draw 4 concentric rectangles labeled Content, Padding, Border, Margin", "Show formula for total width under both box-sizing values"]
          }
        ],
        examinerTips: "In HTML table questions, always remember: `rowspan` merges rows VERTICALLY downward, while `colspan` merges columns HORIZONTALLY rightward."
      },
      {
        unitNum: 2,
        title: 'HTML5 Semantic Markup, Tables & Forms',
        weightage: '25 Marks',
        summary: 'Semantic layout tags, lists, hyperlinks, images, complex tables with rowspan/colspan, HTML5 form controls, and native validation attributes.',
        keyTheories: [
          {
            term: "HTML5 Semantic Elements",
            definition: "Meaningful structural tags that replace generic `<div>` soup for SEO and accessibility.",
            bulletPoints: [
              "`<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<aside>`, `<footer>`.",
              "Improves screen-reader navigation, search-engine indexing, and code readability."
            ]
          },
          {
            term: "HTML Forms & Input Validation",
            definition: "Collects user input via `<form action=\"...\" method=\"GET|POST\">`.",
            bulletPoints: [
              "GET appends data in URL query string (bookmarkable, small/non-sensitive); POST sends data in HTTP body (secure for passwords/files).",
              "Native HTML5 attributes: `required`, `type=\"email\"`, `min`/`max`, `pattern`, `placeholder`."
            ]
          }
        ],
        derivations: [],
        formulas: [],
        solvedQuestions: [
          {
            question: "Compare GET and POST methods in HTML forms. When should POST be preferred?",
            marks: "6 Marks",
            solution: "GET exposes parameters in the URL, has length limits, and is used for searches/filters. POST sends data in the request body, supports large/binary uploads, and must be used for login passwords, payments, and database mutations.",
            keyPoints: ["Security & visibility difference", "Idempotency & caching"]
          }
        ],
        examinerTips: "Always link `<label for=\"id\">` to `<input id=\"id\">` in form code answers."
      },
      {
        unitNum: 3,
        title: 'CSS3 Styling, Box Model & Responsive Layout',
        weightage: '25 Marks',
        summary: 'CSS specificity rules, Box Model, box-sizing, display modes, Flexbox, CSS Grid, and media queries for mobile-first design.',
        keyTheories: [
          {
            term: "CSS Specificity Hierarchy",
            definition: "Determines which rule wins when multiple selectors target the same element.",
            bulletPoints: [
              "Inline style (`1000`) > ID (`0100`) > Class/Pseudo-class/Attribute (`0010`) > Element/Pseudo-element (`0001`).",
              "`!important` overrides normal cascade—use sparingly."
            ]
          },
          {
            term: "Flexbox vs CSS Grid",
            definition: "Modern layout modules replacing float/table hacks.",
            bulletPoints: [
              "Flexbox (`display: flex`): 1D layout along a single row or column (`justify-content`, `align-items`).",
              "CSS Grid (`display: grid`): 2D layout controlling rows AND columns simultaneously (`grid-template-columns`)."
            ]
          }
        ],
        derivations: [],
        formulas: [
          { name: "Content-Box Total Width", formula: "\\text{Total} = w + 2p + 2b", whereUsed: "CSS Box Model calculations" }
        ],
        solvedQuestions: [
          {
            question: "Explain CSS media queries with a mobile-first responsive breakpoint example.",
            marks: "6 Marks",
            solution: "Base CSS targets phones first. Add `@media (min-width: 768px) { .grid { grid-template-columns: repeat(2, 1fr); } }` for tablets and `min-width: 1024px` for desktops.",
            keyPoints: ["Include viewport meta tag", "Show min-width breakpoint syntax"]
          }
        ],
        examinerTips: "Mention `box-sizing: border-box;` on `*`—examiners love seeing practical modern CSS."
      },
      {
        unitNum: 4,
        title: 'JavaScript Fundamentals, DOM & Events',
        weightage: '25 Marks',
        summary: 'Variables (var/let/const), data types, functions, DOM selection/manipulation, event listeners, event bubbling, and client-side form validation.',
        keyTheories: [
          {
            term: "var vs let vs const",
            definition: "JavaScript variable declaration keywords with different scope and reassignment rules.",
            bulletPoints: [
              "`var`: Function-scoped, hoisted with `undefined`, allows redeclaration (avoid in modern JS).",
              "`let`: Block-scoped, Temporal Dead Zone (TDZ), reassignable.",
              "`const`: Block-scoped, cannot be reassigned (object properties remain mutable)."
            ]
          },
          {
            term: "DOM Manipulation & Event Handling",
            definition: "The Document Object Model represents HTML as a live tree editable via JavaScript.",
            bulletPoints: [
              "Selectors: `getElementById()`, `querySelector()`, `querySelectorAll()`.",
              "Events: `el.addEventListener('click', (e) => { ... })`; use `e.preventDefault()` on forms and `e.stopPropagation()` to stop bubbling."
            ]
          }
        ],
        derivations: [],
        formulas: [],
        solvedQuestions: [
          {
            question: "What is event bubbling vs event capturing in JavaScript DOM?",
            marks: "6 Marks",
            solution: "Capturing travels top-down from `window -> document -> parent -> target`. Bubbling (default) travels bottom-up from `target -> parent -> document -> window`. Passing `{ capture: true }` to `addEventListener` listens during capture.",
            keyPoints: ["Direction of propagation", "Role of `e.stopPropagation()`"]
          }
        ],
        examinerTips: "Write `===` (strict equality) instead of `==` in all JavaScript exam answers."
      }
    ]
  },

  // =========================================================================
  // SEMESTER 2 - APPLIED PHYSICS
  // =========================================================================
  {
    id: 'rev-physics',
    code: 'PHYS102',
    subject: 'Applied Physics (BPHY-001)',
    semester: 'Semester 2',
    semNumber: 2,
    year: '1st Year',
    category: 'Core Engineering',
    pageEstimate: '11 Pages Fast-Track Master',
    readTime: '30 Mins Cram',
    examWeightage: '100 Marks (Units 1-4)',
    pdfUrl: '/Applied_Physics_Exam_Revision_Sheet.pdf',
    downloadName: 'PHYS102_Applied_Physics_Exam_Revision_Notes.pdf',
    fileSize: '3.9 MB',
    summary: 'Essential university physics cram notes: Newton\'s rings derivations, Fraunhofer single slit diffraction, Ruby & He-Ne lasers, Maxwell\'s electromagnetic equations, skin depth, 1D Schrödinger box quantization, and cubic crystal APF derivations (SC, BCC, FCC).',
    highlights: [
      'Newton\'s Rings Diameter Derivation: $D_n^2 = 4 n R \\lambda$ (Dark Rings)',
      'Maxwell\'s 4 Field Equations in Differential & Integral Forms',
      'Schrödinger Time-Independent Wave Equation & 1D Box Energy Quantization',
      'Atomic Packing Factor (APF) Derivations: SC (52%), BCC (68%), FCC (74%)'
    ],
    units: [
      {
        unitNum: 1,
        title: 'Wave Optics & Lasers',
        weightage: '26 Marks',
        summary: 'Interference in thin films, Newton\'s rings, diffraction grating, stimulated emission, and He-Ne laser working principle.',
        keyTheories: [
          {
            term: "Newton's Rings by Reflected Light",
            definition: "Circular interference fringes formed when a plano-convex lens of large radius of curvature $R$ rests on a flat glass plate, enclosing a wedge-shaped air film of thickness $t$.",
            bulletPoints: [
              "Path difference: $\\Delta = 2t + \\dfrac{\\lambda}{2}$ (due to Stokes' phase shift of $\\pi$ at denser medium reflection).",
              "Dark Rings Condition: $2t = n\\lambda \\implies D_n^2 = 4 n R \\lambda \\implies D_n \\propto \\sqrt{n}$.",
              "Bright Rings Condition: $2t = \\dfrac{(2n - 1)\\lambda}{2} \\implies D_n^2 = 2(2n - 1) R \\lambda \\implies D_n \\propto \\sqrt{2n - 1}$.",
              "Central spot is DARK because at point of contact $t = 0$, giving $\\Delta = \\dfrac{\\lambda}{2}$."
            ]
          }
        ],
        derivations: [
          {
            title: "Newton's Rings: Derivation of Ring Diameters & Wavelength λ",
            steps: [
              "1. Let $R$ be the radius of curvature of the plano-convex lens and $r_n$ be the radius of the $n$-th ring at air film thickness $t$.",
              "2. From circle geometry: $r_n^2 = t(2R - t) \\approx 2Rt$ (since $t \\ll R \\implies t^2$ is negligible).",
              "3. Therefore: $2t = \\dfrac{r_n^2}{R}$.",
              "4. Condition for destructive interference (Dark Ring): $2t = n\\lambda$.",
              "5. Equating: $\\dfrac{r_n^2}{R} = n\\lambda \\implies r_n^2 = n R \\lambda$.",
              "6. Since diameter $D_n = 2r_n \\implies D_n^2 = 4r_n^2 = 4n R \\lambda$.",
              "7. For ring $(n + p)$: $D_{n+p}^2 = 4(n + p) R \\lambda$.",
              "8. Subtracting: $D_{n+p}^2 - D_n^2 = 4p R \\lambda \\implies$ $$\\lambda = \\frac{D_{n+p}^2 - D_n^2}{4 p R}$$"
            ],
            finalFormula: "D_n = 2\\sqrt{n R \\lambda}, \\quad \\lambda = \\dfrac{D_{n+p}^2 - D_n^2}{4 p R}",
            examFrequency: "Appears in 90% of semester exams (10 Marks)"
          }
        ],
        formulas: [
          { name: "Single Slit Diffraction Minima", formula: "a \\sin\\theta = n \\lambda \\quad (n = 1, 2, 3\\dots)", whereUsed: "Fraunhofer diffraction" },
          { name: "Diffraction Grating Principal Maxima", formula: "(a + b) \\sin\\theta = n \\lambda", whereUsed: "Grating equation" }
        ],
        solvedQuestions: [
          {
            question: "In a Newton's rings experiment, the diameter of the 4th dark ring is $4.0\\text{ mm}$ and the diameter of the 12th dark ring is $7.0\\text{ mm}$. If $R = 1.0\\text{ m}$, calculate the wavelength of light used.",
            marks: "8 Marks",
            solution: "1. Formula: $\\lambda = \\dfrac{D_{n+p}^2 - D_n^2}{4 p R}$.\\n2. $n = 4, \\; n + p = 12 \\implies p = 8$.\\n3. $D_4 = 4.0\\text{ mm} = 4.0 \\times 10^{-3}\\text{ m} \\implies D_4^2 = 16 \\times 10^{-6}\\text{ m}^2$.\\n4. $D_{12} = 7.0\\text{ mm} = 7.0 \\times 10^{-3}\\text{ m} \\implies D_{12}^2 = 49 \\times 10^{-6}\\text{ m}^2$.\\n5. $D_{12}^2 - D_4^2 = (49 - 16) \\times 10^{-6} = 33 \\times 10^{-6}\\text{ m}^2$.\\n6. Denominator $= 4 p R = 4 \\times 8 \\times 1.0 = 32\\text{ m}$.\\n7. $$\\lambda = \\frac{33 \\times 10^{-6}}{32} = 1.031 \\times 10^{-6}\\text{ m} = 10312\\,\\text{\\AA}$$",
            keyPoints: ["Show $D_{n+p}^2 - D_n^2$ step", "State units in both meters and Angstroms (Å)"]
          }
        ],
        examinerTips: "Remember that the central fringe in Newton's rings by reflected light is always DARK. If asked about transmitted light, the central fringe is BRIGHT."
      },
      {
        unitNum: 2,
        title: 'Electromagnetic Theory & Maxwell\'s Equations',
        weightage: '24 Marks',
        summary: 'Displacement current, Maxwell\'s 4 equations in differential/integral forms, electromagnetic wave equation in vacuum, Poynting vector, and skin depth in conductors.',
        keyTheories: [
          {
            term: "Displacement Current (Maxwell's Contribution)",
            definition: "Maxwell modified Ampere's Circuital Law by introducing displacement current density $J_d = \\dfrac{\\partial D}{\\partial t} = \\varepsilon_0 \\dfrac{\\partial E}{\\partial t}$ to satisfy the equation of continuity in time-varying fields.",
            bulletPoints: [
              "Total Current Density: $J_{\\text{total}} = J_c + J_d = \\sigma E + \\varepsilon_0 \\dfrac{\\partial E}{\\partial t}$.",
              "Ensures current continuity through capacitors during charging/discharging."
            ]
          }
        ],
        derivations: [],
        formulas: [
          { name: "Maxwell's Equations (Differential)", formula: "\\nabla \\cdot \\mathbf{E} = \\dfrac{\\rho}{\\varepsilon_0}, \\quad \\nabla \\cdot \\mathbf{B} = 0, \\quad \\nabla \\times \\mathbf{E} = -\\dfrac{\\partial \\mathbf{B}}{\\partial t}, \\quad \\nabla \\times \\mathbf{B} = \\mu_0 \\mathbf{J} + \\mu_0 \\varepsilon_0 \\dfrac{\\partial \\mathbf{E}}{\\partial t}", whereUsed: "Core EM field relationships" },
          { name: "Skin Depth in Conductors", formula: "\\delta = \\sqrt{\\dfrac{2}{\\omega \\mu \\sigma}} = \\dfrac{1}{\\sqrt{\\pi f \\mu \\sigma}}", whereUsed: "High-frequency signal attenuation" }
        ],
        solvedQuestions: [
          {
            question: "State Maxwell's four equations in differential form and explain the physical significance of each.",
            marks: "10 Marks",
            solution: "1. $\\nabla \\cdot \\mathbf{E} = \\dfrac{\\rho}{\\varepsilon_0}$ (Gauss's Law for Electrostatics): Electric field lines originate from positive charges and terminate on negative charges; isolated electric charges exist.\\n2. $\\nabla \\cdot \\mathbf{B} = 0$ (Gauss's Law for Magnetism): Magnetic flux through any closed surface is zero; isolated magnetic monopoles do not exist.\\n3. $\\nabla \\times \\mathbf{E} = -\\dfrac{\\partial \\mathbf{B}}{\\partial t}$ (Faraday's Law of EM Induction): A time-varying magnetic field generates a spatially circulating electric field.\\n4. $\\nabla \\times \\mathbf{B} = \\mu_0 \\mathbf{J} + \\mu_0 \\varepsilon_0 \\dfrac{\\partial \\mathbf{E}}{\\partial t}$ (Ampere-Maxwell Law): Magnetic fields are produced by both conduction currents and time-varying electric fields.",
            keyPoints: ["Write both equations and physical significance", "Mention displacement current term in 4th equation"]
          }
        ],
        examinerTips: "In Maxwell's equations question, write both the mathematical equation and its plain-English physical interpretation to guarantee full 10/10 marks."
      },
      {
        unitNum: 3,
        title: 'Wave Optics, Lasers & Optical Fibers',
        weightage: '25 Marks',
        summary: 'Interference (Newton rings), Fraunhofer single-slit diffraction, laser properties (stimulated emission, population inversion), and optical fiber numerical aperture.',
        keyTheories: [
          {
            term: "Single-Slit Fraunhofer Diffraction",
            definition: "Bending of light through a narrow slit of width $a$ producing a bright central maximum and decaying side lobes.",
            bulletPoints: [
              "Intensity: $I(\\theta) = I_0 \\left(\\dfrac{\\sin \\beta}{\\beta}\\right)^2$, where $\\beta = \\dfrac{\\pi a \\sin\\theta}{\\lambda}$.",
              "Minima condition: $a \\sin\\theta = n\\lambda$ ($n = \\pm 1, \\pm 2, \\dots$)."
            ]
          },
          {
            term: "Laser & Optical Fiber Essentials",
            definition: "Coherent light generation and guided total internal reflection (TIR).",
            bulletPoints: [
              "Laser needs: Population inversion, active medium, optical pumping, and resonant cavity (mirrors).",
              "Optical fiber Numerical Aperture: $NA = \\sin\\theta_a = \\sqrt{n_1^2 - n_2^2}$ where $n_1 > n_2$."
            ]
          }
        ],
        derivations: [],
        formulas: [
          { name: "Fraunhofer Diffraction Intensity", formula: "I(\\theta) = I_0 \\left(\\frac{\\sin\\beta}{\\beta}\\right)^2,\\; \\beta = \\frac{\\pi a \\sin\\theta}{\\lambda}", whereUsed: "Single-slit diffraction" },
          { name: "Numerical Aperture", formula: "NA = \\sqrt{n_1^2 - n_2^2}", whereUsed: "Optical fiber acceptance angle" }
        ],
        solvedQuestions: [
          {
            question: "State the conditions for Total Internal Reflection (TIR) in an optical fiber and derive Numerical Aperture.",
            marks: "8 Marks",
            solution: "TIR requires: (1) core index $n_1 >$ cladding index $n_2$, (2) angle of incidence $i >$ critical angle $\\theta_c = \\sin^{-1}(n_2/n_1)$. Applying Snell's law at air-core entrance yields $NA = \\sin\\theta_a = \\sqrt{n_1^2 - n_2^2}$.",
            keyPoints: ["Draw core-cladding ray diagram", "Write both TIR conditions clearly"]
          }
        ],
        examinerTips: "Remember: in Newton's Rings, the central spot is DARK in reflected light due to the extra $\\pi$ phase shift at the denser glass plate."
      },
      {
        unitNum: 4,
        title: 'Quantum Mechanics & Solid State Basics',
        weightage: '25 Marks',
        summary: 'de Broglie matter waves, Heisenberg uncertainty principle, Schrodinger wave equation, 1D infinite potential well (particle in a box), and semiconductors.',
        keyTheories: [
          {
            term: "de Broglie Wavelength & Uncertainty Principle",
            definition: "Wave-particle duality and fundamental measurement limits of quantum systems.",
            bulletPoints: [
              "de Broglie wavelength: $\\lambda = \\dfrac{h}{p} = \\dfrac{h}{mv} = \\dfrac{h}{\\sqrt{2mE}}$.",
              "Heisenberg Uncertainty: $\\Delta x \\cdot \\Delta p \\ge \\dfrac{\\hbar}{2}$ (position and momentum cannot both be exact simultaneously)."
            ]
          },
          {
            term: "Particle in a 1D Infinite Potential Well",
            definition: "Quantum particle trapped between rigid walls at $x = 0$ and $x = L$.",
            bulletPoints: [
              "Normalized wavefunction: $\\psi_n(x) = \\sqrt{\\dfrac{2}{L}} \\sin\\left(\\dfrac{n\\pi x}{L}\\right)$.",
              "Quantized energy levels: $E_n = \\dfrac{n^2 h^2}{8 m L^2} = n^2 E_1$ ($n = 1, 2, 3, \\dots$)."
            ]
          }
        ],
        derivations: [],
        formulas: [
          { name: "1D Box Energy Eigenvalues", formula: "E_n = \\frac{n^2 h^2}{8 m L^2}", whereUsed: "Quantum confinement numericals" },
          { name: "Time-Independent Schrodinger Eq.", formula: "\\frac{d^2\\psi}{dx^2} + \\frac{2m}{\\hbar^2}(E - V)\\psi = 0", whereUsed: "Potential well derivation" }
        ],
        solvedQuestions: [
          {
            question: "Derive the energy eigenvalues and normalized wavefunction for a particle in a 1D box of width L.",
            marks: "10 Marks",
            solution: "Inside well ($V=0$): $\\psi'' + k^2\\psi = 0 \\implies \\psi(x) = A\\sin(kx) + B\\cos(kx)$. Boundary $\\psi(0)=0 \\implies B=0$. Boundary $\\psi(L)=0 \\implies k = n\\pi/L$. Thus $E_n = \\frac{n^2 h^2}{8mL^2}$. Normalization $\\int_0^L |\\psi|^2 dx = 1 \\implies A = \\sqrt{2/L}$.",
            keyPoints: ["Show both boundary conditions", "Normalize to get sqrt(2/L)"]
          }
        ],
        examinerTips: "Always state that $n = 0$ is NOT allowed because $\\psi(x) = 0$ everywhere (no particle inside the box)."
      }
    ]
  },

  // =========================================================================
  // SEMESTER 2 - PYTHON PROGRAMMING
  // =========================================================================
  {
    id: 'rev-python',
    code: 'BCSE-004',
    subject: 'Python Programming',
    semester: 'Semester 2',
    semNumber: 2,
    year: '1st Year',
    category: 'Computer Science',
    pageEstimate: '9 Pages Fast-Track Master',
    readTime: '20 Mins Cram',
    examWeightage: '100 Marks (Units 1-4)',
    pdfUrl: '/Python_Programming_Exam_Revision_Sheet.pdf',
    downloadName: 'BCSE-004_Python_Exam_Revision_Notes.pdf',
    fileSize: '3.2 MB',
    summary: 'Balanced exam revision digest for CPython execution model, LEGB scope, list vs tuple vs dictionary hash tables, file handling context managers, OOP inheritance, and C3 Linearization MRO.',
    highlights: [
      'CPython Compiler & Python Virtual Machine (PVM) Execution Architecture',
      'LEGB Variable Scope Hierarchy (Local, Enclosing, Global, Built-in)',
      'List (Dynamic Array) vs Dictionary (Hash Table Bucket Chaining)',
      'Object-Oriented Programming: Multiple Inheritance & C3 MRO (Method Resolution Order)'
    ],
    units: [
      {
        unitNum: 1,
        title: 'Core Python, Data Types & Control Flow',
        weightage: '25 Marks',
        summary: 'CPython bytecode execution, mutable vs immutable types, list comprehensions, slicing, functions, and LEGB scope.',
        keyTheories: [
          {
            term: "Mutable vs Immutable Objects in Python",
            definition: "Everything in Python is an object stored in the heap with a reference in the variable name table.",
            bulletPoints: [
              "Immutable (Cannot be modified in place): int, float, str, tuple, frozenset. Modifying creates a NEW object with a new id().",
              "Mutable (Can be modified in place): list, dict, set, bytearray. Modifications retain the original id() reference."
            ]
          },
          {
            term: "LEGB Scope Resolution Rule",
            definition: "When a variable is referenced, Python searches namespaces in exact hierarchical order: Local -> Enclosing -> Global -> Built-in.",
            bulletPoints: [
              "Local (L): Defined inside current function.",
              "Enclosing (E): In outer enclosing functions (closures).",
              "Global (G): Defined at top module level (override with 'global' keyword).",
              "Built-in (B): Preloaded built-ins like len, range, print."
            ]
          }
        ],
        derivations: [],
        formulas: [],
        solvedQuestions: [
          {
            question: "Explain the difference between shallow copy and deep copy in Python with code examples.",
            marks: "8 Marks",
            solution: "1. Shallow Copy (copy.copy): Creates a new outer container object, but inserts references to the original nested child objects. Modifying a nested list in the copy WILL affect the original list. 2. Deep Copy (copy.deepcopy): Recursively creates a new outer container AND completely new copies of all nested objects. Modifying any child element in the copy NEVER affects the original.",
            keyPoints: ["Show import copy", "Demonstrate with nested list [[1, 2], [3, 4]]"]
          }
        ],
        examinerTips: "When writing Python code in exams, indent by 4 spaces clearly. Python has no curly braces, so examiners grade syntax based on visual indentation!"
      },
      {
        unitNum: 2,
        title: 'Data Structures & Functions',
        weightage: '25 Marks',
        summary: 'Lists, tuples, sets, dictionaries (hash tables), comprehensions, *args/**kwargs, lambda/map/filter, and decorators.',
        keyTheories: [
          {
            term: "List vs Tuple vs Set vs Dict",
            definition: "Four core built-in Python collections with distinct time/mutability trade-offs.",
            bulletPoints: [
              "`list` `[ ]`: Ordered, mutable, allows duplicates (dynamic array).",
              "`tuple` `( )`: Ordered, immutable, hashable (usable as dict keys).",
              "`set` `{ }`: Unordered, unique elements, $O(1)$ average membership test.",
              "`dict` `{k: v}`: Key-value mapping via hash table, $O(1)$ average lookup."
            ]
          },
          {
            term: "Lambda, Map, Filter & Comprehensions",
            definition: "Concise functional patterns for transforming sequences.",
            bulletPoints: [
              "List comprehension: `[x*x for x in range(10) if x % 2 == 0]`.",
              "`lambda x: x + 1` defines an anonymous single-expression function."
            ]
          }
        ],
        derivations: [],
        formulas: [],
        solvedQuestions: [
          {
            question: "Explain `*args` and `**kwargs` in Python with a short example.",
            marks: "6 Marks",
            solution: "`*args` collects extra positional arguments into a tuple. `**kwargs` collects extra keyword arguments into a dictionary. They allow functions to accept variable numbers of inputs cleanly.",
            keyPoints: ["args = tuple", "kwargs = dict"]
          }
        ],
        examinerTips: "Never use a mutable list as a default function argument (`def f(a=[])`); default to `None` instead."
      },
      {
        unitNum: 3,
        title: 'File Handling & Exception Handling',
        weightage: '25 Marks',
        summary: 'Context managers (`with open`), text/CSV/JSON files, seek/tell pointers, try/except/else/finally blocks, and custom exceptions.',
        keyTheories: [
          {
            term: "Context Manager (`with open`)",
            definition: "Safely opens a file and guarantees automatic closing even when an exception occurs.",
            bulletPoints: [
              "`with open('data.txt', 'r') as f:` closes `f` immediately upon exiting the indented block.",
              "`f.seek(offset)` moves the file pointer; `f.tell()` returns current byte position."
            ]
          },
          {
            term: "try / except / else / finally",
            definition: "Structured error handling without crashing the program.",
            bulletPoints: [
              "`except SpecificError:` catches targeted errors (avoid bare `except:`).",
              "`else:` runs ONLY if no exception occurred; `finally:` ALWAYS runs for cleanup."
            ]
          }
        ],
        derivations: [],
        formulas: [],
        solvedQuestions: [
          {
            question: "Write a Python script to count words in a text file safely using exception handling.",
            marks: "8 Marks",
            solution: "Use `try: with open(path, 'r') as f: count = len(f.read().split()) except FileNotFoundError: print('Missing file')`.",
            keyPoints: ["Use `with` context manager", "Handle `FileNotFoundError` explicitly"]
          }
        ],
        examinerTips: "Highlight the difference between `else` (only on success) and `finally` (always runs) in exception-handling answers."
      },
      {
        unitNum: 4,
        title: 'Object-Oriented Programming & Modules',
        weightage: '25 Marks',
        summary: 'Classes, `__init__`, encapsulation, inheritance, polymorphism, C3 MRO, dunder methods, and NumPy/Pandas overview.',
        keyTheories: [
          {
            term: "C3 Linearization (MRO)",
            definition: "Method Resolution Order determines which parent method runs in multiple/diamond inheritance.",
            bulletPoints: [
              "Inspect via `ClassName.mro()` or `ClassName.__mro__`.",
              "Preserves left-to-right declaration order while ensuring every subclass precedes its parents."
            ]
          },
          {
            term: "Dunder (Magic) Methods",
            definition: "Special double-underscore methods enabling operator overloading and Python protocols.",
            bulletPoints: [
              "`__init__` (constructor), `__str__` (human-readable print), `__repr__` (debug representation), `__add__` (`+` operator), `__len__` (`len()`)."
            ]
          }
        ],
        derivations: [],
        formulas: [],
        solvedQuestions: [
          {
            question: "Explain the diamond problem in Python multiple inheritance and how MRO solves it.",
            marks: "8 Marks",
            solution: "When `D(B, C)` inherits from `B(A)` and `C(A)`, calling `super()` follows Python's C3 linearized MRO `[D, B, C, A, object]`, ensuring `A`'s method runs exactly once in deterministic order.",
            keyPoints: ["Draw D -> B, C -> A diamond", "Mention `super()` and `ClassName.mro()`"]
          }
        ],
        examinerTips: "Always include `self` as the first parameter of instance methods in Python class diagrams and code."
      }
    ]
  },

  // =========================================================================
  // SEMESTER 2 - DATA STRUCTURES
  // =========================================================================
  {
    id: 'rev-dsa',
    code: 'BCSE-007',
    subject: 'Data Structures',
    semester: 'Semester 2',
    semNumber: 2,
    year: '1st Year',
    category: 'Computer Science',
    pageEstimate: '11 Pages Fast-Track Master',
    readTime: '30 Mins Cram',
    examWeightage: '100 Marks (Units 1-4)',
    pdfUrl: '/Data_Structures_Exam_Revision_Sheet.pdf',
    downloadName: 'BCSE-007_Data_Structures_Exam_Revision_Notes.pdf',
    fileSize: '4.1 MB',
    summary: 'Comprehensive exam cram covering Asymptotic notation (Big-O, Omega, Theta), 1D/2D array address mapping, Stack LIFO & Shunting-Yard infix to postfix conversion, Circular Queues, Linked Lists pointer rewiring, Binary Search Trees (3-case deletion), and Graph BFS/DFS.',
    highlights: [
      'Master Complexity Comparison Matrix (Bubble, Insertion, Merge, Quick, Heap)',
      'Stack Applications: Infix to Postfix Conversion & Postfix Evaluation Algorithm',
      'Circular Queue Modulo Arithmetic: Front = (Front + 1) % Max, Rear = (Rear + 1) % Max',
      'Binary Search Tree (BST) 3-Case Deletion with Inorder Successor'
    ],
    units: [
      {
        unitNum: 1,
        title: 'Arrays, Searching & Sorting',
        weightage: '24 Marks',
        summary: 'Asymptotic notation, Row/Column-major 2D addressing, Linear/Binary Search, and Sorting comparison (Bubble, Insertion, Merge, Quick).',
        keyTheories: [
          {
            term: "Asymptotic Notation Definitions",
            definition: "Mathematical frameworks to describe algorithm growth rates as input size n -> ∞.",
            bulletPoints: [
              "Big-O (O): Asymptotic upper bound. f(n) = O(g(n)) iff 0 ≤ f(n) ≤ c · g(n) for all n ≥ n₀. Worst-case benchmark.",
              "Big-Omega (Ω): Asymptotic lower bound. f(n) = Ω(g(n)) iff 0 ≤ c · g(n) ≤ f(n) for all n ≥ n₀. Best-case benchmark.",
              "Big-Theta (Θ): Asymptotic tight bound. f(n) = Θ(g(n)) iff c₁ · g(n) ≤ f(n) ≤ c₂ · g(n) for all n ≥ n₀."
            ]
          }
        ],
        derivations: [],
        formulas: [
          { name: "Binary Search Complexity", formula: "T(n) = T(n/2) + O(1) \\implies T(n) = O(\\log_2 n)", whereUsed: "Sorted array searching" }
        ],
        solvedQuestions: [
          {
            question: "Convert the infix expression: (A + B * C) / (D - E ^ F) into its equivalent postfix expression using a stack. Show tabular trace.",
            marks: "10 Marks",
            solution: "Operator precedence: ^ (highest, R-to-L) > *, / (medium, L-to-R) > +, - (lowest, L-to-R). Tabular trace shows tokens: ( -> stack; A -> output; + -> stack; B -> output; * -> stack; C -> output; ) -> pop * and + to output; / -> stack; ( -> stack; D -> output; - -> stack; E -> output; ^ -> stack; F -> output; ) -> pop ^ and -; End of string -> pop /. Final Postfix: A B C * + D E F ^ - /.",
            keyPoints: ["Tabulate Token, Stack, and Postfix Output columns", "Box final postfix: A B C * + D E F ^ - /"]
          }
        ],
        examinerTips: "In infix to postfix questions, ALWAYS show the 3-column table: [Token Read | Stack Contents | Output String]. Never jump directly to the final answer!"
      },
      {
        unitNum: 2,
        title: 'Trees & BST 3-Case Deletion',
        weightage: '26 Marks',
        summary: 'Tree terminology, Binary Trees, Preorder/Inorder/Postorder traversals, BST insertion, search, and 3-case node deletion.',
        keyTheories: [
          {
            term: "BST 3-Case Deletion Algorithm",
            definition: "When deleting node z with key k from a Binary Search Tree:",
            bulletPoints: [
              "Case 1 (Node has NO children / Leaf): Simply delete node z and set parent's pointer to NULL.",
              "Case 2 (Node has EXACTLY ONE child): Splice out z by linking z's parent directly to z's child.",
              "Case 3 (Node has TWO children): Find z's Inorder Successor y (minimum key in z's right subtree). Copy y's key into z. Then recursively delete y (which will fall into Case 1 or Case 2)."
            ]
          }
        ],
        derivations: [],
        formulas: [],
        solvedQuestions: [
          {
            question: "Construct a Binary Search Tree (BST) by inserting the following keys sequentially: 50, 30, 70, 20, 40, 60, 80. Then delete node 50.",
            marks: "10 Marks",
            solution: "1. Insert: Root 50; 30 left of 50, 70 right of 50; 20 left of 30, 40 right of 30; 60 left of 70, 80 right of 70. 2. Inorder traversal: 20, 30, 40, 50, 60, 70, 80. 3. Delete 50 (Case 3: node has 2 children). Inorder successor of 50 is the minimum node in right subtree = 60. 4. Replace 50 with 60. Delete 60 from right subtree (Case 1: leaf). Resulting root is 60 with left child 30 and right child 70.",
            keyPoints: ["Draw initial tree and tree after deletion", "State inorder successor used = 60"]
          }
        ],
        examinerTips: "Remember that Inorder Traversal of ANY valid Binary Search Tree ALWAYS produces a strictly sorted ascending sequence!"
      },
      {
        unitNum: 3,
        title: 'AVL Trees, Heaps & Hashing',
        weightage: '25 Marks',
        summary: 'AVL balance factors and LL/RR/LR/RL rotations, binary min/max heapify, priority queues, hash functions, and collision resolution.',
        keyTheories: [
          {
            term: "AVL Tree Balance Factor & Rotations",
            definition: "Self-balancing BST keeping height $O(\\log n)$ by enforcing $BF = h_L - h_R \\in \\{-1, 0, +1\\}$.",
            bulletPoints: [
              "LL imbalance: Single Right Rotation.",
              "RR imbalance: Single Left Rotation.",
              "LR imbalance: Left Rotation on left child, then Right Rotation on root.",
              "RL imbalance: Right Rotation on right child, then Left Rotation on root."
            ]
          },
          {
            term: "Hash Collision Resolution",
            definition: "Techniques when two keys map to the same bucket index $h(k) = k \\bmod m$.",
            bulletPoints: [
              "Separate Chaining: Linked list per bucket.",
              "Open Addressing: Linear Probing, Quadratic Probing, and Double Hashing."
            ]
          }
        ],
        derivations: [],
        formulas: [
          { name: "AVL Balance Factor", formula: "BF(u) = h(\\text{left}) - h(\\text{right})", whereUsed: "Rotation triggers" },
          { name: "Load Factor", formula: "\\alpha = \\frac{n}{m}", whereUsed: "Hash table performance" }
        ],
        solvedQuestions: [
          {
            question: "Compare Linear Probing, Quadratic Probing, and Separate Chaining for hash collisions.",
            marks: "8 Marks",
            solution: "Linear probing suffers from primary clustering ($h(k)+i$). Quadratic probing reduces primary clustering ($h(k)+i^2$) but has secondary clustering. Separate chaining allows load factor $\\alpha > 1$ at the cost of extra pointer memory.",
            keyPoints: ["Give probe formulas", "State clustering drawback"]
          }
        ],
        examinerTips: "Always draw BOTH the unbalanced tree (showing BF = ±2) and the rotated balanced tree in AVL questions."
      },
      {
        unitNum: 4,
        title: 'Graphs & Sorting Algorithms',
        weightage: '25 Marks',
        summary: 'Adjacency matrix vs list, BFS/DFS traversals, Dijkstra/Prim/Kruskal MST, and Quick/Merge/Heap/Insertion sort complexities.',
        keyTheories: [
          {
            term: "BFS vs DFS Traversal",
            definition: "Two fundamental graph traversals taking $O(V + E)$ with an adjacency list.",
            bulletPoints: [
              "BFS (Queue): Level-by-level; finds shortest path in unweighted graphs.",
              "DFS (Stack / Recursion): Depth-first; used for cycle detection, topological sort, and SCCs."
            ]
          },
          {
            term: "Sorting Time Complexity Comparison",
            definition: "Always memorize best, average, worst time and auxiliary space.",
            bulletPoints: [
              "Merge Sort: $O(n \\log n)$ always, stable, $O(n)$ extra space.",
              "Quick Sort: $O(n \\log n)$ avg / $O(n^2)$ worst, in-place, unstable.",
              "Heap Sort: $O(n \\log n)$ always, in-place ($O(1)$ space), unstable."
            ]
          }
        ],
        derivations: [],
        formulas: [
          { name: "Graph Traversal Complexity", formula: "T = O(V + E)", whereUsed: "BFS & DFS with adjacency list" }
        ],
        solvedQuestions: [
          {
            question: "Trace Merge Sort vs Quick Sort and explain why Merge Sort is preferred for Linked Lists.",
            marks: "8 Marks",
            solution: "Merge Sort guarantees $O(n \\log n)$ worst-case and merges sorted halves by relinking pointers in $O(1)$ extra space on linked lists—unlike Quick Sort, which relies on random access and degrades to $O(n^2)$ on bad pivots.",
            keyPoints: ["Worst-case guarantee", "Pointer relinking without random access"]
          }
        ],
        examinerTips: "Include a compact complexity table (Best / Avg / Worst / Space / Stable) in every sorting theory answer."
      }
    ]
  },

  // =========================================================================
  // SEMESTERS 3 TO 8 CORE SUBJECTS
  // =========================================================================
  {
    id: 'rev-dld',
    code: 'CS302',
    subject: 'Digital Logic & Computer Design',
    semester: 'Semester 3',
    semNumber: 3,
    year: '2nd Year',
    category: 'Computer Science',
    pageEstimate: '9 Pages Fast-Track Master',
    readTime: '25 Mins Cram',
    examWeightage: '100 Marks',
    pdfUrl: '/CS302_Digital_Logic_and_Design_Short_Notes.pdf',
    downloadName: 'CS302_Digital_Logic_Exam_Revision_Notes.pdf',
    fileSize: '3.1 MB',
    summary: 'High-yield exam review covering Boolean minimization, Karnaugh Maps (K-Maps) up to 4 variables, Adders (Half, Full, CLA), Multiplexers, Flip-Flops (SR, JK, D, T), and synchronous counters.',
    highlights: [
      '4-Variable K-Map Grouping Rules (Octets, Quads, Pairs) with Don\'t Care Terms',
      'Carry Look-Ahead (CLA) Adder Equations: G_i = A_i B_i, P_i = A_i ⊕ B_i',
      'Flip-Flop Characteristic Equations: JK (Q+ = J Q\' + K\' Q), T (Q+ = T ⊕ Q)',
      'Synchronous 3-Bit Up/Down Binary Counter Design State Table'
    ],
    units: [
      {
        unitNum: 1,
        title: 'Boolean Minimization & Combinational Circuits',
        weightage: '28 Marks',
        summary: 'K-Maps, Quine-McCluskey, Full Adder, Subtractor, Decoders, Encoders, and Multiplexers.',
        keyTheories: [
          {
            term: "K-Map Grouping Principles",
            definition: "Graphical minimization method mapping minterms onto a Gray code grid.",
            bulletPoints: [
              "Group sizes must be powers of 2 (1, 2, 4, 8, 16).",
              "Always prioritize largest group (Octet over Quad, Quad over Pair).",
              "Don't Care terms (X) may be treated as 1 to enlarge groups or 0 to ignore."
            ]
          }
        ],
        derivations: [],
        formulas: [
          { name: "Full Adder Sum & Carry", formula: "S = A \\oplus B \\oplus C_{in}, \\quad C_{out} = A B + B C_{in} + A C_{in}", whereUsed: "Arithmetic logic design" }
        ],
        solvedQuestions: [],
        examinerTips: "Always look for corner cells (cells 0, 2, 8, 10) in a 4-variable K-Map! They form a valid Quad group that many students miss."
      }
    ]
  },
  {
    id: 'rev-os',
    code: 'CS401',
    subject: 'Operating Systems',
    semester: 'Semester 4',
    semNumber: 4,
    year: '2nd Year',
    category: 'Systems & Networks',
    pageEstimate: '10 Pages Fast-Track Master',
    readTime: '25 Mins Cram',
    examWeightage: '100 Marks',
    pdfUrl: '/CS401_Operating_Systems_Short_Notes.pdf',
    downloadName: 'CS401_Operating_Systems_Exam_Revision_Notes.pdf',
    fileSize: '3.5 MB',
    summary: 'Essential OS cram notes: CPU scheduling algorithms (FCFS, SJF, SRTF, RR), Peterson\'s solution, Semaphores, Banker\'s Algorithm for deadlock avoidance, Paging, Page replacement (FIFO, LRU, Optimal), and Disk Scheduling.',
    highlights: [
      'CPU Scheduling Turnaround Time (TAT = CT - AT) and Waiting Time (WT = TAT - BT)',
      'Banker\'s Algorithm Safety State Vector Equation: Need = Max - Allocation',
      'Paging Address Translation: EMAT = h(t_tlb + t_m) + (1 - h)(t_tlb + 2 t_m)',
      'Page Fault Algorithms: Optimal vs LRU vs FIFO (Belady\'s Anomaly)'
    ],
    units: [
      {
        unitNum: 1,
        title: 'CPU Scheduling, Synchronization & Deadlocks',
        weightage: '30 Marks',
        summary: 'Gantt charts, Preemptive vs Non-preemptive scheduling, Critical Section problem, Semaphores, and Banker\'s algorithm.',
        keyTheories: [
          {
            term: "Banker's Algorithm for Deadlock Avoidance",
            definition: "Tests whether granting a resource request leaves the system in a 'Safe State' by simulating allocation against remaining resource Needs.",
            bulletPoints: [
              "Need Matrix: Need[i][j] = Max[i][j] - Allocation[i][j].",
              "A state is SAFE if there exists a safe execution sequence $\\langle P_1, P_2, \\dots, P_n \\rangle$ such that for each $P_i$, $\\text{Need}_i \\le \\text{Available} + \\sum \\text{Alloc}_{\\text{prior}}$."
            ]
          }
        ],
        derivations: [],
        formulas: [
          { name: "Effective Memory Access Time (EMAT)", formula: "\\text{EMAT} = h(t_{\\text{tlb}} + t_m) + (1 - h)(t_{\\text{tlb}} + 2 t_m)", whereUsed: "Virtual memory paging analysis" }
        ],
        solvedQuestions: [],
        examinerTips: "In CPU scheduling questions, ALWAYS draw the Gantt chart clearly with timestamps beneath each segment. Examiners verify the chart before checking numerical answers."
      }
    ]
  },
  {
    id: 'rev-dbms',
    code: 'CS402',
    subject: 'Database Management Systems',
    semester: 'Semester 4',
    semNumber: 4,
    year: '2nd Year',
    category: 'Computer Science',
    pageEstimate: '10 Pages Fast-Track Master',
    readTime: '25 Mins Cram',
    examWeightage: '100 Marks',
    pdfUrl: '/CS402_Database_Management_Systems_Short_Notes.pdf',
    downloadName: 'CS402_DBMS_Exam_Revision_Notes.pdf',
    fileSize: '3.4 MB',
    summary: 'Comprehensive exam digest for Relational Algebra, SQL queries, Functional Dependencies, Canonical Cover, Normalization (1NF, 2NF, 3NF, BCNF), Lossless Join decomposition, ACID properties, Conflict Serializability, and B+ Trees.',
    highlights: [
      'Attribute Closure Algorithm $X^+$ for finding Candidate Keys',
      'Normalization Hierarchy: 1NF (atomic) $\\to$ 2NF (no partial FD) $\\to$ 3NF (no transitive FD) $\\to$ BCNF (LHS is superkey)',
      'Lossless Join Decomposition Test: $R_1 \\cap R_2 \\to R_1$ or $R_1 \\cap R_2 \\to R_2$',
      'ACID Properties: Atomicity (WAL), Consistency, Isolation (2PL), Durability'
    ],
    units: [
      {
        unitNum: 1,
        title: 'Relational Design & Normalization',
        weightage: '28 Marks',
        summary: 'ER modeling, relational algebra operators, functional dependencies, and normal forms.',
        keyTheories: [
          {
            term: "Normal Forms Definitions (1NF to BCNF)",
            definition: "Rules to eliminate data redundancy and insertion/update/deletion anomalies:",
            bulletPoints: [
              "1NF: All attribute values must be atomic (no multi-valued or composite attributes).",
              "2NF: Must be in 1NF and NO non-prime attribute is partially dependent on any candidate key.",
              "3NF: Must be in 2NF and for every non-trivial FD X -> Y, either X is a superkey OR Y is a prime attribute.",
              "BCNF (Boyce-Codd): For every non-trivial FD X -> Y, X MUST be a superkey."
            ]
          }
        ],
        derivations: [],
        formulas: [],
        solvedQuestions: [],
        examinerTips: "To prove a decomposition is lossless, simply check if the common attributes ($R_1 \\cap R_2$) form a candidate key for either $R_1$ or $R_2$."
      }
    ]
  },
  {
    id: 'rev-cn',
    code: 'CS501',
    subject: 'Computer Networks',
    semester: 'Semester 5',
    semNumber: 5,
    year: '3rd Year',
    category: 'Systems & Networks',
    pageEstimate: '10 Pages Fast-Track Master',
    readTime: '25 Mins Cram',
    examWeightage: '100 Marks',
    pdfUrl: '/CS501_Computer_Networks_Short_Notes.pdf',
    downloadName: 'CS501_Computer_Networks_Exam_Revision_Notes.pdf',
    fileSize: '3.6 MB',
    summary: 'Essential networking cram notes: OSI vs TCP/IP layers, CRC error checking, Sliding Window protocols (Go-Back-N, Selective Repeat), IPv4 CIDR subnetting, Distance Vector & Link State routing, TCP 3-way handshake, and TCP Congestion Control (Slow Start, AIMD).',
    highlights: [
      'Sliding Window Efficiency: Stop-and-Wait $\\eta = \\dfrac{1}{1 + 2a}$, where $a = \\dfrac{T_{\\text{prop}}}{T_{\\text{trans}}}$',
      'CRC Polynomial Division for Error Detection Frame Check Sequence (FCS)',
      'CIDR IPv4 Subnetting & Network/Broadcast Address Calculations',
      'TCP Congestion Window Phases: Slow Start (exponential) & Congestion Avoidance (linear)'
    ],
    units: [
      {
        unitNum: 1,
        title: 'Data Link & Network Protocols',
        weightage: '28 Marks',
        summary: 'Framing, error control, flow control, routing algorithms, and IPv4 addressing.',
        keyTheories: [
          {
            term: "Go-Back-N vs Selective Repeat",
            definition: "Sliding window protocols for reliable transmission over noisy channels.",
            bulletPoints: [
              "Go-Back-N (GBN): Sender window W_s = 2^m - 1, Receiver window W_r = 1. If a frame is lost, receiver discards all subsequent out-of-order frames; sender retransmits entire window.",
              "Selective Repeat (SR): W_s = W_r = 2^{m-1}. Receiver has buffers to accept out-of-order frames; sender retransmits ONLY the lost frame."
            ]
          }
        ],
        derivations: [],
        formulas: [
          { name: "Minimum Frame Size in CSMA/CD", formula: "L_{\\min} = 2 \\cdot R \\cdot T_{\\text{prop}}", whereUsed: "Ethernet collision detection constraint" }
        ],
        solvedQuestions: [],
        examinerTips: "In IPv4 subnetting questions, the first address (all host bits 0) is the Network ID, and the last address (all host bits 1) is the Directed Broadcast Address. Neither can be assigned to a host!"
      }
    ]
  },
  {
    id: 'rev-cloud',
    code: 'CS701',
    subject: 'Cloud Computing & Distributed Systems',
    semester: 'Semester 7',
    semNumber: 7,
    year: '4th Year',
    category: 'Computer Science',
    pageEstimate: '9 Pages Fast-Track Master',
    readTime: '20 Mins Cram',
    examWeightage: '100 Marks',
    pdfUrl: '#',
    downloadName: 'CS701_Cloud_Computing_Exam_Revision_Notes.pdf',
    fileSize: '3.0 MB',
    summary: 'Cloud delivery models (IaaS, PaaS, SaaS), Type-1 vs Type-2 Hypervisors, Containerization (Docker vs VMs), Kubernetes architecture (Control Plane & Worker Nodes), CAP theorem, and Cloud Security.',
    highlights: [
      'NIST Cloud Characteristics: On-demand self-service, broad network access, resource pooling, rapid elasticity, measured service',
      'Type 1 (Bare-Metal) vs Type 2 (Hosted) Hypervisor Architecture',
      'Kubernetes Control Plane Components: API Server, etcd, Scheduler, Controller Manager',
      'Brewer\'s CAP Theorem: Consistency, Availability, Partition Tolerance (Pick 2)'
    ],
    units: [],
    examinerTips: "In CAP Theorem, explain why partition tolerance (P) is unavoidable in real distributed networks, meaning you must choose between CP and AP."
  },
  {
    id: 'rev-m2',
    code: 'BMAT-002',
    subject: 'Mathematics II',
    semester: 'Semester 2',
    semNumber: 2,
    year: '1st Year',
    category: 'Mathematics',
    pageEstimate: '10 Pages Fast-Track Master',
    readTime: '25 Mins Cram',
    examWeightage: '100 Marks',
    pdfUrl: '#',
    downloadName: 'BMAT-002_Mathematics_II_Exam_Revision_Notes.pdf',
    fileSize: '3.7 MB',
    summary: 'Ordinary Differential Equations of higher order with constant coefficients, Cauchy-Euler equations, Laplace Transforms & inverse transforms, Vector Calculus (Gradient, Divergence, Curl, Stokes & Gauss theorems), and Complex Analysis.',
    highlights: [
      'Higher-Order Linear ODE with Constant Coefficients: CF and PI Shortcuts',
      'Laplace Transform Table & Initial/Final Value Theorems: L{f\'(t)} = s F(s) - f(0)',
      'Vector Integral Theorems: Green\'s, Gauss Divergence & Stokes\' Theorem Equations',
      'Cauchy-Riemann Equations in Cartesian & Polar Coordinates: u_x = v_y, u_y = -v_x'
    ],
    units: [
      {
        unitNum: 1,
        title: 'Ordinary Differential Equations & Applications',
        weightage: '26 Marks',
        summary: 'Complementary functions (CF), Particular integrals (PI) for e^{ax}, sin(ax), x^m, Cauchy-Euler homogeneous equations, and variation of parameters.',
        keyTheories: [
          {
            term: "Cauchy-Euler Differential Equation",
            definition: "Equations of the form $a_0 x^n \\dfrac{d^n y}{dx^n} + a_1 x^{n-1} \\dfrac{d^{n-1} y}{dx^{n-1}} + \\dots + a_n y = X$. Solved by substituting $x = e^z$ ($z = \\ln x$) and $x \\dfrac{d}{dx} = D$, $x^2 \\dfrac{d^2}{dx^2} = D(D-1)$.",
            bulletPoints: [
              "Transforms variable-coefficient ODE into constant-coefficient ODE in variable $z$.",
              "After finding general solution in $z$, substitute back $z = \\ln x$."
            ]
          }
        ],
        derivations: [],
        formulas: [
          { name: "Particular Integral Shortcuts", formula: "\\text{PI} = \\dfrac{1}{f(D)} e^{ax} = \\dfrac{e^{ax}}{f(a)} \\quad (f(a) \\neq 0)", whereUsed: "Linear ODE solutions" }
        ],
        solvedQuestions: [],
        examinerTips: "If $f(a) = 0$ in PI for $e^{ax}$, use the rule: $\\text{PI} = x \\cdot \\dfrac{e^{ax}}{f'(a)}$. Multiply by $x$ and differentiate the operator $D$!"
      }
    ],
    examinerTips: "In Laplace transform of derivatives, never forget the initial conditions f(0) and f'(0)."
  },
  {
    id: 'rev-env',
    code: 'BENV-001',
    subject: 'Environmental Studies & Disaster Management',
    semester: 'Semester 2',
    semNumber: 2,
    year: '1st Year',
    category: 'Core Engineering',
    pageEstimate: '8 Pages Fast-Track Master',
    readTime: '20 Mins Cram',
    examWeightage: '100 Marks',
    pdfUrl: '#',
    downloadName: 'BENV-001_EVS_Exam_Revision_Notes.pdf',
    fileSize: '2.8 MB',
    summary: 'Ecosystem structure, energy flow (10% law), ecological pyramids, biodiversity hotspots in India, air/water pollution acts, greenhouse effect, climate change protocols, and disaster mitigation.',
    highlights: [
      'Ecological Pyramids (Number, Biomass, Energy) & 10% Energy Transfer Law',
      'Biodiversity Hotspots: Western Ghats, Eastern Himalayas, Indo-Burma',
      'Air & Water Pollution Parameters: BOD, COD, Eutrophication, PM2.5',
      'Disaster Management Cycle: Mitigation, Preparedness, Response, Recovery'
    ],
    units: [],
    examinerTips: "Always draw the ecological pyramid diagrams and explain why the Pyramid of Energy is ALWAYS upright."
  },
  {
    id: 'rev-eg',
    code: 'BME-002',
    subject: 'Engineering Graphics & Design',
    semester: 'Semester 2',
    semNumber: 2,
    year: '1st Year',
    category: 'Core Engineering',
    pageEstimate: '8 Pages Fast-Track Master',
    readTime: '20 Mins Cram',
    examWeightage: '100 Marks',
    pdfUrl: '#',
    downloadName: 'BME-002_Engineering_Graphics_Exam_Revision_Notes.pdf',
    fileSize: '3.1 MB',
    summary: 'Engineering scales (Plain, Diagonal), Conic sections (Eccentricity method), First-angle vs Third-angle projection, projections of points, lines, planes, and solids, and isometric views.',
    highlights: [
      'Representative Fraction: $\\text{RF} = \\dfrac{\\text{Distance on Drawing}}{\\text{Actual Distance}}$',
      'First Angle (Object between Observer & Plane) vs Third Angle Projection',
      'True Length (TL) and True Inclination ($\\theta, \\phi$) of Straight Lines in 3D',
      'Isometric Scale Factor: Isometric Length $= \\sqrt{\\dfrac{2}{3}} \\times \\text{True Length} \\approx 0.816 \\times \\text{TL}$'
    ],
    units: [],
    examinerTips: "Remember that Indian standard (BIS) strictly mandates FIRST ANGLE PROJECTION (top view below front view)."
  },
  {
    id: 'rev-dsa-adv',
    code: 'CS301',
    subject: 'Data Structures & Algorithms (Advanced)',
    semester: 'Semester 3',
    semNumber: 3,
    year: '2nd Year',
    category: 'Computer Science',
    pageEstimate: '10 Pages Fast-Track Master',
    readTime: '25 Mins Cram',
    examWeightage: '100 Marks',
    pdfUrl: '#',
    downloadName: 'CS301_Advanced_DSA_Exam_Revision_Notes.pdf',
    fileSize: '3.5 MB',
    summary: 'Balanced search trees (AVL rotations LL/RR/LR/RL, Red-Black properties, B-Trees), Divide and Conquer recurrences (Master Theorem), Greedy method (Huffman Coding, Fractional Knapsack), Dynamic Programming (0/1 Knapsack, LCS), and Graph algorithms (Dijkstra, Prim/Kruskal MST).',
    highlights: [
      'AVL Tree Balance Factor: BF = Height(Left) - Height(Right) ∈ {-1, 0, +1}',
      'Master Theorem for Recurrences: T(n) = a T(n/b) + f(n) 3-Case Decision',
      'Dynamic Programming: 0/1 Knapsack Recurrence vs Fractional Greedy Knapsack',
      'Single-Source Shortest Path: Dijkstra (Non-negative) vs Bellman-Ford (Negative edges)'
    ],
    units: [],
    examinerTips: "In Master Theorem, verify if f(n) grows polynomially faster or slower than n^{log_b a}."
  },
  {
    id: 'rev-ai-ml',
    code: 'CS601',
    subject: 'Artificial Intelligence & Machine Learning',
    semester: 'Semester 6',
    semNumber: 6,
    year: '3rd Year',
    category: 'Computer Science',
    pageEstimate: '10 Pages Fast-Track Master',
    readTime: '25 Mins Cram',
    examWeightage: '100 Marks',
    pdfUrl: '#',
    downloadName: 'CS601_AIML_Exam_Revision_Notes.pdf',
    fileSize: '3.6 MB',
    summary: 'Heuristic game search (Minimax & Alpha-Beta Pruning), Linear & Logistic Regression gradient descent, Support Vector Machines (Maximum Margin Hyperplane & Kernels), Neural Networks Backpropagation, and K-Means Clustering.',
    highlights: [
      'Alpha-Beta Pruning Rules: $\\alpha$ (max lower bound), $\\beta$ (min upper bound); prune when $\\alpha \\ge \\beta$',
      'Logistic Sigmoid Hypothesis: $h_\\theta(x) = \\dfrac{1}{1 + e^{-\\theta^T x}}$ & Cross-Entropy Loss',
      'SVM Optimization: Maximize Margin $\\dfrac{2}{\\|w\\|}$ subject to $y_i (w^T x_i + b) \\ge 1$',
      'Artificial Neural Network: Multi-layer Perceptron Backpropagation Chain Rule'
    ],
    units: [],
    examinerTips: "In Alpha-Beta pruning, demonstrate cutoffs clearly with dashed lines through pruned subtrees."
  },
  {
    id: 'rev-devops',
    code: 'CS801',
    subject: 'DevOps Engineering & CI/CD Pipelines',
    semester: 'Semester 8',
    semNumber: 8,
    year: '4th Year',
    category: 'Computer Science',
    pageEstimate: '9 Pages Fast-Track Master',
    readTime: '20 Mins Cram',
    examWeightage: '100 Marks',
    pdfUrl: '#',
    downloadName: 'CS801_DevOps_Exam_Revision_Notes.pdf',
    fileSize: '2.9 MB',
    summary: 'DevOps lifecycle, Git branching models, Continuous Integration & Continuous Deployment (CI/CD) pipelines, Infrastructure as Code (Terraform), Container orchestration, and SRE observability (SLI, SLO, SLA, Error Budgets).',
    highlights: [
      'DevOps Infinite Loop: Plan -> Code -> Build -> Test -> Release -> Deploy -> Operate -> Monitor',
      'CI/CD Pipeline Stages: Lint -> Test -> Build -> Dockerize -> Deploy -> Healthcheck',
      'Infrastructure as Code (IaC): Declarative (Terraform) vs Imperative (Ansible)',
      'SRE Metrics: SLI (Indicator), SLO (Internal Target), SLA (Contractual Agreement)'
    ],
    units: [],
    examinerTips: "Use the classic horizontal pipeline flow diagram when explaining CI/CD stages in university exams."
  },
  {
    id: 'rev-bca-c',
    program: 'BCA',
    code: 'BCA-C101',
    subject: 'Problem Solving using C (BCA)',
    semester: 'Semester 1',
    semNumber: 1,
    year: '1st Year',
    category: 'BCA Core Programming',
    pageEstimate: '18 Pages BCA Fast-Track Master',
    readTime: '35 Mins Cram',
    examWeightage: '60 Theory + 40 Sessional',
    pdfUrl: '#',
    downloadName: 'BCA_C101_Problem_Solving_C_Revision.pdf',
    fileSize: '3.4 MB',
    summary: 'Complete BCA 4-Unit Exam Revision: Algorithms/Flowcharts/Pseudocode & Debugging, Bell Labs C Origin & 5-Segment RAM Layout, Storage Classes, Precedence & Casting, Decision/Loop Controls, Call by Reference & Recursion, 1D/2D Arrays & Searching/Sorting, Strings & Preprocessor Macros, 8 Pointer Types, Structures/Unions, and Dynamic Memory Allocation (malloc, calloc, realloc, free).',
    highlights: [
      'Unit I: Flowchart ANSI Symbols + 5-Segment Memory (Text < Data < BSS < Heap <> Stack) + 4 Storage Classes (auto, register, static, extern)',
      'Unit II: Switch Fall-Through & Dangling else + while vs do-while + Call by Reference swaps + Recursive Base & Recursive Case',
      'Unit III: Row-Major Address B + (i*C + j)*w + Linear O(n) vs Binary O(log n) + Null Terminator \\0 + Parameterized Macro Parentheses ((x)*(x))',
      'Unit IV: 8 Pointer Types (NULL, Void, Wild, Dangling, Function, Near, Far, Huge) + struct sum vs union max + malloc/calloc/realloc/free + ptr = NULL'
    ],
    examinerTips: 'Always draw clean flowchart shapes in Unit I, trace stack frames for recursion in Unit II, show array index shifts in Unit III, and include NULL check + free(p); p = NULL; in Unit IV DMA answers.',
    units: [
      {
        unitNum: 1,
        title: 'Problem Solving, C Architecture & Core Concepts',
        weightage: '15 Marks',
        summary: 'Algorithms, flowcharts, pseudocode, testing/debugging; origin of C (BCPL -> B -> C), structure, memory layout, formatted/unformatted I/O; storage classes, precedence, and explicit casting.',
        keyTheories: [
          {
            term: '5-Segment C Memory Layout in RAM',
            definition: 'Every compiled C process occupies 5 logical memory segments from low to high virtual addresses.',
            bulletPoints: [
              'Text (Code) Segment: Read-only machine instructions of main() and all functions.',
              'Initialized Data Segment: Explicitly initialized non-zero global and static variables.',
              'BSS Segment: Uninitialized or zero-initialized globals and statics (auto-zeroed by OS).',
              'Heap Segment: Grows upward for runtime malloc()/calloc()/realloc() allocations.',
              'Stack Segment: Grows downward storing function call frames, parameters, and local auto variables.'
            ]
          },
          {
            term: 'Four Storage Classes in C',
            definition: 'Determine scope (visibility), lifetime, storage location, and default value of identifiers.',
            bulletPoints: [
              'auto: Stack, garbage default, local block scope (destroyed on exit).',
              'register: CPU register hint, garbage default, local scope, cannot use & operator.',
              'static: Data/BSS RAM, 0 default, retains value across multiple function calls.',
              'extern: Data/BSS global linkage across multiple .c source files, default 0.'
            ]
          }
        ],
        derivations: [],
        formulas: [
          { name: 'Explicit Cast Rule', formula: '(float)a / b  !=  (float)(a / b)', note: 'Cast at least one operand before integer division occurs.' }
        ],
        solvedQuestions: [
          {
            question: 'Write an algorithm and C snippet to check whether an integer N is a palindrome.',
            marks: '6 Marks',
            solution: '1. Save orig = n, rev = 0.\n2. Loop while (n > 0): rem = n % 10; rev = rev * 10 + rem; n /= 10;\n3. Compare if (orig == rev) -> Palindrome else Not Palindrome.',
            keyPoints: ['Preserve orig before destroying n in loop', 'Trace with 121 -> rev = 121']
          }
        ],
        examinerTips: 'Show Left-to-Right vs Right-to-Left associativity whenever evaluating precedence expressions.'
      },
      {
        unitNum: 2,
        title: 'Decision Control, Loops & Functions',
        weightage: '15 Marks',
        summary: 'if, if-else, if-else-if, switch-case; for, while, do-while, break, continue, goto; prototypes, call by value vs reference, recursion & macros.',
        keyTheories: [
          {
            term: 'Entry vs Exit-Controlled Loops',
            definition: 'Condition evaluation timing determines minimum execution count.',
            bulletPoints: [
              'for & while (Entry-Controlled): Condition tested BEFORE entry; runs 0 or more times.',
              'do-while (Exit-Controlled): Body executes at least 1 time before testing while(cond); (requires semicolon).',
              'break exits innermost loop; continue jumps to next iteration; goto exits deeply nested loops cleanly.'
            ]
          },
          {
            term: 'Call by Value vs Call by Reference',
            definition: 'Controls whether a callee can mutate the caller variables.',
            bulletPoints: [
              'Call by Value passes independent copies; changes stay isolated to callee Stack frame.',
              'Call by Reference passes addresses (&x) into pointers (*p), mutating caller RAM directly.'
            ]
          }
        ],
        derivations: [],
        formulas: [],
        solvedQuestions: [
          {
            question: 'Why does #define SQ(x) x*x fail for SQ(3+2) and how do functions differ from macros?',
            marks: '6 Marks',
            solution: '1. SQ(3+2) expands textually to 3+2*3+2 = 11 instead of 25.\n2. Fix macro with full parentheses: #define SQ(x) ((x)*(x)).\n3. Real functions check types, execute via Stack frames, allow recursion, and evaluate side-effects like x++ only once.',
            keyPoints: ['Show raw macro textual expansion', 'State parentheses rule + type safety difference']
          }
        ],
        examinerTips: 'Draw the unwinding call-stack boxes when explaining recursive factorial or Fibonacci!'
      },
      {
        unitNum: 3,
        title: 'Arrays, Strings & C Preprocessor',
        weightage: '15 Marks',
        summary: '1D & 2D arrays, Linear/Binary search, Bubble/Selection sort; null-terminated strings & <string.h>; file inclusion and macros with arguments.',
        keyTheories: [
          {
            term: '1D/2D Array Addressing & Strings',
            definition: 'Contiguous homogeneous memory layout and null-terminated char arrays.',
            bulletPoints: [
              '1D Address: Base + i * w; 2D Row-Major Address: Base + (i * C + j) * w.',
              'Linear Search checks sequentially O(n); Binary Search halves sorted intervals O(log2 n).',
              'C Strings end with null terminator \\0 (ASCII 0); strlen(s) counts bytes excluding \\0.'
            ]
          }
        ],
        derivations: [],
        formulas: [
          { name: '2D Row-Major Formula', formula: 'Addr(M[i][j]) = Base + (i * Cols + j) * sizeof(type)', note: 'Cols = second dimension in int M[Rows][Cols]' }
        ],
        solvedQuestions: [
          {
            question: 'Trace Binary Search for key = 34 on sorted array {5, 12, 19, 27, 34, 48, 60}.',
            marks: '6 Marks',
            solution: 'Pass 1: low=0, high=6 -> mid=3 (27 < 34) -> low=4.\nPass 2: low=4, high=6 -> mid=5 (48 > 34) -> high=4.\nPass 3: low=4, high=4 -> mid=4 (34 == 34) -> Found at index 4.',
            keyPoints: ['Mention prerequisite: array MUST be sorted', 'Show low, high, mid at every pass']
          }
        ],
        examinerTips: 'Compare char s[] = "BCA" (mutable array) vs char *p = "BCA" (read-only literal) when asked string storage questions.'
      },
      {
        unitNum: 4,
        title: 'Pointers, Structures, Unions & DMA',
        weightage: '15 Marks',
        summary: 'Pointer arithmetic, all 8 pointer types, double pointers, pointers & storage classes; structs, nested structs, unions; Heap malloc, calloc, realloc, free.',
        keyTheories: [
          {
            term: '8 Essential Pointer Types & DMA Functions',
            definition: 'Classification of pointer safety states and runtime Heap allocators in <stdlib.h>.',
            bulletPoints: [
              'NULL (0/safe sentinel), Void (void * generic, requires cast), Wild (uninitialized garbage), Dangling (points to freed/popped RAM).',
              'Function Pointer (int (*fp)(int,int)), plus 16-bit Near (2B), Far (4B unnormalized), Huge (4B normalized).',
              'struct allocates >= sum of members (with padding); union overlays all members in max(member size) bytes.',
              'malloc(bytes) = uninitialized Heap block; calloc(n, size) = zeroed Heap block; realloc(p, n2) = resize safely via tmp.'
            ]
          }
        ],
        derivations: [],
        formulas: [
          { name: 'Safe DMA Idiom', formula: 'int *p = calloc(n, sizeof *p); if (!p) exit(1); ... free(p); p = NULL;', note: 'Eliminates wild/dangling pointers and double-free hazards.' }
        ],
        solvedQuestions: [
          {
            question: 'Differentiate Structure vs Union with sizeof example and write safe realloc() code.',
            marks: '8 Marks',
            solution: '1. struct { char c; int i; } uses separate RAM (~8B with alignment padding); union { char c; int i; } shares 4B (max member size).\n2. Safe realloc: int *tmp = realloc(arr, newN * sizeof(int)); if (tmp != NULL) arr = tmp; free(arr); arr = NULL;',
            keyPoints: ['Never overwrite original ptr directly with realloc before NULL check', 'Always set ptr = NULL after free']
          }
        ],
        examinerTips: 'Highlight why free(p); p = NULL; prevents dangling pointers and double free.'
      }
    ]
  },
  {
    id: 'rev-bca-cf',
    program: 'BCA',
    code: 'BCA-C102',
    subject: 'Computer Fundamentals & MS Office (BCA)',
    semester: 'Semester 1',
    semNumber: 1,
    year: '1st Year',
    category: 'BCA Core Computing',
    pageEstimate: '18 Pages BCA Fast-Track Master',
    readTime: '35 Mins Cram',
    examWeightage: '60 Theory + 40 Sessional',
    pdfUrl: '#',
    downloadName: 'BCA_C102_Computer_Fundamentals_MS_Office_Revision.pdf',
    fileSize: '3.2 MB',
    summary: 'Complete BCA 4-Unit Exam Revision: 5 Generations & Block Diagram, AI/Quantum/Neuromorphic Systems, RAM/ROM/Cache Hit Ratio, Optical/Flash & Cloud Copilot Backup, Input/Output & Scanning Devices (OCR/OMR/MICR/AI Projectors), Windows/Office 365/MS Word (Mail Merge/Macros/Grammarly), MS Excel (Formulas/Validation/Charts/Copilot), and MS PowerPoint (Master Slide/Views/Animations/AI Tools).',
    highlights: [
      'Unit I: Block Diagram (CU + ALU + Reg) + 5 Generations + SRAM vs DRAM vs Sequential Tape + Cache Hit Ratio + 3-2-1 Cloud AI Backup',
      'Unit II: Resistive vs Capacitive Touch + Voice/Gesture + Dot Matrix/Inkjet/Laser + Drum/Flatbed Plotters + OCR/OMR/MICR & AI Projectors',
      'Unit III: Control Panel/Accessories/Recycle Bin + M365 vs Perpetual + Word Hotkeys + Mail Merge (Main + Data Source) + Macros & Grammarly',
      'Unit IV: Excel Relative vs Absolute ($A$1) + SUM/AVERAGE/IF/VLOOKUP + Data Validation & Freeze Panes + PowerPoint Slide Master, Action Buttons & Copilot/Canva/Speaker Coach'
    ],
    examinerTips: 'Draw clean Block Diagram boxes in Unit I, contrast OCR/OMR/MICR tables in Unit II, trace the 5 Mail Merge steps in Unit III, and show exact $A$1 Excel formulas & Slide Master benefits in Unit IV.',
    units: [
      {
        unitNum: 1,
        title: 'Computers, Memory Hierarchy & Secondary/Cloud Storage',
        weightage: '15 Marks',
        summary: 'Generations 1-5, Block Diagram, Micro to Supercomputers + AI/Quantum/Neuromorphic, Random vs Sequential vs Cache Memory, and HDD/SSD/Optical/Flash/Cloud AI backup.',
        keyTheories: [
          {
            term: 'Computer Generations & Emerging Architectures',
            definition: 'Hardware evolution from Vacuum Tubes to Microprocessors, AI NPUs, Qubits & Spiking Neurons.',
            bulletPoints: [
              '1st Vacuum Tubes -> 2nd Transistors -> 3rd ICs -> 4th Microprocessors (VLSI) -> 5th ULSI + AI/Quantum.',
              'AI-Powered PCs pair CPU/GPU with NPU; Quantum uses Qubits (superposition); Neuromorphic mimics spiking synapses.',
              'Cache Hit Ratio h = Hits / Total; Locality of Reference speeds up RAM access via L1/L2/L3 SRAM.'
            ]
          }
        ],
        derivations: [],
        formulas: [
          { name: 'Average Memory Access Time', formula: 'T_avg = h * T_cache + (1 - h) * (T_cache + T_ram)', note: 'Bridges nanosecond CPU speed and slower DRAM' }
        ],
        solvedQuestions: [
          {
            question: 'Compare Random Access (SRAM/DRAM) vs Sequential Access (Tape) and compute Hit Ratio for 450 hits / 50 misses.',
            marks: '6 Marks',
            solution: '1. RAM/ROM allow constant O(1) direct addressing; Magnetic Tape scans linearly.\n2. SRAM (Cache) uses flip-flops without refresh; DRAM (Main RAM) uses refreshed capacitors.\n3. Hit Ratio = 450 / (450 + 50) = 0.90 (90%).',
            keyPoints: ['Contrast O(1) vs linear seek', 'Show Hit Ratio fraction clearly']
          }
        ],
        examinerTips: 'Remember CD = 700 MB vs DVD = 4.7 GB (Single Layer) and OneDrive Copilot AI summaries.'
      },
      {
        unitNum: 2,
        title: 'Input, Output & Scanning Devices',
        weightage: '15 Marks',
        summary: 'Pointing/Touch/Voice/Gesture inputs; CRT/LCD monitors, Impact/Non-Impact printers, Plotters & AI Projectors; OCR/OMR/MICR/Barcode/Digitizer/Card Readers/Digital Cameras.',
        keyTheories: [
          {
            term: 'OCR vs OMR vs MICR vs Barcode',
            definition: 'Automated optical & magnetic capture technologies across retail, banking & exams.',
            bulletPoints: [
              'OCR converts scanned page images into editable text; OMR detects shaded MCQ bubbles cleanly.',
              'MICR reads iron-oxide E-13B cheque digits through stamps/folds; Barcode reads UPC/QR SKUs.',
              'Dot Matrix (Impact) supports multi-part carbon copies; Laser (Non-Impact) fuses dry toner with heated rollers.'
            ]
          }
        ],
        derivations: [],
        formulas: [],
        solvedQuestions: [
          {
            question: 'Differentiate Drum vs Flatbed Plotters and explain AI-Enhanced Projectors.',
            marks: '6 Marks',
            solution: '1. Drum Plotter rotates cylindrical paper along X while pen moves along Y (extra-long charts); Flatbed holds rigid sheets flat under dual-axis X-Y gantry.\n2. AI Projectors perform instant auto-focus, auto-keystone squaring, wall-tint calibration, and obstacle avoidance.',
            keyPoints: ['Contrast rotating drum vs stationary table', 'Highlight AI auto-keystone & obstacle avoidance']
          }
        ],
        examinerTips: 'Contrast Resistive (gloves/stylus) vs Capacitive (multi-touch ITO glass) touch screens.'
      },
      {
        unitNum: 3,
        title: 'MS Windows, Office 365 & MS Word',
        weightage: '15 Marks',
        summary: 'Windows GUI, Control Panel, Accessories, Taskbar, This PC & Recycle Bin; Office Elements & 365; MS Word formatting, Find/Replace, Tables, Protection, Mail Merge, Macros & Grammarly.',
        keyTheories: [
          {
            term: 'MS Word Automation & Windows Storage Protection',
            definition: 'Recycle Bin recovery semantics and Mail Merge + Macro workflows.',
            bulletPoints: [
              'Del moves local drive files to Recycle Bin (recoverable); Shift+Del or USB Delete unlinks permanently.',
              'Microsoft 365 bundles 1 TB OneDrive, AutoSave, real-time co-authoring & Copilot AI across 5 devices.',
              'Mail Merge = Main Document (placeholders) + Data Source (Excel/CSV) -> Personalized Batch.'
            ]
          }
        ],
        derivations: [],
        formulas: [],
        solvedQuestions: [
          {
            question: 'Explain Mail Merge steps and differentiate Spell Check (F7), Thesaurus (Shift+F7), and Grammarly.',
            marks: '6 Marks',
            solution: '1. Mail Merge: Prepare Excel list -> Letters -> Select Recipients -> Insert Merge Field -> Finish & Merge.\n2. F7 checks typos/basic grammar, Shift+F7 opens Synonyms, while Grammarly adds AI tone, passive-voice rewrites, and clarity checks.',
            keyPoints: ['Name both ingredients: Main Document + Data Source', 'Give exact shortcuts F7, Shift+F7, Ctrl+H']
          }
        ],
        examinerTips: 'State .docm when saving Word documents containing VBA Macros!'
      },
      {
        unitNum: 4,
        title: 'MS Excel & MS PowerPoint with AI Tools',
        weightage: '15 Marks',
        summary: 'Excel worksheets, Relative/Absolute ($A$1) formulas, Sort/Filter/Validation/Subtotal, Freeze Panes, Charts & Copilot; PowerPoint Slide Master, 5 Views, Animations, Action Buttons, Print Handouts & AI tools.',
        keyTheories: [
          {
            term: 'Excel Referencing & PowerPoint Master Hierarchy',
            definition: 'Core spreadsheet formula locking, data validation, and slide master templating.',
            bulletPoints: [
              'Absolute Reference ($E$1 via F4) keeps fixed GST/Tax rate constant while AutoFill drags formulas down.',
              'Data Tools: Sort (order rows), Filter (Ctrl+Shift+L), Data Validation (0-100 rule), Subtotal (group sums).',
              'PowerPoint Slide Master edits global fonts/logo once; 3-Slides Handout prints writing lines.'
            ]
          }
        ],
        derivations: [],
        formulas: [
          { name: 'Invoice GST AutoFill Formula', formula: '=B2 * $E$1', note: 'B2 shifts relatively (B3, B4...); $E$1 stays locked' }
        ],
        solvedQuestions: [
          {
            question: 'Write Excel formulas for Sum, Average, Pass/Fail (IF) and explain Copilot in Excel & PowerPoint.',
            marks: '8 Marks',
            solution: '1. =SUM(B2:D2), =AVERAGE(B2:D2), =IF(AVERAGE(B2:D2)>=40, "PASS", "FAIL").\n2. Copilot in Excel writes formulas, flags outliers & builds charts via plain English; Copilot in PowerPoint turns Word files into decks, paired with Canva Magic Design & Speaker Coach rehearsal feedback.',
            keyPoints: ['Start every Excel formula with =', 'Distinguish Transitions vs Object Animations']
          }
        ],
        examinerTips: 'Mention exact shortcut keys: Ctrl+M (New Slide), F5 (Slide Show from start), Shift+F5 (Current slide).'
      }
    ]
  },
  {
    id: 'rev-bca-de',
    program: 'BCA',
    code: 'BCA-C103',
    subject: 'Digital Electronics (BCA)',
    semester: 'Semester 1',
    semNumber: 1,
    year: '1st Year',
    category: 'BCA Core Electronics',
    pageEstimate: '20 Pages BCA Fast-Track Master',
    readTime: '35 Mins Cram',
    examWeightage: '60 Theory + 40 Sessional',
    pdfUrl: '#',
    downloadName: 'BCA_C103_Digital_Electronics_Revision.pdf',
    fileSize: '3.6 MB',
    summary: 'Complete BCA 4-Unit Exam Revision: Number Systems, Conversions & Codes (8421, BCD, X-3, Gray, ASCII, EBCDIC), Base/Base-1 Complements & Binary Mult/Div, Boolean Laws & De Morgan; 7 Logic Gates, Half/Full Adder & Subtractor, SOP/POS & K-Maps with Don\'t Cares; MUX/DEMUX/Decoders/Encoders & IC Characteristics, RS/D/T/JK/Master-Slave Flip-Flops & Clocks; SISO/SIPO/PISO/PIPO Shift Registers & Ripple/Sync/MOD-N/Ring/Johnson/Up-Down Counters.',
    highlights: [
      'Unit I: Octal (3b) & Hex (4b) Grouping + Binary↔Gray + 1s/2s & 9s/10s Subtraction + De Morgan & Consensus Theorem',
      'Unit II: NAND/NOR Universality + Half/Full Adder & Subtractor + Canonical SOP/POS + 4-Var K-Map with Don\'t Cares',
      'Unit III: 4:1 MUX Function Synthesis + BCD-Dec Decoder & Dec-BCD Encoder + IC Fan-Out/SPP + JK Race-Around & Master-Slave Fix',
      'Unit IV: SISO/SIPO/PISO/PIPO Clock Counts + Ripple vs Sync Delays + NAND Reset for MOD-6/10 + Ring (N) vs Johnson (2N)'
    ],
    examinerTips: 'Show every carry/borrow clearly in base arithmetic, keep K-Maps in 00-01-11-10 Gray order, specify Master (CLK=1) vs Slave (CLK=0) phases in JK Master-Slave, and clearly show the NAND -> CLR\' reset logic for MOD-N counters.',
    units: [
      {
        unitNum: 1,
        title: 'Number Systems, Complements & Boolean Algebra',
        weightage: '15 Marks',
        summary: 'Base conversions (2, 8, 10, 16), 8421 BCD / Excess-3 / Gray / ASCII / EBCDIC, r\'s & (r-1)\'s subtraction, Binary Mult/Div, Boolean laws & De Morgan.',
        keyTheories: [
          {
            term: 'Codes & Complement Subtraction Summary',
            definition: 'Unit-distance Gray codes, self-complementing Excess-3, and complement adder-subtractor arithmetic.',
            bulletPoints: [
              'Binary -> Gray: G_n = B_n, G_i = B_{i+1} XOR B_i; Excess-3 = 8421 BCD + 0011.',
              '2\'s / 10\'s Comp: Carry 1 -> Discard Carry (+ result); Carry 0 -> Re-complement (- result).',
              '1\'s / 9\'s Comp: Carry 1 -> Add End-Around Carry 1 (+ result); Carry 0 -> Re-complement (-).'
            ]
          }
        ],
        derivations: [],
        formulas: [
          { name: 'De Morgan Laws', formula: '(A + B)\' = A\'B\'   |   (AB)\' = A\' + B\'', note: 'Break the line, flip the operator' }
        ],
        solvedQuestions: [
          {
            question: 'Subtract 10110 - 11001 using 5-bit 2\'s Complement and convert (10110)2 to Gray code.',
            marks: '6 Marks',
            solution: '1. 2\'s comp of 11001 = 00111.\n2. Sum: 10110 + 00111 = 11101 (Carry = 0 -> Negative!).\n3. Re-complement 11101: 00010 + 1 = -00011 (-3).\n4. Gray of 10110: G4=1, G3=1, G2=1, G1=0, G0=1 -> 11101_G.',
            keyPoints: ['Verify Carry=0 triggers re-complement', 'Check MSB unchanged in Binary->Gray']
          }
        ],
        examinerTips: 'Remember Duality swaps + <-> . and 0 <-> 1 without inverting variables!'
      },
      {
        unitNum: 2,
        title: 'Logic Gates, Arithmetic Circuits & K-Maps',
        weightage: '15 Marks',
        summary: 'All 7 logic gates, NAND/NOR universal synthesis, Half/Full Adders & Subtractors, SOP/POS canonical forms, and K-Maps with Don\'t Cares.',
        keyTheories: [
          {
            term: 'Adders/Subtractors & K-Map Grouping Rules',
            definition: 'Combinational arithmetic blocks and Gray-ordered Karnaugh reduction.',
            bulletPoints: [
              'Full Adder = 2 Half Adders + 1 OR: S = A XOR B XOR Cin, Cout = AB + Cin(A XOR B).',
              'Full Subtractor = 2 Half Subtractors + 1 OR: Bout = A\'B + Bin(A XOR B)\'.',
              'K-Map groups must be 1, 2, 4, 8, or 16; include Don\'t Cares (d) ONLY when forming bigger loops.'
            ]
          }
        ],
        derivations: [],
        formulas: [
          { name: 'Canonical Minterm/Maxterm Bridge', formula: 'Sum m(1-rows)  =  Prod M(0-rows)', note: 'Missing indices switch SOP <-> POS cleanly' }
        ],
        solvedQuestions: [
          {
            question: 'Simplify F(A,B,C,D) = Sum m(1,3,7,11,15) + d(0,2,5) using a 4-var K-Map.',
            marks: '6 Marks',
            solution: '1. Loop row 00 quad (m0x, m1, m3, m2x) -> A\'B\'.\n2. Loop col 11 quad (m3, m7, m15, m11) -> CD.\n3. Final minimized SOP: F = A\'B\' + CD (ignore leftover d5).',
            keyPoints: ['Gray order columns 00, 01, 11, 10', 'Skip unused Don\'t Cares']
          }
        ],
        examinerTips: '4 two-input NAND gates build one XOR gate cleanly!'
      },
      {
        unitNum: 3,
        title: 'MUX, DEMUX, Decoders/Encoders, IC Specs & Flip-Flops',
        weightage: '15 Marks',
        summary: 'MUX, DEMUX, BCD-to-Decimal Decoder, Encoders, Decimal-to-BCD, IC Characteristics, RS Latch, RS/D/T/JK & Master-Slave FF, Clock Waveforms.',
        keyTheories: [
          {
            term: 'Combinational Routers & Sequential Flip-Flops',
            definition: 'Data selectors, code converters, digital IC limits, and synchronous memory elements.',
            bulletPoints: [
              '4:1 MUX uses 2 select lines to pass 1 of 4 inputs; implements any 3-variable function cleanly.',
              'CMOS has ultra-low static power (<0.01 mW), higher Fan-Out (50+), and Noise Margin (~1.5V) vs TTL.',
              'JK FF fixes RS (1,1) invalid state via Toggle; Master-Slave eliminates Race-Around on long HIGH clocks.'
            ]
          }
        ],
        derivations: [],
        formulas: [
          { name: 'Clock Duty Cycle & IC SPP', formula: 'Duty = (Ton / T) * 100%,   SPP = tp * PD (pJ)', note: 'Lower Figure of Merit (SPP) = faster & more power-efficient IC' }
        ],
        solvedQuestions: [
          {
            question: 'How does JK Master-Slave FF solve Race-Around when J=K=1?',
            marks: '6 Marks',
            solution: '1. Race-Around occurs when CLK stays HIGH longer than FF delay (T_on > tp), causing Q to toggle uncontrollably.\n2. Master (CLK=1) samples inputs while Slave (CLK\'=0) stays isolated.\n3. On falling edge (1 -> 0), Master locks and Slave transfers Q exactly once.',
            keyPoints: ['Specify T_on > tp cause', 'Highlight Master-Slave inverted clock isolation']
          }
        ],
        examinerTips: 'Remember Setup Time (before edge) and Hold Time (after edge) prevent metastability.'
      },
      {
        unitNum: 4,
        title: 'Shift Registers & Digital Counters',
        weightage: '15 Marks',
        summary: 'SISO, SIPO, PISO & PIPO Shift Registers; Asynchronous Ripple vs Synchronous, MOD-N design, Ring, Johnson, Up & Down Counters.',
        keyTheories: [
          {
            term: 'Registers & Counters Key Facts',
            definition: 'Multi-bit D-FF shift storage and sequential MOD-N state machines.',
            bulletPoints: [
              'SISO takes 2n-1 clocks; SIPO takes n; PISO takes n (1 load + n-1 shift); PIPO takes 1 clock.',
              'MOD-N Ripple Counter uses n FFs (2^n >= N) + NAND gate on 1-bits of N tied to Active-Low CLR\'.',
              'Ring Counter (Q -> D0) gives N states (needs 1000 seed); Johnson (Q\' -> D0) gives 2N states from 0000.'
            ]
          }
        ],
        derivations: [],
        formulas: [
          { name: 'MOD-N Frequency & Up/Down Gate', formula: 'f_out = f_clk / N   |   CLK_next = M*Q + M\'*Q\'', note: 'M=1 counts UP; M=0 counts DOWN (neg-edge FFs)' }
        ],
        solvedQuestions: [
          {
            question: 'Design the reset logic for a MOD-10 (BCD) Ripple Counter and compare Ring vs Johnson (4 FFs).',
            marks: '8 Marks',
            solution: '1. 10 = 1010 -> wire Q3 and Q1 to a NAND gate feeding all 4 CLR\' pins.\n2. Ring Counter (4 FFs): Q3 -> D0, MOD-4 (4 states: 1000->0100->0010->0001).\n3. Johnson Counter (4 FFs): Q3\' -> D0, MOD-8 (8 states self-starting from 0000).',
            keyPoints: ['NAND only uses Q_i bits equal to 1 in state N', 'Double states in Johnson vs Ring']
          }
        ],
        examinerTips: 'Note cumulative ripple delay n*tp limits Ripple Counter maximum frequency compared to Synchronous!'
      }
    ]
  },
  {
    id: 'rev-bca-it',
    program: 'BCA',
    code: 'BCA-C104',
    subject: 'Introduction to Information Technology (BCA)',
    semester: 'Semester 1',
    semNumber: 1,
    year: '1st Year',
    category: 'BCA Core IT & Cyber',
    pageEstimate: '18 Pages BCA Fast-Track Master',
    readTime: '35 Mins Cram',
    examWeightage: '60 Theory + 40 Sessional',
    pdfUrl: '#',
    downloadName: 'BCA_C104_Intro_to_IT_Revision.pdf',
    fileSize: '3.3 MB',
    summary: 'Complete BCA 4-Unit Exam Revision: IT 5 Components & Role, Internet/Intranet/Extranet, ISPs, PAN/LAN/MAN/WAN & Topologies; Web Browsers, Search vs Meta-Search, URL/DNS/IPv4/IPv6, Modems & Telnet/FTP/HTTP/TCP-IP; E-Mail Working (MUA/MTA/MDA), Bcc/Cc, MIME Base64, Newsgroups/Lists/Chat, Secure Mails & SMTP/POP3/IMAP; CIA Security Triad, Passive/Active Attacks, Malware, Symmetric vs Asymmetric Encryption, HTTPS, Digital Signatures, Firewalls & IDS.',
    highlights: [
      'Unit I: 5 IT Pillars + Internet/Intranet/Extranet + Tier 1/2/3 ISPs + PAN/LAN/MAN/WAN + Full Mesh n(n-1)/2 Links',
      'Unit II: Directories vs Search vs Meta-Search + URL Parts + Root->TLD->Auth DNS + Modems + Telnet(23)/FTP(20,21)/HTTP(80)',
      'Unit III: MUA->MTA->MDA + Bcc Privacy + MIME (+33% Base64) + SMTP(25/587) vs POP3(110) vs IMAP(143/993) + PGP/SPF/DKIM',
      'Unit IV: CIA Triad + Virus vs Worm vs Trojan + AES (1 Key) vs RSA (2 Keys) + Digital Signature Hash + Stateful Firewall vs NIDS/IPS'
    ],
    examinerTips: 'Contrast To/Cc/Bcc clearly in Unit III, draw the Digital Signature Private-Key Sign / Public-Key Verify flow cleanly in Unit IV, and write exact port numbers!',
    units: [
      {
        unitNum: 1,
        title: 'IT Foundations, Internet, Networks & Topologies',
        weightage: '15 Marks',
        summary: '5 Components & Role of IT, ARPANET->WWW evolution, Internet/Intranet/Extranet, ISPs, PAN/LAN/MAN/WAN & 6 Topologies.',
        keyTheories: [
          {
            term: 'IT System Pillars & Network Topologies',
            definition: 'Hardware, Software, Data, Networks, People/Procedures plus Bus/Star/Ring/Mesh/Tree/Hybrid layouts.',
            bulletPoints: [
              'Data (raw facts) -> Information (processed decision-ready output).',
              'Star Topology isolates single cable breaks cleanly via central switch (modern LAN standard).',
              'Full Mesh requires n(n-1)/2 bidirectional cables (highest fault tolerance).'
            ]
          }
        ],
        derivations: [],
        formulas: [
          { name: 'Full Mesh Link Count', formula: 'Links = n(n - 1) / 2', note: 'For n=8 routers -> 28 dedicated links' }
        ],
        solvedQuestions: [
          {
            question: 'Differentiate Internet, Intranet & Extranet and recommend topology for a 40-PC lab.',
            marks: '6 Marks',
            solution: '1. Internet = public global; Intranet = internal company VPN; Extranet = trusted partner portal.\n2. Recommend Star Topology using a 48-port Gigabit Switch for single-cable fault isolation.',
            keyPoints: ['Distinguish public vs private vs partner access', 'Justify Star switch isolation']
          }
        ],
        examinerTips: 'Remember PAN (Bluetooth) < LAN (Lab) < MAN (City) < WAN (Internet).'
      },
      {
        unitNum: 2,
        title: 'Web Browsers, Search Engines, DNS & Protocols',
        weightage: '15 Marks',
        summary: 'Web Browsers, Directories vs Search vs Meta-Search, URL/DNS/IPv4/IPv6, Modems & Telnet/FTP/HTTP/TCP-IP.',
        keyTheories: [
          {
            term: 'Search Engine Pipeline & DNS Resolution',
            definition: 'Offline Crawling + Inverted Indexing and Hierarchical Root -> TLD -> Authoritative IP lookup.',
            bulletPoints: [
              'Meta-Search (Dogpile) merges top rankings from external engines without storing its own giant crawl.',
              'Search operators: "phrase", -exclude, OR, site:edu, filetype:pdf.',
              'FTP uses Control (21) + Data (20); Telnet (23) is unencrypted plaintext vs encrypted SSH (22).'
            ]
          }
        ],
        derivations: [],
        formulas: [
          { name: 'TCP/IP 4 Layers', formula: 'Network Access -> Internet (IP) -> Transport (TCP/UDP) -> Application', note: 'TCP guarantees ordered ACK delivery; UDP favors low-latency speed' }
        ],
        solvedQuestions: [
          {
            question: 'Trace how Google answers queries in <0.2s and explain Root -> TLD -> Authoritative DNS lookup.',
            marks: '6 Marks',
            solution: '1. Google searches pre-built RAM Inverted Indexes (Word -> Doc IDs) rather than crawling live.\n2. DNS asks Local Resolver -> Root (.) -> TLD (.org) -> Authoritative NS returning exact IPv4/IPv6.',
            keyPoints: ['Highlight Inverted Index vs live web scan', 'Name all 3 DNS tiers']
          }
        ],
        examinerTips: 'State valid IPv4 octets strictly lie between 0 and 255 (32-bit vs IPv6 128-bit).'
      },
      {
        unitNum: 3,
        title: 'E-Mail Architecture, MIME, Communities & SMTP',
        weightage: '15 Marks',
        summary: 'To/Cc/Bcc, MUA->MTA->MDA delivery, Mailer features, MIME Base64 types, Newsgroups/Mailing Lists/Chat, Secure mail & SMTP/POP3/IMAP.',
        keyTheories: [
          {
            term: 'E-Mail Protocols & MIME Encoding',
            definition: 'SMTP Push, IMAP/POP3 Pull, and MIME Base64 attachment transport.',
            bulletPoints: [
              'MUA sends via SMTP (25/587) -> MTA queries DNS MX record -> Receiver MDA stores for IMAP/POP3 pull.',
              'IMAP (993) keeps laptop & mobile folders synced live; POP3 (995) pulls to 1 local device.',
              'MIME encodes non-ASCII binary attachments (.pdf/.png) into ASCII (+33% Base64 expansion).'
            ]
          }
        ],
        derivations: [],
        formulas: [],
        solvedQuestions: [
          {
            question: 'Why use Bcc for 100 students and compare STARTTLS vs PGP end-to-end secure mail?',
            marks: '6 Marks',
            solution: '1. Bcc hides recipients from each other preventing privacy leaks & Reply-All floods.\n2. STARTTLS encrypts wire hops (mail servers can read); PGP encrypts with recipient Public Key so ONLY recipient Private Key decrypts.',
            keyPoints: ['Contrast Cc visible vs Bcc hidden', 'Highlight PGP true End-to-End secrecy']
          }
        ],
        examinerTips: 'Contrast Newsgroups (NNTP pull), Mailing Lists (Inbox push), and Chat Rooms (real-time sync).'
      },
      {
        unitNum: 4,
        title: 'Privacy, Security, Encryption, HTTPS, Firewalls & IDS',
        weightage: '15 Marks',
        summary: 'CIA Triad, Passive vs Active attacks, Virus/Worm/Trojan/Ransomware, Symmetric vs Asymmetric keys, HTTPS, Digital Signatures, Firewalls & IDS.',
        keyTheories: [
          {
            term: 'Cryptography & Defense-in-Depth',
            definition: 'Combining Symmetric speed (AES), Asymmetric key exchange/signatures (RSA), Firewalls, and IDS/IPS.',
            bulletPoints: [
              'CIA Triad: Confidentiality (Encryption), Integrity (Hashing/DigSign), Availability (Backups/DDoS protection).',
              'Digital Signature: Sender hashes doc (SHA-256) & signs with SENDER PRIVATE Key; anyone verifies with SENDER PUBLIC Key.',
              'Firewall filters IPs/Ports/TCP state preventively; NIDS/HIDS inspects deep packet payloads & logs adaptively.'
            ]
          }
        ],
        derivations: [],
        formulas: [
          { name: 'Digital Signature Verification', formula: 'Decrypt_Pub(Sig)  ==  SHA256(Received_Doc)', note: 'Guarantees Authentication + Integrity + Non-Repudiation' }
        ],
        solvedQuestions: [
          {
            question: 'Compare Virus vs Worm vs Trojan Horse and explain how HTTPS uses BOTH RSA and AES.',
            marks: '8 Marks',
            solution: '1. Virus needs host file + human click; Worm self-spreads across networks automatically; Trojan disguises as legit app without self-replicating.\n2. HTTPS uses Asymmetric TLS handshake + CA Cert to securely exchange a temporary Session Key, then encrypts bulk web data at high speed with AES.',
            keyPoints: ['Clear Virus/Worm/Trojan differences', 'Show Hybrid TLS handshake + AES speed']
          }
        ],
        examinerTips: 'Always distinguish Preventive Firewall vs Detective IDS vs Blocking IPS!'
      }
    ]
  },
  {
    id: 'rev-bca-eng',
    program: 'BCA',
    subjectId: 'sub-bca-eng',
    subject: 'English (BCA-C105)',
    semester: 'Semester 1',
    icon: '✍️',
    colorTheme: 'from-violet-600/25 via-indigo-600/15 to-cyan-600/15',
    borderGlow: 'border-violet-500/40',
    lastMinuteChecklist: [
      'Parts of Speech & Syntax Traps: Uncountables (advice/luggage/information), 2-3-1 vs 1-2-3 Pronoun order, Hardly...when vs No sooner...than, Senior/Prefer + TO',
      'Legal Vocabulary: Ab initio, Bona/Mala fide, Prima facie, Sub judice, Ultra vires, Suo motu, Habeas corpus, Caveat emptor, Perjury, Affidavit, Ratio decidendi',
      'Confused Words: Affect (V)/Effect (N), Advise (V)/Advice (N), Cite/Site/Sight, Council/Counsel, Waive/Wave, Judicial/Judicious, Principal/Principle',
      'Composition & Reading: Full-Block 9-part Letter (no apostrophe in Yours), Cc vs Bcc, Paragraph Unity/Coherence, Précis strict 1/3rd length in 3rd-person single paragraph'
    ],
    units: [
      {
        unitNum: 1,
        unitTitle: 'Grammar and Editing (Parts of Speech & Common Errors)',
        weightage: '25 Marks',
        highYieldPoints: [
          '8 Parts of Speech roles depend on context (e.g., "fast" acts as Noun, Verb, Adjective, or Adverb).',
          'Uncountable nouns (advice, luggage, furniture, information, evidence) NEVER take plural -s or a/an.',
          'Subject-Verb Concord: Neither/Each takes singular verb; "as well as" matches 1st subject; "either...or" matches nearest subject.',
          'Syntax & Editing must fix Dangling Modifiers, Faulty Parallelism, Double Comparatives (more smarter), and Wrong Prepositions (discuss about).'
        ],
        keyFormulas: [
          'Neither A nor B -> Match Nearest B | A along with B -> Match First A',
          'Hardly/Scarcely + had S + V3 ... when | No sooner + did/had ... than'
        ],
        examinerTips: 'In 5-line Editing questions, check Subject-Verb Concord, Preposition after transitive verbs (discuss/enter), and Pronoun consistency (One -> one\'s) first!'
      },
      {
        unitNum: 2,
        unitTitle: 'Common Vocabulary, Legal Idioms & Confused Pairs',
        weightage: '25 Marks',
        highYieldPoints: [
          'Legal Maxims: Ab initio (from start), Sub judice (under court trial), Ultra vires (beyond lawful power), Pro bono (free public legal service).',
          'One-Word Substitutions: Plaintiff (sues), Defendant (sued), Perjury (lying under oath), Affidavit (sworn statement), Extradition (surrender fugitive).',
          'Homophones share SOUND only (Cite/Site/Sight, Bail/Bale, Dissent/Descent, Waive/Wave).',
          'Homonyms share BOTH SOUND & SPELLING with unrelated senses (Suit, Court, Fine, Sentence, Bar, Bank).'
        ],
        keyFormulas: [
          'Stationary (Motionless) vs Stationery (Paper/Envelopes) | Judicial (Court) vs Judicious (Wise)',
          'Elicit (Draw out truth) vs Illicit (Unlawful) | Persecute (Harass) vs Prosecute (Sue criminally)'
        ],
        examinerTips: 'Memorize 12 Latin legal phrases accurately because legal idioms & 1-word substitutions are guaranteed short/medium exam questions.'
      },
      {
        unitNum: 3,
        unitTitle: 'Composition Skills: Paragraphs, Official Letters & E-Mails',
        weightage: '25 Marks',
        highYieldPoints: [
          'Paragraph structure needs a clear Topic Sentence, 3–5 cohesive supporting sentences, and a crisp Concluding Line.',
          '4 Golden Principles: Unity (single topic), Coherence (transitions like However/Consequently), Logical Order, and Sentence Variety.',
          'Full-Block Letter aligns everything flush-left: Sender -> Date -> Receiver -> Subject -> Salutation -> 3-Para Body -> Yours faithfully/sincerely -> Sign -> Encl.',
          'Professional E-Mail requires informative Subject lines, proper Cc vs Bcc, scannable bullets (80–150 words), and no SMS slang.'
        ],
        keyFormulas: [
          'Dear Sir/Madam -> Yours faithfully | Dear Dr. Mehta -> Yours sincerely (NEVER Your\'s!)',
          'E-Mail: To (Direct Action) | Cc (Visible Info) | Bcc (Hidden Privacy)'
        ],
        examinerTips: 'Always draw clean left-aligned margins in Full-Block Official Letters and state attachments explicitly inside E-Mail drafts.'
      },
      {
        unitNum: 4,
        unitTitle: 'Reading Skills: Comprehension & Précis Writing',
        weightage: '25 Marks',
        highYieldPoints: [
          'Preview questions first, then Skim for central thesis/tone and Scan for dates, names, and proof lines.',
          'Vocabulary questions ("Find a word meaning...") require matching the EXACT Part of Speech from the passage.',
          'Précis requires strictly 1/3rd length (N/3 ± 5 words), suitable short Title, 1 unified paragraph, 3rd person, and indirect speech.',
          'Omit illustrations, statistics lists, direct quotes, repetition, and personal comments completely in Précis.'
        ],
        keyFormulas: [
          'Target Précis Words = Original Words / 3 | Example: 120 words -> ~40 words',
          'Never copy sentences verbatim in Comprehension or Précis — paraphrase in clean indirect prose'
        ],
        examinerTips: 'Write a short rough grid or bracket off unnecessary examples before counting words, and always mention "Words: XX" at the end of your Précis!'
      }
    ]
  },
  {
    id: 'rev-bca-uhv',
    program: 'BCA',
    subjectId: 'sub-bca-uhv',
    subject: 'Universal Human Values (BCA-C106)',
    semester: 'Semester 1',
    icon: '🌿',
    colorTheme: 'from-emerald-600/25 via-teal-600/15 to-sky-600/15',
    borderGlow: 'border-emerald-500/40',
    lastMinuteChecklist: [
      'Unit-I: 5 Value Education Guidelines + Self-Exploration (Proposal -> Natural Acceptance + Experiential Validation) + Priority Triad (1. Right Understanding -> 2. Relationship -> 3. Physical Facility)',
      'Unit-II: Sentient Self ("I") vs Material Body + Needs/Activities (Desiring/Thinking/Selecting) + Sanyam -> Swasthya + Prosperity vs Accumulation',
      'Unit-III: Justice (9 Values) + Trust (Intention vs Competence) + Respect (Right Evaluation vs Differentiation) + 4 Society Goals (Resolution, Prosperity, Fearlessness, Co-existence)',
      'Unit-IV: 4 Orders of Nature (Material/Bio/Animal/Human) + Recyclability & Self-Regulation + Existence = Units in Space + Professional Ethics (a, b, c) & Film "Home"'
    ],
    units: [
      {
        unitNum: 1,
        unitTitle: 'Value Education, Self-Exploration & Human Aspirations',
        weightage: '25 Marks',
        highYieldPoints: [
          '5 Guidelines: Universal, Rational, Natural & Verifiable, All-Encompassing, Leading to Harmony.',
          'Self-Exploration verifies every proposal via (1) Natural Acceptance (innate, invariant) + (2) Experiential Validation (mutual happiness & mutual prosperity).',
          'Exact Priority Triad: 1. Right Understanding -> 2. Relationship -> 3. Physical Facility; ignoring 1 & 2 leaves humans in Animal Consciousness.',
          'Living by Natural Acceptance builds Responsibility vs shifting Liking-Disliking creates Arbitrariness.'
        ],
        keyFormulas: [
          'Values (What to do) + Skills (How to do) = Holistic Competence',
          '4 Harmony Levels: Self -> Family -> Society -> Nature & Existence'
        ],
        examinerTips: 'Always draw the 1 -> 2 -> 3 Priority Triad diagram and contrast Mutual Happiness vs Temporary Excitement clearly!'
      },
      {
        unitNum: 2,
        unitTitle: 'Harmony in the Human Being: Self ("I") & Body',
        weightage: '25 Marks',
        highYieldPoints: [
          'Self ("I") needs qualitative, continuous Happiness (trust/respect); Body needs quantitative, temporary Physical Facilities (food/shelter).',
          '"I" is Seer, Doer, and Enjoyer; Body is merely the Instrument communicating only via Information.',
          'Activities of "I" (Desiring, Thinking, Selecting) cause inner harmony when guided by Right Understanding, or inner conflict when driven by Preconditioning/Sensation.',
          'Sanyam (Responsibility for Body via Nurturing, Protection & Right Utilization) is the cause; Swasthya (Health) is the effect.'
        ],
        keyFormulas: [
          'Prosperity = Availability > Correctly Assessed Need | Accumulation = Unlimited Greed',
          'Ensure Health (Aahar, Vihar, Vyayam, Shram) vs Deal With Disease (Aushadhi/Chikitsa)'
        ],
        examinerTips: 'Examiners frequently ask the 6-row table comparing Needs & Activities of "I" vs Body plus Prosperity vs Accumulation!'
      },
      {
        unitNum: 3,
        unitTitle: 'Harmony in Family & Society (Human-Human Relationship)',
        weightage: '25 Marks',
        highYieldPoints: [
          'Justice = Recognition, Fulfilment & Evaluation of relationships ensuring Mutual Happiness.',
          '9 Values: Trust*, Respect*, Affection, Care, Guidance, Reverence, Glory, Gratitude, Love* (*Foundational / Complete).',
          'Trust = Intention (Natural Acceptance, ALWAYS pure) vs Competence (Skill, often limited). Doubt Intention = anger; see Competence gap = help.',
          'Respect = Right Evaluation ("Other is like me in Self") vs Differentiation on Body/Wealth/Beliefs or Over/Under/Otherwise-evaluation.'
        ],
        keyFormulas: [
          '4 Comprehensive Human Goals: Resolution -> Prosperity -> Fearlessness -> Co-existence',
          'Undivided Society (Akhand Samaj) -> Universal Order (Family to World Family)'
        ],
        examinerTips: 'Include the 4 Trust self-questions (Q1–Q4) separating Intention vs Competence—this guarantees top marks on Unit-III!'
      },
      {
        unitNum: 4,
        unitTitle: 'Harmony in Nature, Existence & Professional Ethics',
        weightage: '25 Marks',
        highYieldPoints: [
          '4 Orders of Nature: Material (Constitution), Plant/Bio (Seed), Animal (Breed), Human (Right Values/Sanskar).',
          'Nature proves Recyclability (zero waste cycles) and Self-Regulation (balanced populations); humans create imbalance via pollution & depletion (Film "Home").',
          'Existence = Active Limited Units (Prakriti) submerged in Unlimited Space (Shunya) -> Co-existence (Sah-astitva).',
          'Competence in Professional Ethics: (a) Augment Universal Human Order, (b) People & Eco-Friendly Systems, (c) Holistic Management & Appropriate Tech.'
        ],
        keyFormulas: [
          'Holistic Production: Cyclic/Renewable + Non-Toxic + People-Friendly + Repairable',
          'Ethical Engineer Conduct: Reject Spyware/Pollution, Build Fair & Sustainable Systems'
        ],
        examinerTips: 'Quote concrete IT/engineering examples (modular repairable phones, privacy-first apps, solar microgrids) on Case Study questions!'
      }
    ]
  }
];

