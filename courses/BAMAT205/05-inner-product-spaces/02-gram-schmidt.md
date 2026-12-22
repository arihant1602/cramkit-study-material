**Up:** [[Discrete Mathematics]]

# Regular Ass

Before we begin, recall the core formulas for the Gram-Schmidt process. Given a set of linearly independent vectors $\{v_1, v_2, \dots, v_n\}$, we first construct an orthogonal set $\{u_1, u_2, \dots, u_n\}$:

$$u_1 = v_1$$

$$u_k = v_k - \sum_{i=1}^{k-1} \frac{\langle v_k, u_i \rangle}{\langle u_i, u_i \rangle} u_i$$

Then, we normalize each vector to create the orthonormal set $\{e_1, e_2, \dots, e_n\}$:

$$e_k = \frac{u_k}{\|u_k\|}$$

---

### Question 1: Basic 2D Euclidean Space

Apply the Gram-Schmidt process to find an orthonormal basis for $\mathbb{R}^2$ starting with the basis vectors $v_1 = (3, 1)$ and $v_2 = (2, 2)$, using the standard dot product.

**Solution:**

**Step 1: Find the first orthogonal vector $u_1$.**

$$u_1 = v_1 = (3, 1)$$

**Step 2: Find the second orthogonal vector $u_2$.**

We project $v_2$ onto $u_1$ and subtract it from $v_2$:

$$u_2 = v_2 - \frac{\langle v_2, u_1 \rangle}{\langle u_1, u_1 \rangle} u_1$$

First, calculate the dot products:

$$\langle v_2, u_1 \rangle = (2)(3) + (2)(1) = 6 + 2 = 8$$

$$\langle u_1, u_1 \rangle = (3)^2 + (1)^2 = 9 + 1 = 10$$

Now, substitute these into the formula:

$$u_2 = (2, 2) - \frac{8}{10}(3, 1) = (2, 2) - \left(\frac{12}{5}, \frac{4}{5}\right) = \left(-\frac{2}{5}, \frac{6}{5}\right)$$

**Step 3: Normalize the orthogonal vectors.**

Find the magnitude of $u_1$:

$$\|u_1\| = \sqrt{10}$$

$$e_1 = \frac{1}{\sqrt{10}}(3, 1) = \left(\frac{3}{\sqrt{10}}, \frac{1}{\sqrt{10}}\right)$$

Find the magnitude of $u_2$:

$$\|u_2\| = \sqrt{\left(-\frac{2}{5}\right)^2 + \left(\frac{6}{5}\right)^2} = \sqrt{\frac{4}{25} + \frac{36}{25}} = \sqrt{\frac{40}{25}} = \frac{2\sqrt{10}}{5}$$

$$e_2 = \frac{5}{2\sqrt{10}} \left(-\frac{2}{5}, \frac{6}{5}\right) = \left(-\frac{1}{\sqrt{10}}, \frac{3}{\sqrt{10}}\right)$$

The orthonormal basis is $\left\{ \left(\frac{3}{\sqrt{10}}, \frac{1}{\sqrt{10}}\right), \left(-\frac{1}{\sqrt{10}}, \frac{3}{\sqrt{10}}\right) \right\}$.

---

### Question 2: 3D Euclidean Space

Let $W$ be a subspace of $\mathbb{R}^3$ spanned by $v_1 = (1, 1, 0)$, $v_2 = (1, 2, 1)$, and $v_3 = (0, 1, 2)$. Find an orthonormal basis for $W$.

**Solution:**

**Step 1: Set $u_1$.**

$$u_1 = (1, 1, 0)$$

**Step 2: Calculate $u_2$.**

$$\langle v_2, u_1 \rangle = (1)(1) + (2)(1) + (1)(0) = 3$$

$$\langle u_1, u_1 \rangle = 1^2 + 1^2 + 0^2 = 2$$

$$u_2 = (1, 2, 1) - \frac{3}{2}(1, 1, 0) = \left(-\frac{1}{2}, \frac{1}{2}, 1\right)$$

**Step 3: Calculate $u_3$.**

We need dot products involving $v_3$:

$$\langle v_3, u_1 \rangle = (0)(1) + (1)(1) + (2)(0) = 1$$

$$\langle v_3, u_2 \rangle = (0)\left(-\frac{1}{2}\right) + (1)\left(\frac{1}{2}\right) + (2)(1) = \frac{5}{2}$$

$$\langle u_2, u_2 \rangle = \left(-\frac{1}{2}\right)^2 + \left(\frac{1}{2}\right)^2 + 1^2 = \frac{1}{4} + \frac{1}{4} + 1 = \frac{3}{2}$$

Now apply the formula for $u_3$:

$$u_3 = v_3 - \frac{\langle v_3, u_1 \rangle}{\langle u_1, u_1 \rangle} u_1 - \frac{\langle v_3, u_2 \rangle}{\langle u_2, u_2 \rangle} u_2$$

$$u_3 = (0, 1, 2) - \frac{1}{2}(1, 1, 0) - \frac{5/2}{3/2}\left(-\frac{1}{2}, \frac{1}{2}, 1\right)$$

$$u_3 = (0, 1, 2) - \left(\frac{1}{2}, \frac{1}{2}, 0\right) - \frac{5}{3}\left(-\frac{1}{2}, \frac{1}{2}, 1\right)$$

$$u_3 = \left(-\frac{1}{2}, \frac{1}{2}, 2\right) - \left(-\frac{5}{6}, \frac{5}{6}, \frac{5}{3}\right) = \left(\frac{2}{6}, -\frac{2}{6}, \frac{1}{3}\right) = \left(\frac{1}{3}, -\frac{1}{3}, \frac{1}{3}\right)$$

**Step 4: Normalize.**

$$\|u_1\| = \sqrt{2} \implies e_1 = \left(\frac{1}{\sqrt{2}}, \frac{1}{\sqrt{2}}, 0\right)$$

