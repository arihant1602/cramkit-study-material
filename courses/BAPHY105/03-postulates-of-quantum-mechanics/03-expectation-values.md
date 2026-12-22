---
title: "Expectation Values and Uncertainty of Observables"
summary: "Average values and standard deviations of observables for matrix and wave function states, with Ehrenfest relations and worked calculations."
---

# Expectation Values and Uncertainty of Observables

A single measurement gives a random eigenvalue. Over many identically prepared systems the results have a definite **mean**: the **expectation value**.

$$\langle A\rangle = \langle\psi\rvert A\lvert\psi\rangle$$

---

## 1. Why the Formula Works

Expand $\lvert\psi\rangle = \sum_nc_n\lvert a_n\rangle$:

$$\langle\psi\rvert A\lvert\psi\rangle = \sum_{m,n}c_m^*c_n\,a_n\langle a_m\mid a_n\rangle = \sum_n a_n|c_n|^2$$

That is exactly (value) times (probability), summed.

For wave functions:

$$\langle A\rangle = \int\psi^*\,\hat A\,\psi\,dx$$

The operator goes **between** $\psi^*$ and $\psi$. For $\hat p$ the order matters.

> [!NOTE]
> The expectation value need not be a possible result. A spin measurement gives only $\pm\hbar/2$, but the average can be 0.

---

## 2. Variance and Uncertainty

$$(\Delta A)^2 = \langle(A-\langle A\rangle)^2\rangle = \langle A^2\rangle-\langle A\rangle^2$$

- $\Delta A = 0$ exactly when $\psi$ is an eigenstate of $A$.
- Two observables obey $\Delta A\,\Delta B\ge\frac12|\langle[A,B]\rangle|$ (Module 2).

### Properties

- Linear: $\langle aA+bB\rangle = a\langle A\rangle+b\langle B\rangle$.
- Hermitian $A$ gives real $\langle A\rangle$.
- In general $\langle A^2\rangle\ne\langle A\rangle^2$.

---

## 3. Change With Time

From the Schrödinger equation, for an operator without explicit time dependence:

$$\frac{d\langle A\rangle}{dt} = \frac{1}{i\hbar}\langle[A,H]\rangle$$

**Derivation:** differentiate $\langle\psi\rvert A\lvert\psi\rangle$ using $\partial_t\lvert\psi\rangle = H\lvert\psi\rangle/i\hbar$ and its conjugate.

Applied to $x$ and $p$ (**Ehrenfest theorem**):

$$\frac{d\langle x\rangle}{dt} = \frac{\langle p\rangle}{m},\qquad\frac{d\langle p\rangle}{dt} = -\left\langle\frac{dV}{dx}\right\rangle$$

Averages obey laws that look like Newton's. If $[A,H] = 0$, $\langle A\rangle$ is conserved.

---

## 4. Worked Example 1: Qubit

$\lvert\psi\rangle = 0.6\lvert0\rangle+0.8\lvert1\rangle$.

| Quantity | Working | Value |
| :--- | :--- | :--- |
| $\langle Z\rangle$ | $0.36-0.64$ | $-0.28$ |
| $\langle X\rangle$ | $2(0.6)(0.8)$ | $0.96$ |
| $\langle Y\rangle$ | amplitudes are real | $0$ |
| $\Delta Z$ | $\sqrt{1-0.28^2}$ | $0.96$ |

Since $Z^2 = I$, $\Delta Z = \sqrt{1-\langle Z\rangle^2}$. Also $0.28^2+0.96^2 = 1$, as for any pure qubit state.

## 5. Worked Example 2: Energy of a Superposition

$\lvert\psi\rangle = \sqrt{0.3}\,\lvert E_1\rangle+\sqrt{0.7}\,\lvert E_2\rangle$ with $E_1 = 2$ eV, $E_2 = 5$ eV.

- $\langle E\rangle = 0.3(2)+0.7(5) = 4.1$ eV.
- $\langle E^2\rangle = 0.3(4)+0.7(25) = 18.7$ eV².
- $\Delta E = \sqrt{18.7-16.81} = 1.37$ eV.

