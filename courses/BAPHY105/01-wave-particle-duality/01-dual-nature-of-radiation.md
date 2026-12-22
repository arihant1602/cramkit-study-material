---
title: "Dual Nature of Radiation"
summary: "How interference shows that light is a wave, how the photoelectric and Compton effects show that it arrives as photons, and how to calculate with both."
---

# Dual Nature of Radiation

Light does two things that no classical object does at once:

- It **spreads and interferes** like a wave.
- It **gives up energy and momentum in lumps** like a particle.

**Dual nature:** radiation of frequency $\nu$ and wavelength $\lambda$ propagates as a wave, but exchanges energy and momentum with matter in quanta called **photons**.

$$E = h\nu = \frac{hc}{\lambda} \qquad p = \frac{E}{c} = \frac{h}{\lambda}$$

Constants used in this course:

| Constant | Value |
| :--- | :--- |
| Planck constant $h$ | $6.626\times10^{-34}$ J s |
| Reduced constant $\hbar = h/2\pi$ | $1.055\times10^{-34}$ J s |
| Speed of light $c$ | $2.998\times10^{8}$ m/s |
| Electron mass $m_e$ | $9.109\times10^{-31}$ kg |
| Elementary charge $e$ | $1.602\times10^{-19}$ C |
| Boltzmann constant $k$ | $1.381\times10^{-23}$ J/K |

> [!TIP]
> Shortcut: $hc = 1239.8$ eV nm. Photon energy in eV is $1239.8/\lambda(\text{nm})$.

---

## 1. Evidence for Each Side

| Behaviour | Experiments | What it needs |
| :--- | :--- | :--- |
| Wave | Interference, diffraction, polarisation | A phase that can add or cancel |
| Particle | Photoelectric effect, Compton effect, blackbody exchange of energy | Discrete energy $h\nu$, momentum $h/\lambda$ |

```mermaid
flowchart LR
    S["Source"] --> P["Travels: described by a wave"]
    P --> D["Detected: one whole photon at one spot"]
```

---

## 2. Photoelectric Effect

Light falling on a clean metal surface ejects electrons.

```text
      light (frequency nu)
          \\\
           \\\
   +--------------+                 +--------------+
   | metal plate  |  e- ----->      |  collector   |
   +--------------+                 +--------------+
          |                                |
          +------(ammeter)---(battery)-----+
```

### Observations the wave theory cannot explain

| Observation | Wave theory predicted |
| :--- | :--- |
| No emission below a **threshold frequency** $\nu_0$ | Any frequency works if intense enough |
| Maximum kinetic energy rises linearly with $\nu$ | It should rise with intensity |
| Maximum kinetic energy does not depend on intensity | It should depend on intensity |
| Emission is effectively instant (under about $10^{-9}$ s) | Weak light needs time to build up energy |

### Einstein's explanation

One photon gives all its energy to one electron. The electron spends at least the **work function** $\phi$ to escape.

$$K_{max} = h\nu - \phi \qquad \phi = h\nu_0 = \frac{hc}{\lambda_0}$$

- Below $\nu_0$: one photon is not enough, however many arrive.
- More intensity: more photons, so more electrons (larger current), same $K_{max}$.
- Instant: energy arrives in one lump.

The **stopping potential** $V_0$ is the reverse voltage that just stops the fastest electrons:

$$eV_0 = h\nu - \phi \quad\Rightarrow\quad V_0 = \frac{h}{e}\nu - \frac{\phi}{e}$$

So a graph of $V_0$ against $\nu$ is a straight line with slope $h/e$ and x-intercept $\nu_0$.

---

## 3. Compton Effect

X-rays scattered by loosely bound electrons come out with a **longer** wavelength. Classical waves would be re-radiated at the same frequency.

```text
                                  scattered photon (lambda')
                                 /
                                /  angle theta
   photon (lambda) ----------> e- - - - - - - - - - -
                                \  angle phi
                                 \
                                  recoil electron
```

### Derivation

Treat it as an elastic collision between a photon and an electron at rest.

**Energy conservation:**

$$pc + m_ec^2 = p'c + E_e$$

**Momentum conservation:** $\vec p_e = \vec p - \vec p\,'$, so

$$p_e^2 = p^2 + p'^2 - 2pp'\cos\theta$$

**Relativistic energy of the electron:**

$$E_e^2 = p_e^2c^2 + m_e^2c^4$$

