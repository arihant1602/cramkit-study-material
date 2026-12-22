**Up:** [[Discrete Mathematics]]

### **Topic List 1: Euclidean Space $\mathbb{R}^n$ – Vector Space and Subspace – Linear Combination – Span – Linear Dependence and Independence – Basis and Dimension**

**Question 1 (Subspace Proof in $\mathbb{R}^4$)**

Determine if the subset $W = \{(x, y, z, w) \in \mathbb{R}^4 \mid x + y = 0 \text{ and } z = 2w\}$ is a subspace of $\mathbb{R}^4$. If it is, find its basis and dimension.

**Solution:**

1. **Check Subspace Conditions:**
    
    - **Zero Vector:** Let $x=y=z=w=0$. Then $0+0=0$ and $0=2(0)$. The zero vector $(0,0,0,0) \in W$.
        
    - **Closure under Addition:** Let $u = (x_1, y_1, z_1, w_1) \in W$ and $v = (x_2, y_2, z_2, w_2) \in W$.
        
        $u+v = (x_1+x_2, y_1+y_2, z_1+z_2, w_1+w_2)$.
        
        Check condition 1: $(x_1+x_2) + (y_1+y_2) = (x_1+y_1) + (x_2+y_2) = 0 + 0 = 0$.
        
        Check condition 2: $(z_1+z_2) = 2w_1 + 2w_2 = 2(w_1+w_2)$. Thus, $u+v \in W$.
        
    - **Closure under Scalar Multiplication:** Let $c \in \mathbb{R}$ and $u \in W$.
        
        $cu = (cx_1, cy_1, cz_1, cw_1)$.
        
        Check condition 1: $cx_1 + cy_1 = c(x_1+y_1) = c(0) = 0$.
        
        Check condition 2: $cz_1 = c(2w_1) = 2(cw_1)$. Thus, $cu \in W$.
        
    - Since all conditions hold, $W$ is a subspace.
        
2. **Find Basis and Dimension:**
    
    From the given conditions, $x = -y$ and $z = 2w$.
    
    A typical vector in $W$ looks like: $(-y, y, 2w, w)$.
    
    Factoring out the free variables $y$ and $w$:
    
    $(-y, y, 2w, w) = y(-1, 1, 0, 0) + w(0, 0, 2, 1)$.
    
    The set $B = \{(-1, 1, 0, 0), (0, 0, 2, 1)\}$ spans $W$ and is clearly linearly independent (not scalar multiples of each other).
    
    - **Basis:** $\{(-1, 1, 0, 0), (0, 0, 2, 1)\}$
        
    - **Dimension:** $2$
        

**Question 2 (Linear Dependence with a Parameter)**

Consider the vectors $v_1 = (1, 2, 3)$, $v_2 = (2, 3, 4)$, and $v_3 = (1, k, 5)$ in $\mathbb{R}^3$. Find the value(s) of $k$ for which these vectors are linearly dependent.

**Solution:**

1. Three vectors in $\mathbb{R}^3$ are linearly dependent if and only if the determinant of the matrix formed by them as columns (or rows) is zero.
    
2. Form the matrix $A = \begin{bmatrix} 1 & 2 & 1 \\ 2 & 3 & k \\ 3 & 4 & 5 \end{bmatrix}$.
    
3. Calculate the determinant of $A$:
    
    $\det(A) = 1(3 \cdot 5 - 4 \cdot k) - 2(2 \cdot 5 - 3 \cdot k) + 1(2 \cdot 4 - 3 \cdot 3)$
    
    $\det(A) = 1(15 - 4k) - 2(10 - 3k) + 1(8 - 9)$
    
    $\det(A) = 15 - 4k - 20 + 6k - 1$
    
    $\det(A) = 2k - 6$
    
4. Set the determinant to zero for linear dependence:
    
    $2k - 6 = 0 \implies 2k = 6 \implies k = 3$.
    
    - **Answer:** The vectors are linearly dependent when $k = 3$.
        

**Question 3 (Linear Combination & Span)**

Determine whether the vector $v = (1, -2, 5)$ is in the span of the set $S = \{v_1 = (1, 1, 1), v_2 = (1, 2, 3), v_3 = (2, -1, 1)\}$.

**Solution:**

1. We need to find if there exist scalars $c_1, c_2, c_3$ such that $c_1v_1 + c_2v_2 + c_3v_3 = v$.
    
    $c_1(1, 1, 1) + c_2(1, 2, 3) + c_3(2, -1, 1) = (1, -2, 5)$
    
2. Set up the augmented matrix for the system:
    
    $\begin{bmatrix} 1 & 1 & 2 & | & 1 \\ 1 & 2 & -1 & | & -2 \\ 1 & 3 & 1 & | & 5 \end{bmatrix}$
    
