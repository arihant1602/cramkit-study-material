---
title: "Postulates of Quantum Mechanics and Observables"
summary: "The postulates stated in Dirac notation, what an observable is, the standard operators and how a problem is solved using them."
---

# Postulates of Quantum Mechanics and Observables

The **postulates** are the rules of the theory. They are not derived from anything deeper; they are accepted because every experiment agrees with them.

---

## 1. The Postulates

| No. | About | Statement |
| :---: | :--- | :--- |
| 1 | State | A system is described by a normalised vector $\lvert\psi\rangle$ in a Hilbert space |
| 2 | Observables | Every measurable quantity is represented by a linear Hermitian operator |
| 3 | Results | A measurement gives one of the eigenvalues of that operator |
| 4 | Probability | Outcome $a$ occurs with probability $\lvert\langle a\mid\psi\rangle\rvert^2$ |
| 5 | Collapse | Immediately after getting $a$, the state is the corresponding eigenstate |
| 6 | Evolution | Between measurements $i\hbar\,\partial\lvert\psi\rangle/\partial t = H\lvert\psi\rangle$ |
| 7 | Composition | A combined system lives in the tensor product of the parts |

```mermaid
flowchart LR
    P["Prepare state"] --> E["Evolve: Schrodinger equation, unitary"]
    E --> M["Measure: one eigenvalue, probability from Born rule"]
    M --> C["State collapses to that eigenstate"]
    C --> E
```

---

## 2. State

- $\lvert\psi\rangle$ and $e^{i\alpha}\lvert\psi\rangle$ are the **same** physical state (global phase).
- A **relative** phase matters: $(\lvert0\rangle+\lvert1\rangle)/\sqrt2$ and $(\lvert0\rangle-\lvert1\rangle)/\sqrt2$ are different states.
- In the position basis, $\psi(x) = \langle x\mid\psi\rangle$ is the wave function.

---

## 3. Observables

An **observable** is a physical quantity that can be measured. Its operator is Hermitian, which guarantees:

- real eigenvalues (measured numbers are real),
- orthogonal eigenstates (different results are perfectly distinguishable),
- a complete set of eigenstates (every state can be expanded).

| Observable | Operator (position representation) |
| :--- | :--- |
| Position | $\hat x = x$ |
| Momentum | $\hat p_x = -i\hbar\,\partial/\partial x$ |
| Kinetic energy | $\hat T = -\dfrac{\hbar^2}{2m}\nabla^2$ |
| Potential energy | $\hat V = V(\vec r)$ |
| Total energy (Hamiltonian) | $\hat H = -\dfrac{\hbar^2}{2m}\nabla^2+V$ |
| Energy in time form | $\hat E = i\hbar\,\partial/\partial t$ |
| Angular momentum $z$ | $\hat L_z = -i\hbar(x\,\partial_y-y\,\partial_x)$ |
| Spin $z$ | $\hat S_z = \hbar\sigma_z/2$ |

**Building rule:** write the classical expression in $x$ and $p$, then replace them by operators (symmetrising products such as $xp$).

---

## 4. Eigenstates and Expansion

If $A\lvert a_n\rangle = a_n\lvert a_n\rangle$, any state can be written

$$\lvert\psi\rangle = \sum_nc_n\lvert a_n\rangle,\qquad c_n = \langle a_n\mid\psi\rangle,\qquad\sum_n|c_n|^2 = 1$$

$|c_n|^2$ is the probability of result $a_n$. For a continuous observable such as position, sums become integrals and $|\psi(x)|^2$ is a density.

---

## 5. Worked Examples

### Example 1: is $e^{ikx}$ an eigenfunction of momentum?

$$\hat pe^{ikx} = -i\hbar(ik)e^{ikx} = \hbar k\,e^{ikx}$$

Yes, eigenvalue $\hbar k$. That is de Broglie's relation.

For $\cos kx$: $\hat p\cos kx = i\hbar k\sin kx$, **not** a multiple of $\cos kx$. But $\hat p^2\cos kx = \hbar^2k^2\cos kx$. So $\cos kx$ has a definite kinetic energy and no definite momentum: it is an equal mix of $\pm\hbar k$.

### Example 2: eigenfunction of $d^2/dx^2$

$\dfrac{d^2}{dx^2}\sin 3x = -9\sin 3x$. Eigenvalue $-9$.

$\dfrac{d^2}{dx^2}e^{-x^2} = (4x^2-2)e^{-x^2}$. Not an eigenfunction.

### Example 3: a two-level system

An observable $A = \begin{pmatrix}1&2\\2&1\end{pmatrix}$ (in some energy unit) is measured on $\lvert0\rangle$.

1. Eigenvalues: $\lambda^2-2\lambda-3 = 0$, so $3$ and $-1$.
2. Eigenstates: $\lvert+\rangle$ for 3 and $\lvert-\rangle$ for $-1$.
3. $\lvert0\rangle = (\lvert+\rangle+\lvert-\rangle)/\sqrt2$, so each result has probability $\tfrac12$.
4. Average: $\tfrac12(3)+\tfrac12(-1) = 1$, which equals $A_{00}$.
5. If 3 is obtained, the state becomes $\lvert+\rangle$; an immediate repeat gives 3 again.

```python
import numpy as np

A = np.array([[1, 2], [2, 1]])
vals, vecs = np.linalg.eigh(A)
psi = np.array([1, 0])
probs = np.abs(vecs.conj().T @ psi) ** 2
print("possible results:", vals)
print("probabilities   :", probs.round(4))
print("average         :", round(float(vals @ probs), 4), "= <psi|A|psi> =", float(psi @ A @ psi))
```

```text
possible results: [-1.  3.]
probabilities   : [0.5 0.5]
average         : 1.0 = <psi|A|psi> = 1.0
```

---

## 6. Classical and Quantum

| | Classical | Quantum |
| :--- | :--- | :--- |
| State | point $(x, p)$ | vector $\lvert\psi\rangle$ |
| Observable | function of $x$, $p$ | Hermitian operator |
| Result | any value | eigenvalues only |
| Measurement | can be gentle | changes the state in general |
| Evolution | Newton | Schrödinger |

---

## 7. Common Mistakes

- **"The operator acting on the state is the measurement."** $A\lvert\psi\rangle$ is not the state after measurement; collapse uses a projector.
- **"Every function is an eigenfunction."** Check that the output is a constant times the input.
- **Confusing amplitude $c_n$ with probability $|c_n|^2$.**
- **Dropping the $-i$** in the momentum operator.

---

## Exam notes

**Memorise**

- Seven postulates in one line each
- $\hat p = -i\hbar\,\partial_x$, $\hat H = -\frac{\hbar^2}{2m}\nabla^2+V$, $\hat E = i\hbar\,\partial_t$
- $c_n = \langle a_n\mid\psi\rangle$

**Likely questions**

1. **What is an observable?**
   - A measurable quantity, represented by a Hermitian operator with a complete set of eigenstates.

2. **What values can a measurement give?**
   - Only eigenvalues of the operator.

3. **What is wave function collapse?**
   - The sudden change to the eigenstate belonging to the measured value.

4. **Derive the momentum operator from a plane wave.**
   - $\Psi = e^{i(px-Et)/\hbar}$ gives $-i\hbar\,\partial_x\Psi = p\Psi$.