$$\|u_2\| = \sqrt{\frac{3}{2}} \implies e_2 = \sqrt{\frac{2}{3}} \left(-\frac{1}{2}, \frac{1}{2}, 1\right) = \left(-\frac{1}{\sqrt{6}}, \frac{1}{\sqrt{6}}, \frac{2}{\sqrt{6}}\right)$$

$$\|u_3\| = \sqrt{\frac{1}{9} + \frac{1}{9} + \frac{1}{9}} = \frac{1}{\sqrt{3}} \implies e_3 = \sqrt{3} \left(\frac{1}{3}, -\frac{1}{3}, \frac{1}{3}\right) = \left(\frac{1}{\sqrt{3}}, -\frac{1}{\sqrt{3}}, \frac{1}{\sqrt{3}}\right)$$

---

### Question 3: 4D Space Subspace

Find an orthonormal basis for the subspace of $\mathbb{R}^4$ spanned by $v_1 = (1, 1, 0, 0)$, $v_2 = (0, 1, 1, 0)$, and $v_3 = (0, 0, 1, 1)$.

**Solution:**

**Step 1: First vector.**

$$u_1 = (1, 1, 0, 0)$$

**Step 2: Second vector.**

$$\langle v_2, u_1 \rangle = 1, \quad \langle u_1, u_1 \rangle = 2$$

$$u_2 = (0, 1, 1, 0) - \frac{1}{2}(1, 1, 0, 0) = \left(-\frac{1}{2}, \frac{1}{2}, 1, 0\right)$$

**Step 3: Third vector.**

$$\langle v_3, u_1 \rangle = 0$$

$$\langle v_3, u_2 \rangle = (0)\left(-\frac{1}{2}\right) + (0)\left(\frac{1}{2}\right) + (1)(1) + (1)(0) = 1$$

$$\langle u_2, u_2 \rangle = \frac{1}{4} + \frac{1}{4} + 1 = \frac{3}{2}$$

$$u_3 = (0, 0, 1, 1) - 0 - \frac{1}{3/2}\left(-\frac{1}{2}, \frac{1}{2}, 1, 0\right) = (0, 0, 1, 1) - \frac{2}{3}\left(-\frac{1}{2}, \frac{1}{2}, 1, 0\right)$$

$$u_3 = (0, 0, 1, 1) - \left(-\frac{1}{3}, \frac{1}{3}, \frac{2}{3}, 0\right) = \left(\frac{1}{3}, -\frac{1}{3}, \frac{1}{3}, 1\right)$$

**Step 4: Normalize.**

$$\|u_1\| = \sqrt{2} \implies e_1 = \left(\frac{1}{\sqrt{2}}, \frac{1}{\sqrt{2}}, 0, 0\right)$$

$$\|u_2\| = \sqrt{\frac{3}{2}} \implies e_2 = \left(-\frac{1}{\sqrt{6}}, \frac{1}{\sqrt{6}}, \frac{2}{\sqrt{6}}, 0\right)$$

$$\|u_3\| = \sqrt{\frac{1}{9} + \frac{1}{9} + \frac{1}{9} + 1} = \sqrt{\frac{12}{9}} = \frac{2\sqrt{3}}{3} \implies e_3 = \frac{3}{2\sqrt{3}}\left(\frac{1}{3}, -\frac{1}{3}, \frac{1}{3}, 1\right) = \left(\frac{1}{2\sqrt{3}}, -\frac{1}{2\sqrt{3}}, \frac{1}{2\sqrt{3}}, \frac{3}{2\sqrt{3}}\right)$$

---

### Question 4: Inner Product Space of Polynomials (Legendre)

Consider the vector space of polynomials of degree at most 2, denoted as $P_2$, with the inner product defined by $\langle p, q \rangle = \int_{-1}^1 p(x)q(x)dx$. Apply the Gram-Schmidt process to the standard basis $\{1, x, x^2\}$ to find an orthogonal basis. (Do not normalize).

**Solution:**

Let $v_1 = 1$, $v_2 = x$, $v_3 = x^2$.

**Step 1:**

$$u_1 = 1$$

**Step 2:**

Compute necessary integrals:

$$\langle v_2, u_1 \rangle = \int_{-1}^1 x \cdot 1 dx = \left[ \frac{x^2}{2} \right]_{-1}^1 = 0$$

Because the inner product is 0, $v_2$ is already orthogonal to $u_1$.

$$u_2 = x$$

**Step 3:**

$$\langle v_3, u_1 \rangle = \int_{-1}^1 x^2 \cdot 1 dx = \left[ \frac{x^3}{3} \right]_{-1}^1 = \frac{2}{3}$$

$$\langle u_1, u_1 \rangle = \int_{-1}^1 1 \cdot 1 dx = 2$$

$$\langle v_3, u_2 \rangle = \int_{-1}^1 x^2 \cdot x dx = \int_{-1}^1 x^3 dx = 0$$

Now, construct $u_3$:

$$u_3 = v_3 - \frac{\langle v_3, u_1 \rangle}{\langle u_1, u_1 \rangle} u_1 - \frac{\langle v_3, u_2 \rangle}{\langle u_2, u_2 \rangle} u_2$$

$$u_3 = x^2 - \frac{2/3}{2}(1) - 0 = x^2 - \frac{1}{3}$$

The orthogonal basis is $\left\{ 1, x, x^2 - \frac{1}{3} \right\}$.

---

### Question 5: Polynomials Over a Different Interval

Using $P_2$ with the inner product $\langle p, q \rangle = \int_{0}^1 p(x)q(x)dx$, find an orthogonal basis starting from $\{1, x, x^2\}$.

**Solution:**

Let $v_1 = 1$, $v_2 = x$, $v_3 = x^2$.

**Step 1:**

$$u_1 = 1$$

**Step 2:**

$$\langle v_2, u_1 \rangle = \int_{0}^1 x dx = \frac{1}{2}$$

