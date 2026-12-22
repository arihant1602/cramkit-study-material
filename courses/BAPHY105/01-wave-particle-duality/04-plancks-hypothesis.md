---
title: "Plancks Hypothesis and Radiation Law"
summary: "Energy quantisation, the derivation of the average oscillator energy and Planck's law, and how it gives Rayleigh-Jeans, Wien and Stefan-Boltzmann as results."
---

# Plancks Hypothesis and Radiation Law

Planck's idea: an oscillator of frequency $\nu$ cannot hold **any** amount of energy. It can only hold whole multiples of a smallest packet.

**Planck's hypothesis:**

$$E_n = nh\nu, \qquad n = 0, 1, 2, 3 \text{ and so on}$$

and it emits or absorbs energy only in steps of $h\nu$.

> [!NOTE]
> Full quantum mechanics later gave $E_n = (n+\tfrac12)h\nu$. The extra zero-point term does not change the thermal radiation spectrum that Planck derived.

---

## 1. Why Quantisation Fixes the Catastrophe

At temperature $T$, the typical thermal energy is about $kT$.

| Mode | Step size $h\nu$ compared to $kT$ | Result |
| :--- | :--- | :--- |
| Low frequency | $h\nu \ll kT$ | Steps are tiny, energy looks continuous, average $\approx kT$ |
| High frequency | $h\nu \gg kT$ | Even one step is too expensive, mode stays almost empty |

High-frequency modes are **frozen out**, so the spectrum falls to zero.

---

## 2. Average Energy of a Quantum Oscillator

The probability of energy $E_n$ follows the Boltzmann factor $e^{-E_n/kT}$. Let $x = e^{-h\nu/kT}$.

$$\langle E\rangle = \frac{\sum_{n=0}^{\infty} nh\nu\,x^n}{\sum_{n=0}^{\infty}x^n}$$

**Denominator** (geometric series):

$$\sum x^n = \frac{1}{1-x}$$

**Numerator:** differentiate the series and multiply by $x$:

$$\sum nx^n = x\frac{d}{dx}\left(\frac{1}{1-x}\right) = \frac{x}{(1-x)^2}$$

**Divide:**

$$\langle E\rangle = h\nu\frac{x}{1-x} = \frac{h\nu}{e^{h\nu/kT}-1}$$

---

## 3. Planck's Radiation Law

Multiply by the mode density $8\pi\nu^2/c^3$:

$$u(\nu,T) = \frac{8\pi h\nu^3}{c^3}\,\frac{1}{e^{h\nu/kT}-1}$$

In wavelength form:

$$u(\lambda,T) = \frac{8\pi hc}{\lambda^5}\,\frac{1}{e^{hc/\lambda kT}-1}$$

---

## 4. Limits and Consequences

### Low frequency gives Rayleigh-Jeans

For $h\nu \ll kT$, $e^{h\nu/kT} \approx 1 + h\nu/kT$, so

$$u \approx \frac{8\pi h\nu^3}{c^3}\cdot\frac{kT}{h\nu} = \frac{8\pi\nu^2kT}{c^3}$$

### High frequency gives Wien's form

For $h\nu \gg kT$ the $-1$ is negligible:

$$u \approx \frac{8\pi h\nu^3}{c^3}e^{-h\nu/kT}$$

### Integration gives Stefan-Boltzmann

Let $x = h\nu/kT$:

$$U = \int_0^\infty u\,d\nu = \frac{8\pi k^4T^4}{h^3c^3}\int_0^\infty\frac{x^3}{e^x-1}dx$$

The integral equals $\pi^4/15$, so

$$U = aT^4, \qquad a = \frac{8\pi^5k^4}{15h^3c^3} = 7.566\times10^{-16}\ \text{J m}^{-3}\text{K}^{-4}$$

The power leaving a hole per unit area is $cU/4$, so $\sigma = ac/4 = 5.670\times10^{-8}$ W m⁻² K⁻⁴.

### Maximising gives Wien's displacement law

Write $x = hc/\lambda kT$. Then $u(\lambda)\propto x^5/(e^x-1)$. Setting the derivative to zero:

$$5(e^x-1) - xe^x = 0 \quad\Rightarrow\quad x = 5(1-e^{-x})$$

