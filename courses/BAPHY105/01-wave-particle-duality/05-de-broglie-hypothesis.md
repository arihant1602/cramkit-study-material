---
title: "de Broglie Hypothesis and Matter Waves"
summary: "Wavelength of moving particles, electron diffraction in the Davisson-Germer experiment, phase and group velocity, and worked wavelength calculations."
---

# de Broglie Hypothesis and Matter Waves

If light waves can act like particles, then particles should be able to act like waves.

**de Broglie hypothesis:** every particle of momentum $p$ has a wavelength

$$\lambda = \frac{h}{p}$$

and energy and frequency are linked by $E = h\nu$. In wave vector form: $p = \hbar k$ and $E = \hbar\omega$, where $k = 2\pi/\lambda$ and $\omega = 2\pi\nu$.

---

## 1. Forms of the Wavelength

| Given | Formula (non-relativistic) |
| :--- | :--- |
| Speed $v$ | $\lambda = h/mv$ |
| Kinetic energy $K$ | $\lambda = h/\sqrt{2mK}$ |
| Charge $q$ through voltage $V$ | $\lambda = h/\sqrt{2mqV}$ |
| Thermal particle at temperature $T$ | $\lambda = h/\sqrt{3mkT}$ (using $K = \frac32kT$) |

For an electron accelerated through $V$ volts:

$$\lambda \approx \frac{1.226}{\sqrt{V}}\ \text{nm}$$

**Relativistic** (needed when $K$ is not small next to $mc^2 = 511$ keV for an electron):

$$\lambda = \frac{h}{\sqrt{2mK\left(1+\dfrac{K}{2mc^2}\right)}}$$

---

## 2. Link to Bohr's Orbits

A wave wrapped round a circular orbit survives only if it joins up with itself:

$$2\pi r = n\lambda = \frac{nh}{mv} \quad\Rightarrow\quad mvr = n\hbar$$

This is Bohr's quantisation rule. Quantisation comes from **fitting waves into a space**, the same idea used for the particle in a box in Module 4.

---

## 3. Davisson-Germer Experiment

The first direct proof that electrons diffract.

```text
   electron gun (voltage V)
        |
        |  electrons                 movable detector
        |                           /
        v                          /
        |                         /   angle phi = 50 degrees
        |                        /    from the incident beam
   =====*==========================   nickel single crystal
```

- Electrons of adjustable energy hit a nickel crystal.
- The detector measures scattered intensity against angle $\phi$.
- A sharp peak appears at $V = 54$ V and $\phi = 50^\circ$.

### Analysis

**From the diffraction side.** The crystal surface acts as a grating with atom spacing $D = 0.215$ nm:

$$n\lambda = D\sin\phi \quad\Rightarrow\quad \lambda = 0.215\sin50^\circ = 0.165\ \text{nm}$$

**Same result from Bragg's law.** Planes spaced $d = 0.091$ nm, glancing angle $\theta = (180^\circ - 50^\circ)/2 = 65^\circ$:

$$\lambda = 2d\sin\theta = 2\times0.091\times\sin65^\circ = 0.165\ \text{nm}$$

**From de Broglie:**

$$\lambda = \frac{h}{\sqrt{2m_eeV}} = 0.167\ \text{nm}$$

The two agree to about 1 percent. Electrons behave as waves of wavelength $h/p$.

G. P. Thomson independently saw diffraction **rings** by passing electrons through thin metal foils.

---

## 4. Phase Velocity and Group Velocity

A single wave $e^{i(kx-\omega t)}$ is spread over all space. A localised particle needs a **wave packet**: many waves with nearby $k$ added together.

Take two of them:

$$\cos(k_1x-\omega_1t) + \cos(k_2x-\omega_2t) = 2\cos\left(\frac{\Delta k}{2}x - \frac{\Delta\omega}{2}t\right)\cos(\bar kx - \bar\omega t)$$

- Fast ripple moves at the **phase velocity** $v_p = \omega/k$.
- Envelope moves at the **group velocity** $v_g = d\omega/dk$.