$$\langle u_1, u_1 \rangle = \int_{0}^1 1 dx = 1$$

$$u_2 = x - \frac{1/2}{1}(1) = x - \frac{1}{2}$$

**Step 3:**

$$\langle v_3, u_1 \rangle = \int_{0}^1 x^2 dx = \frac{1}{3}$$

$$\langle v_3, u_2 \rangle = \int_{0}^1 x^2\left(x - \frac{1}{2}\right) dx = \int_{0}^1 \left(x^3 - \frac{1}{2}x^2\right) dx = \frac{1}{4} - \frac{1}{6} = \frac{1}{12}$$

$$\langle u_2, u_2 \rangle = \int_{0}^1 \left(x - \frac{1}{2}\right)^2 dx = \int_{0}^1 \left(x^2 - x + \frac{1}{4}\right) dx = \frac{1}{3} - \frac{1}{2} + \frac{1}{4} = \frac{1}{12}$$

Construct $u_3$:

$$u_3 = x^2 - \frac{1/3}{1}(1) - \frac{1/12}{1/12}\left(x - \frac{1}{2}\right) = x^2 - \frac{1}{3} - \left(x - \frac{1}{2}\right) = x^2 - x + \frac{1}{6}$$

The orthogonal basis is $\left\{ 1, x - \frac{1}{2}, x^2 - x + \frac{1}{6} \right\}$.

---

### Question 6: Inner Product Space of Matrices

Consider the space of $2 \times 2$ real matrices with the Frobenius inner product defined by $\langle A, B \rangle = \text{tr}(B^T A)$. Find an orthogonal basis for the subspace spanned by:

$$V_1 = \begin{bmatrix} 1 & 1 \\ 1 & 1 \end{bmatrix}, \quad V_2 = \begin{bmatrix} 1 & 1 \\ 0 & 0 \end{bmatrix}, \quad V_3 = \begin{bmatrix} 0 & 1 \\ 1 & 0 \end{bmatrix}$$

**Solution:**

Note that the Frobenius inner product is equivalent to the dot product of the matrices treated as 4D vectors.

**Step 1:**

$$U_1 = V_1 = \begin{bmatrix} 1 & 1 \\ 1 & 1 \end{bmatrix}$$

**Step 2:**

$$\langle V_2, U_1 \rangle = (1)(1) + (1)(1) + (0)(1) + (0)(1) = 2$$

$$\langle U_1, U_1 \rangle = 1^2 + 1^2 + 1^2 + 1^2 = 4$$

$$U_2 = \begin{bmatrix} 1 & 1 \\ 0 & 0 \end{bmatrix} - \frac{2}{4} \begin{bmatrix} 1 & 1 \\ 1 & 1 \end{bmatrix} = \begin{bmatrix} 1 & 1 \\ 0 & 0 \end{bmatrix} - \begin{bmatrix} 1/2 & 1/2 \\ 1/2 & 1/2 \end{bmatrix} = \begin{bmatrix} 1/2 & 1/2 \\ -1/2 & -1/2 \end{bmatrix}$$

**Step 3:**

$$\langle V_3, U_1 \rangle = (0)(1) + (1)(1) + (1)(1) + (0)(1) = 2$$

$$\langle V_3, U_2 \rangle = (0)(1/2) + (1)(1/2) + (1)(-1/2) + (0)(-1/2) = 0$$

Because $V_3$ is already orthogonal to $U_2$, we only subtract the projection onto $U_1$:

$$U_3 = V_3 - \frac{2}{4}U_1 = \begin{bmatrix} 0 & 1 \\ 1 & 0 \end{bmatrix} - \begin{bmatrix} 1/2 & 1/2 \\ 1/2 & 1/2 \end{bmatrix} = \begin{bmatrix} -1/2 & 1/2 \\ 1/2 & -1/2 \end{bmatrix}$$

The orthogonal basis is $\left\{ \begin{bmatrix} 1 & 1 \\ 1 & 1 \end{bmatrix}, \begin{bmatrix} 1/2 & 1/2 \\ -1/2 & -1/2 \end{bmatrix}, \begin{bmatrix} -1/2 & 1/2 \\ 1/2 & -1/2 \end{bmatrix} \right\}$.

---

### Question 7: Non-Standard Inner Product in $\mathbb{R}^2$

Let $\mathbb{R}^2$ have the inner product defined by $\langle x, y \rangle = x_1y_1 + 2x_2y_2$. Apply Gram-Schmidt to the basis $v_1 = (1, 1)$ and $v_2 = (1, -1)$ to find an orthonormal basis.

**Solution:**

**Step 1:**

$$u_1 = (1, 1)$$

**Step 2:**

Calculate inner products using the custom formula:

$$\langle v_2, u_1 \rangle = (1)(1) + 2(-1)(1) = 1 - 2 = -1$$

$$\langle u_1, u_1 \rangle = (1)(1) + 2(1)(1) = 1 + 2 = 3$$

$$u_2 = (1, -1) - \frac{-1}{3}(1, 1) = (1, -1) + \left(\frac{1}{3}, \frac{1}{3}\right) = \left(\frac{4}{3}, -\frac{2}{3}\right)$$

**Step 3:** Normalize using the custom norm $\|v\| = \sqrt{\langle v, v \rangle}$.

$$\|u_1\| = \sqrt{3} \implies e_1 = \left(\frac{1}{\sqrt{3}}, \frac{1}{\sqrt{3}}\right)$$

$$\|u_2\|^2 = \left(\frac{4}{3}\right)^2 + 2\left(-\frac{2}{3}\right)^2 = \frac{16}{9} + 2\left(\frac{4}{9}\right) = \frac{24}{9} = \frac{8}{3}$$

$$\|u_2\| = \sqrt{\frac{8}{3}} = \frac{2\sqrt{2}}{\sqrt{3}}$$

