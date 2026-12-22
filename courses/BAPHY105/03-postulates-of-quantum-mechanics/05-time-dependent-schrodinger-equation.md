---
title: "Time-Dependent Schrodinger Equation"
summary: "Building the time-dependent equation from de Broglie waves, its properties, probability conservation and time evolution as a unitary operator."
---

# Time-Dependent Schrodinger Equation

Newton's law says how a classical particle moves. The **time-dependent Schrödinger equation (TDSE)** says how the wave function changes:

$$i\hbar\frac{\partial\Psi}{\partial t} = \hat H\Psi = -\frac{\hbar^2}{2m}\nabla^2\Psi+V\Psi$$

---

## 1. Plausibility Argument (One Dimension)

It cannot be derived from classical physics. It can be **motivated** as follows.

1. A free particle of momentum $p$ and energy $E$ is a plane wave with $k = p/\hbar$, $\omega = E/\hbar$:
$$\Psi = Ae^{i(kx-\omega t)} = Ae^{i(px-Et)/\hbar}$$
2. Differentiate in time: $\dfrac{\partial\Psi}{\partial t} = -\dfrac{iE}{\hbar}\Psi$, so $E\Psi = i\hbar\dfrac{\partial\Psi}{\partial t}$.
3. Differentiate twice in space: $\dfrac{\partial^2\Psi}{\partial x^2} = -\dfrac{p^2}{\hbar^2}\Psi$, so $p^2\Psi = -\hbar^2\dfrac{\partial^2\Psi}{\partial x^2}$.
4. Energy of a non-relativistic particle: $E = \dfrac{p^2}{2m}+V$.
5. Multiply step 4 by $\Psi$ and substitute steps 2 and 3:

$$\boxed{i\hbar\frac{\partial\Psi}{\partial t} = -\frac{\hbar^2}{2m}\frac{\partial^2\Psi}{\partial x^2}+V(x,t)\Psi}$$

The last step **assumes** the same form holds when $V$ is present. Experiment confirms it.

---

## 2. Properties

| Property | Consequence |
| :--- | :--- |
| Linear | Superpositions of solutions are solutions |
| First order in time | $\Psi(x,0)$ fixes the whole future |
| Contains $i$ | Solutions are complex in general |
| Deterministic | Only measurement is random |
| Non-relativistic | Valid for speeds far below $c$ |

---

## 3. Conservation of Probability

Let $\rho = |\Psi|^2$. Using the TDSE and its conjugate (with real $V$):

$$\frac{\partial\rho}{\partial t} = \Psi^*\frac{\partial\Psi}{\partial t}+\Psi\frac{\partial\Psi^*}{\partial t} = \frac{i\hbar}{2m}\left(\Psi^*\Psi''-\Psi\Psi^{*''}\right)$$

The $V$ terms cancel. Hence

$$\frac{\partial\rho}{\partial t}+\frac{\partial J}{\partial x} = 0,\qquad J = \frac{\hbar}{2mi}\left(\Psi^*\frac{\partial\Psi}{\partial x}-\Psi\frac{\partial\Psi^*}{\partial x}\right)$$

- $J$ is the **probability current**.
- If $J\to0$ at infinity, $\int\rho\,dx$ is constant: a normalised state stays normalised.
- For $\Psi = Ae^{ikx}$: $J = |A|^2\hbar k/m = \rho v$. This is used for tunnelling in Module 4.

---

## 4. Time Evolution Operator

For time-independent $H$:

$$\lvert\psi(t)\rangle = U(t)\lvert\psi(0)\rangle,\qquad U(t) = e^{-iHt/\hbar}$$

$U$ is **unitary**, so norms are preserved and evolution is reversible. In energy eigenstates:

$$\lvert\psi(t)\rangle = \sum_nc_ne^{-iE_nt/\hbar}\lvert E_n\rangle$$

The probabilities $|c_n|^2$ of the energies never change.

---

## 5. Worked Examples

### Example 1: free particle dispersion

Put $e^{i(kx-\omega t)}$ into the TDSE with $V = 0$: $\hbar\omega = \hbar^2k^2/2m$. So $\omega = \hbar k^2/2m$, which gives $v_g = \hbar k/m$.

