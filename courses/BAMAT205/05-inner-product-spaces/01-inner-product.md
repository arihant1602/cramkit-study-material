**Up:** [[Discrete Mathematics]]

### **Question 1: Angles and Orthogonality in Higher Dimensions**

Let $\mathbf{u} = (1, -1, 2, 0)$, $\mathbf{v} = (2, 0, -1, 1)$, and $\mathbf{w} = (0, 2, 1, -1)$ be vectors in $\mathbb{R}^4$.

(a) Find the exact angle $\theta$ between $\mathbf{u}$ and $\mathbf{v}$ using the standard dot product. (4 marks)

(b) Find a non-zero vector $\mathbf{x} = (x_1, x_2, x_3, x_4)$ in $\mathbb{R}^4$ that is simultaneously orthogonal to all three vectors $\mathbf{u}$, $\mathbf{v}$, and $\mathbf{w}$. (6 marks)

**Solution:**

**(a)** $\mathbf{u} \cdot \mathbf{v} = (1)(2) + (-1)(0) + (2)(-1) + (0)(1) = 2 + 0 - 2 + 0 = 0$.

Since the dot product is $0$, $\cos\theta = 0$. Therefore, the angle is $\theta = \frac{\pi}{2}$ (they are orthogonal).

**(b)** We need $\mathbf{x} \cdot \mathbf{u} = 0$, $\mathbf{x} \cdot \mathbf{v} = 0$, and $\mathbf{x} \cdot \mathbf{w} = 0$. This sets up a homogeneous system $A\mathbf{x} = 0$:

$$x_1 - x_2 + 2x_3 = 0$$

$$2x_1 - x_3 + x_4 = 0$$

$$2x_2 + x_3 - x_4 = 0$$

Write the augmented matrix and row reduce:

$$\begin{bmatrix} 1 & -1 & 2 & 0 & 0 \\ 2 & 0 & -1 & 1 & 0 \\ 0 & 2 & 1 & -1 & 0 \end{bmatrix} \xrightarrow{R_2 - 2R_1} \begin{bmatrix} 1 & -1 & 2 & 0 & 0 \\ 0 & 2 & -5 & 1 & 0 \\ 0 & 2 & 1 & -1 & 0 \end{bmatrix}$$

$$\xrightarrow{R_3 - R_2} \begin{bmatrix} 1 & -1 & 2 & 0 & 0 \\ 0 & 2 & -5 & 1 & 0 \\ 0 & 0 & 6 & -2 & 0 \end{bmatrix}$$

From $R_3$: $6x_3 - 2x_4 = 0 \implies x_4 = 3x_3$. Let $x_3 = t$. Then $x_4 = 3t$.

From $R_2$: $2x_2 - 5(t) + 3t = 0 \implies 2x_2 = 2t \implies x_2 = t$.

From $R_1$: $x_1 - t + 2t = 0 \implies x_1 = -t$.

The general solution is $\mathbf{x} = t(-1, 1, 1, 3)$. For a specific non-zero vector, let $t=1$.

**Answer: $\mathbf{x} = (-1, 1, 1, 3)$.**

---

### **Question 2: Parametric Inner Products**

Determine the range of values for the constant $k$ such that the function defined by $\langle \mathbf{u}, \mathbf{v} \rangle = u_1v_1 + k u_1v_2 + k u_2v_1 + 9u_2v_2$ constitutes a valid inner product on $\mathbb{R}^2$. Then, for $k=2$, compute the length of the vector $\mathbf{w} = (3, -1)$ using this specific inner product.

**Solution:**

For this to be an inner product, it must satisfy the Positive Definiteness axiom (Axiom 4: $\langle \mathbf{u}, \mathbf{u} \rangle > 0$ for all $\mathbf{u} \neq 0$).

$\langle \mathbf{u}, \mathbf{u} \rangle = u_1^2 + 2k u_1u_2 + 9u_2^2$.

We can complete the square to analyze this:

$\langle \mathbf{u}, \mathbf{u} \rangle = (u_1 + k u_2)^2 - k^2u_2^2 + 9u_2^2 = (u_1 + k u_2)^2 + (9 - k^2)u_2^2$.

For this expression to be strictly positive for any non-zero vector $(u_1, u_2)$, the coefficient $(9 - k^2)$ must be strictly greater than $0$.

$9 - k^2 > 0 \implies k^2 < 9 \implies -3 < k < 3$.

