---
title: "Eigenvalues and Eigenvectors"
summary: "The characteristic equation, step by step solutions including degenerate and complex cases, diagonalisation and the spectral decomposition."
---

# Eigenvalues and Eigenvectors

Most vectors change direction when an operator acts. An **eigenvector** only gets multiplied by a number, the **eigenvalue**:

$$A\lvert v\rangle = \lambda\lvert v\rangle,\qquad\lvert v\rangle\ne0$$

In quantum mechanics the eigenvalues of an observable are the **only possible measurement results**.

---

## 1. Method

1. Write $(A-\lambda I)v = 0$. A non-zero solution needs
$$\det(A-\lambda I) = 0$$
This is the **characteristic equation**.
2. Solve for $\lambda$.
3. For each $\lambda$, solve $(A-\lambda I)v = 0$.
4. **Normalise** each eigenvector.

For $2\times2$:

$$\lambda^2-(\mathrm{Tr}A)\lambda+\det A = 0$$

Checks: $\sum\lambda_i = \mathrm{Tr}A$ and $\prod\lambda_i = \det A$.

---

## 2. Degeneracy

An eigenvalue is **degenerate** if it has two or more independent eigenvectors. Any combination of them is also an eigenvector. Choose an orthonormal pair (Gram-Schmidt if needed).

---

## 3. Diagonalisation and Spectral Form

If $U$ has the orthonormal eigenvectors as columns:

$$U^\dagger AU = \mathrm{diag}(\lambda_1,\dots,\lambda_n)\qquad A = \sum_i\lambda_i\lvert v_i\rangle\langle v_i\rvert$$

Works for every **normal** matrix ($AA^\dagger = A^\dagger A$), which includes Hermitian and unitary ones.

> [!WARNING]
> Not every matrix can be diagonalised. $\begin{pmatrix}1&1\\0&1\end{pmatrix}$ has eigenvalue 1 twice but only one eigenvector, $(1,0)^T$.

---

## 4. Worked Example 1: Complex Hermitian Matrix

$$A = \begin{pmatrix}2&1-i\\1+i&3\end{pmatrix}$$

**Eigenvalues.** Trace 5, determinant $6-(1-i)(1+i) = 4$.

$$\lambda^2-5\lambda+4 = 0\quad\Rightarrow\quad\lambda = 1, 4$$

**For $\lambda = 1$:** $x+(1-i)y = 0$. Take $y = 1$, $x = -1+i$. Norm $\sqrt{2+1} = \sqrt3$.

$$\lvert v_1\rangle = \frac{1}{\sqrt3}\begin{pmatrix}-1+i\\1\end{pmatrix}$$

**For $\lambda = 4$:** $-2x+(1-i)y = 0$. Take $y = 2$, $x = 1-i$. Norm $\sqrt{2+4} = \sqrt6$.

$$\lvert v_2\rangle = \frac{1}{\sqrt6}\begin{pmatrix}1-i\\2\end{pmatrix}$$

**Orthogonality:** $\langle v_1\mid v_2\rangle \propto (-1-i)(1-i)+1\cdot2 = -2+2 = 0$.

---

## 5. Worked Example 2: Degenerate Case

$$M = \begin{pmatrix}2&0&0\\0&1&1\\0&1&1\end{pmatrix}$$

$$\det(M-\lambda I) = (2-\lambda)\left[(1-\lambda)^2-1\right] = (2-\lambda)\lambda(\lambda-2) = 0$$

So $\lambda = 0$ (once) and $\lambda = 2$ (twice).

- $\lambda = 0$: $x = 0$, $y = -z$: $v = (0,1,-1)^T/\sqrt2$.
- $\lambda = 2$: only $y = z$, with $x$ free: $(1,0,0)^T$ and $(0,1,1)^T/\sqrt2$.

---

## 6. Worked Example 3: Pauli Y

$Y = \begin{pmatrix}0&-i\\i&0\end{pmatrix}$: $\lambda^2-1 = 0$, so $\lambda = \pm1$.

For $+1$: $-x-iy = 0$, so $y = ix$. Eigenvectors: $\lvert{\pm i}\rangle = (1,\pm i)^T/\sqrt2$.

