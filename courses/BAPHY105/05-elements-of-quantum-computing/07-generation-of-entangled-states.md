---
title: "Generation of Entangled States"
summary: "The Hadamard and CNOT circuit for all four Bell states, Bell measurement, the three qubit GHZ state and a small simulator."
---

# Generation of Entangled States

Single-qubit gates alone can never entangle: $U\otimes V$ maps products to products. An entangling gate such as **CNOT** is required.

**Recipe:** Hadamard on the first qubit, then CNOT with that qubit as control.

```text
   |x> ---[H]----*----
                 |
   |y> ---------(+)---      output: Bell state
```

$$U_{\text{Bell}} = \text{CNOT}\,(H\otimes I)$$

---

## 1. Step by Step for Input 00

| Step | State |
| :--- | :--- |
| Start | $\lvert00\rangle$ |
| $H$ on first | $(\lvert00\rangle+\lvert10\rangle)/\sqrt2$ |
| CNOT | $(\lvert00\rangle+\lvert11\rangle)/\sqrt2 = \lvert\Phi^+\rangle$ |

## 2. All Four Inputs

| Input $xy$ | After $H$ | After CNOT | Bell state |
| :---: | :--- | :--- | :---: |
| 00 | $(\lvert00\rangle+\lvert10\rangle)/\sqrt2$ | $(\lvert00\rangle+\lvert11\rangle)/\sqrt2$ | $\Phi^+$ |
| 01 | $(\lvert01\rangle+\lvert11\rangle)/\sqrt2$ | $(\lvert01\rangle+\lvert10\rangle)/\sqrt2$ | $\Psi^+$ |
| 10 | $(\lvert00\rangle-\lvert10\rangle)/\sqrt2$ | $(\lvert00\rangle-\lvert11\rangle)/\sqrt2$ | $\Phi^-$ |
| 11 | $(\lvert01\rangle-\lvert11\rangle)/\sqrt2$ | $(\lvert01\rangle-\lvert10\rangle)/\sqrt2$ | $\Psi^-$ |

General formula:

$$\lvert\beta_{xy}\rangle = \frac{\lvert0,y\rangle+(-1)^x\lvert1,\bar y\rangle}{\sqrt2}$$

**Reading it:** $y$ decides $\Phi$ or $\Psi$ (equal or opposite bits); $x$ decides the sign.

---

## 3. Matrix Form

$$\text{CNOT}(H\otimes I) = \frac{1}{\sqrt2}\begin{pmatrix}1&0&1&0\\0&1&0&1\\0&1&0&-1\\1&0&-1&0\end{pmatrix}$$

The **columns** are $\Phi^+$, $\Psi^+$, $\Phi^-$, $\Psi^-$.

---

## 4. Bell Measurement

Run the circuit **backwards**: CNOT first, then $H$. Each Bell state becomes a distinct basis state, which an ordinary measurement identifies.

```text
   ----*----[H]----[M]  gives x
       |
   ---(+)----------[M]  gives y
```

---

## 5. Controlling the Amount of Entanglement

Replace $H$ by $R_y(\theta)$, where $R_y(\theta)\lvert0\rangle = \cos\frac\theta2\lvert0\rangle+\sin\frac\theta2\lvert1\rangle$:

$$\text{CNOT}\,(R_y(\theta)\otimes I)\lvert00\rangle = \cos\frac\theta2\lvert00\rangle+\sin\frac\theta2\lvert11\rangle$$

Concurrence $C = \sin\theta$: zero at $\theta = 0$, maximum at $\theta = 90^\circ$.

---

## 6. Three Qubits: GHZ State

```text
   |0> ---[H]---*----*---
                |    |
   |0> --------(+)---|---
                     |
   |0> -------------(+)--
```

$$\lvert\text{GHZ}\rangle = \frac{\lvert000\rangle+\lvert111\rangle}{\sqrt2}$$

---

## 7. Simulator

A small state-vector simulator with numpy. Qubit 0 is the leftmost.

