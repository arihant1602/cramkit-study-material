---
title: "Pauli Matrices"
summary: "The three Pauli matrices, their algebra, eigenstates, the spin operators, spin along any direction and the expansion of any 2 by 2 matrix."
---

# Pauli Matrices

The three **Pauli matrices** are the basic operators of any two-level system: electron spin, photon polarisation, a qubit.

$$\sigma_x = X = \begin{pmatrix}0&1\\1&0\end{pmatrix}\quad\sigma_y = Y = \begin{pmatrix}0&-i\\i&0\end{pmatrix}\quad\sigma_z = Z = \begin{pmatrix}1&0\\0&-1\end{pmatrix}$$

**Spin operators** for spin $\tfrac12$:

$$S_x = \frac\hbar2\sigma_x,\quad S_y = \frac\hbar2\sigma_y,\quad S_z = \frac\hbar2\sigma_z$$

---

## 1. Properties

| Property | Statement |
| :--- | :--- |
| Hermitian | $\sigma_i^\dagger = \sigma_i$ |
| Unitary | $\sigma_i^\dagger\sigma_i = I$ |
| Square | $\sigma_i^2 = I$ |
| Trace | $\mathrm{Tr}\,\sigma_i = 0$ |
| Determinant | $\det\sigma_i = -1$ |
| Eigenvalues | $+1$ and $-1$ |

### Product rule

$$\sigma_i\sigma_j = \delta_{ij}I+i\sum_k\epsilon_{ijk}\sigma_k$$

So $XY = iZ$, $YZ = iX$, $ZX = iY$, and reversing the order flips the sign. Also $XYZ = iI$.

- **Commutator:** $[\sigma_i,\sigma_j] = 2i\epsilon_{ijk}\sigma_k$
- **Anticommutator:** $\{\sigma_i,\sigma_j\} = 2\delta_{ij}I$

Here $\epsilon_{ijk}$ is $+1$ for cyclic order $xyz$, $-1$ for the reverse, 0 if an index repeats.

---

## 2. Eigenstates

| Operator | Eigenvalue $+1$ | Eigenvalue $-1$ |
| :--- | :--- | :--- |
| $Z$ | $\lvert0\rangle$ | $\lvert1\rangle$ |
| $X$ | $\lvert+\rangle = (\lvert0\rangle+\lvert1\rangle)/\sqrt2$ | $\lvert-\rangle = (\lvert0\rangle-\lvert1\rangle)/\sqrt2$ |
| $Y$ | $\lvert{+i}\rangle = (\lvert0\rangle+i\lvert1\rangle)/\sqrt2$ | $\lvert{-i}\rangle = (\lvert0\rangle-i\lvert1\rangle)/\sqrt2$ |

Action on the basis:

| | $\lvert0\rangle$ | $\lvert1\rangle$ |
| :--- | :--- | :--- |
| $X$ | $\lvert1\rangle$ | $\lvert0\rangle$ |
| $Y$ | $i\lvert1\rangle$ | $-i\lvert0\rangle$ |
| $Z$ | $\lvert0\rangle$ | $-\lvert1\rangle$ |

---

## 3. Spin Along Any Direction

For the unit vector $\hat n = (\sin\theta\cos\phi,\ \sin\theta\sin\phi,\ \cos\theta)$:

$$\hat n\cdot\vec\sigma = \begin{pmatrix}\cos\theta&\sin\theta\,e^{-i\phi}\\\sin\theta\,e^{i\phi}&-\cos\theta\end{pmatrix}$$

Trace 0 and determinant $-1$, so the eigenvalues are $\pm1$. The eigenvectors are

$$\lvert n+\rangle = \cos\frac\theta2\lvert0\rangle+e^{i\phi}\sin\frac\theta2\lvert1\rangle$$

$$\lvert n-\rangle = \sin\frac\theta2\lvert0\rangle-e^{i\phi}\cos\frac\theta2\lvert1\rangle$$

$\lvert n+\rangle$ is exactly the Bloch sphere state of Module 5.

---

## 4. Basis for All 2 by 2 Matrices

$$A = a_0I+a_xX+a_yY+a_zZ,\qquad a_0 = \tfrac12\mathrm{Tr}A,\quad a_i = \tfrac12\mathrm{Tr}(\sigma_iA)$$

For Hermitian $A$ all four coefficients are real.

### Rotation operator

Since $(\hat n\cdot\vec\sigma)^2 = I$:

