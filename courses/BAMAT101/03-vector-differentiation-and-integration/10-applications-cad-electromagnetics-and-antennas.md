---
title: "Applications: Electromagnetic Simulation and Antenna Design"
summary: "How gradient, divergence, curl and vector integrals express Maxwell equations used in CAD and antenna analysis."
---

# Applications: Electromagnetic Simulation and Antenna Design

## 1. Maxwell equations (SI units, in a material-free region)

| Law | Differential form | Integral form |
| :--- | :--- | :--- |
| Gauss (electric) | $\nabla\cdot\mathbf E=\rho/\varepsilon_0$ | $\oiint\mathbf E\cdot\hat{\mathbf n}\,dS=Q/\varepsilon_0$ |
| Gauss (magnetic) | $\nabla\cdot\mathbf B=0$ | $\oiint\mathbf B\cdot\hat{\mathbf n}\,dS=0$ |
| Faraday | $\nabla\times\mathbf E=-\dfrac{\partial\mathbf B}{\partial t}$ | $\oint\mathbf E\cdot d\mathbf r=-\dfrac{d}{dt}\iint\mathbf B\cdot\hat{\mathbf n}\,dS$ (fixed surface) |
| Ampere, Maxwell | $\nabla\times\mathbf B=\mu_0\mathbf J+\mu_0\varepsilon_0\dfrac{\partial\mathbf E}{\partial t}$ | $\oint\mathbf B\cdot d\mathbf r=\mu_0 I+\mu_0\varepsilon_0\dfrac{d}{dt}\iint\mathbf E\cdot\hat{\mathbf n}\,dS$ |

The **Gauss** theorem links the first column to the second for divergence laws; **Stokes** does so for curl laws.

## 2. Potentials

- $\mathbf B=\nabla\times\mathbf A$ since $\nabla\cdot\mathbf B=0$.
- Static case: $\mathbf E=-\nabla V$, giving Poisson's equation $\nabla^2V=-\rho/\varepsilon_0$.

CAD solvers discretise the geometry into a mesh and solve for $V$ or $\mathbf A$, then differentiate to get fields.

## 3. Antennas

- Power flows with the **Poynting vector** $\mathbf S=\dfrac1{\mu_0}\mathbf E\times\mathbf B$.
- Radiated power is the flux of $\mathbf S$ through a closed surface around the antenna.
- A current loop's induced voltage is a line integral of $\mathbf E$.

## 4. Worked examples

### Example 1: field of a potential

$V=x^2y-z$ (volts, metres). Find $\mathbf E$ at $(1,2,0)$.

1. $\mathbf E=-\nabla V=(-2xy,\;-x^2,\;1)$.
2. At $(1,2,0)$: $(-4,-1,1)$ V/m.

### Example 2: charge density

For $\mathbf E=(x^2,y^2,z^2)$ V/m, find $\rho$ and the total charge in the unit cube.

1. $\rho=\varepsilon_0\nabla\cdot\mathbf E=2\varepsilon_0(x+y+z)$.
2. $Q=2\varepsilon_0\iiint(x+y+z)\,dV=2\varepsilon_0\cdot\dfrac32=3\varepsilon_0$.
3. Check by flux: faces $x=1$, $y=1$, $z=1$ each give $1$, the others $0$. Flux $=3=Q/\varepsilon_0$. **Verified.**

### Example 3: point charge

$\mathbf E=\dfrac{q}{4\pi\varepsilon_0}\dfrac{\mathbf r}{r^3}$. Flux through a sphere of radius $a$.

1. On the sphere $\mathbf E\cdot\hat{\mathbf n}=\dfrac{q}{4\pi\varepsilon_0a^2}$, constant.
2. Times area $4\pi a^2$ gives $q/\varepsilon_0$, independent of $a$.
3. $\nabla\cdot\mathbf E=0$ away from the origin, but the theorem cannot be applied to the ball because $\mathbf E$ is singular at the centre.

### Example 4: field of a long wire

Outside a wire, $\mathbf B=\dfrac{\mu_0I}{2\pi}\left(\dfrac{-y}{x^2+y^2},\dfrac{x}{x^2+y^2},0\right)$.

