---
title: "Two-Qubit Gates: CNOT"
summary: "The controlled NOT gate, its truth table and matrix, action on superpositions, phase kickback, reversed control and related gates."
---

# Two-Qubit Gates: CNOT

**CNOT** (controlled NOT) acts on two qubits: **flip the target if the control is 1**.

$$\text{CNOT}\lvert a\rangle\lvert b\rangle = \lvert a\rangle\lvert b\oplus a\rangle$$

Here $\oplus$ is addition modulo 2 (XOR), and the **first qubit is the control**.

```text
   control  a ----*---- a
                  |
   target   b ---(+)--- a XOR b
```

---

## 1. Truth Table and Matrix

| Input | Output |
| :---: | :---: |
| 00 | 00 |
| 01 | 01 |
| 10 | 11 |
| 11 | 10 |

$$\text{CNOT} = \begin{pmatrix}1&0&0&0\\0&1&0&0\\0&0&0&1\\0&0&1&0\end{pmatrix} = \lvert0\rangle\langle0\rvert\otimes I+\lvert1\rangle\langle1\rvert\otimes X$$

- Unitary and Hermitian; $\text{CNOT}^2 = I$.
- On amplitudes it **swaps** $c_{10}$ and $c_{11}$.

---

## 2. On Superpositions

Because it is linear:

$$\text{CNOT}\,(c_{00},c_{01},c_{10},c_{11}) = (c_{00},c_{01},c_{11},c_{10})$$

With the control in superposition and target $\lvert0\rangle$:

$$(\alpha\lvert0\rangle+\beta\lvert1\rangle)\lvert0\rangle\ \to\ \alpha\lvert00\rangle+\beta\lvert11\rangle$$

This is **entangled** when $\alpha,\beta\ne0$. It is **not** a copy of the control: a copy would be $(\alpha\lvert0\rangle+\beta\lvert1\rangle)^{\otimes2}$.

---

## 3. Phase Kickback

$$\text{CNOT}\,\lvert+\rangle\lvert-\rangle = \lvert-\rangle\lvert-\rangle$$

The **control** changes although it is "only controlling". Reason: $X\lvert-\rangle = -\lvert-\rangle$, so the $\lvert1\rangle$ branch of the control picks up a minus sign.

| Input (control, target) | Output |
| :--- | :--- |
| $\lvert++\rangle$ | $\lvert++\rangle$ |
| $\lvert+-\rangle$ | $\lvert--\rangle$ |
| $\lvert-+\rangle$ | $\lvert-+\rangle$ |
| $\lvert--\rangle$ | $\lvert+-\rangle$ |

So in the $\pm$ basis, control and target **swap roles**:

$$(H\otimes H)\,\text{CNOT}\,(H\otimes H) = \text{CNOT with the second qubit as control}$$

---

## 4. Related Two-Qubit Gates

| Gate | Action | Matrix |
| :--- | :--- | :--- |
| CZ | minus sign on $\lvert11\rangle$ | $\mathrm{diag}(1,1,1,-1)$ |
| SWAP | exchanges the qubits | swaps $c_{01}$, $c_{10}$ |
| Reversed CNOT | second controls first | swaps $c_{01}$, $c_{11}$ |

- $\text{CZ} = (I\otimes H)\,\text{CNOT}\,(I\otimes H)$
- SWAP = three CNOTs with alternating direction.
- CNOT together with all single-qubit gates is **universal**: any unitary can be built from them.

---

## 5. Worked Examples

### Example 1: apply CNOT to a state

$\lvert\psi\rangle = 0.5\lvert00\rangle+0.5i\lvert01\rangle+0.1\lvert10\rangle+0.7\lvert11\rangle$. Check: $0.25+0.25+0.01+0.49 = 1$.

Output: $0.5\lvert00\rangle+0.5i\lvert01\rangle+0.7\lvert10\rangle+0.1\lvert11\rangle$.

### Example 2: unentangling

$\text{CNOT}\,(\lvert00\rangle+\lvert11\rangle)/\sqrt2 = (\lvert00\rangle+\lvert10\rangle)/\sqrt2 = \lvert+\rangle\lvert0\rangle$.

### Example 3: SWAP check on $\lvert10\rangle$

CNOT (control first): $\lvert11\rangle$. CNOT (control second): $\lvert01\rangle$. CNOT (control first): $\lvert01\rangle$. Swapped.

```python
import numpy as np

I, X = np.eye(2), np.array([[0, 1], [1, 0]])
H = np.array([[1, 1], [1, -1]]) / np.sqrt(2)
P0, P1 = np.diag([1, 0]), np.diag([0, 1])
CNOT = np.kron(P0, I) + np.kron(P1, X)        # control = first qubit
TONC = np.kron(I, P0) + np.kron(X, P1)        # control = second qubit
print(CNOT.astype(int))

for b in range(4):
    out = CNOT @ np.eye(4)[b]
    print(f"{b:02b} -> {int(np.argmax(out)):02b}")

HH = np.kron(H, H)
print("HH CNOT HH = reversed CNOT:", np.allclose(HH @ CNOT @ HH, TONC))
print("CZ:", np.round(np.diag(np.kron(I, H) @ CNOT @ np.kron(I, H))).astype(int))
SWAP = CNOT @ TONC @ CNOT
print("SWAP |10> =", (SWAP @ [0, 0, 1, 0]).astype(int))

plus, minus = np.array([1, 1])/np.sqrt(2), np.array([1, -1])/np.sqrt(2)
print("kickback:", np.allclose(CNOT @ np.kron(plus, minus), np.kron(minus, minus)))
```

```text
[[1 0 0 0]
 [0 1 0 0]
 [0 0 0 1]
 [0 0 1 0]]
00 -> 00
01 -> 01
10 -> 11
11 -> 10
HH CNOT HH = reversed CNOT: True
CZ: [ 1  1  1 -1]
SWAP |10> = [0 1 0 0]
kickback: True
```

---

## Further Worked Problems

### Control and target both in superposition

Input: control $0.6\lvert0\rangle+0.8\lvert1\rangle$, target $\lvert-\rangle$.

1. Before: $\frac{1}{\sqrt2}(0.6, -0.6, 0.8, -0.8)$.
2. CNOT swaps the last two: $\frac{1}{\sqrt2}(0.6, -0.6, -0.8, 0.8)$.
3. Factorise: $(0.6\lvert0\rangle-0.8\lvert1\rangle)\otimes\lvert-\rangle$.

The target is unchanged and the control's relative phase flipped. The output is still a product state: CNOT does not entangle every input.

---

## 6. Common Mistakes

- **Flipping the control** instead of the target.
- **Swapping the wrong amplitudes** (01 and 11 is the reversed gate).
- **"CNOT copies a qubit."** Only basis states.
- **Assuming the control never changes.** See phase kickback.

---

## Exam notes

**Memorise**

- Truth table and matrix
- $\lvert a,b\rangle\to\lvert a,a\oplus b\rangle$
- CNOT is unitary, self inverse, entangling

**Likely questions**

1. **Write the CNOT matrix.**
   - Section 1.

2. **Output for $\lvert10\rangle$?**
   - $\lvert11\rangle$.

3. **Can CNOT be written as $A\otimes B$?**
   - No, otherwise it could not create entanglement.

4. **What does CNOT do to $\lvert+\rangle\lvert0\rangle$?**
   - Produces $\Phi^+$.
