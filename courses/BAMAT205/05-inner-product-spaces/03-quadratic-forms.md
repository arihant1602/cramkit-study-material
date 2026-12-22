**Up:** [[Discrete Mathematics]]

### **Question 1**

**Consider the 2-variable quadratic form $Q(x, y) = 5x^2 + 6xy + 5y^2$.**

(a) Construct the real symmetric matrix $A$ associated with this quadratic form. (2 marks)

(b) State Sylvester's Criterion for a positive definite matrix and apply it to matrix $A$ to determine the nature of the quadratic form. (4 marks)

(c) Verify your result by calculating the eigenvalues of $A$ and applying the Eigenvalue Criterion. (4 marks)

**Solution:**

**(a)** The off-diagonal entries are $\frac{1}{2} \times (\text{coefficient of } xy) = \frac{1}{2}(6) = 3$.

The matrix form is $A = \begin{bmatrix} 5 & 3 \\ 3 & 5 \end{bmatrix}$.

**(b)** Sylvester’s Criterion states that $A$ is positive definite if and only if all leading principal minors $\Delta_k$ are strictly positive ($>0$).

- $\Delta_1 = 5$, which is $> 0$.
    
- $\Delta_2 = \det(A) = (5)(5) - (3)(3) = 25 - 9 = 16$, which is $> 0$.
    
    Since $\Delta_1 > 0$ and $\Delta_2 > 0$, the quadratic form is **Positive Definite**.
    

**(c)** The characteristic equation is $|A - \lambda I| = 0$:

$\begin{vmatrix} 5-\lambda & 3 \\ 3 & 5-\lambda \end{vmatrix} = (5-\lambda)^2 - 9 = 0$

$(5-\lambda)^2 = 9 \implies 5-\lambda = \pm 3 \implies \lambda = 8, 2$.

Since all eigenvalues ($\lambda_1 = 8, \lambda_2 = 2$) are strictly greater than 0, the Eigenvalue Criterion confirms the form is **Positive Definite**.

---

### **Question 2**

**A quadratic form in three variables is given by $Q(x, y, z) = 2x^2 + 5y^2 + 3z^2 + 4xy$.**

(a) Write the symmetric matrix $A$ for this quadratic form. (3 marks)

(b) Calculate the leading principal minors $\Delta_1, \Delta_2,$ and $\Delta_3$. (4 marks)

(c) Based on Sylvester's Criterion, classify the nature of this quadratic form. (3 marks)

**Solution:**

**(a)** The terms are $2x^2, 5y^2, 3z^2$ (on the diagonal) and $4xy$ (split to $2$ for row 1 col 2, and row 2 col 1). There are no $xz$ or $yz$ terms, so those entries are 0.

$A = \begin{bmatrix} 2 & 2 & 0 \\ 2 & 5 & 0 \\ 0 & 0 & 3 \end{bmatrix}$.

**(b)** Calculating the leading principal minors:

- $\Delta_1 = 2$
    
- $\Delta_2 = \begin{vmatrix} 2 & 2 \\ 2 & 5 \end{vmatrix} = 10 - 4 = 6$
    
- $\Delta_3 = \begin{vmatrix} 2 & 2 & 0 \\ 2 & 5 & 0 \\ 0 & 0 & 3 \end{vmatrix} = 3 \cdot \begin{vmatrix} 2 & 2 \\ 2 & 5 \end{vmatrix} = 3(6) = 18$
    

**(c)** Since $\Delta_1 > 0$, $\Delta_2 > 0$, and $\Delta_3 > 0$, all leading principal minors are positive. Therefore, the quadratic form is **Positive Definite**.

---

### **Question 3**

**Let a symmetric matrix be defined as $A = \begin{bmatrix} -3 & 0 & 0 \\ 0 & -2 & 1 \\ 0 & 1 & -2 \end{bmatrix}$.**

(a) Expand this matrix into its corresponding homogeneous polynomial $Q(x, y, z)$. (3 marks)

(b) Evaluate the leading principal minors of $A$. (4 marks)

(c) Define the alternating sign rule for negative definite forms and conclude the nature of $Q$. (3 marks)

**Solution:**

