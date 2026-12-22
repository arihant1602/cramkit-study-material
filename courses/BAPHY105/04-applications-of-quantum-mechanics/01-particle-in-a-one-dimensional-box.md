---
title: "Particle in a One-Dimensional Potential Well"
summary: "Full derivation of energy eigenvalues and normalised eigenfunctions for the infinite square well, with their properties and numericals."
---

# Particle in a One-Dimensional Potential Well

A particle trapped between two impenetrable walls. It is the simplest **bound** quantum system and shows where **quantised energy** comes from: only waves that **fit** in the box survive.

$$V(x) = \begin{cases}0 & 0<x<L\\\infty & \text{otherwise}\end{cases}$$

```text
   V = infinity                     V = infinity
        |                                |
        |                                |
        |            V = 0               |
        +--------------------------------+---> x
        0                                L
```

---

## 1. Solving the Schrödinger Equation

**Outside** the box $V = \infty$, so the particle cannot be there: $\psi = 0$.

**Inside**, with $V = 0$:

$$-\frac{\hbar^2}{2m}\frac{d^2\psi}{dx^2} = E\psi\quad\Rightarrow\quad\frac{d^2\psi}{dx^2}+k^2\psi = 0,\qquad k^2 = \frac{2mE}{\hbar^2}$$

General solution:

$$\psi(x) = A\sin kx+B\cos kx$$

### Boundary conditions

$\psi$ must be continuous, so it vanishes at both walls.

- $\psi(0) = 0$: $B = 0$.
- $\psi(L) = 0$: $A\sin kL = 0$. $A = 0$ would mean no particle, so $\sin kL = 0$:

$$k_n = \frac{n\pi}{L},\qquad n = 1, 2, 3 \text{ and so on}$$

$n = 0$ gives $\psi = 0$ everywhere (no particle). Negative $n$ only changes the sign of $\psi$ (same state).

### Energy eigenvalues

$$\boxed{E_n = \frac{\hbar^2k_n^2}{2m} = \frac{n^2\pi^2\hbar^2}{2mL^2} = \frac{n^2h^2}{8mL^2}}$$

### Normalisation

$$\int_0^L A^2\sin^2\frac{n\pi x}{L}dx = \frac{A^2}{2}\int_0^L\left(1-\cos\frac{2n\pi x}{L}\right)dx = \frac{A^2L}{2} = 1$$

$$\boxed{\psi_n(x) = \sqrt{\frac2L}\sin\frac{n\pi x}{L}}$$

With time dependence: $\Psi_n(x,t) = \psi_n(x)e^{-iE_nt/\hbar}$.

---

## 2. Pictures

Wave functions for $n = 1, 2, 3$ with $L = 1$:

```plot
y = sqrt(2)*sin(pi*x)
y = sqrt(2)*sin(2*pi*x)
y = sqrt(2)*sin(3*pi*x)
x: 0, 1
y: -1.6, 1.6
```

Probability densities $|\psi_n|^2$:

```plot
y = 2*sin(pi*x)^2
y = 2*sin(2*pi*x)^2
y = 2*sin(3*pi*x)^2
x: 0, 1
y: 0, 2.2
```

Energy ladder (spacing grows with $n$):

```text
   n = 4  ---------------  16 E1
   n = 3  ---------------   9 E1
   n = 2  ---------------   4 E1
   n = 1  ---------------     E1
          ===============   0  (not allowed)
```

---

## 3. Properties

| Property | Statement |
| :--- | :--- |
| Quantised | $E_n = n^2E_1$ |
| Zero-point energy | Lowest energy is $E_1>0$, as the uncertainty principle requires |
| Nodes | $\psi_n$ has $n-1$ nodes inside the box |
| Symmetry | Alternately even and odd about $x = L/2$ |
| Orthonormal | $\int_0^L\psi_m\psi_ndx = \delta_{mn}$ |
| Spacing | $E_{n+1}-E_n = (2n+1)E_1$ |
| Degeneracy | None in one dimension |
| Narrower box | Higher energies, $E\propto1/L^2$ |
| Large $n$ | Relative spacing $(2n+1)/n^2\to0$: classical limit |

> [!NOTE]
> If the box is placed from $-L/2$ to $L/2$, the energies are the same. The functions become $\sqrt{2/L}\cos(n\pi x/L)$ for odd $n$ and $\sqrt{2/L}\sin(n\pi x/L)$ for even $n$.

---

## 4. Expectation Values