$$e_2 = \frac{\sqrt{3}}{2\sqrt{2}}\left(\frac{4}{3}, -\frac{2}{3}\right) = \left(\frac{4\sqrt{3}}{6\sqrt{2}}, -\frac{2\sqrt{3}}{6\sqrt{2}}\right) = \left(\frac{\sqrt{6}}{3}, -\frac{\sqrt{6}}{6}\right)$$

---

### Question 8: QR Decomposition

Use the Gram-Schmidt process to find the QR decomposition of the matrix $A = \begin{bmatrix} 1 & 1 \\ 2 & 1 \\ 2 & 1 \end{bmatrix}$.

**Solution:**

Let the columns of $A$ be $v_1 = (1, 2, 2)^T$ and $v_2 = (1, 1, 1)^T$. The columns of $Q$ are the orthonormal vectors $e_1, e_2$.

**Step 1: Process $v_1$.**

$$u_1 = (1, 2, 2)^T$$

$$\|u_1\| = \sqrt{1^2 + 2^2 + 2^2} = \sqrt{9} = 3$$

$$e_1 = \left(\frac{1}{3}, \frac{2}{3}, \frac{2}{3}\right)^T$$

**Step 2: Process $v_2$.**

$$\langle v_2, e_1 \rangle = (1)\left(\frac{1}{3}\right) + (1)\left(\frac{2}{3}\right) + (1)\left(\frac{2}{3}\right) = \frac{5}{3}$$

$$u_2 = v_2 - \langle v_2, e_1 \rangle e_1 = \begin{bmatrix} 1 \\ 1 \\ 1 \end{bmatrix} - \frac{5}{3} \begin{bmatrix} 1/3 \\ 2/3 \\ 2/3 \end{bmatrix} = \begin{bmatrix} 1 \\ 1 \\ 1 \end{bmatrix} - \begin{bmatrix} 5/9 \\ 10/9 \\ 10/9 \end{bmatrix} = \begin{bmatrix} 4/9 \\ -1/9 \\ -1/9 \end{bmatrix}$$

$$\|u_2\| = \sqrt{\left(\frac{4}{9}\right)^2 + \left(-\frac{1}{9}\right)^2 + \left(-\frac{1}{9}\right)^2} = \sqrt{\frac{16 + 1 + 1}{81}} = \frac{\sqrt{18}}{9} = \frac{3\sqrt{2}}{9} = \frac{\sqrt{2}}{3}$$

$$e_2 = \frac{3}{\sqrt{2}} \begin{bmatrix} 4/9 \\ -1/9 \\ -1/9 \end{bmatrix} = \begin{bmatrix} 2\sqrt{2}/3 \\ -\sqrt{2}/6 \\ -\sqrt{2}/6 \end{bmatrix}$$

**Step 3: Construct Matrices.**

$Q$ is formed by $e_1$ and $e_2$:

$$Q = \begin{bmatrix} 1/3 & 2\sqrt{2}/3 \\ 2/3 & -\sqrt{2}/6 \\ 2/3 & -\sqrt{2}/6 \end{bmatrix}$$

$R$ is the upper triangular matrix with entries $R_{ij} = \langle v_j, e_i \rangle$:

$$R = \begin{bmatrix} \langle v_1, e_1 \rangle & \langle v_2, e_1 \rangle \\ 0 & \langle v_2, e_2 \rangle \end{bmatrix} = \begin{bmatrix} \|u_1\| & \langle v_2, e_1 \rangle \\ 0 & \|u_2\| \end{bmatrix} = \begin{bmatrix} 3 & 5/3 \\ 0 & \sqrt{2}/3 \end{bmatrix}$$

---

### Question 9: Complex Inner Product Space ($\mathbb{C}^2$)

Consider the complex vector space $\mathbb{C}^2$ with the standard complex inner product $\langle x, y \rangle = x_1 \overline{y}_1 + x_2 \overline{y}_2$. Find an orthonormal basis starting from $v_1 = (1, i)$ and $v_2 = (1, 0)$.

**Solution:**

**Step 1: First vector.**

$$u_1 = v_1 = (1, i)$$

$$\|u_1\|^2 = \langle u_1, u_1 \rangle = (1)(\overline{1}) + (i)(\overline{i}) = 1(1) + (i)(-i) = 1 - i^2 = 2$$

$$e_1 = \frac{1}{\sqrt{2}}(1, i) = \left(\frac{1}{\sqrt{2}}, \frac{i}{\sqrt{2}}\right)$$

**Step 2: Second vector.**

We calculate the projection using the unnormalized $u_1$:

$$\langle v_2, u_1 \rangle = (1)(\overline{1}) + (0)(\overline{i}) = 1$$

$$u_2 = v_2 - \frac{\langle v_2, u_1 \rangle}{\langle u_1, u_1 \rangle} u_1 = (1, 0) - \frac{1}{2}(1, i) = \left(\frac{1}{2}, -\frac{i}{2}\right)$$

Normalize $u_2$:

$$\|u_2\|^2 = \left(\frac{1}{2}\right)\left(\frac{1}{2}\right) + \left(-\frac{i}{2}\right)\left(\frac{i}{2}\right) = \frac{1}{4} - \frac{i^2}{4} = \frac{1}{4} + \frac{1}{4} = \frac{1}{2}$$

$$\|u_2\| = \frac{1}{\sqrt{2}}$$

$$e_2 = \sqrt{2}\left(\frac{1}{2}, -\frac{i}{2}\right) = \left(\frac{1}{\sqrt{2}}, -\frac{i}{\sqrt{2}}\right)$$

The orthonormal basis is $\left\{ \left(\frac{1}{\sqrt{2}}, \frac{i}{\sqrt{2}}\right), \left(\frac{1}{\sqrt{2}}, -\frac{i}{\sqrt{2}}\right) \right\}$.

---

### Question 10: Dependent Vectors Edge Case