Solving numerically, $x = 4.965$. Therefore

$$\lambda_{max}T = \frac{hc}{4.965\,k} = 2.898\times10^{-3}\ \text{m K}$$

```python
import numpy as np
from scipy.optimize import brentq
from scipy.integrate import quad
from scipy.constants import h, c, k

x = brentq(lambda x: x - 5 * (1 - np.exp(-x)), 3, 6)
I, _ = quad(lambda t: t**3 / np.expm1(t) if t else 0.0, 0, 100)
print("root x        =", round(x, 4))
print("b = hc/(x k)  =", f"{h*c/(x*k):.4e} m K")
print("integral      =", round(I, 6), " pi^4/15 =", round(np.pi**4/15, 6))
```

```text
root x        = 4.9651
b = hc/(x k)  = 2.8978e-03 m K
integral      = 6.493939  pi^4/15 = 6.493939
```

---

## 5. Worked Examples

### Example 1: average energy at room temperature (300 K, $kT = 0.02585$ eV)

| $\nu$ | $h\nu$ | $h\nu/kT$ | $\langle E\rangle/kT$ |
| :--- | :--- | :--- | :--- |
| $10^{12}$ Hz | 0.00414 eV | 0.160 | 0.922 |
| $10^{14}$ Hz | 0.414 eV | 16.0 | $1.80\times10^{-6}$ |
| $6\times10^{14}$ Hz | 2.48 eV | 96.0 | $1.98\times10^{-40}$ |

The first mode behaves classically. The other two are frozen out.

### Example 2: why we never notice quanta in a pendulum

A 0.100 kg pendulum, length 1.00 m, amplitude 0.10 m.

1. Frequency: $\nu = \frac{1}{2\pi}\sqrt{g/l} = 0.498$ Hz.
2. Energy: $E = \frac12 m(g/l)A^2 = 4.9\times10^{-3}$ J.
3. Number of quanta: $n = E/h\nu = 1.5\times10^{31}$.

One quantum more or less is about 1 part in $10^{31}$, so the energy looks continuous.

### Example 3: oscillator levels

For $\nu = 1.00\times10^{14}$ Hz:

- Spacing $h\nu = 6.63\times10^{-20}$ J $= 0.414$ eV.
- Allowed: 0, 0.414, 0.827, 1.24 eV and so on.
- 0.60 eV is **not** allowed.

---

## 6. Planck and Einstein Compared

| | Planck (1900) | Einstein (1905) |
| :--- | :--- | :--- |
| What is quantised | Energy exchange of the wall oscillators | The radiation field itself |
| Motivation | Blackbody spectrum | Photoelectric effect |
| Name of quantum | Energy element | Light quantum (photon) |

---

## 7. Common Mistakes

- **Using $\langle E\rangle = h\nu$.** The average is $h\nu/(e^{h\nu/kT}-1)$.
- **Forgetting the $-1$** in the denominator, which gives Wien's law, not Planck's.
- **Mixing $\nu^3$ and $\lambda^5$.** $u(\nu)\propto\nu^3$, $u(\lambda)\propto\lambda^{-5}$.
- **Thinking $h\to0$ is impossible to test.** Setting $h\to0$ in Planck's law gives back Rayleigh-Jeans.

---

## Exam notes

**Memorise**

- $E_n = nh\nu$
- $\langle E\rangle = h\nu/(e^{h\nu/kT}-1)$
- Both forms of Planck's law
- Limits: Rayleigh-Jeans (low $\nu$), Wien (high $\nu$)

**Likely questions**

1. **State Planck's hypothesis.**
   - An oscillator of frequency $\nu$ has energies $nh\nu$ and exchanges energy only in units $h\nu$.

2. **Derive the average energy.**
   - Boltzmann-weighted sum over $n$, using the geometric series and its derivative (section 2).

3. **Show that Planck's law reduces to Rayleigh-Jeans.**
   - Expand $e^{h\nu/kT}\approx1+h\nu/kT$ for $h\nu\ll kT$.

4. **How does Planck's law remove the catastrophe?**
   - The exponential in the denominator grows faster than $\nu^3$, so $u\to0$ at high frequency.