3. Perform Gaussian Elimination:
    
    - $R_2 \to R_2 - R_1$: $\begin{bmatrix} 1 & 1 & 2 & | & 1 \\ 0 & 1 & -3 & | & -3 \\ 1 & 3 & 1 & | & 5 \end{bmatrix}$
        
    - $R_3 \to R_3 - R_1$: $\begin{bmatrix} 1 & 1 & 2 & | & 1 \\ 0 & 1 & -3 & | & -3 \\ 0 & 2 & -1 & | & 4 \end{bmatrix}$
        
    - $R_3 \to R_3 - 2R_2$: $\begin{bmatrix} 1 & 1 & 2 & | & 1 \\ 0 & 1 & -3 & | & -3 \\ 0 & 0 & 5 & | & 10 \end{bmatrix}$
        
4. Solve via back-substitution:
    
    - $5c_3 = 10 \implies c_3 = 2$
        
    - $c_2 - 3(2) = -3 \implies c_2 - 6 = -3 \implies c_2 = 3$
        
    - $c_1 + 3 + 2(2) = 1 \implies c_1 + 7 = 1 \implies c_1 = -6$
        
5. - **Answer:** Yes, $v$ is in the span of $S$. Specifically, $v = -6v_1 + 3v_2 + 2v_3$.
        

**Question 4 (Basis and Dimension of a Solution Space)**

Find a basis and the dimension for the solution space of the following homogeneous system of linear equations:

$x_1 + 2x_2 - x_3 + 3x_4 = 0$

$2x_1 + 5x_2 - 4x_3 + 5x_4 = 0$

**Solution:**

1. Set up the coefficient matrix:
    
    $A = \begin{bmatrix} 1 & 2 & -1 & 3 \\ 2 & 5 & -4 & 5 \end{bmatrix}$
    
2. Row reduce to Reduced Row Echelon Form (RREF):
    
    - $R_2 \to R_2 - 2R_1$: $\begin{bmatrix} 1 & 2 & -1 & 3 \\ 0 & 1 & -2 & -1 \end{bmatrix}$
        
    - $R_1 \to R_1 - 2R_2$: $\begin{bmatrix} 1 & 0 & 3 & 5 \\ 0 & 1 & -2 & -1 \end{bmatrix}$
        
3. Identify basic and free variables:
    
    Leading 1s are in columns 1 and 2. Thus, $x_1$ and $x_2$ are basic variables. $x_3$ and $x_4$ are free variables. Let $x_3 = s$ and $x_4 = t$.
    
4. Express basic variables in terms of free variables:
    
    - $x_1 + 3s + 5t = 0 \implies x_1 = -3s - 5t$
        
    - $x_2 - 2s - t = 0 \implies x_2 = 2s + t$
        
5. Write the general solution vector:
    
    $\begin{bmatrix} x_1 \\ x_2 \\ x_3 \\ x_4 \end{bmatrix} = \begin{bmatrix} -3s - 5t \\ 2s + t \\ s \\ t \end{bmatrix} = s\begin{bmatrix} -3 \\ 2 \\ 1 \\ 0 \end{bmatrix} + t\begin{bmatrix} -5 \\ 1 \\ 0 \\ 1 \end{bmatrix}$
    
    - **Basis:** $\{(-3, 2, 1, 0), (-5, 1, 0, 1)\}$
        
    - **Dimension:** $2$
        

**Question 5 (Extending to a Basis)**

Let $S = \{(1, 1, 1, 1), (1, 2, 3, 4)\}$. Show that $S$ is linearly independent and extend $S$ to form a basis for $\mathbb{R}^4$.

**Solution:**

1. **Show Linear Independence:** Since the two vectors are not scalar multiples of each other, they are linearly independent.
    
2. **Extend to a Basis:** We need 4 linearly independent vectors for $\mathbb{R}^4$. We can add vectors from the standard basis $\{e_1, e_2, e_3, e_4\}$ and retain the independent ones.
    
    Form a matrix with the given vectors as the first two rows, and append $e_3 = (0,0,1,0)$ and $e_4 = (0,0,0,1)$:
    
    $A = \begin{bmatrix} 1 & 1 & 1 & 1 \\ 1 & 2 & 3 & 4 \\ 0 & 0 & 1 & 0 \\ 0 & 0 & 0 & 1 \end{bmatrix}$
    
3. Check if these 4 vectors form a basis by computing the determinant:
    
    Expand along the 4th row: $\det(A) = 1 \cdot \det \begin{bmatrix} 1 & 1 & 1 \\ 1 & 2 & 3 \\ 0 & 0 & 1 \end{bmatrix}$
    
    Expand along the 3rd row: $\det(A) = 1 \cdot 1 \cdot \det \begin{bmatrix} 1 & 1 \\ 1 & 2 \end{bmatrix} = 1(2 - 1) = 1$.
    
    Since $\det(A) = 1 \neq 0$, the 4 rows are linearly independent.
    
    - **Answer:** A valid extended basis is $\{(1, 1, 1, 1), (1, 2, 3, 4), (0, 0, 1, 0), (0, 0, 0, 1)\}$.
        

**Question 6 (Subspace of Matrices)**

