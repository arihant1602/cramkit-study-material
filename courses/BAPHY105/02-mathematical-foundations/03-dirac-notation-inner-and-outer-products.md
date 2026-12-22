---
title: "Dirac Notation, Inner and Outer Products"
summary: "Kets, bras, inner and outer products, the completeness relation and how operators are written as matrices in a basis."
---

# Dirac Notation, Inner and Outer Products

Dirac's **bra-ket** notation writes states without committing to any particular basis.

| Symbol | Name | In a basis |
| :--- | :--- | :--- |
| $\lvert\psi\rangle$ | ket | column vector |
| $\langle\psi\rvert = (\lvert\psi\rangle)^\dagger$ | bra | conjugate transposed row |
| $\langle\phi\mid\psi\rangle$ | inner product (bra-ket) | a number |
| $\lvert\psi\rangle\langle\phi\rvert$ | outer product (ket-bra) | a matrix (an operator) |

Basis used throughout this course:

$$\lvert0\rangle = \begin{pmatrix}1\\0\end{pmatrix}\qquad\lvert1\rangle = \begin{pmatrix}0\\1\end{pmatrix}$$

---

## 1. Kets and Bras

If $\lvert\psi\rangle = \begin{pmatrix}\alpha\\\beta\end{pmatrix}$ then $\langle\psi\rvert = \begin{pmatrix}\alpha^* & \beta^*\end{pmatrix}$.

Conjugation rule (antilinear):

$$a\lvert u\rangle+b\lvert v\rangle \;\longleftrightarrow\; a^*\langle u\rvert+b^*\langle v\rvert$$

Useful states:

| State | Column | Meaning |
| :--- | :--- | :--- |
| $\lvert+\rangle$, $\lvert-\rangle$ | $\frac{1}{\sqrt2}(1,\pm1)^T$ | spin up, down along $x$ |
| $\lvert{+i}\rangle$, $\lvert{-i}\rangle$ | $\frac{1}{\sqrt2}(1,\pm i)^T$ | spin up, down along $y$ |

---

## 2. Inner Product

$$\langle\phi\mid\psi\rangle = \begin{pmatrix}\gamma^*&\delta^*\end{pmatrix}\begin{pmatrix}\alpha\\\beta\end{pmatrix} = \gamma^*\alpha+\delta^*\beta$$

Physical meaning: the **amplitude** to find state $\psi$ in state $\phi$. The probability is $|\langle\phi\mid\psi\rangle|^2$.

$$\langle0\mid0\rangle = 1,\quad\langle0\mid1\rangle = 0,\quad\langle+\mid-\rangle = 0$$

---

## 3. Outer Product

$$\lvert\psi\rangle\langle\phi\rvert = \begin{pmatrix}\alpha\\\beta\end{pmatrix}\begin{pmatrix}\gamma^*&\delta^*\end{pmatrix} = \begin{pmatrix}\alpha\gamma^*&\alpha\delta^*\\\beta\gamma^*&\beta\delta^*\end{pmatrix}$$

It is an **operator** because it turns a ket into a ket:

$$(\lvert\psi\rangle\langle\phi\rvert)\lvert\chi\rangle = \lvert\psi\rangle\,\langle\phi\mid\chi\rangle$$

The four basic ones:

$$\lvert0\rangle\langle0\rvert = \begin{pmatrix}1&0\\0&0\end{pmatrix}\quad\lvert0\rangle\langle1\rvert = \begin{pmatrix}0&1\\0&0\end{pmatrix}\quad\lvert1\rangle\langle0\rvert = \begin{pmatrix}0&0\\1&0\end{pmatrix}\quad\lvert1\rangle\langle1\rvert = \begin{pmatrix}0&0\\0&1\end{pmatrix}$$

Properties:

- $(\lvert\psi\rangle\langle\phi\rvert)^\dagger = \lvert\phi\rangle\langle\psi\rvert$
- Trace: $\mathrm{Tr}(\lvert\psi\rangle\langle\phi\rvert) = \langle\phi\mid\psi\rangle$

---

## 4. Completeness Relation

For any orthonormal basis $\{\lvert e_i\rangle\}$:

$$\sum_i\lvert e_i\rangle\langle e_i\rvert = I$$

**Why:** apply it to any $\lvert v\rangle$: $\sum_i\lvert e_i\rangle\langle e_i\mid v\rangle = \sum_ic_i\lvert e_i\rangle = \lvert v\rangle$.

This is the most used trick in the subject: **insert the identity** wherever it helps.

### Matrix of an operator

$$A = IAI = \sum_{ij}\lvert e_i\rangle\langle e_i\rvert A\lvert e_j\rangle\langle e_j\rvert,\qquad A_{ij} = \langle e_i\rvert A\lvert e_j\rangle$$

So **column $j$ is what $A$ does to basis vector $j$**.

---

## 5. Worked Examples

### Example 1: inner product