**(a)** $Q(x, y, z) = x^T A x = -3x^2 - 2y^2 - 2z^2 + (1+1)yz = -3x^2 - 2y^2 - 2z^2 + 2yz$.

**(b)** Leading principal minors:

- $\Delta_1 = -3$
    
- $\Delta_2 = \begin{vmatrix} -3 & 0 \\ 0 & -2 \end{vmatrix} = 6$
    
- $\Delta_3 = -3 \begin{vmatrix} -2 & 1 \\ 1 & -2 \end{vmatrix} - 0 + 0 = -3(4 - 1) = -3(3) = -9$
    

**(c)** Sylvester's Criterion for a negative definite matrix requires the leading principal minors to alternate in sign, starting with a negative: $\Delta_1 < 0, \Delta_2 > 0, \Delta_3 < 0, \dots, (-1)^k \Delta_k > 0$.

Here, $\Delta_1 = -3 \, (-)$, $\Delta_2 = 6 \, (+)$, $\Delta_3 = -9 \, (-)$.

Because the signs strictly follow the alternating pattern, the form is **Negative Definite**.

---

### **Question 4**

**For a parametric quadratic form $Q(x, y) = x^2 + 2kxy + 4y^2$:**

(a) Write the matrix representation $A$ in terms of $k$. (2 marks)

(b) Find the exact range of values for $k$ such that the quadratic form is purely Positive Definite. (6 marks)

(c) What happens to the definiteness of the form when $k = 2$? (2 marks)

**Solution:**

**(a)** $A = \begin{bmatrix} 1 & k \\ k & 4 \end{bmatrix}$.

**(b)** For $A$ to be Positive Definite, all leading principal minors must be strictly positive.

- $\Delta_1 = 1 > 0$ (This is always true).
    
- $\Delta_2 = \begin{vmatrix} 1 & k \\ k & 4 \end{vmatrix} = 4 - k^2$.
    
    We require $4 - k^2 > 0 \implies k^2 < 4$.
    
    Taking the square root, we get $-2 < k < 2$.
    
    The form is Positive Definite for $k \in (-2, 2)$.
    

**(c)** If $k = 2$, $\Delta_2 = 4 - 2^2 = 0$. Since the minor is no longer strictly positive but $\Delta_1 > 0$ and $\Delta_2 \geq 0$, it becomes a borderline case, specifically **Positive Semi-Definite**.

---

### **Question 5**

**Consider the quadratic form $Q(x, y) = 2x^2 - 4xy - y^2$.**

(a) Extract the matrix $A$. (2 marks)

(b) Determine the eigenvalues of $A$ and explain why it is an indefinite form. (4 marks)

(c) Demonstrate its indefinite nature geometrically by providing one non-zero vector $v_1$ where $Q > 0$ and another non-zero vector $v_2$ where $Q < 0$. (4 marks)

**Solution:**

**(a)** $A = \begin{bmatrix} 2 & -2 \\ -2 & -1 \end{bmatrix}$.

**(b)** Characteristic equation: $|A - \lambda I| = 0$

$\begin{vmatrix} 2-\lambda & -2 \\ -2 & -1-\lambda \end{vmatrix} = (2-\lambda)(-1-\lambda) - 4 = \lambda^2 - \lambda - 2 - 4 = \lambda^2 - \lambda - 6 = 0$.

Factoring: $(\lambda - 3)(\lambda + 2) = 0 \implies \lambda = 3, -2$.

Because the matrix has both positive ($\lambda = 3$) and negative ($\lambda = -2$) eigenvalues, the Eigenvalue Criterion dictates the form is **Indefinite** (forming a saddle surface).

**(c)** We need to show $Q > 0$ for some vector and $Q < 0$ for another.

- Let $v_1 = \begin{bmatrix} 1 \\ 0 \end{bmatrix}$. Then $Q(1, 0) = 2(1)^2 - 4(1)(0) - 0^2 = 2$. Since $2 > 0$, $Q(v_1) > 0$.
    
- Let $v_2 = \begin{bmatrix} 0 \\ 1 \end{bmatrix}$. Then $Q(0, 1) = 2(0)^2 - 4(0)(1) - (1)^2 = -1$. Since $-1 < 0$, $Q(v_2) < 0$.
    
    This confirms it takes both positive and negative values.
    