Let $W$ be the set of all symmetric $3 \times 3$ matrices (i.e., $A^T = A$). Show that $W$ is a subspace of $M_{3 \times 3}$, and find its basis and dimension.

**Solution:**

1. **Subspace Check:**
    
    - The $3 \times 3$ zero matrix $0^T = 0$, so $0 \in W$.
        
    - If $A, B \in W$, then $(A+B)^T = A^T + B^T = A + B$, so $A+B \in W$.
        
    - If $c$ is a scalar and $A \in W$, $(cA)^T = cA^T = cA$, so $cA \in W$. Thus $W$ is a subspace.
        
2. **Find Basis:**
    
    A general symmetric $3 \times 3$ matrix looks like:
    
    $A = \begin{bmatrix} a & b & c \\ b & d & e \\ c & e & f \end{bmatrix}$
    
    We can decompose this matrix based on its 6 free variables:
    
    $A = a\begin{bmatrix}1&0&0\\0&0&0\\0&0&0\end{bmatrix} + b\begin{bmatrix}0&1&0\\1&0&0\\0&0&0\end{bmatrix} + c\begin{bmatrix}0&0&1\\0&0&0\\1&0&0\end{bmatrix} + d\begin{bmatrix}0&0&0\\0&1&0\\0&0&0\end{bmatrix} + e\begin{bmatrix}0&0&0\\0&0&1\\0&1&0\end{bmatrix} + f\begin{bmatrix}0&0&0\\0&0&0\\0&0&1\end{bmatrix}$.
    
3. **Conclusion:**
    
    - **Basis:** The 6 matrices factored above.
        
    - **Dimension:** $6$
        

**Question 7 (Subspace of Polynomials)**

Let $W = \{p \in P_3 \mid p(1) = 0 \text{ and } p(-1) = 0\}$. Find a basis and the dimension for $W$.

**Solution:**

1. A general polynomial in $P_3$ is $p(x) = ax^3 + bx^2 + cx + d$.
    
2. Apply the conditions:
    
    $p(1) = 0 \implies a + b + c + d = 0$ (Eq 1)
    
    $p(-1) = 0 \implies -a + b - c + d = 0$ (Eq 2)
    
3. Solve the system of equations:
    
    Add Eq 1 and Eq 2: $2b + 2d = 0 \implies d = -b$.
    
    Subtract Eq 2 from Eq 1: $2a + 2c = 0 \implies c = -a$.
    
4. Substitute back into the general polynomial form:
    
    $p(x) = ax^3 + bx^2 + (-a)x + (-b) = ax^3 - ax + bx^2 - b$
    
    $p(x) = a(x^3 - x) + b(x^2 - 1)$
    
5. The polynomials $(x^3 - x)$ and $(x^2 - 1)$ span $W$ and are linearly independent (different degrees).
    
    - **Basis:** $\{x^3 - x, x^2 - 1\}$
        
    - **Dimension:** $2$
        

**Question 8 (Span of a Matrix Space)**

Determine if the matrices $M_1=\begin{bmatrix}1&0\\0&0\end{bmatrix}, M_2=\begin{bmatrix}1&1\\0&0\end{bmatrix}, M_3=\begin{bmatrix}1&1\\1&0\end{bmatrix}, M_4=\begin{bmatrix}1&1\\1&1\end{bmatrix}$ span the vector space $M_{2\times2}$.

**Solution:**

1. Since the dimension of $M_{2\times2}$ is 4, and we have exactly 4 matrices, they span the space if and only if they are linearly independent.
    
2. Set up the linear combination: $c_1M_1 + c_2M_2 + c_3M_3 + c_4M_4 = \begin{bmatrix}0&0\\0&0\end{bmatrix}$.
    
    $\begin{bmatrix} c_1+c_2+c_3+c_4 & c_2+c_3+c_4 \\ c_3+c_4 & c_4 \end{bmatrix} = \begin{bmatrix} 0 & 0 \\ 0 & 0 \end{bmatrix}$
    
3. Equating corresponding entries yields a system:
    
    $c_4 = 0$
    
    $c_3 + c_4 = 0 \implies c_3 = 0$
    
    $c_2 + c_3 + c_4 = 0 \implies c_2 = 0$
    
    $c_1 + c_2 + c_3 + c_4 = 0 \implies c_1 = 0$
    
4. Since the only solution is $c_1=c_2=c_3=c_4=0$, the matrices are linearly independent.
    
    - **Answer:** Yes, because they are 4 linearly independent vectors in a 4-dimensional space, they span $M_{2\times2}$ (and form a basis).
        

**Question 9 (Independence of Polynomials)**

Show whether the polynomials $p_1(x) = 1+x$, $p_2(x) = x+x^2$, and $p_3(x) = 1+x^2$ are linearly independent in $P_2$.

**Solution:**

1. Set their linear combination to zero: $c_1(1+x) + c_2(x+x^2) + c_3(1+x^2) = 0$.
    
2. Group by powers of $x$:
    
    $(c_1 + c_3) \cdot 1 + (c_1 + c_2)x + (c_2 + c_3)x^2 = 0x^2 + 0x + 0$
    
