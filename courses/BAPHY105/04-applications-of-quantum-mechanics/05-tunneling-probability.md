---
title: "Tunneling Probability for a Rectangular Barrier"
summary: "Exact derivation of the transmission coefficient, the thick barrier approximation and when it may be used, resonances and numerical checks."
---

# Tunneling Probability for a Rectangular Barrier

The **transmission coefficient** $T$ is the fraction of incident particles that get through; $R = 1-T$ is reflected.

Barrier: $V = V_0$ for $0<x<a$, zero elsewhere. Take $E<V_0$.

$$k = \frac{\sqrt{2mE}}{\hbar},\qquad\kappa = \frac{\sqrt{2m(V_0-E)}}{\hbar}$$

---

## 1. Exact Derivation

$$\psi_I = e^{ikx}+Be^{-ikx},\quad\psi_{II} = Ce^{\kappa x}+De^{-\kappa x},\quad\psi_{III} = Fe^{ik(x-a)}$$

The incident amplitude is 1. Writing $e^{ik(x-a)}$ only changes the phase of $F$.

### Boundary conditions

| At | $\psi$ continuous | $\psi'$ continuous |
| :--- | :--- | :--- |
| $x = 0$ | (1) $1+B = C+D$ | (2) $ik(1-B) = \kappa(C-D)$ |
| $x = a$ | (3) $Ce^{\kappa a}+De^{-\kappa a} = F$ | (4) $\kappa(Ce^{\kappa a}-De^{-\kappa a}) = ikF$ |

### Solve at $x = a$

From (3) and (4):

$$C = \frac F2\left(1+\frac{ik}{\kappa}\right)e^{-\kappa a},\qquad D = \frac F2\left(1-\frac{ik}{\kappa}\right)e^{\kappa a}$$

### Eliminate $B$

Multiply (1) by $ik$ and add (2):

$$2ik = (ik+\kappa)C+(ik-\kappa)D$$

### Substitute

$$2ik = \frac F2\left[\frac{(\kappa+ik)^2}{\kappa}e^{-\kappa a}-\frac{(\kappa-ik)^2}{\kappa}e^{\kappa a}\right]$$

Expand $(\kappa\pm ik)^2 = \kappa^2-k^2\pm2ik\kappa$:

$$4ik\kappa = F\left[(\kappa^2-k^2)(e^{-\kappa a}-e^{\kappa a})+2ik\kappa(e^{\kappa a}+e^{-\kappa a})\right]$$

Use $2\sinh u = e^u-e^{-u}$ and $2\cosh u = e^u+e^{-u}$:

$$F = \frac{1}{\cosh\kappa a+i\,\dfrac{\kappa^2-k^2}{2k\kappa}\sinh\kappa a}$$

### Take the modulus squared

Since $k$ is the same on both sides, $T = |F|^2$:

$$\frac1T = \cosh^2\kappa a+\left(\frac{\kappa^2-k^2}{2k\kappa}\right)^2\sinh^2\kappa a$$

Use $\cosh^2 = 1+\sinh^2$:

$$\frac1T = 1+\left[\frac{(\kappa^2-k^2)^2+4k^2\kappa^2}{4k^2\kappa^2}\right]\sinh^2\kappa a = 1+\frac{(\kappa^2+k^2)^2}{4k^2\kappa^2}\sinh^2\kappa a$$

Finally $\kappa^2+k^2\propto V_0$ and $k^2\kappa^2\propto E(V_0-E)$:

$$\boxed{T = \left[1+\frac{V_0^2\sinh^2\kappa a}{4E(V_0-E)}\right]^{-1}}\qquad\text{(exact)}$$

---

## 2. Thick Barrier Approximation

If $\kappa a\gg1$, then $\sinh\kappa a\approx e^{\kappa a}/2$ and the 1 can be dropped:

$$\boxed{T\approx16\frac{E}{V_0}\left(1-\frac{E}{V_0}\right)e^{-2\kappa a}}\qquad\text{(approximate)}$$

A rougher order-of-magnitude estimate is $T\approx e^{-2\kappa a}$.

> [!WARNING]
> The second and third formulas are **approximations**. Use them only when $\kappa a$ is large (about 3 or more). For thin barriers use the exact one. The rough estimate $e^{-2\kappa a}$ misses the prefactor, which can be as large as 4.

---

## 3. Above the Barrier

For $E>V_0$, replace $\kappa$ by $ik'$ with $k' = \sqrt{2m(E-V_0)}/\hbar$:

