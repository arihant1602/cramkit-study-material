---
title: "Potential Energy Surfaces, Geometry Optimisation and Frequencies"
summary: "Potential energy curves and surfaces, stationary points, optimisation algorithms, vibrational frequencies and conformational analysis."
---

# Potential Energy Surfaces, Geometry Optimisation and Frequencies

## 1. Potential energy curve and surface

Under Born-Oppenheimer, each arrangement of nuclei has an energy. Energy against one coordinate is a **potential energy curve (PEC)**; against many coordinates it is a **potential energy surface (PES)**. A non-linear molecule of $N$ atoms has $3N - 6$ internal coordinates ($3N - 5$ if linear).

```text
 E
 |\
 | \                     ______________  dissociation limit
 |  \                ___/       ^
 |   \            __/           | De
 |    \__      __/              v
 |       \____/  <- re (equilibrium bond length)
 +------------------------------------------- r
```

### Morse potential (diatomic model)

$$V(r) = D_e\left(1 - e^{-a(r - r_e)}\right)^2, \qquad a = \sqrt{\frac{k}{2D_e}}$$

```plot
y = 4.75*(1 - exp(-1.94*(x - 0.74)))^2
x: 0.3, 4
y: 0, 10
```

($\text{H}_2$: $D_e \approx 4.75$ eV, $r_e = 0.74$ Angstrom.)

---

## 2. Stationary points

At a **stationary point** the gradient (negative of the force) is zero.

| Point | Curvature | Chemical meaning | Imaginary frequencies |
| :--- | :--- | :--- | :---: |
| Local minimum | up in all directions | stable structure, conformer, intermediate | 0 |
| Global minimum | lowest of all | most stable structure | 0 |
| First order saddle point | down in one direction, up in the rest | **transition state** | 1 |
| Higher order saddle | down in two or more | not a real TS | 2 or more |

---

## 3. Geometry optimisation

Start from a guess and move atoms downhill until forces vanish.

```mermaid
flowchart TD
    A["Initial geometry"] --> B["Compute energy and gradient"]
    B --> C{"Gradient and step below thresholds?"}
    C -->|"no"| D["Move atoms using gradient and curvature"]
    D --> B
    C -->|"yes"| E["Stationary point: run frequency check"]
```

| Algorithm | Uses | Behaviour |
| :--- | :--- | :--- |
| Steepest descent | gradient | robust far away, slow near the minimum |
| Conjugate gradient | gradient and previous direction | faster |
| Newton-Raphson, quasi-Newton (BFGS) | gradient and (approximate) second derivatives | fast near the minimum |

Optimisation finds the **nearest** minimum, not necessarily the global one. Try several starting conformers.

```python
import math

De, a, re = 4.75, 1.94, 0.741              # eV, 1/A, A

def grad(r):
    e = math.exp(-a * (r - re))
    return 2 * De * a * e * (1 - e)

r = 1.20                                   # starting guess
for step in range(1, 50):
    g = grad(r)
    h = (grad(r + 1e-5) - grad(r - 1e-5)) / 2e-5
    dr = -g / h if h > 0 else -0.1 * g     # Newton step, else downhill
    dr = max(-0.2, min(0.2, dr))           # trust radius
    r += dr
    print(f"step {step}: r = {r:.4f} A, gradient before = {g:8.4f} eV/A")
    if abs(dr) < 1e-4:
        break
```

```text
step 1: r = 1.0000 A, gradient before =   4.4598 eV/A
step 2: r = 0.8000 A, gradient before =   4.4042 eV/A
step 3: r = 0.7289 A, gradient before =   1.7777 eV/A
step 4: r = 0.7406 A, gradient before =  -0.4495 eV/A
step 5: r = 0.7410 A, gradient before =  -0.0148 eV/A
step 6: r = 0.7410 A, gradient before =  -0.0000 eV/A
```

---

## 4. Vibrational frequencies

Near a minimum the curve is almost a parabola. For a diatomic harmonic oscillator:

$$\tilde\nu = \frac{1}{2\pi c}\sqrt{\frac{k}{\mu}}, \qquad E_v = \left(v + \tfrac12\right)h\nu$$

For a molecule, the **Hessian** (matrix of second derivatives, mass weighted) is diagonalised: each eigenvalue gives a normal mode.

