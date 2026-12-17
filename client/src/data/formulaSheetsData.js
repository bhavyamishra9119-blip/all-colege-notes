// Comprehensive Unit-by-Unit Formula Sheets for all B.Tech Subjects
// Every unit contains complete formulas, laws, and syntax relations for that unit.

export const FORMULA_SHEETS_BY_SUBJECT = {
  math1: {
    1: [
      { name: "Rank of a Matrix (Echelon Form)", eq: "\\rho(A) = \\text{Number of non-zero rows in Row Echelon Form}", tip: "0 ≤ ρ(A) ≤ min(m, n); ρ(A) = 0 iff A = O" },
      { name: "Normal (Canonical) Form of a Matrix", important: true, eq: "P A Q = \\begin{bmatrix} I_r & 0 \\\\ 0 & 0 \\end{bmatrix}, \\quad \\text{where } r = \\rho(A)", tip: "P and Q are non-singular matrices from row & column operations" },
      { name: "Sylvester's Rank Inequalities", eq: "\\rho(A) + \\rho(B) - n \\le \\rho(AB) \\le \\min(\\rho(A), \\rho(B))", tip: "For A (m×n) and B (n×p); also ρ(A + B) ≤ ρ(A) + ρ(B)" },
      { name: "Rank of Transpose & Product", eq: "\\rho(A^T) = \\rho(A), \\quad \\rho(A^T A) = \\rho(AA^T) = \\rho(A)", tip: "Elementary row/column operations never change matrix rank" },
      { name: "Gauss-Jordan Matrix Inversion", important: true, eq: "[A \\mid I_n] \\xrightarrow{\\text{Row Ops}} [I_n \\mid A^{-1}]", tip: "Exists iff |A| ≠ 0 (ρ(A) = n); do NOT mix column ops with row ops" },
      { name: "Rouché–Capelli Consistency Theorem", important: true, eq: "\\text{Consistent} \\iff \\rho(A) = \\rho([A \\mid B])", tip: "Unique if r = n; Infinite solutions with (n − r) free parameters if r < n" },
      { name: "Homogeneous System AX = 0", eq: "\\text{Non-trivial solution } (X \\ne 0) \\iff \\rho(A) < n \\iff |A| = 0", tip: "Always consistent; trivial solution X = 0 only when |A| ≠ 0" },
      { name: "Characteristic Equation & 3×3 Invariants", important: true, eq: "|A - \\lambda I| = 0 \\implies \\lambda^3 - S_1 \\lambda^2 + S_2 \\lambda - |A| = 0", tip: "S₁ = Trace(A), S₂ = M₁₁ + M₂₂ + M₃₃ (sum of diagonal cofactors)" },
      { name: "Eigenvalues Sum & Determinant Relations", important: true, eq: "\\sum_{i=1}^n \\lambda_i = \\text{Trace}(A), \\quad \\prod_{i=1}^n \\lambda_i = \\det(A)", tip: "Quickest verification check for all eigenvalue calculations" },
      { name: "Eigenvalues of Matrix Powers & Inverse", eq: "AX = \\lambda X \\implies A^k X = \\lambda^k X, \\quad A^{-1}X = \\frac{1}{\\lambda}X", tip: "Also adj(A) has eigenvalues |A|/λ; triangular matrix eigenvalues = diagonal" },
      { name: "Cayley-Hamilton Theorem & Inverse", important: true, eq: "A^n + c_1 A^{n-1} + \\dots + c_n I = 0 \\implies A^{-1} = -\\frac{1}{c_n}(A^{n-1} + \\dots + c_{n-1}I)", tip: "Every square matrix satisfies its own characteristic equation (cₙ ≠ 0)" }
    ],
    2: [
      { name: "Rolle's Theorem", eq: "f(a) = f(b) \\implies \\exists\\, c \\in (a,b) \\text{ such that } f'(c) = 0", tip: "Requires continuity on [a, b] and differentiability on (a, b)" },
      { name: "Lagrange's Mean Value Theorem (LMVT)", important: true, eq: "f'(c) = \\frac{f(b) - f(a)}{b - a}, \\quad c \\in (a, b)", tip: "Tangent at c is parallel to the secant chord joining (a, f(a)) and (b, f(b))" },
      { name: "Cauchy's Mean Value Theorem (CMVT)", eq: "\\frac{f'(c)}{g'(c)} = \\frac{f(b) - f(a)}{g(b) - g(a)}, \\quad g'(c) \\ne 0", tip: "Reduces to LMVT when g(x) = x" },
      { name: "Taylor's Series Expansion (about x = a)", important: true, eq: "f(x) = \\sum_{n=0}^\\infty \\frac{f^{(n)}(a)}{n!}(x - a)^n", tip: "Remainder Rₙ → 0 as n → ∞ for convergence" },
      { name: "Maclaurin's Series Expansion (about x = 0)", important: true, eq: "f(x) = f(0) + x f'(0) + \\frac{x^2}{2!}f''(0) + \\frac{x^3}{3!}f'''(0) + \\dots", tip: "Special case of Taylor's series at a = 0" },
      { name: "Standard Series Expansions", eq: "e^x = \\sum_{n=0}^\\infty \\frac{x^n}{n!}, \\quad \\sin x = x - \\frac{x^3}{3!} + \\frac{x^5}{5!} - \\dots", tip: "cos x = 1 − x²/2! + x⁴/4! − ... ; ln(1+x) = x − x²/2 + x³/3 − ..." },
      { name: "L'Hôpital's Rule (Indeterminate Forms)", important: true, eq: "\\lim_{x \\to a} \\frac{f(x)}{g(x)} = \\lim_{x \\to a} \\frac{f'(x)}{g'(x)} \\quad \\left(\\frac{0}{0} \\text{ or } \\frac{\\infty}{\\infty}\\right)", tip: "Convert 0·∞, ∞−∞, 0⁰, 1^∞, ∞⁰ into 0/0 or ∞/∞ before differentiating" },
      { name: "Radius of Curvature (Cartesian & Parametric)", important: true, eq: "\\rho = \\frac{(1 + y_1^2)^{3/2}}{|y_2|}, \\quad \\rho = \\frac{(\\dot{x}^2 + \\dot{y}^2)^{3/2}}{|\\dot{x}\\ddot{y} - \\dot{y}\\ddot{x}|}", tip: "y₁ = dy/dx, y₂ = d²y/dx²; curvature κ = 1/ρ" },
      { name: "Radius of Curvature (Polar Form)", eq: "\\rho = \\frac{(r^2 + r_1^2)^{3/2}}{r^2 + 2r_1^2 - r r_2}, \\quad r_1 = \\frac{dr}{d\\theta},\\; r_2 = \\frac{d^2 r}{d\\theta^2}", tip: "For pedal equation p = f(r): ρ = r · (dr/dp)" },
      { name: "Centre of Curvature (α, β)", eq: "\\alpha = x - \\frac{y_1(1 + y_1^2)}{y_2}, \\quad \\beta = y + \\frac{1 + y_1^2}{y_2}", tip: "Locus of (α, β) is called the Evolute of the curve" },
      { name: "Beta & Gamma Functions", important: true, eq: "B(m,n) = \\int_0^1 x^{m-1}(1-x)^{n-1}\\,dx = \\frac{\\Gamma(m)\\Gamma(n)}{\\Gamma(m+n)}", tip: "Γ(n+1) = n·Γ(n); Γ(1/2) = √π; B(m,n) = B(n,m)" },
      { name: "Euler's Reflection & Legendre Duplication", eq: "\\Gamma(n)\\Gamma(1-n) = \\frac{\\pi}{\\sin(n\\pi)}, \\quad \\int_0^{\\pi/2} \\sin^p\\theta \\cos^q\\theta\\,d\\theta = \\frac{\\Gamma(\\frac{p+1}{2})\\Gamma(\\frac{q+1}{2})}{2\\Gamma(\\frac{p+q+2}{2})}", tip: "Wallis' formula shortcut for definite trigonometric integrals" }
    ],
    3: [
      { name: "Total Differential & Chain Rule", eq: "dz = \\frac{\\partial z}{\\partial x}dx + \\frac{\\partial z}{\\partial y}dy, \\quad \\frac{dz}{dt} = \\frac{\\partial z}{\\partial x}\\frac{dx}{dt} + \\frac{\\partial z}{\\partial y}\\frac{dy}{dt}", tip: "Used in error approximation: δz ≈ (∂z/∂x)δx + (∂z/∂y)δy" },
      { name: "Euler's Theorem (1st & 2nd Order)", important: true, eq: "x\\frac{\\partial u}{\\partial x} + y\\frac{\\partial u}{\\partial y} = n u, \\quad x^2 u_{xx} + 2xy u_{xy} + y^2 u_{yy} = n(n-1)u", tip: "For homogeneous function u(tx, ty) = tⁿ u(x, y) of degree n" },
      { name: "Euler's Theorem (Composite f(u) = g)", eq: "x\\frac{\\partial u}{\\partial x} + y\\frac{\\partial u}{\\partial y} = n \\frac{f(u)}{f'(u)}", tip: "Apply when u itself is not homogeneous, e.g. u = sin⁻¹((x²+y²)/(x+y))" },
      { name: "Jacobian of Transformation", important: true, eq: "J = \\frac{\\partial(u, v)}{\\partial(x, y)} = \\begin{vmatrix} u_x & u_y \\\\ v_x & v_y \\end{vmatrix}, \\quad J \\cdot J' = 1", tip: "Functions u, v are functionally dependent iff J = 0" },
      { name: "Maxima & Minima (2-Variable Hessian Test)", important: true, eq: "rt - s^2 > 0 \\implies \\text{Extremum } (r < 0: \\text{Max}, \\; r > 0: \\text{Min})", tip: "Here r = fₓₓ, s = fₓᵧ, t = fᵧᵧ at stationary point; rt − s² < 0 gives Saddle Point" },
      { name: "Lagrange's Method of Undetermined Multipliers", important: true, eq: "F(x,y,z) = f(x,y,z) + \\lambda \\phi(x,y,z), \\quad \\nabla f + \\lambda \\nabla \\phi = 0", tip: "Solve Fₓ = 0, Fᵧ = 0, F_z = 0 together with constraint φ(x, y, z) = 0" },
      { name: "Gradient & Directional Derivative", eq: "\\nabla \\phi = \\hat{i}\\frac{\\partial \\phi}{\\partial x} + \\hat{j}\\frac{\\partial \\phi}{\\partial y} + \\hat{k}\\frac{\\partial \\phi}{\\partial z}, \\quad D_{\\hat{u}}\\phi = \\nabla \\phi \\cdot \\hat{u}", tip: "Maximum rate of change = |∇φ| along unit normal n̂ = ∇φ/|∇φ|" },
      { name: "Divergence & Curl of Vector Field", eq: "\\nabla \\cdot \\mathbf{F} = \\frac{\\partial F_1}{\\partial x} + \\frac{\\partial F_2}{\\partial y} + \\frac{\\partial F_3}{\\partial z}, \\quad \\nabla \\times \\mathbf{F} = \\begin{vmatrix} \\hat{i} & \\hat{j} & \\hat{k} \\\\ \\partial_x & \\partial_y & \\partial_z \\\\ F_1 & F_2 & F_3 \\end{vmatrix}", tip: "Solenoidal iff ∇·F = 0; Irrotational iff ∇×F = 0" },
      { name: "Fundamental Vector Identities", eq: "\\nabla \\times (\\nabla \\phi) = 0, \\quad \\nabla \\cdot (\\nabla \\times \\mathbf{F}) = 0, \\quad \\nabla^2 \\phi = \\nabla \\cdot (\\nabla \\phi)", tip: "∇²φ = 0 is Laplace's Equation" }
    ],
    4: [
      { name: "Geometric & p-Series Convergence", eq: "\\sum_{n=1}^\\infty \\frac{1}{n^p} \\text{ converges iff } p > 1 \\text{ (diverges for } p \\le 1\\text{)}", tip: "Geometric series ∑ rⁿ converges iff |r| < 1 with sum a/(1 − r)" },
      { name: "D'Alembert's Ratio Test", important: true, eq: "L = \\lim_{n \\to \\infty} \\left|\\frac{u_{n+1}}{u_n}\\right|: \\; L < 1 \\text{ Conv.}, \\; L > 1 \\text{ Div.}", tip: "If L = 1, test fails — switch to Raabe's or Comparison test" },
      { name: "Cauchy's nth Root Test", eq: "L = \\lim_{n \\to \\infty} (u_n)^{1/n}: \\; L < 1 \\text{ Conv.}, \\; L > 1 \\text{ Div.}", tip: "Ideal when uₙ contains n-th powers like ((n+1)/2n)ⁿ" },
      { name: "Raabe's Test (Higher Ratio Test)", eq: "L = \\lim_{n \\to \\infty} n\\left(\\frac{u_n}{u_{n+1}} - 1\\right): \\; L > 1 \\text{ Conv.}, \\; L < 1 \\text{ Div.}", tip: "Used when D'Alembert's Ratio Test gives L = 1" },
      { name: "Leibnitz Alternating Series Test", eq: "\\sum (-1)^{n-1} u_n \\text{ converges if } u_{n+1} \\le u_n \\text{ and } \\lim_{n\\to\\infty} u_n = 0", tip: "Absolutely convergent if ∑|uₙ| converges; conditionally convergent otherwise" },
      { name: "Fourier Series on (-π, π)", important: true, eq: "f(x) = \\frac{a_0}{2} + \\sum_{n=1}^\\infty \\left(a_n \\cos nx + b_n \\sin nx\\right)", tip: "Dirichlet conditions: f(x) is periodic, single-valued, piecewise continuous" },
      { name: "Euler's Fourier Coefficients (-π, π)", important: true, eq: "a_n = \\frac{1}{\\pi}\\int_{-\\pi}^{\\pi} f(x)\\cos nx\\,dx, \\quad b_n = \\frac{1}{\\pi}\\int_{-\\pi}^{\\pi} f(x)\\sin nx\\,dx", tip: "a₀ = (1/π) ∫₋π^π f(x) dx; Even function ⇒ bₙ = 0; Odd function ⇒ a₀ = aₙ = 0" },
      { name: "Fourier Series on Arbitrary Interval (-L, L)", eq: "f(x) = \\frac{a_0}{2} + \\sum_{n=1}^\\infty \\left(a_n \\cos\\frac{n\\pi x}{L} + b_n \\sin\\frac{n\\pi x}{L}\\right)", tip: "aₙ = (1/L) ∫₋L^L f(x)cos(nπx/L)dx; bₙ = (1/L) ∫₋L^L f(x)sin(nπx/L)dx" },
      { name: "Parseval's Identity", important: true, eq: "\\frac{1}{L}\\int_{-L}^{L} [f(x)]^2\\,dx = \\frac{a_0^2}{2} + \\sum_{n=1}^\\infty (a_n^2 + b_n^2)", tip: "Used to prove infinite series sums like ∑ 1/n² = π²/6 or ∑ 1/n⁴ = π⁴/90" }
    ]
  },

  beee: {
    1: [
      { name: "Ohm's Law & Electrical Power", eq: "V = I \\cdot R, \\quad P = V I = I^2 R = \\frac{V^2}{R}", tip: "Practical source terminal voltage: V_L = Vₛ − I_L·Rₛ" },
      { name: "Kirchhoff's Current & Voltage Laws", eq: "\\sum_{k=1}^n I_k = 0 \\text{ (KCL)}, \\quad \\sum_{k=1}^n V_k = 0 \\text{ (KVL)}", tip: "KCL = Conservation of Charge; KVL = Conservation of Energy" },
      { name: "Voltage & Current Divider Rules", eq: "V_1 = V\\frac{R_1}{R_1 + R_2}, \\quad I_1 = I\\frac{R_2}{R_1 + R_2}", tip: "Current divides inversely to branch resistances" },
      { name: "Delta to Star (Δ → Y) & Star to Delta (Y → Δ)", eq: "R_A = \\frac{R_{AB}R_{CA}}{R_{AB}+R_{BC}+R_{CA}}, \\quad R_{AB} = R_A + R_B + \\frac{R_A R_B}{R_C}", tip: "For 3 equal resistors R_Y = R_Δ / 3" },
      { name: "Thevenin's & Norton's Theorems", important: true, eq: "I_N = I_{sc} = \\frac{V_{th}}{R_{th}}, \\quad R_N = R_{th}, \\quad I_L = \\frac{V_{th}}{R_{th} + R_L}", tip: "Deactivate independent sources: V → Short, I → Open" },
      { name: "Maximum Power Transfer Theorem (DC)", important: true, eq: "P_{\\max} = \\frac{V_{th}^2}{4 R_{th}} \\quad (\\text{at } R_L = R_{th}, \\; \\eta = 50\\%)", tip: "Half the power is dissipated inside Rₜₕ at maximum transfer" },
      { name: "AC Sinusoid RMS, Average & Factors", important: true, eq: "V_{rms} = \\frac{V_m}{\\sqrt{2}} \\approx 0.707 V_m, \\quad V_{avg} = \\frac{2V_m}{\\pi} \\approx 0.637 V_m", tip: "Form Factor = Vᵣₘₛ/Vₐᵥg = 1.11; Peak Factor = Vₘ/Vᵣₘₛ = 1.414" },
      { name: "Series RLC Impedance & Power Triangle", eq: "Z = \\sqrt{R^2 + (X_L - X_C)^2}, \\quad P = VI\\cos\\phi, \\; Q = VI\\sin\\phi, \\; S = VI", tip: "Power Factor cos φ = R/Z = P/S; X_L = 2πfL, X_C = 1/(2πfC)" },
      { name: "Series RLC Resonance, Q-Factor & Bandwidth", important: true, eq: "f_r = \\frac{1}{2\\pi\\sqrt{LC}}, \\quad Q = \\frac{1}{R}\\sqrt{\\frac{L}{C}}, \\quad \\text{BW} = \\frac{f_r}{Q} = \\frac{R}{2\\pi L}", tip: "At resonance: X_L = X_C, Z = R (min), I = V/R (max), PF = 1" },
      { name: "3-Phase Star & Delta Line/Phase Relations", eq: "\\text{Star: } V_L = \\sqrt{3}V_{ph},\\; I_L = I_{ph}; \\quad \\text{Delta: } V_L = V_{ph},\\; I_L = \\sqrt{3}I_{ph}", tip: "Total 3-phase active power P = √3 V_L I_L cos φ" }
    ],
    2: [
      { name: "MMF, Reluctance & Magnetic Ohm's Law", eq: "\\mathcal{F} = N I, \\quad \\mathcal{R} = \\frac{l}{\\mu_0 \\mu_r A}, \\quad \\Phi = \\frac{\\mathcal{F}}{\\mathcal{R}}", tip: "μ₀ = 4π × 10⁻⁷ H/m; Total reluctance in series = ∑(lᵢ / μ₀μᵣᵢAᵢ)" },
      { name: "Magnetic Flux Density & Field Intensity", eq: "B = \\frac{\\Phi}{A} = \\mu_0 \\mu_r H, \\quad H = \\frac{NI}{l}", tip: "Units: B in Tesla (Wb/m²), H in A-turns/m, Φ in Weber" },
      { name: "Single-Phase Transformer EMF Equation", important: true, eq: "E_1 = 4.44 f N_1 \\Phi_m, \\quad E_2 = 4.44 f N_2 \\Phi_m", tip: "Φₘ = Bₘ × A_net; E₁/N₁ = E₂/N₂ = 4.44 f Φₘ (EMF per turn)" },
      { name: "Transformer Turns Ratio & Impedance Referral", eq: "K = \\frac{N_2}{N_1} = \\frac{E_2}{E_1} = \\frac{I_1}{I_2}, \\quad R_{01} = R_1 + \\frac{R_2}{K^2}, \\quad X_{01} = X_1 + \\frac{X_2}{K^2}", tip: "Equivalent impedance referred to secondary: Z₀₂ = K² Z₀₁" },
      { name: "Transformer Efficiency & Max Efficiency", important: true, eq: "\\eta = \\frac{x \\cdot S \\cos\\phi}{x \\cdot S \\cos\\phi + P_i + x^2 P_{cu}}, \\quad x_{\\max} = \\sqrt{\\frac{P_i}{P_{cu(FL)}}}", tip: "Max efficiency occurs when Iron Loss Pᵢ = Copper Loss x²P_cu" },
      { name: "Transformer Voltage Regulation", eq: "\\%\\text{Reg} = \\frac{I_2(R_{02}\\cos\\phi \\pm X_{02}\\sin\\phi)}{E_2} \\times 100\\%", tip: "Use (+) for lagging PF and (−) for leading PF" },
      { name: "DC Machine EMF & Armature Torque", important: true, eq: "E_b = \\frac{\\Phi Z N P}{60 A}, \\quad T_a = 0.159\\,\\Phi Z I_a \\frac{P}{A}", tip: "Lap winding: A = P; Wave winding: A = 2; V = E_b + I_a R_a (Motor)" },
      { name: "3-Phase Induction Motor Speed & Slip", important: true, eq: "N_s = \\frac{120 f}{P}, \\quad s = \\frac{N_s - N_r}{N_s}, \\quad f_r = s \\cdot f", tip: "Nᵣ = Nₛ(1 − s); at standstill s = 1, at no-load s ≈ 0" }
    ],
    3: [
      { name: "Mass Action Law & Conductivity", important: true, eq: "n \\cdot p = n_i^2, \\quad \\sigma = q(n\\mu_n + p\\mu_p)", tip: "For N-type: n ≈ N_d, p = nᵢ²/N_d; for P-type: p ≈ N_a, n = nᵢ²/N_a" },
      { name: "Shockley Diode Equation & Thermal Voltage", important: true, eq: "I_D = I_0\\left(e^{V_D / \\eta V_T} - 1\\right), \\quad V_T = \\frac{kT}{q} \\approx 26\\text{ mV (at } 300\\text{ K)}", tip: "η = 1 (Ge), η = 2 (Si at low current); Vγ ≈ 0.7 V (Si), 0.3 V (Ge)" },
      { name: "Diode Static & Dynamic Resistance", eq: "R_{DC} = \\frac{V_D}{I_D}, \\quad r_d = \\frac{\\eta V_T}{I_D}", tip: "Reverse saturation current I₀ roughly doubles for every 10°C rise" },
      { name: "Half-Wave Rectifier Parameters", eq: "I_{dc} = \\frac{I_m}{\\pi}, \\quad I_{rms} = \\frac{I_m}{2}, \\quad \\gamma = 1.21, \\quad \\eta_{\\max} = 40.6\\%", tip: "Peak Inverse Voltage (PIV) = Vₘ; ripple frequency = f_in" },
      { name: "Full-Wave & Bridge Rectifier Parameters", important: true, eq: "I_{dc} = \\frac{2I_m}{\\pi}, \\quad I_{rms} = \\frac{I_m}{\\sqrt{2}}, \\quad \\gamma = 0.482, \\quad \\eta_{\\max} = 81.2\\%", tip: "Center-tap PIV = 2Vₘ; Bridge PIV = Vₘ; ripple frequency = 2f_in" },
      { name: "Zener Voltage Regulator Design", eq: "I_Z = I_S - I_L, \\quad I_S = \\frac{V_{in} - V_Z}{R_S}, \\quad P_Z = V_Z I_Z", tip: "Maintain I_Z(min) ≤ I_Z ≤ I_Z(max) for proper regulation" },
      { name: "BJT Current Gains α, β & Terminal Currents", important: true, eq: "I_E = I_B + I_C, \\quad \\beta = \\frac{\\alpha}{1 - \\alpha}, \\quad \\alpha = \\frac{\\beta}{1 + \\beta}", tip: "I_C = β·I_B + (1+β)·I_CBO; Saturation check: I_B > I_C(sat)/β" }
    ],
    4: [
      { name: "Base-r to Decimal Conversion", eq: "N_{10} = \\sum_{i=-k}^{m} d_i \\cdot r^i", tip: "Binary (r=2), Octal (r=8, 3-bit groups), Hexadecimal (r=16, 4-bit groups)" },
      { name: "1's & 2's Complement Representation", eq: "\\text{2's Comp}(N) = \\text{1's Comp}(N) + 1 = 2^n - N", tip: "n-bit signed 2's complement range: −2^(n−1) to +(2^(n−1) − 1)" },
      { name: "BCD & Excess-3 Code", eq: "\\text{Excess-3} = \\text{8421 BCD} + 0011_2", tip: "If 4-bit BCD sum > 9 or Carry = 1, add 0110 (+6) for correction" },
      { name: "Boolean Algebra Core Laws", eq: "A + \\bar{A} = 1, \\; A\\cdot\\bar{A} = 0, \\; A + AB = A, \\; A + \\bar{A}B = A + B", tip: "Consensus Theorem: AB + ĀC + BC = AB + ĀC" },
      { name: "De Morgan's Theorems", important: true, eq: "\\overline{A + B} = \\bar{A} \\cdot \\bar{B}, \\quad \\overline{A \\cdot B} = \\bar{A} + \\bar{B}", tip: "Break the bar, change the sign (OR ↔ AND)" },
      { name: "XOR, XNOR & Universal Gates", important: true, eq: "A \\oplus B = A\\bar{B} + \\bar{A}B, \\quad A \\odot B = AB + \\bar{A}\\bar{B}", tip: "XOR requires 4 NAND gates (or 5 NOR gates); NAND & NOR are universal" },
      { name: "Canonical SOP & POS Minterm-Maxterm", eq: "\\sum m(\\text{indices}) = \\prod M(\\text{complement indices})", tip: "n-variable K-map has 2ⁿ cells; group sizes must be powers of 2 (1,2,4,8,16)" }
    ]
  },

  physics: {
    1: [
      { name: "Optical Path & Phase Difference", eq: "\\delta = \\frac{2\\pi}{\\lambda}\\Delta, \\quad \\Delta_{\\text{opt}} = \\mu \\cdot t", tip: "Constructive: Δ = nλ; Destructive: Δ = (2n − 1)λ/2" },
      { name: "Thin Film Interference (Reflected Light)", important: true, eq: "2\\mu t \\cos r = n\\lambda \\text{ (Minima)}, \\quad 2\\mu t \\cos r = (2n-1)\\frac{\\lambda}{2} \\text{ (Maxima)}", tip: "Stokes' λ/2 phase reversal occurs upon reflection from denser medium" },
      { name: "Wedge-Shaped Film Fringe Width", eq: "\\beta = \\frac{\\lambda}{2\\mu\\theta}", tip: "θ is wedge angle in radians; fringes are equally spaced straight lines" },
      { name: "Newton's Rings (Dark & Bright Diameters)", important: true, eq: "D_n^2 = 4n\\lambda R \\text{ (Dark)}, \\quad D_n^2 = 2(2n-1)\\lambda R \\text{ (Bright)}", tip: "Wavelength: λ = (D²_{n+p} − D²_n) / (4pR); Liquid RI: μ = D²_air / D²_liquid" },
      { name: "Fraunhofer Single-Slit Diffraction", important: true, eq: "a\\sin\\theta = m\\lambda \\text{ (Minima)}, \\quad \\text{Central Max Width} = \\frac{2\\lambda D}{a}", tip: "Secondary maxima at a sin θ ≈ (2m + 1)λ/2" },
      { name: "Diffraction Grating & Dispersive Power", important: true, eq: "(a + b)\\sin\\theta = n\\lambda, \\quad \\frac{d\\theta}{d\\lambda} = \\frac{n}{(a+b)\\cos\\theta}", tip: "Grating element e = a + b = 1/N (lines per cm); max order n_max ≤ (a+b)/λ" },
      { name: "Rayleigh Criterion & Grating Resolving Power", eq: "R = \\frac{\\lambda}{d\\lambda} = n \\cdot N", tip: "N = total illuminated rulings on the grating; n = order of spectrum" }
    ],
    2: [
      { name: "Maxwell I (Gauss's Law in Electrostatics)", important: true, eq: "\\nabla \\cdot \\mathbf{E} = \\frac{\\rho}{\\varepsilon_0} \\iff \\oint \\mathbf{E}\\cdot d\\mathbf{A} = \\frac{Q_{\\text{enc}}}{\\varepsilon_0}", tip: "ε₀ = 8.854 × 10⁻¹² F/m" },
      { name: "Maxwell II (Gauss's Law in Magnetism)", important: true, eq: "\\nabla \\cdot \\mathbf{B} = 0 \\iff \\oint \\mathbf{B}\\cdot d\\mathbf{A} = 0", tip: "No isolated magnetic monopoles exist; B-lines always form closed loops" },
      { name: "Maxwell III (Faraday's Law of Induction)", important: true, eq: "\\nabla \\times \\mathbf{E} = -\\frac{\\partial \\mathbf{B}}{\\partial t} \\iff \\oint \\mathbf{E}\\cdot d\\mathbf{l} = -\\frac{d\\Phi_B}{dt}", tip: "Time-varying magnetic field creates circulating electric field" },
      { name: "Maxwell IV (Ampère–Maxwell Law)", important: true, eq: "\\nabla \\times \\mathbf{B} = \\mu_0\\mathbf{J} + \\mu_0\\varepsilon_0\\frac{\\partial \\mathbf{E}}{\\partial t}, \\quad \\mathbf{J}_d = \\varepsilon_0\\frac{\\partial \\mathbf{E}}{\\partial t}", tip: "J_d is Maxwell's displacement current density" },
      { name: "EM Wave Velocity & Impedance in Free Space", eq: "c = \\frac{1}{\\sqrt{\\mu_0\\varepsilon_0}} \\approx 3\\times 10^8\\text{ m/s}, \\quad Z_0 = \\frac{E_0}{H_0} = \\sqrt{\\frac{\\mu_0}{\\varepsilon_0}} \\approx 377\\,\\Omega", tip: "In dielectric medium: v = c / √(μᵣεᵣ) = c / n" },
      { name: "Poynting Vector & Average Intensity", eq: "\\mathbf{S} = \\frac{1}{\\mu_0}(\\mathbf{E} \\times \\mathbf{B}), \\quad \\langle S \\rangle = \\frac{1}{2}c\\varepsilon_0 E_0^2", tip: "Represents electromagnetic power flow per unit area (W/m²)" },
      { name: "Conductor Skin Depth (Penetration Depth)", important: true, eq: "\\delta = \\sqrt{\\frac{2}{\\omega\\mu\\sigma}} = \\frac{1}{\\sqrt{\\pi f \\mu \\sigma}}", tip: "Depth where EM wave amplitude drops to 1/e (≈ 36.8%)" }
    ],
    3: [
      { name: "de Broglie Matter Wave Wavelength", important: true, eq: "\\lambda = \\frac{h}{p} = \\frac{h}{mv} = \\frac{h}{\\sqrt{2mE}} = \\frac{12.27}{\\sqrt{V}}\\text{ \\AA (for electrons)}", tip: "h = 6.626 × 10⁻³⁴ J·s; phase velocity v_p = c²/v_g" },
      { name: "Heisenberg's Uncertainty Principle", important: true, eq: "\\Delta x \\cdot \\Delta p_x \\ge \\frac{\\hbar}{2}, \\quad \\Delta E \\cdot \\Delta t \\ge \\frac{\\hbar}{2}, \\quad \\hbar = \\frac{h}{2\\pi}", tip: "Proves electrons cannot exist inside the atomic nucleus" },
      { name: "Schrödinger Wave Equations", important: true, eq: "i\\hbar\\frac{\\partial\\Psi}{\\partial t} = \\left(-\\frac{\\hbar^2}{2m}\\nabla^2 + V\\right)\\Psi, \\quad \\frac{d^2\\psi}{dx^2} + \\frac{2m}{\\hbar^2}(E - V)\\psi = 0", tip: "Born probability density: P(x) = |ψ(x)|²; Normalization: ∫|ψ|² dx = 1" },
      { name: "Particle in 1D Infinite Potential Well", important: true, eq: "E_n = \\frac{n^2 h^2}{8mL^2} = n^2 E_1, \\quad \\psi_n(x) = \\sqrt{\\frac{2}{L}}\\sin\\left(\\frac{n\\pi x}{L}\\right)", tip: "Zero-point energy E₁ = h²/(8mL²) ≠ 0; nodes = n − 1 inside (0, L)" },
      { name: "Compton Scattering Shift", eq: "\\Delta\\lambda = \\lambda' - \\lambda = \\frac{h}{m_e c}(1 - \\cos\\phi)", tip: "Compton wavelength λ_c = h/(mₑc) = 0.02426 Å; max shift at φ = 180°" }
    ],
    4: [
      { name: "Boltzmann Thermal Equilibrium Ratio", eq: "\\frac{N_2}{N_1} = e^{-(E_2 - E_1)/(k_B T)}", tip: "Population inversion requires non-equilibrium pumping so N₂ > N₁" },
      { name: "Einstein A & B Coefficients Relation", important: true, eq: "\\frac{A_{21}}{B_{21}} = \\frac{8\\pi h \\nu^3}{c^3}, \\quad B_{12} = B_{21}", tip: "Spontaneous/Stimulated ratio = e^(hν/k_B T) − 1" },
      { name: "Laser Photon Energy & Wavelength", eq: "\\Delta E = E_2 - E_1 = h\\nu = \\frac{hc}{\\lambda}", tip: "hc ≈ 12400 eV·Å" },
      { name: "Optical Fiber Acceptance Angle & NA", important: true, eq: "\\text{NA} = n_0\\sin\\theta_a = \\sqrt{n_1^2 - n_2^2} \\approx n_1\\sqrt{2\\Delta}", tip: "n₁ = core RI, n₂ = cladding RI (n₁ > n₂); Δ = (n₁ − n₂)/n₁" },
      { name: "Critical Angle & Total Internal Reflection", eq: "\\sin\\theta_c = \\frac{n_2}{n_1}", tip: "Light stays guided in core when core–cladding incidence angle θ > θ_c" },
      { name: "V-Number & Number of Guided Modes", important: true, eq: "V = \\frac{2\\pi a}{\\lambda}\\text{NA}, \\quad M \\approx \\frac{V^2}{2} \\text{ (Step-Index)}", tip: "Single-mode condition: V < 2.405; Graded-index modes M ≈ V²/4" }
    ]
  },

  c: {
    1: [
      { name: "Operator Precedence & Associativity", eq: "\\text{Postfix } ()\\;[] \\to \\text{Unary } ++\\;-- \\to *,/, \\% \\to +,- \\to =,\\text{comma}", tip: "Short-circuiting: && stops if left is 0; || stops if left is non-zero" },
      { name: "Data Type Range (Signed n-bit)", eq: "[-2^{n-1}, \\; 2^{n-1} - 1], \\quad \\text{Unsigned: } [0, \\; 2^n - 1]", tip: "sizeof(char)=1, sizeof(int)=4, sizeof(float)=4, sizeof(double)=8 bytes (64-bit)" },
      { name: "Bitwise Masking & Toggle Formulas", eq: "\\text{Set bit } k: n \\mid (1 \\ll k), \\quad \\text{Clear: } n \\& \\sim(1 \\ll k), \\quad \\text{Toggle: } n \\oplus (1 \\ll k)", tip: "Power of 2 check: (n > 0) && ((n & (n - 1)) == 0)" },
      { name: "Switch-Case & Ternary Equivalence", eq: "(\\text{cond}) \\; ? \\; \\text{expr}_1 : \\text{expr}_2", tip: "switch requires integer/char constant expressions; omit break causes fall-through" }
    ],
    2: [
      { name: "1D Array Memory Address", eq: "\\text{Addr}(A[i]) = \\text{Base} + i \\times \\text{sizeof}(\\text{type})", tip: "Array name A decays to &A[0] (type T*)" },
      { name: "2D Array Row-Major Address", eq: "\\text{Addr}(A[i][j]) = \\text{Base} + (i \\cdot \\text{Cols} + j) \\times \\text{sizeof}(\\text{type})", tip: "C stores 2D arrays strictly in row-major order" },
      { name: "String Null Terminator & Length", eq: "\\text{sizeof}(\"ABC\") = 4\\text{ bytes}, \\quad \\text{strlen}(\"ABC\") = 3", tip: "Always allocate N + 1 chars to hold '\\0'" },
      { name: "Recursion Base Case & Stack Frame", eq: "T(n) = T(n-1) + O(1) \\text{ (Linear)}, \\quad F(n) = F(n-1) + F(n-2)", tip: "Missing base case causes Stack Overflow" }
    ],
    3: [
      { name: "Pointer Arithmetic & Array Equivalence", important: true, eq: "*(p + i) \\equiv p[i], \\quad \\&p[i] \\equiv (p + i)", tip: "p + k advances memory address by k × sizeof(*p) bytes" },
      { name: "Pointer Subtraction & Size", eq: "p_2 - p_1 = \\frac{\\text{Addr}(p_2) - \\text{Addr}(p_1)}{\\text{sizeof}(\\text{type})}", tip: "All pointers on 64-bit systems occupy 8 bytes regardless of target type" },
      { name: "Dynamic Memory Allocation (Heap)", important: true, eq: "\\text{malloc}(n\\cdot s), \\quad \\text{calloc}(n, s), \\quad \\text{realloc}(p, n_{\\text{new}}\\cdot s)", tip: "calloc zero-initializes; always call free(p); p = NULL; to prevent dangling pointers" },
      { name: "Structure vs. Union Memory Size", eq: "\\text{sizeof}(\\text{struct}) \\ge \\sum \\text{sizeof}(\\text{members}), \\quad \\text{sizeof}(\\text{union}) = \\max(\\text{sizeof}(\\text{members}))", tip: "Struct includes alignment padding; Union shares one memory block across members" }
    ],
    4: [
      { name: "File I/O Stream Modes", eq: "\\text{fopen}(\\text{path}, \\text{mode}): \\; \"r\",\\; \"w\",\\; \"a\",\\; \"rb\",\\; \"wb\"", tip: "Always check fp != NULL and call fclose(fp) to flush buffers" },
      { name: "Random File Access Offset", eq: "\\text{fseek}(fp, \\text{offset}, \\text{origin}), \\quad \\text{ftell}(fp), \\quad \\text{rewind}(fp)", tip: "Origins: SEEK_SET (0), SEEK_CUR (1), SEEK_END (2)" },
      { name: "Preprocessor Macro Pitfall", eq: "\\#\\text{define SQR}(x)\\; ((x)*(x))", tip: "Always parenthesize parameters and whole body to avoid precedence bugs" },
      { name: "Command-Line Arguments Signature", eq: "\\text{int main(int argc, char *argv[])}", tip: "argv[0] = program name; argc ≥ 1; argv[argc] == NULL" }
    ]
  },

  dsa: {
    1: [
      { name: "Asymptotic Time Complexity Ordering", eq: "O(1) < O(\\log n) < O(n) < O(n\\log n) < O(n^2) < O(2^n) < O(n!)", tip: "Big-O = upper bound, Ω = lower bound, Θ = tight bound" },
      { name: "1D Array Address (Arbitrary Lower Bound)", eq: "\\text{Loc}(A[i]) = \\text{Base} + (i - \\text{LB}) \\times c", tip: "c = sizeof(element) in bytes" },
      { name: "2D Array Row-Major & Column-Major", important: true, eq: "\\text{Row: } B + [(i-LB_r)N + (j-LB_c)]c, \\quad \\text{Col: } B + [(j-LB_c)M + (i-LB_r)]c", tip: "M = rows, N = columns" },
      { name: "Linear vs. Binary Search Complexity", important: true, eq: "\\text{Linear: } O(n), \\quad \\text{Binary: } T(n) = T(n/2) + O(1) \\implies O(\\log_2 n)", tip: "Binary search requires a sorted random-access array" }
    ],
    2: [
      { name: "Stack Overflow & Underflow", eq: "\\text{Overflow: } \\text{top} == \\text{MAX} - 1, \\quad \\text{Underflow: } \\text{top} == -1", tip: "Push/Pop/Peek all run in O(1) time" },
      { name: "Circular Queue Full & Empty", important: true, eq: "\\text{Full: } (\\text{rear} + 1) \\% N == \\text{front}, \\quad \\text{Empty: } \\text{front} == -1", tip: "Advance index with (idx + 1) % N" },,
      { name: "Infix to Postfix Operator Precedence", eq: "\\wedge\\;(\\text{R}\\to\\text{L}) > *,/\\;(\\text{L}\\to\\text{R}) > +,-\\;(\\text{L}\\to\\text{R})", tip: "Postfix evaluation scans left-to-right using a single operand stack in O(n)" },
      { name: "Linked List Operation Complexities", eq: "\\text{Insert/Delete at Head: } O(1), \\quad \\text{Search/Tail (no tail ptr): } O(n)", tip: "Doubly linked list allows O(1) deletion given node pointer" }
    ],
    3: [
      { name: "Binary Tree Structural Invariants", eq: "N_{\\max} = 2^h - 1, \\quad L = I + 1 \\text{ (Strict Binary Tree)}", tip: "Min height for N nodes = ⌈log₂(N + 1)⌉" },
      { name: "Array Heap Parent & Child Indices", eq: "\\text{Parent}(i) = \\lfloor(i-1)/2\\rfloor, \\; \\text{Left}(i) = 2i+1, \\; \\text{Right}(i) = 2i+2", tip: "0-based indexing; Build-Heap runs in O(n) bottom-up" },
      { name: "AVL Tree Balance Factor & Rotations", eq: "\\text{BF}(v) = h(\\text{left}) - h(\\text{right}) \\in \\{-1, 0, +1\\}", tip: "4 imbalance cases: LL, RR (single rotation), LR, RL (double rotation)" },
      { name: "Graph Edges & Handshaking Lemma", eq: "\\sum_{v \\in V} \\deg(v) = 2|E|, \\quad |E|_{\\max} = \\frac{V(V-1)}{2} \\text{ (Undirected)}", tip: "BFS/DFS time complexity = O(V + E) using adjacency list" }
    ],
    4: [
      { name: "Comparison Sorting Lower Bound", eq: "\\Omega(n \\log n) \\text{ comparisons in worst case}", tip: "Merge Sort & Heap Sort guarantee O(n log n) worst-case time" },
      { name: "QuickSort Recurrence & Cases", important: true, eq: "T_{\\text{avg}}(n) = 2T(n/2) + O(n) = O(n\\log n), \\quad T_{\\text{worst}}(n) = O(n^2)", tip: "Worst case occurs when pivot is always min/max (sorted input)" },,
      { name: "Linear-Time Non-Comparison Sorts", eq: "\\text{Counting: } O(n + k), \\quad \\text{Radix: } O(d(n + b))", tip: "Stable when implemented with prefix sums" },
      { name: "Hashing Load Factor & Probing", eq: "\\alpha = \\frac{n}{m}, \\quad h_i(k) = (h(k) + i) \\bmod m \\text{ (Linear Probing)}", tip: "Double hashing hᵢ(k) = (h₁(k) + i·h₂(k)) mod m eliminates secondary clustering" }
    ]
  },

  aiml: {
    1: [
      { name: "PEAS Agent Specification & Rationality", eq: "\\text{Rationality: } \\arg\\max_{a} \\mathbb{E}[\\text{Performance}(a \\mid \\text{Percepts})]", tip: "PEAS = Performance measure, Environment, Actuators, Sensors" },
      { name: "Uninformed Search Complexities (BFS / DFS)", eq: "\\text{BFS: Time/Space } O(b^d), \\quad \\text{DFS: Time } O(b^m), \\; \\text{Space } O(bm)", tip: "b = branching factor, d = shallowest goal depth, m = max depth" },
      { name: "A* Search Evaluation Function", important: true, eq: "f(n) = g(n) + h(n), \\quad h(n) \\le h^*(n) \\text{ (Admissible)}", tip: "Consistent h(n) ≤ c(n, n') + h(n') guarantees optimal path in graph search" },,
      { name: "Minimax & Alpha-Beta Pruning", eq: "V(s) = \\max_{a} \\min_{s'} V(s'), \\quad \\text{Prune when } \\alpha \\ge \\beta", tip: "Optimal move ordering reduces time complexity from O(bᵐ) to O(b^(m/2))" }
    ],
    2: [
      { name: "Propositional Logic Equivalences", eq: "(P \\to Q) \\equiv (\\neg P \\lor Q), \\quad \\neg(P \\land Q) \\equiv (\\neg P \\lor \\neg Q)", tip: "Modus Ponens: (P ∧ (P → Q)) ⊨ Q; Resolution: (A ∨ B) ∧ (¬B ∨ C) ⊨ (A ∨ C)" },
      { name: "First-Order Logic Quantifier Duality", eq: "\\neg(\\forall x\\, P(x)) \\equiv \\exists x\\, \\neg P(x), \\quad \\neg(\\exists x\\, P(x)) \\equiv \\forall x\\, \\neg P(x)", tip: "Skolemization eliminates existential quantifiers ∃ before CNF resolution" },
      { name: "Bayes' Theorem & Conditional Independence", important: true, eq: "P(H \\mid E) = \\frac{P(E \\mid H) \\cdot P(H)}{P(E)}", tip: "Naive Bayes assumes P(x₁,...,xₙ | C) = ∏ P(xᵢ | C)" },,
      { name: "Bayesian Network Joint Distribution", eq: "P(X_1, \\dots, X_n) = \\prod_{i=1}^n P(X_i \\mid \\text{Parents}(X_i))", tip: "Exploits conditional independence to compactly factorize joint probabilities" }
    ],
    3: [
      { name: "Linear Regression & Normal Equation", eq: "\\hat{y} = w^T x + b, \\quad \\theta = (X^T X)^{-1} X^T y", tip: "MSE Loss: J(θ) = (1/m) ∑(ŷᵢ − yᵢ)²" },
      { name: "Gradient Descent Weight Update", important: true, eq: "\\theta_{t+1} = \\theta_t - \\eta \\nabla_\\theta J(\\theta_t)", tip: "η = learning rate; too large diverges, too small converges slowly" },
      { name: "Logistic Regression & Binary Cross-Entropy", eq: "\\sigma(z) = \\frac{1}{1 + e^{-z}}, \\quad \\mathcal{L} = -\\left[y\\log\\hat{y} + (1-y)\\log(1-\\hat{y})\\right]", tip: "Outputs probability in (0, 1)" },
      { name: "Decision Tree Entropy & Information Gain", important: true, eq: "H(S) = -\\sum_{c} p_c \\log_2 p_c, \\quad \\text{IG}(S, A) = H(S) - \\sum_v \\frac{|S_v|}{|S|}H(S_v)", tip: "Gini Impurity: Gini(S) = 1 − ∑ p_c²" },
      { name: "SVM Margin & K-Means Objective", eq: "\\text{Margin} = \\frac{2}{\\|w\\|}, \\quad J_{\\text{K-Means}} = \\sum_{k=1}^K \\sum_{x_i \\in C_k} \\|x_i - \\mu_k\\|^2", tip: "SVM maximizes margin 2/‖w‖ subject to yᵢ(w·xᵢ + b) ≥ 1" }
    ],
    4: [
      { name: "Artificial Neuron & Backpropagation", eq: "y = \\phi\\left(\\sum_{i=1}^n w_i x_i + b\\right), \\quad \\delta_j = \\frac{\\partial L}{\\partial z_j} = \\left(\\sum_k \\delta_k w_{kj}\\right)\\phi'(z_j)", tip: "ReLU(z) = max(0, z) prevents vanishing gradients in deep networks" },
      { name: "Confusion Matrix Metrics", eq: "\\text{Prec} = \\frac{TP}{TP + FP}, \\; \\text{Rec} = \\frac{TP}{TP + FN}, \\; F_1 = \\frac{2\\cdot\\text{Prec}\\cdot\\text{Rec}}{\\text{Prec}+\\text{Rec}}", tip: "Accuracy = (TP + TN) / (TP + TN + FP + FN)" },
      { name: "Bias–Variance Decomposition", eq: "\\text{Total Error} = \\text{Bias}^2 + \\text{Variance} + \\text{Irreducible Noise}", tip: "High Bias = Underfitting; High Variance = Overfitting (fix with regularization)" },
      { name: "Bellman Optimality & Q-Learning Update", eq: "Q(s,a) \\leftarrow Q(s,a) + \\alpha\\left[r + \\gamma \\max_{a'} Q(s',a') - Q(s,a)\\right]", tip: "α = learning rate, γ ∈ [0, 1) = discount factor" }
    ]
  },

  python: {
    1: [
      { name: "Operator Precedence & Division Types", eq: "** > \\sim,+,- \\text{ (unary)} > *,/,//,\\% > +,- > \\text{rel} > \\text{not} > \\text{and} > \\text{or}", tip: "/ returns float (5/2 = 2.5); // returns floor int (5//2 = 2, -5//2 = -3)" },
      { name: "Sequence Slicing & Negative Indexing", eq: "\\text{seq}[\\text{start} : \\text{stop} : \\text{step}], \\quad \\text{seq}[::-1] \\text{ reverses}", tip: "start is inclusive, stop is exclusive; out-of-range slices do not raise IndexError" },
      { name: "Mutable vs. Immutable Types", eq: "\\text{Immutable: int, float, str, tuple} \\;\\mid\\; \\text{Mutable: list, dict, set}", tip: "a is b checks object identity (id(a) == id(b)); a == b checks value equality" }
    ],
    2: [
      { name: "List & Dictionary Comprehensions", eq: "[f(x) \\text{ for } x \\text{ in } S \\text{ if } P(x)], \\quad \\{k: v \\text{ for } k,v \\text{ in } \\text{items}\\}", tip: "Generator expression (f(x) for x in S) uses O(1) lazy memory" },
      { name: "Set Algebra Operations", eq: "A \\mid B \\text{ (Union)}, \\; A \\& B \\text{ (Inter)}, \\; A - B \\text{ (Diff)}, \\; A \\oplus B \\text{ (SymDiff)}", tip: "Set & Dict membership (x in S) runs in O(1) average time via hashing" },
      { name: "Dictionary Lookup & Safe Access", eq: "d.\\text{get}(k, \\text{default}), \\quad \\text{Avg: } O(1), \\; \\text{Worst: } O(n)", tip: "d.get() avoids KeyError when key k is absent" }
    ],
    3: [
      { name: "Function Parameters (*args, **kwargs)", eq: "\\text{def fn(pos, *args, kw=1, **kwargs):}", tip: "*args collects extra positional args into a tuple; **kwargs collects keyword args into a dict" },
      { name: "Lambda, Map, Filter & Reduce", eq: "\\lambda x: \\text{expr}, \\quad \\text{map}(f, S), \\quad \\text{filter}(p, S)", tip: "LEGB Scope resolution order: Local → Enclosing → Global → Built-in" },
      { name: "Recursion & Memoization", eq: "@\\text{functools.lru\\_cache(None)} \\;\\implies\\; O(2^n) \\to O(n)", tip: "Python default recursion limit is 1000 (sys.getrecursionlimit())" }
    ],
    4: [
      { name: "OOP Inheritance & MRO", eq: "\\text{class Child(Parent): } \\; \\text{super().\\_\\_init\\_\\_()}", tip: "Python uses C3 Linearization for Method Resolution Order (Class.__mro__)" },
      { name: "Exception Handling Flow", eq: "\\text{try} \\to \\text{except} \\to \\text{else (if no err)} \\to \\text{finally (always)}", tip: "finally executes even if try/except contains a return statement" },
      { name: "Context Manager File I/O", eq: "\\text{with open(path, mode) as f: } \\; \\text{data = f.read()}", tip: "Automatically closes file handle even when exceptions occur" }
    ]
  },

  webTech: {
    1: [
      { name: "URL Anatomy & Default Ports", eq: "\\text{scheme://host:port/path?query=val\\#fragment}", tip: "HTTP = port 80, HTTPS = port 443, FTP = 21, SSH = 22" },
      { name: "HTTP Request Methods & Idempotency", eq: "\\text{GET, PUT, DELETE (Idempotent)} \\;\\mid\\; \\text{POST (Non-idempotent)}", tip: "GET sends params in URL; POST sends payload in HTTP request body" },
      { name: "HTTP Status Code Taxonomy", eq: "1\\text{xx Info},\\; 2\\text{xx OK},\\; 3\\text{xx Redirect},\\; 4\\text{xx Client},\\; 5\\text{xx Server}", tip: "200 OK, 301 Moved, 401 Unauthorized, 403 Forbidden, 404 Not Found, 500 Internal Error" },
      { name: "Critical Rendering Path Pipeline", eq: "\\text{HTML} \\to \\text{DOM} + \\text{CSSOM} \\to \\text{Render Tree} \\to \\text{Layout} \\to \\text{Paint}", tip: "defer/async on <script> prevents parser blocking" }
    ],
    2: [
      { name: "HTML5 Document Skeleton", eq: "\\text{<!DOCTYPE html><html><head>...</head><body>...</body></html>}", tip: "Always include <meta charset=\"UTF-8\"> and viewport meta for mobile scaling" },
      { name: "Semantic Table Structure & Spanning", eq: "\\text{colspan}=c \\text{ (horizontal merge)}, \\quad \\text{rowspan}=r \\text{ (vertical merge)}", tip: "Use <thead>, <tbody>, <th scope=\"col|row\"> for accessibility" },
      { name: "Hyperlink Security & Relative Paths", eq: "\\text{target=\"\\_blank\" rel=\"noopener noreferrer\"}", tip: "../ moves up one directory; #id jumps to fragment anchor" },
      { name: "HTML5 Form Validation Attributes", eq: "\\text{required, pattern=\"regex\", min, max, type=\"email|number|date\"}", tip: "Always pair client-side validation with server-side validation" }
    ],
    3: [
      { name: "Web Storage API Capacity & Lifetime", eq: "\\text{localStorage (persistent)} \\;\\mid\\; \\text{sessionStorage (tab)} \\;\\mid\\; \\text{Cookie (4 KB)}", tip: "Web Storage holds ~5–10 MB per origin and uses JSON.stringify / JSON.parse" },
      { name: "Canvas 2D Coordinate & Path Pipeline", eq: "\\text{ctx.beginPath()} \\to \\text{moveTo/lineTo/arc} \\to \\text{stroke()/fill()}", tip: "Origin (0, 0) is top-left; default canvas size is 300 × 150 px" },
      { name: "Canvas vs. SVG Scaling", eq: "\\text{Canvas: Raster (Immediate Mode)} \\;\\mid\\; \\text{SVG: Vector DOM (Retained Mode)}", tip: "SVG stays crisp at any zoom and supports CSS/JS event listeners per shape" },
      { name: "HTML5 Semantic & Media Elements", eq: "<\\text{header}>, <\\text{nav}>, <\\text{main}>, <\\text{article}>, <\\text{video controls}>", tip: "Autoplay requires muted attribute in modern browsers" }
    ],
    4: [
      { name: "CSS Specificity Tuple (a, b, c, d)", important: true, eq: "\\text{Inline }(1,0,0,0) > \\text{ID }(0,1,0,0) > \\text{Class/Attr }(0,0,1,0) > \\text{Tag }(0,0,0,1)", tip: "Higher tuple wins left-to-right; equal specificity uses last declared rule" },
      { name: "CSS Box Model Total Dimensions", important: true, eq: "\\text{content-box: } W_{\\text{total}} = W + 2(P + B + M), \\quad \\text{border-box: } W_{\\text{inner}} = W - 2(P + B)", tip: "box-sizing: border-box prevents padding/border from overflowing containers" },
      { name: "Responsive Units & Media Queries", eq: "1\\text{vw} = 1\\%\\text{ viewport width}, \\quad 1\\text{rem} = \\text{root html font-size}", tip: "@media (max-width: 768px) targets tablet/mobile breakpoints" },
      { name: "Positioning & Stacking Context", eq: "\\text{static} \\to \\text{relative} \\to \\text{absolute (nearest positioned ancestor)} \\to \\text{fixed/sticky}", tip: "z-index only applies to positioned elements or flex/grid children" },
      { name: "Flexbox & Grid Alignment Axes", eq: "\\text{justify-content (main axis)}, \\quad \\text{align-items (cross axis)}", tip: "display: flex; flex-wrap: wrap; prevents overflow on narrow mobile screens" }
    ]
  },

  bcac: {
    1: [
      { name: "Flowchart ANSI/ISO Symbols", important: true, eq: "\\text{Oval (Start/Stop)} \\to \\text{Parallelogram (I/O)} \\to \\text{Rect (Process)} \\to \\text{Diamond (Branch)}", tip: "Diamond always has 1 entry and 2 labeled exits (Yes/No or True/False)" },
      { name: "5-Segment C Memory Layout", important: true, eq: "\\text{Low Addr: Text} < \\text{Init Data} < \\text{BSS (0)} < \\text{Heap} \\uparrow \\dots \\downarrow \\text{Stack :High Addr}", tip: "Globals/statics stay in Data/BSS; malloc() uses Heap; locals/frames use Stack" },
      { name: "Storage Classes Matrix", important: true, eq: "\\text{auto (Stack, garbage)} \\mid \\text{register (CPU, no \\&)} \\mid \\text{static (Data, 0)} \\mid \\text{extern (Global, 0)}", tip: "static keeps its value between calls; register cannot take address &x" },
      { name: "Operator Precedence & Associativity", eq: "\\text{() [] (L-R)} > \\text{! ++ (R-L)} > \\text{* / \\% (L-R)} > \\text{+ - (L-R)} > \\text{< <= > >=} > \\text{== !=} > \\text{\\&\\&} > \\text{||} > \\text{?: = (R-L)}", tip: "Assignment (=, +=) and unary (!, sizeof) associate Right-to-Left" },
      { name: "Implicit vs Explicit Type Conversion", eq: "\\text{char} \\to \\text{int} \\to \\text{long} \\to \\text{float} \\to \\text{double}, \\qquad \\text{Cast: } (\\text{float})a / b", tip: "Cast BEFORE division ((float)5/2 = 2.5), not after ((float)(5/2) = 2.0)" }
    ],
    2: [
      { name: "Decision Control Syntax (if-else / switch)", important: true, eq: "\\text{if (cond) \\{...\\} else \\{...\\}} \\;\\mid\\; \\text{switch(int/char) \\{ case k: ... break; default: ... \\}}", tip: "Omission of break causes case fall-through; floats are illegal in switch" },
      { name: "Entry vs Exit-Controlled Loops", important: true, eq: "\\text{for / while: } \\ge 0 \\text{ runs (pre-check)} \\;\\mid\\; \\text{do-while: } \\ge 1 \\text{ run (post-check;)}", tip: "Always put trailing semicolon after while(cond); in do-while loops" },
      { name: "Jump Statements (break / continue / goto)", eq: "\\text{break (exit loop)} \\;\\mid\\; \\text{continue (next iter)} \\;\\mid\\; \\text{goto label (exit nested loops)}", tip: "In while loops, update loop counter BEFORE continue to avoid infinite loops" },
      { name: "Call by Value vs Call by Reference", important: true, eq: "\\text{Value: } f(x) \\to \\text{copy (safe)} \\;\\mid\\; \\text{Ref: } f(\\&x) \\to \\text{void } f(\\text{int } *p) \\{\\text{mutates } *p\\}", tip: "Use pointers (&x / *p) when a function must modify caller variables" },
      { name: "Recursion Contract", eq: "\\text{Base Case (halt)} + \\text{Recursive Step (smaller subproblem)} \\implies \\text{Stack Frames}", tip: "Missing base case triggers infinite recursion and Stack Overflow" }
    ],
    3: [
      { name: "1D & 2D Array Row-Major Addressing", important: true, eq: "\\text{Addr}(A[i]) = B + i \\cdot w, \\qquad \\text{Addr}(M[i][j]) = B + (i \\cdot C + j) \\cdot w", tip: "C arrays are 0-indexed and stored strictly row-by-row (C = total columns)" },
      { name: "Searching & Sorting Complexities", important: true, eq: "\\text{Linear: } O(n) \\;\\mid\\; \\text{Binary (sorted): } O(\\log_2 n) \\;\\mid\\; \\text{Bubble/Selection: } O(n^2)", tip: "Binary search midpoint mid = low + (high - low) / 2 avoids overflow" },
      { name: "C String Null Terminator & <string.h>", important: true, eq: "\\text{Size} \\ge \\text{strlen}(s) + 1 \\text{ (includes } \\backslash 0\\text{)}, \\quad \\text{strlen, strcpy, strcat, strcmp}", tip: "strcmp(s1, s2) returns 0 if equal, <0 if s1 < s2, >0 if s1 > s2" },
      { name: "Preprocessor Inclusion & Parameterized Macros", important: true, eq: "\\#\\text{include } <\\text{sys.h}> \\mid \"\\text{local.h}\", \\qquad \\#\\text{define SQ}(x)\\; ((x)*(x))", tip: "Wrap every parameter and entire macro body in parentheses; zero space before (" }
    ],
    4: [
      { name: "Pointer Arithmetic & Scaled Offset", important: true, eq: "p + k \\equiv \\text{Addr}(p) + k \\times \\text{sizeof}(*p), \\qquad a[i] \\equiv *(a + i)", tip: "Void pointers (void *) must be cast like *(int *)vp before dereferencing" },
      { name: "8 Special Pointer Categories", important: true, eq: "\\text{NULL, Void, Wild (uninit), Dangling (freed), Function (*fp)(), Near(2B), Far(4B), Huge(4B)}", tip: "Avoid wild/dangling pointers: initialize to NULL and set ptr = NULL; after free()" },
      { name: "Structures vs Unions Memory Rule", important: true, eq: "\\text{sizeof(struct)} \\ge \\sum \\text{fields (padded)}, \\qquad \\text{sizeof(union)} = \\max(\\text{field sizes})", tip: "Use dot (s.id) for struct variable, arrow (p->id) for pointer to struct" },
      { name: "Heap Dynamic Memory Allocation (<stdlib.h>)", important: true, eq: "\\text{malloc}(n \\cdot s) \\text{ [garbage]} \\;\\mid\\; \\text{calloc}(n, s) \\text{ [zeroed]} \\;\\mid\\; \\text{realloc}(p, n') \\;\\mid\\; \\text{free}(p)", tip: "Always check if (p == NULL), use tmp = realloc(p, ...), and set p = NULL after free(p)" }
    ]
  },

  bcacf: {
    1: [
      { name: "Block Diagram of Computer Architecture", important: true, eq: "\\text{Input} \\to [\\text{CPU (CU + ALU + Reg)} \\leftrightarrow \\text{Primary Memory}] \\to \\text{Output}", tip: "CU fetches/decodes/coordinates; ALU runs arithmetic (+,-,*,/) & logic (<,>,==)" },
      { name: "5 Computer Generations Hardware Progression", important: true, eq: "\\text{Vacuum Tubes (1)} \\to \\text{Transistors (2)} \\to \\text{ICs (3)} \\to \\text{Microprocessors (4)} \\to \\text{AI/Quantum (5)}", tip: "Memory speed rises Registers > Cache (SRAM) > Main RAM (DRAM) > SSD > HDD > Tape" },
      { name: "Cache Hit Ratio & Average Access Time", important: true, eq: "h = \\frac{\\text{Hits}}{\\text{Hits} + \\text{Misses}}, \\qquad T_{\\text{avg}} = h\\,T_{\\text{cache}} + (1 - h)(T_{\\text{cache}} + T_{\\text{ram}})", tip: "Temporal locality = reuse soon; Spatial locality = adjacent memory addresses" },
      { name: "Optical & Storage Capacities + 3-2-1 Cloud Rule", eq: "\\text{CD: } 700\\text{ MB} \\;\\mid\\; \\text{DVD: } 4.7\\text{ GB (SL)} / 8.5\\text{ GB (DL)}, \\quad \\text{3 Copies, 2 Media, 1 Cloud}", tip: "OneDrive with Copilot & Google Drive enable Known Folder Sync + AI summaries" }
    ],
    2: [
      { name: "Resistive vs Capacitive Touch Screens", important: true, eq: "\\text{Resistive: Pressure sheets (Gloves/Stylus)} \\;\\mid\\; \\text{Capacitive: Electrostatic ITO (Multi-Touch)}", tip: "Other pointing/modern inputs: Mouse, Trackball, Joystick, Stylus, Alexa/Siri Voice, IR Gestures" },
      { name: "Impact vs Non-Impact Printers & Plotters", important: true, eq: "\\text{Dot Matrix (Pins/Carbon)} \\;\\mid\\; \\text{Inkjet (Droplets)} \\;\\mid\\; \\text{Laser (Drum + Toner + Fuser)}", tip: "Plotters (Drum/Flatbed) draw continuous vector CAD sheets; AI Projectors auto-focus/keystone" },
      { name: "OCR vs OMR vs MICR vs Barcode", important: true, eq: "\\text{OCR (Editable Text)} \\;\\mid\\; \\text{OMR (Exam Bubbles)} \\;\\mid\\; \\text{MICR (Cheque Iron Ink)} \\;\\mid\\; \\text{Barcode (POS SKU)}", tip: "MICR works even through stamps/folds; RFID/EMV Chip cards resist magstripe cloning" }
    ],
    3: [
      { name: "Windows File Deletion & Shortcuts", important: true, eq: "\\text{Del} \\to \\text{Recycle Bin (Recoverable)} \\;\\mid\\; \\text{Shift+Del / USB} \\to \\text{Permanent Unlink}", tip: "Win+E opens This PC; Win+Shift+S opens Snipping Tool; Control Panel configures system" },
      { name: "MS Office File Extensions & M365 SaaS", important: true, eq: "\\text{Word (.docx)} \\;\\mid\\; \\text{Excel (.xlsx)} \\;\\mid\\; \\text{PowerPoint (.pptx)} \\;\\mid\\; \\text{Access (.accdb)}", tip: "Microsoft 365 includes 1 TB OneDrive, AutoSave, real-time co-authoring & Copilot" },
      { name: "MS Word Essential Hot Keys", important: true, eq: "\\text{Ctrl+S (Save), F12 (Save As), Ctrl+H (Replace), F7 (Spell), Shift+F7 (Thesaurus)}", tip: "Ctrl+J Justifies; Ctrl+= Subscript; Ctrl+Shift++ Superscript" },
      { name: "Mail Merge & Macros Workflow", important: true, eq: "\\text{Main Document (<<Fields>>)} + \\text{Data Source (Excel)} \\implies \\text{Merged Output}", tip: "Macros automate repetitive tasks (.docm); Grammarly polishes grammar, tone & clarity" }
    ],
    4: [
      { name: "Excel Cell Referencing Modes (F4 Toggle)", important: true, eq: "\\text{Relative: } A1 \\;\\mid\\; \\text{Absolute: } \\$A\\$1 \\;\\mid\\; \\text{Mixed: } \\$A1 \\text{ or } A\\$1", tip: "Every Excel formula starts with '='; lock tax/GST cells with $A$1 before AutoFill" },
      { name: "High-Yield Excel Functions", important: true, eq: "=\\text{SUM}(r),\\; =\\text{AVERAGE}(r),\\; =\\text{MAX/MIN}(r),\\; =\\text{IF}(c, t, f),\\; =\\text{VLOOKUP}(k, tbl, col, 0)", tip: "Use Freeze Panes for scrolling headers, Data Validation for input bounds, Copilot for AI analysis" },
      { name: "PowerPoint Shortcuts, Master Slide & Views", important: true, eq: "\\text{Ctrl+M (New Slide)} \\;\\mid\\; \\text{F5 (Start Show)} \\;\\mid\\; \\text{Shift+F5 (Current Slide)}", tip: "Slide Master applies logo/fonts globally; Views: Normal, Slide Sorter, Notes, Reading, Slide Show" },
      { name: "AI Presentation Tools & Print Handouts", eq: "\\text{Copilot (Doc} \\to \\text{Slides)} \\;\\mid\\; \\text{Canva Magic Design} \\;\\mid\\; \\text{Speaker Coach (Pacing/Fillers)}", tip: "3 Slides per Page Handout prints lined note-taking space beside thumbnails" }
    ]
  },

  bcade: {
    1: [
      { name: "Number Codes & Binary ↔ Gray", important: true, eq: "G_n = B_n,\\; G_i = B_{i+1} \\oplus B_i \\quad\\mid\\quad \\text{Excess-3} = \\text{BCD} + 0011", tip: "8421 BCD uses 4 bits/digit (0–9); Gray differs by 1 bit per step; ASCII=7b, EBCDIC=8b IBM" },
      { name: "Complement Subtraction Rules (A − B)", important: true, eq: "(r-1)\\text{'s: Add end carry } 1 \\;\\mid\\; r\\text{'s: Discard end carry } 1 \\;\\mid\\; \\text{Carry}=0 \\implies -\\text{Comp}(\\text{Sum})", tip: "2's Complement = 1's Comp + 1 (unique zero 0000); 10's = 9's + 1" },
      { name: "Boolean Laws & Consensus Theorem", important: true, eq: "A + AB = A, \\quad A + \\overline{A}B = A + B, \\quad AB + \\overline{A}C + BC = AB + \\overline{A}C", tip: "Duality Principle swaps + ↔ · and 0 ↔ 1 without complementing literals" },
      { name: "De Morgan's Two Theorems", important: true, eq: "\\overline{A + B} = \\overline{A} \\cdot \\overline{B}, \\qquad \\overline{A \\cdot B} = \\overline{A} + \\overline{B}", tip: "'Break the bar, flip the operator' — proves NAND & NOR universality" }
    ],
    2: [
      { name: "Universal Gates (NAND & NOR Counts)", important: true, eq: "\\text{NOT (1)},\\; \\text{Same-Type (2)},\\; \\text{Opposite-Type (3)},\\; \\text{XOR (4 NANDs)}", tip: "XOR: A⊕B = A'B + AB' (1 when odd/different); XNOR: AB + A'B' (Equality)" },
      { name: "Half/Full Adder & Subtractor Equations", important: true, eq: "\\text{HA: } S=A\\oplus B,\\; C=AB \\quad\\mid\\quad \\text{HS: } D=A\\oplus B,\\; B_{\\text{out}}=\\overline{A}B", tip: "Full Adder: S = A⊕B⊕Cin, Cout = AB + Cin(A⊕B); FS: Bout = A'B + Bin(A⊕B)'" },
      { name: "Canonical SOP / POS & Minterm/Maxterm Bridge", important: true, eq: "\\overline{m_i} = M_i, \\qquad F = \\sum m(\\text{1-rows}) = \\prod M(\\text{0-rows})", tip: "Minterm writes normal for 1, bar for 0; Maxterm writes normal for 0, bar for 1" },
      { name: "Karnaugh Map Reduction & Don't Cares", important: true, eq: "\\text{Pair (2)} \\to -1\\text{ var},\\; \\text{Quad (4)} \\to -2\\text{ vars},\\; \\text{Octet (8)} \\to -3\\text{ vars}", tip: "Gray order 00, 01, 11, 10; include Don't Cares (d) ONLY to form larger power-of-2 loops" }
    ],
    3: [
      { name: "MUX, DEMUX, Decoder & Encoder Sizing", important: true, eq: "\\text{MUX: } 2^n \\to 1 \\text{ (n sel)} \\;\\mid\\; \\text{DEMUX: } 1 \\to 2^n \\;\\mid\\; \\text{BCD-Dec: } 4 \\to 10", tip: "4:1 MUX generates any 3-variable function cleanly; Priority Encoder resolves ties" },
      { name: "Digital IC Characteristics & Figure of Merit", important: true, eq: "N_{MH} = V_{OH} - V_{IH}, \\quad N_{ML} = V_{IL} - V_{OL}, \\quad \\text{SPP} = t_p \\times P_D\\; (\\text{pJ})", tip: "CMOS beats TTL in lower static power (<0.01 mW), higher Fan-Out (50+), and Noise Margin" },
      { name: "Flip-Flop Characteristic Equations", important: true, eq: "\\text{D: } Q^+=D \\;\\mid\\; \\text{T: } Q^+=T\\oplus Q \\;\\mid\\; \\text{JK: } Q^+=J\\overline{Q} + \\overline{K}Q", tip: "JK turns RS (1,1) invalid into Toggle; Master-Slave (CLK / CLK') eliminates Race-Around" },
      { name: "Clock Waveforms & Timing", eq: "T = T_{\\text{on}} + T_{\\text{off}}, \\quad f = \\frac{1}{T}, \\quad \\text{Duty Cycle} = \\frac{T_{\\text{on}}}{T} \\times 100\\%", tip: "Latches are level-triggered; Flip-Flops are edge-triggered (respect t_su and t_h)" }
    ],
    4: [
      { name: "4 Shift Register Modes & Clocks (n Bits)", important: true, eq: "\\text{SISO: } 2n-1 \\;\\mid\\; \\text{SIPO: } n \\;\\mid\\; \\text{PISO: } n \\;\\mid\\; \\text{PIPO: } 1\\text{ clock}", tip: "SISO acts as delay (n·T); Left shift multiplies by 2; Right shift divides by 2" },
      { name: "MOD-N Counter & Ripple Max Frequency", important: true, eq: "2^n \\ge N, \\quad f_{\\text{out}} = \\frac{f_{\\text{clk}}}{N}, \\quad f_{\\max,\\text{ripple}} = \\frac{1}{n \\cdot t_p}", tip: "Wire 1-bits of state N into NAND → CLR' to reset Async MOD-N counter cleanly" },
      { name: "Up/Down Ripple & Sync Clocking", important: true, eq: "\\text{Neg-Edge Up: } Q \\to \\text{CLK}, \\quad \\text{Down: } \\overline{Q} \\to \\text{CLK}, \\quad \\text{Up/Down: } MQ + \\overline{M}\\,\\overline{Q}", tip: "Synchronous counters clock all FFs together, avoiding cumulative ripple lag" },
      { name: "Ring Counter vs Johnson Counter", important: true, eq: "\\text{Ring: } Q_{\\text{last}} \\to D_0 \\;(\\text{MOD-}n) \\;\\mid\\; \\text{Johnson: } \\overline{Q_{\\text{last}}} \\to D_0 \\;(\\text{MOD-}2n)", tip: "Johnson self-starts cleanly from 0000 and doubles states compared to Ring" }
    ]
  },

  bcait: {
    1: [
      { name: "5 Core Components of IT System", important: true, eq: "\\text{IT} = \\text{Hardware} + \\text{Software} + \\text{Data} + \\text{Networks} + \\text{People \\& SOPs}", tip: "Data (raw facts) becomes Information once processed with meaningful context" },
      { name: "Internet vs Intranet vs Extranet", important: true, eq: "\\text{Internet (Public)} \\;\\mid\\; \\text{Intranet (Internal VPN)} \\;\\mid\\; \\text{Extranet (Partner Portal)}", tip: "Tier 1 global fiber -> Tier 2 regional -> Tier 3 consumer ISP" },
      { name: "Networks & Mesh Cabling Formula", important: true, eq: "\\text{PAN} < \\text{LAN} < \\text{MAN} < \\text{WAN}, \\qquad \\text{Full Mesh Links} = \\frac{n(n - 1)}{2}", tip: "Topologies: Bus, Star (modern LAN), Ring, Mesh, Tree, Hybrid" }
    ],
    2: [
      { name: "Search Engine 3-Stage Pipeline & Operators", important: true, eq: "\\text{Crawl (Spiders)} \\to \\text{Inverted Index} \\to \\text{Rank (PageRank + HTTPS)}", tip: "Operators: \"exact phrase\", -exclude, OR, site:edu, filetype:pdf" },
      { name: "URL Anatomy & DNS Hierarchy", important: true, eq: "\\text{scheme://host:port/path?query\\#fragment}, \\qquad \\text{DNS: Root} \\to \\text{TLD} \\to \\text{Auth IP}", tip: "IPv4 = 32-bit decimal (0..255); IPv6 = 128-bit hex" },
      { name: "Modems & Core TCP/IP Protocol Ports", important: true, eq: "\\text{Telnet (23)} \\;\\mid\\; \\text{FTP (20/21)} \\;\\mid\\; \\text{HTTP (80)} \\;\\mid\\; \\text{HTTPS (443)} \\;\\mid\\; \\text{DNS (53)}", tip: "4 TCP/IP Layers: Link -> Internet (IP) -> Transport (TCP/UDP) -> Application" }
    ],
    3: [
      { name: "E-Mail Delivery Chain & Header Privacy", important: true, eq: "\\text{Sender MUA} \\xrightarrow{\\text{SMTP}} \\text{MTA} \\xrightarrow{\\text{MX}} \\text{MDA} \\xrightarrow{\\text{IMAP/POP3}} \\text{Receiver MUA}", tip: "Always put bulk students in Bcc (hidden) rather than Cc (publicly visible)" },
      { name: "MIME Base64 & Mail Protocols", important: true, eq: "\\text{SMTP (25/587 Push)} \\;\\mid\\; \\text{POP3 (110/995 Local)} \\;\\mid\\; \\text{IMAP (143/993 Sync)}", tip: "MIME encodes PDFs/images (+33% Base64 size); Secure Mail = STARTTLS + PGP + SPF/DKIM" },
      { name: "Online Groups Taxonomy", eq: "\\text{Newsgroups (NNTP Pull)} \\;\\mid\\; \\text{Mailing Lists (Inbox Push)} \\;\\mid\\; \\text{Chat (Live Sync)}", tip: "Newsgroups keep personal Inbox clean; Chat Rooms run synchronously" }
    ],
    4: [
      { name: "CIA Triad + Auth & Attacks", important: true, eq: "\\text{CIA} = \\text{Confidentiality} + \\text{Integrity} + \\text{Availability} \\; (+ \\text{Auth, Non-Repudiation})", tip: "Passive = Eavesdropping; Active = MITM/DoS/Replay; Worm spreads without human click" },
      { name: "Symmetric vs Asymmetric & Digital Signature", important: true, eq: "\\text{AES (1 Shared Key)} \\;\\mid\\; \\text{RSA (Pub Encrypt, Priv Decrypt)} \\;\\mid\\; \\text{Sign} = E_{\\text{Priv}}(\\text{Hash})", tip: "HTTPS = TLS Asymmetric handshake + fast AES session key + Digital Certificate" },
      { name: "Firewalls vs IDS/IPS Defense", important: true, eq: "\\text{Firewall (Preventive Port/IP/State)} + \\text{IDS/IPS (Detective Packet Payload Alert/Drop)}", tip: "NIDS inspects LAN traffic; HIDS audits server logs; Anomaly IDS catches 0-day attacks" }
    ]
  },
  bcaeng: {
    1: [
      { name: "8 Parts of Speech Roles", important: true, eq: "\\text{Noun/Pronoun (Entity)} + \\text{Verb (Action)} + \\text{Adj/Adv (Modifiers)} + \\text{Prep/Conj (Links)}", tip: "Context dictates role: 'fast' can act as Noun, Verb, Adjective, or Adverb" },
      { name: "Subject-Verb & Proximity Rule", important: true, eq: "\\text{Each/Neither/One + Singular Verb}; \\quad \\text{Either } A \\text{ or } B \\rightarrow \\text{Match Nearest } B", tip: "'as well as / along with' matches the FIRST subject; 'the number of' takes Singular" },
      { name: "Pronoun Sequence (2-3-1 vs 1-2-3)", important: false, eq: "\\text{Positive Act: } (2, 3, 1)\\;\\text{You, He, and I} \\quad | \\quad \\text{Fault/Blame: } (1, 2, 3)\\;\\text{I, You, and He}", tip: "After prepositions like 'between / except', always use Objective Case (you and me)" },
      { name: "Correlative & Latin Comparative Rules", important: true, eq: "\\text{Hardly...when} \\quad | \\quad \\text{No sooner...than} \\quad | \\quad \\text{Senior/Inferior/Prefer} + \\text{to}", tip: "Never use 'than' with prefer/superior, and never add 'not' inside an Unless clause" },
      { name: "Uncountable Nouns & Modifier Fixes", important: false, eq: "\\text{No plural -s: Advice, Information, Luggage, Evidence} \\quad | \\quad \\text{Parallelism & Non-Dangling}", tip: "Subject right after a leading '-ing' participle phrase must be the actual doer" }
    ],
    2: [
      { name: "Core Latin Legal Maxims", important: true, eq: "\\text{Ab initio (From start)} \\;|\\; \\text{Bona fide (Good faith)} \\;|\\; \\text{Prima facie (At first sight)}", tip: "Contrast Mala fide (bad faith) and Ultra vires (beyond legal power)" },
      { name: "Court Doctrine Phrases", important: true, eq: "\\text{Sub judice (Under trial)} \\;|\\; \\text{Suo motu (On own motion)} \\;|\\; \\text{Locus standi (Right to sue)}", tip: "Caveat emptor = Let the buyer beware; Habeas corpus = Produce the detained person" },
      { name: "High-Yield Legal Substitutes", important: true, eq: "\\text{Perjury (False oath)} \\;|\\; \\text{Affidavit (Sworn statement)} \\;|\\; \\text{Amnesty / Extradition / Plaintiff}", tip: "Ratio decidendi = binding legal rule of judgment; Obiter dicta = non-binding remark" },
      { name: "Homophones vs Homonyms", important: true, eq: "\\text{Homophone: Same Sound (Cite/Site/Sight)} \\quad \\text{vs} \\quad \\text{Homonym: Same Form + Sound (Suit/Fine/Bar)}", tip: "Council = committee, Counsel = advocate/advice; Waive = drop claim, Wave = gesture" },
      { name: "Words Often Confused Pairs", important: false, eq: "\\text{Affect (V) vs Effect (N)} \\;|\\; \\text{Advise (V) vs Advice (N)} \\;|\\; \\text{Judicial vs Judicious}", tip: "Stationary = motionless; Stationery = paper & Envelopes; Persecute vs Prosecute" }
    ],
    3: [
      { name: "4 Principles of Paragraph Writing", important: true, eq: "\\text{Paragraph} = \\text{Topic Sentence} + \\text{Unity} + \\text{Coherence (Transitions)} + \\text{Order \\& Variety}", tip: "Organize logically using Chronological, Spatial, or Climactic order" },
      { name: "9-Part Full-Block Official Letter", important: true, eq: "\\text{Sender} \\rightarrow \\text{Date} \\rightarrow \\text{Receiver} \\rightarrow \\text{Subject} \\rightarrow \\text{Salutation} \\rightarrow \\text{Body} \\rightarrow \\text{Close} \\rightarrow \\text{Sign} \\rightarrow \\text{Encl}", tip: "Flush-left open punctuation; use 'Yours faithfully' (unnamed) or 'Yours sincerely' (named)" },
      { name: "Professional E-Mail Protocol", important: true, eq: "\\text{Clear Subject} + \\text{To / Cc (Visible) / Bcc (Hidden)} + \\text{Concise 80-150 Words} + \\text{PDF Mention}", tip: "Avoid ALL CAPS, SMS slang (pls/thx), vague subjects, and apostrophe in 'Yours'" }
    ],
    4: [
      { name: "Active Reading Strategy Matrix", important: true, eq: "\\text{Skimming (Gist/Title)} + \\text{Scanning (Exact Facts)} + \\text{Intensive (Inference \\& Tone)}", tip: "Preview questions first (30s); match exact Part of Speech in Vocabulary questions" },
      { name: "Précis Word Count & Voice Formula", important: true, eq: "\\text{Précis Length} = \\frac{N}{3} \\;(\\pm 5 \\text{ words}) \\quad | \\quad \\text{Title} + \\text{1 Paragraph} + \\text{3rd Person} + \\text{Past Indirect}", tip: "Cut examples, anecdotes, quotes & personal views; write strictly in your own words" }
    ]
  },
  bcauhv: {
    1: [
      { name: "Value + Skill Holistic Competence", important: true, eq: "\\text{Values (What is worth doing)} + \\text{Skills (How to do)} = \\text{Humane Conduct}", tip: "Skills without right understanding create stress and ecological harm" },
      { name: "Dual Self-Exploration Verification", important: true, eq: "\\text{Proposal} \\xrightarrow{\\text{Natural Acceptance}} \\text{Inner Check} \\xrightarrow{\\text{Experiential Validation}} \\text{Mutual Happiness/Prosperity}", tip: "Never assume blindly or reject hastily; verify inside + live in behavior" },
      { name: "Human Priority Triad vs Animal Consciousness", important: true, eq: "\\text{1. Right Understanding} \\rightarrow \\text{2. Relationship} \\rightarrow \\text{3. Physical Facility (Correct Priority)}", tip: "Neglecting 1 & 2 turns humans toward Animal Consciousness (endless greed)" },
      { name: "Four Levels of Living in Harmony", important: false, eq: "\\text{Level 1 (Self)} \\rightarrow \\text{Level 2 (Family)} \\rightarrow \\text{Level 3 (Society)} \\rightarrow \\text{Level 4 (Nature \\& Existence)}", tip: "Continuous Happiness = sustained harmony across all four interconnected levels" }
    ],
    2: [
      { name: "Human Being Dual Co-Existence", important: true, eq: "\\text{Human Being} = \\text{Sentient Self ('I')} + \\text{Material Body (Instrument)}", tip: "'I' needs continuous qualitative Happiness; Body needs temporary quantitative Facilities" },
      { name: "Activities Inside 'I' (Imagination)", important: true, eq: "\\text{Harmony in 'I'} \\iff \\text{Desiring, Thinking, Selecting} \\leftarrow \\text{Right Understanding}", tip: "Guided by Preconditioning/Sensation alone produces inner conflict & anxiety" },
      { name: "Sanyam Cause -> Swasthya Effect", important: true, eq: "\\text{Sanyam (Responsibility for Body)} \\implies \\text{Swasthya (Organ Harmony + Obeys 'I')}", tip: "3 Programs: Nurturing (Aahar/Vihar), Protection (Asan/Pranayam), Right Utilization" },
      { name: "Prosperity vs Wealth Accumulation", important: true, eq: "\\text{Prosperity} = \\text{Availability} > \\text{Rightly Assessed Physical Need}", tip: "Without finite need assessment, chasing money leads to Accumulation anxiety" }
    ],
    3: [
      { name: "Justice (Nyaya) & 9 Universal Values", important: true, eq: "\\text{Justice} = \\text{Recognition + Fulfilment + Evaluation} \\implies \\text{Mutual Happiness}", tip: "Foundational: Trust & Respect | Complete Value: Love | Also Care, Guidance, Gratitude..." },
      { name: "Trust Equation: Intention vs Competence", important: true, eq: "\\text{Intention (Natural Acceptance = Always Pure)} \\quad \\neq \\quad \\text{Competence (Skill = Developing)}", tip: "Doubting intention breeds conflict; diagnosing competence gaps inspires patient help" },
      { name: "Respect = Right Evaluation (No Differentiation)", important: true, eq: "\\text{Respect} = \\text{Right Evaluation ('Other is like me in Self')} \\;\\neq\\; \\text{Body/Wealth/Belief Bias}", tip: "Avoid Over-evaluation (flattery), Under-evaluation (insult), and Otherwise-evaluation" },
      { name: "4 Comprehensive Human Goals (Society)", important: true, eq: "\\text{Resolution (Samadhan)} + \\text{Prosperity} + \\text{Fearlessness (Trust)} + \\text{Co-Existence}", tip: "Achieved via 5 Dimensions: Education, Health, Production, Justice, Exchange -> World Family" }
    ],
    4: [
      { name: "Four Orders of Nature & Conformation", important: true, eq: "\\text{1. Material (Constitution)} \\leftrightarrow \\text{2. Bio (Seed)} \\leftrightarrow \\text{3. Animal (Breed)} \\leftrightarrow \\text{4. Human (Sanskar)}", tip: "Only Human Order depends on Education/Values rather than fixed constitution alone" },
      { name: "Existence as Co-Existence (Sah-astitva)", important: true, eq: "\\text{Existence} = \\text{Active Limited Units (Prakriti)} \\;\\text{Submerged in Unlimited Space (Shunya)}", tip: "Nature operates via Recyclability (zero waste) and Self-Regulation (ecological balance)" },
      { name: "3 Professional Ethics Competences (a, b, c)", important: true, eq: "\\text{(a) Universal Order} + \\text{(b) Eco/People-Friendly Systems} + \\text{(c) Holistic Management}", tip: "Engineer/Scientist conduct rejects malware, planned obsolescence, pollution & fraud" }
    ]
  }
};

export function getSubjectKeyFromFlags({ isBEEE, isPhysics, isMath1, isDSA, isC, isBCAC, isBCACF, isBCADE, isBCAIT, isBCAENG, isBCAUHV, isAIML, isPython }) {
  if (isBCAC) return 'bcac';
  if (isBCACF) return 'bcacf';
  if (isBCADE) return 'bcade';
  if (isBCAIT) return 'bcait';
  if (isBCAENG) return 'bcaeng';
  if (isBCAUHV) return 'bcauhv';
  if (isMath1) return 'math1';
  if (isBEEE) return 'beee';
  if (isPhysics) return 'physics';
  if (isDSA) return 'dsa';
  if (isC) return 'c';
  if (isAIML) return 'aiml';
  if (isPython) return 'python';
  return 'webTech';
}
