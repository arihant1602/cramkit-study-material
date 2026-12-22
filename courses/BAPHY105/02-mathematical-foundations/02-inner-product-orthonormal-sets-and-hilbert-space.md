---
title: "Inner Product, Orthonormal Sets and Hilbert Space"
summary: "Complex inner product, norm, orthonormal bases, Gram-Schmidt, the Schwarz inequality and the definition of a Hilbert space."
---

# Inner Product, Orthonormal Sets and Hilbert Space

A bare vector space has no lengths or angles. The **inner product** adds them. In quantum mechanics it gives **probability amplitudes**.

---

## 1. Inner Product

The inner product $\langle u \mid v\rangle$ is a complex number with:

| Property | Statement |
| :--- | :--- |
| Conjugate symmetry | $\langle u \mid v\rangle = \langle v\mid u\rangle^*$ |
| Linear in the second slot | $\langle u\mid av+bw\rangle = a\langle u\mid v\rangle+b\langle u\mid w\rangle$ |
| Antilinear in the first | $\langle au\mid v\rangle = a^*\langle u\mid v\rangle$ |
| Positive | $\langle v\mid v\rangle\ge0$, zero only for $v = 0$ |

For columns in $\mathbb{C}^n$ and for wave functions:

$$\langle u\mid v\rangle = \sum_i u_i^*v_i \qquad \langle f\mid g\rangle = \int f^*(x)\,g(x)\,dx$$

- **Norm:** $\lVert v\rVert = \sqrt{\langle v\mid v\rangle}$
- **Normalised:** $\lVert v\rVert = 1$
- **Orthogonal:** $\langle u\mid v\rangle = 0$

---

## 2. Orthonormal Sets

A set $\{e_i\}$ is **orthonormal** if

$$\langle e_i\mid e_j\rangle = \delta_{ij} = \begin{cases}1 & i = j\\0 & i\ne j\end{cases}$$

Orthonormal vectors are automatically independent: take the inner product of $\sum c_ie_i = 0$ with $e_j$ to get $c_j = 0$.

In an orthonormal basis the coordinates come out for free:

$$v = \sum_i c_ie_i,\qquad c_i = \langle e_i\mid v\rangle,\qquad \lVert v\rVert^2 = \sum_i|c_i|^2$$

The last equation is **Parseval's relation**. For a normalised state it says the probabilities $|c_i|^2$ add to 1.

---

## 3. Gram-Schmidt Orthonormalisation

Turn any basis $v_1, v_2, v_3$ into an orthonormal one.

1. $e_1 = v_1/\lVert v_1\rVert$
2. $w_2 = v_2 - \langle e_1\mid v_2\rangle e_1$, then $e_2 = w_2/\lVert w_2\rVert$
3. $w_3 = v_3 - \langle e_1\mid v_3\rangle e_1 - \langle e_2\mid v_3\rangle e_2$, then $e_3 = w_3/\lVert w_3\rVert$

Each step **removes the parts** along the directions already built.

---

## 4. Schwarz and Triangle Inequalities

$$|\langle u\mid v\rangle|^2 \le \langle u\mid u\rangle\,\langle v\mid v\rangle$$

**Proof.** If $u = 0$ both sides vanish. Otherwise let

$$w = v - \frac{\langle u\mid v\rangle}{\langle u\mid u\rangle}u$$

Since $\langle w\mid w\rangle\ge0$, expanding gives

$$\langle w\mid w\rangle = \langle v\mid v\rangle - \frac{|\langle u\mid v\rangle|^2}{\langle u\mid u\rangle} \ge 0$$

Rearrange to get the inequality. Equality holds only when $v$ is a multiple of $u$.

**Triangle inequality:** $\lVert u+v\rVert \le \lVert u\rVert+\lVert v\rVert$.

---

## 5. Hilbert Space

A **Hilbert space** $\mathcal H$ is a vector space with an inner product that is also **complete**: every Cauchy sequence (terms getting arbitrarily close to each other) converges to a limit **inside** the space.

| Requirement | Meaning |
| :--- | :--- |
| Linear space | Superposition is possible |
| Inner product | Amplitudes, lengths, orthogonality |
| Complete | Limits and infinite series stay inside |
| Separable (assumed in quantum mechanics) | A countable orthonormal basis exists |

- Every **finite-dimensional** inner product space, such as $\mathbb{C}^2$, is automatically a Hilbert space.
- $L^2$, the square-integrable functions with $\int|\psi|^2dx<\infty$, is the Hilbert space of a particle on a line.
- The rational numbers are not complete: $1, 1.4, 1.41, 1.414$ tends to $\sqrt2$, which is not rational. Completeness rules out such holes.

