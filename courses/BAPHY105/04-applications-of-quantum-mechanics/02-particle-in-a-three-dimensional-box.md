---
title: "Particle in a Three-Dimensional Potential Box"
summary: "Separation of variables in three dimensions, the eigenfunctions and energies of rectangular and cubical boxes, and numericals."
---

# Particle in a Three-Dimensional Potential Box

The same idea in three directions: a particle inside a rectangular box with impenetrable walls. Each direction holds its own standing wave, so there are **three quantum numbers**.

$$V = 0 \text{ for } 0<x<L_x,\ 0<y<L_y,\ 0<z<L_z;\qquad V = \infty \text{ outside}$$

---

## 1. Derivation

Inside the box:

$$-\frac{\hbar^2}{2m}\left(\frac{\partial^2\psi}{\partial x^2}+\frac{\partial^2\psi}{\partial y^2}+\frac{\partial^2\psi}{\partial z^2}\right) = E\psi$$

**Step 1.** Try $\psi = X(x)Y(y)Z(z)$.

**Step 2.** Substitute and divide by $XYZ$:

$$-\frac{\hbar^2}{2m}\left(\frac{X''}{X}+\frac{Y''}{Y}+\frac{Z''}{Z}\right) = E$$

**Step 3.** Each term depends on a different variable, and their sum is constant. So each is constant:

$$-\frac{\hbar^2}{2m}\frac{X''}{X} = E_x,\quad-\frac{\hbar^2}{2m}\frac{Y''}{Y} = E_y,\quad-\frac{\hbar^2}{2m}\frac{Z''}{Z} = E_z$$

with $E = E_x+E_y+E_z$.

**Step 4.** Each is a one-dimensional box, already solved:

$$X = \sqrt{\frac{2}{L_x}}\sin\frac{n_x\pi x}{L_x},\qquad E_x = \frac{n_x^2h^2}{8mL_x^2}$$

and the same forms for $y$ and $z$.

---

## 2. Result

$$\boxed{\psi_{n_xn_yn_z} = \sqrt{\frac{8}{L_xL_yL_z}}\sin\frac{n_x\pi x}{L_x}\sin\frac{n_y\pi y}{L_y}\sin\frac{n_z\pi z}{L_z}}$$

$$\boxed{E_{n_xn_yn_z} = \frac{h^2}{8m}\left(\frac{n_x^2}{L_x^2}+\frac{n_y^2}{L_y^2}+\frac{n_z^2}{L_z^2}\right)}$$

with each $n = 1, 2, 3$ and so on.

**Cube** ($L_x = L_y = L_z = L$):

$$E = E_0(n_x^2+n_y^2+n_z^2),\qquad E_0 = \frac{h^2}{8mL^2}$$

- Ground state $(1,1,1)$: $E = 3E_0$.
- Normalisation constant: $(2/L)^{3/2}$.
- If any quantum number is 0, then $\psi = 0$: not a state.

---

## 3. Two Dimensions

The same steps give

$$\psi = \frac{2}{\sqrt{L_xL_y}}\sin\frac{n_x\pi x}{L_x}\sin\frac{n_y\pi y}{L_y},\qquad E = \frac{h^2}{8m}\left(\frac{n_x^2}{L_x^2}+\frac{n_y^2}{L_y^2}\right)$$

---

## 4. Nodes

The state $(n_x,n_y,n_z)$ has $n_x-1$ nodal planes perpendicular to $x$, and similarly $n_y-1$ and $n_z-1$. For $(2,1,1)$ the plane $x = L_x/2$ is a node: the box splits into two lobes.

```text
   (1,1,1)             (2,1,1)
  +---------+        +----+----+
  |   ___   |        |    |    |
  |  ( + )  |        |(+) |(-) |
  |   ---   |        |    |    |
  +---------+        +----+----+
```

---

## 5. Worked Examples

### Example 1: electron in a 1.00 nm cube

$E_0 = 0.376$ eV.

