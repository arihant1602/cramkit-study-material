---
title: "The Wave Function"
summary: "Born's probability meaning of the wave function, the conditions it must satisfy, normalisation, probabilities, expectation values and the uncertainty principle."
---

# The Wave Function

In quantum mechanics the full description of a particle is a complex function $\Psi(x,t)$ called the **wave function**. It does not say where the particle is. It says how likely each result of a measurement is.

**Born rule:**

$$P(a \le x \le b) = \int_a^b |\Psi(x,t)|^2\,dx$$

- $\Psi$ is the **probability amplitude**. It can be negative or complex.
- $|\Psi|^2 = \Psi^*\Psi$ is the **probability density**. It is real and never negative.
- In one dimension $\Psi$ has units of $\text{m}^{-1/2}$; in three dimensions $\text{m}^{-3/2}$.

---

## 1. Conditions for an Acceptable Wave Function

| Condition | Reason |
| :--- | :--- |
| Single valued | A point cannot have two probability densities |
| Finite | Probability in any small region must be finite |
| Continuous | A jump would make the kinetic energy infinite |
| First derivative continuous | Required by the Schrödinger equation where the potential is finite |
| Square integrable | Total probability must be 1 |

The derivative may jump only where the potential is **infinite** (as at the walls of an infinite well).

### Normalisation

$$\int_{-\infty}^{\infty}|\Psi|^2\,dx = 1$$

Multiplying $\Psi$ by a constant phase $e^{i\alpha}$ changes no probability, so it describes the same state.

---

## 2. Superposition

If $\Psi_1$ and $\Psi_2$ are possible states, so is

$$\Psi = c_1\Psi_1 + c_2\Psi_2$$

(then normalise). Because probability is $|\Psi|^2$, the cross term produces **interference**:

$$|\Psi|^2 = |c_1\Psi_1|^2 + |c_2\Psi_2|^2 + 2\,\text{Re}(c_1^*c_2\Psi_1^*\Psi_2)$$

---

## 3. Expectation Values

The **average** of many measurements on identically prepared systems:

$$\langle x\rangle = \int\Psi^*\,x\,\Psi\,dx \qquad \langle p\rangle = \int\Psi^*\left(-i\hbar\frac{\partial}{\partial x}\right)\Psi\,dx$$

The **uncertainty** (standard deviation):

$$\Delta x = \sqrt{\langle x^2\rangle - \langle x\rangle^2}$$

---

## 4. Uncertainty Principle

A short wave packet needs a wide spread of wavelengths, so a sharp position means a vague momentum.

$$\Delta x\,\Delta p \ge \frac{\hbar}{2} \qquad \Delta E\,\Delta t \ge \frac{\hbar}{2}$$

This is a property of the **state itself**, not of clumsy instruments. The general derivation is in Module 2.

---

## 5. Worked Examples

### Example 1: normalise a parabola

$\psi(x) = Ax(L-x)$ for $0\le x\le L$, zero elsewhere.

$$\int_0^L A^2x^2(L-x)^2\,dx = A^2L^5\int_0^1u^2(1-u)^2du = \frac{A^2L^5}{30} = 1$$

$$A = \sqrt{\frac{30}{L^5}}$$

Probability of finding it in $0\le x\le L/4$:

$$P = 30\int_0^{1/4}(u^2 - 2u^3 + u^4)\,du = 30\left(\frac{1}{192} - \frac{1}{512} + \frac{1}{5120}\right) = \frac{53}{512} = 0.104$$

By symmetry $\langle x\rangle = L/2$.

### Example 2: exponential state

$\psi(x) = Ae^{-\lvert x\rvert/a}$.

1. Normalise: $2A^2\int_0^\infty e^{-2x/a}dx = A^2a = 1$, so $A = 1/\sqrt a$.
2. Probability within $\pm a$: $\dfrac{2}{a}\int_0^ae^{-2x/a}dx = 1 - e^{-2} = 0.865$.
3. $\langle x\rangle = 0$ by symmetry.
4. $\langle x^2\rangle = \dfrac{2}{a}\int_0^\infty x^2e^{-2x/a}dx = \dfrac{a^2}{2}$, so $\Delta x = a/\sqrt2$.

The slope of this $\psi$ jumps at $x = 0$, which is allowed only if the potential is infinite there (a delta function potential).

### Example 3: minimum energy from uncertainty

An electron confined to $\Delta x = 0.100$ nm.

1. $\Delta p \ge \hbar/2\Delta x = 5.27\times10^{-25}$ kg m/s.
2. $K \approx (\Delta p)^2/2m_e = 0.952$ eV.

A confined particle cannot be at rest.

### Numerical check

```python
import numpy as np
from scipy.integrate import quad

L = 1.0
psi = lambda x: np.sqrt(30 / L**5) * x * (L - x)
print("norm           ", round(quad(lambda x: psi(x)**2, 0, L)[0], 6))
print("P(0 to L/4)    ", round(quad(lambda x: psi(x)**2, 0, L/4)[0], 6), " 53/512 =", round(53/512, 6))
x1 = quad(lambda x: x * psi(x)**2, 0, L)[0]
x2 = quad(lambda x: x*x * psi(x)**2, 0, L)[0]
dx = np.sqrt(x2 - x1**2)
# <p> = 0 for a real bound state; <p^2> = hbar^2 * integral of (psi')^2
dp = np.sqrt(quad(lambda x: 30 / L**5 * (L - 2*x)**2, 0, L)[0])   # units of hbar
print("dx/L           ", round(dx, 4))
print("dp*L/hbar      ", round(dp, 4))
print("dx*dp/hbar     ", round(dx * dp, 4), ">= 0.5")
```

```text
norm            1.0
P(0 to L/4)     0.103516  53/512 = 0.103516
dx/L            0.189
dp*L/hbar       3.1623
dx*dp/hbar      0.5976 >= 0.5
```

---

## 6. Classical and Quantum Description

| | Classical particle | Quantum particle |
| :--- | :--- | :--- |
| State | $x$ and $p$ | $\Psi(x,t)$ |
| Prediction | Definite values | Probabilities |
| Law of change | Newton's law | Schrödinger equation |
| Position and momentum | Both exact | Limited by $\hbar/2$ |

---

## 7. Common Mistakes

- **Treating $\psi$ as the probability.** The probability density is $|\psi|^2$.
- **Writing $\psi^2$ for a complex $\psi$.** Use $\psi^*\psi$.
- **Saying $P(\text{exactly } x) = |\psi(x)|^2$.** It is a density: multiply by $dx$.
- **Forgetting to normalise** before computing probabilities.
- **Adding $|\psi_1|^2 + |\psi_2|^2$** for a superposition.

---

## Exam notes

**Memorise**

- Born rule and normalisation integral
- Five conditions: single valued, finite, continuous, continuous derivative, square integrable
- $\Delta x\,\Delta p\ge\hbar/2$

**Likely questions**

1. **What is the physical meaning of $|\psi|^2$?**
   - The probability per unit length (or volume) of finding the particle there.

2. **Is $\psi = Ae^{x}$ acceptable on the whole line?**
   - No. It grows without limit and cannot be normalised.

3. **Is $\psi = \tan x$ acceptable near $x = \pi/2$?**
   - No. It is infinite and discontinuous there.

4. **Why must a particle be represented by a wave packet?**
   - A single plane wave has equal probability everywhere and cannot be normalised.
