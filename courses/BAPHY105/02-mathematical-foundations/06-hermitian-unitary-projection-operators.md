---
title: "Hermitian, Unitary and Projection Operators"
summary: "The three operator classes of quantum mechanics, their definitions, properties with proofs, and how to test a matrix."
---

# Hermitian, Unitary and Projection Operators

Three kinds of operators carry most of quantum mechanics.

| Operator | Definition | Role |
| :--- | :--- | :--- |
| Hermitian | $A^\dagger = A$ | observables (energy, spin, momentum) |
| Unitary | $U^\dagger U = UU^\dagger = I$ | time evolution, quantum gates |
| Projection | $P^2 = P = P^\dagger$ | measurement outcomes |

---

## 1. Hermitian Operators

$$\langle u\mid Av\rangle = \langle Au\mid v\rangle$$

As a matrix: real diagonal, and $A_{ij} = A_{ji}^*$.

### Property 1: expectation values are real

$$\langle\psi\rvert A\lvert\psi\rangle^* = \langle\psi\rvert A^\dagger\lvert\psi\rangle = \langle\psi\rvert A\lvert\psi\rangle$$

### Property 2: eigenvalues are real

Let $A\lvert a\rangle = a\lvert a\rangle$ with $\lvert a\rangle$ normalised. Then $a = \langle a\rvert A\lvert a\rangle$, which is real by property 1.

### Property 3: eigenvectors of different eigenvalues are orthogonal

Let $A\lvert a\rangle = a\lvert a\rangle$ and $A\lvert b\rangle = b\lvert b\rangle$.

- $\langle b\rvert A\lvert a\rangle = a\langle b\mid a\rangle$
- Acting to the left, $\langle b\rvert A = b\langle b\rvert$ (since $b$ is real), so it also equals $b\langle b\mid a\rangle$.
- Hence $(a-b)\langle b\mid a\rangle = 0$, so $\langle b\mid a\rangle = 0$ if $a\ne b$.

### Property 4: spectral theorem

A Hermitian matrix has a full orthonormal set of eigenvectors:

$$A = \sum_i a_i\lvert a_i\rangle\langle a_i\rvert$$

> [!NOTE]
> A product $AB$ of Hermitian operators is Hermitian only if they commute, because $(AB)^\dagger = BA$.

---

## 2. Unitary Operators

$$U^\dagger = U^{-1}$$

- **Preserves inner products:** $\langle Uu\mid Uv\rangle = \langle u\rvert U^\dagger U\lvert v\rangle = \langle u\mid v\rangle$. So total probability stays 1.
- **Eigenvalues have modulus 1:** $U\lvert v\rangle = \lambda\lvert v\rangle$ gives $\lVert v\rVert = \lVert Uv\rVert = |\lambda|\,\lVert v\rVert$, so $\lambda = e^{i\theta}$.
- Columns (and rows) form an orthonormal set.
- $|\det U| = 1$.
- If $H$ is Hermitian, $e^{-iHt/\hbar}$ is unitary. This is time evolution.
- Reversible: the inverse is $U^\dagger$.

---

## 3. Projection Operators

For a unit vector $\lvert a\rangle$:

$$P_a = \lvert a\rangle\langle a\rvert$$

- $P_a\lvert\psi\rangle = \lvert a\rangle\langle a\mid\psi\rangle$: the component of $\psi$ along $a$.
- $P_a^2 = \lvert a\rangle\langle a\mid a\rangle\langle a\rvert = P_a$. Projecting twice changes nothing.
- **Eigenvalues are 0 and 1:** $P^2 = P$ gives $\lambda^2 = \lambda$.
- Orthogonal projectors: $P_aP_b = 0$.
- Complete set: $\sum_aP_a = I$.
- $\mathrm{Tr}\,P$ = dimension of the space projected onto.

Probability of outcome $a$:

$$p(a) = \langle\psi\rvert P_a\lvert\psi\rangle = |\langle a\mid\psi\rangle|^2$$

---

## 4. Worked Examples