3. This creates a homogeneous system:
    
    $c_1 + c_3 = 0$
    
    $c_1 + c_2 = 0$
    
    $c_2 + c_3 = 0$
    
4. Find the determinant of the coefficient matrix:
    
    $A = \begin{bmatrix} 1 & 0 & 1 \\ 1 & 1 & 0 \\ 0 & 1 & 1 \end{bmatrix}$
    
    $\det(A) = 1(1 \cdot 1 - 0 \cdot 1) - 0 + 1(1 \cdot 1 - 1 \cdot 0) = 1(1) + 1(1) = 2$.
    
5. Since $\det(A) \neq 0$, the only solution is the trivial solution ($c_1=c_2=c_3=0$).
    
    - **Answer:** Yes, the polynomials are linearly independent.
        

**Question 10 (Non-Subspace Counterexample)**

Let $W = \{(x, y, z) \in \mathbb{R}^3 \mid x^2 = y^2\}$. Is $W$ a subspace of $\mathbb{R}^3$? Prove your answer.

**Solution:**

1. To be a subspace, $W$ must be closed under vector addition. Let's look for a counterexample to disprove this.
    
2. The condition $x^2 = y^2$ implies $x = y$ or $x = -y$.
    
3. Let $u = (1, 1, 0) \in W$ (since $1^2 = 1^2$).
    
4. Let $v = (1, -1, 0) \in W$ (since $1^2 = (-1)^2$).
    
5. Add the two vectors: $u + v = (1+1, 1+(-1), 0) = (2, 0, 0)$.
    
6. Check if $u+v \in W$:
    
    Does $x^2 = y^2$ hold for $(2, 0, 0)$?
    
    $2^2 = 4$ and $0^2 = 0$. Since $4 \neq 0$, $u+v \notin W$.
    
    - **Answer:** $W$ is not closed under addition, so it is **not** a subspace.
        

---

### **Topic List 2: Row space – Column space – Null space – Rank-Nullity Theorem – Linear Transformations – Definition, Properties, Matrix Representation – Invertibility – Change of Basis**

**Question 11 (Four Fundamental Subspaces & Rank-Nullity)**

Find the basis and dimension for the row space, column space, and null space of matrix $A$. Verify the Rank-Nullity Theorem.

$A = \begin{bmatrix} 1 & -2 & 0 & 0 & 3 \\ 2 & -5 & -3 & -2 & 6 \\ 0 & 5 & 15 & 10 & 0 \\ 2 & 6 & 18 & 8 & 6 \end{bmatrix}$

**Solution:**

1. **Row Reduce $A$ to RREF:**
    
    - $R_2 \to R_2 - 2R_1, R_4 \to R_4 - 2R_1 \implies \begin{bmatrix} 1 & -2 & 0 & 0 & 3 \\ 0 & -1 & -3 & -2 & 0 \\ 0 & 5 & 15 & 10 & 0 \\ 0 & 10 & 18 & 8 & 0 \end{bmatrix}$
        
    - Scale $R_3$ by $1/5$ and $R_4$ by $1/2$: $\begin{bmatrix} 1 & -2 & 0 & 0 & 3 \\ 0 & -1 & -3 & -2 & 0 \\ 0 & 1 & 3 & 2 & 0 \\ 0 & 5 & 9 & 4 & 0 \end{bmatrix}$
        
    - Notice $R_2 = -R_3$. Replace $R_2$ with $R_3$: $\begin{bmatrix} 1 & -2 & 0 & 0 & 3 \\ 0 & 1 & 3 & 2 & 0 \\ 0 & 0 & 0 & 0 & 0 \\ 0 & 5 & 9 & 4 & 0 \end{bmatrix}$
        
    - $R_4 \to R_4 - 5R_2$: Row 4 becomes $[0, 0, -6, -6, 0]$. Scale by $-1/6$ and swap with $R_3$:
        
        $\begin{bmatrix} 1 & -2 & 0 & 0 & 3 \\ 0 & 1 & 3 & 2 & 0 \\ 0 & 0 & 1 & 1 & 0 \\ 0 & 0 & 0 & 0 & 0 \end{bmatrix}$
        
    - $R_2 \to R_2 - 3R_3$ and $R_1 \to R_1 + 2R_2$:
        
        RREF: $\begin{bmatrix} 1 & 0 & 0 & -2 & 3 \\ 0 & 1 & 0 & -1 & 0 \\ 0 & 0 & 1 & 1 & 0 \\ 0 & 0 & 0 & 0 & 0 \end{bmatrix}$
        
