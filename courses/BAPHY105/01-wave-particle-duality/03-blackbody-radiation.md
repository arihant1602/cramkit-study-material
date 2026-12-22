---
title: "Blackbody Radiation"
summary: "What a blackbody emits, the Stefan-Boltzmann and Wien laws, and the Rayleigh-Jeans derivation that fails with the ultraviolet catastrophe."
---

# Blackbody Radiation

Every warm object emits electromagnetic radiation. A **blackbody** is the ideal case: it absorbs all radiation that falls on it, at every wavelength, and so it is also the best possible emitter. Its spectrum depends **only on temperature**, not on what it is made of.

A good practical blackbody is a **small hole in a hot cavity**. Light entering the hole bounces around inside and almost never gets out.

```text
        +---------------------+
        |   /\      /\        |
        |  /  \    /  \       |
   ---> o /    \  /    \      |   small hole: absorbs everything
        |       \/      \     |
        |  hot walls at T     |
        +---------------------+
```

---

## 1. Experimental Facts

The quantity measured is the **spectral energy density** $u(\nu, T)$: energy per unit volume per unit frequency range.

- The curve starts at zero, rises to a peak, and falls back to zero.
- Raising $T$ lifts the whole curve.
- The peak moves to **shorter wavelength** as $T$ rises.

Below is the shape of $u(\nu)$ in scaled units, $x = h\nu/kT$. The larger curve is at a temperature 1.25 times the smaller one.

```plot
y = x^3/(exp(x)-1)
y = x^3/(exp(x/1.25)-1)
x: 0.01, 12
y: 0, 3
```

### Stefan-Boltzmann law

Total power radiated per unit area:

$$\frac{P}{A} = \varepsilon\sigma T^4 \qquad \sigma = 5.670\times10^{-8}\ \text{W m}^{-2}\text{K}^{-4}$$

$\varepsilon$ is the emissivity; $\varepsilon = 1$ for a blackbody.

### Wien's displacement law

$$\lambda_{max}T = b = 2.898\times10^{-3}\ \text{m K}$$

It explains why a heated iron rod glows red, then yellow, then bluish white.

---

## 2. Rayleigh-Jeans: the Classical Attempt

Classical physics says:

> energy density = (number of standing wave modes) × (average energy per mode)

### Step 1: count the modes

In a cubical cavity of side $L$, a standing wave has $k_x = n_x\pi/L$ and similarly $k_y = n_y\pi/L$, $k_z = n_z\pi/L$, with positive integers. So

$$\nu = \frac{c}{2L}\sqrt{n_x^2+n_y^2+n_z^2} = \frac{cR}{2L}$$

- Points $(n_x,n_y,n_z)$ with radius between $R$ and $R+dR$, in the positive octant: $\frac18 4\pi R^2 dR$.
- Each has **2 polarisations**: total $\pi R^2 dR$.
- Substitute $R = 2L\nu/c$ and $dR = (2L/c)\,d\nu$:

$$dN = \pi\frac{4L^2\nu^2}{c^2}\cdot\frac{2L}{c}d\nu = \frac{8\pi L^3\nu^2}{c^3}d\nu$$

Per unit volume:

$$g(\nu)\,d\nu = \frac{8\pi\nu^2}{c^3}d\nu$$

### Step 2: average energy per mode

Each mode is a harmonic oscillator. Classical equipartition gives $\langle E\rangle = kT$.

### Result

$$u(\nu,T) = \frac{8\pi\nu^2}{c^3}kT \qquad u(\lambda, T) = \frac{8\pi kT}{\lambda^4}$$

To change variable use $\nu = c/\lambda$ and $u(\lambda)\,d\lambda = u(\nu)\,\lvert d\nu\rvert$ with $\lvert d\nu\rvert = c\,d\lambda/\lambda^2$.

---

## 3. The Ultraviolet Catastrophe

- Rayleigh-Jeans agrees with experiment at **low frequency** (long wavelength).
- At high frequency it grows without limit, while experiment falls to zero.
- The total energy is infinite:

$$\int_0^\infty \frac{8\pi\nu^2}{c^3}kT\,d\nu = \infty$$

This would mean any cavity at any temperature holds infinite energy. The mode counting is right; the wrong step is **every mode getting $kT$**. Planck fixed exactly that.

