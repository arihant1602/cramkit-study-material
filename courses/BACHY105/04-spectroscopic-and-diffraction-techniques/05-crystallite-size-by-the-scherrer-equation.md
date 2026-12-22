---
title: "Crystallite Size by the Debye Scherrer Equation"
summary: "Why small crystals broaden XRD peaks, the Scherrer equation, unit handling, instrumental correction and solved numericals."
---

# Crystallite Size by the Debye Scherrer Equation

A large crystal has thousands of parallel planes, so even a tiny deviation from the Bragg angle gets cancelled: the peak is sharp. A **small** crystal has few planes, cancellation is incomplete, and the peak is **broad**.

---

## 1. The equation

$$\boxed{D = \frac{K\lambda}{\beta\cos\theta}}$$

| Symbol | Meaning | Note |
| :--- | :--- | :--- |
| $D$ | mean crystallite size perpendicular to the planes | same unit as $\lambda$ |
| $K$ | shape factor | about 0.9 (0.89 to 0.94) |
| $\lambda$ | X-ray wavelength | 0.15406 nm for Cu $K_\alpha$ |
| $\beta$ | peak full width at half maximum (FWHM) | **radians** |
| $\theta$ | Bragg angle | **half** of the peak $2\theta$ |

```text
  intensity
     |            /\
 Imax|-----------/--\
     |          /    \
 Imax/2|-------|------|-------   width here = FWHM (beta)
     |        /        \
     |_______/__________\_____ 2 theta
                 2 theta peak
```

### Recipe

1. Read the peak position $2\theta$; halve it.
2. Read FWHM in degrees; multiply by $\pi/180$.
3. Correct for instrument width if given.
4. Substitute. Keep $\lambda$ in nm to get $D$ in nm.

### Instrumental broadening

The instrument itself has a width $\beta_i$ (from a well crystallised standard). For Gaussian shapes:

$$\beta = \sqrt{\beta_{measured}^2 - \beta_i^2}$$

(For Lorentzian shapes, $\beta = \beta_m - \beta_i$.)

### Limits

- Valid for roughly below 100 to 200 nm; larger crystals give no measurable broadening.
- **Strain** and defects also broaden peaks, so Scherrer gives a lower estimate. The Williamson-Hall plot separates the two.
- It gives crystallite size, not particle size: one particle may hold several crystallites.

---

## 2. Worked examples

### Example 1: a single ZnO peak

$2\theta = 36.25^\circ$, FWHM $= 0.45^\circ$, $\lambda = 0.15406$ nm, $K = 0.9$.

- $\theta = 18.125^\circ$, $\cos\theta = 0.9504$
- $\beta = 0.45 \times \pi/180 = 7.854\times10^{-3}$ rad

$$D = \frac{0.9 \times 0.15406}{7.854\times10^{-3} \times 0.9504} = 18.6\ \text{nm}$$

### Example 2: average over three peaks

```python
import math

K, lam = 0.9, 0.15406                       # nm
peaks = [(31.77, 0.40), (34.42, 0.38), (36.25, 0.43)]   # (2theta deg, FWHM deg)

sizes = []
for two_theta, fwhm in peaks:
    theta = math.radians(two_theta / 2)
    beta = math.radians(fwhm)
    D = K * lam / (beta * math.cos(theta))
    sizes.append(D)
    print(f"2theta = {two_theta:5.2f}  D = {D:.1f} nm")
print(f"mean D = {sum(sizes) / len(sizes):.1f} nm")
```

```text
2theta = 31.77  D = 20.6 nm
2theta = 34.42  D = 21.9 nm
2theta = 36.25  D = 19.4 nm
mean D = 20.7 nm
```

### Example 3: with instrumental correction

Measured $0.45^\circ$, instrument $0.10^\circ$, at $36.25^\circ$:

$$\beta = \sqrt{0.45^2 - 0.10^2} = 0.4387^\circ \Rightarrow D = 19.1\ \text{nm}$$

### Example 4: gold nanoparticles

(111) peak at $2\theta = 38.2^\circ$, FWHM $0.90^\circ$: $D = 9.3$ nm.

### Example 5: reverse problem

What FWHM would 10 nm crystallites give at $2\theta = 36.25^\circ$?

$$\beta = \frac{K\lambda}{D\cos\theta} = \frac{0.9\times0.15406}{10\times 0.9504} = 0.01459\ \text{rad} = 0.84^\circ$$

---

## Separating size and strain (Williamson Hall)

Size broadening varies as $1/\cos\theta$, strain broadening as $\tan\theta$. Adding them and multiplying by $\cos\theta$:

$$\beta\cos\theta = \frac{K\lambda}{D} + 4\epsilon\sin\theta$$

Plot $\beta\cos\theta$ (y) against $4\sin\theta$ (x): the slope is the strain $\epsilon$ and the intercept gives $D$.

### Example 6

```python
import numpy as np

two_theta = np.array([31.77, 36.25, 47.54, 56.60])      # deg
fwhm = np.array([0.461, 0.484, 0.549, 0.608])           # deg, sample data
theta = np.radians(two_theta / 2)
beta = np.radians(fwhm)

strain, intercept = np.polyfit(4 * np.sin(theta), beta * np.cos(theta), 1)
print(f"strain = {strain:.4f}")
print(f"size from intercept = {0.9 * 0.15406 / intercept:.1f} nm")
scherrer = 0.9 * 0.15406 / (beta * np.cos(theta))
print("plain Scherrer sizes (nm):", np.round(scherrer, 1).tolist())
```

```text
strain = 0.0020
size from intercept = 25.0 nm
plain Scherrer sizes (nm): [17.9, 17.3, 15.8, 14.8]
```

Plain Scherrer treats all broadening as size, so it gives smaller values that drift with angle when strain is present.

### Reporting a result

State the peak used, $K$, the wavelength and whether the instrument width was removed. A size from XRD is a volume weighted estimate, so a precision of about two figures is enough.

---

## 3. Common mistakes

- Leaving $\beta$ in degrees. The answer is then off by a factor of 57.3.
- Using $2\theta$ inside the cosine.
- Using $\lambda$ in Angstrom and reporting nm.
- Subtracting instrument width from crystallite size instead of from $\beta$.
- Claiming Scherrer gives particle size.

---

## Exam notes

**Memorise**

- $D = K\lambda/(\beta\cos\theta)$, $K = 0.9$, $\lambda = 0.15406$ nm.
- $\beta$ in radians, $\theta$ half of $2\theta$.

**Likely questions**

1. *Why do nanocrystals give broad peaks?* Too few planes for complete destructive interference away from the Bragg angle.
2. *$2\theta = 40^\circ$, FWHM $0.5^\circ$, Cu $K_\alpha$. $D$?* $\beta = 8.73\times10^{-3}$, $\cos 20^\circ = 0.940$, $D = 16.9$ nm.
3. *What else broadens peaks?* Strain, defects, the instrument.
4. *If FWHM halves, what happens to $D$?* It doubles.
