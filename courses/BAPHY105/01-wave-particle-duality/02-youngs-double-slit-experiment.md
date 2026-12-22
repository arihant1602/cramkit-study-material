---
title: "Young's Double Slit Experiment"
summary: "Interference from two slits, the fringe width formula, the single-photon and single-electron versions, and what which-path detection does to the pattern."
---

# Young's Double Slit Experiment

Send a wave through two narrow slits. Behind them the two parts **overlap**. Where they arrive in step they reinforce; where they arrive out of step they cancel. The screen shows **bright and dark fringes**.

Fringes are the fingerprint of a wave. The surprise of quantum physics is that the same fringes appear when photons or electrons are sent **one at a time**.

---

## 1. Setup

```text
                                                        screen
            slit 1  |                                      |
   source           |.  .  .  .  .  .  .  .  .  .  .  .  . * P  (height y)
     o ----->     d |                                      |
                    |.  .  .  .  .  .  .  .  .  .  .  .  . |
            slit 2  |                                      |
                    <---------------- D ------------------>
```

- $d$: slit separation
- $D$: slit to screen distance, with $D \gg d$
- $y$: position on the screen measured from the centre
- Both slits are lit by the same source, so they are **coherent** (fixed phase difference).

---

## 2. Derivation of the Pattern

### Path difference

For $D \gg d$ the two rays to P are nearly parallel, at angle $\theta$:

$$\Delta = r_2 - r_1 \approx d\sin\theta \approx d\tan\theta = \frac{dy}{D}$$

The phase difference is

$$\delta = \frac{2\pi}{\lambda}\Delta$$

### Adding the two waves

Let each slit send amplitude $A$. At P:

$$\psi = \psi_1 + \psi_2 = A e^{i\omega t} + A e^{i(\omega t + \delta)}$$

Intensity is the modulus squared:

$$I \propto |\psi|^2 = A^2\lvert 1 + e^{i\delta}\rvert^2 = A^2(2 + 2\cos\delta) = 4A^2\cos^2\frac{\delta}{2}$$

With $I_0$ the intensity from one slit alone:

$$I = 4I_0\cos^2\left(\frac{\pi d\sin\theta}{\lambda}\right)$$

```plot
y = 4*cos(pi*x)^2
x: -3, 3
y: 0, 4.5
```

In the plot, $x = y/\beta$ (position in units of fringe width) and the height is $I/I_0$.

### Conditions and fringe width

| Fringe | Path difference | Position |
| :--- | :--- | :--- |
| Bright | $n\lambda$ | $y_n = n\lambda D/d$ |
| Dark | $(n+\tfrac12)\lambda$ | $y_n = (n+\tfrac12)\lambda D/d$ |

with $n = 0, \pm1, \pm2$ and so on. The **fringe width** (distance between neighbouring bright fringes) is

$$\beta = \frac{\lambda D}{d}$$

> [!NOTE]
> Real slits have a finite width, so these equal fringes sit under a broad single-slit envelope $\left(\sin\alpha/\alpha\right)^2$ with $\alpha = \pi a\sin\theta/\lambda$, where $a$ is the slit width.

---

## 3. One Particle at a Time

Turn the source down until only one photon (or electron) is in the apparatus at any moment.

1. Each arrival is **one dot** at one place. That is particle behaviour.
2. The dots look random at first.
3. After many thousands, the dots build up the **same fringe pattern**. That is wave behaviour.

So each particle is described by a wave that passes through **both** slits, and $|\psi|^2$ gives the probability of where the dot appears.

$$P(y) = |\psi_1(y) + \psi_2(y)|^2 = |\psi_1|^2 + |\psi_2|^2 + 2\,\text{Re}(\psi_1^*\psi_2)$$

The last term is the **interference term**.

---

## 4. Which-Path Detection

Place a detector that records which slit each electron used.

- Interference term disappears.
- The screen shows $P = |\psi_1|^2 + |\psi_2|^2$: just two overlapping humps.

| Situation | What you add | Pattern |
| :--- | :--- | :--- |
| Path not recorded | Amplitudes, then square | Fringes |
| Path recorded | Probabilities | No fringes |

This is **complementarity** (Bohr): full which-path information and full interference cannot be had in the same experiment. The cause is that the electron's path becomes correlated with the detector's state, not merely a clumsy push.

