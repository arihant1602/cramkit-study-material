---
title: "UV Visible Spectroscopy: Principle, Transitions and Beer Lambert Law"
summary: "Electronic transitions, chromophores and shifts, colour, and the derivation, use and limits of the Beer Lambert law."
---

# UV Visible Spectroscopy: Principle, Transitions and Beer Lambert Law

**Principle:** molecules or ions absorb ultraviolet (about 200 to 400 nm) or visible (400 to 800 nm) light and an **electron jumps** from a lower orbital to a higher empty one. The wavelength tells the energy gap; the amount absorbed tells the concentration.

---

## 1. Electronic transitions

```text
  sigma*  ______
  pi*     ______
  n       ______   (lone pair)
  pi      ______
  sigma   ______
```

| Transition | Found in | $\lambda$ (about) | Strength |
| :--- | :--- | :--- | :--- |
| $\sigma \rightarrow \sigma^*$ | alkanes | below 150 nm | strong |
| $n \rightarrow \sigma^*$ | lone pair on O, N, S, halogen | 150 to 250 nm | weak to medium |
| $\pi \rightarrow \pi^*$ | alkenes, aromatics, C=O | 170 to 700 nm (longer with conjugation) | strong, $\varepsilon \sim 10^3$ to $10^5$ |
| $n \rightarrow \pi^*$ | C=O, N=N, N=O | 270 to 500 nm | weak, $\varepsilon \sim 10$ to 100 |

Energy order: $\sigma\to\sigma^* > n\to\sigma^* > \pi\to\pi^* > n\to\pi^*$.

Transition metal complexes add **d-d** transitions (weak, give colour) and **charge transfer** (very intense).

---

## 2. Terms

| Term | Meaning |
| :--- | :--- |
| Chromophore | group that absorbs (C=C, C=O, N=N, $\text{NO}_2$) |
| Auxochrome | group with lone pairs that modifies the absorption (OH, $\text{NH}_2$) |
| Bathochromic (red) shift | $\lambda_{max}$ to longer wavelength |
| Hypsochromic (blue) shift | $\lambda_{max}$ to shorter wavelength |
| Hyperchromic | intensity up |
| Hypochromic | intensity down |

**Conjugation** lowers the HOMO-LUMO gap: ethene absorbs near 170 nm, butadiene near 217 nm, and $\beta$-carotene (11 conjugated double bonds) near 450 nm, so it looks orange.

### Colour

A solution shows the colour **complementary** to what it absorbs.

| Absorbed (nm) | Absorbed colour | Seen |
| :---: | :--- | :--- |
| 400 to 450 | violet | yellow |
| 450 to 495 | blue | orange |
| 495 to 570 | green | red to purple |
| 570 to 620 | yellow to orange | blue |
| 620 to 750 | red | green to cyan |

---

## 3. Beer Lambert law

### Derivation

Let light of intensity $I$ pass through a thin slice $dx$ of a solution of concentration $c$. The fraction absorbed is proportional to the number of absorbing molecules in the slice:

$$-\frac{dI}{I} = k\,c\,dx$$

Integrate from $I_0$ at $x = 0$ to $I$ at $x = l$:

$$\ln\frac{I_0}{I} = kcl \quad\Rightarrow\quad A = \log_{10}\frac{I_0}{I} = \varepsilon c l$$

| Symbol | Meaning | Unit |
| :--- | :--- | :--- |
| $A$ | absorbance | none |
| $\varepsilon$ | molar absorption coefficient | L mol$^{-1}$cm$^{-1}$ |
| $c$ | concentration | mol L$^{-1}$ |
| $l$ | path length | cm |

$$T = \frac{I}{I_0}, \qquad A = -\log_{10}T = 2 - \log_{10}(\%T)$$

Absorbances of different species **add**: $A = l\sum\varepsilon_ic_i$.

### Limits (why plots bend)

- High concentration (above about 0.01 M): molecules interact, refractive index changes.
- Non monochromatic light and stray light.
- Chemical changes: dissociation, association, pH dependence, complex formation.
- Turbidity (scattering), fluorescence.

---

## 4. Worked examples

### Example 1: concentration from absorbance

Iron(II)-1,10-phenanthroline, $\varepsilon \approx 11000$ L mol$^{-1}$cm$^{-1}$ at 510 nm, $l = 1$ cm, $A = 0.45$:

$$c = \frac{A}{\varepsilon l} = 4.09\times10^{-5}\ \text{M} = 2.28\ \text{mg Fe L}^{-1}$$

Transmittance $= 10^{-0.45} = 35.5\%$.

### Example 2: transmittance to absorbance

40% $T$: $A = -\log 0.40 = 0.398$. If concentration doubles, $A = 0.796$, $T = 16\%$ (not 80%).

### Example 3: band gap from an absorption edge

ZnO edge near 370 nm: $E_g \approx 1240/370 = 3.35$ eV.

For a better value use a **Tauc plot**: $(\alpha h\nu)^2$ against $h\nu$ (direct gap); extrapolate the straight part to zero.

---

## Numericals on the law

### Example 4: find the molar absorption coefficient

A $5.0\times10^{-5}$ M solution in a 1.00 cm cell has $A = 0.530$:

$$\varepsilon = \frac{A}{cl} = 1.06\times10^{4}\ \text{L mol}^{-1}\text{cm}^{-1}$$

### Example 5: two absorbing species

In a 1 cm cell, $\varepsilon$ values (L mol$^{-1}$cm$^{-1}$) are:

| Wavelength | X | Y | Mixture $A$ |
| :--- | ---: | ---: | :---: |
| $\lambda_1$ | 5000 | 1000 | 0.54 |
| $\lambda_2$ | 800 | 4000 | 0.44 |

Solve $5000c_X + 1000c_Y = 0.54$ and $800c_X + 4000c_Y = 0.44$:

$$c_X = 8.96\times10^{-5}\ \text{M}, \qquad c_Y = 9.21\times10^{-5}\ \text{M}$$

An **isosbestic point** is a wavelength where two interconverting species have equal $\varepsilon$; all spectra of the mixture cross there.

---

## 5. Common mistakes

- Saying absorbance is proportional to transmittance.
- Saying a red solution absorbs red light.
- Using a path length in mm without converting.
- Extrapolating a calibration line far beyond the standards.

---

## Exam notes

**Memorise**

- Transition order and wavelength ranges.
- Chromophore, auxochrome, the four shifts.
- $A = \varepsilon cl = -\log T$ with derivation and limitations.

**Likely questions**

1. *Derive the Beer Lambert law.* Thin slice argument, then integrate.
2. *Why does conjugation cause a red shift?* The HOMO-LUMO gap shrinks.
3. *What is $\lambda_{max}$ and why measure there?* Wavelength of maximum absorption; best sensitivity and least error from small wavelength drift.
4. *Effect of doubling the path length?* $A$ doubles, $\varepsilon$ unchanged.