What happens if you apply the Gram-Schmidt process to a set of linearly dependent vectors? Demonstrate this using $v_1 = (1, 1)$, $v_2 = (2, 2)$, and $v_3 = (0, 1)$ in $\mathbb{R}^2$.

**Solution:**

The Gram-Schmidt process requires linearly independent vectors to form a basis. If a vector is a linear combination of previous vectors, its orthogonal projection will cancel it out completely, resulting in the zero vector.

**Step 1:**

$$u_1 = v_1 = (1, 1)$$

**Step 2:**

$$\langle v_2, u_1 \rangle = (2)(1) + (2)(1) = 4$$

$$\langle u_1, u_1 \rangle = 1^2 + 1^2 = 2$$

$$u_2 = v_2 - \frac{4}{2}(1, 1) = (2, 2) - 2(1, 1) = (0, 0)$$

**Analysis:**

Because $v_2 = 2v_1$, it contributes no new dimension to the span. The algorithm yields $u_2 = (0, 0)$. You cannot normalize the zero vector. In practice, if you encounter a zero vector during Gram-Schmidt, you discard it and move to the next vector in your set ($v_3$) to continue building the orthogonal basis for the span of the original set.

Let's do that with $v_3$:

$$u_2' = v_3 - \frac{\langle v_3, u_1 \rangle}{\langle u_1, u_1 \rangle} u_1 = (0, 1) - \frac{1}{2}(1, 1) = \left(-\frac{1}{2}, \frac{1}{2}\right)$$

Normalizing $u_1$ and $u_2'$ will successfully give you the orthonormal basis for $\mathbb{R}^2$.


---
# Fancy Ass

### **Question 1**

Find an orthonormal basis for the solution space of the homogeneous system:

$$x_1 + x_2 + x_4 = 0$$

$$2x_1 + x_2 - x_3 + x_4 = 0$$

**Solution:**

$$\begin{bmatrix} 1 & 1 & 0 & 1 & 0 \\ 2 & 1 & -1 & 1 & 0 \end{bmatrix} \xrightarrow{G.J.E} \begin{bmatrix} 1 & 0 & -1 & 0 & 0 \\ 0 & 1 & 1 & 1 & 0 \end{bmatrix}$$

$$\implies \begin{bmatrix} x_1 \\ x_2 \\ x_3 \\ x_4 \end{bmatrix} = \begin{bmatrix} s \\ -s - t \\ s \\ t \end{bmatrix} = s \begin{bmatrix} 1 \\ -1 \\ 1 \\ 0 \end{bmatrix} + t \begin{bmatrix} 0 \\ -1 \\ 0 \\ 1 \end{bmatrix}$$

Thus one basis for the solution space is $B = \{u_1, u_2\} = \{(1, -1, 1, 0), (0, -1, 0, 1)\}$.

$$v_1 = u_1 = (1, -1, 1, 0)$$

$$v_2 = u_2 - \frac{\langle u_2, v_1 \rangle}{\langle v_1, v_1 \rangle} v_1 = (0, -1, 0, 1) - \frac{1}{3}(1, -1, 1, 0) = \left(-\frac{1}{3}, -\frac{2}{3}, -\frac{1}{3}, 1\right)$$

$$\implies B' = \left\{ (1, -1, 1, 0), \left(-\frac{1}{3}, -\frac{2}{3}, -\frac{1}{3}, 1\right) \right\} \quad \text{(orthogonal basis)}$$

$$\implies B'' = \left\{ \left(\frac{1}{\sqrt{3}}, \frac{-1}{\sqrt{3}}, \frac{1}{\sqrt{3}}, 0\right), \left(\frac{-1}{\sqrt{15}}, \frac{-2}{\sqrt{15}}, \frac{-1}{\sqrt{15}}, \frac{3}{\sqrt{15}}\right) \right\} \quad \text{(orthonormal basis)}$$

---

### **Question 2**

Find an orthonormal basis for the solution space of the homogeneous system:

$$x_1 - x_2 + x_3 + 2x_4 = 0$$

$$x_1 + x_2 + 3x_3 = 0$$

**Solution:**

$$\begin{bmatrix} 1 & -1 & 1 & 2 & 0 \\ 1 & 1 & 3 & 0 & 0 \end{bmatrix} \xrightarrow{G.J.E} \begin{bmatrix} 1 & 0 & 2 & 1 & 0 \\ 0 & 1 & 1 & -1 & 0 \end{bmatrix}$$

$$\implies \begin{bmatrix} x_1 \\ x_2 \\ x_3 \\ x_4 \end{bmatrix} = \begin{bmatrix} -2s - t \\ -s + t \\ s \\ t \end{bmatrix} = s \begin{bmatrix} -2 \\ -1 \\ 1 \\ 0 \end{bmatrix} + t \begin{bmatrix} -1 \\ 1 \\ 0 \\ 1 \end{bmatrix}$$

Thus one basis for the solution space is $B = \{u_1, u_2\} = \{(-2, -1, 1, 0), (-1, 1, 0, 1)\}$.

$$v_1 = u_1 = (-2, -1, 1, 0)$$

$$v_2 = u_2 - \frac{\langle u_2, v_1 \rangle}{\langle v_1, v_1 \rangle} v_1 = (-1, 1, 0, 1) - \frac{1}{6}(-2, -1, 1, 0) = \left(-\frac{4}{6}, \frac{7}{6}, -\frac{1}{6}, 1\right)$$

$$\implies B' = \left\{ (-2, -1, 1, 0), \left(-\frac{2}{3}, \frac{7}{6}, -\frac{1}{6}, 1\right) \right\} \quad \text{(orthogonal basis)}$$

$$\implies B'' = \left\{ \left(\frac{-2}{\sqrt{6}}, \frac{-1}{\sqrt{6}}, \frac{1}{\sqrt{6}}, 0\right), \left(\frac{-4}{\sqrt{102}}, \frac{7}{\sqrt{102}}, \frac{-1}{\sqrt{102}}, \frac{6}{\sqrt{102}}\right) \right\} \quad \text{(orthonormal basis)}$$

