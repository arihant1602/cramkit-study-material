---
title: "Measurement in Quantum Mechanics"
summary: "Projective measurement, the Born rule, state collapse, repeated and incompatible measurements, degenerate outcomes and a simulation."
---

# Measurement in Quantum Mechanics

Before measurement a system can be in a **superposition**. A measurement produces **one definite result** and leaves the system in the matching state. The result is random; only its **probabilities** are fixed by the theory.

---

## 1. Projective Measurement

For observable $A$ with eigenvalues $a$, let $P_a$ be the projector onto the eigenspace of $a$.

| Question | Answer |
| :--- | :--- |
| Which results? | eigenvalues $a$ |
| With what probability? | $p(a) = \langle\psi\rvert P_a\lvert\psi\rangle$ |
| State afterwards? | $\dfrac{P_a\lvert\psi\rangle}{\sqrt{p(a)}}$ |

- Non-degenerate case: $P_a = \lvert a\rangle\langle a\rvert$, $p(a) = |\langle a\mid\psi\rangle|^2$.
- $\sum_aP_a = I$ ensures $\sum_ap(a) = 1$.
- **Degenerate** case: $P_a = \sum_k\lvert a,k\rangle\langle a,k\rvert$. The state keeps its relative amplitudes inside the eigenspace.

---

## 2. Features With No Classical Counterpart

- **Randomness:** identical preparations give different results.
- **Repeatability:** measuring again at once gives the same result.
- **Disturbance:** measuring an incompatible observable destroys the earlier information.
- **No single-shot readout:** one measurement cannot reveal $\alpha$ and $\beta$. You need many identical copies.
- **No cloning:** an unknown state cannot be copied, so you cannot make those copies from one system.

---

## 3. Worked Example 1: One Qubit

$\lvert\psi\rangle = \dfrac{\sqrt3}{2}\lvert0\rangle+\dfrac{i}{2}\lvert1\rangle$.

| Basis measured | Probabilities |
| :--- | :--- |
| $Z$ $\{\lvert0\rangle,\lvert1\rangle\}$ | $\frac34$, $\frac14$ |
| $X$ $\{\lvert+\rangle,\lvert-\rangle\}$ | $\frac12$, $\frac12$ |
| $Y$ $\{\lvert{+i}\rangle,\lvert{-i}\rangle\}$ | $0.933$, $0.067$ |

Working for $Y$: $\langle{+i}\mid\psi\rangle = \frac{1}{\sqrt2}\left(\frac{\sqrt3}{2}+(-i)\frac i2\right) = \frac{\sqrt3+1}{2\sqrt2}$, whose square is $\frac{2+\sqrt3}{4} = 0.933$.

---

## 4. Worked Example 2: Three Levels With Degeneracy

$$H = E_0\begin{pmatrix}1&0&0\\0&2&0\\0&0&2\end{pmatrix},\qquad\lvert\psi\rangle = \frac13\begin{pmatrix}1\\2\\2\end{pmatrix}$$

- $p(E_0) = \frac19$.
- $p(2E_0) = \frac49+\frac49 = \frac89$.
- After getting $2E_0$: $\dfrac{(0,2,2)^T/3}{\sqrt{8/9}} = \dfrac{(0,1,1)^T}{\sqrt2}$.

The relative weights of the two degenerate components are preserved.

---

## 5. Worked Example 3: Successive Incompatible Measurements

Start in $\lvert0\rangle$.

1. Measure $X$: get $\pm1$ with probability $\frac12$ each. Say $+1$; state $\lvert+\rangle$.
2. Measure $Z$: get $\pm1$ with probability $\frac12$ each.

The original certainty that $Z = +1$ is gone.

---

## 6. Measuring One Qubit of Two

For $\lvert\psi\rangle = \sum c_{ab}\lvert ab\rangle$, the probability that the **first** qubit gives 0 is

$$p(0) = |c_{00}|^2+|c_{01}|^2$$

and the state collapses to $(c_{00}\lvert00\rangle+c_{01}\lvert01\rangle)/\sqrt{p(0)}$.

**Example:** $\lvert\psi\rangle = \frac12\lvert00\rangle+\frac12\lvert01\rangle+\frac{1}{\sqrt2}\lvert11\rangle$.

- $p(0) = \frac14+\frac14 = \frac12$, after which the state is $\lvert0\rangle\lvert+\rangle$.
- $p(1) = \frac12$, after which the state is $\lvert11\rangle$.

---

## 7. Simulating Measurement

```python
import numpy as np

rng = np.random.default_rng(7)
psi = np.array([np.sqrt(3)/2, 0.5j])
bases = {
    "Z": [np.array([1, 0]), np.array([0, 1])],
    "X": [np.array([1, 1])/np.sqrt(2), np.array([1, -1])/np.sqrt(2)],
    "Y": [np.array([1, 1j])/np.sqrt(2), np.array([1, -1j])/np.sqrt(2)],
}
shots = 10000
for name, basis in bases.items():
    p = np.array([abs(np.vdot(b, psi))**2 for b in basis])
    counts = rng.multinomial(shots, p / p.sum())
    print(name, "theory", p.round(4), " counts", counts)

# collapse and repeat: the second Z result always equals the first
first = rng.choice(2, size=shots, p=np.abs(psi)**2)
second = [rng.choice(2, p=np.eye(2)[k]) for k in first]
print("repeat agrees:", bool(np.all(first == second)))
```

```text
Z theory [0.75 0.25]  counts [7505 2495]
X theory [0.5 0.5]  counts [4949 5051]
Y theory [0.933 0.067]  counts [9372  628]
repeat agrees: True
```

---

## Further Worked Problems

### Angular momentum with three outcomes

For $l = 1$,

$$L_x = \frac{\hbar}{\sqrt2}\begin{pmatrix}0&1&0\\1&0&1\\0&1&0\end{pmatrix}$$

$L_x$ is measured on the state $(1,0,0)^T$, which has $L_z = +\hbar$.

1. Eigenvalues: $+\hbar$, $0$, $-\hbar$.
2. Eigenvectors: $(1,\sqrt2,1)^T/2$, $(1,0,-1)^T/\sqrt2$, $(1,-\sqrt2,1)^T/2$.
3. Probabilities (square the first component): $\frac14$, $\frac12$, $\frac14$.
4. If 0 is found, the state becomes $(1,0,-1)^T/\sqrt2$. A following $L_z$ measurement gives $+\hbar$ or $-\hbar$ with probability $\frac12$ each.

---

## 8. Common Mistakes

- **Forgetting to renormalise** after collapse.
- **Adding amplitudes for a degenerate outcome.** Add the probabilities of the orthogonal components.
- **"The particle already had that value."** Superposition is not ignorance of a pre-existing value.
- **Quoting probabilities without normalising** $\psi$ first.

---

## Exam notes

**Memorise**

- $p(a) = \langle\psi\rvert P_a\lvert\psi\rangle$, post state $P_a\lvert\psi\rangle/\sqrt{p(a)}$
- Repeat gives the same result
- Incompatible measurement erases earlier information

**Likely questions**

1. **State the Born rule.**
   - Probability of an outcome is the squared modulus of the amplitude along its eigenstate.

2. **What happens to the state on measurement?**
   - It is projected onto the eigenspace of the result and renormalised.

3. **Can a single measurement determine an unknown qubit state?**
   - No. It yields one bit and destroys the superposition.

4. **For $(\lvert0\rangle+2\lvert1\rangle)/\sqrt5$, what is $p(1)$?**
   - $4/5$.