| Quantity | Value |
| :--- | :--- |
| $\langle x\rangle$ | $L/2$ |
| $\langle x^2\rangle$ | $L^2\left(\dfrac13-\dfrac{1}{2n^2\pi^2}\right)$ |
| $\langle p\rangle$ | 0 |
| $\langle p^2\rangle$ | $(n\pi\hbar/L)^2$ |
| $\Delta x\,\Delta p$ | $\hbar\sqrt{\dfrac{n^2\pi^2}{12}-\dfrac12}$, which is $0.568\hbar$ for $n = 1$ |

---

## 5. Probability of Finding the Particle in a Range

$$P(a,b) = \frac2L\int_a^b\sin^2\frac{n\pi x}{L}dx = \frac{b-a}{L}-\frac{1}{2n\pi}\left[\sin\frac{2n\pi b}{L}-\sin\frac{2n\pi a}{L}\right]$$

---

## 6. Worked Examples

### Example 1: electron in a 1.00 nm box

$$E_1 = \frac{(6.626\times10^{-34})^2}{8(9.109\times10^{-31})(1.00\times10^{-9})^2} = 6.02\times10^{-20}\ \text{J} = 0.376\ \text{eV}$$

So $E_2 = 1.50$ eV and $E_3 = 3.38$ eV.

Photon emitted in $2\to1$: $\Delta E = 3E_1 = 1.128$ eV, $\lambda = hc/\Delta E = 1.10\ \mu$m.

Photon in $3\to1$: $\Delta E = 8E_1 = 3.01$ eV, $\lambda = 412$ nm.

### Example 2: find the width

An electron emits 25.0 nm light in the $3\to1$ transition.

$$\frac{hc}{\lambda} = \frac{8h^2}{8mL^2}\quad\Rightarrow\quad L^2 = \frac{h\lambda}{mc}$$

$L = \sqrt{h\lambda/m_ec} = 2.46\times10^{-10}$ m $= 0.246$ nm.

### Example 3: probability in the middle third, ground state

$$P = \frac13-\frac{1}{2\pi}\left[\sin\frac{4\pi}{3}-\sin\frac{2\pi}{3}\right] = \frac13+\frac{\sqrt3}{2\pi} = 0.609$$

The classical answer would be $0.333$. For the first quarter: $P = \frac14-\frac{1}{2\pi} = 0.0908$.

### Example 4: proton in a nucleus

A proton in a box of $L = 1.0\times10^{-14}$ m has $E_1 = 2.0$ MeV. Nuclear energies are indeed in MeV.

```python
import numpy as np
from scipy.constants import h, c, e, m_e
from scipy.integrate import quad

L = 1e-9
E = [n**2 * h**2 / (8 * m_e * L**2) for n in (1, 2, 3)]
print("E (eV):", [round(x / e, 4) for x in E])
print("2->1 wavelength (nm):", round(h * c / (E[1] - E[0]) * 1e9, 1))
print("3->1 wavelength (nm):", round(h * c / (E[2] - E[0]) * 1e9, 1))
print("width for 25 nm (3->1):", round(np.sqrt(h * 25e-9 / (m_e * c)) * 1e9, 4), "nm")

prob = lambda a, b, n: quad(lambda u: 2 * np.sin(n * np.pi * u)**2, a, b)[0]
print("middle third n=1:", round(prob(1/3, 2/3, 1), 4))
print("first quarter n=1, 2:", round(prob(0, .25, 1), 4), round(prob(0, .25, 2), 4))
```

```text
E (eV): [0.376, 1.5041, 3.3843]
2->1 wavelength (nm): 1099.1
3->1 wavelength (nm): 412.1
width for 25 nm (3->1): 0.2463 nm
middle third n=1: 0.609
first quarter n=1, 2: 0.0908 0.25
```

---

## 7. Common Mistakes

- **Including $n = 0$.**
- **Writing $E_n\propto n$.** It is $n^2$.
- **Using $h^2/8mL^2$ with $\hbar$.** Either $n^2h^2/8mL^2$ or $n^2\pi^2\hbar^2/2mL^2$.
- **Requiring $\psi'$ continuous at the walls.** It jumps there, because $V$ is infinite.
- **Forgetting to square** $\psi$ when finding probability.

---

## Exam notes

**Memorise**

- $\psi_n = \sqrt{2/L}\sin(n\pi x/L)$, $E_n = n^2h^2/8mL^2$
- The five derivation steps: equation, general solution, $\psi(0) = 0$, $\psi(L) = 0$, normalise

**Likely questions**

1. **Derive eigenvalues and eigenfunctions.**
   - Section 1.

2. **Why can the energy not be zero?**
   - $E = 0$ gives $\psi = 0$; also confinement forces a momentum spread.

3. **Where is the particle most likely to be for $n = 2$?**
   - At $L/4$ and $3L/4$. Zero probability density at $L/2$.

4. **What happens to the levels if $L$ is doubled?**
   - Each energy becomes one quarter.
