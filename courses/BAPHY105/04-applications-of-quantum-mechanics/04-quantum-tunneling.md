---
title: "Quantum Tunneling Phenomenon"
summary: "Why a particle can cross a barrier higher than its energy, the step potential, evanescent waves and the applications of tunnelling."
---

# Quantum Tunneling Phenomenon

Roll a ball at a hill without enough energy and it **always** comes back. A quantum particle with $E<V_0$ has a small but real chance of appearing **on the other side** of a thin barrier. This is **tunnelling**.

```text
                  V0  +---------+
   particle           |         |
   energy E   - - - - | - - - - | - - - - - -
   ----->             |         |       -----> (small)
   <-----             |         |
   ___________________|         |_____________
          region I    0 region II a   region III
```

---

## 1. Why It Is Possible

Inside the barrier the Schrödinger equation is

$$\psi'' = \kappa^2\psi,\qquad\kappa = \frac{\sqrt{2m(V_0-E)}}{\hbar}$$

Its solutions are **exponentials**, not zero:

$$\psi_{II} = Ce^{\kappa x}+De^{-\kappa x}$$

The wave **decays** inside the barrier. If the barrier ends before the wave has died, a small oscillating wave continues beyond it, with the **same energy** and a **smaller amplitude**.

| Region | Wave function | Behaviour |
| :--- | :--- | :--- |
| I | $Ae^{ikx}+Be^{-ikx}$ | incident plus reflected |
| II | $Ce^{\kappa x}+De^{-\kappa x}$ | decaying |
| III | $Fe^{ikx}$ | transmitted |

with $k = \sqrt{2mE}/\hbar$.

```text
   region I                barrier          region III
   /\      /\      /\   |\             |
  /  \    /  \    /  \  |  \           |
 /    \  /    \  /    \ |    \_        |    .-.     .-.
 ------\/------\/------\|------ \___----|---/---\---/---\---
                        |                \_/     '-'
                        x = 0         x = a
      large amplitude        decay           small amplitude
```

This is a sketch of the shape: oscillation, decay, then a weaker oscillation of the same wavelength.

---

## 2. The Step Potential

$V = 0$ for $x<0$ and $V = V_0$ for $x>0$.

### Case $E>V_0$

$$\psi_1 = Ae^{ik_1x}+Be^{-ik_1x},\qquad\psi_2 = Ce^{ik_2x}$$

Continuity of $\psi$ and $\psi'$ at 0:

$$A+B = C,\qquad k_1(A-B) = k_2C$$

Solving:

$$\frac BA = \frac{k_1-k_2}{k_1+k_2},\qquad\frac CA = \frac{2k_1}{k_1+k_2}$$

Coefficients come from **probability current** $J = |\text{amplitude}|^2\hbar k/m$:

$$R = \left(\frac{k_1-k_2}{k_1+k_2}\right)^2,\qquad T = \frac{k_2}{k_1}\left|\frac CA\right|^2 = \frac{4k_1k_2}{(k_1+k_2)^2},\qquad R+T = 1$$

**Quantum surprise:** $R\ne0$ even though $E>V_0$.

### Case $E<V_0$

$\psi_2 = Ce^{-\kappa x}$. Then $R = 1$: total reflection. But $\psi_2\ne0$, so the particle penetrates a distance of about

$$\delta = \frac{1}{2\kappa}\quad\text{(where }|\psi|^2\text{ falls by }1/e)$$

This penetration is what becomes tunnelling when the barrier is thin.

---

## 3. What Controls Tunnelling

$T$ falls off roughly as $e^{-2\kappa a}$.

| Increase | Effect on $T$ |
| :--- | :--- |
| Width $a$ | falls exponentially |
| Height above energy $V_0-E$ | falls strongly |
| Mass $m$ | falls strongly |

That is why electrons tunnel readily through nanometre barriers and footballs never do. The full formula is in the next topic.

---

## 4. Common Points of Confusion