| State | $n^2$ sum | Energy (eV) |
| :--- | :---: | :--- |
| (1,1,1) | 3 | 1.128 |
| (2,1,1) | 6 | 2.256 |
| (2,2,1) | 9 | 3.384 |

Photon from the first excited level to the ground level: $\Delta E = 3E_0 = 1.128$ eV, $\lambda = 1.10\ \mu$m.

### Example 2: a rectangular box

$L_x = L_y = L$, $L_z = 2L$. In units of $E_0 = h^2/8mL^2$: $E = n_x^2+n_y^2+n_z^2/4$.

| State | $E/E_0$ |
| :--- | :--- |
| (1,1,1) | 2.25 |
| (1,1,2) | 3.00 |
| (1,1,3) | 4.25 |
| (2,1,1) and (1,2,1) | 5.25 |

The longer side gives the more closely spaced levels.

### Example 3: probability in an octant

For the ground state of a cube, find the chance of being in $0<x,y,z<L/2$. The density factorises and each factor gives $\frac12$ by symmetry:

$$P = \left(\tfrac12\right)^3 = \tfrac18$$

### Example 4: value at a point

$|\psi_{111}(L/2,L/2,L/2)|^2 = 8/L^3$, eight times the uniform value $1/L^3$.

```python
import numpy as np
from scipy.constants import h, e, m_e

E0 = h**2 / (8 * m_e * (1e-9)**2) / e
for n in [(1, 1, 1), (2, 1, 1), (2, 2, 1)]:
    s = sum(i*i for i in n)
    print(n, "sum", s, "E =", round(s * E0, 4), "eV")

levels = sorted((nx*nx + ny*ny + nz*nz/4, (nx, ny, nz))
                for nx in (1, 2, 3) for ny in (1, 2, 3) for nz in (1, 2, 3, 4))
for E, n in levels[:6]:
    print("Lz = 2L:", n, E)

# check the normalisation of psi_211 on a grid (L = 1)
M = 100
u = (np.arange(M) + 0.5) / M
f = lambda n: np.sqrt(2) * np.sin(n * np.pi * u)
psi = np.einsum("i,j,k->ijk", f(2), f(1), f(1))
print("norm =", round(float(np.sum(psi**2) / M**3), 6))
```

```text
(1, 1, 1) sum 3 E = 1.1281 eV
(2, 1, 1) sum 6 E = 2.2562 eV
(2, 2, 1) sum 9 E = 3.3843 eV
Lz = 2L: (1, 1, 1) 2.25
Lz = 2L: (1, 1, 2) 3.0
Lz = 2L: (1, 1, 3) 4.25
Lz = 2L: (1, 2, 1) 5.25
Lz = 2L: (2, 1, 1) 5.25
Lz = 2L: (1, 1, 4) 6.0
norm = 1.0
```

---

## 6. One and Three Dimensions Compared

| | 1D | 3D cube |
| :--- | :--- | :--- |
| Quantum numbers | 1 | 3 |
| Ground energy | $E_0$ | $3E_0$ |
| Normalisation | $\sqrt{2/L}$ | $(2/L)^{3/2}$ |
| Degeneracy | none | common |

---

## 7. Common Mistakes

- **Writing $E = E_0(n_x+n_y+n_z)^2$.** It is the sum of squares.
- **Using $\sqrt{2/L^3}$** for the constant. It is $\sqrt{8/L^3}$.
- **Allowing a zero quantum number.**
- **Using the cube formula** for unequal sides.

---

## Exam notes

**Memorise**

- $\psi$ and $E$ for the 3D box
- Separation of variables steps
- Cube ground state $3h^2/8mL^2$

**Likely questions**

1. **Solve the 3D box by separation of variables.**
   - Sections 1 and 2.

2. **Energy of state (3,2,1) in a cube?**
   - $14h^2/8mL^2$.

3. **Ground energy if all sides are halved?**
   - Four times larger.

4. **Why are there three quantum numbers?**
   - One boundary condition pair in each independent direction.
