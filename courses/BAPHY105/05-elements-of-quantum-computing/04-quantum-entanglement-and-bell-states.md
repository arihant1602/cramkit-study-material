---
title: "Quantum Entanglement and Bell States"
summary: "Definition and test of entanglement, the four Bell states, their correlations, why no signal is sent and what the Bell inequality shows."
---

# Quantum Entanglement and Bell States

A two-qubit state is **entangled** if it **cannot** be written as $\lvert a\rangle\otimes\lvert b\rangle$. The pair has a definite state while neither qubit has one of its own.

---

## 1. Test for Entanglement

For $\lvert\psi\rangle = \sum c_{ab}\lvert ab\rangle$ define the **concurrence**

$$C = 2\,|c_{00}c_{11}-c_{01}c_{10}|$$

- $C = 0$: product state.
- $0<C<1$: partly entangled.
- $C = 1$: maximally entangled.

**Proof that $\Phi^+$ does not factorise.** We would need $ac = bd = \frac{1}{\sqrt2}$ and $ad = bc = 0$. But $ad = 0$ forces $a = 0$ or $d = 0$, which makes $ac$ or $bd$ zero. Contradiction.

---

## 2. The Four Bell States

| Name | State | Vector $\times\sqrt2$ |
| :--- | :--- | :--- |
| $\lvert\Phi^+\rangle$ | $(\lvert00\rangle+\lvert11\rangle)/\sqrt2$ | $(1,0,0,1)$ |
| $\lvert\Phi^-\rangle$ | $(\lvert00\rangle-\lvert11\rangle)/\sqrt2$ | $(1,0,0,-1)$ |
| $\lvert\Psi^+\rangle$ | $(\lvert01\rangle+\lvert10\rangle)/\sqrt2$ | $(0,1,1,0)$ |
| $\lvert\Psi^-\rangle$ | $(\lvert01\rangle-\lvert10\rangle)/\sqrt2$ | $(0,1,-1,0)$ |

- They are **orthonormal** and form the **Bell basis**.
- Each is maximally entangled.
- One gate on **one** qubit turns $\Phi^+$ into any of them:

| Apply to first qubit of $\Phi^+$ | Result |
| :--- | :--- |
| $I$ | $\Phi^+$ |
| $Z$ | $\Phi^-$ |
| $X$ | $\Psi^+$ |
| $ZX$ | $\Psi^-$ |

---

## 3. Correlations

Measure both qubits of $\Phi^+$ in the $Z$ basis: results are 00 or 11, each with probability $\frac12$. Each qubit alone looks like a fair coin, yet the two **always agree**.

It also holds in the $X$ basis:

$$\lvert\Phi^+\rangle = \frac{\lvert++\rangle+\lvert--\rangle}{\sqrt2}$$

A classical pair of coins prepared as "both 0 or both 1" agrees in $Z$ but **not** in $X$. That is the difference.

| State | $\langle ZZ\rangle$ | $\langle XX\rangle$ | $\langle YY\rangle$ |
| :--- | :---: | :---: | :---: |
| $\Phi^+$ | +1 | +1 | -1 |
| $\Phi^-$ | +1 | -1 | +1 |
| $\Psi^+$ | -1 | +1 | +1 |
| $\Psi^-$ | -1 | -1 | -1 |

---

## 4. No Faster-Than-Light Signalling

Alice measuring her qubit instantly fixes what Bob will find, but Alice **cannot choose** the result. Bob's own statistics are 50-50 whatever Alice does. Information needs a classical channel.

---

## 5. Bell Inequality (CHSH)

Alice measures $A$ or $A'$, Bob $B$ or $B'$, all giving $\pm1$. Define

$$S = \langle AB\rangle-\langle AB'\rangle+\langle A'B\rangle+\langle A'B'\rangle$$

- Any theory with pre-set local values gives $|S|\le2$.
- Quantum mechanics with $\Phi^+$ reaches $2\sqrt2 = 2.828$.

Experiments agree with quantum mechanics, so **local hidden variables** are ruled out.

---

## 6. Uses