```plot
y = 2*cos(0.5*x)*cos(8*x)
x: -9, 9
y: -2.5, 2.5
```

### For a matter wave

**Non-relativistic free particle:** $\omega = \hbar k^2/2m$, so

$$v_g = \frac{\hbar k}{m} = \frac{p}{m} = v \qquad v_p = \frac{\hbar k}{2m} = \frac{v}{2}$$

**Relativistic:** $E^2 = p^2c^2 + m^2c^4$, so $v_g = dE/dp = pc^2/E = v$ and $v_p = E/p = c^2/v$. Hence

$$v_p v_g = c^2$$

- The particle moves with the **group** velocity.
- $v_p > c$ is allowed because the phase carries no energy or information.

---

## 5. Worked Examples

### Example 1: electron through 100 V

$$\lambda = \frac{6.626\times10^{-34}}{\sqrt{2\times9.109\times10^{-31}\times1.602\times10^{-19}\times100}} = 1.23\times10^{-10}\ \text{m} = 0.123\ \text{nm}$$

This is about the spacing of atoms, so crystals diffract such electrons.

### Example 2: cricket ball

$m = 0.160$ kg, $v = 40.0$ m/s:

$$\lambda = \frac{6.626\times10^{-34}}{0.160\times40.0} = 1.04\times10^{-34}\ \text{m}$$

Far smaller than a nucleus. No wave effects are observable.

### Example 3: thermal neutron

A neutron of kinetic energy 0.0250 eV:

$$\lambda = \frac{h}{\sqrt{2m_nK}} = 0.181\ \text{nm}$$

Ideal for studying crystal structure.

### Example 4: when relativity matters

```python
import numpy as np
from scipy.constants import h, m_e, e, c

for V in (54, 100, 50e3, 100e3):
    K = e * V
    nr = h / np.sqrt(2 * m_e * K)
    rel = h / np.sqrt(2 * m_e * K * (1 + K / (2 * m_e * c**2)))
    print(f"V = {V:8.0f} V  non-rel {nr*1e12:8.3f} pm  rel {rel*1e12:8.3f} pm  error {100*(nr/rel-1):.3f} %")
```

```text
V =       54 V  non-rel  166.895 pm  rel  166.891 pm  error 0.003 %
V =      100 V  non-rel  122.643 pm  rel  122.637 pm  error 0.005 %
V =    50000 V  non-rel    5.485 pm  rel    5.355 pm  error 2.417 %
V =   100000 V  non-rel    3.878 pm  rel    3.701 pm  error 4.778 %
```

---

## 6. Where Matter Waves Are Used

- **Electron microscope:** wavelength of a few pm gives far better resolution than light (hundreds of nm).
- **Neutron and electron diffraction:** crystal structure analysis.
- **Atom interferometers:** precise measurement of gravity and rotation.

---

## 7. Common Mistakes

- **Using $\lambda = hc/E$ for an electron.** That is for photons only.
- **Using total energy instead of kinetic energy** in $\sqrt{2mK}$.
- **Forgetting to convert eV to J.**
- **"The particle moves at the phase velocity."** It moves at the group velocity.
- **Bragg angle confusion:** $\theta$ is measured from the crystal **plane**, not from the normal, and is not the scattering angle $\phi$.

---

## Exam notes

**Memorise**

- $\lambda = h/p = h/\sqrt{2mqV}$, electron: $1.226/\sqrt V$ nm
- Davisson-Germer: 54 V, $50^\circ$, 0.165 nm observed, 0.167 nm predicted
- $v_g = d\omega/dk = v$, $v_p = \omega/k$, $v_pv_g = c^2$

**Likely questions**

1. **State the de Broglie hypothesis.**
   - A particle of momentum $p$ has an associated wave of wavelength $h/p$.

2. **What did Davisson and Germer prove?**
   - Electrons are diffracted by a crystal, with the wavelength predicted by de Broglie.

3. **Which has the longer wavelength at equal kinetic energy, electron or proton?**
   - The electron: $\lambda\propto1/\sqrt m$.

4. **Show that $v_g$ equals particle velocity.**
   - $v_g = dE/dp = p/m = v$.