---

### **Question 6**

**The connection between Orthogonal Diagonalization and Quadratic Forms reveals the underlying nature of the form.**

Given $A = \begin{bmatrix} 3 & 1 \\ 1 & 3 \end{bmatrix}$ representing $Q(x_1, x_2) = 3x_1^2 + 2x_1x_2 + 3x_2^2$:

(a) Find the eigenvalues of $A$. (3 marks)

(b) Write the expression for the quadratic form in the new orthogonal basis $y$ (i.e., $Q = \lambda_1 y_1^2 + \lambda_2 y_2^2$). (3 marks)

(c) Explain how this diagonalized form algebraically proves that $Q$ is positive definite for any non-zero vector $y$. (4 marks)

**Solution:**

**(a)** $|A - \lambda I| = (3-\lambda)^2 - 1 = 0 \implies 3-\lambda = \pm 1$.

The eigenvalues are $\lambda_1 = 4$ and $\lambda_2 = 2$.

**(b)** By orthogonal diagonalization ($A = P^T D P$), the cross-product terms are eliminated in the new basis $\{p_1, p_2\}$. The quadratic form reduces directly to a sum of squares scaled by the eigenvalues:

$Q(y) = 4y_1^2 + 2y_2^2$.

**(c)** In the equation $Q(y) = 4y_1^2 + 2y_2^2$, the variables $y_1$ and $y_2$ are squared, meaning $y_1^2 \geq 0$ and $y_2^2 \geq 0$ for all real inputs. Since the coefficients (eigenvalues 4 and 2) are strictly positive, the sum $4y_1^2 + 2y_2^2$ will always be strictly $> 0$ as long as the vector $y \neq 0$ (meaning $y_1$ and $y_2$ are not both zero). Therefore, $Q > 0$ for all non-zero inputs, proving it is **Positive Definite**.

---

### **Question 7**

**Analyze the 3-variable form $Q(x, y, z) = -x^2 - 3y^2 - 4z^2 + 2xy + 2yz$.**

(a) Represent $Q(x, y, z)$ as a symmetric matrix $A$. (3 marks)

(b) Find the sequence of leading principal minors $\Delta_1, \Delta_2, \Delta_3$. (5 marks)

(c) Is the matrix positive definite, negative definite, or indefinite? State the rule used. (2 marks)

**Solution:**

**(a)** $A = \begin{bmatrix} -1 & 1 & 0 \\ 1 & -3 & 1 \\ 0 & 1 & -4 \end{bmatrix}$.

**(b)** Leading principal minors:

- $\Delta_1 = -1$
    
- $\Delta_2 = \begin{vmatrix} -1 & 1 \\ 1 & -3 \end{vmatrix} = 3 - 1 = 2$
    
- $\Delta_3 = \begin{vmatrix} -1 & 1 & 0 \\ 1 & -3 & 1 \\ 0 & 1 & -4 \end{vmatrix} = -1(12 - 1) - 1(-4 - 0) = -11 + 4 = -7$
    

**(c)** The sequence of minors is $\Delta_1 = -1$, $\Delta_2 = 2$, $\Delta_3 = -7$.

Because the signs alternate starting with a negative value ($- \to + \to -$ or $(-1)^k \Delta_k > 0$), the quadratic form is **Negative Definite** according to Sylvester's Criterion.

---

### **Question 8**

**A borderline case exists when a matrix determinant is zero.**

Given $A = \begin{bmatrix} 1 & -1 & 0 \\ -1 & 2 & -1 \\ 0 & -1 & 1 \end{bmatrix}$:

(a) Calculate the leading principal minors. (4 marks)

(b) Explain why it fails Sylvester's test for being strictly positive definite. (3 marks)

(c) Given that all principal minors of order $k$ (not just leading) must be $\geq 0$ for a form to be semi-definite, identify the nature of this specific form as described in the theory notes. (3 marks)

**Solution:**

**(a)** Leading principal minors:

- $\Delta_1 = 1$
    
- $\Delta_2 = \begin{vmatrix} 1 & -1 \\ -1 & 2 \end{vmatrix} = 2 - 1 = 1$
    