From the energy equation, $E_e = (p-p')c + m_ec^2$. Square it:

$$E_e^2 = (p-p')^2c^2 + 2(p-p')m_ec^3 + m_e^2c^4$$

Set the two expressions for $E_e^2$ equal and cancel $m_e^2c^4$ and $c^2$:

$$p^2 + p'^2 - 2pp'\cos\theta = p^2 + p'^2 - 2pp' + 2(p-p')m_ec$$

$$pp'(1-\cos\theta) = (p-p')m_ec$$

Divide by $pp'm_ec$:

$$\frac{1}{p'} - \frac{1}{p} = \frac{1}{m_ec}(1-\cos\theta)$$

Use $p = h/\lambda$:

$$\Delta\lambda = \lambda' - \lambda = \frac{h}{m_ec}(1-\cos\theta)$$

- $\lambda_C = h/m_ec = 2.426$ pm is the **Compton wavelength** of the electron.
- $\Delta\lambda$ runs from 0 (at $\theta = 0$) to $2\lambda_C$ (at $\theta = 180^\circ$).
- It does not depend on $\lambda$, so it matters only when $\lambda$ is small (X-rays, gamma rays).

The recoil angle follows from the two momentum components:

$$\tan\phi = \frac{p'\sin\theta}{p - p'\cos\theta}$$

---

## 4. Worked Examples

### Example 1: photoelectrons from sodium

Sodium has $\phi = 2.30$ eV. Light of 400 nm falls on it.

1. Photon energy: $E = 1239.8/400 = 3.100$ eV.
2. $K_{max} = 3.100 - 2.30 = 0.800$ eV.
3. Stopping potential: $V_0 = 0.800$ V.
4. Fastest speed: $v = \sqrt{2K_{max}/m_e} = 5.30\times10^{5}$ m/s.
5. Threshold wavelength: $\lambda_0 = 1239.8/2.30 = 539$ nm.

### Example 2: how many photons in a laser beam

A 1.00 mW laser at 632.8 nm.

1. Energy per photon: $1239.8/632.8 = 1.959$ eV $= 3.14\times10^{-19}$ J.
2. Photons per second: $N = P/E = 1.00\times10^{-3}/3.14\times10^{-19} = 3.19\times10^{15}$ per second.

This huge number is why light looks continuous in daily life.

### Example 3: Compton scattering at 90 degrees

$\lambda = 71.0$ pm, $\theta = 90^\circ$.

1. $\Delta\lambda = 2.426(1 - 0) = 2.43$ pm.
2. $\lambda' = 73.4$ pm.
3. Photon energy before: $hc/\lambda = 17.46$ keV.
4. Photon energy after: $hc/\lambda' = 16.89$ keV.
5. Electron kinetic energy: the difference, $577$ eV.
6. Recoil angle: $\tan\phi = p'/p = \lambda/\lambda' = 0.967$, so $\phi = 44.0^\circ$.

### Example 4: find the angle

$\lambda = 0.7100$ nm, $\lambda' = 0.7120$ nm.

1. $\cos\theta = 1 - \Delta\lambda/\lambda_C = 1 - 0.0020/0.002426 = 0.176$.
2. $\theta \approx 80^\circ$ (two significant figures, since $\Delta\lambda$ has two).

---

## 5. Photon and Electron Compared

| Property | Photon | Electron |
| :--- | :--- | :--- |
| Rest mass | 0 | $9.109\times10^{-31}$ kg |
| Speed | always $c$ | less than $c$ |
| Energy | $h\nu = pc$ | $\sqrt{p^2c^2 + m^2c^4}$ |
| Momentum | $h/\lambda$ | $h/\lambda$ |
| Charge | 0 | $-e$ |

---

## 6. Common Mistakes

- **"Brighter light gives faster photoelectrons."** It gives more electrons, not faster ones.
- **Mixing eV and J.** $1$ eV $= 1.602\times10^{-19}$ J.
- **Using $p = mv$ for a photon.** A photon has no rest mass; $p = h/\lambda$.
- **Calling $K_{max}$ the energy of every electron.** Electrons from deeper in the metal come out slower.
- **Using degrees and radians carelessly** in $\cos\theta$.

---

## Exam notes

**Memorise**

- $E = h\nu$, $p = h/\lambda$, $hc = 1240$ eV nm
- $K_{max} = h\nu - \phi = eV_0$
- $\lambda' - \lambda = \lambda_C(1-\cos\theta)$, $\lambda_C = 2.43$ pm
- The four photoelectric observations

**Likely questions**

1. **What is meant by dual nature of radiation?**
   - Wave behaviour in propagation (interference, diffraction), particle behaviour in exchange of energy and momentum (photoelectric, Compton).

2. **Why is there a threshold frequency?**
   - One electron absorbs one photon, which must carry at least $\phi$.

3. **Why is the Compton shift not seen with visible light?**
   - $\Delta\lambda$ is at most 4.85 pm, a negligible fraction of about 500 nm.

4. **Why is there an unshifted line in Compton scattering?**
   - Photons scattering from tightly bound electrons recoil the whole atom. Its mass is huge, so $\Delta\lambda$ is almost zero.

5. **What is the slope of the $V_0$ against $\nu$ graph?**
   - $h/e$, the same for every metal.