$$T = \left[1+\frac{V_0^2\sin^2k'a}{4E(E-V_0)}\right]^{-1}$$

- $T = 1$ when $k'a = n\pi$ (**resonant transmission**: half wavelengths fit in the barrier).
- Otherwise there is some reflection, even though the particle has enough energy.

---

## 4. Worked Examples

### Example 1: electron, $E = 3.0$ eV, $V_0 = 8.0$ eV

$\kappa = 1.146\times10^{10}$ m⁻¹ and $16\dfrac38\left(1-\dfrac38\right) = 3.75$.

| $a$ (nm) | $\kappa a$ | Exact $T$ | $3.75e^{-2\kappa a}$ | $e^{-2\kappa a}$ |
| :--- | :--- | :--- | :--- | :--- |
| 0.10 | 1.15 | 0.319 | 0.379 | 0.101 |
| 0.30 | 3.44 | $3.87\times10^{-3}$ | $3.88\times10^{-3}$ | $1.03\times10^{-3}$ |
| 0.50 | 5.73 | $3.97\times10^{-5}$ | $3.97\times10^{-5}$ | $1.06\times10^{-5}$ |
| 1.00 | 11.46 | $4.20\times10^{-10}$ | $4.20\times10^{-10}$ | $1.12\times10^{-10}$ |

### Example 2: proton instead of electron

Same energies, $a = 0.50$ nm: $\kappa a = 245$, so $T\approx10^{-213}$. Mass matters enormously.

### Example 3: resonance energies

Electron, $V_0 = 8.0$ eV, $a = 0.50$ nm: $T = 1$ at $E = V_0+n^2h^2/8ma^2$, that is 9.50 eV ($n = 1$) and 14.02 eV ($n = 2$).

---

## 5. Code: Formula and Transfer Matrix

The transfer matrix method splits any barrier into thin flat slices and matches $\psi$, $\psi'$ at each joint. It checks the formula and works for other shapes.

```python
import numpy as np
from scipy.constants import hbar, m_e, e

def exact_T(E, V0, a):
    E, V0 = E*e, V0*e
    kap = np.sqrt(2*m_e*(V0-E) + 0j) / hbar
    return float((1 / (1 + V0**2 * np.sinh(kap*a)**2 / (4*E*(V0-E)))).real)

def transfer_T(E, profile, a, n=400):
    """profile(u) gives V in eV for 0 <= u <= 1; zero potential outside"""
    dx = a / n
    k0 = np.sqrt(2*m_e*E*e) / hbar
    M = np.eye(2, dtype=complex)                  # propagates (psi, psi')
    for i in range(n):
        q = np.sqrt(2*m_e*(E - profile((i+0.5)/n))*e + 0j) / hbar
        M = np.array([[np.cos(q*dx), np.sin(q*dx)/q],
                      [-q*np.sin(q*dx), np.cos(q*dx)]]) @ M
    A = np.array([1j*k0, -1]) @ M                 # outgoing wave: psi' = i k0 psi
    r = -(A @ [1, 1j*k0]) / (A @ [1, -1j*k0])
    t = M[0] @ [1 + r, 1j*k0*(1 - r)]
    return float(abs(t)**2)

for a in (0.1e-9, 0.3e-9, 0.5e-9):
    approx = 3.75 * np.exp(-2*np.sqrt(2*m_e*5*e)/hbar*a)
    print(f"a={a*1e9} nm exact {exact_T(3,8,a):.5e} approx {approx:.5e} "
          f"matrix {transfer_T(3, lambda u: 8.0, a):.5e}")
print("triangular barrier :", f"{transfer_T(3, lambda u: 8*(1-abs(2*u-1)), 0.5e-9):.4e}")
print("parabolic barrier  :", f"{transfer_T(3, lambda u: 32*u*(1-u), 0.5e-9):.4e}")
print("resonance E=9.5041 :", round(transfer_T(9.5041, lambda u: 8.0, 0.5e-9), 5))
```

```text
a=0.1 nm exact 3.19490e-01 approx 3.79313e-01 matrix 3.19490e-01
a=0.3 nm exact 3.87386e-03 approx 3.88088e-03 matrix 3.87386e-03
a=0.5 nm exact 3.97058e-05 approx 3.97066e-05 matrix 3.97058e-05
triangular barrier : 1.2597e-02
parabolic barrier  : 1.6862e-03
resonance E=9.5041 : 1.0
```

Barriers with the same peak height and base width but thinner tops transmit far more.

---

## 6. Common Mistakes

- **Using the approximation for a thin barrier.**
- **Using $a$ in nm with $\kappa$ in m⁻¹.**
- **Forgetting the square:** $\sinh^2\kappa a$.
- **Using $e^{-\kappa a}$** instead of $e^{-2\kappa a}$: probability is amplitude squared.
- **Expecting $T = 1$ for every $E>V_0$.**

---

## Exam notes

**Memorise**

- Exact $T$ and the thick barrier form
- Four boundary conditions
- Resonance condition $k'a = n\pi$

**Likely questions**

1. **Set up the boundary conditions for a rectangular barrier.**
   - The table in section 1.

2. **Electron, $V_0-E = 5$ eV, $a = 0.5$ nm: order of $T$?**
   - $\kappa a = 5.73$, so $T$ is a few times $10^{-5}$.

3. **How does doubling the width change $T$ for a thick barrier?**
   - The exponential factor gets squared.

4. **What is $R$?**
   - $1-T$.
