---
title: "Atomic Orbitals, Hybridisation and Orbital Contributions"
summary: "Quantum numbers, shapes and nodes of atomic orbitals, filling rules, sp, sp2 and sp3 hybrids and how to read orbital contributions."
---

# Atomic Orbitals, Hybridisation and Orbital Contributions

An **atomic orbital** is a one electron wavefunction of an atom. Its square gives the probability density. The pictures you see are surfaces enclosing, say, 90% of that probability.

---

## 1. Hydrogen-like atom

$$\psi_{nlm}(r,\theta,\phi) = R_{nl}(r)\,Y_{lm}(\theta,\phi), \qquad E_n = -13.6\,\frac{Z^2}{n^2}\ \text{eV}$$

| Quantum number | Values | Controls |
| :--- | :--- | :--- |
| $n$ | 1, 2, 3, ... | energy, size |
| $l$ | 0 to $n-1$ (s, p, d, f) | shape |
| $m_l$ | $-l$ to $+l$ | orientation |
| $m_s$ | $\pm\tfrac12$ | spin |

- Radial nodes $= n - l - 1$. Angular nodes $= l$. Total $= n - 1$.
- Number of orbitals in a shell $= n^2$; electrons $= 2n^2$.

| Orbital | Shape | Radial nodes | Angular nodes |
| :--- | :--- | :---: | :---: |
| 1s | sphere | 0 | 0 |
| 2s | sphere with an inner node | 1 | 0 |
| 2p | dumbbell (3: $p_x, p_y, p_z$) | 0 | 1 |
| 3p | dumbbell with a node | 1 | 1 |
| 3d | cloverleaf or $d_{z^2}$ (5) | 0 | 2 |

```text
   s            p                d(xy)
  .--.        _      _           _   _
 (    )      (+)----(-)         (-)\ /(+)
  '--'        ~      ~             X
                                (+)/ \(-)
```

The $+$ and $-$ are signs of the **wavefunction** (phase), not electric charge.

### Filling rules

- **Aufbau:** lowest energy first: 1s, 2s, 2p, 3s, 3p, 4s, 3d.
- **Pauli:** at most 2 electrons per orbital, opposite spins.
- **Hund:** in equal energy orbitals, fill singly with parallel spins first.

In many electron atoms, shielding makes $E_{ns} < E_{np} < E_{nd}$.

---

## 2. Hybridisation

**Hybrid orbitals** are mixtures of atomic orbitals **on the same atom**, used to describe bonding with the observed geometry. $k$ atomic orbitals give $k$ hybrids.

| Hybrid | Mixed | s character | Geometry | Angle | Example |
| :--- | :--- | :---: | :--- | :--- | :--- |
| sp | s + 1 p | 50% | linear | $180^\circ$ | $\text{C}_2\text{H}_2$, $\text{BeH}_2$ |
| sp$^2$ | s + 2 p | 33% | trigonal planar | $120^\circ$ | $\text{C}_2\text{H}_4$, $\text{BF}_3$ |
| sp$^3$ | s + 3 p | 25% | tetrahedral | $109.5^\circ$ | $\text{CH}_4$ |
| sp$^3$d | s + 3 p + d | 20% average | trigonal bipyramidal | $90^\circ$, $120^\circ$ | $\text{PCl}_5$ |
| sp$^3$d$^2$ | s + 3 p + 2 d | about 17% | octahedral | $90^\circ$ | $\text{SF}_6$ |

(The d orbital picture for $\text{PCl}_5$ and $\text{SF}_6$ is a textbook model; calculations show little d participation.)

Steric number (bonded atoms plus lone pairs) 2, 3, 4 gives sp, sp$^2$, sp$^3$. Lone pairs squeeze angles: $\text{CH}_4$ $109.5^\circ$, $\text{NH}_3$ about $107^\circ$, $\text{H}_2\text{O}$ about $104.5^\circ$.

### The four sp$^3$ hybrids

$$h_1 = \tfrac12(s + p_x + p_y + p_z), \qquad h_2 = \tfrac12(s + p_x - p_y - p_z)$$

