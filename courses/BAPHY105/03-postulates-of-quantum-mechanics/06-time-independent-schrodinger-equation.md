---
title: "Time-Independent Schrodinger Equation"
summary: "Separation of variables, stationary states, boundary conditions, the general solution method and solutions for constant potentials."
---

# Time-Independent Schrodinger Equation

If the potential does not depend on time, the space and time parts of $\Psi$ separate. The space part obeys the **time-independent Schrödinger equation (TISE)**:

$$\boxed{-\frac{\hbar^2}{2m}\frac{d^2\psi}{dx^2}+V(x)\psi = E\psi}\qquad\text{that is}\qquad\hat H\psi = E\psi$$

It is an **eigenvalue equation**: allowed energies are eigenvalues of $H$.

---

## 1. Separation of Variables

1. Try $\Psi(x,t) = \psi(x)\,T(t)$ in the TDSE:
$$i\hbar\,\psi\frac{dT}{dt} = -\frac{\hbar^2}{2m}T\frac{d^2\psi}{dx^2}+V\psi T$$
2. Divide by $\psi T$:
$$\frac{i\hbar}{T}\frac{dT}{dt} = -\frac{\hbar^2}{2m\psi}\frac{d^2\psi}{dx^2}+V(x)$$
3. The left side depends only on $t$, the right only on $x$. So both equal a constant $E$.
4. Time equation: $i\hbar\,dT/dt = ET$, giving $T = e^{-iEt/\hbar}$.
5. Space equation: the TISE above.

$$\Psi(x,t) = \psi(x)e^{-iEt/\hbar}$$

---

## 2. Stationary States

For such a solution $|\Psi|^2 = |\psi|^2$: **independent of time**. All expectation values are constant, and $\Delta E = 0$.

The general solution is a superposition:

$$\Psi(x,t) = \sum_nc_n\psi_n(x)e^{-iE_nt/\hbar},\qquad c_n = \int\psi_n^*(x)\Psi(x,0)\,dx$$

A superposition of different energies is **not** stationary.

| | TDSE | TISE |
| :--- | :--- | :--- |
| Unknown | $\Psi(x,t)$ | $\psi(x)$ and $E$ |
| Requires static $V$ | No | Yes |
| Order | 1st in $t$, 2nd in $x$ | 2nd in $x$ |
| Gives | full time evolution | energy levels |

---

## 3. Solving in Regions of Constant $V$

Rewrite: $\psi'' = -\dfrac{2m(E-V)}{\hbar^2}\psi$.

| Case | Define | Solution | Behaviour |
| :--- | :--- | :--- | :--- |
| $E>V$ | $k = \sqrt{2m(E-V)}/\hbar$ | $Ae^{ikx}+Be^{-ikx}$ or $C\sin kx+D\cos kx$ | oscillates |
| $E<V$ | $\kappa = \sqrt{2m(V-E)}/\hbar$ | $Ae^{\kappa x}+Be^{-\kappa x}$ | exponential |

### Recipe

1. Split the line into regions.
2. Write the solution in each.
3. Discard parts that blow up.
4. Match $\psi$ and $\psi'$ at boundaries (only $\psi = 0$ at an infinite wall).
5. Normalise.

For **bound states** the conditions can only be met at certain energies: **quantisation**. For **unbound** (scattering) states any $E$ is allowed.

---

## 4. Three Dimensions

$$-\frac{\hbar^2}{2m}\left(\frac{\partial^2}{\partial x^2}+\frac{\partial^2}{\partial y^2}+\frac{\partial^2}{\partial z^2}\right)\psi+V\psi = E\psi$$

---

## 5. Worked Examples

### Example 1: free particle

$V = 0$: $\psi = Ae^{ikx}$ with $E = \hbar^2k^2/2m$, any $E\ge0$. The values $\pm k$ give the same energy (degeneracy 2).

### Example 2: find $V$ from $\psi$

Given the ground state $\psi = Ae^{-x^2/2a^2}$ with $V(0) = 0$.

1. $\psi'' = \left(\dfrac{x^2}{a^4}-\dfrac{1}{a^2}\right)\psi$.
2. TISE: $V = E+\dfrac{\hbar^2}{2m}\dfrac{\psi''}{\psi} = E-\dfrac{\hbar^2}{2ma^2}+\dfrac{\hbar^2x^2}{2ma^4}$.
3. $V(0) = 0$ gives $E = \hbar^2/2ma^2$ and $V = \hbar^2x^2/2ma^4$.

This is the harmonic oscillator, with $E = \hbar\omega/2$ for $\omega = \hbar/ma^2$.

### Example 3: numerical solution

Replace the second derivative by $(\psi_{i+1}-2\psi_i+\psi_{i-1})/\Delta x^2$. The TISE becomes a matrix eigenvalue problem. Units $\hbar = m = 1$, box of width 1 where exact energies are $n^2\pi^2/2$.

```python
import numpy as np
from scipy.linalg import eigh_tridiagonal

N, L = 2000, 1.0
dx = L / (N + 1)
diag = np.full(N, 1.0 / dx**2)            # -(1/2) d2/dx2 on the diagonal
off = np.full(N - 1, -0.5 / dx**2)
E, psi = eigh_tridiagonal(diag, off, select="i", select_range=(0, 3))

for n, value in enumerate(E, start=1):
    print(f"n = {n}: numerical {value:9.4f}   exact {n*n*np.pi**2/2:9.4f}")
```

```text
n = 1: numerical    4.9348   exact    4.9348
n = 2: numerical   19.7392   exact   19.7392
n = 3: numerical   44.4131   exact   44.4132
n = 4: numerical   78.9566   exact   78.9568
```

---

## Further Worked Problems

### A particle meeting a constant potential

An electron has $E = 5.0$ eV in a region where $V = 3.0$ eV.

1. $E-V = 2.0$ eV, so the solution oscillates.
2. $k = \sqrt{2m_e(E-V)}/\hbar = 7.25\times10^{9}$ m⁻¹.
3. Wavelength $2\pi/k = 0.867$ nm.

If instead $V = 7.0$ eV, then $V-E = 2.0$ eV and the solution is $e^{-\kappa x}$ with $\kappa$ equal to the same number, $7.25\times10^{9}$ m⁻¹.

---

## 6. Common Mistakes

- **Using the TISE when $V$ depends on time.**
- **Thinking stationary means $\Psi$ is constant.** Its phase rotates; only $|\Psi|^2$ is constant.
- **Using $k$ (imaginary) when $E<V$** without switching to $\kappa$.
- **Requiring $\psi'$ continuous at an infinite wall.**

---

## Exam notes

**Memorise**

- TISE, and $\Psi = \psi e^{-iEt/\hbar}$
- $k$ and $\kappa$ definitions
- Boundary conditions

**Likely questions**

1. **Derive the TISE from the TDSE.**
   - Separation of variables, section 1.

2. **What is a stationary state?**
   - An energy eigenstate, whose probability density does not change with time.

3. **When is energy quantised?**
   - For bound states, where the boundary conditions restrict $E$.

4. **Is a sum of two stationary states stationary?**
   - Only if they have the same energy.