---

## 6. Worked Examples

### Example 1: inner product and norm

$u = (1+i,\ 2)^T$, $v = (3,\ i)^T$.

- $\langle v\mid u\rangle = 3^*(1+i) + (i)^*(2) = 3+3i-2i = 3+i$
- $\langle u\mid v\rangle = (1-i)(3) + 2(i) = 3 - i$ (the conjugate, as required)
- $\langle u\mid u\rangle = |1+i|^2+|2|^2 = 6$
- $\langle v\mid v\rangle = 9+1 = 10$
- Schwarz: $|3+i|^2 = 10 \le 6\times10 = 60$. Holds.

### Example 2: Gram-Schmidt

$v_1 = (1,1,0)$, $v_2 = (1,0,1)$, $v_3 = (0,1,1)$.

1. $e_1 = (1,1,0)/\sqrt2$.
2. $\langle e_1\mid v_2\rangle = 1/\sqrt2$, so $w_2 = (1,0,1) - \frac12(1,1,0) = (\frac12,-\frac12,1)$ and $e_2 = (1,-1,2)/\sqrt6$.
3. $\langle e_1\mid v_3\rangle = 1/\sqrt2$, $\langle e_2\mid v_3\rangle = 1/\sqrt6$. So $w_3 = (0,1,1)-\frac12(1,1,0)-\frac16(1,-1,2) = (-\frac23,\frac23,\frac23)$ and $e_3 = (-1,1,1)/\sqrt3$.

### Example 3: normalise a state

$\lvert\psi\rangle = 3\lvert0\rangle+4i\lvert1\rangle$. Norm $= \sqrt{9+16} = 5$, so $\lvert\psi\rangle = 0.6\lvert0\rangle+0.8i\lvert1\rangle$. Probabilities: 0.36 and 0.64.

### Example 4: orthogonal functions

$\int_0^L\sin\frac{\pi x}{L}\sin\frac{2\pi x}{L}dx = 0$ and $\int_0^L\sin^2\frac{\pi x}{L}dx = \frac L2$. So $\sqrt{2/L}\sin(n\pi x/L)$ are orthonormal.

```python
import numpy as np

vs = [np.array(v, float) for v in ([1, 1, 0], [1, 0, 1], [0, 1, 1])]
es = []
for v in vs:
    w = v - sum(np.vdot(e, v) * e for e in es)
    es.append(w / np.linalg.norm(w))
E = np.array(es)
print(np.round(E, 4))
print("E E^T =\n", np.round(E @ E.T, 10) + 0.0)

u, v = np.array([1 + 1j, 2]), np.array([3, 1j])
print("<v|u> =", np.vdot(v, u), "  <u|v> =", np.vdot(u, v))
```

```text
[[ 0.7071  0.7071  0.    ]
 [ 0.4082 -0.4082  0.8165]
 [-0.5774  0.5774  0.5774]]
E E^T =
 [[1. 0. 0.]
 [0. 1. 0.]
 [0. 0. 1.]]
<v|u> = (3+1j)   <u|v> = (3-1j)
```

`np.vdot` conjugates its first argument, exactly like a bra.

---

## 7. Common Mistakes

- **Forgetting the complex conjugate** on the first vector. Then $\langle v\mid v\rangle$ can come out negative or complex.
- **Swapping the order** and not conjugating.
- **Normalising with $\sum c_i^2$** instead of $\sum|c_i|^2$.
- **Subtracting projections along $v_i$** instead of along the already orthonormal $e_i$ in Gram-Schmidt.

---

## Exam notes

**Memorise**

- $\langle u\mid v\rangle = \sum u_i^*v_i$, conjugate symmetry
- $\langle e_i\mid e_j\rangle = \delta_{ij}$
- Schwarz inequality and its proof
- Hilbert space: complete inner product space

**Likely questions**

1. **Define a Hilbert space.**
   - A vector space with an inner product that is complete in the norm it defines.

2. **Why does quantum mechanics use it?**
   - It provides superposition, probability amplitudes and convergent expansions.

3. **Show that orthonormal vectors are independent.**
   - Take $\langle e_j\mid$ of $\sum c_ie_i = 0$; only $c_j$ survives, so $c_j = 0$.

4. **Is $1/\sqrt{x}$ on $(0,1)$ in $L^2$?**
   - No: $\int_0^1dx/x$ diverges.