Spectral check: $\lvert{+i}\rangle\langle{+i}\rvert-\lvert{-i}\rangle\langle{-i}\rvert = Y$.

---

## 7. Worked Example 4: a Unitary Matrix

Rotation $R = \begin{pmatrix}\cos\theta&-\sin\theta\\\sin\theta&\cos\theta\end{pmatrix}$:

$$\lambda^2-2\cos\theta\,\lambda+1 = 0\quad\Rightarrow\quad\lambda = e^{\pm i\theta}$$

Both have modulus 1, as they must.

---

## 8. Verification

```python
import numpy as np

A = np.array([[2, 1 - 1j], [1 + 1j, 3]])
w, V = np.linalg.eigh(A)
print("eigenvalues of A:", np.round(w, 6))
print("V dagger V:\n", np.round(V.conj().T @ V, 10))
print("rebuild ok:", np.allclose(V @ np.diag(w) @ V.conj().T, A))

v1 = np.array([-1 + 1j, 1]) / np.sqrt(3)
v2 = np.array([1 - 1j, 2]) / np.sqrt(6)
print("A v1 = v1:", np.allclose(A @ v1, v1), "  A v2 = 4 v2:", np.allclose(A @ v2, 4 * v2))

M = np.array([[2, 0, 0], [0, 1, 1], [0, 1, 1]])
print("eigenvalues of M:", np.round(np.linalg.eigvalsh(M), 6) + 0.0)
```

```text
eigenvalues of A: [1. 4.]
V dagger V:
 [[1.+0.j 0.+0.j]
 [0.+0.j 1.+0.j]]
rebuild ok: True
A v1 = v1: True   A v2 = 4 v2: True
eigenvalues of M: [0. 2. 2.]
```

> [!TIP]
> numpy may return an eigenvector multiplied by a phase such as $-1$ or $i$. It is the same state.

---

## Further Worked Problems

### A 3 by 3 matrix with three distinct eigenvalues

$$K = \begin{pmatrix}0&1&0\\1&0&1\\0&1&0\end{pmatrix}$$

$$\det(K-\lambda I) = -\lambda(\lambda^2-1)+\lambda = -\lambda(\lambda^2-2) = 0$$

So $\lambda = 0, +\sqrt2, -\sqrt2$.

| $\lambda$ | Equations | Normalised eigenvector |
| :--- | :--- | :--- |
| $0$ | $y = 0$, $x = -z$ | $(1,0,-1)^T/\sqrt2$ |
| $\sqrt2$ | $y = \sqrt2x$, $z = x$ | $(1,\sqrt2,1)^T/2$ |
| $-\sqrt2$ | $y = -\sqrt2x$, $z = x$ | $(1,-\sqrt2,1)^T/2$ |

Checks: the eigenvalues add to 0 (the trace) and the three vectors are mutually orthogonal. $K/\sqrt2$ is the matrix of $L_x/\hbar$ for angular momentum $l = 1$.

---

## 9. Common Mistakes

- **Not normalising** the eigenvectors.
- **Accepting $v = 0$** as an eigenvector.
- **Using both equations of a $2\times2$ system** to find two unknowns: the two equations are multiples of each other.
- **Counting a repeated eigenvalue once** when listing eigenvectors.

---

## Exam notes

**Memorise**

- $\det(A-\lambda I) = 0$
- $\sum\lambda = \mathrm{Tr}$, $\prod\lambda = \det$
- $A = \sum\lambda_i\lvert v_i\rangle\langle v_i\rvert$

**Likely questions**

1. **Find eigenvalues of $\begin{pmatrix}0&1\\1&0\end{pmatrix}$.**
   - $\pm1$ with eigenvectors $\lvert\pm\rangle$.

2. **What is degeneracy?**
   - More than one independent eigenvector for one eigenvalue.

3. **Eigenvalues of a projector?**
   - 0 and 1.

4. **If $A\lvert v\rangle = \lambda\lvert v\rangle$, what is $e^A\lvert v\rangle$?**
   - $e^\lambda\lvert v\rangle$.