## 6. Worked Example 3: Ground State of a Box

$\psi = \sqrt{2/L}\sin(\pi x/L)$.

- $\langle x\rangle = L/2$.
- $\langle x^2\rangle = L^2\left(\dfrac13-\dfrac{1}{2\pi^2}\right) = 0.2827L^2$.
- $\langle p\rangle = 0$ (real wave function).
- $\langle p^2\rangle = 2mE_1 = (\pi\hbar/L)^2$.
- $\Delta x = L\sqrt{0.2827-0.25} = 0.181L$, $\Delta p = \pi\hbar/L$.
- $\Delta x\,\Delta p = 0.568\hbar\ge0.5\hbar$.

```python
import numpy as np
from scipy.integrate import quad

L = 1.0
psi  = lambda x: np.sqrt(2/L) * np.sin(np.pi*x/L)
dpsi = lambda x: np.sqrt(2/L) * np.pi/L * np.cos(np.pi*x/L)
x1 = quad(lambda x: x*psi(x)**2, 0, L)[0]
x2 = quad(lambda x: x*x*psi(x)**2, 0, L)[0]
p2 = quad(lambda x: dpsi(x)**2, 0, L)[0]          # in units of hbar^2
dx, dp = np.sqrt(x2 - x1**2), np.sqrt(p2)
print("<x> =", round(x1, 4), " <x^2> =", round(x2, 4))
print("dx =", round(dx, 4), " dp/hbar =", round(dp, 4), " product/hbar =", round(dx*dp, 4))

q = np.array([0.6, 0.8])
X, Z = np.array([[0, 1], [1, 0]]), np.diag([1, -1])
print("<X> =", round(float(q @ X @ q), 4), " <Z> =", round(float(q @ Z @ q), 4))
p, E = np.array([0.3, 0.7]), np.array([2, 5])
print("<E> =", round(float(p @ E), 4), " dE =", round(float(np.sqrt(p @ E**2 - (p @ E)**2)), 4))
```

```text
<x> = 0.5  <x^2> = 0.2827
dx = 0.1808  dp/hbar = 3.1416  product/hbar = 0.5679
<X> = 0.96  <Z> = -0.28
<E> = 4.1  dE = 1.3748
```

---

## Further Worked Problems

### Bloch vector from expectation values

$\lvert\psi\rangle = \cos30^\circ\lvert0\rangle+e^{i\pi/4}\sin30^\circ\lvert1\rangle$.

| Operator | Formula | Value |
| :--- | :--- | :--- |
| $\langle X\rangle$ | $\sin60^\circ\cos45^\circ$ | 0.612 |
| $\langle Y\rangle$ | $\sin60^\circ\sin45^\circ$ | 0.612 |
| $\langle Z\rangle$ | $\cos60^\circ$ | 0.500 |

The squares add to $0.375+0.375+0.25 = 1$. For the spin, multiply each by $\hbar/2$.

---

## 7. Common Mistakes

- **Writing $\int\hat p|\psi|^2dx$** instead of $\int\psi^*\hat p\psi\,dx$.
- **$\langle x^2\rangle = \langle x\rangle^2$.** Their difference is the variance.
- **Expecting $\langle A\rangle$ to be a possible outcome.**
- **Forgetting the conjugate** on $\psi^*$ for complex states.

---

## Exam notes

**Memorise**

- $\langle A\rangle = \langle\psi\rvert A\lvert\psi\rangle$
- $\Delta A = \sqrt{\langle A^2\rangle-\langle A\rangle^2}$
- Ehrenfest relations

**Likely questions**

1. **Define expectation value.**
   - The mean of measurement results over many identically prepared systems.

2. **When is $\Delta A = 0$?**
   - When the state is an eigenstate of $A$.

3. **Why is $\langle p\rangle = 0$ for a real bound wave function?**
   - $\int\psi\,\psi'dx = [\psi^2/2] = 0$.

4. **Is $\langle A\rangle$ real?**
   - Yes for Hermitian $A$.
