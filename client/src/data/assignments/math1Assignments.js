export default {
  "m1-u1-s1": [
    {
      id: "m1-u1-s1-q1",
      level: "easy",
      marks: "1M",
      q: "What is the maximum possible rank of a $4 \\times 6$ matrix $A$?",
      ans: "For an $m \\times n$ matrix $A$, the rank satisfies $\\rho(A) \\le \\min(m, n)$. Here $m = 4$ and $n = 6$, so $\\rho(A) \\le \\min(4, 6) = 4$. Thus, the maximum possible rank is **4**."
    },
    {
      id: "m1-u1-s1-q2",
      level: "easy",
      marks: "1M",
      q: "If $A$ is a $3 \\times 3$ non-singular matrix, what is its rank $\\rho(A)$?",
      ans: "Since $A$ is non-singular, $|A| \\ne 0$. Thus there exists a non-zero minor of order $3$, so $\\rho(A) = 3$."
    },
    {
      id: "m1-u1-s1-q3",
      level: "easy",
      marks: "2M",
      q: "Find the rank of the matrix $A = \\begin{bmatrix} 2 & 4 \\\\ 3 & 6 \\end{bmatrix}$ using minors.",
      ans: "Compute the order-2 minor: $|A| = (2)(6) - (4)(3) = 12 - 12 = 0$, so $\\rho(A) < 2$. Since $a_{11} = 2 \\ne 0$, there is a non-zero order-1 minor. Hence, **$\\rho(A) = 1$**."
    },
    {
      id: "m1-u1-s1-q4",
      level: "easy",
      marks: "2M",
      q: "Determine the rank of $A = \\begin{bmatrix} 1 & 3 & 2 \\\\ 2 & 6 & 4 \\end{bmatrix}$ by reducing it to Row Echelon Form.",
      ans: "Apply $R_2 \\to R_2 - 2R_1$: $A \\sim \\begin{bmatrix} 1 & 3 & 2 \\\\ 0 & 0 & 0 \\end{bmatrix}$. The Row Echelon Form has $1$ non-zero row. Therefore, **$\\rho(A) = 1$**."
    },
    {
      id: "m1-u1-s1-q5",
      level: "medium",
      marks: "4M",
      q: "Reduce $A = \\begin{bmatrix} 1 & 2 & 3 \\\\ 2 & 4 & 7 \\\\ 3 & 6 & 10 \\end{bmatrix}$ to Row Echelon Form and find its rank.",
      ans: "1. Apply $R_2 \\to R_2 - 2R_1$ and $R_3 \\to R_3 - 3R_1$: $A \\sim \\begin{bmatrix} 1 & 2 & 3 \\\\ 0 & 0 & 1 \\\\ 0 & 0 & 1 \\end{bmatrix}$. 2. Apply $R_3 \\to R_3 - R_2$: $A \\sim \\begin{bmatrix} 1 & 2 & 3 \\\\ 0 & 0 & 1 \\\\ 0 & 0 & 0 \\end{bmatrix}$. There are $2$ non-zero rows, so **$\\rho(A) = 2$**."
    },
    {
      id: "m1-u1-s1-q6",
      level: "medium",
      marks: "4M",
      q: "Find the rank of $A = \\begin{bmatrix} 1 & 2 & 1 & 3 \\\\ 2 & 4 & 3 & 7 \\\\ 3 & 6 & 4 & 10 \\end{bmatrix}$ using elementary row operations.",
      ans: "1. Apply $R_2 \\to R_2 - 2R_1$ and $R_3 \\to R_3 - 3R_1$: $A \\sim \\begin{bmatrix} 1 & 2 & 1 & 3 \\\\ 0 & 0 & 1 & 1 \\\\ 0 & 0 & 1 & 1 \\end{bmatrix}$. 2. Apply $R_3 \\to R_3 - R_2$: $A \\sim \\begin{bmatrix} 1 & 2 & 1 & 3 \\\\ 0 & 0 & 1 & 1 \\\\ 0 & 0 & 0 & 0 \\end{bmatrix}$. Counting non-zero rows gives **$\\rho(A) = 2$**."
    },
    {
      id: "m1-u1-s1-q7",
      level: "medium",
      marks: "4M",
      q: "Find the value of $k$ for which the matrix $A = \\begin{bmatrix} 1 & 2 & 3 \\\\ 2 & k & 6 \\\\ 3 & 6 & 9 \\end{bmatrix}$ has rank $1$.",
      ans: "Apply $R_2 \\to R_2 - 2R_1$ and $R_3 \\to R_3 - 3R_1$: $A \\sim \\begin{bmatrix} 1 & 2 & 3 \\\\ 0 & k - 4 & 0 \\\\ 0 & 0 & 0 \\end{bmatrix}$. For $\\rho(A) = 1$, the second row must be entirely zero, so $k - 4 = 0 \\implies$ **$k = 4$**."
    },
    {
      id: "m1-u1-s1-q8",
      level: "medium",
      marks: "4M",
      q: "Reduce $A = \\begin{bmatrix} 1 & 2 & 3 & 4 \\\\ 2 & 4 & 6 & 8 \\\\ 1 & 2 & 4 & 5 \\end{bmatrix}$ to Normal (Canonical) Form and state its rank.",
      ans: "1. $R_2 \\to R_2 - 2R_1$, $R_3 \\to R_3 - R_1$: $\\begin{bmatrix} 1 & 2 & 3 & 4 \\\\ 0 & 0 & 0 & 0 \\\\ 0 & 0 & 1 & 1 \\end{bmatrix}$. 2. Swap $R_2 \\leftrightarrow R_3$: $\\begin{bmatrix} 1 & 2 & 3 & 4 \\\\ 0 & 0 & 1 & 1 \\\\ 0 & 0 & 0 & 0 \\end{bmatrix}$. 3. Column ops $C_2 \\to C_2 - 2C_1$, $C_3 \\to C_3 - 3C_1$, $C_4 \\to C_4 - 4C_1$: $\\begin{bmatrix} 1 & 0 & 0 & 0 \\\\ 0 & 0 & 1 & 1 \\\\ 0 & 0 & 0 & 0 \\end{bmatrix}$. 4. Swap $C_2 \\leftrightarrow C_3$, then $C_4 \\to C_4 - C_2$: $\\begin{bmatrix} 1 & 0 & 0 & 0 \\\\ 0 & 1 & 0 & 0 \\\\ 0 & 0 & 0 & 0 \\end{bmatrix} = \\begin{bmatrix} I_2 & 0 \\\\ 0 & 0 \\end{bmatrix}$. Hence **$\\rho(A) = 2$**."
    },
    {
      id: "m1-u1-s1-q9",
      level: "hard",
      marks: "6M",
      q: "Reduce $A = \\begin{bmatrix} 1 & 1 & 2 \\\\ 1 & 2 & 3 \\\\ 0 & 1 & 1 \\end{bmatrix}$ to Normal Form and find non-singular matrices $P$ and $Q$ such that $PAQ = \\begin{bmatrix} I_r & 0 \\\\ 0 & 0 \\end{bmatrix}$.",
      ans: "Write $A = I_3 A I_3$. 1. $R_2 \\to R_2 - R_1$ gives $\\begin{bmatrix} 1 & 1 & 2 \\\\ 0 & 1 & 1 \\\\ 0 & 1 & 1 \\end{bmatrix} = \\begin{bmatrix} 1 & 0 & 0 \\\\ -1 & 1 & 0 \\\\ 0 & 0 & 1 \\end{bmatrix} A I_3$. 2. $C_2 \\to C_2 - C_1$, $C_3 \\to C_3 - 2C_1$ gives $\\begin{bmatrix} 1 & 0 & 0 \\\\ 0 & 1 & 1 \\\\ 0 & 1 & 1 \\end{bmatrix} = \\begin{bmatrix} 1 & 0 & 0 \\\\ -1 & 1 & 0 \\\\ 0 & 0 & 1 \\end{bmatrix} A \\begin{bmatrix} 1 & -1 & -2 \\\\ 0 & 1 & 0 \\\\ 0 & 0 & 1 \\end{bmatrix}$. 3. $R_3 \\to R_3 - R_2$ and $C_3 \\to C_3 - C_2$ gives $\\begin{bmatrix} I_2 & 0 \\\\ 0 & 0 \\end{bmatrix} = P A Q$, where **$P = \\begin{bmatrix} 1 & 0 & 0 \\\\ -1 & 1 & 0 \\\\ 1 & -1 & 1 \\end{bmatrix}$**, **$Q = \\begin{bmatrix} 1 & -1 & -1 \\\\ 0 & 1 & -1 \\\\ 0 & 0 & 1 \\end{bmatrix}$**, and **$\\rho(A) = 2$**."
    },
    {
      id: "m1-u1-s1-q10",
      level: "hard",
      marks: "6M",
      q: "Using Sylvester's Law of Nullity, if $A$ is a $4 \\times 5$ matrix of rank $3$ and $B$ is a $5 \\times 4$ matrix of rank $4$, find the minimum and maximum possible rank of the product $AB$.",
      ans: "By Sylvester's Law of Nullity for $A_{m \\times n}$ and $B_{n \\times p}$ (here $n = 5$): $\\rho(A) + \\rho(B) - n \\le \\rho(AB) \\le \\min(\\rho(A), \\rho(B))$. Substituting $\\rho(A) = 3$, $\\rho(B) = 4$, $n = 5$: $3 + 4 - 5 \\le \\rho(AB) \\le \\min(3, 4) \\implies 2 \\le \\rho(AB) \\le 3$. Thus, minimum rank $= 2$ and maximum rank $= 3$."
    }
  ],
  "m1-u1-s2": [
    {
      id: "m1-u1-s2-q1",
      level: "easy",
      marks: "1M",
      q: "In the Gauss-Jordan method for finding $A^{-1}$, what is the augmented matrix initially formed, and what does it reduce to?",
      ans: "We initially form the $n \\times 2n$ augmented matrix $[A \\mid I_n]$ and apply elementary row operations until it reduces to $[I_n \\mid A^{-1}]$."
    },
    {
      id: "m1-u1-s2-q2",
      level: "easy",
      marks: "1M",
      q: "During Gauss-Jordan elimination on $[A \\mid I]$, if an entire row on the left side becomes zero, what can you conclude about $A$?",
      ans: "If any row on the left side reduces to all zeros, the determinant $|A| = 0$, meaning $A$ is **singular** and **$A^{-1}$ does not exist**."
    },
    {
      id: "m1-u1-s2-q3",
      level: "easy",
      marks: "2M",
      q: "Using the Gauss-Jordan method, find the inverse of $A = \\begin{bmatrix} 1 & 2 \\\\ 3 & 4 \\end{bmatrix}$.",
      ans: "1. Form $[A \\mid I] = \\left[\\begin{array}{cc|cc} 1 & 2 & 1 & 0 \\\\ 3 & 4 & 0 & 1 \\end{array}\\right]$. 2. $R_2 \\to R_2 - 3R_1$: $\\left[\\begin{array}{cc|cc} 1 & 2 & 1 & 0 \\\\ 0 & -2 & -3 & 1 \\end{array}\\right]$. 3. $R_2 \\to -\\frac{1}{2}R_2$: $\\left[\\begin{array}{cc|cc} 1 & 2 & 1 & 0 \\\\ 0 & 1 & 3/2 & -1/2 \\end{array}\\right]$. 4. $R_1 \\to R_1 - 2R_2$: $\\left[\\begin{array}{cc|cc} 1 & 0 & -2 & 1 \\\\ 0 & 1 & 3/2 & -1/2 \\end{array}\\right]$. Thus, **$A^{-1} = \\begin{bmatrix} -2 & 1 \\\\ 3/2 & -1/2 \\end{bmatrix}$**."
    },
    {
      id: "m1-u1-s2-q4",
      level: "easy",
      marks: "2M",
      q: "Find the inverse of $A = \\begin{bmatrix} 2 & 1 \\\\ 5 & 3 \\end{bmatrix}$ using Gauss-Jordan elimination.",
      ans: "1. $[A \\mid I] = \\left[\\begin{array}{cc|cc} 2 & 1 & 1 & 0 \\\\ 5 & 3 & 0 & 1 \\end{array}\\right]$. 2. $R_1 \\to \\frac{1}{2}R_1$, $R_2 \\to R_2 - 5R_1$: $\\left[\\begin{array}{cc|cc} 1 & 1/2 & 1/2 & 0 \\\\ 0 & 1/2 & -5/2 & 1 \\end{array}\\right]$. 3. $R_2 \\to 2R_2$, then $R_1 \\to R_1 - \\frac{1}{2}R_2$: $\\left[\\begin{array}{cc|cc} 1 & 0 & 3 & -1 \\\\ 0 & 1 & -5 & 2 \\end{array}\\right]$. Thus, **$A^{-1} = \\begin{bmatrix} 3 & -1 \\\\ -5 & 2 \\end{bmatrix}$**."
    },
    {
      id: "m1-u1-s2-q5",
      level: "medium",
      marks: "4M",
      q: "Use the Gauss-Jordan method to find the inverse of the upper triangular matrix $A = \\begin{bmatrix} 1 & 2 & 3 \\\\ 0 & 1 & 4 \\\\ 0 & 0 & 1 \\end{bmatrix}$.",
      ans: "1. $[A \\mid I_3] = \\left[\\begin{array}{ccc|ccc} 1 & 2 & 3 & 1 & 0 & 0 \\\\ 0 & 1 & 4 & 0 & 1 & 0 \\\\ 0 & 0 & 1 & 0 & 0 & 1 \\end{array}\\right]$. 2. $R_2 \\to R_2 - 4R_3$, $R_1 \\to R_1 - 3R_3$: $\\left[\\begin{array}{ccc|ccc} 1 & 2 & 0 & 1 & 0 & -3 \\\\ 0 & 1 & 0 & 0 & 1 & -4 \\\\ 0 & 0 & 1 & 0 & 0 & 1 \\end{array}\\right]$. 3. $R_1 \\to R_1 - 2R_2$: $\\left[\\begin{array}{ccc|ccc} 1 & 0 & 0 & 1 & -2 & 5 \\\\ 0 & 1 & 0 & 0 & 1 & -4 \\\\ 0 & 0 & 1 & 0 & 0 & 1 \\end{array}\\right]$. Thus, **$A^{-1} = \\begin{bmatrix} 1 & -2 & 5 \\\\ 0 & 1 & -4 \\\\ 0 & 0 & 1 \\end{bmatrix}$**."
    },
    {
      id: "m1-u1-s2-q6",
      level: "medium",
      marks: "4M",
      q: "Determine the inverse of $A = \\begin{bmatrix} 1 & 0 & 2 \\\\ 2 & 1 & 0 \\\\ 0 & 1 & 1 \\end{bmatrix}$ via Gauss-Jordan elimination.",
      ans: "1. $[A \\mid I] = \\left[\\begin{array}{ccc|ccc} 1 & 0 & 2 & 1 & 0 & 0 \\\\ 2 & 1 & 0 & 0 & 1 & 0 \\\\ 0 & 1 & 1 & 0 & 0 & 1 \\end{array}\\right]$. 2. $R_2 \\to R_2 - 2R_1$: $\\left[\\begin{array}{ccc|ccc} 1 & 0 & 2 & 1 & 0 & 0 \\\\ 0 & 1 & -4 & -2 & 1 & 0 \\\\ 0 & 1 & 1 & 0 & 0 & 1 \\end{array}\\right]$. 3. $R_3 \\to R_3 - R_2$, then $R_3 \\to \\frac{1}{5}R_3$: $\\left[\\begin{array}{ccc|ccc} 1 & 0 & 2 & 1 & 0 & 0 \\\\ 0 & 1 & -4 & -2 & 1 & 0 \\\\ 0 & 0 & 1 & 2/5 & -1/5 & 1/5 \\end{array}\\right]$. 4. $R_2 \\to R_2 + 4R_3$, $R_1 \\to R_1 - 2R_3$: **$A^{-1} = \\frac{1}{5}\\begin{bmatrix} 1 & 2 & -2 \\\\ -2 & 1 & 4 \\\\ 2 & -1 & 1 \\end{bmatrix}$**."
    },
    {
      id: "m1-u1-s2-q7",
      level: "medium",
      marks: "4M",
      q: "Find $A^{-1}$ using Gauss-Jordan method for $A = \\begin{bmatrix} 0 & 1 & 2 \\\\ 1 & 2 & 3 \\\\ 3 & 1 & 1 \\end{bmatrix}$.",
      ans: "1. Swap $R_1 \\leftrightarrow R_2$: $\\left[\\begin{array}{ccc|ccc} 1 & 2 & 3 & 0 & 1 & 0 \\\\ 0 & 1 & 2 & 1 & 0 & 0 \\\\ 3 & 1 & 1 & 0 & 0 & 1 \\end{array}\\right]$. 2. $R_3 \\to R_3 - 3R_1$, then $R_3 \\to R_3 + 5R_2$: $\\left[\\begin{array}{ccc|ccc} 1 & 2 & 3 & 0 & 1 & 0 \\\\ 0 & 1 & 2 & 1 & 0 & 0 \\\\ 0 & 0 & 2 & 5 & -3 & 1 \\end{array}\\right]$. 3. $R_3 \\to \\frac{1}{2}R_3$, $R_2 \\to R_2 - 2R_3$, $R_1 \\to R_1 - 3R_3 - 2R_2$: **$A^{-1} = \\frac{1}{2}\\begin{bmatrix} 1 & -1 & 1 \\\\ -8 & 6 & -2 \\\\ 5 & -3 & 1 \\end{bmatrix}$**."
    },
    {
      id: "m1-u1-s2-q8",
      level: "medium",
      marks: "4M",
      q: "Compare the time complexity and suitability of the Gauss-Jordan method versus the classical Adjugate formula for matrix inversion.",
      ans: "The **Gauss-Jordan method** requires $O(n^3)$ elementary row operations using an $n \\times 2n$ augmented matrix, making it ideal for hand calculations and $n \\ge 3$ matrices. The **Adjugate formula** $A^{-1} = \\frac{\\text{adj}(A)}{|A|}$ requires computing $n^2$ cofactors, taking $O((n+1)!)$ operations via determinant expansion, which is only practical for $2 \\times 2$ matrices."
    },
    {
      id: "m1-u1-s2-q9",
      level: "hard",
      marks: "6M",
      q: "Employ the Gauss-Jordan method to determine the inverse of $A = \\begin{bmatrix} 2 & 1 & 1 \\\\ 1 & 2 & 1 \\\\ 1 & 1 & 2 \\end{bmatrix}$.",
      ans: "1. Swap $R_1 \\leftrightarrow R_2$ in $[A \\mid I_3]$, then $R_2 \\to R_2 - 2R_1$ and $R_3 \\to R_3 - R_1$: $\\left[\\begin{array}{ccc|ccc} 1 & 2 & 1 & 0 & 1 & 0 \\\\ 0 & -3 & -1 & 1 & -2 & 0 \\\\ 0 & -1 & 1 & 0 & -1 & 1 \\end{array}\\right]$. 2. Swap $R_2 \\leftrightarrow R_3$, $R_2 \\to -R_2$, then $R_3 \\to R_3 + 3R_2$ and $R_3 \\to -\\frac{1}{4}R_3$: row 3 becomes $[0, 0, 1 \\mid -1/4, -1/4, 3/4]$. 3. Backward elimination ($R_2 \\to R_2 + R_3$, $R_1 \\to R_1 - R_3 - 2R_2$) gives **$A^{-1} = \\frac{1}{4}\\begin{bmatrix} 3 & -1 & -1 \\\\ -1 & 3 & -1 \\\\ -1 & -1 & 3 \\end{bmatrix}$**."
    },
    {
      id: "m1-u1-s2-q10",
      level: "hard",
      marks: "6M",
      q: "Use the Gauss-Jordan method to find the inverse of the symmetric $3 \\times 3$ Pascal matrix $A = \\begin{bmatrix} 1 & 1 & 1 \\\\ 1 & 2 & 3 \\\\ 1 & 3 & 6 \\end{bmatrix}$.",
      ans: "1. Forward elimination: $R_2 \\to R_2 - R_1$, $R_3 \\to R_3 - R_1$ gives $\\left[\\begin{array}{ccc|ccc} 1 & 1 & 1 & 1 & 0 & 0 \\\\ 0 & 1 & 2 & -1 & 1 & 0 \\\\ 0 & 2 & 5 & -1 & 0 & 1 \\end{array}\\right]$. 2. $R_3 \\to R_3 - 2R_2$ gives $\\left[\\begin{array}{ccc|ccc} 1 & 1 & 1 & 1 & 0 & 0 \\\\ 0 & 1 & 2 & -1 & 1 & 0 \\\\ 0 & 0 & 1 & 1 & -2 & 1 \\end{array}\\right]$. 3. Backward elimination: $R_2 \\to R_2 - 2R_3$, $R_1 \\to R_1 - R_3$, then $R_1 \\to R_1 - R_2$ yields **$A^{-1} = \\begin{bmatrix} 3 & -3 & 1 \\\\ -3 & 5 & -2 \\\\ 1 & -2 & 1 \\end{bmatrix}$**."
    }
  ],
  "m1-u1-s3": [
    {
      id: "m1-u1-s3-q1",
      level: "easy",
      marks: "1M",
      q: "State the Rouché–Capelli Theorem for the consistency of a linear system $AX = B$.",
      ans: "A system of linear equations $AX = B$ is **consistent** (has at least one solution) if and only if the rank of the coefficient matrix equals the rank of the augmented matrix: **$\\rho(A) = \\rho([A \\mid B])$**."
    },
    {
      id: "m1-u1-s3-q2",
      level: "easy",
      marks: "1M",
      q: "Why is a homogeneous system of linear equations $AX = 0$ always consistent?",
      ans: "Because augmenting a column of zeros to $A$ cannot increase its rank, $\\rho(A) = \\rho([A \\mid 0])$ always holds. Thus, $AX = 0$ always has at least the trivial solution $X = 0$."
    },
    {
      id: "m1-u1-s3-q3",
      level: "easy",
      marks: "2M",
      q: "Test the consistency of the system $2x + y = 5$ and $4x + 2y = 7$ using the rank method.",
      ans: "Form $[A \\mid B] = \\left[\\begin{array}{cc|c} 2 & 1 & 5 \\\\ 4 & 2 & 7 \\end{array}\\right]$. Applying $R_2 \\to R_2 - 2R_1$ gives $\\left[\\begin{array}{cc|c} 2 & 1 & 5 \\\\ 0 & 0 & -3 \\end{array}\\right]$. Here $\\rho(A) = 1 \\ne \\rho([A \\mid B]) = 2$. Hence the system is **Inconsistent** (no solution)."
    },
    {
      id: "m1-u1-s3-q4",
      level: "easy",
      marks: "2M",
      q: "For a consistent system $AX = B$ in $n$ unknowns with $\\rho(A) = \\rho([A \\mid B]) = r$, state the condition for a unique solution versus infinitely many solutions.",
      ans: "If $r = n$ (full column rank), there are $n - r = 0$ free parameters, giving a **unique solution**. If $r < n$, there are $n - r > 0$ free parameters, giving **infinitely many solutions**."
    },
    {
      id: "m1-u1-s3-q5",
      level: "medium",
      marks: "4M",
      q: "Find the value of $k$ for which the homogeneous system $x + y + z = 0$, $2x + y - z = 0$, $x + 2y + kz = 0$ has non-trivial solutions, and find the general solution.",
      ans: "1. Set $|A| = 0$: $\\begin{vmatrix} 1 & 1 & 1 \\\\ 2 & 1 & -1 \\\\ 1 & 2 & k \\end{vmatrix} = 1(k+2) - 1(2k+1) + 1(4-1) = 4 - k = 0 \\implies k = 4$. 2. For $k = 4$, $R_2 \\to R_2 - 2R_1$, $R_3 \\to R_3 - R_1$, then $R_3 \\to R_3 + R_2$ reduces $A$ to $\\begin{bmatrix} 1 & 1 & 1 \\\\ 0 & -1 & -3 \\\\ 0 & 0 & 0 \\end{bmatrix}$. 3. Set $z = c$: $-y - 3c = 0 \\implies y = -3c$ and $x = 2c$. Thus **$(x, y, z) = (2c, -3c, c)$**, $c \\in \\mathbb{R}$."
    },
    {
      id: "m1-u1-s3-q6",
      level: "medium",
      marks: "4M",
      q: "Solve the system $x + y + z = 6$, $x - y + z = 2$, $2x + y - z = 1$ using matrix echelon reduction.",
      ans: "1. $[A \\mid B] = \\left[\\begin{array}{ccc|c} 1 & 1 & 1 & 6 \\\\ 1 & -1 & 1 & 2 \\\\ 2 & 1 & -1 & 1 \\end{array}\\right]$. 2. $R_2 \\to R_2 - R_1$, $R_3 \\to R_3 - 2R_1$: $\\left[\\begin{array}{ccc|c} 1 & 1 & 1 & 6 \\\\ 0 & -2 & 0 & -4 \\\\ 0 & -1 & -3 & -11 \\end{array}\\right]$. 3. From $R_2$: $-2y = -4 \\implies y = 2$. From $R_3$: $-2 - 3z = -11 \\implies z = 3$. From $R_1$: $x + 2 + 3 = 6 \\implies x = 1$. Unique solution: **$(x, y, z) = (1, 2, 3)$**."
    },
    {
      id: "m1-u1-s3-q7",
      level: "medium",
      marks: "4M",
      q: "Test whether the system $x + 2y - z = 3$, $3x - y + 2z = 1$, $2x - 2y + 3z = 2$, $x - y + z = -1$ is consistent.",
      ans: "1. Form $[A \\mid B]$ and eliminate column 1: $R_2 \\to R_2 - 3R_1$, $R_3 \\to R_3 - 2R_1$, $R_4 \\to R_4 - R_1$ gives $\\left[\\begin{array}{ccc|c} 1 & 2 & -1 & 3 \\\\ 0 & -7 & 5 & -8 \\\\ 0 & -6 & 5 & -4 \\\\ 0 & -3 & 2 & -4 \\end{array}\\right]$. 2. Notice $R_2 - R_3 = [0, -1, 0 \\mid -4] \\implies y = 4$. Substituting $y = 4$ into $R_4$: $-3(4) + 2z = -4 \\implies z = 4$. Check $R_3$: $-6(4) + 5(4) = -4$ (matches!). From $R_1$: $x = 3 - 8 + 4 = -1$. Thus $\\rho(A) = \\rho([A \\mid B]) = 3$, consistent with unique solution **$(-1, 4, 4)$**."
    },
    {
      id: "m1-u1-s3-q8",
      level: "medium",
      marks: "4M",
      q: "Find all values of $a$ for which the homogeneous system $(a-1)x + y + z = 0$, $x + (a-1)y + z = 0$, $x + y + (a-1)z = 0$ has non-trivial solutions.",
      ans: "Set $|A| = 0$. Adding all rows to $R_1$ gives factor $(a+1)$: $(a+1)\\begin{vmatrix} 1 & 1 & 1 \\\\ 1 & a-1 & 1 \\\\ 1 & 1 & a-1 \\end{vmatrix} = (a+1)(a-2)^2 = 0$. Thus, non-trivial solutions exist for **$a = -1$** and **$a = 2$**."
    },
    {
      id: "m1-u1-s3-q9",
      level: "hard",
      marks: "6M",
      q: "Investigate for what values of $\\lambda$ and $\\mu$ the system $x + y + z = 6$, $x + 2y + 3z = 10$, $x + 2y + \\lambda z = \\mu$ has: (i) No solution, (ii) A unique solution, (iii) Infinitely many solutions.",
      ans: "1. $[A \\mid B] = \\left[\\begin{array}{ccc|c} 1 & 1 & 1 & 6 \\\\ 1 & 2 & 3 & 10 \\\\ 1 & 2 & \\lambda & \\mu \\end{array}\\right]$. 2. $R_2 \\to R_2 - R_1$, $R_3 \\to R_3 - R_1$, then $R_3 \\to R_3 - R_2$ gives $\\left[\\begin{array}{ccc|c} 1 & 1 & 1 & 6 \\\\ 0 & 1 & 2 & 4 \\\\ 0 & 0 & \\lambda - 3 & \\mu - 10 \\end{array}\\right]$. 3. By Rouché–Capelli: (i) **No solution** when $\\lambda = 3$ and $\\mu \\ne 10$ ($\\rho(A)=2 \\ne \\rho([A \\mid B])=3$). (ii) **Unique solution** when $\\lambda \\ne 3$ for any $\\mu$ ($\\rho(A)=\\rho([A \\mid B])=3$). (iii) **Infinite solutions** when $\\lambda = 3$ and $\\mu = 10$ ($\\rho(A)=\\rho([A \\mid B])=2 < 3$)."
    },
    {
      id: "m1-u1-s3-q10",
      level: "hard",
      marks: "6M",
      q: "Test for consistency and solve the rank-deficient system: $x + y + z = 3$, $2x + 3y + 4z = 9$, $3x + 4y + 5z = 12$.",
      ans: "1. $R_2 \\to R_2 - 2R_1$ and $R_3 \\to R_3 - 3R_1$ on $[A \\mid B]$ yields $\\left[\\begin{array}{ccc|c} 1 & 1 & 1 & 3 \\\\ 0 & 1 & 2 & 3 \\\\ 0 & 1 & 2 & 3 \\end{array}\\right]$. 2. $R_3 \\to R_3 - R_2$ gives $\\left[\\begin{array}{ccc|c} 1 & 1 & 1 & 3 \\\\ 0 & 1 & 2 & 3 \\\\ 0 & 0 & 0 & 0 \\end{array}\\right]$. 3. $\\rho(A) = \\rho([A \\mid B]) = 2 < 3$, so it is consistent with $1$ free parameter. Set $z = k$: $y = 3 - 2k$ and $x = 3 - (3 - 2k) - k = k$. Solution: **$(x, y, z) = (k, 3 - 2k, k)$**, $k \\in \\mathbb{R}$."
    }
  ],
  "m1-u1-s4": [
    {
      id: "m1-u1-s4-q1",
      level: "easy",
      marks: "1M",
      q: "If the eigenvalues of a $3 \\times 3$ matrix $A$ are $2, 3, -1$, find the trace $\\text{Tr}(A)$ and determinant $|A|$.",
      ans: "The trace equals the sum of eigenvalues: $\\text{Tr}(A) = 2 + 3 + (-1) = 4$. The determinant equals the product of eigenvalues: $|A| = 2 \\times 3 \\times (-1) = -6$."
    },
    {
      id: "m1-u1-s4-q2",
      level: "easy",
      marks: "1M",
      q: "If $\\lambda = 5$ is an eigenvalue of an invertible matrix $A$, what is the corresponding eigenvalue of $A^3$ and $A^{-1}$?",
      ans: "For $A^3$, the eigenvalue is $\\lambda^3 = 5^3 = 125$. For $A^{-1}$, the eigenvalue is $\\frac{1}{\\lambda} = \\frac{1}{5}$."
    },
    {
      id: "m1-u1-s4-q3",
      level: "easy",
      marks: "2M",
      q: "Find the eigenvalues and eigenvectors of $A = \\begin{bmatrix} 5 & 4 \\\\ 1 & 2 \\end{bmatrix}$.",
      ans: "1. Characteristic equation: $(5-\\lambda)(2-\\lambda) - 4 = \\lambda^2 - 7\\lambda + 6 = 0 \\implies \\lambda_1 = 6, \\lambda_2 = 1$. 2. For $\\lambda_1 = 6$: $(A - 6I)X_1 = 0 \\implies -x_1 + 4x_2 = 0 \\implies X_1 = \\begin{bmatrix} 4 \\\\ 1 \\end{bmatrix}$. 3. For $\\lambda_2 = 1$: $(A - I)X_2 = 0 \\implies x_1 + x_2 = 0 \\implies X_2 = \\begin{bmatrix} 1 \\\\ -1 \\end{bmatrix}$."
    },
    {
      id: "m1-u1-s4-q4",
      level: "easy",
      marks: "2M",
      q: "Verify the Cayley-Hamilton Theorem for $A = \\begin{bmatrix} 4 & 1 \\\\ 2 & 3 \\end{bmatrix}$ and deduce $A^{-1}$.",
      ans: "1. Characteristic equation: $\\lambda^2 - 7\\lambda + 10 = 0$. 2. $A^2 = \\begin{bmatrix} 18 & 7 \\\\ 14 & 11 \\end{bmatrix}$, so $A^2 - 7A + 10I = \\begin{bmatrix} 18-28+10 & 7-7 \\\\ 14-14 & 11-21+10 \\end{bmatrix} = 0$ (verified). 3. Multiply by $A^{-1}$: $A - 7I + 10A^{-1} = 0 \\implies$ **$A^{-1} = \\frac{1}{10}(7I - A) = \\frac{1}{10}\\begin{bmatrix} 3 & -1 \\\\ -2 & 4 \\end{bmatrix}$**."
    },
    {
      id: "m1-u1-s4-q5",
      level: "medium",
      marks: "4M",
      q: "Determine all eigenvalues and eigenvectors of $A = \\begin{bmatrix} 2 & 0 & 1 \\\\ 0 & 2 & 0 \\\\ 1 & 0 & 2 \\end{bmatrix}$.",
      ans: "1. $S_1 = 6$, $S_2 = 4 + 3 + 4 = 11$, $|A| = 6 \\implies \\lambda^3 - 6\\lambda^2 + 11\\lambda - 6 = (\\lambda-1)(\\lambda-2)(\\lambda-3) = 0 \\implies \\lambda = 1, 2, 3$. 2. For $\\lambda = 1$: $x_2 = 0, x_1 = -x_3 \\implies X_1 = [1, 0, -1]^T$. 3. For $\\lambda = 2$: $x_1 = 0, x_3 = 0 \\implies X_2 = [0, 1, 0]^T$. 4. For $\\lambda = 3$: $x_2 = 0, x_1 = x_3 \\implies X_3 = [1, 0, 1]^T$."
    },
    {
      id: "m1-u1-s4-q6",
      level: "medium",
      marks: "4M",
      q: "Using Cayley-Hamilton Theorem, simplify $A^4 - 6A^3 + 11A^2 - 6A + 5I$ if $A = \\begin{bmatrix} 1 & 0 & 0 \\\\ 0 & 2 & 0 \\\\ 0 & 0 & 3 \\end{bmatrix}$.",
      ans: "Since $A$ is diagonal, its eigenvalues are $1, 2, 3$, so its characteristic polynomial is $(\\lambda-1)(\\lambda-2)(\\lambda-3) = \\lambda^3 - 6\\lambda^2 + 11\\lambda - 6 = 0$. By Cayley-Hamilton, $A^3 - 6A^2 + 11A - 6I = 0$. Multiplying by $A$ gives $A^4 - 6A^3 + 11A^2 - 6A = 0$. Hence the expression equals **$5I$**."
    },
    {
      id: "m1-u1-s4-q7",
      level: "medium",
      marks: "4M",
      q: "Find the eigenvalues and eigenvectors of the symmetric matrix $A = \\begin{bmatrix} 3 & 1 & 1 \\\\ 1 & 3 & 1 \\\\ 1 & 1 & 3 \\end{bmatrix}$.",
      ans: "1. $S_1 = 9$, $S_2 = 24$, $|A| = 20 \\implies \\lambda^3 - 9\\lambda^2 + 24\\lambda - 20 = (\\lambda-5)(\\lambda-2)^2 = 0 \\implies \\lambda = 5, 2, 2$. 2. For $\\lambda = 5$: $X_1 = [1, 1, 1]^T$. 3. For $\\lambda = 2$: $(A - 2I)X = 0 \\implies x_1 + x_2 + x_3 = 0$, giving two independent eigenvectors **$X_2 = [-1, 1, 0]^T$** and **$X_3 = [-1, 0, 1]^T$**."
    },
    {
      id: "m1-u1-s4-q8",
      level: "medium",
      marks: "6M",
      q: "For $A = \\begin{bmatrix} 1 & 2 & 1 \\\\ 0 & 1 & -1 \\\\ 3 & -1 & 1 \\end{bmatrix}$, verify Cayley-Hamilton Theorem, find $A^{-1}$, and express $A^4$ in terms of lower powers.",
      ans: "1. $S_1 = 3$, $S_2 = 0 - 2 + 1 = -1$, $|A| = -9 \\implies \\lambda^3 - 3\\lambda^2 - \\lambda + 9 = 0$. 2. Compute $A^2 = \\begin{bmatrix} 4 & 3 & 0 \\\\ -3 & 2 & -2 \\\\ 6 & 4 & 5 \\end{bmatrix}$ and $A^3 = \\begin{bmatrix} 4 & 11 & 1 \\\\ -9 & -2 & -7 \\\\ 21 & 11 & 7 \\end{bmatrix}$; direct substitution confirms $A^3 - 3A^2 - A + 9I = 0$. 3. **$A^{-1} = -\\frac{1}{9}(A^2 - 3A - I) = \\frac{1}{9}\\begin{bmatrix} 0 & 3 & 3 \\\\ 3 & 2 & -1 \\\\ 3 & -7 & -1 \\end{bmatrix}$** and **$A^4 = 3A^3 + A^2 - 9A$**."
    },
    {
      id: "m1-u1-s4-q9",
      level: "hard",
      marks: "6M",
      q: "Verify the Cayley-Hamilton Theorem for the $4 \\times 4$ matrix $A = \\begin{bmatrix} 2 & 1 & 0 & 0 \\\\ 0 & 2 & 0 & 0 \\\\ 0 & 0 & 1 & 1 \\\\ 0 & 0 & 0 & 3 \\end{bmatrix}$ and hence compute $A^{-1}$.",
      ans: "1. Characteristic equation: $|A - \\lambda I| = (2-\\lambda)^2(1-\\lambda)(3-\\lambda) = \\lambda^4 - 8\\lambda^3 + 23\\lambda^2 - 28\\lambda + 12 = 0$. 2. Compute block-diagonally: $A^2 = \\begin{bmatrix} 4 & 4 & 0 & 0 \\\\ 0 & 4 & 0 & 0 \\\\ 0 & 0 & 1 & 4 \\\\ 0 & 0 & 0 & 9 \\end{bmatrix}$, $A^3 = \\begin{bmatrix} 8 & 12 & 0 & 0 \\\\ 0 & 8 & 0 & 0 \\\\ 0 & 0 & 1 & 13 \\\\ 0 & 0 & 0 & 27 \\end{bmatrix}$, $A^4 = \\begin{bmatrix} 16 & 32 & 0 & 0 \\\\ 0 & 16 & 0 & 0 \\\\ 0 & 0 & 1 & 40 \\\\ 0 & 0 & 0 & 81 \\end{bmatrix}$. Direct substitution verifies $A^4 - 8A^3 + 23A^2 - 28A + 12I = 0$. 3. $A^{-1} = -\\frac{1}{12}(A^3 - 8A^2 + 23A - 28I) =$ **$\\begin{bmatrix} 1/2 & -1/4 & 0 & 0 \\\\ 0 & 1/2 & 0 & 0 \\\\ 0 & 0 & 1 & -1/3 \\\\ 0 & 0 & 0 & 1/3 \\end{bmatrix}$**."
    },
    {
      id: "m1-u1-s4-q10",
      level: "hard",
      marks: "6M",
      q: "Find the eigenvalues and orthogonal eigenvectors of the real symmetric matrix $A = \\begin{bmatrix} 1 & 2 & 0 \\\\ 2 & 1 & 0 \\\\ 0 & 0 & 5 \\end{bmatrix}$.",
      ans: "1. $|A - \\lambda I| = (5 - \\lambda)[(1-\\lambda)^2 - 4] = (5-\\lambda)(\\lambda-3)(\\lambda+1) = 0 \\implies \\lambda = 5, 3, -1$. 2. For $\\lambda = 5$: $X_1 = [0, 0, 1]^T$. 3. For $\\lambda = 3$: $-2x_1 + 2x_2 = 0, -2x_3 = 0 \\implies X_2 = [1, 1, 0]^T$. 4. For $\\lambda = -1$: $2x_1 + 2x_2 = 0, 6x_3 = 0 \\implies X_3 = [1, -1, 0]^T$. Note $X_1 \\cdot X_2 = X_2 \\cdot X_3 = X_1 \\cdot X_3 = 0$ (mutually orthogonal)."
    }
  ],
  "m1-u2-s1": [
    {
      id: "m1-u2-s1-q1",
      level: "easy",
      marks: "1M",
      q: "State the three hypotheses of Rolle's Theorem for a function $f$ on $[a, b]$.",
      ans: "1. $f$ is continuous on the closed interval $[a, b]$. 2. $f$ is differentiable on the open interval $(a, b)$. 3. $f(a) = f(b)$. Then there exists $c \\in (a, b)$ such that $f'(c) = 0$."
    },
    {
      id: "m1-u2-s1-q2",
      level: "easy",
      marks: "1M",
      q: "Write the Maclaurin's series expansion of $\\ln(1 + x)$ for $-1 < x \\le 1$.",
      ans: "$\\ln(1 + x) = x - \\frac{x^2}{2} + \\frac{x^3}{3} - \\frac{x^4}{4} + \\dots = \\sum_{n=1}^\\infty (-1)^{n-1}\\frac{x^n}{n}$."
    },
    {
      id: "m1-u2-s1-q3",
      level: "easy",
      marks: "2M",
      q: "Verify Rolle's Theorem for $f(x) = x^2 - 4x + 3$ on $[1, 3]$.",
      ans: "1. $f(x)$ is a polynomial, so it is continuous on $[1, 3]$ and differentiable on $(1, 3)$. 2. $f(1) = 1 - 4 + 3 = 0$ and $f(3) = 9 - 12 + 3 = 0$, so $f(1) = f(3)$. 3. $f'(c) = 2c - 4 = 0 \\implies$ **$c = 2 \\in (1, 3)$**. Verified."
    },
    {
      id: "m1-u2-s1-q4",
      level: "easy",
      marks: "2M",
      q: "Verify Lagrange's Mean Value Theorem for $f(x) = x^2 - 3x + 2$ on $[0, 2]$ and find $c$.",
      ans: "1. $f$ is continuous on $[0, 2]$ and differentiable on $(0, 2)$. 2. $f(0) = 2$, $f(2) = 0$, $f'(x) = 2x - 3$. 3. By LMVT: $2c - 3 = \\frac{f(2) - f(0)}{2 - 0} = \\frac{0 - 2}{2} = -1 \\implies 2c = 2 \\implies$ **$c = 1 \\in (0, 2)$**."
    },
    {
      id: "m1-u2-s1-q5",
      level: "medium",
      marks: "4M",
      q: "Verify Cauchy's Mean Value Theorem for $f(x) = x^2$ and $g(x) = x^3$ on $[1, 2]$ and find $c \\in (1, 2)$.",
      ans: "1. Both $f, g$ are continuous on $[1, 2]$, differentiable on $(1, 2)$, and $g'(x) = 3x^2 \\ne 0$. 2. By Cauchy's MVT: $\\frac{f'(c)}{g'(c)} = \\frac{f(2) - f(1)}{g(2) - g(1)} \\implies \\frac{2c}{3c^2} = \\frac{4 - 1}{8 - 1} = \\frac{3}{7}$. 3. $\\frac{2}{3c} = \\frac{3}{7} \\implies$ **$c = \\frac{14}{9} \\in (1, 2)$**."
    },
    {
      id: "m1-u2-s1-q6",
      level: "medium",
      marks: "4M",
      q: "Expand $f(x) = e^x \\cos x$ up to the term containing $x^4$ using Maclaurin's series.",
      ans: "Using known series: $e^x = 1 + x + \\frac{x^2}{2} + \\frac{x^3}{6} + \\frac{x^4}{24} + \\dots$ and $\\cos x = 1 - \\frac{x^2}{2} + \\frac{x^4}{24} - \\dots$. Multiplying up to $x^4$: $e^x \\cos x = 1 + x + (\\frac{1}{2} - \\frac{1}{2})x^2 + (\\frac{1}{6} - \\frac{1}{2})x^3 + (\\frac{1}{24} - \\frac{1}{4} + \\frac{1}{24})x^4 + \\dots =$ **$1 + x - \\frac{x^3}{3} - \\frac{x^4}{6} + \\dots$**."
    },
    {
      id: "m1-u2-s1-q7",
      level: "medium",
      marks: "4M",
      q: "Does Rolle's Theorem apply to $f(x) = |x|$ on $[-1, 1]$? Justify your answer.",
      ans: "Although $f(x) = |x|$ is continuous on $[-1, 1]$ and $f(-1) = f(1) = 1$, it is **not differentiable at $x = 0 \\in (-1, 1)$** (left derivative is $-1$, right derivative is $+1$). Hence Rolle's Theorem **does not apply**."
    },
    {
      id: "m1-u2-s1-q8",
      level: "medium",
      marks: "4M",
      q: "Using Taylor's theorem, expand $\\sin x$ in powers of $(x - \\frac{\\pi}{2})$ up to the fourth-degree term.",
      ans: "Let $f(x) = \\sin x$ and $a = \\frac{\\pi}{2}$. Then $f(\\pi/2) = 1$, $f'(\\pi/2) = \\cos(\\pi/2) = 0$, $f''(\\pi/2) = -1$, $f'''(\\pi/2) = 0$, $f^{(4)}(\\pi/2) = 1$. Thus **$\\sin x = 1 - \\frac{1}{2!}\\left(x - \\frac{\\pi}{2}\\right)^2 + \\frac{1}{4!}\\left(x - \\frac{\\pi}{2}\\right)^4 - \\dots$**."
    },
    {
      id: "m1-u2-s1-q9",
      level: "hard",
      marks: "6M",
      q: "Using Lagrange's Mean Value Theorem, prove that $\\frac{b - a}{1 + b^2} < \\tan^{-1} b - \\tan^{-1} a < \\frac{b - a}{1 + a^2}$ for $0 < a < b$.",
      ans: "Apply LMVT to $f(x) = \\tan^{-1} x$ on $[a, b]$. There exists $c \\in (a, b)$ such that $\\frac{\\tan^{-1} b - \\tan^{-1} a}{b - a} = f'(c) = \\frac{1}{1 + c^2}$. Since $0 < a < c < b$, we have $1 + a^2 < 1 + c^2 < 1 + b^2 \\implies \\frac{1}{1 + b^2} < \\frac{1}{1 + c^2} < \\frac{1}{1 + a^2}$. Multiplying by $(b - a) > 0$ proves the inequality."
    },
    {
      id: "m1-u2-s1-q10",
      level: "hard",
      marks: "6M",
      q: "Expand $\\ln(1 + \\sin x)$ up to the term in $x^4$ using known Maclaurin series.",
      ans: "Let $u = \\sin x = x - \\frac{x^3}{6} + \\dots$. Substitute into $\\ln(1 + u) = u - \\frac{u^2}{2} + \\frac{u^3}{3} - \\frac{u^4}{4} + \\dots$: $u = x - \\frac{x^3}{6}$, $-\\frac{u^2}{2} = -\\frac{1}{2}(x^2 - \\frac{x^4}{3}) = -\\frac{x^2}{2} + \\frac{x^4}{6}$, $\\frac{u^3}{3} = \\frac{x^3}{3}$, $-\\frac{u^4}{4} = -\\frac{x^4}{4}$. Summing terms: **$\\ln(1 + \\sin x) = x - \\frac{x^2}{2} + \\frac{x^3}{6} - \\frac{x^4}{12} + \\dots$**."
    }
  ],
  "m1-u2-s2": [
    {
      id: "m1-u2-s2-q1",
      level: "easy",
      marks: "1M",
      q: "What is the curvature $\\kappa$ and radius of curvature $\\rho$ of a straight line?",
      ans: "A straight line has zero bending, so its tangent angle $\\psi$ is constant: $\\kappa = \\left|\\frac{d\\psi}{ds}\\right| = 0$, and therefore **$\\rho = \\frac{1}{\\kappa} = \\infty$**."
    },
    {
      id: "m1-u2-s2-q2",
      level: "easy",
      marks: "1M",
      q: "Write the Cartesian formula for the radius of curvature $\\rho$ of a curve $y = f(x)$.",
      ans: "$\\rho = \\frac{(1 + y_1^2)^{3/2}}{|y_2|}$, where $y_1 = \\frac{dy}{dx}$ and $y_2 = \\frac{d^2y}{dx^2}$."
    },
    {
      id: "m1-u2-s2-q3",
      level: "easy",
      marks: "2M",
      q: "Find the radius of curvature of the parabola $y = x^2$ at the origin $(0, 0)$.",
      ans: "1. $y_1 = 2x$ and $y_2 = 2$. 2. At $(0, 0)$, $y_1(0) = 0$ and $y_2(0) = 2$. 3. $\\rho = \\frac{(1 + 0)^{3/2}}{2} =$ **$\\frac{1}{2}$**."
    },
    {
      id: "m1-u2-s2-q4",
      level: "easy",
      marks: "2M",
      q: "Find the radius of curvature of the pedal curve $p = r \\sin\\alpha$ (equiangular spiral).",
      ans: "Using the pedal formula $\\rho = r \\frac{dr}{dp}$: since $p = r \\sin\\alpha \\implies \\frac{dp}{dr} = \\sin\\alpha$, we get **$\\rho = \\frac{r}{\\sin\\alpha} = r \\csc\\alpha$**."
    },
    {
      id: "m1-u2-s2-q5",
      level: "medium",
      marks: "4M",
      q: "Find the radius of curvature of the polar cardioid $r = a(1 + \\cos\\theta)$ at $\\theta = 0$.",
      ans: "1. At $\\theta = 0$: $r = 2a$, $r_1 = -a\\sin\\theta = 0$, $r_2 = -a\\cos\\theta = -a$. 2. Using $\\rho = \\frac{(r^2 + r_1^2)^{3/2}}{r^2 + 2r_1^2 - r r_2} = \\frac{(4a^2 + 0)^{3/2}}{4a^2 + 0 - (2a)(-a)} = \\frac{8a^3}{6a^2} =$ **$\\frac{4a}{3}$**."
    },
    {
      id: "m1-u2-s2-q6",
      level: "medium",
      marks: "4M",
      q: "Find the chord of curvature parallel to the $y$-axis for the catenary $y = c \\cosh(x/c)$.",
      ans: "1. $y_1 = \\sinh(x/c)$, $y_2 = \\frac{1}{c}\\cosh(x/c)$. 2. Note $1 + y_1^2 = 1 + \\sinh^2(x/c) = \\cosh^2(x/c)$. 3. Chord parallel to $y$-axis is $C_y = \\frac{2(1 + y_1^2)}{y_2} = \\frac{2\\cosh^2(x/c)}{\\frac{1}{c}\\cosh(x/c)} = 2c\\cosh(x/c) =$ **$2y$**."
    },
    {
      id: "m1-u2-s2-q7",
      level: "medium",
      marks: "4M",
      q: "Find the radius of curvature of the curve $x = a\\cos^3 t$, $y = a\\sin^3 t$ (astroid) at any parameter $t$.",
      ans: "1. $x' = -3a\\cos^2 t \\sin t$, $y' = 3a\\sin^2 t \\cos t \\implies x'^2 + y'^2 = 9a^2\\sin^2 t \\cos^2 t$. 2. $x'' = -3a(\\cos^3 t - 2\\cos t \\sin^2 t)$, $y'' = 3a(2\\sin t \\cos^2 t - \\sin^3 t)$, giving $x'y'' - y'x'' = 9a^2\\sin^2 t \\cos^2 t$. 3. $\\rho = \\frac{(9a^2\\sin^2 t \\cos^2 t)^{3/2}}{9a^2\\sin^2 t \\cos^2 t} =$ **$3a|\\sin t \\cos t| = \\frac{3a}{2}|\\sin 2t|$**."
    },
    {
      id: "m1-u2-s2-q8",
      level: "medium",
      marks: "4M",
      q: "Find the chord of curvature through the pole for the cardioid $r = a(1 - \\cos\\theta)$.",
      ans: "1. $r_1 = a\\sin\\theta$, $r_2 = a\\cos\\theta$. 2. $r^2 + r_1^2 = a^2(1 - 2\\cos\\theta + \\cos^2\\theta + \\sin^2\\theta) = 2a^2(1 - \\cos\\theta) = 2ar$. 3. $r^2 + 2r_1^2 - r r_2 = 3ar$. 4. Chord through pole: $C_p = \\frac{2r(r^2 + r_1^2)}{r^2 + 2r_1^2 - r r_2} = \\frac{2r(2ar)}{3ar} =$ **$\\frac{4r}{3}$**."
    },
    {
      id: "m1-u2-s2-q9",
      level: "hard",
      marks: "6M",
      q: "Find the radius of curvature at any point $t$ on the cycloid $x = a(t + \\sin t)$, $y = a(1 - \\cos t)$.",
      ans: "1. $x' = a(1 + \\cos t) = 2a\\cos^2(t/2)$, $y' = a\\sin t = 2a\\sin(t/2)\\cos(t/2)$. 2. $x'' = -a\\sin t$, $y'' = a\\cos t$. 3. $x'y'' - y'x'' = a^2(1 + \\cos t) = 2a^2\\cos^2(t/2)$, and $(x'^2 + y'^2)^{3/2} = [4a^2\\cos^2(t/2)]^{3/2} = 8a^3\\cos^3(t/2)$. 4. $\\rho = \\frac{8a^3\\cos^3(t/2)}{2a^2\\cos^2(t/2)} =$ **$4a\\cos(t/2)$**."
    },
    {
      id: "m1-u2-s2-q10",
      level: "hard",
      marks: "6M",
      q: "Find the centre of curvature $(\\bar{X}, \\bar{Y})$ and the equation of the evolute of the parabola $y^2 = 4ax$.",
      ans: "1. Differentiating $y^2 = 4ax$ gives $y_1 = \\frac{2a}{y}$ and $y_2 = -\\frac{4a^2}{y^3}$. 2. $\\bar{X} = x - \\frac{y_1(1+y_1^2)}{y_2} = x + \\frac{y^2 + 4a^2}{2a} = 3x + 2a$, and $\\bar{Y} = y + \\frac{1+y_1^2}{y_2} = -\\frac{y^3}{4a^2}$. 3. Eliminating $x = \\frac{\\bar{X} - 2a}{3}$ and $y^2 = (4a^2\\bar{Y})^{2/3}$ into $y^2 = 4ax$ gives the evolute: **$27aY^2 = 4(X - 2a)^3$**."
    }
  ],
  "m1-u2-s3": [
    {
      id: "m1-u2-s3-q1",
      level: "easy",
      marks: "1M",
      q: "List all 7 standard indeterminate forms encountered in limits.",
      ans: "The 7 indeterminate forms are: **$\\frac{0}{0}, \\; \\frac{\\infty}{\\infty}, \\; 0 \\times \\infty, \\; \\infty - \\infty, \\; 0^0, \\; 1^\\infty, \\; \\infty^0$**."
    },
    {
      id: "m1-u2-s3-q2",
      level: "easy",
      marks: "1M",
      q: "Is $\\infty + \\infty$ or $0^\\infty$ an indeterminate form? State their values.",
      ans: "No, neither is indeterminate. $\\infty + \\infty = \\infty$ and $0^\\infty = 0$."
    },
    {
      id: "m1-u2-s3-q3",
      level: "easy",
      marks: "2M",
      q: "Evaluate $\\lim_{x \\to 0} \\frac{e^x - 1 - x}{x^2}$ using L'Hospital's Rule.",
      ans: "1. At $x = 0$, form is $\\frac{0}{0}$. 2. Apply L'Hospital's Rule: $\\lim_{x \\to 0} \\frac{e^x - 1}{2x}$ (still $\\frac{0}{0}$). 3. Apply L'Hospital's Rule again: $\\lim_{x \\to 0} \\frac{e^x}{2} =$ **$\\frac{1}{2}$**."
    },
    {
      id: "m1-u2-s3-q4",
      level: "easy",
      marks: "2M",
      q: "Evaluate $\\lim_{x \\to \\infty} \\frac{\\ln x}{x}$.",
      ans: "At $x \\to \\infty$, the form is $\\frac{\\infty}{\\infty}$. By L'Hospital's Rule: $\\lim_{x \\to \\infty} \\frac{1/x}{1} =$ **$0$**."
    },
    {
      id: "m1-u2-s3-q5",
      level: "medium",
      marks: "4M",
      q: "Evaluate $\\lim_{x \\to 0^+} x^x$.",
      ans: "1. Form is $0^0$. Let $y = x^x$, so $\\ln y = x \\ln x = \\frac{\\ln x}{1/x}$ (form $\\frac{-\\infty}{\\infty}$). 2. Apply L'Hospital's Rule: $\\lim_{x \\to 0^+} \\frac{1/x}{-1/x^2} = \\lim_{x \\to 0^+} (-x) = 0$. 3. Therefore, $\\lim_{x \\to 0^+} y = e^0 =$ **$1$**."
    },
    {
      id: "m1-u2-s3-q6",
      level: "medium",
      marks: "4M",
      q: "Evaluate $\\lim_{x \\to 0} \\left( \\frac{1}{x^2} - \\frac{1}{\\sin^2 x} \\right)$.",
      ans: "1. Form is $\\infty - \\infty$. Combine: $\\lim_{x \\to 0} \\frac{\\sin^2 x - x^2}{x^2 \\sin^2 x} = \\lim_{x \\to 0} \\frac{\\sin^2 x - x^2}{x^4} \\cdot \\left(\\frac{x}{\\sin x}\\right)^2$. 2. Using $\\sin x = x - \\frac{x^3}{6} + \\dots$, $\\sin^2 x - x^2 = -\\frac{x^4}{3} + \\mathcal{O}(x^6)$. 3. Dividing by $x^4$ gives **$-\\frac{1}{3}$**."
    },
    {
      id: "m1-u2-s3-q7",
      level: "medium",
      marks: "4M",
      q: "Evaluate $\\lim_{x \\to 0} \\frac{x e^x - \\ln(1 + x)}{x^2}$.",
      ans: "1. Form is $\\frac{0}{0}$. Apply L'Hospital's Rule: $\\lim_{x \\to 0} \\frac{e^x + x e^x - \\frac{1}{1+x}}{2x}$ (still $\\frac{0}{0}$). 2. Apply L'Hospital's Rule a second time: $\\lim_{x \\to 0} \\frac{2e^x + x e^x + \\frac{1}{(1+x)^2}}{2} = \\frac{2(1) + 0 + 1}{2} =$ **$\\frac{3}{2}$**."
    },
    {
      id: "m1-u2-s3-q8",
      level: "medium",
      marks: "4M",
      q: "Evaluate $\\lim_{x \\to 0} (\\cos x)^{1/x^2}$.",
      ans: "1. Form is $1^\\infty$. Let $y = (\\cos x)^{1/x^2} \\implies \\ln y = \\frac{\\ln(\\cos x)}{x^2}$ (form $\\frac{0}{0}$). 2. Apply L'Hospital's Rule: $\\lim_{x \\to 0} \\frac{-\\tan x}{2x} = -\\frac{1}{2}$. 3. Thus $\\lim_{x \\to 0} y =$ **$e^{-1/2} = \\frac{1}{\\sqrt{e}}$**."
    },
    {
      id: "m1-u2-s3-q9",
      level: "hard",
      marks: "6M",
      q: "Evaluate $\\lim_{x \\to 0} \\left( \\frac{\\tan x}{x} \\right)^{1/x^2}$.",
      ans: "1. Form is $1^\\infty$. Let $y = \\left(\\frac{\\tan x}{x}\\right)^{1/x^2}$, so $\\ln y = \\frac{\\ln(\\tan x / x)}{x^2}$. 2. Using $\\tan x = x + \\frac{x^3}{3} + \\mathcal{O}(x^5)$, we have $\\frac{\\tan x}{x} = 1 + \\frac{x^2}{3} + \\mathcal{O}(x^4)$ and $\\ln\\left(\\frac{\\tan x}{x}\\right) = \\frac{x^2}{3} + \\mathcal{O}(x^4)$. 3. Thus $\\lim_{x \\to 0} \\ln y = \\frac{1}{3} \\implies y =$ **$e^{1/3} = \\sqrt[3]{e}$**."
    },
    {
      id: "m1-u2-s3-q10",
      level: "hard",
      marks: "6M",
      q: "Find the values of $a$ and $b$ such that $\\lim_{x \\to 0} \\frac{x(1 + a\\cos x) - b\\sin x}{x^3} = 1$.",
      ans: "Expand using Maclaurin series: $x(1 + a(1 - \\frac{x^2}{2})) - b(x - \\frac{x^3}{6}) = (1 + a - b)x + \\left(-\\frac{a}{2} + \\frac{b}{6}\\right)x^3 + \\mathcal{O}(x^5)$. For the limit over $x^3$ to be finite and equal to $1$: $1 + a - b = 0$ and $-\\frac{a}{2} + \\frac{b}{6} = 1$. Solving gives $-3a + b = 6$ and $b = 1 + a \\implies -2a + 1 = 6 \\implies$ **$a = -\\frac{5}{2}$**, **$b = -\\frac{3}{2}$**."
    }
  ],
  "m1-u2-s4": [
    {
      id: "m1-u2-s4-q1",
      level: "easy",
      marks: "1M",
      q: "State the values of $\\Gamma(1)$, $\\Gamma(1/2)$, and $\\Gamma(6)$.",
      ans: "$\\Gamma(1) = 1$, $\\Gamma(1/2) = \\sqrt{\\pi}$, and $\\Gamma(6) = 5! = 120$."
    },
    {
      id: "m1-u2-s4-q2",
      level: "easy",
      marks: "1M",
      q: "Write the relation between the Beta function $B(m, n)$ and the Gamma function $\\Gamma$.",
      ans: "$B(m, n) = \\frac{\\Gamma(m)\\Gamma(n)}{\\Gamma(m + n)}$ for $m > 0, n > 0$."
    },
    {
      id: "m1-u2-s4-q3",
      level: "easy",
      marks: "2M",
      q: "Evaluate $\\frac{\\Gamma(5) \\cdot \\Gamma(3/2)}{\\Gamma(1/2)}$.",
      ans: "Using $\\Gamma(5) = 4! = 24$ and $\\Gamma(3/2) = \\frac{1}{2}\\Gamma(1/2)$: $\\frac{24 \\cdot \\frac{1}{2}\\Gamma(1/2)}{\\Gamma(1/2)} =$ **$12$**."
    },
    {
      id: "m1-u2-s4-q4",
      level: "easy",
      marks: "2M",
      q: "Evaluate $B(3, 4)$.",
      ans: "$B(3, 4) = \\frac{\\Gamma(3)\\Gamma(4)}{\\Gamma(7)} = \\frac{2! \\cdot 3!}{6!} = \\frac{2 \\times 6}{720} =$ **$\\frac{1}{60}$**."
    },
    {
      id: "m1-u2-s4-q5",
      level: "medium",
      marks: "4M",
      q: "Evaluate $\\int_0^\\infty x^4 e^{-2x} \\, dx$ using the Gamma function.",
      ans: "1. Substitute $2x = t \\implies x = t/2$, $dx = dt/2$: $I = \\int_0^\\infty \\left(\\frac{t}{2}\\right)^4 e^{-t} \\frac{dt}{2} = \\frac{1}{32}\\int_0^\\infty t^{5-1}e^{-t}\\,dt$. 2. $I = \\frac{\\Gamma(5)}{32} = \\frac{24}{32} =$ **$\\frac{3}{4}$**."
    },
    {
      id: "m1-u2-s4-q6",
      level: "medium",
      marks: "4M",
      q: "Evaluate $\\int_0^{\\pi/2} \\sin^4\\theta \\cos^6\\theta \\, d\\theta$ using Beta and Gamma functions.",
      ans: "Using $\\int_0^{\\pi/2} \\sin^p\\theta \\cos^q\\theta\\,d\\theta = \\frac{\\Gamma(\\frac{p+1}{2})\\Gamma(\\frac{q+1}{2})}{2\\Gamma(\\frac{p+q+2}{2})}$ with $p = 4, q = 6$: $I = \\frac{\\Gamma(5/2)\\Gamma(7/2)}{2\\Gamma(6)} = \\frac{\\left(\\frac{3\\sqrt{\\pi}}{4}\\right)\\left(\\frac{15\\sqrt{\\pi}}{8}\\right)}{2 \\times 120} =$ **$\\frac{3\\pi}{512}$**."
    },
    {
      id: "m1-u2-s4-q7",
      level: "medium",
      marks: "4M",
      q: "Prove that $\\int_0^1 \\frac{dx}{\\sqrt{1 - x^4}} = \\frac{\\sqrt{\\pi}\\,\\Gamma(1/4)}{4\\,\\Gamma(3/4)}$.",
      ans: "Substitute $x^4 = u \\implies x = u^{1/4}$, $dx = \\frac{1}{4}u^{-3/4}\\,du$. Then $I = \\frac{1}{4}\\int_0^1 u^{1/4 - 1}(1 - u)^{1/2 - 1}\\,du = \\frac{1}{4}B\\left(\\frac{1}{4}, \\frac{1}{2}\\right) = \\frac{\\Gamma(1/4)\\Gamma(1/2)}{4\\Gamma(3/4)} = \\frac{\\sqrt{\\pi}\\,\\Gamma(1/4)}{4\\,\\Gamma(3/4)}$."
    },
    {
      id: "m1-u2-s4-q8",
      level: "medium",
      marks: "4M",
      q: "Evaluate $\\int_0^\\infty \\frac{x^2}{(1 + x)^5} \\, dx$ using the infinite-domain form of the Beta function.",
      ans: "Recall $B(m, n) = \\int_0^\\infty \\frac{t^{m-1}}{(1 + t)^{m+n}}\\,dt$. Matching $m - 1 = 2 \\implies m = 3$ and $m + n = 5 \\implies n = 2$, we get $I = B(3, 2) = \\frac{\\Gamma(3)\\Gamma(2)}{\\Gamma(5)} = \\frac{2! \\cdot 1!}{4!} = \\frac{2}{24} =$ **$\\frac{1}{12}$**."
    },
    {
      id: "m1-u2-s4-q9",
      level: "hard",
      marks: "6M",
      q: "Evaluate $\\int_0^2 x^3 \\sqrt{2 - x} \\, dx$ using Beta and Gamma functions.",
      ans: "1. Substitute $x = 2t \\implies dx = 2\\,dt$: $I = \\int_0^1 (2t)^3 \\sqrt{2(1-t)}\\cdot 2\\,dt = 16\\sqrt{2}\\int_0^1 t^{4-1}(1-t)^{3/2-1}\\,dt = 16\\sqrt{2}\\,B(4, 3/2)$. 2. $B(4, 3/2) = \\frac{\\Gamma(4)\\Gamma(3/2)}{\\Gamma(11/2)} = \\frac{6 \\cdot \\frac{1}{2}\\sqrt{\\pi}}{\\frac{9}{2}\\cdot\\frac{7}{2}\\cdot\\frac{5}{2}\\cdot\\frac{3}{2}\\cdot\\frac{1}{2}\\sqrt{\\pi}} = \\frac{32}{315}$. 3. Thus $I = 16\\sqrt{2} \\cdot \\frac{32}{315} =$ **$\\frac{512\\sqrt{2}}{315}$**."
    },
    {
      id: "m1-u2-s4-q10",
      level: "hard",
      marks: "6M",
      q: "Using Legendre's Duplication Formula $\\Gamma(m)\\Gamma\\left(m + \\frac{1}{2}\\right) = \\frac{\\sqrt{\\pi}}{2^{2m-1}}\\Gamma(2m)$, evaluate $\\Gamma\\left(\\frac{1}{4}\\right)\\Gamma\\left(\\frac{3}{4}\\right)$ if $\\Gamma(1/4)\\Gamma(3/4) = \\pi\\sqrt{2}$ is known, OR verify the formula for $m = 1/2$ and $m = 1$.",
      ans: "For $m = 1/2$: LHS $= \\Gamma(1/2)\\Gamma(1) = \\sqrt{\\pi} \\cdot 1 = \\sqrt{\\pi}$; RHS $= \\frac{\\sqrt{\\pi}}{2^0}\\Gamma(1) = \\sqrt{\\pi}$ (verified). For $m = 1$: LHS $= \\Gamma(1)\\Gamma(3/2) = 1 \\cdot \\frac{1}{2}\\sqrt{\\pi} = \\frac{\\sqrt{\\pi}}{2}$; RHS $= \\frac{\\sqrt{\\pi}}{2^1}\\Gamma(2) = \\frac{\\sqrt{\\pi}}{2}$ (verified)."
    }
  ],
  "m1-u3-s1": [
    {
      id: "m1-u3-s1-q1",
      level: "easy",
      marks: "1M",
      q: "State the Two-Path Non-Existence Test for the limit $\\lim_{(x, y) \\to (a, b)} f(x, y)$.",
      ans: "If $f(x, y)$ approaches two different values along two different paths (e.g., $y = mx$ or $y = mx^2$) approaching $(a, b)$, then **the limit does not exist**."
    },
    {
      id: "m1-u3-s1-q2",
      level: "easy",
      marks: "1M",
      q: "State Clairaut's Symmetry Theorem for mixed partial derivatives.",
      ans: "If the mixed partial derivatives $f_{xy}$ and $f_{yx}$ are both continuous on an open region containing $(a, b)$, then **$f_{xy}(a, b) = f_{yx}(a, b)$**."
    },
    {
      id: "m1-u3-s1-q3",
      level: "easy",
      marks: "2M",
      q: "For $f(x, y) = x^3 y^2 + e^{xy}$, find $f_x$, $f_y$, and verify $f_{xy} = f_{yx}$.",
      ans: "1. $f_x = 3x^2 y^2 + y e^{xy}$ and $f_y = 2x^3 y + x e^{xy}$. 2. $f_{xy} = \\frac{\\partial}{\\partial y}(3x^2 y^2 + y e^{xy}) = 6x^2 y + (1 + xy)e^{xy}$. 3. $f_{yx} = \\frac{\\partial}{\\partial x}(2x^3 y + x e^{xy}) = 6x^2 y + (1 + xy)e^{xy}$. Hence $f_{xy} = f_{yx}$."
    },
    {
      id: "m1-u3-s1-q4",
      level: "easy",
      marks: "2M",
      q: "If $f(x, y) = \\tan^{-1}(y/x)$, compute $\\frac{\\partial f}{\\partial x}$ and $\\frac{\\partial f}{\\partial y}$.",
      ans: "1. $\\frac{\\partial f}{\\partial x} = \\frac{1}{1 + (y/x)^2} \\cdot \\left(-\\frac{y}{x^2}\\right) = -\\frac{y}{x^2 + y^2}$. 2. $\\frac{\\partial f}{\\partial y} = \\frac{1}{1 + (y/x)^2} \\cdot \\frac{1}{x} = \\frac{x}{x^2 + y^2}$."
    },
    {
      id: "m1-u3-s1-q5",
      level: "medium",
      marks: "4M",
      q: "Show that $\\lim_{(x, y) \\to (0, 0)} \\frac{xy}{x^2 + y^2}$ does not exist.",
      ans: "Approach $(0, 0)$ along $y = mx$: $\\lim_{x \\to 0} \\frac{x(mx)}{x^2 + m^2 x^2} = \\frac{m}{1 + m^2}$. Along $y = 0$ ($m = 0$), the limit is $0$; along $y = x$ ($m = 1$), the limit is $\\frac{1}{2}$. Since $0 \\ne \\frac{1}{2}$, the limit **does not exist**."
    },
    {
      id: "m1-u3-s1-q6",
      level: "medium",
      marks: "4M",
      q: "Evaluate whether $\\lim_{(x, y) \\to (0, 0)} \\frac{x^2 y}{x^4 + y^2}$ exists.",
      ans: "1. Along straight lines $y = mx$: $\\lim_{x \\to 0} \\frac{x^2(mx)}{x^4 + m^2 x^2} = \\lim_{x \\to 0} \\frac{mx}{x^2 + m^2} = 0$. 2. Along the parabolic path $y = mx^2$: $\\lim_{x \\to 0} \\frac{x^2(mx^2)}{x^4 + m^2 x^4} = \\frac{m}{1 + m^2}$, which depends on $m$. Thus the limit **does not exist**."
    },
    {
      id: "m1-u3-s1-q7",
      level: "medium",
      marks: "4M",
      q: "Check the continuity at $(0, 0)$ of $f(x, y) = \\frac{x^2 y}{x^2 + y^2}$ for $(x, y) \\ne (0, 0)$, and $f(0, 0) = 0$.",
      ans: "Using polar coordinates $x = r\\cos\\theta$, $y = r\\sin\\theta$: $|f(x, y) - 0| = \\left|\\frac{r^3 \\cos^2\\theta \\sin\\theta}{r^2}\\right| = r|\\cos^2\\theta \\sin\\theta| \\le r \\to 0$ as $r = \\sqrt{x^2 + y^2} \\to 0$. Since $\\lim_{(x, y) \\to (0, 0)} f(x, y) = 0 = f(0, 0)$, $f$ is **continuous at $(0, 0)$**."
    },
    {
      id: "m1-u3-s1-q8",
      level: "medium",
      marks: "4M",
      q: "If $u = \\ln(x^2 + y^2)$, prove that $u$ satisfies the 2D Laplace equation $\\frac{\\partial^2 u}{\\partial x^2} + \\frac{\\partial^2 u}{\\partial y^2} = 0$.",
      ans: "1. $u_x = \\frac{2x}{x^2 + y^2}$, $u_y = \\frac{2y}{x^2 + y^2}$. 2. $u_{xx} = \\frac{2(x^2 + y^2) - 2x(2x)}{(x^2 + y^2)^2} = \\frac{2y^2 - 2x^2}{(x^2 + y^2)^2}$ and $u_{yy} = \\frac{2x^2 - 2y^2}{(x^2 + y^2)^2}$. 3. Adding: $u_{xx} + u_{yy} = 0$ (verified)."
    },
    {
      id: "m1-u3-s1-q9",
      level: "hard",
      marks: "6M",
      q: "If $u = (x^2 + y^2 + z^2)^{-1/2}$, prove that $\\frac{\\partial^2 u}{\\partial x^2} + \\frac{\\partial^2 u}{\\partial y^2} + \\frac{\\partial^2 u}{\\partial z^2} = 0$.",
      ans: "Let $r = \\sqrt{x^2 + y^2 + z^2}$, so $u = r^{-1}$ and $\\frac{\\partial r}{\\partial x} = \\frac{x}{r}$. Then $u_x = -\\frac{x}{r^3}$ and $u_{xx} = -\\frac{1}{r^3} + \\frac{3x}{r^4}\\frac{x}{r} = \\frac{3x^2 - r^2}{r^5}$. By symmetry, $u_{yy} = \\frac{3y^2 - r^2}{r^5}$ and $u_{zz} = \\frac{3z^2 - r^2}{r^5}$. Summing: $u_{xx} + u_{yy} + u_{zz} = \\frac{3(x^2 + y^2 + z^2) - 3r^2}{r^5} = 0$."
    },
    {
      id: "m1-u3-s1-q10",
      level: "hard",
      marks: "6M",
      q: "If $u = x^y$, verify that $\\frac{\\partial^2 u}{\\partial x \\partial y} = \\frac{\\partial^2 u}{\\partial y \\partial x}$ for $x > 0$.",
      ans: "1. $u_x = y x^{y-1}$ and $u_y = x^y \\ln x$. 2. $u_{yx} = \\frac{\\partial}{\\partial y}(y x^{y-1}) = x^{y-1} + y x^{y-1} \\ln x = x^{y-1}(1 + y\\ln x)$. 3. $u_{xy} = \\frac{\\partial}{\\partial x}(x^y \\ln x) = y x^{y-1}\\ln x + x^y \\cdot \\frac{1}{x} = x^{y-1}(1 + y\\ln x)$. Both are equal."
    }
  ],
  "m1-u3-s2": [
    {
      id: "m1-u3-s2-q1",
      level: "easy",
      marks: "1M",
      q: "Define a homogeneous function of degree $n$ in two variables $x$ and $y$.",
      ans: "A function $f(x, y)$ is homogeneous of degree $n$ if for any scalar $t > 0$, **$f(tx, ty) = t^n f(x, y)$**, equivalently $f(x, y) = x^n \\phi(y/x)$."
    },
    {
      id: "m1-u3-s2-q2",
      level: "easy",
      marks: "1M",
      q: "State Euler's first-order theorem for a homogeneous function $u(x, y)$ of degree $n$.",
      ans: "If $u = f(x, y)$ is homogeneous of degree $n$ with continuous partial derivatives, then **$x\\frac{\\partial u}{\\partial x} + y\\frac{\\partial u}{\\partial y} = n u$**."
    },
    {
      id: "m1-u3-s2-q3",
      level: "easy",
      marks: "2M",
      q: "Find the degree of homogeneity of $f(x, y) = \\frac{x^{1/3} + y^{1/3}}{x^{1/2} + y^{1/2}}$.",
      ans: "Compute $f(tx, ty) = \\frac{t^{1/3}(x^{1/3} + y^{1/3})}{t^{1/2}(x^{1/2} + y^{1/2})} = t^{1/3 - 1/2} f(x, y) = t^{-1/6} f(x, y)$. Thus, the degree is **$n = -\\frac{1}{6}$**."
    },
    {
      id: "m1-u3-s2-q4",
      level: "easy",
      marks: "2M",
      q: "Verify Euler's Theorem for $u(x, y) = x^3 + 3x^2 y - y^3$.",
      ans: "1. $u(tx, ty) = t^3 u(x, y)$, so $n = 3$. 2. $u_x = 3x^2 + 6xy$, $u_y = 3x^2 - 3y^2$. 3. $x u_x + y u_y = x(3x^2 + 6xy) + y(3x^2 - 3y^2) = 3x^3 + 9x^2 y - 3y^3 = 3u$ (verified)."
    },
    {
      id: "m1-u3-s2-q5",
      level: "medium",
      marks: "4M",
      q: "If $u = \\cos^{-1}\\left(\\frac{x + y}{\\sqrt{x} + \\sqrt{y}}\\right)$, prove that $x\\frac{\\partial u}{\\partial x} + y\\frac{\\partial u}{\\partial y} = -\\frac{1}{2}\\cot u$.",
      ans: "1. Set $z = \\cos u = \\frac{x + y}{\\sqrt{x} + \\sqrt{y}}$, which is homogeneous of degree $n = 1 - \\frac{1}{2} = \\frac{1}{2}$. 2. By Euler's theorem on $z$: $x z_x + y z_y = \\frac{1}{2}z$. 3. Since $z_x = -\\sin u \\, u_x$ and $z_y = -\\sin u \\, u_y$, we get $-\\sin u (x u_x + y u_y) = \\frac{1}{2}\\cos u \\implies$ **$x u_x + y u_y = -\\frac{1}{2}\\cot u$**."
    },
    {
      id: "m1-u3-s2-q6",
      level: "medium",
      marks: "4M",
      q: "If $u = \\tan^{-1}\\left(\\frac{x^3 + y^3}{x - y}\\right)$, prove that $x\\frac{\\partial u}{\\partial x} + y\\frac{\\partial u}{\\partial y} = \\sin 2u$.",
      ans: "1. Set $z = \\tan u = \\frac{x^3 + y^3}{x - y}$, homogeneous of degree $n = 3 - 1 = 2$. 2. By Euler's theorem: $x z_x + y z_y = 2z$. 3. $\\sec^2 u (x u_x + y u_y) = 2\\tan u \\implies x u_x + y u_y = \\frac{2\\sin u/\\cos u}{1/\\cos^2 u} = 2\\sin u \\cos u =$ **$\\sin 2u$**."
    },
    {
      id: "m1-u3-s2-q7",
      level: "medium",
      marks: "4M",
      q: "If $u = \\ln\\left(\\frac{x^4 + y^4}{x + y}\\right)$, find the value of $x\\frac{\\partial u}{\\partial x} + y\\frac{\\partial u}{\\partial y}$.",
      ans: "1. Set $z = e^u = \\frac{x^4 + y^4}{x + y}$, homogeneous of degree $n = 4 - 1 = 3$. 2. By Euler's theorem: $x z_x + y z_y = 3z$. 3. Since $z_x = e^u u_x$ and $z_y = e^u u_y$, $e^u(x u_x + y u_y) = 3 e^u \\implies$ **$x u_x + y u_y = 3$**."
    },
    {
      id: "m1-u3-s2-q8",
      level: "medium",
      marks: "4M",
      q: "State Euler's second-order theorem for a homogeneous function $u(x, y)$ of degree $n$ and verify it for $u = x^2 y$.",
      ans: "Euler's second-order theorem states: $x^2 u_{xx} + 2xy u_{xy} + y^2 u_{yy} = n(n - 1)u$. For $u = x^2 y$, degree $n = 3$, so $n(n-1)u = 6x^2 y$. Computing partials: $u_{xx} = 2y$, $u_{xy} = 2x$, $u_{yy} = 0$. LHS $= x^2(2y) + 2xy(2x) + 0 = 6x^2 y$ (verified)."
    },
    {
      id: "m1-u3-s2-q9",
      level: "hard",
      marks: "6M",
      q: "If $u = \\sin^{-1}\\left(\\frac{x + 2y + 3z}{\\sqrt{x^8 + y^8 + z^8}}\\right)$, prove that $x u_x + y u_y + z u_z = -3\\tan u$.",
      ans: "1. Set $v = \\sin u = \\frac{x + 2y + 3z}{\\sqrt{x^8 + y^8 + z^8}}$. Degree of numerator is $1$ and denominator is $(t^8)^{1/2} = t^4$, so $v$ is homogeneous of degree $n = 1 - 4 = -3$. 2. By 3-variable Euler's theorem: $x v_x + y v_y + z v_z = -3v$. 3. Substituting $v_x = \\cos u \\, u_x$ etc.: $\\cos u (x u_x + y u_y + z u_z) = -3\\sin u \\implies$ **$x u_x + y u_y + z u_z = -3\\tan u$**."
    },
    {
      id: "m1-u3-s2-q10",
      level: "hard",
      marks: "6M",
      q: "If $u = \\sin^{-1}\\left(\\frac{x^2 + y^2}{x + y}\\right)$, prove that $x^2 u_{xx} + 2xy u_{xy} + y^2 u_{yy} = \\tan^3 u$.",
      ans: "1. Set $z = \\sin u = \\frac{x^2 + y^2}{x + y}$ (degree $n = 2 - 1 = 1$). 2. Euler's first-order theorem gives $\\cos u(x u_x + y u_y) = \\sin u \\implies x u_x + y u_y = \\tan u = g(u)$. 3. Using the composite second-order Euler identity $x^2 u_{xx} + 2xy u_{xy} + y^2 u_{yy} = g(u)[g'(u) - 1] = \\tan u(\\sec^2 u - 1) = \\tan u \\cdot \\tan^2 u =$ **$\\tan^3 u$**."
    }
  ],
  "m1-u3-s3": [
    {
      id: "m1-u3-s3-q1",
      level: "easy",
      marks: "1M",
      q: "Write the formula for the total differential $du$ of $u = f(x, y, z)$.",
      ans: "$du = \\frac{\\partial u}{\\partial x}dx + \\frac{\\partial u}{\\partial y}dy + \\frac{\\partial u}{\\partial z}dz$."
    },
    {
      id: "m1-u3-s3-q2",
      level: "easy",
      marks: "1M",
      q: "In the $rt - s^2$ test for $f(x, y)$ at a stationary point $(a, b)$, what do $r, s, t$ stand for, and what indicates a saddle point?",
      ans: "$r = f_{xx}(a, b)$, $s = f_{xy}(a, b)$, $t = f_{yy}(a, b)$. If the discriminant **$\\Delta = rt - s^2 < 0$**, the point $(a, b)$ is a **saddle point**."
    },
    {
      id: "m1-u3-s3-q3",
      level: "easy",
      marks: "2M",
      q: "Find $\\frac{du}{dt}$ at $t = 0$ if $u = x^2 y + y^2$, where $x = e^t$ and $y = \\cos t$.",
      ans: "1. $u_x = 2xy$, $u_y = x^2 + 2y$, $\\frac{dx}{dt} = e^t$, $\\frac{dy}{dt} = -\\sin t$. 2. At $t = 0$: $x = 1$, $y = 1$, $\\frac{dx}{dt} = 1$, $\\frac{dy}{dt} = 0$. 3. $\\frac{du}{dt}\\big|_{t=0} = 2(1)(1)(1) + (1 + 2)(0) =$ **$2$**."
    },
    {
      id: "m1-u3-s3-q4",
      level: "easy",
      marks: "2M",
      q: "Find and classify the stationary point of $f(x, y) = x^2 + y^2 - 2x - 4y + 5$.",
      ans: "1. $f_x = 2x - 2 = 0 \\implies x = 1$; $f_y = 2y - 4 = 0 \\implies y = 2$. Critical point: $(1, 2)$. 2. $r = 2, s = 0, t = 2 \\implies rt - s^2 = 4 > 0$ and $r = 2 > 0$. 3. Hence $(1, 2)$ is a **local minimum** with $f(1, 2) = 0$."
    },
    {
      id: "m1-u3-s3-q5",
      level: "medium",
      marks: "4M",
      q: "Find the local maxima, minima, and saddle points of $f(x, y) = x^3 + y^3 - 3xy$.",
      ans: "1. $f_x = 3x^2 - 3y = 0 \\implies y = x^2$; $f_y = 3y^2 - 3x = 0 \\implies x(x^3 - 1) = 0 \\implies x = 0, 1$. Critical points: $(0, 0)$ and $(1, 1)$. 2. $r = 6x, s = -3, t = 6y \\implies \\Delta = 36xy - 9$. 3. At $(0, 0)$: $\\Delta = -9 < 0 \\implies$ **Saddle Point**. At $(1, 1)$: $\\Delta = 27 > 0, r = 6 > 0 \\implies$ **Local Minimum** with $f_{\\min} = -1$."
    },
    {
      id: "m1-u3-s3-q6",
      level: "medium",
      marks: "4M",
      q: "If $u = f(x - y, y - z, z - x)$, prove that $\\frac{\\partial u}{\\partial x} + \\frac{\\partial u}{\\partial y} + \\frac{\\partial u}{\\partial z} = 0$.",
      ans: "Let $p = x - y$, $q = y - z$, $r = z - x$. By chain rule: $u_x = f_p - f_r$, $u_y = -f_p + f_q$, $u_z = -f_q + f_r$. Adding all three: $u_x + u_y + u_z = (f_p - f_r) + (-f_p + f_q) + (-f_q + f_r) = 0$."
    },
    {
      id: "m1-u3-s3-q7",
      level: "medium",
      marks: "4M",
      q: "Find the stationary points of $f(x, y) = x^3 - 3xy^2$ and test their nature.",
      ans: "1. $f_x = 3x^2 - 3y^2 = 0 \\implies y = \\pm x$; $f_y = -6xy = 0$. Thus the only critical point is $(0, 0)$. 2. $r = 6x$, $s = -6y$, $t = -6x$. At $(0, 0)$, $rt - s^2 = 0$ (test fails). 3. Near $(0, 0)$, $f(x, 0) = x^3$ changes sign from negative to positive, so $(0, 0)$ is a **saddle point**."
    },
    {
      id: "m1-u3-s3-q8",
      level: "medium",
      marks: "4M",
      q: "Using Lagrange multipliers, find the minimum value of $f(x, y, z) = x^2 + y^2 + z^2$ subject to $x + 2y + 2z = 9$.",
      ans: "1. $F = x^2 + y^2 + z^2 + \\lambda(x + 2y + 2z - 9)$. 2. $F_x = 2x + \\lambda = 0 \\implies x = -\\lambda/2$; $F_y = 2y + 2\\lambda = 0 \\implies y = -\\lambda$; $F_z = 2z + 2\\lambda = 0 \\implies z = -\\lambda$. 3. Substitute into constraint: $-\\lambda/2 - 2\\lambda - 2\\lambda = 9 \\implies -\\frac{9}{2}\\lambda = 9 \\implies \\lambda = -2$. Thus $(x, y, z) = (1, 2, 2)$ and **$f_{\\min} = 1^2 + 2^2 + 2^2 = 9$**."
    },
    {
      id: "m1-u3-s3-q9",
      level: "hard",
      marks: "6M",
      q: "Find the maximum volume of a rectangular box open at the top, having surface area $S = 108\\,\\text{cm}^2$, using Lagrange's method.",
      ans: "1. Maximize $V = xyz$ subject to $xy + 2yz + 2zx = 108$. Form $F = xyz + \\lambda(xy + 2yz + 2zx - 108)$. 2. $F_x = yz + \\lambda(y + 2z) = 0$, $F_y = xz + \\lambda(x + 2z) = 0$, $F_z = xy + \\lambda(2x + 2y) = 0$. 3. Equating $\\lambda$ gives $x = y = 2z \\implies z = x/2$. 4. Substitute into constraint: $x^2 + 2x(x/2) + 2x(x/2) = 3x^2 = 108 \\implies x = 6, y = 6, z = 3$. Maximum volume **$V_{\\max} = 6 \\times 6 \\times 3 = 108\\,\\text{cm}^3$**."
    },
    {
      id: "m1-u3-s3-q10",
      level: "hard",
      marks: "6M",
      q: "Divide a number $a > 0$ into three positive parts $x, y, z$ such that $x^2 y^3 z^4$ is maximum.",
      ans: "Maximize $f = \\ln(x^2 y^3 z^4) = 2\\ln x + 3\\ln y + 4\\ln z$ subject to $x + y + z = a$. Form $F = 2\\ln x + 3\\ln y + 4\\ln z + \\lambda(x + y + z - a)$. Setting partials to zero: $\\frac{2}{x} = \\frac{3}{y} = \\frac{4}{z} = -\\lambda \\implies x = 2k, y = 3k, z = 4k$. Since $x + y + z = 9k = a \\implies k = a/9$, the parts are **$x = \\frac{2a}{9}, \\; y = \\frac{3a}{9} = \\frac{a}{3}, \\; z = \\frac{4a}{9}$**."
    }
  ],
  "m1-u3-s4": [
    {
      id: "m1-u3-s4-q1",
      level: "easy",
      marks: "1M",
      q: "Define a solenoidal vector field and an irrotational vector field in terms of $\\nabla$.",
      ans: "A vector field $\\vec{F}$ is **solenoidal** if $\\nabla \\cdot \\vec{F} = 0$, and **irrotational** (conservative) if $\\nabla \\times \\vec{F} = \\vec{0}$."
    },
    {
      id: "m1-u3-s4-q2",
      level: "easy",
      marks: "1M",
      q: "For the position vector $\\vec{r} = x\\hat{i} + y\\hat{j} + z\\hat{k}$, compute $\\nabla \\cdot \\vec{r}$ and $\\nabla \\times \\vec{r}$.",
      ans: "$\\nabla \\cdot \\vec{r} = \\frac{\\partial x}{\\partial x} + \\frac{\\partial y}{\\partial y} + \\frac{\\partial z}{\\partial z} = 1 + 1 + 1 = 3$, and $\\nabla \\times \\vec{r} = \\vec{0}$."
    },
    {
      id: "m1-u3-s4-q3",
      level: "easy",
      marks: "2M",
      q: "Find the unit normal vector to the surface $x^2 + y^2 - z = 0$ at $P(1, 2, 5)$.",
      ans: "1. Let $\\phi = x^2 + y^2 - z$, so $\\nabla\\phi = 2x\\hat{i} + 2y\\hat{j} - \\hat{k}$. 2. At $(1, 2, 5)$: $\\nabla\\phi = 2\\hat{i} + 4\\hat{j} - \\hat{k}$. 3. $|\\nabla\\phi| = \\sqrt{4 + 16 + 1} = \\sqrt{21}$, so **$\\hat{n} = \\frac{2\\hat{i} + 4\\hat{j} - \\hat{k}}{\\sqrt{21}}$**."
    },
    {
      id: "m1-u3-s4-q4",
      level: "easy",
      marks: "2M",
      q: "Find the gradient of $\\phi(x, y, z) = 3x^2 y - y^3 z^2$ at the point $(1, -2, -1)$.",
      ans: "$\\nabla\\phi = 6xy\\hat{i} + (3x^2 - 3y^2 z^2)\\hat{j} - 2y^3 z\\hat{k}$. At $(1, -2, -1)$: $6(1)(-2)\\hat{i} + (3 - 12)\\hat{j} - 2(-8)(-1)\\hat{k} =$ **$-12\\hat{i} - 9\\hat{j} - 16\\hat{k}$**."
    },
    {
      id: "m1-u3-s4-q5",
      level: "medium",
      marks: "4M",
      q: "Determine the constant $a$ so that $\\vec{F} = (x + 3y)\\hat{i} + (y - 2z)\\hat{j} + (x + az)\\hat{k}$ is solenoidal.",
      ans: "For $\\vec{F}$ to be solenoidal, $\\nabla \\cdot \\vec{F} = 0$. Computing: $\\frac{\\partial}{\\partial x}(x + 3y) + \\frac{\\partial}{\\partial y}(y - 2z) + \\frac{\\partial}{\\partial z}(x + az) = 1 + 1 + a = 2 + a = 0 \\implies$ **$a = -2$**."
    },
    {
      id: "m1-u3-s4-q6",
      level: "medium",
      marks: "4M",
      q: "Find the directional derivative of $\\phi = x^2 y z + 4x z^2$ at $P(1, -2, -1)$ in the direction of $\\vec{a} = 2\\hat{i} - \\hat{j} - 2\\hat{k}$.",
      ans: "1. $\\nabla\\phi = (2xyz + 4z^2)\\hat{i} + (x^2 z)\\hat{j} + (x^2 y + 8xz)\\hat{k}$. At $(1, -2, -1)$: $\\nabla\\phi = 8\\hat{i} - \\hat{j} - 10\\hat{k}$. 2. Unit vector $\\hat{a} = \\frac{2\\hat{i} - \\hat{j} - 2\\hat{k}}{\\sqrt{4 + 1 + 4}} = \\frac{2\\hat{i} - \\hat{j} - 2\\hat{k}}{3}$. 3. D.D. $= \\nabla\\phi \\cdot \\hat{a} = \\frac{16 + 1 + 20}{3} =$ **$\\frac{37}{3}$**."
    },
    {
      id: "m1-u3-s4-q7",
      level: "medium",
      marks: "4M",
      q: "Find the maximum directional derivative of $\\phi(x, y, z) = x y^2 z^3$ at $P(1, -1, 1)$ and the angle between $\\nabla\\phi$ at $P$ and $\\vec{v} = \\hat{i} + \\hat{j} + \\hat{k}$.",
      ans: "1. $\\nabla\\phi = y^2 z^3 \\hat{i} + 2xyz^3 \\hat{j} + 3xy^2 z^2 \\hat{k} \\big|_{(1,-1,1)} = \\hat{i} - 2\\hat{j} + 3\\hat{k}$. 2. Max D.D. $= |\\nabla\\phi| = \\sqrt{1 + 4 + 9} =$ **$\\sqrt{14}$**. 3. $\\cos\\theta = \\frac{\\nabla\\phi \\cdot \\vec{v}}{|\\nabla\\phi||\\vec{v}|} = \\frac{1 - 2 + 3}{\\sqrt{14}\\sqrt{3}} = \\frac{2}{\\sqrt{42}} \\implies$ **$\\theta = \\cos^{-1}\\left(\\frac{2}{\\sqrt{42}}\\right)$**."
    },
    {
      id: "m1-u3-s4-q8",
      level: "medium",
      marks: "4M",
      q: "Find the angle between the surfaces $x^2 + y^2 + z^2 = 9$ and $z = x^2 + y^2 - 3$ at the point $(2, -1, 2)$.",
      ans: "1. Let $\\phi_1 = x^2 + y^2 + z^2 - 9 \\implies \\nabla\\phi_1 = 2x\\hat{i} + 2y\\hat{j} + 2z\\hat{k} = 4\\hat{i} - 2\\hat{j} + 4\\hat{k}$ at $(2,-1,2)$, with $|\\nabla\\phi_1| = 6$. 2. Let $\\phi_2 = x^2 + y^2 - z - 3 \\implies \\nabla\\phi_2 = 2x\\hat{i} + 2y\\hat{j} - \\hat{k} = 4\\hat{i} - 2\\hat{j} - \\hat{k}$, with $|\\nabla\\phi_2| = \\sqrt{21}$. 3. $\\cos\\theta = \\frac{16 + 4 - 4}{6\\sqrt{21}} = \\frac{16}{6\\sqrt{21}} = \\frac{8}{3\\sqrt{21}} \\implies$ **$\\theta = \\cos^{-1}\\left(\\frac{8}{3\\sqrt{21}}\\right)$**."
    },
    {
      id: "m1-u3-s4-q9",
      level: "hard",
      marks: "6M",
      q: "Prove that $\\vec{F} = (y^2\\cos x + z^3)\\hat{i} + (2y\\sin x - 4)\\hat{j} + (3xz^2 + 2)\\hat{k}$ is irrotational, and find its scalar potential $\\phi$.",
      ans: "1. $\\nabla \\times \\vec{F} = \\begin{vmatrix} \\hat{i} & \\hat{j} & \\hat{k} \\\\ \\partial_x & \\partial_y & \\partial_z \\\\ y^2\\cos x + z^3 & 2y\\sin x - 4 & 3xz^2 + 2 \\end{vmatrix} = (0)\\hat{i} - (3z^2 - 3z^2)\\hat{j} + (2y\\cos x - 2y\\cos x)\\hat{k} = \\vec{0}$, so $\\vec{F}$ is irrotational. 2. Integrate $d\\phi = \\vec{F}\\cdot d\\vec{r} = d(y^2\\sin x) + d(xz^3) - d(4y) + d(2z) \\implies$ **$\\phi = y^2\\sin x + xz^3 - 4y + 2z + C$**."
    },
    {
      id: "m1-u3-s4-q10",
      level: "hard",
      marks: "6M",
      q: "Find the constants $a, b, c$ such that $\\vec{F} = (x + 2y + az)\\hat{i} + (bx - 3y - z)\\hat{j} + (4x + cy + 2z)\\hat{k}$ is irrotational, and determine its scalar potential $\\phi$.",
      ans: "1. Set $\\nabla \\times \\vec{F} = \\vec{0}$: $\\hat{i}(c - (-1)) - \\hat{j}(4 - a) + \\hat{k}(b - 2) = \\vec{0} \\implies$ **$c = -1, \\; a = 4, \\; b = 2$**. 2. With these values, $\\vec{F} = (x + 2y + 4z)\\hat{i} + (2x - 3y - z)\\hat{j} + (4x - y + 2z)\\hat{k}$. Integrating gives **$\\phi = \\frac{x^2}{2} - \\frac{3y^2}{2} + z^2 + 2xy + 4xz - yz + C$**."
    }
  ],
  "m1-u4-s1": [
    {
      id: "m1-u4-s1-q1",
      level: "easy",
      marks: "1M",
      q: "State the $p$-series test for convergence of $\\sum_{n=1}^\\infty \\frac{1}{n^p}$.",
      ans: "The $p$-series $\\sum_{n=1}^\\infty \\frac{1}{n^p}$ **converges if $p > 1$** and **diverges if $p \\le 1$**."
    },
    {
      id: "m1-u4-s1-q2",
      level: "easy",
      marks: "1M",
      q: "If $\\lim_{n \\to \\infty} u_n = \\frac{1}{2} \\ne 0$, what can you conclude about the convergence of $\\sum_{n=1}^\\infty u_n$?",
      ans: "By the $n^{\\text{th}}$ Term Test for Divergence, since $\\lim_{n \\to \\infty} u_n \\ne 0$, the series **strictly diverges**."
    },
    {
      id: "m1-u4-s1-q3",
      level: "easy",
      marks: "2M",
      q: "Examine the convergence of $\\sum_{n=1}^\\infty \\frac{n}{n^2 + 1}$ using the Limit Comparison Test.",
      ans: "Choose $v_n = \\frac{1}{n}$. Then $\\lim_{n \\to \\infty} \\frac{u_n}{v_n} = \\lim_{n \\to \\infty} \\frac{n^2}{n^2 + 1} = 1$ (finite, non-zero). Since $\\sum \\frac{1}{n}$ diverges ($p = 1$), $\\sum \\frac{n}{n^2 + 1}$ **diverges**."
    },
    {
      id: "m1-u4-s1-q4",
      level: "easy",
      marks: "2M",
      q: "Test the convergence of $\\sum_{n=1}^\\infty \\frac{1}{\\sqrt{n^3 + 1}}$ using the Limit Comparison Test.",
      ans: "Choose $v_n = \\frac{1}{n^{3/2}}$. $\\lim_{n \\to \\infty} \\frac{u_n}{v_n} = \\lim_{n \\to \\infty} \\frac{n^{3/2}}{\\sqrt{n^3 + 1}} = 1$. Since $\\sum \\frac{1}{n^{3/2}}$ converges ($p = 3/2 > 1$), the given series **converges**."
    },
    {
      id: "m1-u4-s1-q5",
      level: "medium",
      marks: "4M",
      q: "Test the convergence of $\\sum_{n=1}^\\infty \\frac{n!}{n^n}$ using D'Alembert's Ratio Test.",
      ans: "1. $u_n = \\frac{n!}{n^n}$, $u_{n+1} = \\frac{(n+1)!}{(n+1)^{n+1}}$. 2. $\\frac{u_n}{u_{n+1}} = \\frac{n!}{n^n}\\cdot\\frac{(n+1)^{n+1}}{(n+1)n!} = \\left(1 + \\frac{1}{n}\\right)^n$. 3. $L = \\lim_{n \\to \\infty} \\frac{u_n}{u_{n+1}} = e \\approx 2.718 > 1$. Hence the series **converges**."
    },
    {
      id: "m1-u4-s1-q6",
      level: "medium",
      marks: "4M",
      q: "Test the convergence of $\\sum_{n=1}^\\infty \\frac{2^n}{n!}$ using D'Alembert's Ratio Test.",
      ans: "Here $u_n = \\frac{2^n}{n!}$, so $\\frac{u_n}{u_{n+1}} = \\frac{2^n}{n!} \\cdot \\frac{(n+1)!}{2^{n+1}} = \\frac{n + 1}{2}$. Taking the limit: $L = \\lim_{n \\to \\infty} \\frac{n+1}{2} = \\infty > 1$. Thus the series **converges**."
    },
    {
      id: "m1-u4-s1-q7",
      level: "medium",
      marks: "4M",
      q: "When does D'Alembert's Ratio Test fail, and what tests are used next? State Raabe's Test.",
      ans: "D'Alembert's Ratio Test fails when $L = \\lim_{n \\to \\infty} \\frac{u_n}{u_{n+1}} = 1$. In that case, we apply **Raabe's Test**: $R = \\lim_{n \\to \\infty} n\\left(\\frac{u_n}{u_{n+1}} - 1\\right)$, where $R > 1 \\implies$ convergent and $R < 1 \\implies$ divergent (or **Logarithmic Test** $L' = \\lim_{n \\to \\infty} n\\ln(u_n/u_{n+1})$)."
    },
    {
      id: "m1-u4-s1-q8",
      level: "medium",
      marks: "4M",
      q: "Test the convergence of $\\sum_{n=1}^\\infty \\frac{n! x^n}{n^n}$ for $x > 0$ using Ratio and Logarithmic tests.",
      ans: "1. $\\frac{u_n}{u_{n+1}} = \\frac{1}{x}\\left(1 + \\frac{1}{n}\\right)^n \\to \\frac{e}{x}$. By Ratio Test, converges for $x < e$ and diverges for $x > e$. 2. At $x = e$, apply Logarithmic Test: $L' = \\lim_{n \\to \\infty} n \\ln\\left(\\frac{1}{e}(1 + \\frac{1}{n})^n\\right) = \\lim_{n \\to \\infty} n\\left[n(\\frac{1}{n} - \\frac{1}{2n^2} + \\dots) - 1\\right] = -\\frac{1}{2} < 1$, so it **diverges** at $x = e$."
    },
    {
      id: "m1-u4-s1-q9",
      level: "hard",
      marks: "6M",
      q: "Examine the convergence of $\\frac{1}{2} + \\frac{1\\cdot 3}{2\\cdot 4} + \\frac{1\\cdot 3\\cdot 5}{2\\cdot 4\\cdot 6} + \\dots + \\frac{1\\cdot 3\\cdot 5\\dots(2n-1)}{2\\cdot 4\\cdot 6\\dots(2n)} + \\dots$",
      ans: "1. $\\frac{u_n}{u_{n+1}} = \\frac{2n+2}{2n+1}$, so $L = \\lim_{n \\to \\infty} \\frac{2n+2}{2n+1} = 1$ (Ratio Test fails). 2. Apply Raabe's Test: $R = \\lim_{n \\to \\infty} n\\left(\\frac{2n+2}{2n+1} - 1\\right) = \\lim_{n \\to \\infty} \\frac{n}{2n+1} = \\frac{1}{2} < 1$. Therefore, the series is **Divergent**."
    },
    {
      id: "m1-u4-s1-q10",
      level: "hard",
      marks: "6M",
      q: "Test the convergence of $\\sum_{n=1}^\\infty \\frac{x^n}{(n+1)\\sqrt{n}}$ for $x > 0$.",
      ans: "1. Ratio Test: $\\frac{u_n}{u_{n+1}} = \\frac{1}{x}\\left(1 + \\frac{1}{n+1}\\right)\\sqrt{1 + \\frac{1}{n}} \\to \\frac{1}{x}$. Converges for $0 < x < 1$, diverges for $x > 1$. 2. At $x = 1$, $L = 1$. Using Raabe's Test: $\\frac{u_n}{u_{n+1}} = 1 + \\frac{3}{2n} + \\mathcal{O}(n^{-2})$, so $R = \\lim_{n \\to \\infty} n\\left(\\frac{u_n}{u_{n+1}} - 1\\right) = \\frac{3}{2} > 1 \\implies$ convergent at $x = 1$. Result: **Convergent for $0 < x \\le 1$**, **Divergent for $x > 1$**."
    }
  ],
  "m1-u4-s2": [
    {
      id: "m1-u4-s2-q1",
      level: "easy",
      marks: "1M",
      q: "State Cauchy's $n^{\\text{th}}$ Root Test for a positive-term series $\\sum u_n$.",
      ans: "Let $L = \\lim_{n \\to \\infty} (u_n)^{1/n}$. The series **converges if $L < 1$**, **diverges if $L > 1$**, and the test fails if $L = 1$."
    },
    {
      id: "m1-u4-s2-q2",
      level: "easy",
      marks: "1M",
      q: "State the two conditions of Leibnitz's Rule for the convergence of an alternating series $\\sum_{n=1}^\\infty (-1)^{n-1} u_n$ ($u_n > 0$).",
      ans: "1. Monotonic decrease: $u_{n+1} \\le u_n$ for all $n$. 2. Vanishing limit: $\\lim_{n \\to \\infty} u_n = 0$."
    },
    {
      id: "m1-u4-s2-q3",
      level: "easy",
      marks: "2M",
      q: "Test the convergence of $\\sum_{n=1}^\\infty \\left(\\frac{2n + 1}{3n + 4}\\right)^n$ using Cauchy's Root Test.",
      ans: "$(u_n)^{1/n} = \\frac{2n + 1}{3n + 4}$. Taking the limit: $L = \\lim_{n \\to \\infty} \\frac{2 + 1/n}{3 + 4/n} = \\frac{2}{3} < 1$. Hence the series **converges**."
    },
    {
      id: "m1-u4-s2-q4",
      level: "easy",
      marks: "2M",
      q: "Distinguish between Absolute Convergence and Conditional Convergence with one example each.",
      ans: "A series $\\sum u_n$ is **absolutely convergent** if $\\sum |u_n|$ converges (e.g., $\\sum \\frac{(-1)^{n-1}}{n^2}$). It is **conditionally convergent** if $\\sum u_n$ converges but $\\sum |u_n|$ diverges (e.g., $\\sum \\frac{(-1)^{n-1}}{n}$)."
    },
    {
      id: "m1-u4-s2-q5",
      level: "medium",
      marks: "4M",
      q: "Test the alternating series $\\sum_{n=1}^\\infty \\frac{(-1)^{n-1}}{\\sqrt{n}}$ for absolute and conditional convergence.",
      ans: "1. $u_n = \\frac{1}{\\sqrt{n}}$ decreases monotonically ($u_{n+1} < u_n$) and $\\lim_{n \\to \\infty} u_n = 0$, so the series converges by Leibnitz's Rule. 2. $\\sum |u_n| = \\sum \\frac{1}{n^{1/2}}$ diverges ($p = 1/2 \\le 1$). Thus, the series is **Conditionally Convergent**."
    },
    {
      id: "m1-u4-s2-q6",
      level: "medium",
      marks: "4M",
      q: "Determine whether $\\sum_{n=1}^\\infty \\frac{(-1)^{n-1} n}{n^2 + 1}$ is absolutely convergent, conditionally convergent, or divergent.",
      ans: "1. $u_n = \\frac{n}{n^2 + 1}$ decreases for $n \\ge 1$ (since $f'(x) = \\frac{1 - x^2}{(x^2+1)^2} \\le 0$) and $\\lim_{n \\to \\infty} u_n = 0$, so $\\sum (-1)^{n-1} u_n$ converges by Leibnitz's Rule. 2. Comparing $\\sum |u_n|$ with $\\sum \\frac{1}{n}$ gives $\\lim \\frac{n^2}{n^2+1} = 1$, so $\\sum |u_n|$ diverges. Thus it is **Conditionally Convergent**."
    },
    {
      id: "m1-u4-s2-q7",
      level: "medium",
      marks: "4M",
      q: "Test the convergence of $\\sum_{n=1}^\\infty \\frac{n^n}{(3n + 1)^n}$ using Cauchy's Root Test.",
      ans: "$(u_n)^{1/n} = \\frac{n}{3n + 1}$. $L = \\lim_{n \\to \\infty} \\frac{1}{3 + 1/n} = \\frac{1}{3} < 1$. By Cauchy's Root Test, the series **converges**."
    },
    {
      id: "m1-u4-s2-q8",
      level: "medium",
      marks: "4M",
      q: "Test the convergence of $\\sum_{n=1}^\\infty (-1)^{n-1} \\frac{\\cos(n\\alpha)}{n^2}$.",
      ans: "Check absolute convergence: $|u_n| = \\frac{|\\cos(n\\alpha)|}{n^2} \\le \\frac{1}{n^2}$. Since $\\sum \\frac{1}{n^2}$ converges ($p = 2 > 1$), by the comparison test $\\sum |u_n|$ converges. Therefore the series is **Absolutely Convergent** (and hence convergent)."
    },
    {
      id: "m1-u4-s2-q9",
      level: "hard",
      marks: "6M",
      q: "Test the convergence of $\\sum_{n=1}^\\infty \\left(1 + \\frac{1}{n}\\right)^{-n^2}$ using Cauchy's $n^{\\text{th}}$ Root Test.",
      ans: "1. $(u_n)^{1/n} = \\left[\\left(1 + \\frac{1}{n}\\right)^{-n^2}\\right]^{1/n} = \\left(1 + \\frac{1}{n}\\right)^{-n} = \\frac{1}{(1 + 1/n)^n}$. 2. $L = \\lim_{n \\to \\infty} \\frac{1}{(1 + 1/n)^n} = \\frac{1}{e} \\approx 0.368 < 1$. Therefore, the series **converges**."
    },
    {
      id: "m1-u4-s2-q10",
      level: "hard",
      marks: "6M",
      q: "Test the convergence of $\\sum_{n=1}^\\infty \\frac{(-1)^{n-1} x^n}{n}$ for all $x \\in \\mathbb{R}$, specifying regions of absolute and conditional convergence.",
      ans: "1. By Ratio/Root Test on $\\sum |u_n| = \\sum \\frac{|x|^n}{n}$, it converges absolutely for $|x| < 1$ and diverges for $|x| > 1$. 2. At $x = 1$: $\\sum \\frac{(-1)^{n-1}}{n}$ converges by Leibnitz's Rule, while $\\sum \\frac{1}{n}$ diverges $\\implies$ **conditionally convergent at $x = 1$**. 3. At $x = -1$: $\\sum \\frac{-1}{n}$ **diverges**. Summary: Absolutely convergent for $|x| < 1$, conditionally convergent at $x = 1$, divergent otherwise."
    }
  ],
  "m1-u4-s3": [
    {
      id: "m1-u4-s3-q1",
      level: "easy",
      marks: "1M",
      q: "Write Euler's formulas for the Fourier coefficients $a_0, a_n, b_n$ of $f(x)$ on $(-\\pi, \\pi)$.",
      ans: "$a_0 = \\frac{1}{\\pi}\\int_{-\\pi}^\\pi f(x)\\,dx$, $a_n = \\frac{1}{\\pi}\\int_{-\\pi}^\\pi f(x)\\cos(nx)\\,dx$, $b_n = \\frac{1}{\\pi}\\int_{-\\pi}^\\pi f(x)\\sin(nx)\\,dx$."
    },
    {
      id: "m1-u4-s3-q2",
      level: "easy",
      marks: "1M",
      q: "If $f(x)$ has a finite jump discontinuity at $x = c$, what value does its Fourier series converge to at $x = c$?",
      ans: "By Dirichlet's Theorem, the Fourier series converges to the average of the left-hand and right-hand limits: **$S(c) = \\frac{f(c^+) + f(c^-)}{2}$**."
    },
    {
      id: "m1-u4-s3-q3",
      level: "easy",
      marks: "2M",
      q: "Find the constant term $\\frac{a_0}{2}$ in the Fourier series of $f(x) = x + \\pi$ on $(-\\pi, \\pi)$.",
      ans: "$a_0 = \\frac{1}{\\pi}\\int_{-\\pi}^\\pi (x + \\pi)\\,dx = \\frac{1}{\\pi}(0 + 2\\pi^2) = 2\\pi$. Dividing by $2$ gives **$\\frac{a_0}{2} = \\pi$**."
    },
    {
      id: "m1-u4-s3-q4",
      level: "easy",
      marks: "2M",
      q: "If $f(x) = \\begin{cases} -1, & -\\pi < x < 0 \\\\ 2, & 0 < x < \\pi \\end{cases}$, what value does its Fourier series converge to at $x = 0$?",
      ans: "At $x = 0$, $f(0^-) = -1$ and $f(0^+) = 2$. Thus $S(0) = \\frac{-1 + 2}{2} =$ **$\\frac{1}{2}$**."
    },
    {
      id: "m1-u4-s3-q5",
      level: "medium",
      marks: "4M",
      q: "Obtain the Fourier series expansion for $f(x) = x$ in $(-\\pi, \\pi)$.",
      ans: "1. $f(x) = x$ is odd, so $a_0 = 0$ and $a_n = 0$. 2. $b_n = \\frac{2}{\\pi}\\int_0^\\pi x\\sin(nx)\\,dx = \\frac{2}{\\pi}\\left[-\\frac{x\\cos(nx)}{n} + \\frac{\\sin(nx)}{n^2}\\right]_0^\\pi = \\frac{2(-1)^{n+1}}{n}$. 3. Thus **$x = 2\\sum_{n=1}^\\infty \\frac{(-1)^{n+1}}{n}\\sin(nx)$**."
    },
    {
      id: "m1-u4-s3-q6",
      level: "medium",
      marks: "4M",
      q: "Find the Fourier series for $f(x) = \\begin{cases} 0, & -\\pi < x < 0 \\\\ 1, & 0 < x < \\pi \\end{cases}$ and state its value at $x = 0$.",
      ans: "1. $a_0 = \\frac{1}{\\pi}\\int_0^\\pi 1\\,dx = 1$. 2. $a_n = \\frac{1}{\\pi}\\int_0^\\pi \\cos(nx)\\,dx = 0$. 3. $b_n = \\frac{1}{\\pi}\\int_0^\\pi \\sin(nx)\\,dx = \\frac{1 - (-1)^n}{n\\pi}$ ($= \\frac{2}{n\\pi}$ for odd $n$, $0$ for even $n$). Series: **$f(x) = \\frac{1}{2} + \\frac{2}{\\pi}\\sum_{k=1}^\\infty \\frac{\\sin((2k-1)x)}{2k-1}$**. At $x = 0$, it converges to $\\frac{0+1}{2} = \\frac{1}{2}$."
    },
    {
      id: "m1-u4-s3-q7",
      level: "medium",
      marks: "4M",
      q: "Find the Fourier series of $f(x) = e^{-x}$ in $(0, 2\\pi)$.",
      ans: "1. $a_0 = \\frac{1}{\\pi}\\int_0^{2\\pi} e^{-x}\\,dx = \\frac{1 - e^{-2\\pi}}{\\pi}$. 2. Using $\\int e^{ax}\\cos(bx)\\,dx$: $a_n = \\frac{1}{\\pi}\\int_0^{2\\pi} e^{-x}\\cos(nx)\\,dx = \\frac{1 - e^{-2\\pi}}{\\pi(1 + n^2)}$. 3. $b_n = \\frac{1}{\\pi}\\int_0^{2\\pi} e^{-x}\\sin(nx)\\,dx = \\frac{n(1 - e^{-2\\pi})}{\\pi(1 + n^2)}$. Thus **$e^{-x} = \\frac{1 - e^{-2\\pi}}{\\pi}\\left[\\frac{1}{2} + \\sum_{n=1}^\\infty \\frac{\\cos(nx) + n\\sin(nx)}{1 + n^2}\\right]$**."
    },
    {
      id: "m1-u4-s3-q8",
      level: "medium",
      marks: "4M",
      q: "Using the Fourier series $x = 2\\sum_{n=1}^\\infty \\frac{(-1)^{n+1}}{n}\\sin(nx)$ on $(-\\pi, \\pi)$, deduce Leibniz's series $1 - \\frac{1}{3} + \\frac{1}{5} - \\frac{1}{7} + \\dots = \\frac{\\pi}{4}$.",
      ans: "At $x = \\frac{\\pi}{2}$ (a point of continuity), $\\frac{\\pi}{2} = 2\\left(\\sin\\frac{\\pi}{2} - \\frac{\\sin\\pi}{2} + \\frac{\\sin(3\\pi/2)}{3} - \\dots\\right) = 2\\left(1 - \\frac{1}{3} + \\frac{1}{5} - \\dots\\right)$. Dividing by $2$ yields **$1 - \\frac{1}{3} + \\frac{1}{5} - \\dots = \\frac{\\pi}{4}$**."
    },
    {
      id: "m1-u4-s3-q9",
      level: "hard",
      marks: "6M",
      q: "Obtain the Fourier series for $f(x) = x^2$ in $(-\\pi, \\pi)$, and hence deduce $\\sum_{n=1}^\\infty \\frac{1}{n^2} = \\frac{\\pi^2}{6}$.",
      ans: "1. $f(x) = x^2$ is even, so $b_n = 0$. 2. $a_0 = \\frac{2}{\\pi}\\int_0^\\pi x^2\\,dx = \\frac{2\\pi^2}{3}$. 3. $a_n = \\frac{2}{\\pi}\\int_0^\\pi x^2\\cos(nx)\\,dx = \\frac{4(-1)^n}{n^2}$. 4. Thus $x^2 = \\frac{\\pi^2}{3} + 4\\sum_{n=1}^\\infty \\frac{(-1)^n}{n^2}\\cos(nx)$. Setting $x = \\pi$ gives $\\pi^2 = \\frac{\\pi^2}{3} + 4\\sum_{n=1}^\\infty \\frac{1}{n^2} \\implies$ **$\\sum_{n=1}^\\infty \\frac{1}{n^2} = \\frac{\\pi^2}{6}$**."
    },
    {
      id: "m1-u4-s3-q10",
      level: "hard",
      marks: "6M",
      q: "Find the Fourier series for $f(x) = |x|$ in $(-\\pi, \\pi)$, and deduce that $\\sum_{k=1}^\\infty \\frac{1}{(2k-1)^2} = \\frac{\\pi^2}{8}$.",
      ans: "1. $|x|$ is even, so $b_n = 0$. 2. $a_0 = \\frac{2}{\\pi}\\int_0^\\pi x\\,dx = \\pi$. 3. $a_n = \\frac{2}{\\pi}\\int_0^\\pi x\\cos(nx)\\,dx = \\frac{2}{\\pi n^2}((-1)^n - 1)$, which is $-\\frac{4}{\\pi n^2}$ for odd $n$ and $0$ for even $n$. 4. Thus $|x| = \\frac{\\pi}{2} - \\frac{4}{\\pi}\\sum_{k=1}^\\infty \\frac{\\cos((2k-1)x)}{(2k-1)^2}$. Setting $x = 0$ gives $0 = \\frac{\\pi}{2} - \\frac{4}{\\pi}\\sum_{k=1}^\\infty \\frac{1}{(2k-1)^2} \\implies$ **$\\sum_{k=1}^\\infty \\frac{1}{(2k-1)^2} = \\frac{\\pi^2}{8}$**."
    }
  ],
  "m1-u4-s4": [
    {
      id: "m1-u4-s4-q1",
      level: "easy",
      marks: "1M",
      q: "For an even function $f(x)$ on $(-l, l)$, which Fourier coefficients vanish identically?",
      ans: "For an even function on $(-l, l)$, all sine coefficients vanish: **$b_n = 0$** for all $n \\ge 1$."
    },
    {
      id: "m1-u4-s4-q2",
      level: "easy",
      marks: "1M",
      q: "Write the general Fourier series form for a function $f(x)$ defined on $(-l, l)$.",
      ans: "$f(x) = \\frac{a_0}{2} + \\sum_{n=1}^\\infty \\left[ a_n \\cos\\left(\\frac{n\\pi x}{l}\\right) + b_n \\sin\\left(\\frac{n\\pi x}{l}\\right) \\right]$."
    },
    {
      id: "m1-u4-s4-q3",
      level: "easy",
      marks: "2M",
      q: "Find the half-range Fourier sine series for $f(x) = 1$ in $(0, l)$.",
      ans: "1. $a_0 = a_n = 0$. 2. $b_n = \\frac{2}{l}\\int_0^l 1\\cdot\\sin\\left(\\frac{n\\pi x}{l}\\right)dx = \\frac{2}{n\\pi}(1 - (-1)^n)$, which is $\\frac{4}{n\\pi}$ for odd $n$ and $0$ for even $n$. Series: **$1 = \\frac{4}{\\pi}\\sum_{k=1}^\\infty \\frac{1}{2k-1}\\sin\\left(\\frac{(2k-1)\\pi x}{l}\\right)$**."
    },
    {
      id: "m1-u4-s4-q4",
      level: "easy",
      marks: "2M",
      q: "Find the half-range Fourier cosine series for $f(x) = 1$ in $(0, l)$.",
      ans: "1. $b_n = 0$. 2. $a_0 = \\frac{2}{l}\\int_0^l 1\\,dx = 2$, and $a_n = \\frac{2}{l}\\int_0^l \\cos\\left(\\frac{n\\pi x}{l}\\right)dx = 0$ for all $n \\ge 1$. Thus the series is simply **$f(x) = \\frac{a_0}{2} = 1$**."
    },
    {
      id: "m1-u4-s4-q5",
      level: "medium",
      marks: "4M",
      q: "Obtain the half-range Fourier cosine series for $f(x) = x$ in $(0, 2)$.",
      ans: "1. Here $l = 2$, $b_n = 0$. $a_0 = \\frac{2}{2}\\int_0^2 x\\,dx = 2$. 2. $a_n = \\int_0^2 x\\cos\\left(\\frac{n\\pi x}{2}\\right)dx = \\left[\\frac{2x}{n\\pi}\\sin\\frac{n\\pi x}{2} + \\frac{4}{n^2\\pi^2}\\cos\\frac{n\\pi x}{2}\\right]_0^2 = \\frac{4}{n^2\\pi^2}((-1)^n - 1)$, which is $-\\frac{8}{n^2\\pi^2}$ for odd $n$ and $0$ for even $n$. Series: **$x = 1 - \\frac{8}{\\pi^2}\\sum_{k=1}^\\infty \\frac{1}{(2k-1)^2}\\cos\\left(\\frac{(2k-1)\\pi x}{2}\\right)$**."
    },
    {
      id: "m1-u4-s4-q6",
      level: "medium",
      marks: "4M",
      q: "Find the half-range Fourier sine series for $f(x) = x$ in $(0, \\pi)$.",
      ans: "1. $l = \\pi$, $a_0 = a_n = 0$. 2. $b_n = \\frac{2}{\\pi}\\int_0^\\pi x\\sin(nx)\\,dx = \\frac{2(-1)^{n+1}}{n}$. Thus **$x = 2\\sum_{n=1}^\\infty \\frac{(-1)^{n+1}}{n}\\sin(nx)$** on $(0, \\pi)$."
    },
    {
      id: "m1-u4-s4-q7",
      level: "medium",
      marks: "4M",
      q: "Find the Fourier series of $f(x) = x$ in $(-l, l)$.",
      ans: "Since $f(x) = x$ is odd, $a_0 = a_n = 0$. $b_n = \\frac{2}{l}\\int_0^l x\\sin\\left(\\frac{n\\pi x}{l}\\right)dx = \\frac{2}{l}\\left[-\\frac{lx}{n\\pi}\\cos\\frac{n\\pi x}{l} + \\frac{l^2}{n^2\\pi^2}\\sin\\frac{n\\pi x}{l}\\right]_0^l = \\frac{2l(-1)^{n+1}}{n\\pi}$. Series: **$x = \\frac{2l}{\\pi}\\sum_{n=1}^\\infty \\frac{(-1)^{n+1}}{n}\\sin\\left(\\frac{n\\pi x}{l}\\right)$**."
    },
    {
      id: "m1-u4-s4-q8",
      level: "medium",
      marks: "4M",
      q: "Find the half-range Fourier sine series for $f(x) = x(\\pi - x)$ in $(0, \\pi)$.",
      ans: "1. $b_n = \\frac{2}{\\pi}\\int_0^\\pi (\\pi x - x^2)\\sin(nx)\\,dx$. Integrating by parts twice: $b_n = \\frac{2}{\\pi}\\left[ -(\\pi x - x^2)\\frac{\\cos(nx)}{n} + (\\pi - 2x)\\frac{\\sin(nx)}{n^2} - 2\\frac{\\cos(nx)}{n^3} \\right]_0^\\pi = \\frac{4}{\\pi n^3}(1 - (-1)^n)$. 2. Thus $b_n = \\frac{8}{\\pi n^3}$ for odd $n$ and $0$ for even $n$. Series: **$x(\\pi - x) = \\frac{8}{\\pi}\\sum_{k=1}^\\infty \\frac{\\sin((2k-1)x)}{(2k-1)^3}$**."
    },
    {
      id: "m1-u4-s4-q9",
      level: "hard",
      marks: "6M",
      q: "Find the Fourier series for the triangular wave $f(x) = l - |x|$ in $(-l, l)$, and deduce $\\frac{1}{1^2} + \\frac{1}{3^2} + \\frac{1}{5^2} + \\dots = \\frac{\\pi^2}{8}$.",
      ans: "1. $f(x) = l - |x|$ is even, so $b_n = 0$. 2. $a_0 = \\frac{2}{l}\\int_0^l (l - x)\\,dx = l$. 3. $a_n = \\frac{2}{l}\\int_0^l (l - x)\\cos\\left(\\frac{n\\pi x}{l}\\right)dx = \\frac{2l}{n^2\\pi^2}[1 - (-1)^n]$, which is $\\frac{4l}{n^2\\pi^2}$ for odd $n$ and $0$ for even $n$. 4. Thus $l - |x| = \\frac{l}{2} + \\frac{4l}{\\pi^2}\\sum_{k=1}^\\infty \\frac{1}{(2k-1)^2}\\cos\\left(\\frac{(2k-1)\\pi x}{l}\\right)$. At $x = 0$: $l = \\frac{l}{2} + \\frac{4l}{\\pi^2}\\sum \\frac{1}{(2k-1)^2} \\implies$ **$\\sum_{k=1}^\\infty \\frac{1}{(2k-1)^2} = \\frac{\\pi^2}{8}$**."
    },
    {
      id: "m1-u4-s4-q10",
      level: "hard",
      marks: "6M",
      q: "Find the Fourier series expansion of $f(x) = x^2$ in the arbitrary interval $(-l, l)$.",
      ans: "1. $f(x) = x^2$ is even, so $b_n = 0$. 2. $a_0 = \\frac{2}{l}\\int_0^l x^2\\,dx = \\frac{2l^2}{3}$. 3. $a_n = \\frac{2}{l}\\int_0^l x^2\\cos\\left(\\frac{n\\pi x}{l}\\right)dx = \\frac{2}{l}\\left[\\frac{lx^2}{n\\pi}\\sin\\frac{n\\pi x}{l} + \\frac{2l^2 x}{n^2\\pi^2}\\cos\\frac{n\\pi x}{l} - \\frac{2l^3}{n^3\\pi^3}\\sin\\frac{n\\pi x}{l}\\right]_0^l = \\frac{4l^2(-1)^n}{n^2\\pi^2}$. 4. Series: **$x^2 = \\frac{l^2}{3} + \\frac{4l^2}{\\pi^2}\\sum_{n=1}^\\infty \\frac{(-1)^n}{n^2}\\cos\\left(\\frac{n\\pi x}{l}\\right)$**."
    }
  ]
};