```python
import numpy as np

H = np.array([[1, 1], [1, -1]]) / np.sqrt(2)
X = np.array([[0, 1], [1, 0]])

def one(gate, q, n):
    op = np.eye(1)
    for i in range(n):
        op = np.kron(op, gate if i == q else np.eye(2))
    return op

def cnot(c, t, n):
    op = np.zeros((2**n, 2**n))
    for b in range(2**n):
        flip = (b >> (n - 1 - c)) & 1
        op[b ^ (flip << (n - 1 - t)), b] = 1
    return op

def show(s, n):
    return "  ".join(f"{s[i]:+.4f}|{i:0{n}b}>" for i in range(len(s)) if abs(s[i]) > 1e-9)

U = cnot(0, 1, 2) @ one(H, 0, 2)
for i in range(4):
    print(f"input {i:02b}:", show(U[:, i], 2))

back = U.conj().T @ (np.array([0, 1, -1, 0]) / np.sqrt(2))
print("Bell measurement of Psi-:", show(back, 2))

state = np.zeros(8); state[0] = 1
for G in (one(H, 0, 3), cnot(0, 1, 3), cnot(0, 2, 3)):
    state = G @ state
print("GHZ:", show(state, 3))

rng = np.random.default_rng(5)
p = U[:, 0]**2
print("1000 shots of Phi+:", dict(zip(["00", "01", "10", "11"], rng.multinomial(1000, p / p.sum()).tolist())))
```

```text
input 00: +0.7071|00>  +0.7071|11>
input 01: +0.7071|01>  +0.7071|10>
input 10: +0.7071|00>  -0.7071|11>
input 11: +0.7071|01>  -0.7071|10>
Bell measurement of Psi-: +1.0000|11>
GHZ: +0.7071|000>  +0.7071|111>
1000 shots of Phi+: {'00': 515, '01': 0, '10': 0, '11': 485}
```

---

## 8. Worked Examples

### Example 1: trace a variant

Input $\lvert00\rangle$, then $H$ on first, CNOT, then $X$ on second: $\Phi^+\to(\lvert01\rangle+\lvert10\rangle)/\sqrt2 = \Psi^+$.

### Example 2: wrong order

CNOT first, then $H$, on $\lvert00\rangle$: CNOT does nothing, $H$ gives $\lvert+\rangle\lvert0\rangle$. **Not** entangled.

### Example 3: Hadamard on the target

$H$ on the **second** qubit of $\lvert00\rangle$, then CNOT: $\lvert0\rangle\lvert+\rangle$. The control is 0, so nothing happens. No entanglement.

---

## Further Worked Problems

### A partly entangled state

Use $R_y(60^\circ)$ on the first qubit instead of $H$:

1. $R_y(60^\circ)\lvert0\rangle = 0.866\lvert0\rangle+0.5\lvert1\rangle$.
2. After CNOT: $0.866\lvert00\rangle+0.5\lvert11\rangle$.
3. Probabilities: $P(00) = 0.75$, $P(11) = 0.25$.
4. Concurrence: $2\times0.866\times0.5 = 0.866 = \sin60^\circ$.

---

## 9. Common Mistakes

- **Putting $H$ on the target.**
- **Reversing the order** of $H$ and CNOT.
- **Mixing up which input gives which Bell state:** 01 gives $\Psi^+$, 10 gives $\Phi^-$.
- **Thinking any CNOT entangles.** It needs a control in superposition.

---

## Exam notes

**Memorise**

- Circuit: $H$ on control, then CNOT
- $00\to\Phi^+$, $01\to\Psi^+$, $10\to\Phi^-$, $11\to\Psi^-$
- Bell measurement is the reverse circuit

**Likely questions**

1. **Show how to create $(\lvert00\rangle+\lvert11\rangle)/\sqrt2$.**
   - Section 1.

2. **How to get $\Psi^-$?**
   - Start from $\lvert11\rangle$ and apply the same circuit.

3. **Can local gates create entanglement?**
   - No.

4. **What is the GHZ state?**
   - $(\lvert000\rangle+\lvert111\rangle)/\sqrt2$, made with $H$ and two CNOTs.