---

### **Question 3**

Find an orthonormal basis for the solution space of the homogeneous system:

$$x_1 + x_2 + 3x_4 = 0$$

$$x_1 - x_2 + 2x_3 + x_4 = 0$$

**Solution:**

$$\begin{bmatrix} 1 & 1 & 0 & 3 & 0 \\ 1 & -1 & 2 & 1 & 0 \end{bmatrix} \xrightarrow{G.J.E} \begin{bmatrix} 1 & 0 & 1 & 2 & 0 \\ 0 & 1 & -1 & 1 & 0 \end{bmatrix}$$

$$\implies \begin{bmatrix} x_1 \\ x_2 \\ x_3 \\ x_4 \end{bmatrix} = \begin{bmatrix} -s - 2t \\ s - t \\ s \\ t \end{bmatrix} = s \begin{bmatrix} -1 \\ 1 \\ 1 \\ 0 \end{bmatrix} + t \begin{bmatrix} -2 \\ -1 \\ 0 \\ 1 \end{bmatrix}$$

Thus one basis for the solution space is $B = \{u_1, u_2\} = \{(-1, 1, 1, 0), (-2, -1, 0, 1)\}$.

$$v_1 = u_1 = (-1, 1, 1, 0)$$

$$v_2 = u_2 - \frac{\langle u_2, v_1 \rangle}{\langle v_1, v_1 \rangle} v_1 = (-2, -1, 0, 1) - \frac{1}{3}(-1, 1, 1, 0) = \left(-\frac{5}{3}, -\frac{4}{3}, -\frac{1}{3}, 1\right)$$

$$\implies B' = \left\{ (-1, 1, 1, 0), \left(-\frac{5}{3}, -\frac{4}{3}, -\frac{1}{3}, 1\right) \right\} \quad \text{(orthogonal basis)}$$

$$\implies B'' = \left\{ \left(\frac{-1}{\sqrt{3}}, \frac{1}{\sqrt{3}}, \frac{1}{\sqrt{3}}, 0\right), \left(\frac{-5}{\sqrt{51}}, \frac{-4}{\sqrt{51}}, \frac{-1}{\sqrt{51}}, \frac{3}{\sqrt{51}}\right) \right\} \quad \text{(orthonormal basis)}$$

---

### **Question 4**

Find an orthonormal basis for the solution space of the homogeneous system:

$$x_1 + x_2 + x_3 + 4x_4 = 0$$

$$x_1 - x_2 - 3x_3 + 2x_4 = 0$$

**Solution:**

$$\begin{bmatrix} 1 & 1 & 1 & 4 & 0 \\ 1 & -1 & -3 & 2 & 0 \end{bmatrix} \xrightarrow{G.J.E} \begin{bmatrix} 1 & 0 & -1 & 3 & 0 \\ 0 & 1 & 2 & 1 & 0 \end{bmatrix}$$

$$\implies \begin{bmatrix} x_1 \\ x_2 \\ x_3 \\ x_4 \end{bmatrix} = \begin{bmatrix} s - 3t \\ -2s - t \\ s \\ t \end{bmatrix} = s \begin{bmatrix} 1 \\ -2 \\ 1 \\ 0 \end{bmatrix} + t \begin{bmatrix} -3 \\ -1 \\ 0 \\ 1 \end{bmatrix}$$

Thus one basis for the solution space is $B = \{u_1, u_2\} = \{(1, -2, 1, 0), (-3, -1, 0, 1)\}$.

$$v_1 = u_1 = (1, -2, 1, 0)$$

$$v_2 = u_2 - \frac{\langle u_2, v_1 \rangle}{\langle v_1, v_1 \rangle} v_1 = (-3, -1, 0, 1) - \frac{-1}{6}(1, -2, 1, 0) = \left(-\frac{17}{6}, -\frac{8}{6}, \frac{1}{6}, 1\right)$$

$$\implies B' = \left\{ (1, -2, 1, 0), \left(-\frac{17}{6}, -\frac{4}{3}, \frac{1}{6}, 1\right) \right\} \quad \text{(orthogonal basis)}$$

$$\implies B'' = \left\{ \left(\frac{1}{\sqrt{6}}, \frac{-2}{\sqrt{6}}, \frac{1}{\sqrt{6}}, 0\right), \left(\frac{-17}{\sqrt{390}}, \frac{-8}{\sqrt{390}}, \frac{1}{\sqrt{390}}, \frac{6}{\sqrt{390}}\right) \right\} \quad \text{(orthonormal basis)}$$

---

### **Question 5**

Find an orthonormal basis for the solution space of the homogeneous system:

$$x_1 + x_2 + 2x_3 + x_4 = 0$$

$$x_1 - x_2 - 5x_4 = 0$$

**Solution:**

$$\begin{bmatrix} 1 & 1 & 2 & 1 & 0 \\ 1 & -1 & 0 & -5 & 0 \end{bmatrix} \xrightarrow{G.J.E} \begin{bmatrix} 1 & 0 & 1 & -2 & 0 \\ 0 & 1 & 1 & 3 & 0 \end{bmatrix}$$

$$\implies \begin{bmatrix} x_1 \\ x_2 \\ x_3 \\ x_4 \end{bmatrix} = \begin{bmatrix} -s + 2t \\ -s - 3t \\ s \\ t \end{bmatrix} = s \begin{bmatrix} -1 \\ -1 \\ 1 \\ 0 \end{bmatrix} + t \begin{bmatrix} 2 \\ -3 \\ 0 \\ 1 \end{bmatrix}$$

Thus one basis for the solution space is $B = \{u_1, u_2\} = \{(-1, -1, 1, 0), (2, -3, 0, 1)\}$.

$$v_1 = u_1 = (-1, -1, 1, 0)$$

