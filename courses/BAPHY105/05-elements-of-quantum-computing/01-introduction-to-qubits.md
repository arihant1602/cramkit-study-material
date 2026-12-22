---
title: "Introduction to Qubits"
summary: "The qubit as a two level quantum system, amplitudes and probabilities, global and relative phase, measurement and physical realisations."
---

# Introduction to Qubits

A classical **bit** is 0 or 1. A **qubit** is a two-level quantum system that can be in a **superposition** of the two:

$$\lvert\psi\rangle = \alpha\lvert0\rangle+\beta\lvert1\rangle,\qquad\alpha,\beta\in\mathbb C,\qquad|\alpha|^2+|\beta|^2 = 1$$

$$\lvert0\rangle = \begin{pmatrix}1\\0\end{pmatrix},\qquad\lvert1\rangle = \begin{pmatrix}0\\1\end{pmatrix}$$

- $\lvert0\rangle$, $\lvert1\rangle$ form the **computational basis**.
- $\alpha$ and $\beta$ are **amplitudes**, not probabilities.

---

## 1. Measurement

Measuring in the computational basis gives:

| Result | Probability | State afterwards |
| :---: | :--- | :--- |
| 0 | $\lvert\alpha\rvert^2$ | $\lvert0\rangle$ |
| 1 | $\lvert\beta\rvert^2$ | $\lvert1\rangle$ |

So a qubit can be **prepared** in one of infinitely many states, but **one measurement gives only one bit**.

---

## 2. Bit and Qubit

| | Bit | Qubit |
| :--- | :--- | :--- |
| States | 0 or 1 | any unit vector in $\mathbb C^2$ |
| Reading | no change | collapses the state |
| Copying | free | unknown states cannot be copied |
| Operations | Boolean gates, often irreversible | unitary gates, reversible |
| $n$ of them | one of $2^n$ strings | $2^n$ amplitudes |
| Information read out | $n$ bits | at most $n$ bits |

> [!IMPORTANT]
> A quantum computer does **not** simply try every answer at once and read them all. Algorithms must use **interference** so that wrong answers cancel before measurement.

---

## 3. Phase

- **Global phase:** $e^{i\gamma}\lvert\psi\rangle$ gives the same probabilities in every basis. Same state.
- **Relative phase:** between $\alpha$ and $\beta$. It **changes** results in other bases.

| State | $P(0)$, $P(1)$ | $P(+)$, $P(-)$ |
| :--- | :--- | :--- |
| $\lvert+\rangle = (\lvert0\rangle+\lvert1\rangle)/\sqrt2$ | 0.5, 0.5 | 1, 0 |
| $\lvert-\rangle = (\lvert0\rangle-\lvert1\rangle)/\sqrt2$ | 0.5, 0.5 | 0, 1 |
| $\lvert{+i}\rangle = (\lvert0\rangle+i\lvert1\rangle)/\sqrt2$ | 0.5, 0.5 | 0.5, 0.5 |

Superposition is **not** the same as a 50-50 random bit: $\lvert+\rangle$ gives a certain result in the $X$ basis, a random bit does not.

---

## 4. No-Cloning Theorem

No unitary can copy every unknown state.

**Proof.** Suppose $U\lvert\psi\rangle\lvert0\rangle = \lvert\psi\rangle\lvert\psi\rangle$ for all $\psi$. Take two states $\psi$ and $\phi$. Unitaries preserve inner products:

$$\langle\psi\mid\phi\rangle\cdot1 = \langle\psi\mid\phi\rangle^2$$

So $\langle\psi\mid\phi\rangle$ is 0 or 1. Only mutually orthogonal (or identical) states can be copied.

---

## 5. Physical Qubits

| System | $\lvert0\rangle$ and $\lvert1\rangle$ |
| :--- | :--- |
| Electron or nuclear spin | spin up, spin down |
| Photon | horizontal, vertical polarisation |
| Trapped ion or neutral atom | two internal energy levels |
| Superconducting circuit | ground, first excited state |

The main enemy is **decoherence**: unwanted interaction with the surroundings destroys the phase relationship.

---

## 6. Worked Examples

### Example 1: normalise

$\lvert\psi\rangle = A\left[(1+i)\lvert0\rangle+2\lvert1\rangle\right]$.

1. $|1+i|^2+|2|^2 = 2+4 = 6$, so $A = 1/\sqrt6$.
2. $P(0) = 1/3$, $P(1) = 2/3$.

### Example 2: a state with given probability

Find a state with $P(0) = 0.75$ and relative phase $90^\circ$: $\lvert\psi\rangle = \dfrac{\sqrt3}{2}\lvert0\rangle+\dfrac i2\lvert1\rangle$.

### Example 3: same state or not?

$\frac{1}{\sqrt2}(i\lvert0\rangle+i\lvert1\rangle) = i\lvert+\rangle$: same state as $\lvert+\rangle$. But $\frac{1}{\sqrt2}(\lvert0\rangle+i\lvert1\rangle)$ is different.

```python
import numpy as np

rng = np.random.default_rng(3)
psi = np.array([1 + 1j, 2]) / np.sqrt(6)
probs = np.abs(psi)**2
print("probabilities:", probs.round(4), " sum =", round(float(probs.sum()), 6))

shots = rng.choice(2, size=6000, p=probs / probs.sum())
print("counts of 0 and 1:", np.bincount(shots))

H = np.array([[1, 1], [1, -1]]) / np.sqrt(2)      # measure in the +/- basis
for name, s in [("|+>", np.array([1, 1])), ("|->", np.array([1, -1])), ("|+i>", np.array([1, 1j]))]:
    s = s / np.sqrt(2)
    print(f"{name:5s} Z basis {np.round(np.abs(s)**2, 3)}  X basis {np.round(np.abs(H @ s)**2, 3)}")
```

```text
probabilities: [0.3333 0.6667]  sum = 1.0
counts of 0 and 1: [2035 3965]
|+>   Z basis [0.5 0.5]  X basis [1. 0.]
|->   Z basis [0.5 0.5]  X basis [0. 1.]
|+i>  Z basis [0.5 0.5]  X basis [0.5 0.5]
```

---

## 7. Common Mistakes

- **$|\alpha|+|\beta| = 1$.** It is the sum of squares.
- **"A qubit is 0 and 1 at the same time with a hidden value."** It is a definite vector; only the measurement outcome is undetermined.
- **"A qubit stores infinite data."** You can extract at most one bit.
- **Ignoring relative phase.**

---

## Exam notes

**Memorise**

- $\lvert\psi\rangle = \alpha\lvert0\rangle+\beta\lvert1\rangle$, $|\alpha|^2+|\beta|^2 = 1$
- Global against relative phase
- No-cloning proof

**Likely questions**

1. **What is a qubit?**
   - A two-level quantum system whose state is a normalised superposition of $\lvert0\rangle$ and $\lvert1\rangle$.

2. **How does it differ from a bit?**
   - Superposition, probabilistic measurement with collapse, no cloning, entanglement.

3. **How many real parameters fix a qubit state?**
   - Two (normalisation and global phase remove two of four).

4. **Give two physical realisations.**
   - Electron spin and photon polarisation.
