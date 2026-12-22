---
title: "Tensor Product of Vector Spaces"
summary: "Building the state space of two systems, the Kronecker product for states and operators, product and entangled states, and the ordering convention."
---

# Tensor Product of Vector Spaces

One qubit lives in $\mathbb{C}^2$. How do we describe **two**? Not by adding the spaces but by **multiplying** them.

If $V$ has basis $\{v_i\}$ (dimension $m$) and $W$ has basis $\{w_j\}$ (dimension $n$), then $V\otimes W$ has basis $\{v_i\otimes w_j\}$ and dimension $mn$.

| Operation | Dimension | Used for |
| :--- | :---: | :--- |
| Direct sum $V\oplus W$ | $m+n$ | either this system or that |
| Tensor product $V\otimes W$ | $mn$ | both systems together |

For $N$ qubits the dimension is $2^N$.

---

## 1. Rules

The product is **bilinear**:

- $a(v\otimes w) = (av)\otimes w = v\otimes(aw)$
- $(v_1+v_2)\otimes w = v_1\otimes w+v_2\otimes w$
- $v\otimes(w_1+w_2) = v\otimes w_1+v\otimes w_2$
- **Not commutative:** $v\otimes w\ne w\otimes v$

Inner product:

$$\langle a\otimes b\mid c\otimes d\rangle = \langle a\mid c\rangle\,\langle b\mid d\rangle$$

Short forms: $\lvert a\rangle\otimes\lvert b\rangle = \lvert a\rangle\lvert b\rangle = \lvert ab\rangle$.

---

## 2. Kronecker Product

$$\begin{pmatrix}a\\b\end{pmatrix}\otimes\begin{pmatrix}c\\d\end{pmatrix} = \begin{pmatrix}a\,c\\a\,d\\b\,c\\b\,d\end{pmatrix}$$

> [!IMPORTANT]
> **Convention in these notes:** the **leftmost** symbol is the **first** qubit. $\lvert ab\rangle$ sits at position $2a+b$, so the order is $\lvert00\rangle, \lvert01\rangle, \lvert10\rangle, \lvert11\rangle$. Some software (for example Qiskit) numbers qubits the other way round.

$$\lvert00\rangle = \begin{pmatrix}1\\0\\0\\0\end{pmatrix}\ \lvert01\rangle = \begin{pmatrix}0\\1\\0\\0\end{pmatrix}\ \lvert10\rangle = \begin{pmatrix}0\\0\\1\\0\end{pmatrix}\ \lvert11\rangle = \begin{pmatrix}0\\0\\0\\1\end{pmatrix}$$

For matrices, replace each entry $A_{ij}$ by the block $A_{ij}B$:

$$A\otimes B = \begin{pmatrix}A_{11}B&A_{12}B\\A_{21}B&A_{22}B\end{pmatrix}$$

### Operators on composite systems

$$(A\otimes B)(\lvert u\rangle\otimes\lvert v\rangle) = A\lvert u\rangle\otimes B\lvert v\rangle$$

- "$A$ on the first qubit only" is $A\otimes I$.
- "$B$ on the second only" is $I\otimes B$.
- Mixed product rule: $(A\otimes B)(C\otimes D) = AC\otimes BD$.
- $(A\otimes B)^\dagger = A^\dagger\otimes B^\dagger$.

---

## 3. Product and Entangled States

A general two-qubit state:

$$\lvert\psi\rangle = c_{00}\lvert00\rangle+c_{01}\lvert01\rangle+c_{10}\lvert10\rangle+c_{11}\lvert11\rangle$$

It is a **product** state if it equals $(a\lvert0\rangle+b\lvert1\rangle)\otimes(c\lvert0\rangle+d\lvert1\rangle)$. Then $c_{00} = ac$, $c_{01} = ad$, $c_{10} = bc$, $c_{11} = bd$, so

$$c_{00}c_{11} - c_{01}c_{10} = 0$$

If this expression is **non-zero**, the state is **entangled** (Module 5).

---

## 4. Worked Examples

### Example 1: two states

$\lvert+\rangle\otimes\lvert1\rangle = \dfrac{\lvert01\rangle+\lvert11\rangle}{\sqrt2} = \dfrac{1}{\sqrt2}(0,1,0,1)^T$

### Example 2: two operators

$$X\otimes Z = \begin{pmatrix}0&Z\\Z&0\end{pmatrix} = \begin{pmatrix}0&0&1&0\\0&0&0&-1\\1&0&0&0\\0&-1&0&0\end{pmatrix}$$