$$v_2 = u_2 - \frac{\langle u_2, v_1 \rangle}{\langle v_1, v_1 \rangle} v_1 = (2, -3, 0, 1) - \frac{1}{3}(-1, -1, 1, 0) = \left(\frac{7}{3}, -\frac{8}{3}, -\frac{1}{3}, 1\right)$$

$$\implies B' = \left\{ (-1, -1, 1, 0), \left(\frac{7}{3}, -\frac{8}{3}, -\frac{1}{3}, 1\right) \right\} \quad \text{(orthogonal basis)}$$

$$\implies B'' = \left\{ \left(\frac{-1}{\sqrt{3}}, \frac{-1}{\sqrt{3}}, \frac{1}{\sqrt{3}}, 0\right), \left(\frac{7}{\sqrt{123}}, \frac{-8}{\sqrt{123}}, \frac{-1}{\sqrt{123}}, \frac{3}{\sqrt{123}}\right) \right\} \quad \text{(orthonormal basis)}$$

---

### **Question 6**

Find an orthonormal basis for the solution space of the homogeneous system:

$$x_1 + x_2 + 3x_3 - x_4 = 0$$

$$x_1 - x_2 + 3x_3 + 3x_4 = 0$$

**Solution:**

$$\begin{bmatrix} 1 & 1 & 3 & -1 & 0 \\ 1 & -1 & 3 & 3 & 0 \end{bmatrix} \xrightarrow{G.J.E} \begin{bmatrix} 1 & 0 & 3 & 1 & 0 \\ 0 & 1 & 0 & -2 & 0 \end{bmatrix}$$

$$\implies \begin{bmatrix} x_1 \\ x_2 \\ x_3 \\ x_4 \end{bmatrix} = \begin{bmatrix} -3s - t \\ 2t \\ s \\ t \end{bmatrix} = s \begin{bmatrix} -3 \\ 0 \\ 1 \\ 0 \end{bmatrix} + t \begin{bmatrix} -1 \\ 2 \\ 0 \\ 1 \end{bmatrix}$$

Thus one basis for the solution space is $B = \{u_1, u_2\} = \{(-3, 0, 1, 0), (-1, 2, 0, 1)\}$.

$$v_1 = u_1 = (-3, 0, 1, 0)$$

$$v_2 = u_2 - \frac{\langle u_2, v_1 \rangle}{\langle v_1, v_1 \rangle} v_1 = (-1, 2, 0, 1) - \frac{3}{10}(-3, 0, 1, 0) = \left(-\frac{1}{10}, 2, -\frac{3}{10}, 1\right)$$

$$\implies B' = \left\{ (-3, 0, 1, 0), \left(-\frac{1}{10}, 2, -\frac{3}{10}, 1\right) \right\} \quad \text{(orthogonal basis)}$$

$$\implies B'' = \left\{ \left(\frac{-3}{\sqrt{10}}, 0, \frac{1}{\sqrt{10}}, 0\right), \left(\frac{-1}{\sqrt{510}}, \frac{20}{\sqrt{510}}, \frac{-3}{\sqrt{510}}, \frac{10}{\sqrt{510}}\right) \right\} \quad \text{(orthonormal basis)}$$

---

### **Question 7**

Find an orthonormal basis for the solution space of the homogeneous system:

$$x_1 + x_2 - x_3 + 3x_4 = 0$$

$$x_1 - x_2 - 3x_3 - 3x_4 = 0$$

**Solution:**

$$\begin{bmatrix} 1 & 1 & -1 & 3 & 0 \\ 1 & -1 & -3 & -3 & 0 \end{bmatrix} \xrightarrow{G.J.E} \begin{bmatrix} 1 & 0 & -2 & 0 & 0 \\ 0 & 1 & 1 & 3 & 0 \end{bmatrix}$$

$$\implies \begin{bmatrix} x_1 \\ x_2 \\ x_3 \\ x_4 \end{bmatrix} = \begin{bmatrix} 2s \\ -s - 3t \\ s \\ t \end{bmatrix} = s \begin{bmatrix} 2 \\ -1 \\ 1 \\ 0 \end{bmatrix} + t \begin{bmatrix} 0 \\ -3 \\ 0 \\ 1 \end{bmatrix}$$

Thus one basis for the solution space is $B = \{u_1, u_2\} = \{(2, -1, 1, 0), (0, -3, 0, 1)\}$.

$$v_1 = u_1 = (2, -1, 1, 0)$$

$$v_2 = u_2 - \frac{\langle u_2, v_1 \rangle}{\langle v_1, v_1 \rangle} v_1 = (0, -3, 0, 1) - \frac{3}{6}(2, -1, 1, 0) = \left(-1, -\frac{5}{2}, -\frac{1}{2}, 1\right)$$

$$\implies B' = \left\{ (2, -1, 1, 0), \left(-1, -\frac{5}{2}, -\frac{1}{2}, 1\right) \right\} \quad \text{(orthogonal basis)}$$

$$\implies B'' = \left\{ \left(\frac{2}{\sqrt{6}}, \frac{-1}{\sqrt{6}}, \frac{1}{\sqrt{6}}, 0\right), \left(\frac{-2}{\sqrt{34}}, \frac{-5}{\sqrt{34}}, \frac{-1}{\sqrt{34}}, \frac{2}{\sqrt{34}}\right) \right\} \quad \text{(orthonormal basis)}$$

---

### **Question 8**

Find an orthonormal basis for the solution space of the homogeneous system:

$$x_1 + x_2 + 4x_3 - 2x_4 = 0$$

$$x_1 - x_2 = 0$$

**Solution:**

$$\begin{bmatrix} 1 & 1 & 4 & -2 & 0 \\ 1 & -1 & 0 & 0 & 0 \end{bmatrix} \xrightarrow{G.J.E} \begin{bmatrix} 1 & 0 & 2 & -1 & 0 \\ 0 & 1 & 2 & -1 & 0 \end{bmatrix}$$

