export default {
  "u1-s1": [
    {
      id: "u1-s1-q1",
      level: "easy",
      marks: "1M",
      q: "What is the internal resistance of an ideal voltage source and an ideal current source?",
      ans: "An **ideal voltage source** has **zero internal series resistance** ($R_s = 0\\,\\Omega$), so its terminal voltage remains constant regardless of load current. An **ideal current source** has **infinite internal parallel (shunt) resistance** ($R_p = \\infty\\,\\Omega$), so its output current remains constant regardless of terminal voltage."
    },
    {
      id: "u1-s1-q2",
      level: "easy",
      marks: "2M",
      q: "Distinguish between active and passive circuit elements with two examples of each.",
      ans: "1. **Active Elements:** Devices capable of supplying continuous electrical energy to a circuit (e.g., DC batteries, ideal/practical voltage and current sources, operational amplifiers).\n2. **Passive Elements:** Devices that absorb, dissipate, or temporarily store electrical energy without generating net power (e.g., resistors, inductors, capacitors)."
    },
    {
      id: "u1-s1-q3",
      level: "easy",
      marks: "2M",
      q: "List the four types of dependent (controlled) sources used in linear circuit modeling.",
      ans: "The four dependent sources (drawn with a diamond symbol) are:\n1. **VCVS:** Voltage-Controlled Voltage Source ($v_s = \\mu v_x$)\n2. **CCVS:** Current-Controlled Voltage Source ($v_s = r i_x$)\n3. **VCCS:** Voltage-Controlled Current Source ($i_s = g v_x$)\n4. **CCCS:** Current-Controlled Current Source ($i_s = \\beta i_x$)"
    },
    {
      id: "u1-s1-q4",
      level: "easy",
      marks: "2M",
      q: "A $15\\text{ V}$ practical voltage source has an internal series resistance $R_s = 0.6\\,\\Omega$. Calculate its terminal voltage $V_L$ when it delivers a load current $I_L = 5\\text{ A}$.",
      ans: "Using the practical voltage source terminal equation:\n1. $V_L = V_s - I_L R_s$\n2. Substitute $V_s = 15\\text{ V}$, $I_L = 5\\text{ A}$, $R_s = 0.6\\,\\Omega$:\n   $$V_L = 15 - (5 \\times 0.6) = 15 - 3 = 12\\text{ V}$$\n**Final Answer:** $V_L = 12\\text{ V}$."
    },
    {
      id: "u1-s1-q5",
      level: "medium",
      marks: "2M",
      q: "Convert a practical voltage source of $30\\text{ V}$ in series with $5\\,\\Omega$ into an equivalent practical current source.",
      ans: "1. Compute the equivalent Norton/current source magnitude:\n   $$I_s = \\frac{V_s}{R_s} = \\frac{30}{5} = 6\\text{ A}$$\n2. Place the same resistance $R_p = R_s = 5\\,\\Omega$ in **parallel** with the $6\\text{ A}$ current source.\n**Final Answer:** A $6\\text{ A}$ current source in parallel with $5\\,\\Omega$."
    },
    {
      id: "u1-s1-q6",
      level: "medium",
      marks: "2M",
      q: "Convert a practical current source of $4\\text{ A}$ in parallel with $12\\,\\Omega$ into an equivalent practical voltage source.",
      ans: "1. Compute the equivalent open-circuit voltage:\n   $$V_s = I_s \\times R_p = 4 \\times 12 = 48\\text{ V}$$\n2. Place the same resistance $R_s = R_p = 12\\,\\Omega$ in **series** with the $48\\text{ V}$ voltage source.\n**Final Answer:** A $48\\text{ V}$ voltage source in series with $12\\,\\Omega$."
    },
    {
      id: "u1-s1-q7",
      level: "medium",
      marks: "4M",
      q: "A practical current source has $I_s = 5\\text{ A}$ and internal shunt resistance $R_p = 20\\,\\Omega$. Find the load current $I_L$ and terminal voltage $V_L$ when connected to a load resistor $R_L = 5\\,\\Omega$.",
      ans: "1. By the Current Divider Rule between $R_p = 20\\,\\Omega$ and $R_L = 5\\,\\Omega$:\n   $$I_L = I_s \\times \\frac{R_p}{R_p + R_L} = 5 \\times \\frac{20}{20 + 5} = 5 \\times \\frac{20}{25} = 4\\text{ A}$$\n2. Terminal voltage across the load:\n   $$V_L = I_L R_L = 4 \\times 5 = 20\\text{ V}$$\n3. Check via $I_L = I_s - V_L / R_p = 5 - 20/20 = 4\\text{ A}$ (Verified).\n**Final Answer:** $I_L = 4\\text{ A}$, $V_L = 20\\text{ V}$."
    },
    {
      id: "u1-s1-q8",
      level: "medium",
      marks: "4M",
      q: "Explain the deactivation rules for independent voltage and current sources when applying network theorems, and state why a practical source retains its internal resistance when deactivated.",
      ans: "1. **Deactivation of Independent Voltage Source:** Set $V_s = 0\\text{ V}$, which corresponds to replacing the ideal source with a **short circuit**. For a practical voltage source, its series internal resistance $R_s$ remains in the circuit.\n2. **Deactivation of Independent Current Source:** Set $I_s = 0\\text{ A}$, which corresponds to replacing the ideal source with an **open circuit**. For a practical current source, its parallel internal resistance $R_p$ remains in the circuit.\n3. **Reason:** Internal resistance is a passive physical property of the source (battery/generator) that still opposes current or provides a shunt path even when the internal EMF/current generation is zeroed."
    },
    {
      id: "u1-s1-q9",
      level: "hard",
      marks: "4M",
      q: "A battery has an open-circuit terminal voltage of $24\\text{ V}$. When connected to a $10\\,\\Omega$ load, the terminal voltage drops to $20\\text{ V}$. Determine (a) the internal resistance $R_s$ of the battery and (b) the short-circuit current $I_{\\text{sc}}$ if the terminals are accidentally shorted.",
      ans: "1. Load current with $R_L = 10\\,\\Omega$ and $V_L = 20\\text{ V}$:\n   $$I_L = \\frac{V_L}{R_L} = \\frac{20}{10} = 2\\text{ A}$$\n2. Using $V_L = V_s - I_L R_s$:\n   $$20 = 24 - (2 \\times R_s) \\implies 2 R_s = 4 \\implies R_s = 2\\,\\Omega$$\n3. Short-circuit current ($R_L = 0$):\n   $$I_{\\text{sc}} = \\frac{V_s}{R_s} = \\frac{24}{2} = 12\\text{ A}$$\n**Final Answer:** (a) $R_s = 2\\,\\Omega$, (b) $I_{\\text{sc}} = 12\\text{ A}$."
    },
    {
      id: "u1-s1-q10",
      level: "hard",
      marks: "6M",
      q: "Two practical sources are connected in parallel across a $6\\,\\Omega$ load: Source 1 is $18\\text{ V}$ in series with $3\\,\\Omega$, and Source 2 is $12\\text{ V}$ in series with $6\\,\\Omega$. Using source transformation, reduce the two sources into a single equivalent voltage source and find the load current $I_L$.",
      ans: "1. **Transform both voltage sources to current sources:**\n   - Source 1: $I_{s1} = \\frac{18}{3} = 6\\text{ A}$ in parallel with $R_1 = 3\\,\\Omega$.\n   - Source 2: $I_{s2} = \\frac{12}{6} = 2\\text{ A}$ in parallel with $R_2 = 6\\,\\Omega$.\n2. **Combine parallel current sources and resistors:**\n   - Total current: $I_{\\text{eq}} = I_{s1} + I_{s2} = 6 + 2 = 8\\text{ A}$.\n   - Equivalent parallel resistance: $R_{\\text{eq}} = 3 \\parallel 6 = \\frac{3 \\times 6}{3 + 6} = 2\\,\\Omega$.\n3. **Transform back to a single voltage source:**\n   - $V_{\\text{eq}} = I_{\\text{eq}} R_{\\text{eq}} = 8 \\times 2 = 16\\text{ V}$ in series with $R_{\\text{eq}} = 2\\,\\Omega$.\n4. **Find Load Current for $R_L = 6\\,\\Omega$:**\n   $$I_L = \\frac{V_{\\text{eq}}}{R_{\\text{eq}} + R_L} = \\frac{16}{2 + 6} = 2\\text{ A}$$\n**Final Answer:** Single equivalent source is $16\\text{ V}$ in series with $2\\,\\Omega$; load current $I_L = 2\\text{ A}$."
    }
  ],

  "u1-s2": [
    {
      id: "u1-s2-q1",
      level: "easy",
      marks: "1M",
      q: "State the fundamental physical conservation laws on which KCL and KVL are based.",
      ans: "- **Kirchhoff's Current Law (KCL):** Based on the **Law of Conservation of Electric Charge** (charge cannot accumulate or vanish at a node).\n- **Kirchhoff's Voltage Law (KVL):** Based on the **Law of Conservation of Electrical Energy** (net work done around any closed path is zero)."
    },
    {
      id: "u1-s2-q2",
      level: "easy",
      marks: "2M",
      q: "Define the terms Node, Branch, Loop, and Mesh in an electrical network.",
      ans: "1. **Node:** A point where two or more circuit elements connect.\n2. **Branch:** A single path containing one or more elements connecting two adjacent nodes.\n3. **Loop:** Any closed conducting path in a network.\n4. **Mesh:** An elementary closed loop that contains no other loops inside it."
    },
    {
      id: "u1-s2-q3",
      level: "easy",
      marks: "2M",
      q: "At a circuit junction, currents $I_1 = 8\\text{ A}$ and $I_2 = 5\\text{ A}$ enter the node, while $I_3 = 4\\text{ A}$, $I_4 = 3\\text{ A}$, and $I_5$ leave the node. Find $I_5$ using KCL.",
      ans: "By KCL, $\\sum I_{\\text{in}} = \\sum I_{\\text{out}}$:\n$$I_1 + I_2 = I_3 + I_4 + I_5$$\n$$8 + 5 = 4 + 3 + I_5 \\implies 13 = 7 + I_5 \\implies I_5 = 6\\text{ A}$$\n**Final Answer:** $I_5 = 6\\text{ A}$ leaving the node."
    },
    {
      id: "u1-s2-q4",
      level: "easy",
      marks: "2M",
      q: "A $24\\text{ V}$ DC source feeds three series resistors $R_1 = 2\\,\\Omega$, $R_2 = 4\\,\\Omega$, and $R_3 = 6\\,\\Omega$. Use KVL and the Voltage Divider Rule to find the circuit current and voltage drop across $R_2$.",
      ans: "1. Total resistance: $R_T = 2 + 4 + 6 = 12\\,\\Omega$.\n2. Applying KVL: $24 - 12I = 0 \\implies I = 2\\text{ A}$.\n3. Voltage across $R_2$ (by Voltage Divider Rule): $V_2 = 24 \\times \\frac{4}{12} = 8\\text{ V}$ (also $I R_2 = 2 \\times 4 = 8\\text{ V}$).\n**Final Answer:** $I = 2\\text{ A}$, $V_2 = 8\\text{ V}$."
    },
    {
      id: "u1-s2-q5",
      level: "medium",
      marks: "2M",
      q: "A total current of $15\\text{ A}$ divides between two parallel resistors $R_1 = 10\\,\\Omega$ and $R_2 = 5\\,\\Omega$. Calculate the branch currents $I_1$ and $I_2$ using the Current Divider Rule.",
      ans: "By the Current Divider Rule:\n1. $I_1 = I_{\\text{total}} \\times \\frac{R_2}{R_1 + R_2} = 15 \\times \\frac{5}{10 + 5} = 15 \\times \\frac{1}{3} = 5\\text{ A}$\n2. $I_2 = I_{\\text{total}} \\times \\frac{R_1}{R_1 + R_2} = 15 \\times \\frac{10}{10 + 5} = 15 \\times \\frac{2}{3} = 10\\text{ A}$\nCheck: $5 + 10 = 15\\text{ A}$.\n**Final Answer:** $I_1 = 5\\text{ A}$, $I_2 = 10\\text{ A}$."
    },
    {
      id: "u1-s2-q6",
      level: "medium",
      marks: "4M",
      q: "A $30\\text{ V}$ source is connected in series with $R_1 = 3\\,\\Omega$ and a parallel combination of $R_2 = 4\\,\\Omega$ and $R_3 = 12\\,\\Omega$. Find the total current and the power dissipated in $R_3$.",
      ans: "1. Equivalent parallel resistance:\n   $$R_{23} = 4 \\parallel 12 = \\frac{4 \\times 12}{4 + 12} = \\frac{48}{16} = 3\\,\\Omega$$\n2. Total resistance & source current:\n   $$R_T = R_1 + R_{23} = 3 + 3 = 6\\,\\Omega, \\quad I = \\frac{30}{6} = 5\\text{ A}$$\n3. Current through $R_3$ (Current Divider):\n   $$I_3 = 5 \\times \\frac{4}{4 + 12} = 5 \\times \\frac{1}{4} = 1.25\\text{ A}$$\n4. Power in $R_3$:\n   $$P_3 = I_3^2 R_3 = (1.25)^2 \\times 12 = 1.5625 \\times 12 = 18.75\\text{ W}$$\n**Final Answer:** Total current $I = 5\\text{ A}$, $P_3 = 18.75\\text{ W}$."
    },
    {
      id: "u1-s2-q7",
      level: "medium",
      marks: "4M",
      q: "State the standard KVL sign convention for voltage sources and resistors when traversing a closed loop clockwise.",
      ans: "1. **Voltage Source:** Moving from $-$ to $+$ terminal is a **voltage rise** ($+V$); moving from $+$ to $-$ terminal is a **voltage drop** ($-V$).\n2. **Resistor:** Moving in the **same direction** as the assumed current is a **voltage drop** ($-IR$); moving **against** the assumed current is a **voltage rise** ($+IR$).\n3. Summing all rises and drops around the closed loop gives $\\sum V = 0$."
    },
    {
      id: "u1-s2-q8",
      level: "medium",
      marks: "4M",
      q: "In a nodal circuit, node A is connected to a $20\\text{ V}$ source via $4\\,\\Omega$, to ground via $6\\,\\Omega$, and to a $12\\text{ V}$ source via $12\\,\\Omega$. Find the node voltage $V_A$ using KCL (Nodal Analysis).",
      ans: "Applying KCL at node A (sum of currents leaving node A = 0):\n$$\\frac{V_A - 20}{4} + \\frac{V_A}{6} + \\frac{V_A - 12}{12} = 0$$\nMultiply through by $12$:\n$$3(V_A - 20) + 2V_A + (V_A - 12) = 0$$\n$$3V_A - 60 + 2V_A + V_A - 12 = 0$$\n$$6V_A = 72 \\implies V_A = 12\\text{ V}$$\n**Final Answer:** $V_A = 12\\text{ V}$."
    },
    {
      id: "u1-s2-q9",
      level: "hard",
      marks: "6M",
      q: "A two-mesh DC network has Mesh 1 with a $10\\text{ V}$ source (pushing clockwise), $R_1 = 2\\,\\Omega$, and shared branch $R_3 = 4\\,\\Omega$. Mesh 2 has shared $R_3 = 4\\,\\Omega$, $R_2 = 6\\,\\Omega$, and an opposing $4\\text{ V}$ source (opposing clockwise $I_2$). Find mesh currents $I_1, I_2$ and the current through $R_3$.",
      ans: "1. **Mesh 1 KVL (clockwise):**\n   $$10 - 2I_1 - 4(I_1 - I_2) = 0 \\implies 6I_1 - 4I_2 = 10 \\implies 3I_1 - 2I_2 = 5 \\quad (1)$$\n2. **Mesh 2 KVL (clockwise):**\n   $$-4(I_2 - I_1) - 6I_2 - 4 = 0 \\implies 4I_1 - 10I_2 = 4 \\implies 2I_1 - 5I_2 = 2 \\quad (2)$$\n3. **Solve (1) and (2):** Multiply (1) by 5 and (2) by 2:\n   $$15I_1 - 10I_2 = 25$$\n   $$4I_1 - 10I_2 = 4$$\n   Subtracting: $11I_1 = 21 \\implies I_1 = \\frac{21}{11} \\approx 1.91\\text{ A}$.\n4. Substitute into (1): $2I_2 = 3(21/11) - 5 = 8/11 \\implies I_2 = \\frac{4}{11} \\approx 0.36\\text{ A}$.\n5. Current through $R_3$ (downward): $I_{R3} = I_1 - I_2 = \\frac{21 - 4}{11} = \\frac{17}{11} \\approx 1.55\\text{ A}$.\n**Final Answer:** $I_1 = 1.91\\text{ A}$, $I_2 = 0.36\\text{ A}$, $I_{R3} = 1.55\\text{ A}$."
    },
    {
      id: "u1-s2-q10",
      level: "hard",
      marks: "6M",
      q: "Using Mesh Analysis, find the current in the $5\\,\\Omega$ middle branch of a bridge-like two-mesh circuit where Mesh 1 has a $25\\text{ V}$ source and $R_1 = 5\\,\\Omega$, Mesh 2 has a $15\\text{ V}$ source (aiding $I_2$ clockwise? No, opposing $I_2$ clockwise) and $R_2 = 5\\,\\Omega$, and the shared branch is $R_3 = 5\\,\\Omega$.",
      ans: "1. **Mesh 1 KVL (clockwise):**\n   $$25 - 5I_1 - 5(I_1 - I_2) = 0 \\implies 10I_1 - 5I_2 = 25 \\implies 2I_1 - I_2 = 5 \\quad (1)$$\n2. **Mesh 2 KVL (clockwise, $15\\text{ V}$ opposing $I_2$):**\n   $$-5(I_2 - I_1) - 5I_2 - 15 = 0 \\implies 5I_1 - 10I_2 = 15 \\implies I_1 - 2I_2 = 3 \\quad (2)$$\n3. From (1), $I_2 = 2I_1 - 5$. Substitute into (2):\n   $$I_1 - 2(2I_1 - 5) = 3 \\implies -3I_1 + 10 = 3 \\implies 3I_1 = 7 \\implies I_1 = \\frac{7}{3} \\approx 2.33\\text{ A}$$\n4. $I_2 = 2(7/3) - 5 = -\\frac{1}{3} \\approx -0.33\\text{ A}$ (meaning $0.33\\text{ A}$ counterclockwise).\n5. Downward current in middle $5\\,\\Omega$ branch: $I_{R3} = I_1 - I_2 = \\frac{7}{3} - (-\\frac{1}{3}) = \\frac{8}{3} \\approx 2.67\\text{ A}$.\n**Final Answer:** $I_{R3} = 2.67\\text{ A}$ downward."
    }
  ],

  "u1-s3": [
    {
      id: "u1-s3-q1",
      level: "easy",
      marks: "2M",
      q: "State the Superposition Theorem and explain why it cannot be used directly to calculate power.",
      ans: "**Statement:** In any linear bilateral network with multiple independent sources, the response (current or voltage) in any branch equals the algebraic sum of the responses caused by each independent source acting alone while all other independent sources are deactivated.\n**Power Limitation:** Superposition applies only to **linear** quantities ($V$ and $I$). Power is quadratic ($P = I^2 R$), so $P_{\\text{total}} \\neq P_1 + P_2$. Total current must be found first."
    },
    {
      id: "u1-s3-q2",
      level: "easy",
      marks: "2M",
      q: "State Thevenin's Theorem and write the formula for load current $I_L$.",
      ans: "**Statement:** Any linear, bilateral two-terminal active DC network can be replaced at terminals A–B by a single equivalent voltage source $V_{\\text{th}}$ (open-circuit voltage $V_{AB(\\text{oc})}$) in series with an equivalent resistance $R_{\\text{th}}$ (resistance looking into A–B with independent sources deactivated).\n**Load Current:**\n$$I_L = \\frac{V_{\\text{th}}}{R_{\\text{th}} + R_L}$$"
    },
    {
      id: "u1-s3-q3",
      level: "easy",
      marks: "2M",
      q: "A network has $V_{\\text{th}} = 16\\text{ V}$ and $R_{\\text{th}} = 4\\,\\Omega$. Find its Norton equivalent ($I_N, R_N$) and the load current for $R_L = 4\\,\\Omega$.",
      ans: "1. Norton current: $I_N = \\frac{V_{\\text{th}}}{R_{\\text{th}}} = \\frac{16}{4} = 4\\text{ A}$.\n2. Norton resistance: $R_N = R_{\\text{th}} = 4\\,\\Omega$ (in parallel with $I_N$).\n3. Load current: $I_L = I_N \\frac{R_N}{R_N + R_L} = 4 \\times \\frac{4}{4 + 4} = 2\\text{ A}$.\n**Final Answer:** $I_N = 4\\text{ A}$, $R_N = 4\\,\\Omega$, $I_L = 2\\text{ A}$."
    },
    {
      id: "u1-s3-q4",
      level: "easy",
      marks: "2M",
      q: "For a Thevenin equivalent circuit with $V_{\\text{th}} = 20\\text{ V}$ and $R_{\\text{th}} = 5\\,\\Omega$, find the load resistance $R_L$ for maximum power transfer, the maximum power $P_{\\max}$, and the efficiency at maximum power.",
      ans: "1. Condition for maximum power: $R_L = R_{\\text{th}} = 5\\,\\Omega$.\n2. Maximum power:\n   $$P_{\\max} = \\frac{V_{\\text{th}}^2}{4 R_{\\text{th}}} = \\frac{20^2}{4 \\times 5} = \\frac{400}{20} = 20\\text{ W}$$\n3. Efficiency at maximum power:\n   $$\\eta = \\frac{R_L}{R_{\\text{th}} + R_L} \\times 100\\% = \\frac{5}{5 + 5} \\times 100\\% = 50\\%$$\n**Final Answer:** $R_L = 5\\,\\Omega$, $P_{\\max} = 20\\text{ W}$, $\\eta = 50\\%$."
    },
    {
      id: "u1-s3-q5",
      level: "medium",
      marks: "4M",
      q: "[Type 1 — Two Voltage Sources] A T-network has left branch $V_1 = 24\\text{ V}$ in series with $R_1 = 6\\,\\Omega$, right branch $V_2 = 12\\text{ V}$ in series with $R_2 = 6\\,\\Omega$, and center resistor $R_3 = 3\\,\\Omega$ connected from the middle junction to ground. Using Superposition Theorem, find the downward current $I$ through $R_3$.",
      ans: "1. **Case 1 ($V_1 = 24\\text{ V}$ active alone, $V_2$ shorted):**\n   $$R_{23} = 6 \\parallel 3 = \\frac{6 \\times 3}{6 + 3} = 2\\,\\Omega \\implies I_{s1} = \\frac{24}{6 + 2} = 3\\text{ A}$$\n   By Current Divider: $I' = 3 \\times \\frac{6}{6 + 3} = 2\\text{ A (downward)}$.\n2. **Case 2 ($V_2 = 12\\text{ V}$ active alone, $V_1$ shorted):**\n   $$R_{13} = 6 \\parallel 3 = 2\\,\\Omega \\implies I_{s2} = \\frac{12}{6 + 2} = 1.5\\text{ A}$$\n   By Current Divider: $I'' = 1.5 \\times \\frac{6}{6 + 3} = 1\\text{ A (downward)}$.\n3. **Total Current:** $I = I' + I'' = 2 + 1 = \\mathbf{3\\text{ A (downward)}}$."
    },
    {
      id: "u1-s3-q5b",
      level: "medium",
      marks: "4M",
      q: "[Type 2 — Mixed Voltage + Current Source] Using Superposition Theorem, find the downward current $I_L$ through $R_L = 6\\,\\Omega$ connected to a node fed by a $24\\text{ V}$ source via $R_1 = 6\\,\\Omega$ and an upward $2\\text{ A}$ current source.",
      ans: "1. **Case 1 ($24\\text{ V}$ active alone, $2\\text{ A}$ open-circuited):**\n   $$I_L' = \\frac{24}{6 + 6} = 2\\text{ A (downward)}$$\n2. **Case 2 ($2\\text{ A}$ active alone, $24\\text{ V}$ short-circuited):**\n   By Current Divider between parallel $6\\,\\Omega$ and $6\\,\\Omega$:\n   $$I_L'' = 2 \\times \\frac{6}{6 + 6} = 1\\text{ A (downward)}$$\n3. **Total Current:**\n   $$I_L = I_L' + I_L'' = 2 + 1 = 3\\text{ A (downward)}$$\n**Final Answer:** $I_L = 3\\text{ A}$."
    },
    {
      id: "u1-s3-q5c",
      level: "hard",
      marks: "6M",
      q: "[Type 3 — Opposing Sources & The Power Trap] A single series loop contains $V_1 = 30\\text{ V}$ (pushing current clockwise), $R_1 = 3\\,\\Omega$, $R_2 = 2\\,\\Omega$, and $V_2 = 10\\text{ V}$ (pushing current counter-clockwise). Using Superposition Theorem, find (a) the net current $I$ in the loop and (b) the true power $P$ dissipated in $R_2$, explaining why $P \\neq P' + P''$.",
      ans: "1. **Case 1 ($V_1 = 30\\text{ V}$ active alone, $V_2$ shorted):** $I' = \\frac{30}{3 + 2} = 6\\text{ A (clockwise)}$.\n2. **Case 2 ($V_2 = 10\\text{ V}$ active alone, $V_1$ shorted):** $I'' = \\frac{10}{3 + 2} = 2\\text{ A (counter-clockwise)}$.\n3. **Net Current (Opposing Directions):** $I = I' - I'' = 6 - 2 = \\mathbf{4\\text{ A (clockwise)}}$.\n4. **True Power in $R_2$:** $P = I^2 R_2 = 4^2 \\times 2 = \\mathbf{32\\text{ W}}$. Adding $P' + P'' = 6^2(2) + 2^2(2) = 80\\text{ W}$ is invalid because power is quadratic ($P \\propto I^2$), not linear."
    },
    {
      id: "u1-s3-q6",
      level: "medium",
      marks: "4M",
      q: "A $30\\text{ V}$ source feeds a series resistor $R_1 = 6\\,\\Omega$ and a shunt resistor $R_2 = 12\\,\\Omega$ across terminals A–B. Find the Thevenin equivalent ($V_{\\text{th}}, R_{\\text{th}}$) across A–B and the current through a $6\\,\\Omega$ load.",
      ans: "1. **Find $V_{\\text{th}}$ (open-circuit voltage across $R_2$):**\n   $$V_{\\text{th}} = 30 \\times \\frac{12}{6 + 12} = 30 \\times \\frac{12}{18} = 20\\text{ V}$$\n2. **Find $R_{\\text{th}}$ (short $30\\text{ V}$ source):**\n   $$R_{\\text{th}} = 6 \\parallel 12 = \\frac{6 \\times 12}{6 + 12} = 4\\,\\Omega$$\n3. **Load current for $R_L = 6\\,\\Omega$:**\n   $$I_L = \\frac{V_{\\text{th}}}{R_{\\text{th}} + R_L} = \\frac{20}{4 + 6} = 2\\text{ A}$$\n**Final Answer:** $V_{\\text{th}} = 20\\text{ V}$, $R_{\\text{th}} = 4\\,\\Omega$, $I_L = 2\\text{ A}$."
    },
    {
      id: "u1-s3-q7",
      level: "medium",
      marks: "4M",
      q: "Derive the condition $R_L = R_{\\text{th}}$ and expression $P_{\\max} = \\frac{V_{\\text{th}}^2}{4 R_{\\text{th}}}$ for the Maximum Power Transfer Theorem in DC circuits.",
      ans: "1. Load current in a Thevenin equivalent circuit is $I_L = \\frac{V_{\\text{th}}}{R_{\\text{th}} + R_L}$.\n2. Load power is $P_L = I_L^2 R_L = \\frac{V_{\\text{th}}^2 R_L}{(R_{\\text{th}} + R_L)^2}$.\n3. Differentiate $P_L$ with respect to $R_L$ and equate to zero:\n   $$\\frac{dP_L}{dR_L} = V_{\\text{th}}^2 \\frac{(R_{\\text{th}} + R_L)^2 - 2R_L(R_{\\text{th}} + R_L)}{(R_{\\text{th}} + R_L)^4} = 0$$\n   $$(R_{\\text{th}} + R_L) - 2R_L = 0 \\implies R_L = R_{\\text{th}}$$\n4. Substitute $R_L = R_{\\text{th}}$ into $P_L$:\n   $$P_{\\max} = \\frac{V_{\\text{th}}^2 R_{\\text{th}}}{(2 R_{\\text{th}})^2} = \\frac{V_{\\text{th}}^2}{4 R_{\\text{th}}}$$"
    },
    {
      id: "u1-s3-q8",
      level: "medium",
      marks: "4M",
      q: "Why is the Maximum Power Transfer Theorem desirable in communication/audio systems but undesirable in electric power utility systems?",
      ans: "At maximum power transfer ($R_L = R_{\\text{th}}$), half of the total generated power is wasted as heat in the internal resistance $R_{\\text{th}}$, resulting in an efficiency of only **50%**.\n- **Communication/Audio Systems:** Signal power is tiny (milliwatts), so maximizing signal strength at the receiver/speaker is critical and 50% efficiency is acceptable.\n- **Power Utility Systems:** Megawatts are transmitted, so 50% loss would cause catastrophic overheating and massive economic waste; power grids operate with $R_L \\gg R_{\\text{th}}$ for $>95\\%$ efficiency."
    },
    {
      id: "u1-s3-q9",
      level: "hard",
      marks: "6M",
      q: "A node A is fed by two voltage sources: $V_1 = 24\\text{ V}$ through $R_1 = 4\\,\\Omega$, and $V_2 = 12\\text{ V}$ through $R_2 = 4\\,\\Omega$. A variable load $R_L$ is connected from A to ground. Find the Thevenin equivalent across $R_L$ and determine the maximum power that can be delivered to $R_L$.",
      ans: "1. **Find $V_{\\text{th}}$ (remove $R_L$):** Since $R_1 = R_2 = 4\\,\\Omega$, the open-circuit voltage at node A is the average of $V_1$ and $V_2$:\n   $$V_{\\text{th}} = 12 + (24 - 12) \\times \\frac{4}{4 + 4} = 18\\text{ V}$$\n2. **Find $R_{\\text{th}}$ (short $V_1, V_2$):**\n   $$R_{\\text{th}} = 4 \\parallel 4 = 2\\,\\Omega$$\n3. **Maximum Power Transfer:** Occurs at $R_L = R_{\\text{th}} = 2\\,\\Omega$.\n   $$P_{\\max} = \\frac{V_{\\text{th}}^2}{4 R_{\\text{th}}} = \\frac{18^2}{4 \\times 2} = \\frac{324}{8} = 40.5\\text{ W}$$\n**Final Answer:** $V_{\\text{th}} = 18\\text{ V}$, $R_{\\text{th}} = 2\\,\\Omega$, $P_{\\max} = 40.5\\text{ W}$."
    },
    {
      id: "u1-s3-q10",
      level: "hard",
      marks: "6M",
      q: "Using Norton's Theorem, find the current through a $3\\,\\Omega$ load resistor connected across terminals A–B of a network consisting of a $15\\text{ V}$ source in series with $2\\,\\Omega$, followed by a parallel $6\\,\\Omega$ resistor across A–B.",
      ans: "1. **Short-Circuit Current ($I_N = I_{\\text{sc}}$):** Remove $R_L$ and short terminals A–B. The $6\\,\\Omega$ resistor is shorted out, so all current from the $15\\text{ V}$ source flows through the short:\n   $$I_N = \\frac{15}{2} = 7.5\\text{ A}$$\n2. **Norton Resistance ($R_N$):** Deactivate $15\\text{ V}$ (short circuit) and look into A–B:\n   $$R_N = 2 \\parallel 6 = \\frac{2 \\times 6}{2 + 6} = \\frac{12}{8} = 1.5\\,\\Omega$$\n3. **Load Current for $R_L = 3\\,\\Omega$:**\n   $$I_L = I_N \\times \\frac{R_N}{R_N + R_L} = 7.5 \\times \\frac{1.5}{1.5 + 3} = 7.5 \\times \\frac{1}{3} = 2.5\\text{ A}$$\n**Final Answer:** $I_N = 7.5\\text{ A}$, $R_N = 1.5\\,\\Omega$, $I_L = 2.5\\text{ A}$."
    }
  ],

  "u1-s4": [
    {
      id: "u1-s4-q1",
      level: "easy",
      marks: "1M",
      q: "Define Form Factor ($K_f$) and Peak Factor ($K_p$) for a sinusoidal AC waveform, and state their numerical values.",
      ans: "- **Form Factor ($K_f$):** Ratio of RMS value to Average value: $K_f = \\frac{V_{\\text{rms}}}{V_{\\text{avg}}} = \\frac{V_m / \\sqrt{2}}{2V_m / \\pi} = \\frac{\\pi}{2\\sqrt{2}} \\approx 1.11$.\n- **Peak (Crest) Factor ($K_p$):** Ratio of Peak value to RMS value: $K_p = \\frac{V_m}{V_{\\text{rms}}} = \\sqrt{2} \\approx 1.414$."
    },
    {
      id: "u1-s4-q2",
      level: "easy",
      marks: "2M",
      q: "An AC voltage is given by $v(t) = 200 \\sin(314.16 t)\\text{ V}$. Find its peak value, RMS value, average value, and frequency.",
      ans: "Comparing with $v(t) = V_m \\sin(2\\pi f t)$:\n1. Peak value: $V_m = 200\\text{ V}$.\n2. RMS value: $V_{\\text{rms}} = \\frac{200}{\\sqrt{2}} \\approx 141.42\\text{ V}$.\n3. Average value: $V_{\\text{avg}} = \\frac{2 \\times 200}{\\pi} \\approx 127.32\\text{ V}$.\n4. Frequency: $2\\pi f = 314.16 \\implies f = \\frac{314.16}{2\\pi} = 50\\text{ Hz}$.\n**Final Answer:** $V_m = 200\\text{ V}$, $V_{\\text{rms}} = 141.42\\text{ V}$, $V_{\\text{avg}} = 127.32\\text{ V}$, $f = 50\\text{ Hz}$."
    },
    {
      id: "u1-s4-q3",
      level: "easy",
      marks: "2M",
      q: "State the phase relationship between voltage and current and the average power consumed in (a) a pure resistor, (b) a pure inductor, and (c) a pure capacitor.",
      ans: "- **Pure Resistor ($R$):** Voltage and current are **in phase** ($\\phi = 0^\\circ$); average power $P = VI\\text{ W}$.\n- **Pure Inductor ($L$):** Current **lags** voltage by $90^\\circ$ (ELI); average power $P = VI\\cos 90^\\circ = 0\\text{ W}$.\n- **Pure Capacitor ($C$):** Current **leads** voltage by $90^\\circ$ (ICE); average power $P = VI\\cos(-90^\\circ) = 0\\text{ W}$."
    },
    {
      id: "u1-s4-q4",
      level: "easy",
      marks: "2M",
      q: "Calculate the inductive reactance of a $0.1\\text{ H}$ coil and the capacitive reactance of a $50\\,\\mu\\text{F}$ capacitor at a supply frequency of $50\\text{ Hz}$.",
      ans: "1. Angular frequency: $\\omega = 2\\pi f = 2\\pi(50) \\approx 314.16\\text{ rad/s}$.\n2. Inductive reactance: $X_L = \\omega L = 314.16 \\times 0.1 \\approx 31.42\\,\\Omega$.\n3. Capacitive reactance: $X_C = \\frac{1}{\\omega C} = \\frac{1}{314.16 \\times 50 \\times 10^{-6}} = \\frac{1}{0.015708} \\approx 63.66\\,\\Omega$.\n**Final Answer:** $X_L \\approx 31.42\\,\\Omega$, $X_C \\approx 63.66\\,\\Omega$."
    },
    {
      id: "u1-s4-q5",
      level: "medium",
      marks: "4M",
      q: "A series R–L circuit has $R = 12\\,\\Omega$ and $X_L = 16\\,\\Omega$ connected across a $200\\text{ V}, 50\\text{ Hz}$ AC supply. Find the impedance $Z$, current $I$, phase angle $\\phi$, and power factor.",
      ans: "1. **Impedance:** $Z = \\sqrt{R^2 + X_L^2} = \\sqrt{12^2 + 16^2} = \\sqrt{144 + 256} = 20\\,\\Omega$.\n2. **Current:** $I = \\frac{V}{Z} = \\frac{200}{20} = 10\\text{ A}$.\n3. **Phase Angle:** $\\phi = \\tan^{-1}\\left(\\frac{X_L}{R}\\right) = \\tan^{-1}\\left(\\frac{16}{12}\\right) = 53.13^\\circ$ (current lags voltage).\n4. **Power Factor:** $\\cos\\phi = \\frac{R}{Z} = \\frac{12}{20} = 0.6\\text{ lagging}$.\n**Final Answer:** $Z = 20\\,\\Omega$, $I = 10\\text{ A}$, $\\phi = 53.13^\\circ$, $\\text{PF} = 0.6\\text{ lagging}$."
    },
    {
      id: "u1-s4-q6",
      level: "medium",
      marks: "4M",
      q: "A series R–C circuit with $R = 30\\,\\Omega$ and $X_C = 40\\,\\Omega$ is connected to a $250\\text{ V}, 50\\text{ Hz}$ supply. Determine the current $I$, voltage across the resistor $V_R$, voltage across the capacitor $V_C$, and verify $V = \\sqrt{V_R^2 + V_C^2}$.",
      ans: "1. **Impedance:** $Z = \\sqrt{30^2 + 40^2} = 50\\,\\Omega$.\n2. **Current:** $I = \\frac{250}{50} = 5\\text{ A}$ (leading).\n3. **Component Voltages:** $V_R = I R = 5 \\times 30 = 150\\text{ V}$; $V_C = I X_C = 5 \\times 40 = 200\\text{ V}$.\n4. **Phasor Verification:** $\\sqrt{V_R^2 + V_C^2} = \\sqrt{150^2 + 200^2} = \\sqrt{22500 + 40000} = 250\\text{ V} = V$ (Verified).\n**Final Answer:** $I = 5\\text{ A}$, $V_R = 150\\text{ V}$, $V_C = 200\\text{ V}$."
    },
    {
      id: "u1-s4-q7",
      level: "medium",
      marks: "4M",
      q: "Derive the expression for the RMS value of a sinusoidal alternating current $i(t) = I_m \\sin(\\omega t)$ over one complete cycle.",
      ans: "1. By definition, the RMS value is the square root of the mean of $i^2(t)$ over period $2\\pi$:\n   $$I_{\\text{rms}}^2 = \\frac{1}{2\\pi} \\int_0^{2\\pi} I_m^2 \\sin^2(\\omega t)\\,d(\\omega t)$$\n2. Use the identity $\\sin^2(\\omega t) = \\frac{1 - \\cos(2\\omega t)}{2}$:\n   $$I_{\\text{rms}}^2 = \\frac{I_m^2}{4\\pi} \\int_0^{2\\pi} [1 - \\cos(2\\omega t)]\\,d(\\omega t) = \\frac{I_m^2}{4\\pi} \\left[ \\omega t - \\frac{\\sin(2\\omega t)}{2} \\right]_0^{2\\pi}$$\n3. Since $\\sin(4\\pi) - \\sin(0) = 0$:\n   $$I_{\\text{rms}}^2 = \\frac{I_m^2}{4\\pi} (2\\pi) = \\frac{I_m^2}{2} \\implies I_{\\text{rms}} = \\frac{I_m}{\\sqrt{2}} \\approx 0.707 I_m$$"
    },
    {
      id: "u1-s4-q8",
      level: "medium",
      marks: "4M",
      q: "Explain the three operating states of a series R–L–C circuit based on the relative magnitudes of $X_L$ and $X_C$.",
      ans: "1. **$X_L > X_C$ (Inductive):** Net reactance $X = X_L - X_C > 0$; phase angle $\\phi > 0$; current **lags** supply voltage.\n2. **$X_C > X_L$ (Capacitive):** Net reactance $X = X_L - X_C < 0$; phase angle $\\phi < 0$; current **leads** supply voltage.\n3. **$X_L = X_C$ (Resonance):** Net reactance $X = 0$; impedance is minimum ($Z = R$); current is maximum and **in phase** with voltage (unity power factor)."
    },
    {
      id: "u1-s4-q9",
      level: "hard",
      marks: "6M",
      q: "A series R–L–C circuit has $R = 15\\,\\Omega$, $X_L = 45\\,\\Omega$, and $X_C = 25\\,\\Omega$ connected across a $200\\text{ V}, 50\\text{ Hz}$ supply. Calculate (a) impedance $Z$, (b) current $I$, (c) power factor, (d) voltages $V_R, V_L, V_C$, and (e) active power $P$.",
      ans: "1. **Net Reactance & Impedance:** $X = X_L - X_C = 45 - 25 = 20\\,\\Omega$ (inductive). $Z = \\sqrt{15^2 + 20^2} = 25\\,\\Omega$.\n2. **Current:** $I = \\frac{200}{25} = 8\\text{ A}$.\n3. **Power Factor:** $\\cos\\phi = \\frac{R}{Z} = \\frac{15}{25} = 0.6\\text{ lagging}$.\n4. **Component Voltages:** $V_R = 8 \\times 15 = 120\\text{ V}$, $V_L = 8 \\times 45 = 360\\text{ V}$, $V_C = 8 \\times 25 = 200\\text{ V}$.\n   (Check: $\\sqrt{V_R^2 + (V_L - V_C)^2} = \\sqrt{120^2 + 160^2} = 200\\text{ V}$).\n5. **Active Power:** $P = V I \\cos\\phi = 200 \\times 8 \\times 0.6 = 960\\text{ W}$.\n**Final Answer:** $Z = 25\\,\\Omega$, $I = 8\\text{ A}$, $\\text{PF} = 0.6\\text{ lag}$, $V_R = 120\\text{ V}, V_L = 360\\text{ V}, V_C = 200\\text{ V}$, $P = 960\\text{ W}$."
    },
    {
      id: "u1-s4-q10",
      level: "hard",
      marks: "6M",
      q: "A coil having resistance $R = 10\\,\\Omega$ and inductance $L = 0.1\\text{ H}$ is connected in series with a capacitor $C$ across a $230\\text{ V}, 50\\text{ Hz}$ supply. What value of $C$ will make the current $I$ equal to $11.5\\text{ A}$ at a leading power factor?",
      ans: "1. Required impedance: $Z = \\frac{V}{I} = \\frac{230}{11.5} = 20\\,\\Omega$.\n2. Net reactance magnitude: $|X| = \\sqrt{Z^2 - R^2} = \\sqrt{20^2 - 10^2} = \\sqrt{300} \\approx 17.32\\,\\Omega$.\n3. Since power factor is **leading**, $X_C > X_L$, so $X_C - X_L = 17.32\\,\\Omega$.\n4. Inductive reactance at $50\\text{ Hz}$: $X_L = 2\\pi(50)(0.1) = 31.416\\,\\Omega$.\n5. Capacitive reactance: $X_C = 31.416 + 17.32 = 48.736\\,\\Omega$.\n6. Capacitance:\n   $$C = \\frac{1}{2\\pi f X_C} = \\frac{1}{314.16 \\times 48.736} \\approx 65.3\\,\\mu\\text{F}$$\n**Final Answer:** $C \\approx 65.3\\,\\mu\\text{F}$."
    }
  ],

  "u1-s5": [
    {
      id: "u1-s5-q1",
      level: "easy",
      marks: "1M",
      q: "Why is a series R–L–C resonant circuit called an 'Acceptor Circuit' while a parallel R–L–C resonant circuit is called a 'Rejector Circuit'?",
      ans: "- **Series Resonance (Acceptor):** At $f_r$, impedance is **minimum** ($Z = R$) and current is **maximum** ($I_{\\max} = V/R$), so it readily accepts signals at the resonant frequency.\n- **Parallel Resonance (Rejector):** At $f_r$, dynamic impedance is **maximum** ($Z_d = L/(CR)$) and line current is **minimum** ($I_{\\min} = V/Z_d$), so it blocks/rejects signals at the resonant frequency."
    },
    {
      id: "u1-s5-q2",
      level: "easy",
      marks: "2M",
      q: "Define Active Power ($P$), Reactive Power ($Q$), and Apparent Power ($S$) with their formulas and SI units.",
      ans: "1. **Active (Real) Power ($P$):** Useful power converted to heat/work: $P = VI\\cos\\phi$, Unit: **Watt (W)** or kW.\n2. **Reactive Power ($Q$):** Power oscillating between source and reactive fields: $Q = VI\\sin\\phi$, Unit: **VAR** or kVAR.\n3. **Apparent Power ($S$):** Total product of RMS voltage and current: $S = VI = \\sqrt{P^2 + Q^2}$, Unit: **Volt-Ampere (VA)** or kVA."
    },
    {
      id: "u1-s5-q3",
      level: "easy",
      marks: "2M",
      q: "A single-phase AC motor draws $12\\text{ A}$ from a $230\\text{ V}, 50\\text{ Hz}$ supply at $0.8$ lagging power factor. Calculate Apparent Power ($S$), Active Power ($P$), and Reactive Power ($Q$).",
      ans: "1. Apparent Power: $S = V I = 230 \\times 12 = 2760\\text{ VA} = 2.76\\text{ kVA}$.\n2. Active Power: $P = S\\cos\\phi = 2760 \\times 0.8 = 2208\\text{ W} = 2.208\\text{ kW}$.\n3. Reactive Power ($\\sin\\phi = \\sqrt{1 - 0.8^2} = 0.6$): $Q = S\\sin\\phi = 2760 \\times 0.6 = 1656\\text{ VAR} = 1.656\\text{ kVAR}$.\n**Final Answer:** $S = 2.76\\text{ kVA}$, $P = 2.208\\text{ kW}$, $Q = 1.656\\text{ kVAR}$."
    },
    {
      id: "u1-s5-q4",
      level: "easy",
      marks: "2M",
      q: "List three major industrial applications of DC circuits and three of AC circuits.",
      ans: "**DC Applications:** (1) Electroplating and metal refining, (2) EV battery charging and DC traction drives, (3) HVDC bulk long-distance transmission.\n**AC Applications:** (1) National grid generation and transformer-stepped transmission, (2) 3-phase induction motors in factories/pumps, (3) High-frequency induction heating furnaces."
    },
    {
      id: "u1-s5-q5",
      level: "medium",
      marks: "4M",
      q: "A series R–L–C circuit has $R = 20\\,\\Omega$, $L = 0.2\\text{ H}$, and $C = 50\\,\\mu\\text{F}$ across a $100\\text{ V}$ variable-frequency supply. Calculate (a) resonant frequency $f_r$, (b) maximum current $I_{\\max}$, (c) Q-factor, and (d) Bandwidth (BW).",
      ans: "1. **Resonant Frequency:**\n   $$f_r = \\frac{1}{2\\pi\\sqrt{LC}} = \\frac{1}{2\\pi\\sqrt{0.2 \\times 50 \\times 10^{-6}}} = \\frac{1}{2\\pi \\times 3.162 \\times 10^{-3}} \\approx 50.33\\text{ Hz}$$\n2. **Maximum Current:** $I_{\\max} = \\frac{V}{R} = \\frac{100}{20} = 5\\text{ A}$.\n3. **Quality Factor ($Q$):**\n   $$Q = \\frac{1}{R}\\sqrt{\\frac{L}{C}} = \\frac{1}{20}\\sqrt{\\frac{0.2}{50 \\times 10^{-6}}} = \\frac{1}{20}\\sqrt{4000} \\approx 3.16$$\n4. **Bandwidth:** $\\text{BW} = \\frac{f_r}{Q} = \\frac{50.33}{3.16} \\approx 15.92\\text{ Hz}$ (or $\\frac{R}{2\\pi L} = 15.92\\text{ Hz}$).\n**Final Answer:** $f_r = 50.33\\text{ Hz}$, $I_{\\max} = 5\\text{ A}$, $Q = 3.16$, $\\text{BW} = 15.92\\text{ Hz}$."
    },
    {
      id: "u1-s5-q6",
      level: "medium",
      marks: "4M",
      q: "Explain three disadvantages of a low lagging power factor in an industrial plant and two methods to improve it.",
      ans: "**Disadvantages:**\n1. Higher line current ($I = \\frac{P}{V\\cos\\phi}$) for the same active power $P$.\n2. Larger copper $I^2 R$ transmission losses and voltage drop.\n3. Higher kVA rating required for transformers/generators and utility PF penalties.\n**Improvement Methods:**\n1. **Static Shunt Capacitor Banks:** Connected in parallel with inductive loads to supply leading reactive VARs.\n2. **Synchronous Condenser:** Over-excited unloaded synchronous motor drawing leading current."
    },
    {
      id: "u1-s5-q7",
      level: "medium",
      marks: "4M",
      q: "A series resonant circuit has $Q = 25$ and is connected to a $10\\text{ V}$ AC source at resonance. What is the voltage developed across the inductor ($V_L$) and across the capacitor ($V_C$)? Why is this called voltage magnification?",
      ans: "At series resonance, $X_L = X_C$ and $I = V / R$. Thus:\n$$V_L = V_C = Q \\times V = 25 \\times 10 = 250\\text{ V}$$\nIt is called **voltage magnification** because the individual reactive voltage drops across $L$ and $C$ are $Q$ times larger than the applied supply voltage (though equal and $180^\\circ$ out of phase, so they cancel in KVL).\n**Final Answer:** $V_L = V_C = 250\\text{ V}$."
    },
    {
      id: "u1-s5-q8",
      level: "medium",
      marks: "4M",
      q: "A coil of resistance $R = 10\\,\\Omega$ and inductance $L = 0.05\\text{ H}$ is connected in parallel with a $100\\,\\mu\\text{F}$ capacitor across a $200\\text{ V}$ variable-frequency supply. Find the parallel resonant frequency $f_r$ and dynamic impedance $Z_d$.",
      ans: "1. **Parallel Resonant Frequency:**\n   $$f_r = \\frac{1}{2\\pi}\\sqrt{\\frac{1}{LC} - \\frac{R^2}{L^2}}$$\n   $$\\frac{1}{LC} = \\frac{1}{0.05 \\times 100 \\times 10^{-6}} = 200{,}000, \\quad \\frac{R^2}{L^2} = \\frac{100}{0.0025} = 40{,}000$$\n   $$f_r = \\frac{1}{2\\pi}\\sqrt{200{,}000 - 40{,}000} = \\frac{\\sqrt{160{,}000}}{2\\pi} = \\frac{400}{2\\pi} \\approx 63.66\\text{ Hz}$$\n2. **Dynamic Impedance:**\n   $$Z_d = \\frac{L}{C R} = \\frac{0.05}{100 \\times 10^{-6} \\times 10} = 50\\,\\Omega$$\n**Final Answer:** $f_r \\approx 63.66\\text{ Hz}$, $Z_d = 50\\,\\Omega$."
    },
    {
      id: "u1-s5-q9",
      level: "hard",
      marks: "6M",
      q: "A factory consumes $40\\text{ kW}$ at $0.6$ lagging power factor from a $230\\text{ V}, 50\\text{ Hz}$ supply. Calculate the kVAR rating of a shunt capacitor bank required to raise the power factor to $0.96$ lagging, and find the percentage reduction in line current.",
      ans: "1. **Initial & Target Angles:**\n   - $\\cos\\phi_1 = 0.6 \\implies \\phi_1 = 53.13^\\circ \\implies \\tan\\phi_1 = \\frac{0.8}{0.6} = 1.3333$\n   - $\\cos\\phi_2 = 0.96 \\implies \\phi_2 = 16.26^\\circ \\implies \\tan\\phi_2 = \\frac{0.28}{0.96} = 0.2917$\n2. **Required Capacitor kVAR ($Q_c$):**\n   $$Q_c = P(\\tan\\phi_1 - \\tan\\phi_2) = 40(1.3333 - 0.2917) = 40 \\times 1.0417 \\approx 41.67\\text{ kVAR}$$\n3. **Line Current Reduction:**\n   - $I_1 = \\frac{P}{V\\cos\\phi_1}$, $I_2 = \\frac{P}{V\\cos\\phi_2}$, so $\\frac{I_2}{I_1} = \\frac{0.6}{0.96} = 0.625$.\n   - Percentage reduction $= (1 - 0.625) \\times 100\\% = 37.5\\%$.\n**Final Answer:** $Q_c = 41.67\\text{ kVAR}$, line current drops by $37.5\\%$."
    },
    {
      id: "u1-s5-q10",
      level: "hard",
      marks: "6M",
      q: "A series R–L–C circuit has a resonant frequency of $1\\text{ kHz}$ and a bandwidth of $50\\text{ Hz}$ when $R = 10\\,\\Omega$. Determine (a) Quality Factor $Q$, (b) Inductance $L$, (c) Capacitance $C$, and (d) the lower and upper half-power frequencies $f_1$ and $f_2$.",
      ans: "1. **Quality Factor:** $Q = \\frac{f_r}{\\text{BW}} = \\frac{1000}{50} = 20$.\n2. **Inductance:** From $\\text{BW} = \\frac{R}{2\\pi L}$:\n   $$L = \\frac{R}{2\\pi \\cdot \\text{BW}} = \\frac{10}{2\\pi \\times 50} = \\frac{1}{10\\pi} \\approx 31.83\\text{ mH}$$\n3. **Capacitance:** From $Q = \\frac{1}{2\\pi f_r C R}$:\n   $$C = \\frac{1}{2\\pi f_r Q R} = \\frac{1}{2\\pi (1000)(20)(10)} \\approx 0.796\\,\\mu\\text{F}$$\n4. **Half-Power Frequencies:**\n   $$f_1 = f_r - \\frac{\\text{BW}}{2} = 1000 - 25 = 975\\text{ Hz}, \\quad f_2 = f_r + \\frac{\\text{BW}}{2} = 1000 + 25 = 1025\\text{ Hz}$$\n**Final Answer:** $Q = 20$, $L = 31.83\\text{ mH}$, $C = 0.796\\,\\mu\\text{F}$, $f_1 = 975\\text{ Hz}, f_2 = 1025\\text{ Hz}$."
    }
  ],

  "u2-s1": [
    {
      id: "u2-s1-q1",
      level: "easy",
      marks: "1M",
      q: "Define Magnetomotive Force (MMF), Magnetic Flux Density ($B$), and Reluctance ($S$) with their SI units.",
      ans: "- **MMF:** Magnetic pressure produced by an $N$-turn coil carrying current $I$: $\\text{MMF} = N I$, Unit: **Ampere-Turns (AT)**.\n- **Flux Density ($B$):** Flux per unit cross-sectional area: $B = \\Phi / A$, Unit: **Tesla (T)** or $\\text{Wb/m}^2$.\n- **Reluctance ($S$):** Opposition to magnetic flux: $S = \\frac{l}{\\mu_0 \\mu_r A} = \\frac{\\text{MMF}}{\\Phi}$, Unit: **AT/Wb**."
    },
    {
      id: "u2-s1-q2",
      level: "easy",
      marks: "2M",
      q: "Classify magnetic materials based on relative permeability ($\\mu_r$) and give two examples of each.",
      ans: "1. **Diamagnetic ($\\mu_r < 1$):** Weakly repelled by magnetic fields (e.g., Bismuth, Copper, Gold).\n2. **Paramagnetic ($\\mu_r > 1$, slightly):** Weakly attracted by magnetic fields (e.g., Aluminum, Platinum, Oxygen).\n3. **Ferromagnetic ($\\mu_r \\gg 1$, $10^3$ to $10^5$):** Strongly attracted via magnetic domain alignment (e.g., Iron, Silicon Steel, Cobalt, Nickel)."
    },
    {
      id: "u2-s1-q3",
      level: "easy",
      marks: "2M",
      q: "Define Retentivity ($B_r$) and Coercivity ($H_c$) on a B–H hysteresis loop.",
      ans: "- **Retentivity ($B_r$):** The residual magnetic flux density remaining in a ferromagnetic core after the external magnetizing force $H$ is reduced to zero.\n- **Coercivity ($H_c$):** The reverse magnetizing force required to completely demagnetize the material (reduce residual flux density $B$ back to zero)."
    },
    {
      id: "u2-s1-q4",
      level: "easy",
      marks: "2M",
      q: "What is Curie Temperature ($T_c$) and what happens to a ferromagnetic material above it?",
      ans: "**Curie Temperature ($T_c$)** is the critical temperature (e.g., $770^\\circ\\text{C}$ for iron) above which thermal agitation destroys the alignment of magnetic domains, causing a ferromagnetic material to lose its strong magnetism and become **paramagnetic**."
    },
    {
      id: "u2-s1-q5",
      level: "medium",
      marks: "4M",
      q: "Compare Soft Magnetic Materials and Hard Magnetic Materials across four engineering parameters and state their primary applications.",
      ans: "| Parameter | Soft Magnetic Materials | Hard Magnetic Materials |\n|---|---|---|\n| **Hysteresis Loop** | Narrow & tall (tiny area) | Wide & broad (large area) |\n| **Permeability ($\\mu_r$)** | Extremely high | Relatively low |\n| **Coercivity ($H_c$)** | Very low (easy to demagnetize) | Very high (retains magnetism) |\n| **Hysteresis Loss** | Very low | Very high |\n**Applications:** Soft $\\to$ Transformer cores, motor stators (CRGO Silicon Steel); Hard $\\to$ Permanent magnets (Alnico, NdFeB)."
    },
    {
      id: "u2-s1-q6",
      level: "medium",
      marks: "4M",
      q: "An iron ring of mean length $l = 0.5\\text{ m}$ and cross-sectional area $A = 10\\text{ cm}^2$ is wound with $400$ turns carrying $2\\text{ A}$. If $\\mu_r = 800$, calculate the MMF, magnetic field intensity $H$, flux density $B$, and total flux $\\Phi$. ($\\mu_0 = 4\\pi \\times 10^{-7}\\text{ H/m}$)",
      ans: "1. **MMF:** $\\text{MMF} = N I = 400 \\times 2 = 800\\text{ AT}$.\n2. **Field Intensity ($H$):** $H = \\frac{\\text{MMF}}{l} = \\frac{800}{0.5} = 1600\\text{ AT/m}$.\n3. **Flux Density ($B$):**\n   $$B = \\mu_0 \\mu_r H = (4\\pi \\times 10^{-7}) \\times 800 \\times 1600 \\approx 1.608\\text{ T}$$\n4. **Total Flux ($\\Phi$):** $A = 10 \\times 10^{-4} = 10^{-3}\\text{ m}^2$:\n   $$\\Phi = B A = 1.608 \\times 10^{-3} = 1.608\\text{ mWb}$$\n**Final Answer:** $\\text{MMF} = 800\\text{ AT}$, $H = 1600\\text{ AT/m}$, $B = 1.608\\text{ T}$, $\\Phi = 1.608\\text{ mWb}$."
    },
    {
      id: "u2-s1-q7",
      level: "medium",
      marks: "4M",
      q: "Explain the physical significance of the area enclosed by a B–H hysteresis loop, and why CRGO Silicon Steel (3–4% Si) is chosen for transformer cores.",
      ans: "1. **Significance of Loop Area:** The area enclosed inside the $B$–$H$ hysteresis loop equals the energy lost as heat per unit volume of the core per complete AC magnetization cycle ($\\text{J/m}^3\\text{/cycle}$).\n2. **Why CRGO Silicon Steel:** Adding 3–4% silicon narrows the hysteresis loop (minimizing hysteresis loss) and increases electrical resistivity of the steel (reducing eddy current loss), while maintaining high permeability."
    },
    {
      id: "u2-s1-q8",
      level: "medium",
      marks: "4M",
      q: "Draw an analogy between an Electric Circuit and a Magnetic Circuit (at least 4 pairs of corresponding quantities).",
      ans: "1. **EMF ($V$, Volts)** $\\leftrightarrow$ **MMF ($NI$, Ampere-Turns)**\n2. **Current ($I$, Amperes)** $\\leftrightarrow$ **Magnetic Flux ($\\Phi$, Webers)**\n3. **Resistance ($R = \\rho l / A$, $\\Omega$)** $\\leftrightarrow$ **Reluctance ($S = l / (\\mu A)$, AT/Wb)**\n4. **Ohm's Law ($I = V / R$)** $\\leftrightarrow$ **Hopkinson's Law ($\\Phi = \\text{MMF} / S$)**"
    },
    {
      id: "u2-s1-q9",
      level: "hard",
      marks: "6M",
      q: "A magnetic core has a mean iron path length $l_i = 0.4\\text{ m}$ ($\\mu_r = 1000$) and an air gap of length $l_g = 1\\text{ mm}$ in series, with uniform cross-sectional area $A = 5\\text{ cm}^2$. Find the total reluctance and the current required in a $500$-turn coil to produce a flux of $0.5\\text{ mWb}$.",
      ans: "1. Area $A = 5 \\times 10^{-4}\\text{ m}^2$, $\\mu_0 = 4\\pi \\times 10^{-7}\\text{ H/m}$.\n2. **Iron Reluctance ($S_i$):**\n   $$S_i = \\frac{l_i}{\\mu_0 \\mu_r A} = \\frac{0.4}{(4\\pi \\times 10^{-7})(1000)(5 \\times 10^{-4})} = \\frac{0.4}{6.283 \\times 10^{-7}} \\approx 6.366 \\times 10^5\\text{ AT/Wb}$$\n3. **Air-Gap Reluctance ($S_g$, $\\mu_r = 1$):**\n   $$S_g = \\frac{l_g}{\\mu_0 A} = \\frac{1 \\times 10^{-3}}{(4\\pi \\times 10^{-7})(5 \\times 10^{-4})} = \\frac{10^{-3}}{6.283 \\times 10^{-10}} \\approx 1.592 \\times 10^6\\text{ AT/Wb}$$\n4. **Total Reluctance & Required Current:**\n   $$S_T = S_i + S_g = (0.637 + 1.592) \\times 10^6 = 2.229 \\times 10^6\\text{ AT/Wb}$$\n   $$\\text{MMF} = \\Phi S_T = (0.5 \\times 10^{-3})(2.229 \\times 10^6) = 1114.5\\text{ AT}$$\n   $$I = \\frac{\\text{MMF}}{N} = \\frac{1114.5}{500} \\approx 2.23\\text{ A}$$\n**Final Answer:** $S_T = 2.229 \\times 10^6\\text{ AT/Wb}$, $I \\approx 2.23\\text{ A}$."
    },
    {
      id: "u2-s1-q10",
      level: "hard",
      marks: "4M",
      q: "Trace the magnetization and demagnetization path of a complete B–H hysteresis loop starting from an unmagnetized specimen ($O \\to A \\to B \\to C \\to D \\to E \\to F \\to A$), explaining each landmark.",
      ans: "1. **$O \\to A$:** Initial magnetization curve; increasing $+H$ aligns domains until **saturation** at $A (+B_{\\max})$.\n2. **$A \\to B$:** Reducing $H$ to $0$ leaves residual flux $+B_r$ (**Retentivity**) because domains remain partially aligned.\n3. **$B \\to C$:** Applying reverse field $-H_c$ (**Coercivity**) forces $B$ back to zero.\n4. **$C \\to D$:** Further negative $-H$ saturates the core in the reverse direction at $D (-B_{\\max})$.\n5. **$D \\to E \\to F \\to A$:** Returning $H$ from $-H_{\\max}$ through $-B_r$ (point $E$) and $+H_c$ (point $F$) back to $+H_{\\max}$ closes the symmetrical hysteresis loop."
    }
  ],

  "u2-s2": [
    {
      id: "u2-s2-q1",
      level: "easy",
      marks: "2M",
      q: "Why does a transformer NEVER work on a DC supply? What happens if DC is accidentally applied to its primary winding?",
      ans: "A transformer works on **Faraday's Law of Mutual Induction** ($e = -N\\frac{d\\Phi}{dt}$). A steady DC supply produces constant flux ($\\frac{d\\Phi}{dt} = 0$), so **zero EMF** is induced in the secondary. Worse, without self-induced back EMF $E_1$ opposing the supply, the very low primary winding resistance draws a massive short-circuit DC current, overheating and burning out the primary coil."
    },
    {
      id: "u2-s2-q2",
      level: "easy",
      marks: "2M",
      q: "Write the RMS EMF equation of a single-phase transformer and define each symbol.",
      ans: "The RMS induced EMFs in primary and secondary windings are:\n$$E_1 = 4.44 f N_1 \\Phi_m \\qquad E_2 = 4.44 f N_2 \\Phi_m$$\nwhere $f$ = supply frequency (Hz), $N_1, N_2$ = primary and secondary turns, and $\\Phi_m = B_m A$ = maximum core flux (Webers)."
    },
    {
      id: "u2-s2-q3",
      level: "easy",
      marks: "2M",
      q: "A $2000\\text{ V}/200\\text{ V}$, $50\\text{ Hz}$ single-phase ideal transformer has $100$ turns on its secondary winding. Calculate the primary turns $N_1$ and the transformation ratio $K$.",
      ans: "1. Transformation ratio: $K = \\frac{V_2}{V_1} = \\frac{200}{2000} = 0.1$ (Step-down).\n2. Primary turns: $\\frac{N_2}{N_1} = K \\implies N_1 = \\frac{100}{0.1} = 1000\\text{ turns}$.\n**Final Answer:** $N_1 = 1000\\text{ turns}$, $K = 0.1$."
    },
    {
      id: "u2-s2-q4",
      level: "easy",
      marks: "2M",
      q: "Compare Core-Type and Shell-Type transformers in terms of construction and typical applications.",
      ans: "- **Core-Type:** Windings surround a single rectangular laminated core loop (two limbs). Easier to insulate and repair; preferred for **high-voltage power transformers**.\n- **Shell-Type:** Both windings are sandwiched on the central limb surrounded by two outer iron return paths. Lower flux leakage and better mechanical support; preferred for **low-voltage, high-current** applications."
    },
    {
      id: "u2-s2-q5",
      level: "medium",
      marks: "4M",
      q: "List the four assumptions of an Ideal Transformer and contrast them with a Practical Transformer.",
      ans: "1. **Winding Resistance:** Ideal assumes $R_1 = R_2 = 0$; Practical has finite copper resistance causing $I^2 R$ loss and voltage drop.\n2. **Leakage Flux:** Ideal assumes zero leakage ($X_1 = X_2 = 0$); Practical has small leakage reactances.\n3. **Core Permeability & No-Load Current:** Ideal assumes $\\mu_r = \\infty$ ($I_0 = 0$); Practical draws $I_0$ ($2\\%–5\\%$) for magnetization ($I_m$) and core loss ($I_w$).\n4. **Core Losses:** Ideal assumes zero core loss ($\\eta = 100\\%$); Practical has hysteresis + eddy current losses ($\\eta \\approx 95\\%–99\\%$)."
    },
    {
      id: "u2-s2-q6",
      level: "medium",
      marks: "4M",
      q: "A $25\\text{ kVA}$, $2200\\text{ V}/220\\text{ V}$, $50\\text{ Hz}$ transformer has a core cross-sectional area $A = 50\\text{ cm}^2$ and maximum flux density $B_m = 1.2\\text{ T}$. Find the number of primary and secondary turns, and the full-load primary and secondary currents.",
      ans: "1. Maximum flux: $\\Phi_m = B_m A = 1.2 \\times (50 \\times 10^{-4}) = 6 \\times 10^{-3}\\text{ Wb}$.\n2. EMF per turn: $E_t = 4.44 f \\Phi_m = 4.44 \\times 50 \\times 0.006 = 1.332\\text{ V/turn}$.\n3. Turns: $N_1 = \\frac{2200}{1.332} \\approx 1652\\text{ turns}$, $N_2 = \\frac{220}{1.332} \\approx 165\\text{ turns}$.\n4. Full-load currents: $I_1 = \\frac{25{,}000}{2200} \\approx 11.36\\text{ A}$, $I_2 = \\frac{25{,}000}{220} \\approx 113.64\\text{ A}$.\n**Final Answer:** $N_1 \\approx 1652$, $N_2 \\approx 165$, $I_1 = 11.36\\text{ A}$, $I_2 = 113.64\\text{ A}$."
    },
    {
      id: "u2-s2-q7",
      level: "medium",
      marks: "4M",
      q: "Derive the RMS EMF equation $E_1 = 4.44 f N_1 \\Phi_m$ of a single-phase transformer from Faraday's Law.",
      ans: "1. Let alternating core flux be $\\Phi(t) = \\Phi_m \\sin(\\omega t)$.\n2. Instantaneous induced EMF in $N_1$ turns: $e_1 = -N_1 \\frac{d\\Phi}{dt} = -N_1 \\omega \\Phi_m \\cos(\\omega t) = N_1 (2\\pi f) \\Phi_m \\sin(\\omega t - 90^\\circ)$.\n3. Maximum EMF: $E_{1m} = 2\\pi f N_1 \\Phi_m$.\n4. RMS EMF: $E_1 = \\frac{E_{1m}}{\\sqrt{2}} = \\frac{2\\pi}{\\sqrt{2}} f N_1 \\Phi_m = 4.44 f N_1 \\Phi_m$."
    },
    {
      id: "u2-s2-q8",
      level: "medium",
      marks: "4M",
      q: "A single-phase transformer has $R_1 = 2\\,\\Omega$, $X_1 = 4\\,\\Omega$, $R_2 = 0.02\\,\\Omega$, $X_2 = 0.04\\,\\Omega$, and turns ratio $K = N_2 / N_1 = 0.1$. Calculate the equivalent resistance $R_{01}$ and reactance $X_{01}$ referred to the primary side.",
      ans: "1. Referred secondary resistance: $R_2' = \\frac{R_2}{K^2} = \\frac{0.02}{(0.1)^2} = \\frac{0.02}{0.01} = 2\\,\\Omega$.\n2. Referred secondary reactance: $X_2' = \\frac{X_2}{K^2} = \\frac{0.04}{0.01} = 4\\,\\Omega$.\n3. Total equivalent parameters referred to primary:\n   $$R_{01} = R_1 + R_2' = 2 + 2 = 4\\,\\Omega, \\quad X_{01} = X_1 + X_2' = 4 + 4 = 8\\,\\Omega$$\n**Final Answer:** $R_{01} = 4\\,\\Omega$, $X_{01} = 8\\,\\Omega$."
    },
    {
      id: "u2-s2-q9",
      level: "hard",
      marks: "6M",
      q: "A $230\\text{ V}/115\\text{ V}$, $50\\text{ Hz}$ transformer draws a no-load current $I_0 = 2\\text{ A}$ at $0.25$ lagging power factor. Calculate (a) core-loss component $I_w$, (b) magnetizing component $I_m$, (c) core loss $P_i$, and (d) shunt parameters $R_0$ and $X_m$.",
      ans: "1. **Working (Core-Loss) Current:** $I_w = I_0 \\cos\\phi_0 = 2 \\times 0.25 = 0.5\\text{ A}$.\n2. **Magnetizing Current:** $I_m = \\sqrt{I_0^2 - I_w^2} = \\sqrt{2^2 - 0.5^2} = \\sqrt{3.75} \\approx 1.936\\text{ A}$.\n3. **Core Loss:** $P_i = V_1 I_0 \\cos\\phi_0 = 230 \\times 2 \\times 0.25 = 115\\text{ W}$.\n4. **Shunt Parameters:**\n   $$R_0 = \\frac{V_1}{I_w} = \\frac{230}{0.5} = 460\\,\\Omega, \\quad X_m = \\frac{V_1}{I_m} = \\frac{230}{1.936} \\approx 118.8\\,\\Omega$$\n**Final Answer:** $I_w = 0.5\\text{ A}$, $I_m = 1.936\\text{ A}$, $P_i = 115\\text{ W}$, $R_0 = 460\\,\\Omega$, $X_m = 118.8\\,\\Omega$."
    },
    {
      id: "u2-s2-q10",
      level: "hard",
      marks: "6M",
      q: "Explain how the Exact Equivalent Circuit of a practical transformer is simplified into the Approximate Equivalent Circuit referred to the primary side, and write the formula for referring a load impedance $Z_L$ from secondary to primary.",
      ans: "1. **Exact Circuit:** Contains $R_1 + jX_1$ in primary, shunt branch ($R_0 \\parallel jX_m$) in the middle, and $R_2' + jX_2'$ on the right.\n2. **Simplification:** Because $I_0$ is very small ($2\\%–5\\%$ of full-load current), the voltage drop it causes across $R_1 + jX_1$ is negligible. Shifting the shunt branch ($R_0 \\parallel jX_m$) to the input terminals allows combining $R_{01} = R_1 + R_2'$ and $X_{01} = X_1 + X_2'$ into a single series impedance.\n3. **Load Impedance Referral:** $Z_L' = \\frac{Z_L}{K^2}$, where $K = \\frac{N_2}{N_1}$."
    }
  ],

  "u2-s3": [
    {
      id: "u2-s3-q1",
      level: "easy",
      marks: "2M",
      q: "Why does a transformer have no mechanical losses, and what are its two main electrical losses?",
      ans: "A transformer is a **static** device with zero rotating parts, so it has zero friction and windage losses. Its two main electrical losses are:\n1. **Core / Iron Losses ($P_i$):** Constant losses (Hysteresis + Eddy current loss).\n2. **Copper / Ohmic Losses ($P_{\\text{cu}}$):** Variable losses in windings ($I_1^2 R_1 + I_2^2 R_2 \\propto I^2$)."
    },
    {
      id: "u2-s3-q2",
      level: "easy",
      marks: "2M",
      q: "How are Hysteresis Loss ($P_h$) and Eddy Current Loss ($P_e$) minimized in a transformer core?",
      ans: "- **Hysteresis Loss ($P_h = k_h B_m^{1.6} f V$):** Minimized by using **CRGO Silicon Steel** which has a very narrow B–H hysteresis loop.\n- **Eddy Current Loss ($P_e = k_e B_m^2 f^2 t^2 V$):** Minimized by building the core from **thin insulated laminations** ($0.35–0.5\\text{ mm}$ thick) coated with varnish/oxide to break up circulating eddy paths."
    },
    {
      id: "u2-s3-q3",
      level: "easy",
      marks: "2M",
      q: "State the condition for maximum efficiency of a transformer and write the formula for the load fraction $x_{\\max}$ at which it occurs.",
      ans: "Maximum efficiency occurs when **Constant Iron Loss equals Variable Copper Loss** ($P_i = P_{\\text{cu}}$). At fractional load $x$, $P_{\\text{cu}}(x) = x^2 P_{\\text{cu,FL}}$, so:\n$$P_i = x_{\\max}^2 P_{\\text{cu,FL}} \\implies x_{\\max} = \\sqrt{\\frac{P_i}{P_{\\text{cu,FL}}}}$$"
    },
    {
      id: "u2-s3-q4",
      level: "easy",
      marks: "2M",
      q: "Which side of a transformer is energized (and which is left open/shorted) during the (a) Open Circuit test and (b) Short Circuit test?",
      ans: "- **OC Test:** Meters and rated voltage are connected on the **LV side** (safe, convenient voltage), while the **HV side is left OPEN**.\n- **SC Test:** Meters and reduced voltage ($5\\%–10\\%$) are connected on the **HV side** (smaller full-load current), while the **LV side is solidly SHORTED** with a thick conductor."
    },
    {
      id: "u2-s3-q5",
      level: "medium",
      marks: "4M",
      q: "A $40\\text{ kVA}$ transformer has iron loss $P_i = 450\\text{ W}$ and full-load copper loss $P_{\\text{cu,FL}} = 800\\text{ W}$. Calculate its efficiency at (a) full load and (b) half load, both at $0.8$ lagging power factor.",
      ans: "1. **Full Load ($x = 1$):**\n   $$P_{\\text{out}} = 40{,}000 \\times 0.8 = 32{,}000\\text{ W}, \\quad P_{\\text{loss}} = 450 + 800 = 1250\\text{ W}$$\n   $$\\eta_{\\text{FL}} = \\frac{32{,}000}{32{,}000 + 1250} \\times 100\\% = 96.24\\%$$\n2. **Half Load ($x = 0.5$):**\n   $$P_{\\text{out}} = 0.5 \\times 32{,}000 = 16{,}000\\text{ W}, \\quad P_{\\text{cu}}(0.5) = (0.5)^2 \\times 800 = 200\\text{ W}$$\n   $$P_{\\text{loss}} = 450 + 200 = 650\\text{ W}, \\quad \\eta_{0.5} = \\frac{16{,}000}{16{,}000 + 650} \\times 100\\% = 96.10\\%$$\n**Final Answer:** $\\eta_{\\text{FL}} = 96.24\\%$, $\\eta_{0.5} = 96.10\\%$."
    },
    {
      id: "u2-s3-q6",
      level: "medium",
      marks: "4M",
      q: "A $60\\text{ kVA}$ transformer has $P_i = 640\\text{ W}$ and $P_{\\text{cu,FL}} = 1000\\text{ W}$. Determine the kVA load at which maximum efficiency occurs and compute $\\eta_{\\max}$ at unity power factor.",
      ans: "1. Load fraction for $\\eta_{\\max}$:\n   $$x_{\\max} = \\sqrt{\\frac{P_i}{P_{\\text{cu,FL}}}} = \\sqrt{\\frac{640}{1000}} = \\sqrt{0.64} = 0.8$$\n2. kVA load: $\\text{kVA}_{\\max\\eta} = 0.8 \\times 60 = 48\\text{ kVA}$.\n3. At $\\cos\\phi = 1$, $P_{\\text{out}} = 48{,}000\\text{ W}$, $P_{\\text{loss}} = 2 P_i = 1280\\text{ W}$:\n   $$\\eta_{\\max} = \\frac{48{,}000}{48{,}000 + 1280} \\times 100\\% = 97.40\\%$$\n**Final Answer:** $48\\text{ kVA}$, $\\eta_{\\max} = 97.40\\%$."
    },
    {
      id: "u2-s3-q7",
      level: "medium",
      marks: "4M",
      q: "Why is the copper loss neglected in the OC test, and why is the iron loss neglected in the SC test?",
      ans: "- **In OC Test:** Secondary is open ($I_2 = 0$) and primary draws only tiny no-load current $I_0$ ($2\\%–5\\%$ of rated). Since $P_{\\text{cu}} \\propto I^2$, copper loss ($I_0^2 R_1$) is $<0.25\\%$ of full-load copper loss, so $W_0 \\approx P_i$.\n- **In SC Test:** Only $5\\%–10\\%$ of rated voltage $V_{\\text{sc}}$ is applied to circulate rated current. Since core flux $\\Phi_m \\propto V$, $B_m$ is $5\\%–10\\%$, making iron loss ($\\propto B_m^2$) $<1\\%$ of normal, so $W_{\\text{sc}} \\approx P_{\\text{cu,FL}}$."
    },
    {
      id: "u2-s3-q8",
      level: "medium",
      marks: "4M",
      q: "In a Short Circuit test on the HV side of a $10\\text{ kVA}$, $200\\text{ V}/400\\text{ V}$ transformer, the readings are $V_{\\text{sc}} = 25\\text{ V}$, $I_{\\text{sc}} = 25\\text{ A}$, $W_{\\text{sc}} = 250\\text{ W}$. Find $Z_{02}$, $R_{02}$, and $X_{02}$ referred to the HV side.",
      ans: "1. Rated HV current: $I_{2,\\text{rated}} = \\frac{10{,}000}{400} = 25\\text{ A} = I_{\\text{sc}}$.\n2. $Z_{02} = \\frac{V_{\\text{sc}}}{I_{\\text{sc}}} = \\frac{25}{25} = 1.0\\,\\Omega$.\n3. $R_{02} = \\frac{W_{\\text{sc}}}{I_{\\text{sc}}^2} = \\frac{250}{25^2} = \\frac{250}{625} = 0.4\\,\\Omega$.\n4. $X_{02} = \\sqrt{Z_{02}^2 - R_{02}^2} = \\sqrt{1.0^2 - 0.4^2} = \\sqrt{0.84} \\approx 0.917\\,\\Omega$.\n**Final Answer:** $Z_{02} = 1.0\\,\\Omega$, $R_{02} = 0.4\\,\\Omega$, $X_{02} \\approx 0.917\\,\\Omega$."
    },
    {
      id: "u2-s3-q9",
      level: "hard",
      marks: "6M",
      q: "Tests on a $20\\text{ kVA}$, $200\\text{ V}/400\\text{ V}$, $50\\text{ Hz}$ single-phase transformer gave: OC test (LV): $200\\text{ V}, 2\\text{ A}, 160\\text{ W}$; SC test (HV): $18\\text{ V}, 50\\text{ A}, 250\\text{ W}$. Find (a) shunt parameters $R_0, X_m$ (LV side) and (b) efficiency at $75\\%$ load and $0.85$ lagging PF.",
      ans: "1. **From OC Test:**\n   - $\\cos\\phi_0 = \\frac{160}{200 \\times 2} = 0.4 \\implies I_w = 2 \\times 0.4 = 0.8\\text{ A}$, $I_m = \\sqrt{2^2 - 0.8^2} \\approx 1.833\\text{ A}$.\n   - $R_0 = \\frac{200}{0.8} = 250\\,\\Omega$, $X_m = \\frac{200}{1.833} \\approx 109.1\\,\\Omega$.\n2. **Efficiency at $x = 0.75$, $\\cos\\phi = 0.85$:**\n   - Rated HV current $= \\frac{20{,}000}{400} = 50\\text{ A} = I_{\\text{sc}}$, so $P_{\\text{cu,FL}} = 250\\text{ W}$, $P_i = 160\\text{ W}$.\n   - $P_{\\text{out}} = 0.75 \\times 20{,}000 \\times 0.85 = 12{,}750\\text{ W}$.\n   - $P_{\\text{loss}} = 160 + (0.75)^2(250) = 160 + 140.625 = 300.625\\text{ W}$.\n   - $\\eta = \\frac{12{,}750}{12{,}750 + 300.625} \\times 100\\% \\approx 97.70\\%$.\n**Final Answer:** $R_0 = 250\\,\\Omega, X_m = 109.1\\,\\Omega$; $\\eta \\approx 97.70\\%$."
    },
    {
      id: "u2-s3-q10",
      level: "hard",
      marks: "6M",
      q: "If the SC test on a $25\\text{ kVA}$, $250\\text{ V}/500\\text{ V}$ transformer is performed at $40\\text{ A}$ (instead of rated $50\\text{ A}$ HV current) and the wattmeter reads $320\\text{ W}$, find the actual full-load copper loss $P_{\\text{cu,FL}}$. Also, if iron loss is $225\\text{ W}$, find the load kVA for maximum efficiency.",
      ans: "1. Copper loss scales with $I^2$:\n   $$P_{\\text{cu,FL}} = W_{\\text{sc}} \\left(\\frac{I_{\\text{rated}}}{I_{\\text{sc}}}\\right)^2 = 320 \\left(\\frac{50}{40}\\right)^2 = 320 \\times 1.5625 = 500\\text{ W}$$\n2. Load fraction for maximum efficiency:\n   $$x_{\\max} = \\sqrt{\\frac{P_i}{P_{\\text{cu,FL}}}} = \\sqrt{\\frac{225}{500}} = \\sqrt{0.45} \\approx 0.6708$$\n3. Load kVA at $\\eta_{\\max}$:\n   $$\\text{kVA}_{\\max\\eta} = 0.6708 \\times 25 \\approx 16.77\\text{ kVA}$$\n**Final Answer:** $P_{\\text{cu,FL}} = 500\\text{ W}$, $\\text{kVA}_{\\max\\eta} \\approx 16.77\\text{ kVA}$."
    }
  ],

  "u2-s4": [
    {
      id: "u2-s4-q1",
      level: "easy",
      marks: "1M",
      q: "State Fleming's Left-Hand Rule and identify the role of the commutator in a DC motor.",
      ans: "- **Fleming's Left-Hand Rule:** Stretch the thumb, forefinger, and middle finger of the left hand mutually perpendicular: Forefinger = Magnetic Field ($N \\to S$), Middle Finger = Armature Current ($I$), Thumb = Force/Motion ($F$).\n- **Commutator:** Acts as a mechanical inverter that reverses current in each armature coil every half-revolution so torque stays unidirectional."
    },
    {
      id: "u2-s4-q2",
      level: "easy",
      marks: "2M",
      q: "What is Back EMF ($E_b$) in a DC motor? Why is a 3-point starter required at standstill?",
      ans: "When the armature rotates in the magnetic field, its conductors cut flux and induce an EMF $E_b = \\frac{P \\Phi Z N}{60 A}$ opposing the supply voltage $V$ ($I_a = \\frac{V - E_b}{R_a}$). At standstill ($N = 0$), $E_b = 0$, so direct connection draws a huge starting current $V / R_a$ ($10–25\\times$ rated) that can burn the armature. A starter inserts series resistance to limit this current."
    },
    {
      id: "u2-s4-q3",
      level: "easy",
      marks: "2M",
      q: "A 6-pole, $50\\text{ Hz}$, 3-phase induction motor runs at $960\\text{ RPM}$. Calculate its synchronous speed $N_s$, percentage slip $s$, and rotor frequency $f_r$.",
      ans: "1. Synchronous speed: $N_s = \\frac{120 f}{P} = \\frac{120 \\times 50}{6} = 1000\\text{ RPM}$.\n2. Slip: $s = \\frac{N_s - N}{N_s} = \\frac{1000 - 960}{1000} = 0.04 = 4\\%$.\n3. Rotor frequency: $f_r = s f = 0.04 \\times 50 = 2\\text{ Hz}$.\n**Final Answer:** $N_s = 1000\\text{ RPM}$, $s = 4\\%$, $f_r = 2\\text{ Hz}$."
    },
    {
      id: "u2-s4-q4",
      level: "easy",
      marks: "2M",
      q: "Why can a 3-phase induction motor NEVER run at synchronous speed ($N = N_s$)?",
      ans: "If $N = N_s$, the relative speed between the stator Rotating Magnetic Field (RMF) and the rotor would be zero ($N_s - N = 0$). Consequently, zero flux would be cut by the rotor bars, inducing zero rotor EMF, zero rotor current, and zero electromagnetic torque, causing the rotor to slow down below $N_s$."
    },
    {
      id: "u2-s4-q5",
      level: "medium",
      marks: "4M",
      q: "A $220\\text{ V}$ DC shunt motor has $R_a = 0.4\\,\\Omega$ and draws $I_a = 25\\text{ A}$ at full load. Calculate (a) full-load back EMF $E_b$, (b) mechanical power developed $P_m$, and (c) direct-on-line starting current without a starter.",
      ans: "1. Back EMF: $E_b = V - I_a R_a = 220 - (25 \\times 0.4) = 220 - 10 = 210\\text{ V}$.\n2. Mechanical power developed: $P_m = E_b I_a = 210 \\times 25 = 5250\\text{ W} = 5.25\\text{ kW}$.\n3. Starting current ($E_b = 0$): $I_{a,\\text{start}} = \\frac{220}{0.4} = 550\\text{ A}$.\n**Final Answer:** $E_b = 210\\text{ V}$, $P_m = 5.25\\text{ kW}$, $I_{a,\\text{start}} = 550\\text{ A}$."
    },
    {
      id: "u2-s4-q6",
      level: "medium",
      marks: "4M",
      q: "Compare the three speed control methods of a DC shunt motor (Field Flux Control, Armature Resistance Control, and Armature Voltage / Ward-Leonard Control) with respect to speed range and efficiency.",
      ans: "1. **Field Flux Control ($\\Phi \\downarrow$):** Rheostat in series with shunt field; gives speeds **above rated speed**; **very high efficiency** (constant-power drive).\n2. **Armature Resistance Control ($R_{\\text{ext}} \\uparrow$):** Rheostat in series with armature; gives speeds **below rated speed**; **low efficiency** due to $I_a^2 R_{\\text{ext}}$ heat loss (constant-torque drive).\n3. **Armature Voltage / Ward-Leonard:** Variable DC supply to armature with constant field; gives **wide smooth control (0 to rated + reverse)**; **high efficiency** but high initial cost."
    },
    {
      id: "u2-s4-q7",
      level: "medium",
      marks: "4M",
      q: "Compare Squirrel-Cage and Slip-Ring (Wound-Rotor) 3-phase induction motors across rotor construction, starting torque, maintenance, and applications.",
      ans: "| Feature | Squirrel-Cage IM | Slip-Ring (Wound-Rotor) IM |\n|---|---|---|\n| **Rotor** | Skewed Cu/Al bars shorted by end rings | 3-phase insulated winding + 3 slip rings & brushes |\n| **Starting Torque** | Moderate ($\\approx 1.5\\times$ FL) | Very high ($\\approx 2.5\\times$ FL) via external $R$ |\n| **Maintenance** | Practically zero | Higher (brush/slip-ring wear) |\n| **Applications** | Pumps, fans, conveyors, lathes | Cranes, hoists, elevators, crushers |"
    },
    {
      id: "u2-s4-q8",
      level: "medium",
      marks: "4M",
      q: "Explain using the Double-Field Revolving Theory why a single-phase induction motor is NOT self-starting, and how the Split-Phase principle makes it self-starting.",
      ans: "1. **Double-Field Revolving Theory:** A single-phase pulsating field $\\Phi_m \\cos(\\omega t)$ resolves into two equal opposite rotating fields ($+N_s$ forward, $-N_s$ backward). At standstill ($N = 0$), forward torque $T_f$ equals backward torque $T_b$, so net starting torque $T_f - T_b = 0$.\n2. **Split-Phase Self-Starting:** Two stator windings (Main and Auxiliary) are placed $90^\\circ$ apart in space, and a high resistance or series capacitor shifts the auxiliary current $I_a$ by $30^\\circ–90^\\circ$ in time relative to $I_m$, creating an artificial rotating magnetic field that starts the motor. A centrifugal switch disconnects the auxiliary winding at $75\\%–80\\%$ speed."
    },
    {
      id: "u2-s4-q9",
      level: "hard",
      marks: "6M",
      q: "A $230\\text{ V}$ DC shunt motor with $R_a = 0.5\\,\\Omega$ runs at $1200\\text{ RPM}$ drawing $I_a = 20\\text{ A}$. If an external resistance $R_{\\text{ext}} = 1.5\\,\\Omega$ is inserted in series with the armature while load torque remains constant, find the new speed $N_2$.",
      ans: "1. Initial back EMF: $E_{b1} = 230 - (20 \\times 0.5) = 220\\text{ V}$.\n2. Since torque $T \\propto \\Phi I_a$ and shunt flux $\\Phi$ are constant, $I_a = 20\\text{ A}$ remains unchanged.\n3. New back EMF:\n   $$E_{b2} = 230 - 20(0.5 + 1.5) = 230 - 40 = 190\\text{ V}$$\n4. Since $N \\propto E_b / \\Phi$ and $\\Phi$ is constant:\n   $$N_2 = N_1 \\times \\frac{E_{b2}}{E_{b1}} = 1200 \\times \\frac{190}{220} \\approx 1036.4\\text{ RPM}$$\n**Final Answer:** $N_2 \\approx 1036.4\\text{ RPM}$."
    },
    {
      id: "u2-s4-q10",
      level: "hard",
      marks: "6M",
      q: "A $220\\text{ V}$ DC shunt motor with $R_a = 0.5\\,\\Omega$ and $R_{\\text{sh}} = 110\\,\\Omega$ runs at $1000\\text{ RPM}$ taking a line current of $22\\text{ A}$. If the field flux is weakened by $20\\%$ while armature current remains constant, calculate the new speed $N_2$.",
      ans: "1. Shunt field current: $I_{\\text{sh}} = \\frac{220}{110} = 2\\text{ A}$.\n2. Armature current: $I_a = I_L - I_{\\text{sh}} = 22 - 2 = 20\\text{ A}$.\n3. Back EMF (unchanged since $I_a$ is constant): $E_b = 220 - (20 \\times 0.5) = 210\\text{ V}$.\n4. Since $N \\propto \\frac{E_b}{\\Phi}$ and $\\Phi_2 = 0.8 \\Phi_1$:\n   $$\\frac{N_2}{N_1} = \\frac{\\Phi_1}{\\Phi_2} = \\frac{1}{0.8} = 1.25 \\implies N_2 = 1000 \\times 1.25 = 1250\\text{ RPM}$$\n**Final Answer:** $N_2 = 1250\\text{ RPM}$."
    }
  ],
  "u3-s1": [
    {
      id: "u3-s1-q1",
      level: "easy",
      marks: "1M",
      q: "State the forbidden energy gap ($E_g$) values for Silicon (Si) and Germanium (Ge) at room temperature ($300\\text{ K}$).",
      ans: "At room temperature ($300\\text{ K}$):\n- **Silicon (Si):** $E_g \\approx 1.1\\text{ eV}$\n- **Germanium (Ge):** $E_g \\approx 0.72\\text{ eV}$"
    },
    {
      id: "u3-s1-q2",
      level: "easy",
      marks: "2M",
      q: "Classify Insulators, Semiconductors, and Conductors based on their Energy Band Diagrams and forbidden energy gap $E_g$.",
      ans: "1. **Insulators:** Valence and Conduction bands are separated by a huge forbidden gap ($E_g > 5\\text{ eV}$); virtually zero conductivity.\n2. **Semiconductors:** Small forbidden gap ($E_g \\approx 0.7–1.1\\text{ eV}$); thermal energy promotes electrons from VB to CB, giving moderate conductivity.\n3. **Conductors:** Valence and Conduction bands overlap ($E_g = 0\\text{ eV}$); abundant free electrons yield extremely high conductivity."
    },
    {
      id: "u3-s1-q3",
      level: "easy",
      marks: "2M",
      q: "Explain how discrete atomic energy levels split into continuous energy bands when atoms form a solid crystal.",
      ans: "In an isolated atom, electrons occupy sharp discrete energy levels. When $N \\approx 10^{23}\\text{ atoms/cm}^3$ are packed closely ($2–5\\text{ \\AA}$), outer valence electron clouds overlap. By **Pauli's Exclusion Principle**, no two electrons can share the exact same quantum state, so each atomic level splits into $N$ closely spaced sub-levels ($\\approx 10^{-23}\\text{ eV}$ apart), merging into continuous **Energy Bands** (Valence Band and Conduction Band)."
    },
    {
      id: "u3-s1-q4",
      level: "easy",
      marks: "2M",
      q: "Name two pentavalent (donor) impurities and two trivalent (acceptor) impurities used for doping Silicon.",
      ans: "- **Pentavalent (Donor, Group V) Impurities (for N-type):** Phosphorus (P), Arsenic (As), Antimony (Sb).\n- **Trivalent (Acceptor, Group III) Impurities (for P-type):** Boron (B), Gallium (Ga), Indium (In), Aluminum (Al)."
    },
    {
      id: "u3-s1-q5",
      level: "medium",
      marks: "4M",
      q: "Compare Intrinsic, N-type Extrinsic, and P-type Extrinsic semiconductors across dopant type, majority/minority carriers, Fermi level position, and net electric charge.",
      ans: "| Feature | Intrinsic | N-Type Extrinsic | P-Type Extrinsic |\n|---|---|---|---|\n| **Dopant** | None (pure Si/Ge) | Pentavalent (P, As, Sb) | Trivalent (B, Ga, In) |\n| **Majority Carriers** | Equal $e^-$ and $h^+$ ($n = p = n_i$) | Electrons ($n \\approx N_D$) | Holes ($p \\approx N_A$) |\n| **Minority Carriers** | Equal $e^-$ and $h^+$ | Holes ($p = n_i^2 / N_D$) | Electrons ($n = n_i^2 / N_A$) |\n| **Fermi Level** | Middle of $E_g$ | Near Conduction Band ($E_C$) | Near Valence Band ($E_V$) |\n| **Net Charge** | Electrically neutral | Electrically neutral | Electrically neutral |"
    },
    {
      id: "u3-s1-q6",
      level: "medium",
      marks: "2M",
      q: "Why is an N-type or P-type semiconductor electrically neutral overall despite having excess electrons or holes?",
      ans: "In an **N-type** semiconductor, each extra free electron donated by a pentavalent atom is exactly balanced by an immobile positive donor ion ($N_D^+$) fixed in the crystal lattice. In a **P-type** semiconductor, each extra hole is balanced by an immobile negative acceptor ion ($N_A^-$). Thus, total positive charge equals total negative charge ($n + N_A^- = p + N_D^+$)."
    },
    {
      id: "u3-s1-q7",
      level: "medium",
      marks: "4M",
      q: "State the Mass Action Law for semiconductors. Pure Silicon ($n_i = 1.5 \\times 10^{10}\\text{ cm}^{-3}$) is doped with $N_D = 1.5 \\times 10^{16}\\text{ cm}^{-3}$ Phosphorus atoms. Find the electron and hole concentrations.",
      ans: "**Mass Action Law:** Under thermal equilibrium, the product of electron and hole concentrations is constant: $n \\cdot p = n_i^2$.\n1. Majority electron concentration: $n \\approx N_D = 1.5 \\times 10^{16}\\text{ cm}^{-3}$.\n2. Minority hole concentration:\n   $$p = \\frac{n_i^2}{N_D} = \\frac{(1.5 \\times 10^{10})^2}{1.5 \\times 10^{16}} = \\frac{2.25 \\times 10^{20}}{1.5 \\times 10^{16}} = 1.5 \\times 10^4\\text{ cm}^{-3}$$\n**Final Answer:** $n = 1.5 \\times 10^{16}\\text{ cm}^{-3}$, $p = 1.5 \\times 10^4\\text{ cm}^{-3}$."
    },
    {
      id: "u3-s1-q8",
      level: "medium",
      marks: "4M",
      q: "Explain the effect of temperature on the electrical conductivity of a semiconductor versus a metal conductor.",
      ans: "- **Semiconductors (Negative Temperature Coefficient of Resistance):** Increasing temperature breaks more covalent bonds, exponentially increasing carrier concentration $n_i$, so **conductivity increases** (resistance decreases).\n- **Metals (Positive Temperature Coefficient of Resistance):** Carrier density is already fixed; higher temperature increases lattice vibrations (phonon scattering), reducing mobility, so **conductivity decreases** (resistance increases)."
    },
    {
      id: "u3-s1-q9",
      level: "hard",
      marks: "4M",
      q: "Calculate the electrical conductivity $\\sigma_i$ and resistivity $\\rho_i$ of intrinsic Silicon at $300\\text{ K}$, given $n_i = 1.5 \\times 10^{10}\\text{ cm}^{-3}$, $\\mu_n = 1350\\text{ cm}^2/\\text{V}\\cdot\\text{s}$, $\\mu_p = 480\\text{ cm}^2/\\text{V}\\cdot\\text{s}$, and $q = 1.6 \\times 10^{-19}\\text{ C}$.",
      ans: "1. Intrinsic conductivity formula:\n   $$\\sigma_i = q n_i (\\mu_n + \\mu_p)$$\n2. Substitute values:\n   $$\\sigma_i = (1.6 \\times 10^{-19})(1.5 \\times 10^{10})(1350 + 480)$$\n   $$\\sigma_i = (2.4 \\times 10^{-9})(1830) = 4.392 \\times 10^{-6}\\text{ S/cm}$$\n3. Resistivity:\n   $$\\rho_i = \\frac{1}{\\sigma_i} = \\frac{1}{4.392 \\times 10^{-6}} \\approx 2.277 \\times 10^5\\,\\Omega\\cdot\\text{cm}$$\n**Final Answer:** $\\sigma_i \\approx 4.39 \\times 10^{-6}\\text{ S/cm}$, $\\rho_i \\approx 2.28 \\times 10^5\\,\\Omega\\cdot\\text{cm}$."
    },
    {
      id: "u3-s1-q10",
      level: "hard",
      marks: "6M",
      q: "A Silicon bar is doped with Boron to a concentration $N_A = 10^{17}\\text{ cm}^{-3}$. Given $n_i = 1.5 \\times 10^{10}\\text{ cm}^{-3}$, $\\mu_p = 480\\text{ cm}^2/\\text{V}\\cdot\\text{s}$, and $q = 1.6 \\times 10^{-19}\\text{ C}$, find (a) semiconductor type, (b) majority and minority carrier concentrations, and (c) conductivity $\\sigma_p$.",
      ans: "1. **Type:** Boron is trivalent (acceptor), so it is a **P-type** semiconductor.\n2. **Carrier Concentrations:**\n   - Majority holes: $p \\approx N_A = 10^{17}\\text{ cm}^{-3}$.\n   - Minority electrons: $n = \\frac{n_i^2}{N_A} = \\frac{(1.5 \\times 10^{10})^2}{10^{17}} = 2.25 \\times 10^3\\text{ cm}^{-3}$.\n3. **Conductivity:** Since $p \\gg n$, $\\sigma_p \\approx q N_A \\mu_p$:\n   $$\\sigma_p = (1.6 \\times 10^{-19})(10^{17})(480) = 7.68\\text{ S/cm}$$\n**Final Answer:** P-type; $p = 10^{17}\\text{ cm}^{-3}$, $n = 2.25 \\times 10^3\\text{ cm}^{-3}$; $\\sigma_p = 7.68\\text{ S/cm}$."
    }
  ],

  "u3-s2": [
    {
      id: "u3-s2-q1",
      level: "easy",
      marks: "1M",
      q: "What is the barrier potential ($V_B$) of a Silicon and a Germanium P-N junction diode at $300\\text{ K}$?",
      ans: "At $300\\text{ K}$, the built-in barrier (cut-in) potential is approximately **$0.7\\text{ V}$ for Silicon** and **$0.3\\text{ V}$ for Germanium**."
    },
    {
      id: "u3-s2-q2",
      level: "easy",
      marks: "2M",
      q: "Explain why a P-N junction cannot be formed simply by pressing a separate P-type block and N-type block together.",
      ans: "Mechanically pressing two separate blocks leaves microscopic surface roughness, air gaps, and oxide layers that create crystal lattice discontinuities and block continuous charge-carrier diffusion. A working P-N junction must be grown inside a **single continuous semiconductor crystal** via diffusion, alloying, or ion implantation."
    },
    {
      id: "u3-s2-q3",
      level: "easy",
      marks: "2M",
      q: "What happens to the width of the depletion region when a P-N junction diode is (a) Forward Biased and (b) Reverse Biased?",
      ans: "- **Forward Bias ($P$ to $+$, $N$ to $-$):** The applied voltage opposes the built-in barrier, so the depletion region **narrows**, allowing heavy majority-carrier current once $V > V_\\gamma$.\n- **Reverse Bias ($P$ to $-$, $N$ to $+$):** Majority carriers are pulled away from the junction, so the depletion region **widens**, blocking majority current (only tiny reverse saturation current $I_0$ flows)."
    },
    {
      id: "u3-s2-q4",
      level: "easy",
      marks: "2M",
      q: "Compare an Ideal Diode with a Practical Silicon Diode across cut-in voltage, forward resistance, reverse resistance, and reverse leakage current.",
      ans: "| Parameter | Ideal Diode | Practical Silicon Diode |\n|---|---|---|\n| **Cut-in Voltage ($V_\\gamma$)** | $0\\text{ V}$ | $0.7\\text{ V}$ |\n| **Forward Resistance ($r_f$)** | $0\\,\\Omega$ (Short) | $5–25\\,\\Omega$ |\n| **Reverse Resistance ($r_r$)** | $\\infty$ (Open) | $10^8–10^9\\,\\Omega$ |\n| **Reverse Leakage ($I_0$)** | $0\\text{ A}$ | Nanoamperes (nA) |"
    },
    {
      id: "u3-s2-q5",
      level: "medium",
      marks: "4M",
      q: "Explain step-by-step how the depletion region and barrier potential form in an unbiased (zero-bias) P-N junction.",
      ans: "1. **Concentration Gradient:** P-side has abundant holes; N-side has abundant electrons.\n2. **Diffusion:** Holes diffuse $P \\to N$ and electrons diffuse $N \\to P$.\n3. **Recombination & Uncovered Ions:** Crossing carriers recombine near the junction, uncovering immobile negative acceptor ions ($N_A^-$) on the P-side and positive donor ions ($N_D^+$) on the N-side.\n4. **Depletion Zone & Barrier:** This ion layer ($0.5–1\\,\\mu\\text{m}$ wide) is depleted of mobile carriers and creates an internal electric field ($N \\to P$) with barrier potential $V_B$ ($0.7\\text{ V}$ Si / $0.3\\text{ V}$ Ge) that stops further net diffusion at equilibrium."
    },
    {
      id: "u3-s2-q6",
      level: "medium",
      marks: "2M",
      q: "A $10\\text{ V}$ DC source is connected in series with a Silicon diode ($V_\\gamma = 0.7\\text{ V}$, $r_f = 0\\,\\Omega$) and a $930\\,\\Omega$ resistor in forward bias. Calculate the diode current $I_D$ and output voltage across the resistor.",
      ans: "Using the 2nd approximation (Constant Voltage Drop model):\n1. Voltage across resistor: $V_R = V_s - V_\\gamma = 10 - 0.7 = 9.3\\text{ V}$.\n2. Diode current: $I_D = \\frac{V_R}{R} = \\frac{9.3}{930} = 0.01\\text{ A} = 10\\text{ mA}$.\n**Final Answer:** $I_D = 10\\text{ mA}$, $V_R = 9.3\\text{ V}$."
    },
    {
      id: "u3-s2-q7",
      level: "medium",
      marks: "4M",
      q: "Distinguish between Zener Breakdown and Avalanche Breakdown in a reverse-biased P-N junction diode.",
      ans: "- **Zener Breakdown:** Occurs in **heavily doped** junctions with very thin depletion layers at low reverse voltages ($< 5–6\\text{ V}$). Intense electric field directly ruptures covalent bonds (quantum tunneling).\n- **Avalanche Breakdown:** Occurs in **lightly doped** junctions with wide depletion layers at higher reverse voltages ($> 6–8\\text{ V}$). Thermally generated minority carriers gain high kinetic energy and collide with lattice atoms, knocking out more electron-hole pairs in a chain reaction (impact ionization)."
    },
    {
      id: "u3-s2-q8",
      level: "medium",
      marks: "4M",
      q: "Describe the three diode circuit approximations (Ideal, Constant Voltage Drop, and Piecewise Linear) and state when each is used.",
      ans: "1. **1st Approximation (Ideal Switch):** $V_\\gamma = 0\\text{ V}, r_f = 0\\,\\Omega$. Used for quick estimates when supply voltage $V_s \\gg 0.7\\text{ V}$.\n2. **2nd Approximation (Constant Voltage Drop):** Ideal switch in series with $V_\\gamma$ ($0.7\\text{ V}$ Si / $0.3\\text{ V}$ Ge). Standard model for most circuit analysis.\n3. **3rd Approximation (Piecewise Linear):** Ideal switch + $V_\\gamma$ + bulk forward resistance $r_f$. Used in high-current or precision design where $I_D r_f$ drop is significant."
    },
    {
      id: "u3-s2-q9",
      level: "hard",
      marks: "4M",
      q: "A Silicon diode with $V_\\gamma = 0.7\\text{ V}$ and bulk forward resistance $r_f = 10\\,\\Omega$ is connected in series with a $490\\,\\Omega$ resistor across a $12.7\\text{ V}$ DC supply. Using the 3rd approximation, find the diode current $I_D$ and actual diode terminal voltage $V_D$.",
      ans: "1. Total loop resistance: $R_T = R + r_f = 490 + 10 = 500\\,\\Omega$.\n2. Diode current:\n   $$I_D = \\frac{V_s - V_\\gamma}{R + r_f} = \\frac{12.7 - 0.7}{500} = \\frac{12.0}{500} = 0.024\\text{ A} = 24\\text{ mA}$$\n3. Actual diode voltage:\n   $$V_D = V_\\gamma + I_D r_f = 0.7 + (0.024 \\times 10) = 0.7 + 0.24 = 0.94\\text{ V}$$\n**Final Answer:** $I_D = 24\\text{ mA}$, $V_D = 0.94\\text{ V}$."
    },
    {
      id: "u3-s2-q10",
      level: "hard",
      marks: "4M",
      q: "Write the Shockley Diode Equation and define every term. Calculate the thermal voltage $V_T$ at $T = 300\\text{ K}$ ($k = 1.38 \\times 10^{-23}\\text{ J/K}$, $q = 1.6 \\times 10^{-19}\\text{ C}$).",
      ans: "**Shockley Equation:** $I_D = I_0 \\left(e^{\\frac{V_D}{\\eta V_T}} - 1\\right)$, where $I_D$ = diode current, $I_0$ = reverse saturation current, $V_D$ = applied diode voltage, $\\eta$ = ideality factor ($1$ for Ge, $\\approx 2$ for Si at low current), and $V_T = \\frac{k T}{q}$ = thermal voltage.\n**Thermal Voltage at $300\\text{ K}$:**\n$$V_T = \\frac{1.38 \\times 10^{-23} \\times 300}{1.6 \\times 10^{-19}} \\approx 0.02588\\text{ V} \\approx 25.9\\text{ mV}$$"
    }
  ],

  "u3-s3": [
    {
      id: "u3-s3-q1",
      level: "easy",
      marks: "2M",
      q: "Define Ripple Factor ($\\gamma$) and Peak Inverse Voltage (PIV) of a rectifier circuit.",
      ans: "- **Ripple Factor ($\\gamma$):** Ratio of the RMS value of the AC ripple component to the DC output voltage: $\\gamma = \\frac{V_{\\text{ac,rms}}}{V_{\\text{dc}}} = \\sqrt{\\left(\\frac{V_{\\text{rms}}}{V_{\\text{dc}}}\\right)^2 - 1}$. Smaller $\\gamma$ means purer DC.\n- **Peak Inverse Voltage (PIV):** The maximum reverse voltage that an OFF (non-conducting) diode must withstand without breaking down."
    },
    {
      id: "u3-s3-q2",
      level: "easy",
      marks: "2M",
      q: "State the ideal values of $V_{\\text{dc}}$, $V_{\\text{rms}}$, ripple factor $\\gamma$, maximum efficiency $\\eta_{\\max}$, and PIV for a Half-Wave Rectifier (HWR).",
      ans: "For an ideal HWR with peak input $V_m$:\n- $V_{\\text{dc}} = \\frac{V_m}{\\pi} \\approx 0.318 V_m$\n- $V_{\\text{rms}} = \\frac{V_m}{2} = 0.500 V_m$\n- Ripple Factor $\\gamma = 1.21$\n- Max Efficiency $\\eta_{\\max} = 40.6\\%$\n- $\\text{PIV} = V_m$ (ripple frequency $f_{\\text{out}} = f_{\\text{in}}$)"
    },
    {
      id: "u3-s3-q3",
      level: "easy",
      marks: "2M",
      q: "Distinguish between a Clipper (Limiter) circuit and a Clamper (DC Restorer) circuit.",
      ans: "- **Clipper:** Removes/slices off portions of an AC waveform above or below a reference voltage using diodes and resistors (no capacitor required); alters the waveform shape.\n- **Clamper:** Shifts the entire waveform vertically to a new DC reference level using a capacitor, diode, and resistor ($RC \\gg T/2$); preserves the waveform shape and peak-to-peak swing ($2V_m$)."
    },
    {
      id: "u3-s3-q4",
      level: "easy",
      marks: "2M",
      q: "A Half-Wave Rectifier is fed from a $50\\text{ Hz}$ AC supply with peak secondary voltage $V_m = 31.4\\text{ V}$ across a $100\\,\\Omega$ load. Find the DC load voltage $V_{\\text{dc}}$, DC load current $I_{\\text{dc}}$, and output ripple frequency.",
      ans: "1. $V_{\\text{dc}} = \\frac{V_m}{\\pi} = \\frac{31.4}{3.14} = 10\\text{ V}$.\n2. $I_{\\text{dc}} = \\frac{V_{\\text{dc}}}{R_L} = \\frac{10}{100} = 0.1\\text{ A} = 100\\text{ mA}$.\n3. Output ripple frequency for HWR: $f_{\\text{out}} = f_{\\text{in}} = 50\\text{ Hz}$.\n**Final Answer:** $V_{\\text{dc}} = 10\\text{ V}$, $I_{\\text{dc}} = 100\\text{ mA}$, $f_{\\text{out}} = 50\\text{ Hz}$."
    },
    {
      id: "u3-s3-q5",
      level: "medium",
      marks: "4M",
      q: "Compare Half-Wave (HWR), Full-Wave Center-Tapped (FWR), and Bridge Rectifiers across number of diodes, $\\eta_{\\max}$, ripple factor $\\gamma$, PIV, and output ripple frequency.",
      ans: "| Parameter | Half-Wave (HWR) | Center-Tapped FWR | Bridge Rectifier |\n|---|---|---|---|\n| **Diodes** | $1$ | $2$ | $4$ |\n| **Max Efficiency ($\\eta_{\\max}$)** | $40.6\\%$ | $81.2\\%$ | $81.2\\%$ |\n| **Ripple Factor ($\\gamma$)** | $1.21$ | $0.482$ | $0.482$ |\n| **PIV per Diode** | $V_m$ | $2V_m$ | $V_m$ |\n| **Ripple Frequency** | $f_{\\text{in}}$ | $2 f_{\\text{in}}$ | $2 f_{\\text{in}}$ |"
    },
    {
      id: "u3-s3-q6",
      level: "medium",
      marks: "4M",
      q: "Explain with a clear proof why the Peak Inverse Voltage (PIV) of each diode in a Center-Tapped Full-Wave Rectifier is $2V_m$, whereas in a Bridge Rectifier it is only $V_m$.",
      ans: "- **Center-Tapped FWR:** At the positive peak, top half A is $+V_m$ and bottom half B is $-V_m$ relative to center tap O. Diode $D_1$ is ON (short), placing $+V_m$ on the joined cathodes, while $D_2$'s anode is at $-V_m$. Thus reverse voltage across OFF diode $D_2$ is $+V_m - (-V_m) = 2V_m$.\n- **Bridge Rectifier:** During the positive peak, two conducting diodes connect the load directly across the secondary ($V_m$), while the two OFF diodes sit in parallel with the secondary voltage, so each OFF diode experiences only $V_m$."
    },
    {
      id: "u3-s3-q7",
      level: "medium",
      marks: "4M",
      q: "A Full-Wave Bridge Rectifier uses 4 ideal diodes and is connected to a $24\\text{ V}$ (RMS), $50\\text{ Hz}$ secondary winding feeding a $200\\,\\Omega$ load. Calculate $V_m$, $V_{\\text{dc}}$, $I_{\\text{dc}}$, PIV, and output ripple frequency.",
      ans: "1. Peak secondary voltage: $V_m = V_{\\text{rms}} \\sqrt{2} = 24 \\times 1.4142 \\approx 33.94\\text{ V}$.\n2. DC output voltage: $V_{\\text{dc}} = \\frac{2 V_m}{\\pi} = \\frac{2 \\times 33.94}{3.1416} \\approx 21.61\\text{ V}$.\n3. DC load current: $I_{\\text{dc}} = \\frac{21.61}{200} \\approx 108.0\\text{ mA}$.\n4. PIV (Bridge): $\\text{PIV} = V_m \\approx 33.94\\text{ V}$.\n5. Output ripple frequency: $f_{\\text{out}} = 2 f_{\\text{in}} = 100\\text{ Hz}$.\n**Final Answer:** $V_m = 33.94\\text{ V}$, $V_{\\text{dc}} = 21.61\\text{ V}$, $I_{\\text{dc}} = 108\\text{ mA}$, $\\text{PIV} = 33.94\\text{ V}$, $f_{\\text{out}} = 100\\text{ Hz}$."
    },
    {
      id: "u3-s3-q8",
      level: "medium",
      marks: "4M",
      q: "Explain the operation of a Positive Clamper and a Negative Clamper when fed with a sinusoidal input of peak amplitude $V_m = 10\\text{ V}$.",
      ans: "- **Positive Clamper (Diode points UP, anode grounded):** During the negative half-cycle ($-10\\text{ V}$), the diode conducts and charges capacitor $C$ to $V_C = 10\\text{ V}$ (right plate $+$). Thereafter, $v_{\\text{out}} = v_{\\text{in}} + 10\\text{ V}$, shifting the $[-10\\text{ V}, +10\\text{ V}]$ wave upward to **$[0\\text{ V}, +20\\text{ V}]$**.\n- **Negative Clamper (Diode points DOWN, cathode grounded):** During the positive half-cycle ($+10\\text{ V}$), the diode conducts and charges $C$ to $10\\text{ V}$ (left plate $+$). Thereafter, $v_{\\text{out}} = v_{\\text{in}} - 10\\text{ V}$, shifting the wave downward to **$[-20\\text{ V}, 0\\text{ V}]$**."
    },
    {
      id: "u3-s3-q9",
      level: "hard",
      marks: "6M",
      q: "Derive the DC average voltage $V_{\\text{dc}}$, RMS voltage $V_{\\text{rms}}$, and Ripple Factor $\\gamma$ for an ideal Full-Wave Rectifier.",
      ans: "1. **DC Average Voltage (over half-period $\\pi$):**\n   $$V_{\\text{dc}} = \\frac{1}{\\pi} \\int_0^\\pi V_m \\sin(\\omega t)\\,d(\\omega t) = \\frac{V_m}{\\pi} [-\\cos(\\omega t)]_0^\\pi = \\frac{2 V_m}{\\pi} \\approx 0.636 V_m$$\n2. **RMS Voltage:** Because squaring full-wave rectified sine equals squaring a full sine wave:\n   $$V_{\\text{rms}} = \\frac{V_m}{\\sqrt{2}} \\approx 0.707 V_m$$\n3. **Ripple Factor:**\n   $$\\gamma = \\sqrt{\\left(\\frac{V_{\\text{rms}}}{V_{\\text{dc}}}\\right)^2 - 1} = \\sqrt{\\left(\\frac{V_m / \\sqrt{2}}{2 V_m / \\pi}\\right)^2 - 1} = \\sqrt{\\left(\\frac{\\pi}{2\\sqrt{2}}\\right)^2 - 1} = \\sqrt{(1.1107)^2 - 1} \\approx 0.482$$"
    },
    {
      id: "u3-s3-q10",
      level: "hard",
      marks: "4M",
      q: "A shunt capacitor filter is connected across the output of a full-wave rectifier ($f_{\\text{in}} = 50\\text{ Hz}$, $V_m = 20\\text{ V}$, $R_L = 1\\text{ k}\\Omega$, $C = 1000\\,\\mu\\text{F}$). Explain how the capacitor reduces ripple and estimate the peak-to-peak ripple voltage $V_{r(\\text{pp})} \\approx \\frac{I_{\\text{dc}}}{f_{\\text{out}} C}$.",
      ans: "1. **Filter Action:** The capacitor charges rapidly to $V_m$ during diode conduction peaks and discharges slowly through $R_L$ when the diodes are OFF, filling in the valleys between pulses.\n2. **Ripple Calculation:**\n   - Output ripple frequency for FWR: $f_{\\text{out}} = 2 \\times 50 = 100\\text{ Hz}$.\n   - Approximate DC current: $I_{\\text{dc}} \\approx \\frac{V_m}{R_L} = \\frac{20}{1000} = 20\\text{ mA}$.\n   - Peak-to-peak ripple voltage:\n     $$V_{r(\\text{pp})} \\approx \\frac{0.02}{100 \\times 1000 \\times 10^{-6}} = \\frac{0.02}{0.1} = 0.2\\text{ V}$$\n**Final Answer:** $V_{r(\\text{pp})} \\approx 0.2\\text{ V}$."
    }
  ],

  "u3-s4": [
    {
      id: "u3-s4-q1",
      level: "easy",
      marks: "1M",
      q: "Why is a BJT called a 'Bipolar' device, and what is the meaning of the arrow on its Emitter terminal?",
      ans: "- **Bipolar:** Conduction inside a BJT involves **both** charge-carrier polarities: electrons ($e^-$) and holes ($h^+$).\n- **Emitter Arrow:** Indicates the direction of **conventional emitter current $I_E$** — pointing **OUTWARD** for NPN ('Not Pointing iN') and **INWARD** for PNP ('Points iN Proudly')."
    },
    {
      id: "u3-s4-q2",
      level: "easy",
      marks: "2M",
      q: "Compare the doping level and physical width/area of the Emitter, Base, and Collector regions of a BJT.",
      ans: "1. **Emitter (E):** Heavily doped, moderate area — injects abundant majority carriers into the base.\n2. **Base (B):** Lightly doped, extremely thin ($\\approx 1\\,\\mu\\text{m}$) — passes $>95\\%$ of carriers to collector with minimal recombination.\n3. **Collector (C):** Moderately doped, **largest area** — collects carriers and dissipates heat."
    },
    {
      id: "u3-s4-q3",
      level: "easy",
      marks: "2M",
      q: "State the biasing conditions of the Emitter–Base ($J_E$) and Collector–Base ($J_C$) junctions for the Active, Saturation, and Cut-off regions of a BJT.",
      ans: "1. **Active Region (Amplifier):** $J_E$ Forward-Biased, $J_C$ Reverse-Biased ($I_C = \\beta I_B$).\n2. **Saturation Region (Closed/ON Switch):** $J_E$ Forward-Biased, $J_C$ Forward-Biased ($V_{CE(\\text{sat})} \\approx 0.2\\text{ V}$).\n3. **Cut-off Region (Open/OFF Switch):** $J_E$ Reverse-Biased, $J_C$ Reverse-Biased ($I_C \\approx 0$)."
    },
    {
      id: "u3-s4-q4",
      level: "easy",
      marks: "2M",
      q: "A BJT has $\\alpha = 0.98$ and emitter current $I_E = 5\\text{ mA}$. Calculate $\\beta$, collector current $I_C$, and base current $I_B$.",
      ans: "1. $\\beta = \\frac{\\alpha}{1 - \\alpha} = \\frac{0.98}{1 - 0.98} = \\frac{0.98}{0.02} = 49$.\n2. $I_C = \\alpha I_E = 0.98 \\times 5 = 4.9\\text{ mA}$.\n3. $I_B = I_E - I_C = 5 - 4.9 = 0.1\\text{ mA} = 100\\,\\mu\\text{A}$.\n**Final Answer:** $\\beta = 49$, $I_C = 4.9\\text{ mA}$, $I_B = 0.1\\text{ mA}$."
    },
    {
      id: "u3-s4-q5",
      level: "medium",
      marks: "4M",
      q: "Derive the exact relationship $\\beta = \\frac{\\alpha}{1 - \\alpha}$ and $\\alpha = \\frac{\\beta}{1 + \\beta}$ between Common-Base gain $\\alpha$ and Common-Emitter gain $\\beta$.",
      ans: "1. From Kirchhoff's current balance: $I_E = I_B + I_C$.\n2. Divide through by $I_C$: $\\frac{I_E}{I_C} = \\frac{I_B}{I_C} + 1$.\n3. Substitute $\\alpha = \\frac{I_C}{I_E}$ and $\\beta = \\frac{I_C}{I_B}$:\n   $$\\frac{1}{\\alpha} = \\frac{1}{\\beta} + 1 = \\frac{1 + \\beta}{\\beta} \\implies \\alpha = \\frac{\\beta}{1 + \\beta}$$\n4. Rearranging for $\\beta$:\n   $$\\frac{1}{\\beta} = \\frac{1}{\\alpha} - 1 = \\frac{1 - \\alpha}{\\alpha} \\implies \\beta = \\frac{\\alpha}{1 - \\alpha}$$"
    },
    {
      id: "u3-s4-q6",
      level: "medium",
      marks: "2M",
      q: "Why are NPN transistors preferred over PNP transistors in most modern electronic circuits and ICs?",
      ans: "In NPN transistors, the majority carriers are **free electrons**, which have nearly $3\\times$ higher mobility in Silicon ($\\mu_n \\approx 1350\\text{ cm}^2/\\text{V}\\cdot\\text{s}$) than holes ($\\mu_p \\approx 480\\text{ cm}^2/\\text{V}\\cdot\\text{s}$). This gives NPN transistors **faster switching speed** and wider bandwidth, and they naturally use standard positive $+V_{CC}$ ground-referenced supplies."
    },
    {
      id: "u3-s4-q7",
      level: "medium",
      marks: "4M",
      q: "Explain the Early Effect (Base-Width Modulation) and its effect on the Common-Base input and output characteristics.",
      ans: "**Early Effect:** As the reverse-bias voltage $V_{CB}$ (or $V_{CE}$) increases, the collector–base depletion layer widens deeper into the thin base, shrinking the effective base width.\n- **Effect on Input Curve:** Narrower base means fewer recombinations, so $I_E$ rises slightly for the same $V_{EB}$ (curve shifts slightly left).\n- **Effect on Output Curve:** Collector current $I_C$ increases slightly with $V_{CB}$ instead of staying perfectly horizontal, giving a finite output resistance $r_o$."
    },
    {
      id: "u3-s4-q8",
      level: "medium",
      marks: "4M",
      q: "Compare Common-Base (CB), Common-Emitter (CE), and Common-Collector (CC) BJT configurations across input resistance, output resistance, current gain, and primary application.",
      ans: "| Feature | Common Base (CB) | Common Emitter (CE) | Common Collector (CC) |\n|---|---|---|---|\n| **Input Resistance** | Very low ($20–50\\,\\Omega$) | Moderate ($1–2\\text{ k}\\Omega$) | Very high ($100–500\\text{ k}\\Omega$) |\n| **Output Resistance** | Very high ($100\\text{ k}\\Omega–1\\text{ M}\\Omega$) | High ($20–50\\text{ k}\\Omega$) | Very low ($20–100\\,\\Omega$) |\n| **Current Gain** | $\\alpha < 1$ ($\approx 0.99$) | $\\beta$ ($20–500$) | $\\gamma = \\beta + 1$ |\n| **Application** | High-frequency RF stages | Voltage & power amplifier | Impedance matching (buffer) |"
    },
    {
      id: "u3-s4-q9",
      level: "hard",
      marks: "6M",
      q: "An NPN silicon transistor ($V_{BE} = 0.7\\text{ V}$, $\\beta = 120$) is connected in a fixed-bias CE circuit with $V_{CC} = 15\\text{ V}$, $R_B = 286\\text{ k}\\Omega$, and $R_C = 1.5\\text{ k}\\Omega$. Find $I_B$, $I_C$, $V_{CE}$, and verify its operating region.",
      ans: "1. **Base Current:**\n   $$I_B = \\frac{V_{CC} - V_{BE}}{R_B} = \\frac{15 - 0.7}{286 \\times 10^3} = \\frac{14.3}{286{,}000} = 50\\,\\mu\\text{A}$$\n2. **Collector Current:**\n   $$I_C = \\beta I_B = 120 \\times 50\\,\\mu\\text{A} = 6.0\\text{ mA}$$\n3. **Collector-Emitter Voltage:**\n   $$V_{CE} = V_{CC} - I_C R_C = 15 - (6.0 \\times 10^{-3} \\times 1500) = 15 - 9 = 6.0\\text{ V}$$\n4. **Operating Region:** Since $V_{CE} = 6.0\\text{ V} > 0.2\\text{ V}$ ($V_{CB} = 6.0 - 0.7 = 5.3\\text{ V} > 0$, $J_C$ reverse-biased), the BJT is in the **Active Region**.\n**Final Answer:** $I_B = 50\\,\\mu\\text{A}$, $I_C = 6.0\\text{ mA}$, $V_{CE} = 6.0\\text{ V}$ (Active Region)."
    },
    {
      id: "u3-s4-q10",
      level: "hard",
      marks: "6M",
      q: "A BJT has $\\beta = 100$ and collector-base leakage current $I_{CBO} = 2\\,\\mu\\text{A}$. Calculate the collector-emitter leakage current $I_{CEO}$ and the total collector current $I_C$ when base current $I_B = 30\\,\\mu\\text{A}$.",
      ans: "1. Collector-emitter leakage current:\n   $$I_{CEO} = (\\beta + 1) I_{CBO} = (100 + 1) \\times 2\\,\\mu\\text{A} = 202\\,\\mu\\text{A} = 0.202\\text{ mA}$$\n2. Total collector current:\n   $$I_C = \\beta I_B + I_{CEO} = (100 \\times 30\\,\\mu\\text{A}) + 202\\,\\mu\\text{A} = 3000\\,\\mu\\text{A} + 202\\,\\mu\\text{A} = 3.202\\text{ mA}$$\n**Final Answer:** $I_{CEO} = 202\\,\\mu\\text{A}$, $I_C = 3.202\\text{ mA}$."
    }
  ],

  "u4-s1": [
    {
      id: "u4-s1-q1",
      level: "easy",
      marks: "1M",
      q: "Define Radix (Base) of a number system, and state the valid digit sets for Binary, Octal, Decimal, and Hexadecimal systems.",
      ans: "**Radix ($r$)** is the total number of unique digits in a positional number system (ranging from $0$ to $r - 1$):\n- **Binary ($r=2$):** $0, 1$\n- **Octal ($r=8$):** $0–7$\n- **Decimal ($r=10$):** $0–9$\n- **Hexadecimal ($r=16$):** $0–9, A(10), B(11), C(12), D(13), E(14), F(15)$"
    },
    {
      id: "u4-s1-q2",
      level: "easy",
      marks: "2M",
      q: "Convert the binary number $(110101.101)_2$ to its Decimal equivalent.",
      ans: "Multiply each bit by its positional power of $2$:\n- Integer part: $1(2^5) + 1(2^4) + 0(2^3) + 1(2^2) + 0(2^1) + 1(2^0) = 32 + 16 + 0 + 4 + 0 + 1 = 53$\n- Fractional part: $1(2^{-1}) + 0(2^{-2}) + 1(2^{-3}) = 0.5 + 0 + 0.125 = 0.625$\n**Final Answer:** $(53.625)_{10}$."
    },
    {
      id: "u4-s1-q3",
      level: "easy",
      marks: "2M",
      q: "Convert the decimal number $(45.75)_{10}$ to Binary.",
      ans: "1. **Integer part ($45 \\div 2$ repeatedly):**\n   $45 \\div 2 = 22$ R $1$; $22 \\div 2 = 11$ R $0$; $11 \\div 2 = 5$ R $1$; $5 \\div 2 = 2$ R $1$; $2 \\div 2 = 1$ R $0$; $1 \\div 2 = 0$ R $1$.\n   Reading remainders bottom-to-top: $(101101)_2$.\n2. **Fractional part ($0.75 \\times 2$):**\n   $0.75 \\times 2 = 1.50$ (int $1$); $0.50 \\times 2 = 1.00$ (int $1$).\n   Reading top-to-bottom: $(0.11)_2$.\n**Final Answer:** $(101101.11)_2$."
    },
    {
      id: "u4-s1-q4",
      level: "easy",
      marks: "2M",
      q: "Convert the binary number $(110111010.1101)_2$ directly into (a) Octal and (b) Hexadecimal.",
      ans: "1. **Binary $\\to$ Octal (3-bit groups from radix point):**\n   `110 111 010 . 110 100` $\\to (672.64)_8$\n2. **Binary $\\to$ Hexadecimal (4-bit nibbles from radix point):**\n   `0001 1011 1010 . 1101` $\\to (1\\text{BA}.\\text{D})_{16}$\n**Final Answer:** $(672.64)_8$ and $(1\\text{BA}.\\text{D})_{16}$."
    },
    {
      id: "u4-s1-q5",
      level: "medium",
      marks: "4M",
      q: "Convert $(2\\text{F}.8)_{16}$ to (a) Binary, (b) Octal, and (c) Decimal.",
      ans: "1. **Hex $\\to$ Binary (4 bits per hex digit):**\n   $2 = 0010$, $\\text{F} = 1111$, $8 = 1000 \\implies (00101111.1000)_2 = (101111.1)_2$.\n2. **Binary $\\to$ Octal (3-bit groups):**\n   `101 111 . 100` $\\to (57.4)_8$.\n3. **Hex $\\to$ Decimal:**\n   $2(16^1) + 15(16^0) + 8(16^{-1}) = 32 + 15 + 0.5 = (47.5)_{10}$.\n**Final Answer:** $(101111.1)_2$, $(57.4)_8$, $(47.5)_{10}$."
    },
    {
      id: "u4-s1-q6",
      level: "medium",
      marks: "4M",
      q: "Convert the Octal number $(735.24)_8$ to Hexadecimal using Binary as a bridge.",
      ans: "1. **Octal $\\to$ Binary (3 bits per octal digit):**\n   $7=111, 3=011, 5=101 . 2=010, 4=100 \\implies (111011101.010100)_2$.\n2. **Regroup into 4-bit nibbles from radix point:**\n   `0001 1101 1101 . 0101 0000`\n3. **Convert each nibble to Hex:**\n   $0001=1$, $1101=\\text{D}$, $1101=\\text{D}$ . $0101=5$ $\\implies (1\\text{DD}.5)_{16}$.\n**Final Answer:** $(1\\text{DD}.5)_{16}$."
    },
    {
      id: "u4-s1-q7",
      level: "medium",
      marks: "4M",
      q: "Convert $(259)_{10}$ to Octal and Hexadecimal using repeated division.",
      ans: "1. **Decimal $\\to$ Octal ($\\div 8$):**\n   $259 \\div 8 = 32$ R $3$; $32 \\div 8 = 4$ R $0$; $4 \\div 8 = 0$ R $4 \\implies (403)_8$.\n2. **Decimal $\\to$ Hexadecimal ($\\div 16$):**\n   $259 \\div 16 = 16$ R $3$; $16 \\div 16 = 1$ R $0$; $1 \\div 16 = 0$ R $1 \\implies (103)_{16}$.\n**Final Answer:** $(403)_8$ and $(103)_{16}$."
    },
    {
      id: "u4-s1-q8",
      level: "medium",
      marks: "2M",
      q: "Why do digital computers use the Binary system internally, and why do programmers use Hexadecimal as shorthand?",
      ans: "- **Binary:** Electronic transistors cleanly represent two discrete voltage states—OFF ($0\\text{ V} =$ Logic $0$) and ON ($+5\\text{ V} =$ Logic $1$)—giving high noise immunity and simple hardware.\n- **Hexadecimal:** Since $16 = 2^4$, one Hex digit compacts 4 binary bits (1 nibble), making long 32-bit or 64-bit memory addresses and machine instructions short and human-readable."
    },
    {
      id: "u4-s1-q9",
      level: "hard",
      marks: "4M",
      q: "Find the unknown base $x$ if $(121)_x = (25)_{10}$.",
      ans: "Expand $(121)_x$ in base $x$:\n$$1\\cdot x^2 + 2\\cdot x^1 + 1\\cdot x^0 = 25$$\n$$x^2 + 2x + 1 = 25 \\implies (x + 1)^2 = 25$$\nSince base $x > 0$, $x + 1 = 5 \\implies x = 4$ (valid since all digits $1, 2 < 4$).\n**Final Answer:** Base $x = 4$."
    },
    {
      id: "u4-s1-q10",
      level: "hard",
      marks: "6M",
      q: "Convert $(675.625)_{10}$ into Binary, Octal, and Hexadecimal.",
      ans: "1. **Integer part $675$ to Binary:**\n   $675 = 512 + 128 + 32 + 2 + 1 = (1010100011)_2$.\n2. **Fractional part $0.625$ to Binary:**\n   $0.625 \\times 2 = 1.25$ ($1$); $0.25 \\times 2 = 0.50$ ($0$); $0.50 \\times 2 = 1.00$ ($1$) $\\implies (0.101)_2$.\n   So Binary $= (1010100011.101)_2$.\n3. **Binary $\\to$ Octal (3-bit groups):**\n   `001 010 100 011 . 101` $= (1243.5)_8$.\n4. **Binary $\\to$ Hex (4-bit nibbles):**\n   `0010 1010 0011 . 1010` $= (2\\text{A}3.\\text{A})_{16}$.\n**Final Answer:** $(1010100011.101)_2$, $(1243.5)_8$, $(2\\text{A}3.\\text{A})_{16}$."
    }
  ],

  "u4-s2": [
    {
      id: "u4-s2-q1",
      level: "easy",
      marks: "1M",
      q: "State the four rules of single-bit binary addition and the four rules of single-bit binary subtraction.",
      ans: "- **Binary Addition:** $0+0=0$, $0+1=1$, $1+0=1$, $1+1=0$ with Carry $1$ ($10_2$).\n- **Binary Subtraction:** $0-0=0$, $1-0=1$, $1-1=0$, $0-1=1$ with Borrow $1$."
    },
    {
      id: "u4-s2-q2",
      level: "easy",
      marks: "2M",
      q: "Find the 1's complement and 2's complement of the 8-bit binary number $01011010_2$.",
      ans: "1. **1's Complement (invert every bit):** $10100101_2$.\n2. **2's Complement (add $1$ to 1's complement):**\n   $10100101 + 1 = 10100110_2$.\n**Final Answer:** 1's comp $= 10100101_2$, 2's comp $= 10100110_2$."
    },
    {
      id: "u4-s2-q3",
      level: "easy",
      marks: "2M",
      q: "Perform direct binary addition of $(101101)_2$ and $(11011)_2$.",
      ans: "Align bits to 6 digits: $101101 + 011011$:\n- Bit 0: $1+1 = 0$ (carry $1$)\n- Bit 1: $0+1+1 = 0$ (carry $1$)\n- Bit 2: $1+0+1 = 0$ (carry $1$)\n- Bit 3: $1+1+1 = 1$ (carry $1$)\n- Bit 4: $0+1+1 = 0$ (carry $1$)\n- Bit 5: $1+0+1 = 0$ (carry $1$)\n- Final carry $1$ $\\implies (1001000)_2$ (Check: $45 + 27 = 72 = 64 + 8$).\n**Final Answer:** $(1001000)_2$."
    },
    {
      id: "u4-s2-q4",
      level: "easy",
      marks: "2M",
      q: "Why do modern computers prefer 2's complement over 1's complement for signed integer arithmetic?",
      ans: "1. **Unique Zero:** 2's complement has only one representation for zero ($00000000$), whereas 1's complement has both $+0$ ($00000000$) and $-0$ ($11111111$).\n2. **Simpler Hardware:** Subtraction $A - B$ is performed as $A + (\\text{2's comp of } B)$ by simply discarding any end-around carry, avoiding the extra end-around-carry addition step needed in 1's complement."
    },
    {
      id: "u4-s2-q5",
      level: "medium",
      marks: "4M",
      q: "Subtract $(10101)_2$ from $(11100)_2$ using the 1's complement method.",
      ans: "Let $A = 11100_2$ ($28_{10}$) and $B = 10101_2$ ($21_{10}$).\n1. 1's complement of $B$: $\\overline{B} = 01010_2$.\n2. Add $A + \\overline{B}$:\n   $11100 + 01010 = 1\\,00110$ (Carry $= 1$).\n3. Since Carry $= 1$, result is positive; add the end-around carry to LSB:\n   $00110 + 1 = 00111_2$ ($7_{10}$).\n**Final Answer:** $+(00111)_2 = +7_{10}$."
    },
    {
      id: "u4-s2-q6",
      level: "medium",
      marks: "4M",
      q: "Subtract $(11010)_2$ from $(10011)_2$ using the 1's complement method.",
      ans: "Let $A = 10011_2$ ($19_{10}$) and $B = 11010_2$ ($26_{10}$).\n1. 1's complement of $B$: $\\overline{B} = 00101_2$.\n2. Add $A + \\overline{B}$:\n   $10011 + 00101 = 11000_2$ (End Carry $= 0$).\n3. Since Carry $= 0$, the result is **negative** and in 1's complement form. Take 1's complement and attach a minus sign:\n   $-(\\overline{11000}) = -(00111)_2 = -7_{10}$.\n**Final Answer:** $-(00111)_2 = -7_{10}$."
    },
    {
      id: "u4-s2-q7",
      level: "medium",
      marks: "4M",
      q: "Perform $(38)_{10} - (23)_{10}$ in 8-bit binary using the 2's complement method.",
      ans: "1. Represent in 8-bit binary:\n   $38_{10} = 00100110_2$, $23_{10} = 00010111_2$.\n2. 2's complement of $23$:\n   1's comp $= 11101000_2$; add $1 \\implies 11101001_2$.\n3. Add:\n   $00100110 + 11101001 = 1\\,00001111$ (Carry $= 1$).\n4. Discard end carry $1$: result is $+00001111_2 = +15_{10}$.\n**Final Answer:** $+(00001111)_2 = +15_{10}$."
    },
    {
      id: "u4-s2-q8",
      level: "medium",
      marks: "4M",
      q: "Perform $(18)_{10} - (30)_{10}$ in 8-bit binary using the 2's complement method.",
      ans: "1. Represent in 8-bit binary:\n   $18_{10} = 00010010_2$, $30_{10} = 00011110_2$.\n2. 2's complement of $30$:\n   1's comp $= 11100001_2$; add $1 \\implies 11100010_2$.\n3. Add:\n   $00010010 + 11100010 = 11110100_2$ (Carry $= 0$, MSB $= 1$).\n4. Since Carry $= 0$, result is negative in 2's complement. Take 2's complement of $11110100_2$:\n   1's comp $= 00001011$; add $1 \\implies 00001100_2 = 12_{10}$.\n**Final Answer:** $-(00001100)_2 = -12_{10}$ (or $11110100_2$ in 8-bit 2's complement)."
    },
    {
      id: "u4-s2-q9",
      level: "hard",
      marks: "4M",
      q: "State the representable signed integer range for an $n$-bit 2's complement number, and find the exact range for $n = 8$ bits. When does signed overflow occur?",
      ans: "- **Range Formula:** $-2^{n-1}$ to $+(2^{n-1} - 1)$.\n- **For $n = 8$ bits:** $-2^7$ to $+(2^7 - 1)$, i.e., **$-128$ to $+127$**.\n- **Signed Overflow:** Occurs when adding two numbers of the **same sign** produces a result of the **opposite sign** (e.g., $+80 + +60 = +140 > +127$, which wraps to a negative MSB)."
    },
    {
      id: "u4-s2-q10",
      level: "hard",
      marks: "6M",
      q: "Perform binary multiplication of $(1101)_2 \\times (1011)_2$ and verify the result in Decimal.",
      ans: "1. Multiply $1101_2$ by each bit of $1011_2$:\n   - $\\times 1$: `0001101`\n   - $\\times 1$ (shift 1): `0011010`\n   - $\\times 0$ (shift 2): `0000000`\n   - $\\times 1$ (shift 3): `1101000`\n2. Sum partial products:\n   `1101 + 11010 = 100111`; `100111 + 1101000 = 10001111`$_2$.\n3. **Decimal Verification:** $1101_2 = 13$, $1011_2 = 11$, $13 \\times 11 = 143$. And $10001111_2 = 128 + 8 + 4 + 2 + 1 = 143$ (Verified).\n**Final Answer:** $(10001111)_2$."
    }
  ],

  "u4-s3": [
    {
      id: "u4-s3-q1",
      level: "easy",
      marks: "1M",
      q: "Why is 8421 BCD called a 'weighted' code while Excess-3 is called an 'unweighted, self-complementing' code?",
      ans: "- **8421 BCD:** Each of the 4 bit positions has a fixed weight ($8, 4, 2, 1$), and its decimal digit equals the weighted sum.\n- **Excess-3:** No fixed bit weights sum to the digit (obtained by adding $3$ to BCD), and it is **self-complementing** because taking the 1's complement of any XS-3 digit yields the XS-3 code of its 9's complement ($9 - d$)."
    },
    {
      id: "u4-s3-q2",
      level: "easy",
      marks: "2M",
      q: "Encode the decimal number $(69)_{10}$ into (a) Pure Binary, (b) 8421 BCD, and (c) Excess-3 code.",
      ans: "1. **Pure Binary:** $69 = 64 + 4 + 1 = (1000101)_2$.\n2. **8421 BCD (4 bits per digit):** $6 \\to 0110$, $9 \\to 1001 \\implies (0110\\;1001)_{\\text{BCD}}$.\n3. **Excess-3 (add $3$ to each digit):** $6+3=9 \\to 1001$, $9+3=12 \\to 1100 \\implies (1001\\;1100)_{\\text{XS-3}}$.\n**Final Answer:** Binary $(1000101)_2$, BCD $(0110\\;1001)_{\\text{BCD}}$, XS-3 $(1001\\;1100)_{\\text{XS-3}}$."
    },
    {
      id: "u4-s3-q3",
      level: "easy",
      marks: "2M",
      q: "List the 6 invalid (forbidden) 4-bit states in 8421 BCD and the 6 unused states in Excess-3.",
      ans: "- **8421 BCD Invalid States:** `1010` (10), `1011` (11), `1100` (12), `1101` (13), `1110` (14), `1111` (15).\n- **Excess-3 Unused States:** `0000` (0), `0001` (1), `0010` (2) and `1101` (13), `1110` (14), `1111` (15)."
    },
    {
      id: "u4-s3-q4",
      level: "easy",
      marks: "2M",
      q: "What is Gray Code (unit-distance code), and why is it essential in rotary shaft encoders and Karnaugh Maps?",
      ans: "**Gray Code** is an unweighted binary code in which any two consecutive numbers differ in **exactly one bit** (unit Hamming distance).\n- **Shaft Encoders:** Prevents false intermediate readings during mechanical transitions when multiple bits would otherwise change simultaneously in pure binary.\n- **K-Maps:** Adjacent cells differ by only one variable, enabling visual Boolean simplification."
    },
    {
      id: "u4-s3-q5",
      level: "medium",
      marks: "4M",
      q: "Convert the binary number $(10110)_2$ into Gray Code, and convert the Gray Code $(11010)_G$ back into Binary.",
      ans: "1. **Binary $(10110)_2 \\to$ Gray:**\n   - $G_4 = B_4 = 1$\n   - $G_3 = B_4 \\oplus B_3 = 1 \\oplus 0 = 1$\n   - $G_2 = B_3 \\oplus B_2 = 0 \\oplus 1 = 1$\n   - $G_1 = B_2 \\oplus B_1 = 1 \\oplus 1 = 0$\n   - $G_0 = B_1 \\oplus B_0 = 1 \\oplus 0 = 1$\n   Gray $= (11101)_G$.\n2. **Gray $(11010)_G \\to$ Binary:**\n   - $B_4 = G_4 = 1$\n   - $B_3 = B_4 \\oplus G_3 = 1 \\oplus 1 = 0$\n   - $B_2 = B_3 \\oplus G_2 = 0 \\oplus 0 = 0$\n   - $B_1 = B_2 \\oplus G_1 = 0 \\oplus 1 = 1$\n   - $B_0 = B_1 \\oplus G_0 = 1 \\oplus 0 = 1$\n   Binary $= (10011)_2$.\n**Final Answer:** $(11101)_G$ and $(10011)_2$."
    },
    {
      id: "u4-s3-q6",
      level: "medium",
      marks: "4M",
      q: "Perform the decimal addition $58 + 37$ using 8421 BCD arithmetic with the $+6$ correction rule.",
      ans: "1. Convert to BCD: $58 = 0101\\;1000$, $37 = 0011\\;0111$.\n2. Add units nibble: $1000 + 0111 = 1111$ ($15 > 9$, invalid!).\n3. Add $+6$ ($0110$) correction: $1111 + 0110 = 1\\;0101$ (units $= 0101 = 5$, carry $= 1$).\n4. Add tens nibble + carry: $0101 + 0011 + 0001 = 1001$ ($9 \\le 9$, valid!).\n**Final Answer:** $(1001\\;0101)_{\\text{BCD}} = 95_{10}$."
    },
    {
      id: "u4-s3-q7",
      level: "medium",
      marks: "4M",
      q: "Prove the self-complementing property of Excess-3 code using decimal digit $4$ as an example.",
      ans: "1. Decimal $4$ in 8421 BCD $= 0100$.\n2. Add $3$ ($0011$): $4 + 3 = 7 \\implies (0111)_{\\text{XS-3}}$.\n3. Take the 1's complement of $0111$ (invert all bits): $1000$.\n4. Decode $1000$ from XS-3 by subtracting $3$: $8 - 3 = 5$.\n5. Notice $5 = 9 - 4$, which is the exact 9's complement of $4$ (Proven)."
    },
    {
      id: "u4-s3-q8",
      level: "medium",
      marks: "4M",
      q: "Explain the two cases in 8421 BCD addition where $+6$ ($0110_2$) correction must be applied, and why the value $6$ is used.",
      ans: "Correction ($+0110_2$) is required whenever:\n- **Case 1:** The 4-bit binary sum is greater than $9$ ($1010$ to $1111$).\n- **Case 2:** The 4-bit binary addition generates an auxiliary carry out of bit 3 (even if the 4-bit sum looks $\\le 9$, e.g., $8+9=17 \\to 1\\,0001$).\n**Why $+6$:** A 4-bit nibble has $16$ states ($0–15$), while BCD uses only $10$ ($0–9$). Adding $6$ skips the $6$ invalid states ($10–15$) and propagates a proper decimal carry of $10$ into the next digit."
    },
    {
      id: "u4-s3-q9",
      level: "hard",
      marks: "6M",
      q: "Perform the BCD addition $69 + 78$ step-by-step, clearly showing all $+6$ corrections and carry propagation.",
      ans: "1. Convert to BCD: $69 = 0110\\;1001$, $78 = 0111\\;1000$.\n2. **Units nibble:** $1001 + 1000 = 1\\;0001$ (Carry $= 1$, so invalid even though $0001 \\le 9$!).\n   Add $0110$: $0001 + 0110 = 0111$ ($7$), with Carry $= 1$ to tens nibble.\n3. **Tens nibble + Carry:** $0110 + 0111 + 0001 = 1110$ ($14 > 9$, invalid!).\n   Add $0110$: $1110 + 0110 = 1\\;0100$ (tens $= 0100 = 4$, Carry $= 1$ to hundreds).\n4. **Hundreds nibble:** $0001$ ($1$).\n**Final Answer:** $(0001\\;0100\\;0111)_{\\text{BCD}} = 147_{10}$."
    },
    {
      id: "u4-s3-q10",
      level: "hard",
      marks: "4M",
      q: "Decode the Excess-3 message $(1000\\;0110\\;1011)_{\\text{XS-3}}$ into Decimal and then convert that decimal number into 8421 BCD.",
      ans: "1. Split into 4-bit XS-3 nibbles and subtract $3$ from each:\n   - `1000` ($8$) $- 3 = 5$\n   - `0110` ($6$) $- 3 = 3$\n   - `1011` ($11$) $- 3 = 8$\n   Decimal number $= (538)_{10}$.\n2. Encode $538$ into 8421 BCD:\n   $5 \\to 0101$, $3 \\to 0011$, $8 \\to 1000 \\implies (0101\\;0011\\;1000)_{\\text{BCD}}$.\n**Final Answer:** $(538)_{10}$ and $(0101\\;0011\\;1000)_{\\text{BCD}}$."
    }
  ],

  "u4-s4": [
    {
      id: "u4-s4-q1",
      level: "easy",
      marks: "2M",
      q: "State De Morgan's First and Second Theorems with their Boolean equations and logic-gate equivalences.",
      ans: "1. **First Theorem:** $\\overline{A + B} = \\overline{A} \\cdot \\overline{B}$ (A **NOR** gate is equivalent to a **Bubbled-AND** gate).\n2. **Second Theorem:** $\\overline{A \\cdot B} = \\overline{A} + \\overline{B}$ (A **NAND** gate is equivalent to a **Bubbled-OR** gate)."
    },
    {
      id: "u4-s4-q2",
      level: "easy",
      marks: "2M",
      q: "Why are NAND and NOR gates called 'Universal Gates'? Show how a NOT gate and an AND gate are built using only NAND gates.",
      ans: "NAND and NOR are called **Universal Gates** because any basic gate (NOT, AND, OR) and any Boolean function can be implemented using only NAND gates or only NOR gates.\n- **NOT using NAND:** Tie both inputs together: $Y = \\overline{A \\cdot A} = \\overline{A}$.\n- **AND using NAND:** Feed a NAND gate's output into a NAND-NOT inverter: $Y = \\overline{\\overline{A \\cdot B}} = A \\cdot B$."
    },
    {
      id: "u4-s4-q3",
      level: "easy",
      marks: "2M",
      q: "Write the truth table and Boolean expression for XOR and XNOR gates.",
      ans: "- **XOR ($Y = A \\oplus B = \\overline{A}B + A\\overline{B}$):** Output is $1$ when inputs differ ($01 \\to 1, 10 \\to 1$; $00 \\to 0, 11 \\to 0$).\n- **XNOR ($Y = \\overline{A \\oplus B} = AB + \\overline{A}\\,\\overline{B}$):** Output is $1$ when inputs are equal ($00 \\to 1, 11 \\to 1$; $01 \\to 0, 10 \\to 0$)."
    },
    {
      id: "u4-s4-q4",
      level: "easy",
      marks: "2M",
      q: "Simplify the Boolean expression $Y = A\\cdot B + A\\cdot(B + C) + B\\cdot(B + C)$ algebraically.",
      ans: "1. Expand using Distributive Law: $Y = AB + AB + AC + BB + BC$.\n2. Apply Idempotent Law ($AB+AB=AB$, $BB=B$): $Y = AB + AC + B + BC$.\n3. Apply Absorption Law ($B + BC = B$): $Y = AB + AC + B$.\n4. Apply Absorption Law again ($B + AB = B$): $Y = B + AC$.\n**Final Answer:** $Y = B + AC$."
    },
    {
      id: "u4-s4-q5",
      level: "medium",
      marks: "4M",
      q: "Convert $F(A, B, C) = A + \\overline{B}C$ into Canonical SOP ($\\Sigma m$) and Canonical POS ($\\Pi M$) forms.",
      ans: "1. Expand Term 1 ($A$): $A(B+\\overline{B})(C+\\overline{C}) = ABC + AB\\overline{C} + A\\overline{B}C + A\\overline{B}\\,\\overline{C} = m_7 + m_6 + m_5 + m_4$.\n2. Expand Term 2 ($\\overline{B}C$): $(A+\\overline{A})\\overline{B}C = A\\overline{B}C + \\overline{A}\\,\\overline{B}C = m_5 + m_1$.\n3. Combine (drop duplicate $m_5$): **Canonical SOP:** $F = \\Sigma m(1, 4, 5, 6, 7)$.\n4. Missing indices from $0–7$ give **Canonical POS:** $F = \\Pi M(0, 2, 3) = (A+B+C)(A+\\overline{B}+C)(A+\\overline{B}+\\overline{C})$."
    },
    {
      id: "u4-s4-q6",
      level: "medium",
      marks: "4M",
      q: "Simplify the Boolean expression $Y = \\overline{\\overline{A + B} \\cdot \\overline{C + D}}$ using De Morgan's Theorems.",
      ans: "1. Break outer bar over $\\cdot$ (change $\\cdot$ to $+$):\n   $$Y = \\overline{\\overline{A + B}} + \\overline{\\overline{C + D}}$$\n2. Apply Involution (Double Negation $\\overline{\\overline{X}} = X$):\n   $$Y = (A + B) + (C + D) = A + B + C + D$$\n**Final Answer:** $Y = A + B + C + D$."
    },
    {
      id: "u4-s4-q7",
      level: "medium",
      marks: "4M",
      q: "Minimize the 3-variable function $F(A, B, C) = \\Sigma m(0, 2, 4, 5, 6)$ using a Karnaugh Map.",
      ans: "1. Plot 1s in the 3-variable K-Map ($A$ rows, $BC$ columns in Gray order `00, 01, 11, 10`):\n   - Row $A=0$: $m_0(00), m_2(10)$.\n   - Row $A=1$: $m_4(00), m_5(01), m_6(10)$.\n2. **Group 1 (Wrap-around Quad $m_0, m_2, m_4, m_6$):** $A$ changes, $B$ changes, $C=0$ stays constant $\\implies \\overline{C}$.\n3. **Group 2 (Pair $m_4, m_5$):** Covers $m_5$; $A=1, B=0$ stay constant, $C$ changes $\\implies A\\overline{B}$.\n**Final Answer:** $F(A, B, C) = \\overline{C} + A\\overline{B}$."
    },
    {
      id: "u4-s4-q8",
      level: "medium",
      marks: "4M",
      q: "Why do Karnaugh Maps use Gray Code ordering (`00, 01, 11, 10`) instead of standard binary (`00, 01, 10, 11`)? How many variables are eliminated by a Pair, a Quad, and an Octet?",
      ans: "- **Why Gray Code:** Adjacent cells (including wrap-around edges) differ in **only one variable**, allowing immediate elimination via $X + \\overline{X} = 1$.\n- **Variables Eliminated:**\n  - **Pair (2 cells):** Eliminates **1** variable.\n  - **Quad (4 cells):** Eliminates **2** variables.\n  - **Octet (8 cells):** Eliminates **3** variables."
    },
    {
      id: "u4-s4-q9",
      level: "hard",
      marks: "6M",
      q: "Minimize the 4-variable Boolean function with Don't Care conditions: $F(A, B, C, D) = \\Sigma m(0, 2, 8, 10, 12, 13) + d(5, 14, 15)$ using a K-Map.",
      ans: "1. Plot 1s at $m_0, m_2, m_8, m_{10}, m_{12}, m_{13}$ and X at $m_5, m_{14}, m_{15}$ on the 4-variable grid.\n2. **Group 1 (Four-Corner Wrap-Around Quad $m_0, m_2, m_8, m_{10}$):**\n   $AB$ are `00, 10` ($A$ changes, $B=0$); $CD$ are `00, 10` ($C$ changes, $D=0$) $\\implies \\overline{B}\\,\\overline{D}$.\n3. **Group 2 (Quad $m_{12}, m_{13}, m_{15}, m_{14}$ using Don't Cares $m_{14}, m_{15}$):**\n   Entire row $AB=11$ is covered ($C, D$ change) $\\implies A B$.\n   (Notice $m_5$ is an unused Don't Care and is ignored.)\n**Final Answer:** $F(A, B, C, D) = \\overline{B}\\,\\overline{D} + AB$."
    },
    {
      id: "u4-s4-q10",
      level: "hard",
      marks: "6M",
      q: "Minimize $F(A, B, C, D) = \\Sigma m(1, 3, 5, 7, 9, 11, 13, 15)$ using a 4-variable K-Map, and state the single-gate implementation.",
      ans: "1. Notice the minterms are all odd indices ($1, 3, 5, 7, 9, 11, 13, 15$), which occupy the two middle columns $CD = 01$ and $CD = 11$ across all four rows $AB = 00, 01, 11, 10$.\n2. These 8 adjacent 1s form a single **Octet**.\n3. Inside this Octet, $A, B, C$ all change between $0$ and $1$, while only $D = 1$ stays constant.\n**Final Answer:** $F(A, B, C, D) = D$ (requires zero logic gates—simply connect output directly to input $D$)."
    }
  ]
};