2. **Bases and Dimensions:**
    
    - **Row Space:** The non-zero rows of RREF. Basis: $\{(1, 0, 0, -2, 3), (0, 1, 0, -1, 0), (0, 0, 1, 1, 0)\}$. **Dim = 3 (Rank)**.
        
    - **Column Space:** Pivot columns are 1, 2, 3. Take corresponding columns from original $A$.
        
        Basis: $\left\{\begin{bmatrix}1\\2\\0\\2\end{bmatrix}, \begin{bmatrix}-2\\-5\\5\\6\end{bmatrix}, \begin{bmatrix}0\\-3\\15\\18\end{bmatrix}\right\}$. **Dim = 3**.
        
    - **Null Space:** $x_4=s, x_5=t$. $x_1 = 2s-3t$, $x_2 = s$, $x_3 = -s$.
        
        Vectors: $s(2, 1, -1, 1, 0) + t(-3, 0, 0, 0, 1)$.
        
        Basis: $\{(2, 1, -1, 1, 0), (-3, 0, 0, 0, 1)\}$. **Dim = 2 (Nullity)**.
        
3. **Verify Rank-Nullity Theorem:**
    
    Rank + Nullity = $3 + 2 = 5$. Total number of columns ($n$) = 5. Verified.
    

**Question 12 (Invertibility of a Linear Transformation)**

Let $T: \mathbb{R}^3 \to \mathbb{R}^3$ be a transformation defined as $T(x, y, z) = (2x, 4x - y, 2x + 3y - z)$. Show that $T$ is invertible and find $T^{-1}(u, v, w)$.

**Solution:**

1. **Find standard matrix $A$:**
    
    $T(x, y, z) = \begin{bmatrix} 2 & 0 & 0 \\ 4 & -1 & 0 \\ 2 & 3 & -1 \end{bmatrix} \begin{bmatrix} x \\ y \\ z \end{bmatrix}$. Thus, $A = \begin{bmatrix} 2 & 0 & 0 \\ 4 & -1 & 0 \\ 2 & 3 & -1 \end{bmatrix}$.
    
2. **Check Invertibility:**
    
    Since $A$ is lower triangular, its determinant is the product of its diagonal entries:
    
    $\det(A) = (2)(-1)(-1) = 2$.
    
    Because $\det(A) \neq 0$, $A$ is invertible, which means $T$ is an invertible linear transformation.
    
3. **Find $T^{-1}$:** Set $T(x,y,z) = (u,v,w)$ and solve for $x,y,z$.
    
    - $2x = u \implies x = \frac{u}{2}$
        
    - $4x - y = v \implies y = 4x - v \implies y = 4(\frac{u}{2}) - v \implies y = 2u - v$
        
    - $2x + 3y - z = w \implies z = 2x + 3y - w \implies z = u + 3(2u - v) - w \implies z = 7u - 3v - w$
        
4. **Final Inverse Function:**
    
    $T^{-1}(u, v, w) = \left(\frac{u}{2}, 2u - v, 7u - 3v - w\right)$
    

**Question 13 (Matrix Representation via Change of Basis)**

Let $T: \mathbb{R}^3 \to \mathbb{R}^2$ be defined by $T(x, y, z) = (3x + 2y - 4z, x - 5y + 3z)$. Let $\alpha = \{(1, 1, 1), (1, 1, 0), (1, 0, 0)\}$ be a basis for $\mathbb{R}^3$ and $\beta = \{(1, 3), (2, 5)\}$ be a basis for $\mathbb{R}^2$. Find the matrix representation $[T]_\alpha^\beta$.

**Solution:**

1. **Calculate transformations of $\alpha$ basis vectors:**
    
    - $T(1, 1, 1) = (3(1)+2(1)-4(1), 1(1)-5(1)+3(1)) = (1, -1)$
        
    - $T(1, 1, 0) = (3+2-0, 1-5+0) = (5, -4)$
        
    - $T(1, 0, 0) = (3+0-0, 1-0+0) = (3, 1)$
        
2. **Find coordinate representations in basis $\beta$:**
    
    We need to write each result as $c_1(1, 3) + c_2(2, 5)$. This means multiplying by the inverse of the matrix $P = \begin{bmatrix} 1 & 2 \\ 3 & 5 \end{bmatrix}$.
    
    $P^{-1} = \frac{1}{(1)(5) - (2)(3)} \begin{bmatrix} 5 & -2 \\ -3 & 1 \end{bmatrix} = \frac{1}{-1}\begin{bmatrix} 5 & -2 \\ -3 & 1 \end{bmatrix} = \begin{bmatrix} -5 & 2 \\ 3 & -1 \end{bmatrix}$.
    
3. **Calculate coordinates:**
    
    - For $(1, -1)$: $\begin{bmatrix} -5 & 2 \\ 3 & -1 \end{bmatrix} \begin{bmatrix} 1 \\ -1 \end{bmatrix} = \begin{bmatrix} -7 \\ 4 \end{bmatrix}$
        
    - For $(5, -4)$: $\begin{bmatrix} -5 & 2 \\ 3 & -1 \end{bmatrix} \begin{bmatrix} 5 \\ -4 \end{bmatrix} = \begin{bmatrix} -33 \\ 19 \end{bmatrix}$
        
    - For $(3, 1)$: $\begin{bmatrix} -5 & 2 \\ 3 & -1 \end{bmatrix} \begin{bmatrix} 3 \\ 1 \end{bmatrix} = \begin{bmatrix} -13 \\ 8 \end{bmatrix}$
        
