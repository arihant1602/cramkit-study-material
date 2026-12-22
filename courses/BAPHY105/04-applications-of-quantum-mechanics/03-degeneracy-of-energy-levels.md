---
title: "Degeneracy of Energy Levels"
summary: "Degenerate states of the cubical box, counting them, the role of symmetry, accidental degeneracy and how distortion lifts it."
---

# Degeneracy of Energy Levels

An energy level is **degenerate** when two or more **linearly independent** states have that same energy. The number of such states is the **degree of degeneracy** $g$.

In the cubical box:

$$E = E_0N,\qquad N = n_x^2+n_y^2+n_z^2,\qquad E_0 = \frac{h^2}{8mL^2}$$

Different triples can give the same $N$.

---

## 1. First Levels of a Cube

| $N = E/E_0$ | States $(n_x,n_y,n_z)$ | $g$ |
| :---: | :--- | :---: |
| 3 | (111) | 1 |
| 6 | (211), (121), (112) | 3 |
| 9 | (221), (212), (122) | 3 |
| 11 | (311), (131), (113) | 3 |
| 12 | (222) | 1 |
| 14 | (123), (132), (213), (231), (312), (321) | 6 |
| 17 | (322), (232), (223) | 3 |
| 27 | (333), (511), (151), (115) | 4 |

### Quick counting rule (permutations)

| Pattern | Number of arrangements |
| :--- | :---: |
| all equal, like (222) | 1 |
| two equal, like (211) | 3 |
| all different, like (123) | 6 |

---

## 2. Why It Happens

### Symmetry degeneracy

A cube looks the same when the axes are swapped. So $(2,1,1)$, $(1,2,1)$ and $(1,1,2)$ are rotated copies with equal energy. Their wave functions are **different**:

$$\psi_{211}\propto\sin\frac{2\pi x}{L}\sin\frac{\pi y}{L}\sin\frac{\pi z}{L}$$

### Accidental degeneracy

$3^2+3^2+3^2 = 27 = 5^2+1^2+1^2$. These are **not** related by swapping axes. It is a coincidence of integers.

---

## 3. Lifting the Degeneracy

Break the symmetry and the level **splits**.

Stretch one side: $L_x = L_y = L$, $L_z = L'$.

$$E = E_0\left(n_x^2+n_y^2+n_z^2\frac{L^2}{L'^2}\right)$$

```text
   cube                      z side slightly longer

   6 E0  ======  g = 3       ------  (211), (121)   g = 2
                             ------  (112)          g = 1  (lower)
```

A level splits fully ($g = 1$ each) when all three sides differ in a way that avoids coincidences.

---

## 4. Superpositions Within a Level

Any combination of degenerate eigenstates is again an eigenstate with the same energy:

$$H(a\psi_{211}+b\psi_{121}) = 6E_0(a\psi_{211}+b\psi_{121})$$

So the states of a level form a **subspace** of dimension $g$. To tell them apart you need another observable that commutes with $H$.

---

## 5. Worked Examples

### Example 1: energy $14E_0$

The triples are the permutations of $(1,2,3)$, so $g = 6$.

### Example 2: how many states lie at or below $12E_0$?

Add $g$ for $N = 3, 6, 9, 11, 12$: $1+3+3+3+1 = 11$.

### Example 3: a two-dimensional square box

$E = E_0(n_x^2+n_y^2)$.

- $N = 5$: (12), (21), so $g = 2$.
- $N = 50$: (17), (71), (55), so $g = 3$.

### Example 4: spin

An electron also has two spin states. Counting spin, every box level has $2g$ states: the ground level holds 2 electrons, the $6E_0$ level holds 6.

### Counting by computer

```python
import itertools
from collections import defaultdict

levels = defaultdict(list)
for n in itertools.product(range(1, 8), repeat=3):
    levels[sum(i*i for i in n)].append(n)

for N in sorted(levels)[:8]:
    print(f"E = {N:2d} E0  g = {len(levels[N])}  {levels[N]}")
print(f"E = 27 E0  g = {len(levels[27])}  {levels[27]}")
print("states with E <= 12 E0:", sum(len(v) for N, v in levels.items() if N <= 12))
```

```text
E =  3 E0  g = 1  [(1, 1, 1)]
E =  6 E0  g = 3  [(1, 1, 2), (1, 2, 1), (2, 1, 1)]
E =  9 E0  g = 3  [(1, 2, 2), (2, 1, 2), (2, 2, 1)]
E = 11 E0  g = 3  [(1, 1, 3), (1, 3, 1), (3, 1, 1)]
E = 12 E0  g = 1  [(2, 2, 2)]
E = 14 E0  g = 6  [(1, 2, 3), (1, 3, 2), (2, 1, 3), (2, 3, 1), (3, 1, 2), (3, 2, 1)]
E = 17 E0  g = 3  [(2, 2, 3), (2, 3, 2), (3, 2, 2)]
E = 18 E0  g = 3  [(1, 1, 4), (1, 4, 1), (4, 1, 1)]
E = 27 E0  g = 4  [(1, 1, 5), (1, 5, 1), (3, 3, 3), (5, 1, 1)]
states with E <= 12 E0: 11
```

---

## 6. Degeneracy Elsewhere

| System | Degeneracy |
| :--- | :--- |
| 1D box | none |
| Free particle on a line | 2 (momentum $\pm p$) |
| Cubical box | 1, 3, 6 and accidental values |
| Hydrogen atom, without spin | $n^2$ |

---

## 7. Common Mistakes

- **Counting permutations twice** when two numbers are equal.
- **Missing accidental triples** such as (333) with (511).
- **"Degenerate means the same wave function."** The functions are different and independent.
- **Counting $-n$ as new states.** It is the same state with a sign.

---

## Exam notes

**Memorise**

- Definition of degeneracy
- Table up to $14E_0$
- $27E_0$ as the accidental example

**Likely questions**

1. **What is degeneracy?**
   - Several independent eigenstates sharing one eigenvalue.

2. **Degeneracy of $9E_0$ in a cube?**
   - 3.

3. **How can degeneracy be removed?**
   - By breaking the symmetry, for example with unequal sides or an external field.

4. **Is the ground state of a box degenerate?**
   - No.