- **Energy is not lost.** The transmitted particle has the same $E$; only the amplitude is smaller.
- **Energy is not borrowed to go over the top.** The wave function simply does not vanish inside.
- **The particle is not split.** It is found either reflected (probability $R$) or transmitted (probability $T$).

---

## 5. Applications

| Application | Role of tunnelling |
| :--- | :--- |
| Scanning tunnelling microscope | current across a vacuum gap depends exponentially on distance |
| Alpha decay | alpha particle escapes the nuclear barrier |
| Nuclear fusion in the Sun | protons tunnel through their Coulomb repulsion |
| Tunnel diode | electrons cross a very thin junction, giving negative resistance |
| Flash memory | electrons tunnel through an oxide to store charge |
| Josephson junction | paired electrons tunnel between superconductors |

---

## 6. Worked Examples

### Example 1: decay constant and penetration depth

Electron, $E = 3.0$ eV, $V_0 = 8.0$ eV.

1. $\kappa = \sqrt{2(9.109\times10^{-31})(5.0\times1.602\times10^{-19})}/(1.055\times10^{-34}) = 1.15\times10^{10}$ m⁻¹.
2. $\delta = 1/2\kappa = 4.4\times10^{-11}$ m $= 0.044$ nm.

### Example 2: step reflection

$E = 9$ eV, $V_0 = 5$ eV: $k_1\propto\sqrt9 = 3$, $k_2\propto\sqrt4 = 2$.

$$R = \left(\frac{3-2}{3+2}\right)^2 = 0.04,\qquad T = 0.96$$

### Example 3: scanning tunnelling microscope

With a barrier of $V_0-E = 4.0$ eV, $\kappa = 1.02\times10^{10}$ m⁻¹. Moving the tip 0.10 nm closer multiplies the current by

$$e^{2\kappa\times0.10\,\text{nm}} = 7.8$$

So height changes much smaller than an atom are detectable.

```python
import numpy as np
from scipy.constants import hbar, m_e, e

kappa = lambda dE: np.sqrt(2 * m_e * dE * e) / hbar
print("kappa (V0-E = 5 eV):", f"{kappa(5):.4e} 1/m", " depth:", round(1e9/(2*kappa(5)), 4), "nm")
print("kappa (4 eV):", f"{kappa(4):.4e}", " STM factor per 0.1 nm:", round(float(np.exp(2*kappa(4)*1e-10)), 2))

k1, k2 = np.sqrt(9), np.sqrt(9 - 5)
B_A, C_A = (k1-k2)/(k1+k2), 2*k1/(k1+k2)
print("R =", round(float(B_A**2), 4), " T =", round(float(k2/k1 * C_A**2), 4))
```

```text
kappa (V0-E = 5 eV): 1.1456e+10 1/m  depth: 0.0436 nm
kappa (4 eV): 1.0246e+10  STM factor per 0.1 nm: 7.76
R = 0.04  T = 0.96
```

---

## 7. Common Mistakes

- **Writing $T = |C/A|^2$** when the speeds on the two sides differ.
- **Using $V_0$ instead of $V_0-E$** in $\kappa$.
- **Setting $\psi = 0$ in a finite barrier.** Only an infinite barrier forces that.
- **Drawing the transmitted wave with a longer wavelength.** It has the same $k$ when $V$ is the same on both sides.

---

## Exam notes

**Memorise**

- $\kappa = \sqrt{2m(V_0-E)}/\hbar$, $T\sim e^{-2\kappa a}$
- Wave functions in the three regions
- Step: $R = ((k_1-k_2)/(k_1+k_2))^2$

**Likely questions**

1. **What is quantum tunnelling?**
   - Transmission through a region where $E<V$, forbidden classically.

2. **Draw the wave function for a barrier.**
   - Oscillation, exponential decay, smaller oscillation of equal wavelength.

3. **Name three applications.**
   - STM, alpha decay, tunnel diode.

4. **What happens as $\hbar\to0$?**
   - $\kappa\to\infty$ and tunnelling vanishes, the classical result.