```plot
y = x^3/(exp(x)-1)
y = x^2
x: 0.01, 10
y: 0, 3
```

Here $y = x^2$ is Rayleigh-Jeans and the peaked curve is Planck, in the same scaled units.

---

## 4. Wien's Approximation

Wien proposed, before Planck,

$$u(\nu,T) = A\nu^3 e^{-B\nu/T}$$

| Law | Good at | Fails at |
| :--- | :--- | :--- |
| Rayleigh-Jeans | low $\nu$ | high $\nu$ |
| Wien | high $\nu$ | low $\nu$ |
| Planck | all $\nu$ | nowhere |

---

## 5. How Far Off Is Rayleigh-Jeans?

At $T = 1500$ K, comparing with Planck's formula $u(\lambda) = \dfrac{8\pi hc}{\lambda^5}\dfrac{1}{e^{hc/\lambda kT}-1}$:

```python
import numpy as np
from scipy.constants import h, c, k

T = 1500
for lam in (500e-9, 10e-6, 100e-6, 1e-3):
    x = h * c / (lam * k * T)
    planck = 8 * np.pi * h * c / lam**5 / np.expm1(x)
    rj = 8 * np.pi * k * T / lam**4
    print(f"{lam*1e6:8.1f} um  hc/(lam k T) = {x:8.4f}  RJ/Planck = {rj/planck:.4g}")
```

```text
     0.5 um  hc/(lam k T) =  19.1837  RJ/Planck = 1.118e+07
    10.0 um  hc/(lam k T) =   0.9592  RJ/Planck = 1.678
   100.0 um  hc/(lam k T) =   0.0959  RJ/Planck = 1.05
  1000.0 um  hc/(lam k T) =   0.0096  RJ/Planck = 1.005
```

---

## 6. Worked Examples

### Example 1: peak wavelengths

| Object | $T$ | $\lambda_{max} = b/T$ | Region |
| :--- | :--- | :--- | :--- |
| Human body | 310 K | $9.35\ \mu$m | infrared |
| Lamp filament | 3000 K | 966 nm | near infrared |
| Sun's surface | 5772 K | 502 nm | visible |

### Example 2: power from a hot sphere

A blackbody sphere of radius 5.00 cm at 1000 K.

1. $A = 4\pi r^2 = 3.14\times10^{-2}$ m².
2. $P = \sigma A T^4 = 5.670\times10^{-8}\times3.14\times10^{-2}\times10^{12} = 1.78\times10^{3}$ W.
3. Peak wavelength: $2.898\times10^{-3}/1000 = 2.90\ \mu$m.

### Example 3: doubling the temperature

- Total power rises by $2^4 = 16$ times.
- $\lambda_{max}$ halves.

---

## 7. Common Mistakes

- **Using Celsius** in $T^4$ or Wien's law. Use kelvin.
- **Converting $u(\nu)$ to $u(\lambda)$ by just substituting** $\nu = c/\lambda$. You must include $\lvert d\nu/d\lambda\rvert$.
- **Assuming the two peaks coincide.** $c/\lambda_{max}$ is **not** the frequency at which $u(\nu)$ peaks.
- **"A blackbody looks black."** A hot one glows brightly, like a star.
- **Forgetting the factor 2** for polarisation when counting modes.

---

## Exam notes

**Memorise**

- $P = \sigma A T^4$, $\lambda_{max}T = 2.898\times10^{-3}$ m K
- Mode density $8\pi\nu^2/c^3$
- Rayleigh-Jeans $u = 8\pi\nu^2kT/c^3 = 8\pi kT/\lambda^4$
- Catastrophe: diverges at short wavelength

**Likely questions**

1. **Define a blackbody.**
   - A body that absorbs all incident radiation at all wavelengths; its emission depends only on temperature.

2. **What is the ultraviolet catastrophe?**
   - The classical prediction that energy density grows without bound at high frequency, giving infinite total energy.

3. **Which classical assumption is wrong?**
   - Equipartition: that every mode has average energy $kT$.

4. **Why does a cavity with a small hole act as a blackbody?**
   - Radiation entering it is absorbed after many reflections before it can find the hole again.