$$\implies \begin{bmatrix} x_1 \\ x_2 \\ x_3 \\ x_4 \end{bmatrix} = \begin{bmatrix} -2s + t \\ -2s + t \\ s \\ t \end{bmatrix} = s \begin{bmatrix} -2 \\ -2 \\ 1 \\ 0 \end{bmatrix} + t \begin{bmatrix} 1 \\ 1 \\ 0 \\ 1 \end{bmatrix}$$

Thus one basis for the solution space is $B = \{u_1, u_2\} = \{(-2, -2, 1, 0), (1, 1, 0, 1)\}$.

$$v_1 = u_1 = (-2, -2, 1, 0)$$

$$v_2 = u_2 - \frac{\langle u_2, v_1 \rangle}{\langle v_1, v_1 \rangle} v_1 = (1, 1, 0, 1) - \frac{-4}{9}(-2, -2, 1, 0) = \left(\frac{1}{9}, \frac{1}{9}, \frac{4}{9}, 1\right)$$

$$\implies B' = \left\{ (-2, -2, 1, 0), \left(\frac{1}{9}, \frac{1}{9}, \frac{4}{9}, 1\right) \right\} \quad \text{(orthogonal basis)}$$

$$\implies B'' = \left\{ \left(\frac{-2}{3}, \frac{-2}{3}, \frac{1}{3}, 0\right), \left(\frac{1}{\sqrt{99}}, \frac{1}{\sqrt{99}}, \frac{4}{\sqrt{99}}, \frac{9}{\sqrt{99}}\right) \right\} \quad \text{(orthonormal basis)}$$

---

### **Question 9**

Find an orthonormal basis for the solution space of the homogeneous system:

$$x_1 + x_2 + x_3 + 2x_4 = 0$$

$$x_1 - x_2 + x_3 = 0$$

**Solution:**

$$\begin{bmatrix} 1 & 1 & 1 & 2 & 0 \\ 1 & -1 & 1 & 0 & 0 \end{bmatrix} \xrightarrow{G.J.E} \begin{bmatrix} 1 & 0 & 1 & 1 & 0 \\ 0 & 1 & 0 & 1 & 0 \end{bmatrix}$$

$$\implies \begin{bmatrix} x_1 \\ x_2 \\ x_3 \\ x_4 \end{bmatrix} = \begin{bmatrix} -s - t \\ -t \\ s \\ t \end{bmatrix} = s \begin{bmatrix} -1 \\ 0 \\ 1 \\ 0 \end{bmatrix} + t \begin{bmatrix} -1 \\ -1 \\ 0 \\ 1 \end{bmatrix}$$

Thus one basis for the solution space is $B = \{u_1, u_2\} = \{(-1, 0, 1, 0), (-1, -1, 0, 1)\}$.

$$v_1 = u_1 = (-1, 0, 1, 0)$$

$$v_2 = u_2 - \frac{\langle u_2, v_1 \rangle}{\langle v_1, v_1 \rangle} v_1 = (-1, -1, 0, 1) - \frac{1}{2}(-1, 0, 1, 0) = \left(-\frac{1}{2}, -1, -\frac{1}{2}, 1\right)$$

$$\implies B' = \left\{ (-1, 0, 1, 0), \left(-\frac{1}{2}, -1, -\frac{1}{2}, 1\right) \right\} \quad \text{(orthogonal basis)}$$

$$\implies B'' = \left\{ \left(\frac{-1}{\sqrt{2}}, 0, \frac{1}{\sqrt{2}}, 0\right), \left(\frac{-1}{\sqrt{10}}, \frac{-2}{\sqrt{10}}, \frac{-1}{\sqrt{10}}, \frac{2}{\sqrt{10}}\right) \right\} \quad \text{(orthonormal basis)}$$

---

### **Question 10**

Find an orthonormal basis for the solution space of the homogeneous system:

$$x_1 + x_2 + x_3 + 4x_4 = 0$$

$$x_1 - x_2 - x_3 = 0$$

**Solution:**

$$\begin{bmatrix} 1 & 1 & 1 & 4 & 0 \\ 1 & -1 & -1 & 0 & 0 \end{bmatrix} \xrightarrow{G.J.E} \begin{bmatrix} 1 & 0 & 0 & 2 & 0 \\ 0 & 1 & 1 & 2 & 0 \end{bmatrix}$$

$$\implies \begin{bmatrix} x_1 \\ x_2 \\ x_3 \\ x_4 \end{bmatrix} = \begin{bmatrix} -2t \\ -s - 2t \\ s \\ t \end{bmatrix} = s \begin{bmatrix} 0 \\ -1 \\ 1 \\ 0 \end{bmatrix} + t \begin{bmatrix} -2 \\ -2 \\ 0 \\ 1 \end{bmatrix}$$

Thus one basis for the solution space is $B = \{u_1, u_2\} = \{(0, -1, 1, 0), (-2, -2, 0, 1)\}$.

$$v_1 = u_1 = (0, -1, 1, 0)$$

$$v_2 = u_2 - \frac{\langle u_2, v_1 \rangle}{\langle v_1, v_1 \rangle} v_1 = (-2, -2, 0, 1) - \frac{2}{2}(0, -1, 1, 0) = (-2, -1, -1, 1)$$

$$\implies B' = \left\{ (0, -1, 1, 0), (-2, -1, -1, 1) \right\} \quad \text{(orthogonal basis)}$$

$$\implies B'' = \left\{ \left(0, \frac{-1}{\sqrt{2}}, \frac{1}{\sqrt{2}}, 0\right), \left(\frac{-2}{\sqrt{7}}, \frac{-1}{\sqrt{7}}, \frac{-1}{\sqrt{7}}, \frac{1}{\sqrt{7}}\right) \right\} \quad \text{(orthonormal basis)}$$