### Example 2: two-level oscillation

$\lvert\psi(0)\rangle = (\lvert E_1\rangle+\lvert E_2\rangle)/\sqrt2$:

$$\lvert\psi(t)\rangle = \frac{e^{-iE_1t/\hbar}}{\sqrt2}\left(\lvert E_1\rangle+e^{-i(E_2-E_1)t/\hbar}\lvert E_2\rangle\right)$$

The relative phase turns with angular frequency $\omega = (E_2-E_1)/\hbar$. The probability of returning to the starting state is $P(t) = \cos^2(\omega t/2)$.

For $E_2-E_1 = 2.00$ eV: period $T = h/\Delta E = 2.07\times10^{-15}$ s.

### Example 3: spin in a magnetic field

$H = \dfrac{\hbar\omega}{2}Z$, start in $\lvert+\rangle$:

$$\lvert\psi(t)\rangle = \frac{e^{-i\omega t/2}\lvert0\rangle+e^{i\omega t/2}\lvert1\rangle}{\sqrt2}$$

Then $\langle X\rangle = \cos\omega t$, $\langle Y\rangle = \sin\omega t$, $\langle Z\rangle = 0$. The spin **precesses** about $z$.

```python
import numpy as np
from scipy.linalg import expm

X = np.array([[0, 1], [1, 0]])
Y = np.array([[0, -1j], [1j, 0]])
Z = np.diag([1, -1])
plus = np.array([1, 1]) / np.sqrt(2)

for wt in (0, np.pi/2, np.pi, 3*np.pi/2):
    s = expm(-1j * wt * Z / 2) @ plus              # H = (hbar w / 2) Z
    ex = [np.vdot(s, M @ s).real for M in (X, Y, Z)]
    print(f"wt = {wt:6.4f}  <X>,<Y>,<Z> =", np.round(ex, 4) + 0.0,
          " norm =", round(float(np.linalg.norm(s)), 6))
```

```text
wt = 0.0000  <X>,<Y>,<Z> = [1. 0. 0.]  norm = 1.0
wt = 1.5708  <X>,<Y>,<Z> = [0. 1. 0.]  norm = 1.0
wt = 3.1416  <X>,<Y>,<Z> = [-1.  0.  0.]  norm = 1.0
wt = 4.7124  <X>,<Y>,<Z> = [ 0. -1.  0.]  norm = 1.0
```

---

## Further Worked Problems

### Superposition of two box states

An electron in a 1.00 nm box starts in $(\psi_1+\psi_2)/\sqrt2$.

$$|\Psi(x,t)|^2 = \tfrac12\left[\psi_1^2+\psi_2^2+2\psi_1\psi_2\cos\omega t\right],\qquad\omega = \frac{E_2-E_1}{\hbar}$$

1. $E_2-E_1 = 1.128$ eV.
2. Period $T = h/(E_2-E_1) = 3.67\times10^{-15}$ s.
3. The density sloshes: more on the left at $t = 0$, more on the right at $t = T/2$.
4. $\langle E\rangle = (E_1+E_2)/2$ stays constant.

---

## 6. Common Mistakes

- **Sign errors:** $\hat E = +i\hbar\,\partial_t$ but $\hat p = -i\hbar\,\partial_x$.
- **Giving every component the same phase** in a superposition. Each has its own $e^{-iE_nt/\hbar}$.
- **Writing $\hbar^2/2m$ with a plus sign.** The kinetic term is negative.
- **Using a real wave $\cos(kx-\omega t)$** in the TDSE. It does not satisfy it.

---

## Exam notes

**Memorise**

- TDSE in one and three dimensions
- Derivation steps from the plane wave
- $U = e^{-iHt/\hbar}$, $\rho$ and $J$

**Likely questions**

1. **Derive the TDSE.**
   - Section 1.

2. **Why is it first order in time?**
   - So that the present state determines the future.

3. **What does the continuity equation express?**
   - Probability is neither created nor destroyed; it flows.

4. **Show $\cos(kx-\omega t)$ fails.**
   - The time derivative gives a sine, the second space derivative gives a cosine; they cannot match.
