---
title: "Linear Vector Spaces and Basis Vectors"
summary: "Vector space axioms over complex numbers, linear independence, span, basis and dimension, with worked tests and coordinate calculations."
---

# Linear Vector Spaces and Basis Vectors

Quantum states can be **added** together and **multiplied by complex numbers**, and the result is again a state. A set with that property is a **linear vector space**. Everything in Modules 3 and 5 happens inside one.

A "vector" here need not be an arrow. It can be a column of complex numbers, a matrix, a polynomial or a wave function.

---

## 1. Definition

A linear vector space $V$ over the complex numbers $\mathbb{C}$ is a set with two operations, addition and scalar multiplication, such that for all $u, v, w \in V$ and $a, b\in\mathbb{C}$:

| Addition | Scalar multiplication |
| :--- | :--- |
| **Closure:** $u+v\in V$ | **Closure:** $au\in V$ |
| $u+v = v+u$ | $a(u+v) = au+av$ |
| $(u+v)+w = u+(v+w)$ | $(a+b)u = au+bu$ |
| Zero vector: $u+0 = u$ | $a(bu) = (ab)u$ |
| Inverse: $u+(-u) = 0$ | $1u = u$ |

### Examples and non-examples

| Set | Vector space? | Why |
| :--- | :---: | :--- |
| $\mathbb{C}^n$, columns of $n$ complex numbers | Yes | All axioms hold |
| All $2\times2$ complex matrices | Yes | Sums and multiples are $2\times2$ |
| Polynomials of degree at most 2 | Yes | Closed |
| Polynomials of degree exactly 2 | No | $x^2 + (-x^2) = 0$ leaves the set; no zero |
| Square-integrable functions | Yes | Sums stay square integrable |
| Normalised states only | No | $\psi+\psi$ is not normalised |
| Vectors with first entry 1 | No | No zero vector |

> [!IMPORTANT]
> Physical states are **normalised** vectors, and a state is unchanged by an overall phase. The vector space is larger than the set of states; it is what lets us build superpositions.

A **subspace** is a subset that is itself a vector space. Test: it contains $0$ and is closed under $au+bv$.

---

## 2. Linear Combination, Span, Independence

A **linear combination** of $v_1$ to $v_n$ is $\sum_i c_iv_i$. The **span** is the set of all of them.

The vectors are **linearly independent** if

$$\sum_i c_iv_i = 0 \quad\Rightarrow\quad \text{every } c_i = 0$$

Otherwise they are **dependent**: at least one is a combination of the others.

### Quick tests

- Two vectors: dependent only if one is a multiple of the other.
- $n$ vectors in $\mathbb{C}^n$: independent if and only if the determinant of the matrix with those columns is non-zero.
- More than $n$ vectors in $\mathbb{C}^n$: always dependent.
- Any set containing the zero vector is dependent.

---

## 3. Basis and Dimension

A **basis** is a set of vectors that is:

1. linearly independent, **and**
2. spans the whole space.

Every vector then has a **unique** expansion

$$v = \sum_{i=1}^{n}c_ie_i$$

The numbers $c_i$ are the **coordinates** (components) of $v$ in that basis. The number of basis vectors, $n$, is the **dimension**.

**Why unique:** if $v = \sum c_ie_i = \sum d_ie_i$, then $\sum(c_i-d_i)e_i = 0$, and independence forces $c_i = d_i$.

| Space | A basis | Dimension |
| :--- | :--- | :---: |
| $\mathbb{C}^2$ (a spin or a qubit) | $(1,0)^T, (0,1)^T$ | 2 |
| $2\times2$ matrices | $I, X, Y, Z$ (Pauli) | 4 |
| Polynomials of degree at most 2 | $1, x, x^2$ | 3 |
| Particle in a box | $\sin(n\pi x/L)$, $n = 1, 2$ and so on | infinite |

---

## 4. Worked Examples

### Example 1: is this a basis?

$v_1 = (1,1,0)$, $v_2 = (1,0,1)$, $v_3 = (0,1,1)$.

$$\det\begin{pmatrix}1&1&0\\1&0&1\\0&1&1\end{pmatrix} = 1(0\cdot1-1\cdot1) - 1(1\cdot1-1\cdot0) + 0 = -2 \ne 0$$

Independent, and three vectors in a 3D space, so **yes, a basis**.

### Example 2: coordinates

Write $(2,3,5)$ in that basis: $c_1v_1+c_2v_2+c_3v_3 = (2,3,5)$ gives

- $c_1 + c_2 = 2$
- $c_1 + c_3 = 3$
- $c_2 + c_3 = 5$

Adding all three: $2(c_1+c_2+c_3) = 10$, so the sum is 5. Then $c_3 = 3$, $c_2 = 2$, $c_1 = 0$. Coordinates: $(0, 2, 3)$.

### Example 3: a dependent set

$a = (1,2,3)$, $b = (4,5,6)$, $c = (7,8,9)$.

Here $a - 2b + c = (1-8+7,\ 2-10+8,\ 3-12+9) = (0,0,0)$. Dependent. The span is only a plane (dimension 2).

### Example 4: change of basis for a spin state

Let $\lvert+\rangle = (\lvert0\rangle+\lvert1\rangle)/\sqrt2$ and $\lvert-\rangle = (\lvert0\rangle-\lvert1\rangle)/\sqrt2$. Then

$$\lvert0\rangle = \frac{\lvert+\rangle+\lvert-\rangle}{\sqrt2} \qquad \lvert1\rangle = \frac{\lvert+\rangle-\lvert-\rangle}{\sqrt2}$$

The same vector has different coordinates in different bases.

---

## 5. Checking With Code

```python
import numpy as np

V = np.array([[1, 1, 0], [1, 0, 1], [0, 1, 1]]).T   # columns are v1, v2, v3
print("det  =", round(np.linalg.det(V), 6))
print("rank =", np.linalg.matrix_rank(V))
print("coords of (2,3,5):", np.linalg.solve(V, [2, 3, 5]))

W = np.array([[1, 2, 3], [4, 5, 6], [7, 8, 9]]).T
print("rank of dependent set =", np.linalg.matrix_rank(W))
```

```text
det  = -2.0
rank = 3
coords of (2,3,5): [0. 2. 3.]
rank of dependent set = 2
```

The **rank** is the number of independent columns, that is, the dimension of the span.

---

## 6. Common Mistakes

- **"Independent means orthogonal."** $(1,0)$ and $(1,1)$ are independent but not orthogonal.
- **Checking only pairs.** Three vectors can be pairwise independent yet dependent together.
- **Using only real coefficients** in a complex space: $(1,i)$ and $(i,-1)$ are dependent, since $i(1,i) = (i,-1)$.
- **Calling any spanning set a basis.** It must also be independent.

---

## Exam notes

**Memorise**

- Ten axioms (closure, commutativity, associativity, zero, inverse, distributivity)
- Independence: $\sum c_iv_i = 0$ only for all $c_i = 0$
- Basis = independent + spanning. Dimension = number of basis vectors.

**Likely questions**

1. **Define a linear vector space.**
   - A set closed under addition and multiplication by scalars, obeying the axioms in section 1.

2. **Are $(1,i)$ and $(1,-i)$ independent?**
   - Yes. The determinant is $-i - i = -2i \ne 0$.

3. **Why is the set of normalised states not a vector space?**
   - It is not closed under addition and has no zero vector.

4. **What is the dimension of the state space of one spin-half particle? Of two?**
   - 2 and 4.
