---
title: "Powder XRD: Bragg Law, Instrumentation and Applications"
summary: "X ray production, Bragg law with derivation, crystal planes, the powder diffractometer, phase identification and peak indexing."
---

# Powder XRD: Bragg Law, Instrumentation and Applications

**X-ray diffraction** finds how atoms are arranged in a crystalline solid. In **powder XRD** the sample is many tiny crystals in random orientations, so for every set of planes some crystals are at the right angle.

---

## 1. Making X-rays

Electrons from a heated filament are accelerated (about 30 to 45 kV) into a metal target (usually **Cu**). They knock out inner (K shell) electrons; outer electrons fall in and emit **characteristic X-rays**. For copper, $K_\alpha = 1.5406$ Angstrom. A Ni filter or monochromator removes $K_\beta$. There is also a continuous background (braking radiation).

---

## 2. Bragg law

Treat the crystal as parallel planes of atoms spaced $d$ apart. X-rays reflect from each plane at glancing angle $\theta$.

```text
   ray 1 \                 / 
          \               /
   --------\-------------/--------   plane 1
     ray 2  \   theta   /
             \    |d   /
   -----------\---+---/-----------   plane 2
               \      /
  extra path of ray 2 = d sin(theta) going in + d sin(theta) coming out
```

Constructive interference when the extra path is a whole number of wavelengths:

$$\boxed{n\lambda = 2d\sin\theta}$$

- $n$ = order (1, 2, 3, ...).
- The diffractometer reports $2\theta$, the angle between incident and diffracted beams.
- Needs $\lambda \le 2d$.

### Miller indices and spacing

Planes are labelled $(hkl)$. For a cubic cell of edge $a$:

$$d_{hkl} = \frac{a}{\sqrt{h^2 + k^2 + l^2}}$$

For hexagonal (such as ZnO): $\dfrac{1}{d^2} = \dfrac43\dfrac{h^2 + hk + k^2}{a^2} + \dfrac{l^2}{c^2}$.

| Cubic lattice | Reflections that appear |
| :--- | :--- |
| Simple cubic | all |
| Body centred | $h + k + l$ even |
| Face centred | $h, k, l$ all odd or all even |

---

## 3. Instrument (Bragg-Brentano diffractometer)

```mermaid
flowchart LR
    T["X-ray tube with Cu target"] --> S["Slits and filter"]
    S --> P["Flat powder sample on goniometer"]
    P --> R["Receiving slits"]
    R --> D["Detector"]
    D --> C["Plot of intensity against 2 theta"]
```

The detector moves through $2\theta$ while the sample (or the tube) turns by $\theta$, keeping the focusing geometry.

**Sample preparation:** grind to a fine powder, press flat into a holder. Uneven surface or preferred orientation changes peak positions or intensities.

---

## 4. Reading a pattern

| Feature | Tells |
| :--- | :--- |
| Peak positions | unit cell size and shape |
| Intensities | atom types and positions |
| Set of peaks | phase identity (match with the ICDD/JCPDS database) |
| Peak width | crystallite size and strain |
| Broad hump, no peaks | amorphous material |

**Applications:** phase identification and purity, lattice parameters, crystallite size, degree of crystallinity, polymorphs of drugs, minerals, nanomaterials, corrosion products.

**Limits:** needs crystalline material; phases below a few percent are hard to see; light atoms scatter weakly.

---

## 5. Worked examples

### Example 1: peak positions for copper (fcc, $a = 3.615$ Angstrom)

```python
import math

lam, a = 1.5406, 3.615          # angstrom
for h, k, l in [(1, 1, 1), (2, 0, 0), (2, 2, 0)]:
    d = a / math.sqrt(h*h + k*k + l*l)
    two_theta = 2 * math.degrees(math.asin(lam / (2 * d)))
    print(f"({h}{k}{l})  d = {d:.4f} A   2theta = {two_theta:.2f} deg")
```

```text
(111)  d = 2.0871 A   2theta = 43.32 deg
(200)  d = 1.8075 A   2theta = 50.45 deg
(220)  d = 1.2781 A   2theta = 74.13 deg
```

### Example 2: spacing from a peak

A first order peak at $2\theta = 38.4^\circ$ with Cu $K_\alpha$:

$$d = \frac{\lambda}{2\sin 19.2^\circ} = 2.342\ \text{Angstrom}$$

### Example 3: indexing ZnO ($a = 3.2498$, $c = 5.2066$ Angstrom)

| $(hkl)$ | $d$ (Angstrom) | $2\theta$ |
| :---: | :---: | :---: |
| (100) | 2.814 | $31.77^\circ$ |
| (002) | 2.603 | $34.42^\circ$ |
| (101) | 2.476 | $36.25^\circ$ |

These three strong peaks are the signature of wurtzite ZnO.

---

## Identifying the cubic lattice

For a cubic crystal, $\sin^2\theta = \dfrac{\lambda^2}{4a^2}(h^2 + k^2 + l^2)$. So the ratios of $\sin^2\theta$ reveal the lattice.

| Lattice | $h^2 + k^2 + l^2$ sequence | Ratios to the first |
| :--- | :--- | :--- |
| Simple cubic | 1, 2, 3, 4, 5, 6, 8 | 1 : 2 : 3 : 4 : 5 : 6 : 8 |
| bcc | 2, 4, 6, 8, 10, 12, 14 | 1 : 2 : 3 : 4 : 5 : 6 : 7 |
| fcc | 3, 4, 8, 11, 12 | 1 : 1.33 : 2.67 : 3.67 : 4 |

### Example 4: iron

Peaks at $2\theta = 44.67^\circ, 65.02^\circ, 82.33^\circ$ give $\sin^2\theta$ ratios $1 : 2 : 3$. Simple cubic and bcc both start this way; they differ at the seventh line, and $\alpha$-iron is known to be bcc. Taking the first peak as (110):

$$a = \frac{\lambda\sqrt2}{2\sin(22.335^\circ)} = 2.867\ \text{Angstrom}$$

---

## 6. Common mistakes

- Using $2\theta$ in Bragg law in place of $\theta$.
- Calculator in radians when the angle is in degrees.
- Saying amorphous solids give sharp peaks.
- Forgetting the fcc extinction rule, then "finding" a (100) peak.

---

## Exam notes

**Memorise**

- $n\lambda = 2d\sin\theta$ with derivation and diagram.
- $d_{hkl}$ for cubic; selection rules.
- Cu $K_\alpha = 1.5406$ Angstrom.

**Likely questions**

1. *Derive Bragg law.* Path difference $2d\sin\theta = n\lambda$.
2. *Why powder and not a single crystal?* Random orientations give all reflections in one scan and no large crystal is needed.
3. *How is a compound identified?* By matching peak positions and relative intensities with a database card.
4. *What happens to $2\theta$ if $d$ increases?* It decreases.
