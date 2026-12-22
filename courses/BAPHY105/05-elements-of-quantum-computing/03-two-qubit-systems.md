---
title: "Two-Qubit Systems"
summary: "The four dimensional state space, joint and partial measurement, product states and how single qubit gates act on one of two qubits."
---

# Two-Qubit Systems

Two qubits live in $\mathbb C^2\otimes\mathbb C^2$, a **four** dimensional space:

$$\lvert\psi\rangle = c_{00}\lvert00\rangle+c_{01}\lvert01\rangle+c_{10}\lvert10\rangle+c_{11}\lvert11\rangle,\qquad\sum|c_{ab}|^2 = 1$$

**Convention:** in $\lvert ab\rangle$, $a$ is the **first** qubit and $b$ the second. The column order is 00, 01, 10, 11.

---

## 1. Building From Two Single Qubits

If the qubits are prepared independently:

$$(\alpha\lvert0\rangle+\beta\lvert1\rangle)\otimes(\gamma\lvert0\rangle+\delta\lvert1\rangle) = \alpha\gamma\lvert00\rangle+\alpha\delta\lvert01\rangle+\beta\gamma\lvert10\rangle+\beta\delta\lvert11\rangle$$

A product state needs 4 real numbers. A general two-qubit state needs 6. The extra states are **entangled**.

---

## 2. Measurement

### Both qubits

Result $ab$ occurs with probability $|c_{ab}|^2$.

### Only one qubit

| Measure | Probability of 0 | Remaining state (normalise) |
| :--- | :--- | :--- |
| First | $\lvert c_{00}\rvert^2+\lvert c_{01}\rvert^2$ | $c_{00}\lvert00\rangle+c_{01}\lvert01\rangle$ |
| Second | $\lvert c_{00}\rvert^2+\lvert c_{10}\rvert^2$ | $c_{00}\lvert00\rangle+c_{10}\lvert10\rangle$ |

---

## 3. Gates on One Qubit of Two

- Gate $U$ on the first qubit: $U\otimes I$.
- Gate $U$ on the second: $I\otimes U$.
- Gates $U$ and $V$ on both: $U\otimes V$.

$$H\otimes I = \frac{1}{\sqrt2}\begin{pmatrix}1&0&1&0\\0&1&0&1\\1&0&-1&0\\0&1&0&-1\end{pmatrix}$$

---

## 4. Circuit Notation

```text
   q0 (first)   |0> ---[H]---------[M]
                                    
   q1 (second)  |0> ---------[X]---[M]

   time runs left to right; the top wire is the first qubit
```

The state after the gates is $(I\otimes X)(H\otimes I)\lvert00\rangle$: the **rightmost** matrix acts first.

---

## 5. Worked Examples

### Example 1: the circuit above

1. Start $\lvert00\rangle$.
2. $H$ on first: $(\lvert00\rangle+\lvert10\rangle)/\sqrt2$.
3. $X$ on second: $(\lvert01\rangle+\lvert11\rangle)/\sqrt2 = \lvert+\rangle\lvert1\rangle$.

### Example 2: partial measurement

$\lvert\psi\rangle = \dfrac{\lvert00\rangle+\lvert01\rangle+\sqrt2\lvert11\rangle}{2}$.

- $P(\text{first} = 0) = \frac14+\frac14 = \frac12$, leaving $\lvert0\rangle\lvert+\rangle$.
- $P(\text{first} = 1) = \frac12$, leaving $\lvert11\rangle$.
- $P(\text{second} = 1) = \frac14+\frac12 = \frac34$.

### Example 3: $H\otimes H$

$$(H\otimes H)\lvert00\rangle = \lvert+\rangle\lvert+\rangle = \tfrac12(\lvert00\rangle+\lvert01\rangle+\lvert10\rangle+\lvert11\rangle)$$

With $n$ Hadamards on $n$ zeros you get all $2^n$ strings with equal amplitude.