_(Note: You can also use Sylvester's criterion on the matrix representation $\begin{bmatrix} 1 & k \\ k & 9 \end{bmatrix}$ where $\Delta_1=1>0$ and $\Delta_2 = 9-k^2>0$.)_

For $k=2$, the inner product is $\langle \mathbf{u}, \mathbf{v} \rangle = u_1v_1 + 2u_1v_2 + 2u_2v_1 + 9u_2v_2$.

The length squared of $\mathbf{w} = (3, -1)$ is:

$\|\mathbf{w}\|^2 = \langle \mathbf{w}, \mathbf{w} \rangle = (3)^2 + 2(2)(3)(-1) + 9(-1)^2 = 9 - 12 + 9 = 6$.

**Answer: Range is $k \in (-3, 3)$. The length of $\mathbf{w}$ is $\sqrt{6}$.**

---

### **Question 3: Failing Axioms (Polynomials)**

Consider the vector space $P_2(\mathbb{R})$ of polynomials of degree at most 2. A student proposes the following function as an inner product:

$\langle p, q \rangle = p(0)q(0) + p(1)q(1)$

Demonstrate that this function fails to be an inner product by explicitly showing which of the four axioms it violates, providing a concrete counterexample.

**Solution:**

Let's check Axiom 4: Positive Definiteness. $\langle p, p \rangle \ge 0$, and $\langle p, p \rangle = 0 \iff p = \mathbf{0}$.

For any $p(x)$, $\langle p, p \rangle = [p(0)]^2 + [p(1)]^2$. Since squares of real numbers are non-negative, the sum is $\ge 0$.

However, we must check if $\langle p, p \rangle = 0$ _only_ when $p(x)$ is the zero polynomial ($p(x) = 0$ for all $x$).

Set $\langle p, p \rangle = 0 \implies [p(0)]^2 + [p(1)]^2 = 0 \implies p(0) = 0$ and $p(1) = 0$.

A polynomial of degree 2 that has roots at $x=0$ and $x=1$ is $p(x) = x(x-1) = x^2 - x$.

Let's test this specific polynomial:

$p(x) = x^2 - x \implies p(0) = 0, p(1) = 0$.

$\langle p, p \rangle = (0)(0) + (0)(0) = 0$.

Because we found a **non-zero vector** $p(x) = x^2 - x$ such that its "length squared" evaluates to $0$, it violates the positive definiteness axiom.

**Answer: It fails Axiom 4. Counterexample: $p(x) = x^2 - x$.**

---

### **Question 4: Matrix Representation in Function Spaces**

On the space $P_2[-1, 1]$, define the inner product $\langle f, g \rangle = \int_{-1}^1 x^2 f(x)g(x)dx$.

(a) Find the full $3 \times 3$ matrix representation $A$ of this inner product with respect to the standard basis $\alpha = \{1, x, x^2\}$. (7 marks)

(b) Use the matrix $A$ to compute the inner product of $p(x) = 1 - x$ and $q(x) = x + x^2$. (3 marks)

**Solution:**

**(a)** Let $e_1 = 1, e_2 = x, e_3 = x^2$. The entries are $a_{ij} = \langle e_i, e_j \rangle = \int_{-1}^1 x^2 (x^{i-1})(x^{j-1}) dx = \int_{-1}^1 x^{i+j} dx$.

- $a_{11} = \int_{-1}^1 x^2 dx = \left[ \frac{x^3}{3} \right]_{-1}^1 = \frac{2}{3}$
    
- $a_{12} = a_{21} = \int_{-1}^1 x^3 dx = 0$ (odd function)
    
- $a_{13} = a_{31} = \int_{-1}^1 x^4 dx = \frac{2}{5}$
    
- $a_{22} = \int_{-1}^1 x^4 dx = \frac{2}{5}$
    
- $a_{23} = a_{32} = \int_{-1}^1 x^5 dx = 0$ (odd function)
    
- $a_{33} = \int_{-1}^1 x^6 dx = \frac{2}{7}$
    
    Matrix $A = \begin{bmatrix} 2/3 & 0 & 2/5 \\ 0 & 2/5 & 0 \\ 2/5 & 0 & 2/7 \end{bmatrix}$.
    

**(b)** The coordinate vectors for $p$ and $q$ relative to the standard basis are $[p] = \begin{bmatrix} 1 \\ -1 \\ 0 \end{bmatrix}$ and $[q] = \begin{bmatrix} 0 \\ 1 \\ 1 \end{bmatrix}$.

$\langle p, q \rangle = [p]^T A [q] = \begin{bmatrix} 1 & -1 & 0 \end{bmatrix} \begin{bmatrix} 2/3 & 0 & 2/5 \\ 0 & 2/5 & 0 \\ 2/5 & 0 & 2/7 \end{bmatrix} \begin{bmatrix} 0 \\ 1 \\ 1 \end{bmatrix}$

$= \begin{bmatrix} 2/3 & -2/5 & 2/5 \end{bmatrix} \begin{bmatrix} 0 \\ 1 \\ 1 \end{bmatrix} = (2/3)(0) + (-2/5)(1) + (2/5)(1) = 0$.

**Answer: The inner product is 0 (the polynomials are orthogonal under this specific definition).**

---

### **Question 5: Angles using Non-Standard Inner Products**

Consider $\mathbb{R}^2$ equipped with the non-standard inner product defined by the matrix $A = \begin{bmatrix} 3 & -1 \\ -1 & 2 \end{bmatrix}$. (Meaning $\langle \mathbf{u}, \mathbf{v} \rangle = \mathbf{u}^T A \mathbf{v}$).

Find the cosine of the angle between $\mathbf{u} = (1, 1)$ and $\mathbf{v} = (1, -1)$ using this specific inner product space.

**Solution:**

We use the formula $\cos\theta = \frac{\langle \mathbf{u}, \mathbf{v} \rangle}{\|\mathbf{u}\|\|\mathbf{v}\|}$. Note we _must_ use the $A$ matrix for all calculations.

1. Inner product $\langle \mathbf{u}, \mathbf{v} \rangle$:
    
    $\langle \mathbf{u}, \mathbf{v} \rangle = \begin{bmatrix} 1 & 1 \end{bmatrix} \begin{bmatrix} 3 & -1 \\ -1 & 2 \end{bmatrix} \begin{bmatrix} 1 \\ -1 \end{bmatrix} = \begin{bmatrix} 2 & 1 \end{bmatrix} \begin{bmatrix} 1 \\ -1 \end{bmatrix} = 2(1) + 1(-1) = 1$.
    
2. Norm of $\mathbf{u}$:
    
    $\|\mathbf{u}\|^2 = \langle \mathbf{u}, \mathbf{u} \rangle = \begin{bmatrix} 1 & 1 \end{bmatrix} \begin{bmatrix} 3 & -1 \\ -1 & 2 \end{bmatrix} \begin{bmatrix} 1 \\ 1 \end{bmatrix} = \begin{bmatrix} 2 & 1 \end{bmatrix} \begin{bmatrix} 1 \\ 1 \end{bmatrix} = 2 + 1 = 3$.
    
    $\|\mathbf{u}\| = \sqrt{3}$.
    
3. Norm of $\mathbf{v}$:
    
    $\|\mathbf{v}\|^2 = \langle \mathbf{v}, \mathbf{v} \rangle = \begin{bmatrix} 1 & -1 \end{bmatrix} \begin{bmatrix} 3 & -1 \\ -1 & 2 \end{bmatrix} \begin{bmatrix} 1 \\ -1 \end{bmatrix} = \begin{bmatrix} 4 & -3 \end{bmatrix} \begin{bmatrix} 1 \\ -1 \end{bmatrix} = 4(1) + (-3)(-1) = 7$.
    
    $\|\mathbf{v}\| = \sqrt{7}$.
    
4. Cosine of angle:
    
    $\cos\theta = \frac{1}{\sqrt{3}\sqrt{7}} = \frac{1}{\sqrt{21}}$.
    
    **Answer: $\cos\theta = \frac{1}{\sqrt{21}}$.**
    

---

### **Question 6: Matrix Inner Product Spaces**

Let $V$ be the vector space of $2 \times 2$ matrices with the inner product defined by $\langle A, B \rangle = \text{tr}(A^T B)$. Let $M = \begin{bmatrix} 1 & 2 \\ 0 & -1 \end{bmatrix}$ and $N = \begin{bmatrix} 2 & -1 \\ 1 & 1 \end{bmatrix}$.

(a) Find the distance between matrices $M$ and $N$ (where distance $d(M,N) = \|M - N\|$). (5 marks)

(b) Are $M$ and $N$ orthogonal? Justify your answer. (5 marks)

**Solution:**

**(a)** First, find the matrix $M - N$:

$M - N = \begin{bmatrix} 1 & 2 \\ 0 & -1 \end{bmatrix} - \begin{bmatrix} 2 & -1 \\ 1 & 1 \end{bmatrix} = \begin{bmatrix} -1 & 3 \\ -1 & -2 \end{bmatrix}$.

The norm squared is $\|M - N\|^2 = \langle M - N, M - N \rangle = \text{tr}((M - N)^T (M - N))$.

$(M - N)^T (M - N) = \begin{bmatrix} -1 & -1 \\ 3 & -2 \end{bmatrix} \begin{bmatrix} -1 & 3 \\ -1 & -2 \end{bmatrix} = \begin{bmatrix} 2 & -1 \\ -1 & 13 \end{bmatrix}$.

The trace (sum of diagonal elements) is $2 + 13 = 15$.

Distance $= \|M - N\| = \sqrt{15}$. (Notice this is equivalent to flattening the matrices into vectors and taking the standard dot product).

**(b)** To check for orthogonality, compute $\langle M, N \rangle = \text{tr}(M^T N)$.

$M^T N = \begin{bmatrix} 1 & 0 \\ 2 & -1 \end{bmatrix} \begin{bmatrix} 2 & -1 \\ 1 & 1 \end{bmatrix} = \begin{bmatrix} 2 & -1 \\ 3 & -3 \end{bmatrix}$.

$\text{tr}(M^T N) = 2 + (-3) = -1$.

Since $\langle M, N \rangle = -1 \neq 0$, the matrices are **not orthogonal**.

---

### **Question 7: Subspace Orthogonality in $\mathbb{R}^3$**

Let $W$ be the subspace of $\mathbb{R}^3$ spanned by the vector $\mathbf{v} = (1, -2, 2)$.

(a) Find a basis for $W^\perp$, the orthogonal complement of $W$. (6 marks)

(b) Verify that the dimension of $W$ plus the dimension of $W^\perp$ equals the dimension of the entire vector space $\mathbb{R}^3$. (4 marks)

**Solution:**

**(a)** A vector $\mathbf{x} = (x, y, z)$ is in $W^\perp$ if it is orthogonal to all basis vectors of $W$. Thus, $\mathbf{x} \cdot \mathbf{v} = 0$.

$(x, y, z) \cdot (1, -2, 2) = 0 \implies x - 2y + 2z = 0$.

This is a plane in $\mathbb{R}^3$. We can express the leading variable $x$ in terms of free variables $y$ and $z$:

$x = 2y - 2z$.

Let $y = s$ and $z = t$. The vector $\mathbf{x}$ takes the form:

$\mathbf{x} = \begin{bmatrix} 2s - 2t \\ s \\ t \end{bmatrix} = s\begin{bmatrix} 2 \\ 1 \\ 0 \end{bmatrix} + t\begin{bmatrix} -2 \\ 0 \\ 1 \end{bmatrix}$.

The basis for $W^\perp$ is $\left\{ (2, 1, 0), (-2, 0, 1) \right\}$.

**(b)** $W$ is spanned by one non-zero vector, so $\dim(W) = 1$.

$W^\perp$ is spanned by two linearly independent vectors, so $\dim(W^\perp) = 2$.

The total space is $\mathbb{R}^3$, which has dimension 3.

$\dim(W) + \dim(W^\perp) = 1 + 2 = 3 = \dim(\mathbb{R}^3)$. Theorem verified.

---

### **Question 8: Change of Basis for Matrix Representation**

An inner product on $\mathbb{R}^2$ has the matrix representation $A = \begin{bmatrix} 2 & 1 \\ 1 & 3 \end{bmatrix}$ relative to the standard basis $S = \{\mathbf{e}_1, \mathbf{e}_2\}$.

Find the new matrix representation $B$ of this inner product relative to the basis $S' = \{\mathbf{u}_1, \mathbf{u}_2\}$ where $\mathbf{u}_1 = (1, 1)$ and $\mathbf{u}_2 = (1, -1)$.

**Solution:**

The entries of the new matrix $B = [b_{ij}]$ are found by applying the inner product to the new basis vectors: $b_{ij} = \langle \mathbf{u}_i, \mathbf{u}_j \rangle = \mathbf{u}_i^T A \mathbf{u}_j$.

- $b_{11} = \langle \mathbf{u}_1, \mathbf{u}_1 \rangle = \begin{bmatrix} 1 & 1 \end{bmatrix} \begin{bmatrix} 2 & 1 \\ 1 & 3 \end{bmatrix} \begin{bmatrix} 1 \\ 1 \end{bmatrix} = \begin{bmatrix} 3 & 4 \end{bmatrix} \begin{bmatrix} 1 \\ 1 \end{bmatrix} = 7$.
    
- $b_{12} = \langle \mathbf{u}_1, \mathbf{u}_2 \rangle = \begin{bmatrix} 1 & 1 \end{bmatrix} \begin{bmatrix} 2 & 1 \\ 1 & 3 \end{bmatrix} \begin{bmatrix} 1 \\ -1 \end{bmatrix} = \begin{bmatrix} 3 & 4 \end{bmatrix} \begin{bmatrix} 1 \\ -1 \end{bmatrix} = 3 - 4 = -1$.
    
- $b_{21} = b_{12} = -1$ (since the inner product is symmetric).
    
- $b_{22} = \langle \mathbf{u}_2, \mathbf{u}_2 \rangle = \begin{bmatrix} 1 & -1 \end{bmatrix} \begin{bmatrix} 2 & 1 \\ 1 & 3 \end{bmatrix} \begin{bmatrix} 1 \\ -1 \end{bmatrix} = \begin{bmatrix} 1 & -2 \end{bmatrix} \begin{bmatrix} 1 \\ -1 \end{bmatrix} = 1 + 2 = 3$.
    
    **Answer: The new matrix representation is $B = \begin{bmatrix} 7 & -1 \\ -1 & 3 \end{bmatrix}$.**
    
    _(Alternatively, you can compute $B = P^T A P$ where $P = \begin{bmatrix} 1 & 1 \\ 1 & -1 \end{bmatrix}$ is the transition matrix)._
    

---

### **Question 9: Advanced Functional Orthogonality**

Consider the vector space $C[0, \pi]$ of continuous functions on $[0, \pi]$ with the inner product $\langle f, g \rangle = \int_0^\pi f(x)g(x)dx$.

Find a constant $c$ such that the function $h(x) = \sin(x) + c\cos(x)$ is orthogonal to $g(x) = \cos(x)$.

**Solution:**

For $h(x)$ and $g(x)$ to be orthogonal, we must have $\langle h, g \rangle = 0$.

$\int_0^\pi (\sin(x) + c\cos(x))\cos(x) dx = 0$

$\int_0^\pi (\sin(x)\cos(x) + c\cos^2(x)) dx = 0$

Let's evaluate the two parts of the integral separately using trig identities:

1. $\int_0^\pi \sin(x)\cos(x) dx = \int_0^\pi \frac{1}{2}\sin(2x) dx = \left[ -\frac{1}{4}\cos(2x) \right]_0^\pi = -\frac{1}{4}(\cos(2\pi) - \cos(0)) = -\frac{1}{4}(1 - 1) = 0$.
    
2. $\int_0^\pi c\cos^2(x) dx = c \int_0^\pi \frac{1 + \cos(2x)}{2} dx = \frac{c}{2} \left[ x + \frac{1}{2}\sin(2x) \right]_0^\pi = \frac{c}{2} \left( (\pi + 0) - (0 + 0) \right) = \frac{c\pi}{2}$.
    
    Setting the sum to zero:
    
    $0 + \frac{c\pi}{2} = 0 \implies c = 0$.
    
    **Answer: $c = 0$.** _(This means $\sin(x)$ and $\cos(x)$ are already orthogonal on this interval!)_
    

---

### **Question 10: Gram-Schmidt Application using an Integral Inner Product**

On the space $P_2$, use the inner product defined by $\langle p, q \rangle = \int_0^1 p(x)q(x)dx$.

Given the basis $B = \{1, x\}$, use the theoretical principles of the Gram-Schmidt process to find a polynomial $q(x)$ of degree 1 that is exactly orthogonal to $p_1(x) = 1$. (Do not normalize).

**Solution:**

Let $v_1(x) = 1$ and $v_2(x) = x$. We want to find orthogonal vectors $u_1(x)$ and $u_2(x)$.

Step 1: Set $u_1(x) = v_1(x) = 1$.

Step 2: Calculate $u_2(x) = v_2(x) - \frac{\langle v_2, u_1 \rangle}{\langle u_1, u_1 \rangle} u_1(x)$.

We need two inner products:

- $\langle v_2, u_1 \rangle = \int_0^1 (x)(1) dx = \left[ \frac{x^2}{2} \right]_0^1 = \frac{1}{2}$.
    
- $\langle u_1, u_1 \rangle = \int_0^1 (1)(1) dx = \left[ x \right]_0^1 = 1$.
    
    Substitute these back into the formula:
    
    $u_2(x) = x - \frac{1/2}{1} (1) = x - \frac{1}{2}$.
    
    Therefore, $q(x) = x - \frac{1}{2}$ is orthogonal to $p_1(x) = 1$ under this inner product.
    
    _(Verification: $\int_0^1 (1)(x - 0.5) dx = [\frac{x^2}{2} - 0.5x]_0^1 = 0.5 - 0.5 = 0$.)_
    
    **Answer: $q(x) = x - \frac{1}{2}$.**