- **Teleportation:** move an unknown state using one Bell pair and two classical bits.
- **Superdense coding:** send two bits by sending one qubit of a shared pair.
- **Quantum key distribution** (E91) and quantum error correction.

---

## 7. Worked Examples

### Example 1: classify

| State | $c_{00}c_{11}-c_{01}c_{10}$ | $C$ | Verdict |
| :--- | :--- | :--- | :--- |
| $(\lvert00\rangle+\lvert01\rangle)/\sqrt2$ | 0 | 0 | product $\lvert0\rangle\lvert+\rangle$ |
| $\frac12(\lvert00\rangle+\lvert01\rangle+\lvert10\rangle-\lvert11\rangle)$ | $-\frac12$ | 1 | entangled |
| $0.6\lvert00\rangle+0.8\lvert11\rangle$ | 0.48 | 0.96 | entangled |

### Example 2: one qubit of a Bell pair

For $\Phi^+$, the first qubit has $\langle X\rangle = \langle Y\rangle = \langle Z\rangle = 0$: Bloch vector at the **centre** of the sphere. It is completely mixed.

```python
import numpy as np

I = np.eye(2)
X = np.array([[0, 1], [1, 0]])
Y = np.array([[0, -1j], [1j, 0]])
Z = np.diag([1, -1])
r = 1 / np.sqrt(2)
bell = {"Phi+": r*np.array([1, 0, 0, 1]), "Phi-": r*np.array([1, 0, 0, -1]),
        "Psi+": r*np.array([0, 1, 1, 0]), "Psi-": r*np.array([0, 1, -1, 0])}
ev = lambda op, s: round(float(np.vdot(s, op @ s).real), 4) + 0.0

for name, s in bell.items():
    C = 2 * abs(s[0]*s[3] - s[1]*s[2])
    print(name, "C =", round(float(C), 4), " ZZ,XX,YY =",
          [ev(np.kron(P, P), s) for P in (Z, X, Y)],
          " qubit 1:", [ev(np.kron(P, I), s) for P in (X, Y, Z)])

A, A2 = Z, X
B, B2 = (Z + X) * r, (X - Z) * r
s = bell["Phi+"]
S = ev(np.kron(A, B), s) - ev(np.kron(A, B2), s) + ev(np.kron(A2, B), s) + ev(np.kron(A2, B2), s)
print("CHSH S =", round(S, 3), "  2*sqrt2 =", round(2*2**0.5, 3))
```

```text
Phi+ C = 1.0  ZZ,XX,YY = [1.0, 1.0, -1.0]  qubit 1: [0.0, 0.0, 0.0]
Phi- C = 1.0  ZZ,XX,YY = [1.0, -1.0, 1.0]  qubit 1: [0.0, 0.0, 0.0]
Psi+ C = 1.0  ZZ,XX,YY = [-1.0, 1.0, 1.0]  qubit 1: [0.0, 0.0, 0.0]
Psi- C = 1.0  ZZ,XX,YY = [-1.0, -1.0, -1.0]  qubit 1: [0.0, 0.0, 0.0]
CHSH S = 2.828   2*sqrt2 = 2.828
```

---

## 8. Common Mistakes

- **"Entanglement sends messages instantly."** It does not.
- **"Superposition and entanglement are the same."** $\lvert+\rangle\lvert+\rangle$ is a superposition and not entangled.
- **Judging from the number of terms.** A state with four terms may be a product.
- **Mixing up $\Phi$ and $\Psi$:** $\Phi$ has equal bits, $\Psi$ opposite.

---

## Exam notes

**Memorise**

- Four Bell states
- Test $c_{00}c_{11}\ne c_{01}c_{10}$
- CHSH: classical 2, quantum $2\sqrt2$

**Likely questions**

1. **Define entanglement.**
   - A composite state that is not a tensor product of states of its parts.

2. **Prove a Bell state is entangled.**
   - Section 1.

3. **After measuring the first qubit of $\Psi^+$ as 0, what is the second?**
   - 1, with certainty.

4. **Why is no signal sent?**
   - The local statistics of each side do not depend on the other side's action.
