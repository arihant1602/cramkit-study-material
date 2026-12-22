---
title: "Linear Operators and Matrix Algebra"
summary: "Linear operators, their matrices, products, adjoint, transpose, trace, determinant, inverse and functions of operators, with worked calculations."
---

# Linear Operators and Matrix Algebra

An **operator** is a rule that turns a state into another state. In quantum mechanics, observables and time evolution are operators.

$A$ is **linear** if

$$A(a\lvert u\rangle+b\lvert v\rangle) = aA\lvert u\rangle+bA\lvert v\rangle$$

So knowing what $A$ does to the basis vectors tells you what it does to everything.

| Operator | Linear? |
| :--- | :---: |
| $d/dx$ | Yes |
| Multiply by $x$ | Yes |
| $f\mapsto f^2$ | No |
| Add a constant vector | No |
| Complex conjugation | No (antilinear) |

---

## 1. Matrix Representation

In an orthonormal basis, $A_{ij} = \langle e_i\rvert A\lvert e_j\rangle$, and $\lvert w\rangle = A\lvert v\rangle$ becomes $w_i = \sum_jA_{ij}v_j$.

**Product** (apply $B$ first, then $A$):

$$(AB)_{ij} = \sum_kA_{ik}B_{kj}$$

- Associative: $(AB)C = A(BC)$
- **Not commutative** in general: $AB\ne BA$

---

## 2. Important Operations

| Operation | Definition | Rule for a product |
| :--- | :--- | :--- |
| Transpose $A^T$ | swap rows and columns | $(AB)^T = B^TA^T$ |
| Conjugate $A^*$ | conjugate each entry | $(AB)^* = A^*B^*$ |
| Adjoint $A^\dagger$ | $(A^*)^T$ | $(AB)^\dagger = B^\dagger A^\dagger$ |
| Trace $\mathrm{Tr}A$ | sum of diagonal entries | $\mathrm{Tr}(AB) = \mathrm{Tr}(BA)$ |
| Determinant | | $\det(AB) = \det A\det B$ |
| Inverse $A^{-1}$ | $AA^{-1} = I$ | $(AB)^{-1} = B^{-1}A^{-1}$ |

The **defining property of the adjoint**:

$$\langle u\mid Av\rangle = \langle A^\dagger u\mid v\rangle$$

For a $2\times2$ matrix:

$$\begin{pmatrix}a&b\\c&d\end{pmatrix}^{-1} = \frac{1}{ad-bc}\begin{pmatrix}d&-b\\-c&a\end{pmatrix}$$

The inverse exists only if the determinant is non-zero.

---

## 3. Change of Basis

If the columns of $U$ are the new orthonormal basis vectors, then

$$A' = U^\dagger AU$$

Trace, determinant and eigenvalues **do not change**.

---

## 4. Functions of Operators

A function is defined by its power series:

$$e^{A} = I+A+\frac{A^2}{2!}+\frac{A^3}{3!}+\cdots$$

If $A = \sum_i a_i\lvert a_i\rangle\langle a_i\rvert$ (diagonalisable), then $f(A) = \sum_i f(a_i)\lvert a_i\rangle\langle a_i\rvert$.

### A key identity

If $A^2 = I$, the series splits into even and odd powers:

$$e^{i\theta A} = \cos\theta\,I+i\sin\theta\,A$$

---

## 5. Worked Examples

Let $A = \begin{pmatrix}1&2\\3&4\end{pmatrix}$ and $B = \begin{pmatrix}0&1\\1&0\end{pmatrix}$.

### Example 1: products

$$AB = \begin{pmatrix}2&1\\4&3\end{pmatrix}\qquad BA = \begin{pmatrix}3&4\\1&2\end{pmatrix}$$

$B$ on the right swaps columns; on the left it swaps rows. $AB\ne BA$, yet both traces are 5.

### Example 2: inverse

$\det A = 4-6 = -2$, so $A^{-1} = \begin{pmatrix}-2&1\\1.5&-0.5\end{pmatrix}$.

### Example 3: adjoint

$$C = \begin{pmatrix}1&i\\2&3-i\end{pmatrix}\quad\Rightarrow\quad C^\dagger = \begin{pmatrix}1&2\\-i&3+i\end{pmatrix}$$

### Example 4: derivative operator on polynomials

Basis $1, x, x^2$. $D1 = 0$, $Dx = 1$, $Dx^2 = 2x$. Columns are the images:

$$D = \begin{pmatrix}0&1&0\\0&0&2\\0&0&0\end{pmatrix}$$

For $p = 3+5x+2x^2$: $D(3,5,2)^T = (5,4,0)^T$, that is $5+4x$. Correct.

### Example 5: exponential of a Pauli matrix

$$e^{-i\theta X/2} = \cos\frac\theta2 I - i\sin\frac\theta2 X$$

For $\theta = \pi$ this is $-iX$: a NOT gate up to a global phase.

```python
import numpy as np
from scipy.linalg import expm

A = np.array([[1, 2], [3, 4]])
B = np.array([[0, 1], [1, 0]])
print("AB =", (A @ B).tolist(), " BA =", (B @ A).tolist())
print("det A =", round(np.linalg.det(A), 6), " inv =", np.round(np.linalg.inv(A), 3).tolist())

C = np.array([[1, 1j], [2, 3 - 1j]])
print("C dagger =", C.conj().T.tolist())

D = np.array([[0, 1, 0], [0, 0, 2], [0, 0, 0]])
print("D(3,5,2) =", D @ [3, 5, 2])
print("exp(-i pi X/2) =\n", np.round(expm(-1j * np.pi * B / 2), 6))
```

```text
AB = [[2, 1], [4, 3]]  BA = [[3, 4], [1, 2]]
det A = -2.0  inv = [[-2.0, 1.0], [1.5, -0.5]]
C dagger = [[(1-0j), (2-0j)], [-1j, (3+1j)]]
D(3,5,2) = [5 4 0]
exp(-i pi X/2) =
 [[0.+0.j 0.-1.j]
 [0.-1.j 0.+0.j]]
```

---

## 6. Common Mistakes

- **$(AB)^\dagger = A^\dagger B^\dagger$.** Wrong: the order reverses.
- **Applying $AB$ with $A$ first.** The operator nearest the ket acts first.
- **$e^{A+B} = e^Ae^B$** holds only if $A$ and $B$ commute.
- **Taking $e^A$ entry by entry.** It is the matrix series.

---

## Exam notes

**Memorise**

- Linearity condition
- $A_{ij} = \langle i\rvert A\lvert j\rangle$
- $(AB)^\dagger = B^\dagger A^\dagger$, $\mathrm{Tr}(AB) = \mathrm{Tr}(BA)$
- $e^{i\theta A} = \cos\theta+i\sin\theta A$ when $A^2 = I$

**Likely questions**

1. **Define a linear operator.**
   - One that preserves linear combinations.

2. **Find the adjoint of $\lvert u\rangle\langle v\rvert$.**
   - $\lvert v\rangle\langle u\rvert$.

3. **Adjoint of $d/dx$ on functions vanishing at infinity?**
   - $-d/dx$, by integration by parts.

4. **Can $AB - BA = I$ hold for finite matrices?**
   - No. The trace of the left side is 0, the trace of $I$ is $n$.
