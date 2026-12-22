---
title: "Single-Qubit Gates: Pauli and Hadamard"
summary: "The X, Y, Z and Hadamard gates with matrices, actions, Bloch sphere rotations, identities and worked circuits."
---

# Single-Qubit Gates: Pauli and Hadamard

A quantum gate is a **unitary** matrix. Unitary means probability is preserved and every gate can be **undone**. A single-qubit gate is $2\times2$.

Gates are **linear**: find what they do to $\lvert0\rangle$ and $\lvert1\rangle$, and you know what they do to every state.

---

## 1. The Gates

| Gate | Matrix | $\lvert0\rangle\to$ | $\lvert1\rangle\to$ | Effect |
| :--- | :--- | :--- | :--- | :--- |
| $I$ | $\begin{pmatrix}1&0\\0&1\end{pmatrix}$ | $\lvert0\rangle$ | $\lvert1\rangle$ | nothing |
| $X$ | $\begin{pmatrix}0&1\\1&0\end{pmatrix}$ | $\lvert1\rangle$ | $\lvert0\rangle$ | bit flip (NOT) |
| $Y$ | $\begin{pmatrix}0&-i\\i&0\end{pmatrix}$ | $i\lvert1\rangle$ | $-i\lvert0\rangle$ | bit and phase flip |
| $Z$ | $\begin{pmatrix}1&0\\0&-1\end{pmatrix}$ | $\lvert0\rangle$ | $-\lvert1\rangle$ | phase flip |
| $H$ | $\dfrac{1}{\sqrt2}\begin{pmatrix}1&1\\1&-1\end{pmatrix}$ | $\lvert+\rangle$ | $\lvert-\rangle$ | creates superposition |

Also common: $S = \mathrm{diag}(1,i)$ and $T = \mathrm{diag}(1,e^{i\pi/4})$, with $S^2 = Z$ and $T^2 = S$.

On a general state:

$$X\begin{pmatrix}\alpha\\\beta\end{pmatrix} = \begin{pmatrix}\beta\\\alpha\end{pmatrix},\quad Z\begin{pmatrix}\alpha\\\beta\end{pmatrix} = \begin{pmatrix}\alpha\\-\beta\end{pmatrix},\quad H\begin{pmatrix}\alpha\\\beta\end{pmatrix} = \frac{1}{\sqrt2}\begin{pmatrix}\alpha+\beta\\\alpha-\beta\end{pmatrix}$$

---

## 2. On the Bloch Sphere

| Gate | $(x,y,z)\to$ |
| :--- | :--- |
| $X$ | $(x,-y,-z)$ |
| $Y$ | $(-x,y,-z)$ |
| $Z$ | $(-x,-y,z)$ |
| $H$ | $(z,-y,x)$ |

---

## 3. Identities

| Identity | Meaning |
| :--- | :--- |
| $X^2 = Y^2 = Z^2 = H^2 = I$ | each is its own inverse |
| $HXH = Z$ | a bit flip in one basis is a phase flip in the other |
| $HZH = X$ | |
| $HYH = -Y$ | |
| $H = (X+Z)/\sqrt2$ | |
| $XY = iZ$, $XZ = -ZX$ | Pauli algebra |

---

## 4. Interference With Two Hadamards

```text
   |0> ---[H]--- |+> ---[H]--- |0>        always 0

   |0> ---[H]---[M]---[H]---[M]           50 / 50 at the end
```

- Without the middle measurement: the two paths to $\lvert1\rangle$ have amplitudes $+\frac12$ and $-\frac12$ and **cancel**.
- With it: the state collapses and the interference is lost.

This is the heart of quantum algorithms.

---

## 5. Worked Examples

### Example 1: apply H to a tilted state

$\lvert\psi\rangle = \dfrac{\sqrt3}{2}\lvert0\rangle+\dfrac12\lvert1\rangle$.

$$H\lvert\psi\rangle = \frac{\sqrt3+1}{2\sqrt2}\lvert0\rangle+\frac{\sqrt3-1}{2\sqrt2}\lvert1\rangle$$