A frequency calculation:

1. **Confirms** the stationary point (0 imaginary: minimum; 1: transition state).
2. Predicts IR and Raman spectra (computed values are often a few percent high and are **scaled**).
3. Gives **zero point energy** and thermal corrections to $H$, $S$, $G$.

A mode is IR active if the dipole moment changes during it.

```python
import math

c, amu = 2.998e10, 1.6605e-27             # cm/s, kg
for name, k, m1, m2 in [("H-Cl", 516, 1.008, 34.97), ("C=O (CO)", 1902, 12.0, 15.995)]:
    mu = m1 * m2 / (m1 + m2) * amu
    print(f"{name:9s} wavenumber = {math.sqrt(k / mu) / (2 * math.pi * c):.0f} cm^-1")
```

```text
H-Cl      wavenumber = 2990 cm^-1
C=O (CO)  wavenumber = 2170 cm^-1
```

---

## 5. Conformational analysis

**Conformers** differ by rotation about single bonds. Plot energy against the dihedral angle (a **scan**: fix the angle, optimise the rest).

### Ethane

Staggered is the minimum, eclipsed the maximum, barrier about 12 kJ mol$^{-1}$, repeating every $120^\circ$. The usual explanation combines hyperconjugation in the staggered form and repulsion in the eclipsed form.

```plot
y = 6*(1 + cos(3*x*3.14159/180))
x: 0, 360
y: -1, 14
```

(Energy in kJ mol$^{-1}$ against H-C-C-H dihedral in degrees; 0 degrees is eclipsed.)

### Cyclohexane

| Conformation | Relative energy (kJ mol$^{-1}$), about | Type |
| :--- | :---: | :--- |
| Chair | 0 | global minimum, no angle or torsional strain to speak of |
| Twist boat | 23 | local minimum |
| Boat | 29 | transition state between twist boats |
| Half chair | 45 | transition state on the way from chair to twist boat |

```text
 E          half chair                        half chair
 |            /\                                 /\
 |           /  \              boat             /  \
 |          /    \             /\              /    \
 |         /      \__twist____/  \____twist___/      \
 | chair__/                                           \__chair (flipped)
 +----------------------------------------------------------- ring flip
```

Ring flip swaps **axial** and **equatorial** positions. A large substituent prefers equatorial.

---

## 6. Worked examples

### Example 1: degrees of freedom

$\text{H}_2\text{O}$ has $3(3) - 6 = 3$ modes; $\text{CO}_2$ (linear) has $3(3) - 5 = 4$.

### Example 2: conformer populations

If two conformers differ by $\Delta E = 3.8$ kJ mol$^{-1}$ (butane, gauche above anti) at 298 K, per conformer $N_{g}/N_a = e^{-3800/(8.314\times298)} = 0.22$. With two equivalent gauche forms the ratio of all gauche to anti is 0.43, so about 70% anti (using energies only).

---

## Zero point energy and isotopes

### Example 3

For $\text{H}_2$, $\bar\nu = 4401$ cm$^{-1}$:

$$\text{ZPE} = \tfrac12hc\bar\nu N_A = 26.3\ \text{kJ mol}^{-1}$$

Deuterium has about twice the reduced mass, so $\bar\nu(\text{D}_2) \approx 4401/\sqrt2 = 3112$ cm$^{-1}$. $\text{D}_2$ sits lower in the same potential well and needs more energy to dissociate. This is the origin of the **kinetic isotope effect**.

---

## 7. Common mistakes

- Assuming an optimised structure is a minimum without a frequency check.
- Saying a transition state can be isolated.
- Calling boat cyclohexane a minimum.
- Mixing conformers with isomers that need bond breaking.

---

## Exam notes

**Memorise**

- PEC versus PES; $3N - 6$.
- Minimum versus saddle point and imaginary frequencies.
- Ethane barrier and cyclohexane energy order: chair, twist boat, boat, half chair.

**Likely questions**

1. *What is geometry optimisation?* Iterative search for a structure with zero gradient.
2. *Why run frequencies after it?* To check the nature of the point and get thermochemistry.
3. *Why is chair most stable?* All bonds staggered, angles near tetrahedral.
4. *What does an imaginary frequency mean?* Negative curvature along that mode.