```python
import numpy as np

I = np.eye(2)
H = np.array([[1, 1], [1, -1]]) / np.sqrt(2)
X = np.array([[0, 1], [1, 0]])
ket00 = np.array([1, 0, 0, 0])

print("circuit:", np.round(np.kron(I, X) @ np.kron(H, I) @ ket00, 4))
print("HH|00>:", np.round(np.kron(H, H) @ ket00, 4))

psi = np.array([1, 1, 0, np.sqrt(2)]) / 2
P = np.abs(psi.reshape(2, 2))**2            # rows: first qubit, columns: second
print("first qubit 0,1 :", P.sum(axis=1).round(4))
print("second qubit 0,1:", P.sum(axis=0).round(4))
after = psi.reshape(2, 2)[0]
print("second qubit after first = 0:", np.round(after / np.linalg.norm(after), 4))
```

```text
circuit: [0.     0.7071 0.     0.7071]
HH|00>: [0.5 0.5 0.5 0.5]
first qubit 0,1 : [0.5 0.5]
second qubit 0,1: [0.25 0.75]
second qubit after first = 0: [0.7071 0.7071]
```

---

## Further Worked Problems

### Problem 1: a state with complex amplitudes

$\lvert\psi\rangle = \frac15(\lvert00\rangle+2i\lvert01\rangle-2\lvert10\rangle+4\lvert11\rangle)$.

1. Normalisation: $(1+4+4+16)/25 = 1$.
2. Outcome probabilities: 00: 0.04, 01: 0.16, 10: 0.16, 11: 0.64.
3. First qubit gives 0 with probability $0.04+0.16 = 0.20$. The state is then $\lvert0\rangle\otimes(\lvert0\rangle+2i\lvert1\rangle)/\sqrt5$.
4. First qubit gives 1 with probability $0.80$. The state is then $\lvert1\rangle\otimes(-\lvert0\rangle+2\lvert1\rangle)/\sqrt5$.
5. Concurrence: $2\lvert c_{00}c_{11}-c_{01}c_{10}\rvert = 2\lvert4+4i\rvert/25 = 0.453$. The state is partly entangled.

The leftover state of the second qubit depends on the first result. That dependence is the sign of entanglement.

### Problem 2: factorise a product state

$\lvert\psi\rangle = \frac12(\lvert00\rangle-\lvert01\rangle+\lvert10\rangle-\lvert11\rangle)$.

- Test: $c_{00}c_{11}-c_{01}c_{10} = -\frac14+\frac14 = 0$, so it is a product.
- Group by the first qubit: $\frac12(\lvert0\rangle+\lvert1\rangle)(\lvert0\rangle-\lvert1\rangle) = \lvert+\rangle\lvert-\rangle$.

### Problem 3: count the parameters

| Qubits | Complex amplitudes | Real parameters, general state | Real parameters, product state |
| :---: | :---: | :---: | :---: |
| 1 | 2 | 2 | 2 |
| 2 | 4 | 6 | 4 |
| 3 | 8 | 14 | 6 |

A general state has $2^{n+1}-2$ real parameters and a product state only $2n$.

---

## 6. Common Mistakes

- **Writing $U\otimes I$ for a gate on the second qubit.**
- **Applying matrices in circuit reading order** without reversing.
- **Forgetting to renormalise** after a partial measurement.
- **Assuming the two measurement results are independent.** Only true for product states.

---

## Exam notes

**Memorise**

- General state and basis order
- $U\otimes I$ and $I\otimes U$
- Partial measurement probabilities

**Likely questions**

1. **Dimension of an $n$-qubit space?**
   - $2^n$.

2. **Probability that the second qubit is 0?**
   - $|c_{00}|^2+|c_{10}|^2$.

3. **Write $\lvert1\rangle\otimes\lvert0\rangle$ as a column.**
   - $(0,0,1,0)^T$.

4. **What does $H\otimes H$ do to $\lvert00\rangle$?**
   - Equal superposition of all four states.
