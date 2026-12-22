---
title: "Molecular Orbital Theory, Orbital Interactions and Bonding"
summary: "LCAO, bonding and antibonding orbitals, conditions for orbital interaction, diatomic MO diagrams, bond order, magnetism and Huckel theory."
---

# Molecular Orbital Theory, Orbital Interactions and Bonding

In **MO theory**, atomic orbitals combine into **molecular orbitals** that spread over the whole molecule. Electrons fill these by the same Aufbau, Pauli and Hund rules.

---

## 1. LCAO for two orbitals

$$\psi_{\pm} = N_{\pm}(\phi_A \pm \phi_B)$$

| | Bonding ($\psi_+$) | Antibonding ($\psi_-$) |
| :--- | :--- | :--- |
| Phase | in phase | out of phase |
| Density between nuclei | increased | reduced, has a node |
| Energy | below the atomic orbitals | above, by slightly more |

With overlap $S$, Coulomb integral $\alpha$ and resonance integral $\beta$ (negative):

$$E_{+} = \frac{\alpha + \beta}{1 + S}, \qquad E_{-} = \frac{\alpha - \beta}{1 - S}, \qquad N_\pm = \frac{1}{\sqrt{2(1 \pm S)}}$$

The antibonding orbital rises more than the bonding one falls. That is why $\text{He}_2$ does not form.

---

## 2. When do orbitals interact?

1. **Similar energy.** Very different energies give little mixing.
2. **Good overlap.**
3. **Matching symmetry** about the bond axis. An s orbital and a sideways p give zero net overlap.

In a polar bond the bonding MO is mostly on the **more electronegative** atom; the antibonding MO mostly on the less electronegative one.

### Types

| MO | Overlap | Nodal plane containing the axis |
| :--- | :--- | :---: |
| $\sigma$ | head on | 0 |
| $\pi$ | sideways | 1 |
| $\delta$ | face to face d orbitals | 2 |

Other interactions: **frontier orbitals** (HOMO of one molecule donating into the LUMO of another), hydrogen bonds, donor-acceptor bonds in complexes.

---

## 3. Second period diatomics

```text
 B2, C2, N2 (s-p mixing)        O2, F2, Ne2
     sigma*2p                      sigma*2p
     pi*2p   (x2)                  pi*2p   (x2)
     sigma 2p                      pi 2p   (x2)
     pi 2p   (x2)                  sigma 2p
     sigma*2s                      sigma*2s
     sigma 2s                      sigma 2s
   (top = highest energy)
```

$$\text{Bond order} = \frac{n_{bonding} - n_{antibonding}}{2}$$

| Species | Valence electrons | Bond order | Unpaired | Magnetism | Bond length (pm) |
| :--- | :---: | :---: | :---: | :--- | :---: |
| $\text{H}_2$ | 2 | 1 | 0 | dia | 74 |
| $\text{He}_2$ | 4 | 0 | 0 | does not exist as a normal molecule | |
| $\text{B}_2$ | 6 | 1 | 2 | para | 159 |
| $\text{N}_2$ | 10 | 3 | 0 | dia | 110 |
| $\text{O}_2^+$ | 11 | 2.5 | 1 | para | 112 |
| $\text{O}_2$ | 12 | 2 | 2 | para | 121 |
| $\text{O}_2^-$ | 13 | 1.5 | 1 | para | 128 |
| $\text{F}_2$ | 14 | 1 | 0 | dia | 141 |

Higher bond order: shorter, stronger bond. MO theory explains why $\text{O}_2$ is **paramagnetic**, which a simple Lewis structure misses.

- $\text{NO}$ (11 valence electrons): bond order 2.5, paramagnetic.
- $\text{CO}$ (10, same as $\text{N}_2$): bond order 3.

---

## 4. Huckel theory for $\pi$ systems

Use one p orbital per carbon; diagonal terms $\alpha$, neighbours $\beta$, others 0. Energies are $\alpha + x\beta$, where $x$ are eigenvalues of the connectivity matrix.