4. **Construct the Matrix $[T]_\alpha^\beta$:** Put these coordinate vectors as columns.
    
    $[T]_\alpha^\beta = \begin{bmatrix} -7 & -33 & -13 \\ 4 & 19 & 8 \end{bmatrix}$
    

**Question 14 (Range and Null Space of $T$)**

Find a basis and dimension for the Range ($R_T$) and Null space ($N_T$) for the linear transformation $T: \mathbb{R}^3 \to \mathbb{R}^3$ defined by $T(x_1, x_2, x_3) = (x_1 - x_2 + 2x_3, 2x_1 + x_2, -x_1 - 2x_2 + 2x_3)$.

**Solution:**

1. **Standard Matrix $A$:**
    
    $A = \begin{bmatrix} 1 & -1 & 2 \\ 2 & 1 & 0 \\ -1 & -2 & 2 \end{bmatrix}$
    
2. **Row Reduce $A$:**
    
    - $R_2 \to R_2 - 2R_1$: $\begin{bmatrix} 1 & -1 & 2 \\ 0 & 3 & -4 \\ -1 & -2 & 2 \end{bmatrix}$
        
    - $R_3 \to R_3 + R_1$: $\begin{bmatrix} 1 & -1 & 2 \\ 0 & 3 & -4 \\ 0 & -3 & 4 \end{bmatrix}$
        
    - $R_3 \to R_3 + R_2$: $\begin{bmatrix} 1 & -1 & 2 \\ 0 & 3 & -4 \\ 0 & 0 & 0 \end{bmatrix}$
        
3. **Null Space ($N_T$):** Solve $Ax = 0$.
    
    From row 2: $3x_2 - 4x_3 = 0 \implies x_2 = \frac{4}{3}x_3$.
    
    From row 1: $x_1 - x_2 + 2x_3 = 0 \implies x_1 = \frac{4}{3}x_3 - 2x_3 = -\frac{2}{3}x_3$.
    
    Let $x_3 = 3t$. Then $x_1 = -2t$, $x_2 = 4t$.
    
    - **Basis for $N_T$:** $\{(-2, 4, 3)\}$
        
    - **Dimension (Nullity):** $1$
        
4. **Range ($R_T$):** Corresponds to the column space of $A$. Pivot columns are 1 and 2.
    
    - **Basis for $R_T$:** $\left\{\begin{bmatrix}1\\2\\-1\end{bmatrix}, \begin{bmatrix}-1\\1\\-2\end{bmatrix}\right\}$
        
    - **Dimension (Rank):** $2$
        

**Question 15 (Constructing a Linear Transformation)**

A linear transformation $T: \mathbb{R}^2 \to \mathbb{R}^2$ acts on a non-standard basis such that $T(2, 3) = (4, 5)$ and $T(1, 0) = (1, 2)$. Find the general formula for $T(x, y)$.

**Solution:**

1. We must express an arbitrary vector $(x,y)$ as a linear combination of the basis vectors $(2,3)$ and $(1,0)$.
    
    $(x, y) = a(2, 3) + b(1, 0) = (2a + b, 3a)$
    
2. Solve for constants $a$ and $b$ in terms of $x$ and $y$:
    
    - $3a = y \implies a = \frac{y}{3}$
        
    - $2a + b = x \implies 2(\frac{y}{3}) + b = x \implies b = x - \frac{2y}{3}$
        
3. Apply the linearity property $T(cx+y) = cT(x)+T(y)$:
    
    $T(x, y) = aT(2, 3) + bT(1, 0)$
    
    $T(x, y) = \frac{y}{3}(4, 5) + (x - \frac{2y}{3})(1, 2)$
    
4. Distribute and combine terms:
    
    x-coordinate: $\frac{4y}{3} + x - \frac{2y}{3} = x + \frac{2y}{3}$
    
    y-coordinate: $\frac{5y}{3} + 2(x - \frac{2y}{3}) = \frac{5y}{3} + 2x - \frac{4y}{3} = 2x + \frac{y}{3}$
    
    - **Answer:** $T(x, y) = \left(x + \frac{2y}{3}, 2x + \frac{y}{3}\right)$
        

**Question 16 (Transition/Change of Basis Matrix)**

Find the transition matrix $P$ from basis $B_1 = \{(1, 2), (3, 5)\}$ to basis $B_2 = \{(1, -1), (1, 1)\}$ in $\mathbb{R}^2$. Use it to find the coordinates of $v = (4, 7)$ relative to $B_2$, given that its coordinates relative to the standard basis are $(4,7)$.

**Solution:**

1. Let $S$ be the standard basis. The transition matrix from $B_1$ to $B_2$ is $P_{B_1 \to B_2} = P_{S \to B_2} \cdot P_{B_1 \to S}$.
    
2. $P_{B_1 \to S} = \begin{bmatrix} 1 & 3 \\ 2 & 5 \end{bmatrix}$.
    
