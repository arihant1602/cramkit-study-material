---
title: "Bulk versus Nano Gold and Quantum Dots"
summary: "How properties of gold change at the nanoscale, surface plasmon resonance, quantum confinement, quantum dots and size dependent colour."
---

# Bulk versus Nano Gold and Quantum Dots

## 1. Bulk gold versus nano gold

| Property | Bulk gold | Gold nanoparticles |
| :--- | :--- | :--- |
| Colour | yellow, shiny | wine red near 20 nm; purple or blue when larger or clumped |
| Origin of colour | interband absorption of blue light | **surface plasmon resonance**, about 520 nm for 20 nm spheres |
| Melting point | 1064 $^\circ$C | much lower for a few nanometres |
| Chemical activity | very inert | active catalyst below about 5 nm (for example CO oxidation) |
| Surface fraction | negligible | large |

### Surface plasmon resonance (SPR)

Light drives the free electrons of a metal nanoparticle to oscillate together. At a resonant wavelength the particle absorbs and scatters strongly. For 20 nm gold this is green light, so we see the complementary **red**. The peak shifts with size, shape, surrounding medium and aggregation. This is used in colour based tests (lateral flow test strips use red gold) and sensors. It was used, unknowingly, in ruby glass.

Gold colloid is made by the **Turkevich method**: boil $\text{HAuCl}_4$ and add sodium citrate, which both reduces and caps.

---

## 2. Quantum confinement

An electron and hole in a semiconductor form an **exciton** with a natural size, the **exciton Bohr radius**. When the particle is comparable to or smaller than that, the carriers are squeezed: the allowed energies move apart, like a particle in a box ($E \propto 1/L^2$). The band gap **increases** and levels become discrete.

### Brus equation

$$E(R) \approx E_g + \frac{h^2}{8R^2}\left(\frac1{m_e^*} + \frac1{m_h^*}\right) - \frac{1.786\,e^2}{4\pi\varepsilon_0\varepsilon_r R}$$

($R$ radius; second term is confinement, third is electron-hole attraction.) It overestimates the gap for very small dots.

---

## 3. Quantum dots

**Quantum dots** are semiconductor nanocrystals, about 2 to 10 nm, with size tunable colour: CdSe, CdS, InP, PbS, Si, perovskites.

**Smaller dot, larger gap, bluer light. Larger dot, redder light.**

```python
import numpy as np

h, e, m0, eps0 = 6.626e-34, 1.602e-19, 9.109e-31, 8.854e-12
Eg, me, mh, er = 1.74, 0.13, 0.45, 10.6      # CdSe (assumed constants)

for d_nm in (2.5, 3.0, 4.0, 6.0, 10.0):
    R = d_nm * 1e-9 / 2
    conf = h**2 / (8 * R**2) * (1/(me*m0) + 1/(mh*m0)) / e
    coul = 1.786 * e / (4 * np.pi * eps0 * er * R)
    E = Eg + conf - coul
    print(f"d = {d_nm:4.1f} nm   E = {E:.2f} eV   onset = {1239.84/E:4.0f} nm")
```

```text
d =  2.5 nm   E = 3.93 eV   onset =  315 nm
d =  3.0 nm   E = 3.24 eV   onset =  383 nm
d =  4.0 nm   E = 2.55 eV   onset =  486 nm
d =  6.0 nm   E = 2.07 eV   onset =  598 nm
d = 10.0 nm   E = 1.84 eV   onset =  674 nm
```

The trend is right. The values for the smallest dots are too high compared with experiment, which is the known limit of this simple model.

**Uses:** QLED displays, bio-imaging labels, solar cells, lasers, photodetectors. **Concern:** Cd and Pb based dots are toxic.

---

## 4. Size dependent colour of $\text{Cu}_2\text{O}$ (lab)

$\text{Cu}_2\text{O}$ is a p-type semiconductor with a gap of about 2.1 to 2.2 eV. It is made by reducing a $\text{Cu}^{2+}$ salt in alkali with a mild reductant such as glucose or ascorbic acid:

$$2\text{Cu}^{2+} + 2\text{OH}^- + 2e^- \rightarrow \text{Cu}_2\text{O} + \text{H}_2\text{O}$$

Changing reagent amounts changes particle size; the suspension ranges from greenish yellow to orange to brick red. Record UV-Vis spectra and compare the absorption and scattering features.

> [!NOTE]
> The exciton radius of $\text{Cu}_2\text{O}$ is only about 1 nm. For particles of tens to hundreds of nanometres, the colour change comes mainly from **light scattering** that depends on size, not from quantum confinement. Confinement matters only for the very smallest particles.

---

## 5. Worked examples

### Example 1: complementary colour

Gold sol absorbs near 520 nm (green), so it looks red. Silver sol absorbs near 400 nm (violet), so it looks yellow.

### Example 2: which dot emits red?

Of 2.5 nm and 6 nm CdSe dots, the 6 nm one has the smaller gap, so it emits at the longer (redder) wavelength.

### Example 3: confinement scaling

Confinement energy goes as $1/R^2$. Halving the radius makes that term 4 times larger; the Coulomb term (as $1/R$) only doubles.

---

## Counting atoms and comparing effects

### Example 4: atoms in a gold particle

Gold is fcc with 4 atoms per cell of edge 0.408 nm, about 59 atoms per nm$^3$. A sphere of diameter 20 nm has volume $\pi d^3/6 = 4189$ nm$^3$, so about 247000 atoms. A 2 nm particle has only about 250.

| Effect | Material | Size where it matters | What changes |
| :--- | :--- | :--- | :--- |
| Surface plasmon resonance | metals (Au, Ag, Cu) | about 2 to 100 nm | colour, scattering |
| Quantum confinement | semiconductors | near or below the exciton radius | band gap, emission |
| High surface fraction | any | below about 10 nm | reactivity, melting point |

Very small metal clusters (below about 2 nm) lose the plasmon band and behave more like molecules.

---

## 6. Common mistakes

- Saying nano gold is red because it emits red light. It absorbs green.
- Saying smaller dots emit longer wavelengths.
- Calling plasmon resonance quantum confinement. They are different effects (metals versus semiconductors).

---

## Exam notes

**Memorise**

- Bulk versus nano gold table.
- SPR definition, about 520 nm.
- Quantum confinement: smaller size, larger gap, blue shift; Brus equation form.

**Likely questions**

1. *Why is colloidal gold red?* SPR absorbs green light.
2. *What are quantum dots?* Semiconductor nanocrystals with size tunable gap.
3. *How does melting point change with size?* It falls, because surface atoms are less tightly held.
4. *One use each.* Gold: test strips; quantum dots: displays.