$\lvert\psi\rangle = \frac{1}{\sqrt2}\begin{pmatrix}1\\i\end{pmatrix}$, $\lvert\phi\rangle = \frac15\begin{pmatrix}3\\4\end{pmatrix}$.

$$\langle\psi\mid\phi\rangle = \frac{1}{5\sqrt2}(1\cdot3 + (-i)\cdot4) = \frac{3-4i}{5\sqrt2}$$

$$|\langle\psi\mid\phi\rangle|^2 = \frac{9+16}{50} = \frac12$$

### Example 2: outer product

$$\lvert\psi\rangle\langle\psi\rvert = \frac12\begin{pmatrix}1\\i\end{pmatrix}\begin{pmatrix}1&-i\end{pmatrix} = \frac12\begin{pmatrix}1&-i\\i&1\end{pmatrix}$$

### Example 3: build an operator

An operator sends $\lvert0\rangle\to\lvert1\rangle$ and $\lvert1\rangle\to\lvert0\rangle$.

$$A = \lvert1\rangle\langle0\rvert+\lvert0\rangle\langle1\rvert = \begin{pmatrix}0&1\\1&0\end{pmatrix}$$

This is the Pauli $X$ (NOT) gate.

### Example 4: matrix in another basis

Matrix of $X$ in the basis $\{\lvert+\rangle,\lvert-\rangle\}$: $X\lvert+\rangle = \lvert+\rangle$ and $X\lvert-\rangle = -\lvert-\rangle$, so it is $\mathrm{diag}(1,-1)$. The operator is the same, the matrix differs.

```python
import numpy as np

zero, one = np.array([1, 0]), np.array([0, 1])
psi = np.array([1, 1j]) / np.sqrt(2)
phi = np.array([3, 4]) / 5
print("<psi|phi> =", np.round(np.vdot(psi, phi), 4), " |.|^2 =", round(abs(np.vdot(psi, phi))**2, 4))
print("|psi><psi| =\n", np.round(np.outer(psi, psi.conj()), 3))
print("completeness:\n", np.outer(zero, zero) + np.outer(one, one))

X = np.array([[0, 1], [1, 0]])
B = np.column_stack([[1, 1], [1, -1]]) / np.sqrt(2)     # |+>, |->
print("X in +/- basis:\n", np.round(B.conj().T @ X @ B, 10) + 0.0)
```

```text
<psi|phi> = (0.4243-0.5657j)  |.|^2 = 0.5
|psi><psi| =
 [[0.5+0.j  0. -0.5j]
 [0. +0.5j 0.5+0.j ]]
completeness:
 [[1 0]
 [0 1]]
X in +/- basis:
 [[ 1.  0.]
 [ 0. -1.]]
```

---

## Further Worked Problems

### Three-component vectors

$\lvert a\rangle = (2, i, -1)^T$, $\lvert b\rangle = (1, 1, i)^T$.

1. $\langle a\rvert = (2, -i, -1)$.
2. $\langle a\mid b\rangle = 2(1)+(-i)(1)+(-1)(i) = 2-2i$.
3. $\langle b\mid a\rangle = 2+2i$.
4. $\langle a\mid a\rangle = 6$ and $\langle b\mid b\rangle = 3$.
5. Outer product:

$$\lvert a\rangle\langle b\rvert = \begin{pmatrix}2\\i\\-1\end{pmatrix}\begin{pmatrix}1&1&-i\end{pmatrix} = \begin{pmatrix}2&2&-2i\\i&i&1\\-1&-1&i\end{pmatrix}$$

Its trace is $2+2i = \langle b\mid a\rangle$, as the trace rule says.

---

## 6. Common Mistakes

- **Writing the bra without conjugating.** $\langle\psi\rvert$ for $(1,i)^T$ is $(1,-i)$.
- **Confusing $\langle\phi\mid\psi\rangle$ with $\lvert\psi\rangle\langle\phi\rvert$.** Number versus matrix.
- **Using `np.outer(a, b)` without `b.conj()`.** numpy does not conjugate here.
- **$\lvert0\rangle$ is not the zero vector.** It is a unit vector.

---

## Exam notes

**Memorise**

- Bra = conjugate transpose of ket
- $\sum\lvert e_i\rangle\langle e_i\rvert = I$
- $A_{ij} = \langle e_i\rvert A\lvert e_j\rangle$
- $P = |\langle\phi\mid\psi\rangle|^2$

**Likely questions**

1. **Difference between inner and outer product?**
   - Inner gives a complex number (overlap); outer gives an operator (matrix).

2. **Why is $\lvert\phi\rangle\langle\psi\rvert$ an operator?**
   - Acting on any ket it returns a multiple of $\lvert\phi\rangle$, and it does so linearly.

3. **What is $\lvert+\rangle\langle+\rvert+\lvert-\rangle\langle-\rvert$?**
   - The identity.

4. **Find $\langle+\mid{+i}\rangle$.**
   - $(1+i)/2$, with probability $1/2$.