3. $P_{B_2 \to S} = \begin{bmatrix} 1 & 1 \\ -1 & 1 \end{bmatrix}$. We need its inverse, $P_{S \to B_2}$.
    
    $P_{S \to B_2} = \begin{bmatrix} 1 & 1 \\ -1 & 1 \end{bmatrix}^{-1} = \frac{1}{1(1) - (1)(-1)} \begin{bmatrix} 1 & -1 \\ 1 & 1 \end{bmatrix} = \frac{1}{2} \begin{bmatrix} 1 & -1 \\ 1 & 1 \end{bmatrix}$.
    
4. **Calculate Transition Matrix $P$:**
    
    $P = \frac{1}{2} \begin{bmatrix} 1 & -1 \\ 1 & 1 \end{bmatrix} \begin{bmatrix} 1 & 3 \\ 2 & 5 \end{bmatrix} = \frac{1}{2} \begin{bmatrix} (1-2) & (3-5) \\ (1+2) & (3+5) \end{bmatrix} = \frac{1}{2} \begin{bmatrix} -1 & -2 \\ 3 & 8 \end{bmatrix} = \begin{bmatrix} -0.5 & -1 \\ 1.5 & 4 \end{bmatrix}$.
    
5. **Find coords of $v$:** To find $[v]_{B_2}$, we can just use $P_{S \to B_2}$ directly on $(4,7)$:
    
    $[v]_{B_2} = P_{S \to B_2} \begin{bmatrix} 4 \\ 7 \end{bmatrix} = \frac{1}{2} \begin{bmatrix} 1 & -1 \\ 1 & 1 \end{bmatrix} \begin{bmatrix} 4 \\ 7 \end{bmatrix} = \frac{1}{2} \begin{bmatrix} 4 - 7 \\ 4 + 7 \end{bmatrix} = \frac{1}{2} \begin{bmatrix} -3 \\ 11 \end{bmatrix} = \begin{bmatrix} -1.5 \\ 5.5 \end{bmatrix}$.
    

**Question 17 (Matrix Similarity)**

Let $T(x_1, x_2, x_3) = (x_1 + 2x_2 + x_3, -x_2, x_1 + 4x_3)$. Let $\alpha$ be the standard basis, and $\beta = \{(1, 0, 0), (1, 1, 0), (1, 1, 1)\}$. Find $[T]_\alpha$ and $[T]_\beta$. Show they are similar matrices.

**Solution:**

1. **Find $[T]_\alpha$:**
    
    Applying standard basis vectors gives the coefficients directly:
    
    $[T]_\alpha = \begin{bmatrix} 1 & 2 & 1 \\ 0 & -1 & 0 \\ 1 & 0 & 4 \end{bmatrix}$
    
2. **Setup Change of Basis:**
    
    $[T]_\beta = P^{-1} [T]_\alpha P$, where $P$ is the transition matrix from $\beta$ to $\alpha$.
    
    $P = \begin{bmatrix} 1 & 1 & 1 \\ 0 & 1 & 1 \\ 0 & 0 & 1 \end{bmatrix}$
    
3. **Find $P^{-1}$:**
    
    Row reducing $[P | I]$ yields $P^{-1} = \begin{bmatrix} 1 & -1 & 0 \\ 0 & 1 & -1 \\ 0 & 0 & 1 \end{bmatrix}$.
    
4. **Calculate $[T]_\alpha P$:**
    
    $\begin{bmatrix} 1 & 2 & 1 \\ 0 & -1 & 0 \\ 1 & 0 & 4 \end{bmatrix} \begin{bmatrix} 1 & 1 & 1 \\ 0 & 1 & 1 \\ 0 & 0 & 1 \end{bmatrix} = \begin{bmatrix} 1 & 3 & 4 \\ 0 & -1 & -1 \\ 1 & 1 & 5 \end{bmatrix}$
    
5. **Calculate $P^{-1}([T]_\alpha P)$ to get $[T]_\beta$:**
    
    $\begin{bmatrix} 1 & -1 & 0 \\ 0 & 1 & -1 \\ 0 & 0 & 1 \end{bmatrix} \begin{bmatrix} 1 & 3 & 4 \\ 0 & -1 & -1 \\ 1 & 1 & 5 \end{bmatrix} = \begin{bmatrix} 1-0 & 3-(-1) & 4-(-1) \\ 0-1 & -1-1 & -1-5 \\ 1 & 1 & 5 \end{bmatrix} = \begin{bmatrix} 1 & 4 & 5 \\ -1 & -2 & -6 \\ 1 & 1 & 5 \end{bmatrix}$
    
6. **Conclusion:** Because $[T]_\beta = P^{-1} [T]_\alpha P$ holds true by definition of the change of basis operation, the matrices $[T]_\alpha$ and $[T]_\beta$ are similar.
    

**Question 18 (Polynomial Transformation & Rank-Nullity)**

Let $T: P_2 \to P_3$ be defined by $T(p(x)) = x \cdot p(x)$. Find the matrix representation of $T$ relative to the standard bases of $P_2$ ($\{1, x, x^2\}$) and $P_3$ ($\{1, x, x^2, x^3\}$). Determine its rank and nullity.