```python
import numpy as np

def huckel(n, ring=False):
    A = np.zeros((n, n))
    for i in range(n - 1):
        A[i, i+1] = A[i+1, i] = 1
    if ring:
        A[0, n-1] = A[n-1, 0] = 1
    return np.sort(np.linalg.eigvalsh(A))[::-1]     # largest x is lowest energy

for name, n, ring in [("ethylene", 2, False), ("butadiene", 4, False), ("benzene", 6, True)]:
    x = np.round(huckel(n, ring), 3) + 0.0
    total = 2 * sum(x[:n // 2])
    gap = x[n//2 - 1] - x[n//2]
    print(f"{name:9s} x = {x.tolist()}  E_pi = {n}a + {total:.3f}b  gap = {gap:.3f}|b|")
```

```text
ethylene  x = [1.0, -1.0]  E_pi = 2a + 2.000b  gap = 2.000|b|
butadiene x = [1.618, 0.618, -0.618, -1.618]  E_pi = 4a + 4.472b  gap = 1.236|b|
benzene   x = [2.0, 1.0, 1.0, -1.0, -1.0, -2.0]  E_pi = 6a + 8.000b  gap = 2.000|b|
```

- Benzene's delocalisation energy is $8\beta - 6\beta = 2\beta$ compared with three isolated double bonds: extra stability (aromaticity).
- Along the linear chains (ethylene, butadiene) the gap shrinks as conjugation grows, so absorption moves to longer wavelength. In a solid with very many atoms the MOs merge into **bands**.

---

## 5. Worked examples

### Example 1: bond order of $\text{O}_2$

Configuration: $\sigma_{2s}^2\,\sigma^{*2}_{2s}\,\sigma_{2p}^2\,\pi_{2p}^4\,\pi^{*2}_{2p}$. Bonding 8, antibonding 4: order $= 2$, with two unpaired $\pi^*$ electrons.

### Example 2: order of bond lengths

$\text{O}_2^+ < \text{O}_2 < \text{O}_2^- < \text{O}_2^{2-}$, since bond orders are 2.5, 2, 1.5, 1.

### Example 3: heteronuclear HF

H 1s ($-13.6$ eV) is closer to F 2p (about $-18.6$ eV) than to F 2s. The $\sigma$ MO is mostly F 2p: the molecule is polar, $\text{H}^{\delta+}\text{F}^{\delta-}$. The other F orbitals are non-bonding lone pairs.

---

## The allyl system

For three carbons in a chain, the Huckel energies are $\alpha + \sqrt2\beta$, $\alpha$, $\alpha - \sqrt2\beta$. The squared coefficients are:

| Orbital | C1 | C2 | C3 |
| :--- | :---: | :---: | :---: |
| bonding | 0.25 | 0.50 | 0.25 |
| non-bonding | 0.50 | 0 | 0.50 |
| antibonding | 0.25 | 0.50 | 0.25 |

- Allyl **cation** (2 $\pi$ electrons): each end carbon holds $2\times0.25 = 0.5$ electrons, the middle holds 1.0. The positive charge sits half on each **end**.
- Allyl **anion** (4 electrons): each end holds 1.5, so the negative charge is on the ends.

This matches the resonance structures.

---

## 6. Common mistakes

- Using the $\text{O}_2$ ordering for $\text{N}_2$.
- Counting non-bonding electrons in the bond order.
- Forgetting that two atomic orbitals give **two** MOs.

---

## Exam notes

**Memorise**

- LCAO, three conditions for combination, bond order formula.
- Both MO energy orderings and the table.

**Likely questions**

1. *Why is $\text{He}_2$ not formed?* Bond order zero.
2. *Why is $\text{O}_2$ paramagnetic?* Two unpaired electrons in degenerate $\pi^*$.
3. *Compare MO and valence bond theory.* MO delocalises electrons over the molecule; VB keeps them in localised pairs between atoms.
4. *What are HOMO and LUMO?* Highest occupied and lowest unoccupied MOs; they govern reactivity and colour.