$$R_n(\alpha) = e^{-i\alpha\,\hat n\cdot\vec\sigma/2} = \cos\frac\alpha2I-i\sin\frac\alpha2\,\hat n\cdot\vec\sigma$$

---

## 5. Worked Examples

### Example 1: verify $XY = iZ$

$$XY = \begin{pmatrix}0&1\\1&0\end{pmatrix}\begin{pmatrix}0&-i\\i&0\end{pmatrix} = \begin{pmatrix}i&0\\0&-i\end{pmatrix} = iZ$$

### Example 2: expand a matrix

$A = \begin{pmatrix}3&1-2i\\1+2i&1\end{pmatrix}$. Comparing with $\begin{pmatrix}a_0+a_z&a_x-ia_y\\a_x+ia_y&a_0-a_z\end{pmatrix}$:

$a_0 = 2$, $a_z = 1$, $a_x = 1$, $a_y = 2$. So $A = 2I+X+2Y+Z$.

Eigenvalues: $a_0\pm\sqrt{a_x^2+a_y^2+a_z^2} = 2\pm\sqrt6$.

### Example 3: measurement along a tilted axis

State $\lvert0\rangle$, spin measured along $\theta = 60^\circ$, $\phi = 0$.

$$P(+) = |\langle n+\mid0\rangle|^2 = \cos^2 30^\circ = 0.75,\qquad P(-) = 0.25$$

```python
import numpy as np

I = np.eye(2)
X = np.array([[0, 1], [1, 0]])
Y = np.array([[0, -1j], [1j, 0]])
Z = np.diag([1, -1])

print("XY = iZ:", np.allclose(X @ Y, 1j * Z), " YZ = iX:", np.allclose(Y @ Z, 1j * X),
      " ZX = iY:", np.allclose(Z @ X, 1j * Y), " XYZ = iI:", np.allclose(X @ Y @ Z, 1j * I))

A = np.array([[3, 1 - 2j], [1 + 2j, 1]])
print("coefficients:", [round(float(np.trace(S @ A).real / 2), 4) for S in (I, X, Y, Z)])
print("eigenvalues :", np.round(np.linalg.eigvalsh(A), 4), " 2 -/+ sqrt6 =",
      np.round([2 - 6**0.5, 2 + 6**0.5], 4))

th, ph = np.radians(60), 0.0
n_plus = np.array([np.cos(th/2), np.exp(1j*ph) * np.sin(th/2)])
ns = np.sin(th)*np.cos(ph)*X + np.sin(th)*np.sin(ph)*Y + np.cos(th)*Z
print("eigenvector ok:", np.allclose(ns @ n_plus, n_plus), " P(+) =", round(abs(n_plus[0])**2, 4))
```

```text
XY = iZ: True  YZ = iX: True  ZX = iY: True  XYZ = iI: True
coefficients: [2.0, 1.0, 2.0, 1.0]
eigenvalues : [-0.4495  4.4495]  2 -/+ sqrt6 = [-0.4495  4.4495]
eigenvector ok: True  P(+) = 0.75
```

---

## Further Worked Problems

### Measuring spin along y

State $\lvert0\rangle$, measure $S_y$.

1. $\lvert0\rangle = (\lvert{+i}\rangle+\lvert{-i}\rangle)/\sqrt2$.
2. Results $+\hbar/2$ and $-\hbar/2$, each with probability $\frac12$.
3. $\langle S_y\rangle = 0$ and $\Delta S_y = \hbar/2$.

---

## 6. Common Mistakes

- **Sign or place of $i$ in $Y$:** top right is $-i$.
- **$XY = YX$.** They anticommute: $XY = -YX$.
- **Using $\theta$ instead of $\theta/2$** in the eigenstates.
- **Forgetting $\hbar/2$** when the question asks for spin values.

---

## Exam notes

**Memorise**

- All three matrices and six eigenstates
- $\sigma_i^2 = I$, $XY = iZ$ (cyclic), $[X,Y] = 2iZ$, $\{X,Y\} = 0$
- $S_i = \hbar\sigma_i/2$

**Likely questions**

1. **Show the Pauli matrices are Hermitian and unitary.**
   - Each equals its conjugate transpose and squares to $I$.

2. **Eigenvalues of $S_x$?**
   - $\pm\hbar/2$.

3. **What is $S_x^2+S_y^2+S_z^2$?**
   - $\frac34\hbar^2I = s(s+1)\hbar^2I$ with $s = 1/2$.

4. **What is $XZX$?**
   - $-Z$.