$$h_3 = \tfrac12(s - p_x + p_y - p_z), \qquad h_4 = \tfrac12(s - p_x - p_y + p_z)$$

---

## 3. Orbital contributions

In $\psi = \sum c_i\phi_i$, for normalised and orthogonal basis functions, the **fraction** from orbital $i$ is $\mid c_i\mid^2$. Software lists these coefficients; you square and group them.

```python
import numpy as np

H = 0.5 * np.array([[1, 1, 1, 1],     # columns: s, px, py, pz
                    [1, 1, -1, -1],
                    [1, -1, 1, -1],
                    [1, -1, -1, 1]])

print("orthonormal:", np.allclose(H @ H.T, np.eye(4)))
for i, c in enumerate(H, 1):
    print(f"h{i}: s = {c[0]**2:.0%}, p = {sum(c[1:]**2):.0%}")

d1, d2 = H[0, 1:], H[1, 1:]           # p parts give the direction
angle = np.degrees(np.arccos(d1 @ d2 / (np.linalg.norm(d1) * np.linalg.norm(d2))))
print(f"angle between h1 and h2 = {angle:.2f} deg")
```

```text
orthonormal: True
h1: s = 25%, p = 75%
h2: s = 25%, p = 75%
h3: s = 25%, p = 75%
h4: s = 25%, p = 75%
angle between h1 and h2 = 109.47 deg
```

---

## 4. Building and viewing in software

1. Draw or build the molecule (for example in Avogadro or GaussView).
2. Run a geometry optimisation.
3. Request orbital output, then plot **isosurfaces**; two colours show the two phases.
4. Read the coefficient table to get contributions.

---

## 5. Worked examples

### Example 1: hybridisation in ethylene and acetylene

- $\text{C}_2\text{H}_4$: each C is sp$^2$; one leftover p forms the $\pi$ bond. 5 $\sigma$ and 1 $\pi$.
- $\text{C}_2\text{H}_2$: each C is sp; two leftover p give two $\pi$ bonds. 3 $\sigma$ and 2 $\pi$.

### Example 2: nodes of a 4d orbital

$n = 4$, $l = 2$: radial $= 1$, angular $= 2$, total $= 3$.

### Example 3: hydrogen transition

$n = 2 \rightarrow 1$: $\Delta E = 13.6(1 - 1/4) = 10.2$ eV, $\lambda = 1240/10.2 = 122$ nm (Lyman alpha).

---

## Writing the other hybrids

**sp** (two hybrids along $x$):

$$h_{1,2} = \frac{1}{\sqrt2}(s \pm p_x)$$

**sp$^2$** (three hybrids in the $xy$ plane):

$$h_1 = \tfrac{1}{\sqrt3}s + \sqrt{\tfrac23}p_x, \qquad h_{2,3} = \tfrac{1}{\sqrt3}s - \tfrac{1}{\sqrt6}p_x \pm \tfrac{1}{\sqrt2}p_y$$

### Example 4: read the contributions

For $h_1$ of sp$^2$: $s$ gives $(1/\sqrt3)^2 = 33\%$ and $p_x$ gives $(\sqrt{2/3})^2 = 67\%$. For $h_2$: $s$ 33%, $p_x$ 17%, $p_y$ 50%. Each set adds to 100%.

In a real molecule the software may report unequal values, for example extra s character in a lone pair. Hybrid labels are a model of the computed orbitals, not something measured.

---

## 6. Common mistakes

- Treating an orbital as a fixed orbit.
- Reading phase signs as charges.
- Hybridising orbitals on different atoms (that gives molecular orbitals).
- Using $c_i$ instead of $c_i^2$ for the contribution.

---

## Exam notes

**Memorise**

- Quantum numbers, node formulas, shapes.
- Hybridisation table with geometry and s character.

**Likely questions**

1. *Percent s in sp$^2$?* 33%.
2. *Why is a C-H bond in ethyne shorter than in ethane?* sp has more s character, so electrons are held closer.
3. *Radial nodes of 3s?* 2.
4. *Hybridisation of N in $\text{NH}_3$ and its shape?* sp$^3$, trigonal pyramidal.