---

## 5. Simulation of Dots Building Fringes

```python
import numpy as np

rng = np.random.default_rng(1)
x = np.linspace(-2, 2, 2001)              # position in units of fringe width
p = np.cos(np.pi * x) ** 2
p /= p.sum()

for n in (20, 200, 20000):
    hits = rng.choice(x, size=n, p=p)
    counts, _ = np.histogram(hits, bins=16, range=(-2, 2))
    print(f"{n} particles:", counts.tolist())
```

```text
20 particles: [1, 0, 2, 1, 4, 0, 0, 4, 3, 0, 0, 0, 3, 0, 0, 2]
200 particles: [14, 4, 3, 21, 21, 5, 10, 16, 21, 5, 8, 17, 30, 5, 3, 17]
20000 particles: [2087, 472, 439, 2040, 2081, 461, 420, 2025, 2045, 491, 419, 1979, 2043, 458, 437, 2103]
```

With 20 hits no pattern is visible. With 20000 the counts clearly rise and fall every four bins (one fringe).

---

## 6. Worked Examples

### Example 1: fringe width with light

$\lambda = 500$ nm, $d = 0.250$ mm, $D = 1.50$ m.

$$\beta = \frac{500\times10^{-9}\times1.50}{0.250\times10^{-3}} = 3.00\times10^{-3}\ \text{m} = 3.00\ \text{mm}$$

- Third bright fringe: $y_3 = 3\beta = 9.00$ mm.
- First dark fringe: $y = \beta/2 = 1.50$ mm.

### Example 2: electrons

Electrons accelerated through 50.0 kV, slits $d = 1.00\ \mu$m apart, screen at $D = 1.00$ m.

1. The wavelength, with the relativistic correction, is $\lambda = 5.36$ pm.
2. $\beta = \lambda D/d = 5.36\times10^{-6}$ m $= 5.36\ \mu$m.

The fringes are tiny, so electron optics must magnify them. That is why the electron experiment came long after the light one.

### Example 3: intensity at a point

Find $I/I_0$ at $y = \beta/6$.

1. $\delta = 2\pi y/\beta = \pi/3$.
2. $I = 4I_0\cos^2(\pi/6) = 4I_0\times 3/4 = 3I_0$.

---

## 7. Changing the Setup

| Change | Effect on $\beta = \lambda D/d$ |
| :--- | :--- |
| Longer wavelength (red instead of blue) | Wider fringes |
| Slits closer together | Wider fringes |
| Screen farther | Wider fringes |
| Apparatus in water (index $n$) | $\beta/n$, narrower |
| One slit closed | Fringes vanish |
| White light | Central white fringe, coloured fringes beside it |

---

## 8. Common Mistakes

- **Adding intensities for coherent waves.** Add amplitudes first, then square.
- **"The electron splits into two half electrons."** A detector always finds a whole electron at one place.
- **"The pattern comes from electrons hitting each other."** It appears with one electron at a time.
- **Confusing $d$ and $D$** in $\beta = \lambda D/d$.
- **Saying interference creates or destroys energy.** It only redistributes it: the average of $4I_0\cos^2$ is $2I_0$.

---

## Exam notes

**Memorise**

- $\Delta = dy/D$, bright $\Delta = n\lambda$, dark $\Delta = (n+\frac12)\lambda$
- $\beta = \lambda D/d$
- $I = 4I_0\cos^2(\delta/2)$
- $P = |\psi_1+\psi_2|^2$ without detection, $|\psi_1|^2+|\psi_2|^2$ with detection

**Likely questions**

1. **What does the single-electron double slit experiment show?**
   - Each electron is detected as a particle, but the distribution of detections follows a wave interference pattern. Both natures are needed.

2. **What happens if you find out which slit was used?**
   - The interference term vanishes and the fringes disappear.

3. **Why must the two slits be coherent?**
   - A randomly changing phase difference would average the interference term to zero.

4. **State the principle of complementarity.**
   - Wave and particle properties are complementary: an experiment that fully reveals one hides the other.

5. **Why are fringes not seen with thrown balls?**
   - Their de Broglie wavelength is around $10^{-34}$ m, so the fringe spacing is far too small to observe.