### Example 1: classify

| Matrix | Hermitian | Unitary | Projector |
| :--- | :---: | :---: | :---: |
| $X = \begin{pmatrix}0&1\\1&0\end{pmatrix}$ | Yes | Yes | No |
| $S = \begin{pmatrix}1&0\\0&i\end{pmatrix}$ | No | Yes | No |
| $P = \begin{pmatrix}1&0\\0&0\end{pmatrix}$ | Yes | No | Yes |
| $\begin{pmatrix}1&1\\0&1\end{pmatrix}$ | No | No | No |

### Example 2: is $H$ unitary?

$H = \frac{1}{\sqrt2}\begin{pmatrix}1&1\\1&-1\end{pmatrix}$ is real symmetric, so $H^\dagger = H$, and

$$H^2 = \frac12\begin{pmatrix}2&0\\0&2\end{pmatrix} = I$$

Both Hermitian and unitary.

### Example 3: projector and probability

$P_+ = \lvert+\rangle\langle+\rvert = \frac12\begin{pmatrix}1&1\\1&1\end{pmatrix}$, $\lvert\psi\rangle = 0.6\lvert0\rangle+0.8\lvert1\rangle$.

1. $P_+\lvert\psi\rangle = (0.7, 0.7)^T$.
2. $p(+) = \langle\psi\rvert P_+\lvert\psi\rangle = 0.6(0.7)+0.8(0.7) = 0.98$.

### Example 4: choose constants

For $\begin{pmatrix}2&1+2i\\z&5\end{pmatrix}$ to be Hermitian, $z = 1-2i$.

```python
import numpy as np

def classify(M):
    Md = M.conj().T
    herm = np.allclose(M, Md)
    unit = np.allclose(Md @ M, np.eye(len(M)))
    proj = herm and np.allclose(M @ M, M)
    return herm, unit, bool(proj)

H = np.array([[1, 1], [1, -1]]) / np.sqrt(2)
for name, M in [("X", np.array([[0, 1], [1, 0]])), ("S", np.diag([1, 1j])),
                ("P0", np.diag([1, 0])), ("shear", np.array([[1, 1], [0, 1]])), ("H", H)]:
    print(f"{name:6s} hermitian, unitary, projector = {classify(M)}")

P = np.full((2, 2), 0.5)
psi = np.array([0.6, 0.8])
print("P+ psi =", P @ psi, " p(+) =", round(float(psi @ P @ psi), 4))
```

```text
X      hermitian, unitary, projector = (True, True, False)
S      hermitian, unitary, projector = (False, True, False)
P0     hermitian, unitary, projector = (True, False, True)
shear  hermitian, unitary, projector = (False, False, False)
H      hermitian, unitary, projector = (True, True, False)
P+ psi = [0.7 0.7]  p(+) = 0.98
```

---

## 5. Common Mistakes

- **Hermitian means symmetric.** Only for real matrices. $\begin{pmatrix}0&i\\i&0\end{pmatrix}$ is symmetric but not Hermitian.
- **Checking $U^TU = I$** for a complex matrix. Use $U^\dagger$.
- **Projector from an unnormalised vector:** divide by $\langle a\mid a\rangle$.
- **Assuming sums of unitaries are unitary.** Generally they are not.

---

## Exam notes

**Memorise**

- The three definitions
- Hermitian: real eigenvalues, orthogonal eigenvectors (with proofs)
- Unitary: preserves norm, $|\lambda| = 1$
- Projector: $P^2 = P$, eigenvalues 0 and 1

**Likely questions**

1. **Prove eigenvalues of a Hermitian operator are real.**
   - $a = \langle a\rvert A\lvert a\rangle = a^*$.

2. **Why must observables be Hermitian?**
   - Measured values are real and the eigenstates form a complete orthonormal basis.

3. **Why must quantum gates be unitary?**
   - To preserve total probability; hence they are reversible.

4. **Is $I - P$ a projector?**
   - Yes: $(I-P)^2 = I-2P+P = I-P$, and it is Hermitian.