**Solution:**

1. **Find transformations of basis vectors:**
    
    - $T(1) = x \cdot 1 = x = 0(1) + 1(x) + 0(x^2) + 0(x^3)$
        
    - $T(x) = x \cdot x = x^2 = 0(1) + 0(x) + 1(x^2) + 0(x^3)$
        
    - $T(x^2) = x \cdot x^2 = x^3 = 0(1) + 0(x) + 0(x^2) + 1(x^3)$
        
2. **Construct Matrix Representation:**
    
    The coordinate vectors form the columns of the matrix $A$:
    
    $A = \begin{bmatrix} 0 & 0 & 0 \\ 1 & 0 & 0 \\ 0 & 1 & 0 \\ 0 & 0 & 1 \end{bmatrix}$
    
3. **Determine Rank and Nullity:**
    
    - The matrix $A$ has 3 columns, and they are clearly linearly independent (each has a leading 1 in a different row). Therefore, the column space has dimension 3. **Rank = 3**.
        
    - By the Rank-Nullity Theorem: Rank + Nullity = Dimension of Domain ($P_2$).
        
        $3 + \text{Nullity} = 3 \implies \text{Nullity} = 0$.
        
        _(This makes sense; $x \cdot p(x) = 0$ only if the polynomial $p(x)$ is the zero polynomial)._
        

**Question 19 (One-to-One and Onto)**

Define $T: \mathbb{R}^3 \to \mathbb{R}^3$ by $T(x,y,z) = (x+y, y+z, x+z)$. Prove whether $T$ is one-to-one and whether it is onto.

**Solution:**

1. **Find Standard Matrix $A$:**
    
    $A = \begin{bmatrix} 1 & 1 & 0 \\ 0 & 1 & 1 \\ 1 & 0 & 1 \end{bmatrix}$
    
2. **Calculate Determinant to find Rank/Nullity:**
    
    $\det(A) = 1(1 \cdot 1 - 1 \cdot 0) - 1(0 \cdot 1 - 1 \cdot 1) + 0$
    
    $\det(A) = 1(1) - 1(-1) = 1 + 1 = 2$.
    
3. **Evaluate One-to-One (Injective):**
    
    A linear transformation is one-to-one if and only if its null space is trivial ($N(T) = \{0\}$).
    
    Since $\det(A) \neq 0$, the matrix is invertible, meaning the only solution to $Ax = 0$ is the zero vector. Thus, nullity = 0.
    
    - **Answer:** Yes, $T$ is one-to-one.
        
4. **Evaluate Onto (Surjective):**
    
    A linear transformation from $\mathbb{R}^n \to \mathbb{R}^m$ is onto if its rank equals the dimension of the codomain ($m$).
    
    Here, domain = codomain = $\mathbb{R}^3$. By Rank-Nullity, Rank = $3 - 0 = 3$.
    
    Since Rank = 3 = dimension of the codomain, the column space spans all of $\mathbb{R}^3$.
    
    - **Answer:** Yes, $T$ is onto.
        

**Question 20 (Checking properties of a mapping)**

Let $T: \mathbb{R}^2 \to \mathbb{R}^2$ be defined by $T(x, y) = (x^2, y)$. Determine with proof whether $T$ is a linear transformation.

**Solution:**

1. For $T$ to be a linear transformation, it must satisfy two properties:
    
    - **Additivity:** $T(u + v) = T(u) + T(v)$ for all $u, v \in \mathbb{R}^2$
        
    - **Homogeneity (Scalar Multiplication):** $T(cu) = cT(u)$ for all $u \in \mathbb{R}^2$ and scalar $c$.
        
2. **Check Additivity:**
    
    Let $u = (x_1, y_1)$ and $v = (x_2, y_2)$.
    
    LHS: $T(u + v) = T(x_1 + x_2, y_1 + y_2) = ((x_1 + x_2)^2, y_1 + y_2) = (x_1^2 + 2x_1x_2 + x_2^2, y_1 + y_2)$
    
    RHS: $T(u) + T(v) = (x_1^2, y_1) + (x_2^2, y_2) = (x_1^2 + x_2^2, y_1 + y_2)$
    
    Since $(x_1^2 + 2x_1x_2 + x_2^2) \neq (x_1^2 + x_2^2)$ in general (e.g., if $x_1=1, x_2=1$), Additivity fails.
    
3. **Check Homogeneity (Alternative approach to disprove):**
    
    Let $u = (1, 1)$ and $c = 2$.
    
    $T(2u) = T(2, 2) = (2^2, 2) = (4, 2)$
    
    $2T(u) = 2T(1, 1) = 2(1^2, 1) = 2(1, 1) = (2, 2)$
    
    Since $(4, 2) \neq (2, 2)$, Homogeneity fails.
    
4. - **Answer:** Because $T$ fails the superposition principles (both additivity and homogeneity), $T$ is **not** a linear transformation.