Check on $\lvert01\rangle$: $X\lvert0\rangle = \lvert1\rangle$ and $Z\lvert1\rangle = -\lvert1\rangle$, so the result is $-\lvert11\rangle$. Column 2 of the matrix has $-1$ in row 4. It agrees.

### Example 3: order matters

$$Z\otimes X = \begin{pmatrix}X&0\\0&-X\end{pmatrix} = \begin{pmatrix}0&1&0&0\\1&0&0&0\\0&0&0&-1\\0&0&-1&0\end{pmatrix} \ne X\otimes Z$$

### Example 4: factorise or not

- $\frac12(\lvert00\rangle+\lvert01\rangle+\lvert10\rangle+\lvert11\rangle)$: $c_{00}c_{11}-c_{01}c_{10} = \frac14-\frac14 = 0$. Product: $\lvert+\rangle\lvert+\rangle$.
- $\frac{1}{\sqrt2}(\lvert00\rangle+\lvert11\rangle)$: value $\frac12$. Entangled.

```python
import numpy as np

zero, one = np.array([1, 0]), np.array([0, 1])
plus = (zero + one) / np.sqrt(2)
X = np.array([[0, 1], [1, 0]])
Z = np.diag([1, -1])

print("|+>|1> =", np.round(np.kron(plus, one), 4))
print("X(x)Z =\n", np.kron(X, Z))
print("Z(x)X =\n", np.kron(Z, X))
print("X(x)Z |01> =", np.kron(X, Z) @ np.kron(zero, one))
for name, c in [("|++>", np.kron(plus, plus)), ("Bell", np.array([1, 0, 0, 1]) / np.sqrt(2))]:
    print(name, "c00c11 - c01c10 =", round(float(c[0]*c[3] - c[1]*c[2]), 4))
```

```text
|+>|1> = [0.     0.7071 0.     0.7071]
X(x)Z =
 [[ 0  0  1  0]
 [ 0  0  0 -1]
 [ 1  0  0  0]
 [ 0 -1  0  0]]
Z(x)X =
 [[ 0  1  0  0]
 [ 1  0  0  0]
 [ 0  0  0 -1]
 [ 0  0 -1  0]]
X(x)Z |01> = [ 0  0  0 -1]
|++> c00c11 - c01c10 = 0.0
Bell c00c11 - c01c10 = 0.5
```

---

## Further Worked Problems

### State and operator together

Let $\lvert u\rangle = 0.6\lvert0\rangle+0.8\lvert1\rangle$ and $\lvert v\rangle = (\lvert0\rangle+i\lvert1\rangle)/\sqrt2$.

$$\lvert u\rangle\otimes\lvert v\rangle = \frac{1}{\sqrt2}(0.6,\ 0.6i,\ 0.8,\ 0.8i)^T$$

Apply $Z\otimes X$. Work on each factor separately:

- $Z\lvert u\rangle = 0.6\lvert0\rangle-0.8\lvert1\rangle$
- $X\lvert v\rangle = (i\lvert0\rangle+\lvert1\rangle)/\sqrt2$

$$(Z\otimes X)\lvert uv\rangle = \frac{1}{\sqrt2}(0.6i,\ 0.6,\ -0.8i,\ -0.8)^T$$

---

## 5. Common Mistakes

- **Adding dimensions.** Two qubits need $2\times2 = 4$ amplitudes; three need 8.
- **Reversing the order** of the factors.
- **Assuming every state factorises.** Entangled states do not.
- **Using ordinary matrix multiplication** where $\otimes$ is meant.

---

## Exam notes

**Memorise**

- $\dim(V\otimes W) = mn$
- Order $\lvert00\rangle,\lvert01\rangle,\lvert10\rangle,\lvert11\rangle$
- $(A\otimes B)(C\otimes D) = AC\otimes BD$
- Product state test: $c_{00}c_{11} = c_{01}c_{10}$

**Likely questions**

1. **What is the matrix of $I\otimes X$?**
   - Block diagonal with $X$ twice: it swaps $\lvert00\rangle\leftrightarrow\lvert01\rangle$ and $\lvert10\rangle\leftrightarrow\lvert11\rangle$.

2. **How many amplitudes for 10 qubits?**
   - $2^{10} = 1024$.

3. **Is $(\lvert00\rangle+\lvert10\rangle)/\sqrt2$ entangled?**
   - No. It is $\lvert+\rangle\otimes\lvert0\rangle$.

4. **Is $A\otimes B = B\otimes A$?**
   - Not in general.