- $\Delta_3 = 1(2 - 1) - (-1)(-1 - 0) = 1(1) + 1(-1) = 1 - 1 = 0$.
    

**(b)** Sylvester's test for strict positive definiteness requires _all_ leading principal minors to be strictly $> 0$. Here, $\Delta_3 = 0$, which breaks the strict inequality requirement.

**(c)** The theory defines "Positive Semi-Definite" ($Q \geq 0$) as a borderline case. Because $\Delta_1 > 0$, $\Delta_2 > 0$, and $\Delta_3 = 0$, the quadratic form does not cross into negative territory but can equal zero for non-zero vectors. It is a **Positive Semi-Definite** form.

---

### **Question 9**

**Given the polynomial $Q(x, y, z) = 3x^2 + 2y^2 + 3z^2 - 2xy - 2yz$.**

(a) Extract the matrix $A$. (2 marks)

(b) Find the characteristic equation and compute the three eigenvalues of $A$. (6 marks)

(c) Classify the definiteness of the quadratic form using the Eigenvalue Criterion. (2 marks)

**Solution:**

**(a)** $A = \begin{bmatrix} 3 & -1 & 0 \\ -1 & 2 & -1 \\ 0 & -1 & 3 \end{bmatrix}$.

**(b)** Characteristic equation $|A - \lambda I| = 0$:

$\begin{vmatrix} 3-\lambda & -1 & 0 \\ -1 & 2-\lambda & -1 \\ 0 & -1 & 3-\lambda \end{vmatrix} = 0$

Expanding along the first row:

$(3-\lambda) \left[ (2-\lambda)(3-\lambda) - (-1)(-1) \right] - (-1) \left[ -1(3-\lambda) - 0 \right] = 0$

$(3-\lambda) [\lambda^2 - 5\lambda + 6 - 1] - (3-\lambda) = 0$

$(3-\lambda) [\lambda^2 - 5\lambda + 5] - (3-\lambda) = 0$

Factor out $(3-\lambda)$:

$(3-\lambda) [ \lambda^2 - 5\lambda + 5 - 1 ] = 0$

$(3-\lambda) ( \lambda^2 - 5\lambda + 4 ) = 0$

$(3-\lambda) (\lambda - 4)(\lambda - 1) = 0$

The eigenvalues are $\lambda_1 = 3, \lambda_2 = 4, \lambda_3 = 1$.

**(c)** Since all eigenvalues ($\lambda_1=3, \lambda_2=4, \lambda_3=1$) are strictly $> 0$, the quadratic form is **Positive Definite**.

---

### **Question 10**

**Theoretical Synthesis and Application:**

(a) Define a quadratic form in $n$ variables, list its defining mathematical notation ($Q(x)$), and state its three key properties. (4 marks)

(b) Provide the matrix representation for $Q(x, y) = x^2 - y^2$. Prove it is indefinite using eigenvalues. (4 marks)

(c) What geometric picture corresponds to a 2-variable indefinite quadratic form? (2 marks)

**Solution:**

**(a)** A quadratic form in $n$ variables is a homogeneous polynomial of degree 2. It is denoted as $Q(x) = x^T A x = \sum_i \sum_j a_{ij} x_i x_j$.

Key properties:

1. $A$ is a real symmetric matrix ($A = A^T$).
    
2. $Q(x)$ is purely degree-2 (it contains no linear or constant terms).
    
3. $Q(0) = 0$ always, and $Q(\alpha x) = \alpha^2 Q(x)$ (homogeneity).
    

**(b)** For $Q(x, y) = x^2 - y^2$, the matrix is $A = \begin{bmatrix} 1 & 0 \\ 0 & -1 \end{bmatrix}$.

Because $A$ is already diagonal, its eigenvalues are directly the diagonal entries: $\lambda_1 = +1$ and $\lambda_2 = -1$.

According to the Eigenvalue Criterion, if a matrix has eigenvalues of BOTH signs, the quadratic form takes both positive and negative values for different non-zero input vectors. Thus, it is **Indefinite**.

**(c)** The geometric picture corresponding to a 2-variable indefinite quadratic form is a **saddle surface**.