1. On the circle radius $a$: $\mathbf r=a(\cos t,\sin t,0)$.
2. $\mathbf B\cdot\mathbf r'=\dfrac{\mu_0I}{2\pi}$.
3. $\oint\mathbf B\cdot d\mathbf r=\mu_0I$. This is Ampere's law.

### Example 5: induced voltage in a loop antenna

A circular loop of radius $a$ in the $xy$ plane, uniform field $\mathbf B=B_0\sin\omega t\,\mathbf k$.

1. Flux $=\pi a^2B_0\sin\omega t$.
2. Induced emf $=-\dfrac{d}{dt}$ flux $=-\pi a^2B_0\,\omega\cos\omega t$.
3. Amplitude grows with loop area and frequency.

For $a=0.1$ m, $B_0=10^{-6}$ T, $f=100$ MHz: amplitude $=\pi(0.01)(10^{-6})(2\pi\times10^8)\approx19.74$ V.

```python
import numpy as np

a, B0, f = 0.1, 1e-6, 100e6
print(round(np.pi * a**2 * B0 * 2*np.pi*f, 3))
```

```text
19.739
```

This assumes the field is uniform over the loop, valid when the loop is much smaller than the wavelength (here 3 m).

## 5. Common mistakes

- Dropping the minus sign in $\mathbf E=-\nabla V$ or in Faraday's law.
- Using Gauss theorem across a singular point.
- Confusing $\mathbf B$ flux (always zero over closed surfaces) with flux through an open loop surface.

## Continuity of charge

Taking the divergence of the Ampere, Maxwell law and using $\nabla\cdot(\nabla\times\mathbf B)=0$ with Gauss law gives

$$\nabla\cdot\mathbf J+\frac{\partial\rho}{\partial t}=0$$

Charge leaving a volume ($\oiint\mathbf J\cdot\hat{\mathbf n}\,dS$) equals the rate at which the charge inside falls. This is the divergence theorem at work, and solvers use it to check their results.

## Practice set with full solutions

**P1.** $V=x^2+y^2+z^2$. Find $\mathbf E$ and $\rho$.

1. $\mathbf E=-\nabla V=-2\mathbf r$.
2. $\rho=\varepsilon_0\nabla\cdot\mathbf E=-6\varepsilon_0$.

**P2.** Is $\mathbf B=(x,y,-2z)$ a possible magnetic field?

1. $\nabla\cdot\mathbf B=1+1-2=0$, so yes as far as Gauss's law for magnetism goes.

**P3.** $\mathbf B=\nabla\times\mathbf A$ with $\mathbf A=(0,0,xy)$. Find $\mathbf B$.

1. $\mathbf B=(\partial_y(xy),\,-\partial_x(xy),\,0)=(x,-y,0)$.

**P4.** A current density $\mathbf J=(0,0,J_0)$ passes a disc of radius $a$. Find $\oint\mathbf B\cdot d\mathbf r$ on its edge (static case).

1. $I=J_0\pi a^2$.
2. The line integral is $\mu_0J_0\pi a^2$.
3. By symmetry $B=\mu_0J_0a/2$ on the edge.

## A longer exam question

A charge density $\rho=\rho_0$ fills a ball of radius $a$. Find $E$ inside and outside.

1. By symmetry $\mathbf E$ is radial with size $E(r)$.
2. Gauss: $E\cdot4\pi r^2=Q_{enc}/\varepsilon_0$.
3. Inside: $Q_{enc}=\rho_0\dfrac{4\pi r^3}{3}$, so $E=\dfrac{\rho_0r}{3\varepsilon_0}$.
4. Outside: $Q_{enc}=\rho_0\dfrac{4\pi a^3}{3}$, so $E=\dfrac{\rho_0a^3}{3\varepsilon_0r^2}$.
5. The two agree at $r=a$.
6. Check inside: $\nabla\cdot\left(\dfrac{\rho_0}{3\varepsilon_0}\mathbf r\right)=\dfrac{\rho_0}{\varepsilon_0}$.

## Exam notes

**Memorise**

- Four laws and which theorem converts each.

**Likely questions**

1. **Why does $\nabla\cdot\mathbf B=0$ allow a vector potential?** A divergence free field on such a region is a curl.
2. **Radiated power in terms of fields.** $\oiint\mathbf S\cdot\hat{\mathbf n}\,dS$.
3. **Which operator gives $\mathbf E$ from $V$?** The negative gradient.