$P(0) = \dfrac{2+\sqrt3}{4} = 0.933$ and $P(1) = 0.067$.

### Example 2: a sequence

Apply $H$, then $Z$, then $H$ to $\lvert0\rangle$.

1. $H\lvert0\rangle = \lvert+\rangle$.
2. $Z\lvert+\rangle = \lvert-\rangle$.
3. $H\lvert-\rangle = \lvert1\rangle$.

So $HZH\lvert0\rangle = X\lvert0\rangle$.

### Example 3: is a matrix a gate?

$M = \begin{pmatrix}1&1\\0&1\end{pmatrix}$: $M^\dagger M = \begin{pmatrix}1&1\\1&2\end{pmatrix}\ne I$. Not a quantum gate.

```python
import numpy as np

X = np.array([[0, 1], [1, 0]])
Y = np.array([[0, -1j], [1j, 0]])
Z = np.diag([1, -1])
H = np.array([[1, 1], [1, -1]]) / np.sqrt(2)

print("unitary:", all(np.allclose(G.conj().T @ G, np.eye(2)) for G in (X, Y, Z, H)))
print("HXH=Z", np.allclose(H @ X @ H, Z), " HZH=X", np.allclose(H @ Z @ H, X),
      " HYH=-Y", np.allclose(H @ Y @ H, -Y), " H=(X+Z)/r2", np.allclose(H, (X + Z)/np.sqrt(2)))

psi = np.array([np.sqrt(3)/2, 0.5])
out = H @ psi
print("H psi =", out.round(4), " probabilities =", (np.abs(out)**2).round(4))
print("HZH|0> =", np.round(H @ Z @ H @ [1, 0], 6) + 0.0)

def bloch(s):
    return np.array([np.vdot(s, M @ s).real for M in (X, Y, Z)]).round(4) + 0.0
s = np.array([1, 1 + 1j]) / np.sqrt(3)
print("before", bloch(s), " after H", bloch(H @ s))
```

```text
unitary: True
HXH=Z True  HZH=X True  HYH=-Y True  H=(X+Z)/r2 True
H psi = [0.9659 0.2588]  probabilities = [0.933 0.067]
HZH|0> = [0. 1.]
before [ 0.6667  0.6667 -0.3333]  after H [-0.3333 -0.6667  0.6667]
```

---

## Further Worked Problems

### A phase shift between two Hadamards

Apply $H$, then the phase gate $P(\phi) = \mathrm{diag}(1,e^{i\phi})$, then $H$ to $\lvert0\rangle$.

$$HP(\phi)H\lvert0\rangle = \frac{1+e^{i\phi}}{2}\lvert0\rangle+\frac{1-e^{i\phi}}{2}\lvert1\rangle$$

$$P(0) = \cos^2\frac\phi2,\qquad P(1) = \sin^2\frac\phi2$$

For $\phi = 60^\circ$: $P(0) = 0.75$, $P(1) = 0.25$. A phase that cannot be seen directly becomes a measurable probability. This is a qubit version of the double slit.

---

## 6. Common Mistakes

- **Applying gates in the wrong order.** Circuit $H$ then $Z$ is the matrix $ZH$.
- **Forgetting $1/\sqrt2$** in $H$.
- **"H gives a random bit."** $H$ is deterministic; only measurement is random.
- **"$Z$ does nothing because probabilities are unchanged."** It changes the relative phase.

---

## Exam notes

**Memorise**

- Matrices of $X$, $Y$, $Z$, $H$ and their action on $\lvert0\rangle$, $\lvert1\rangle$
- $HXH = Z$, $HZH = X$, all self inverse

**Likely questions**

1. **Why must gates be unitary?**
   - To preserve normalisation; also makes them reversible.

2. **What is $X\lvert+\rangle$?**
   - $\lvert+\rangle$.

3. **What is $H\lvert+\rangle$?**
   - $\lvert0\rangle$.

4. **Which gate makes a superposition from $\lvert0\rangle$?**
   - Hadamard.
