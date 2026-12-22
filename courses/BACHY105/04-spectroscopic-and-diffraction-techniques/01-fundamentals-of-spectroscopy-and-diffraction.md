---
title: "Fundamentals of Spectroscopy and Diffraction"
summary: "Electromagnetic radiation, the spectrum, energy level transitions, absorption and emission, and the basic ideas of interference and diffraction."
---

# Fundamentals of Spectroscopy and Diffraction

**Spectroscopy** studies how matter interacts with electromagnetic radiation as a function of wavelength. **Diffraction** studies how waves scattered by a regular array interfere. Spectroscopy tells about **energy levels**; diffraction tells about **positions of atoms**.

---

## 1. Electromagnetic radiation

An oscillating electric and magnetic field, perpendicular to each other and to the direction of travel.

$$c = \lambda\nu, \qquad E = h\nu = \frac{hc}{\lambda}, \qquad \bar\nu = \frac1\lambda$$

| Symbol | Meaning | Value or unit |
| :--- | :--- | :--- |
| $c$ | speed of light | $2.998\times10^{8}$ m s$^{-1}$ |
| $h$ | Planck constant | $6.626\times10^{-34}$ J s |
| $\lambda$ | wavelength | m, nm |
| $\nu$ | frequency | Hz |
| $\bar\nu$ | wavenumber | cm$^{-1}$ |

Shortcut: $E(\text{eV}) \approx 1240/\lambda(\text{nm})$, and $1$ eV $= 96.48$ kJ mol$^{-1}$.

Light behaves as a **wave** (reflection, refraction, diffraction) and as **photons** (absorption, emission).

---

## 2. Regions and what they probe

| Region | Wavelength (rough) | What changes in matter | Technique |
| :--- | :--- | :--- | :--- |
| Radio | above 0.1 m | nuclear spin | NMR |
| Microwave | 1 mm to 0.1 m | rotation, electron spin | rotational spectroscopy, ESR |
| Infrared | 700 nm to 1 mm | vibration | IR |
| Visible | 400 to 700 nm | outer electrons | UV-Vis |
| Ultraviolet | 10 to 400 nm | outer electrons | UV-Vis |
| X-ray | 0.01 to 10 nm | inner electrons; diffraction by crystals | XPS, XRD |
| Gamma | below 0.01 nm | nucleus | gamma spectroscopy |

---

## 3. Interaction of light with matter

| Process | What happens |
| :--- | :--- |
| Absorption | photon taken up, system goes to higher level |
| Emission | excited system releases a photon |
| Transmission | light passes through |
| Reflection | bounces off a surface |
| Refraction | bends on changing medium |
| Scattering | redirected, mostly at the same energy (Rayleigh) or shifted (Raman) |
| Diffraction | scattered waves interfere in set directions |

A photon is absorbed only if its energy matches a gap:

$$h\nu = E_{upper} - E_{lower}$$

and the transition is **allowed** by selection rules. Energy levels are stacked:

$$\Delta E_{electronic} \gg \Delta E_{vibrational} \gg \Delta E_{rotational}$$

So an electronic transition carries vibrational and rotational changes with it, which makes UV-Vis peaks of liquids **broad bands**.

```text
  S1  ____________   ___ v=2
                     ___ v=1
      ____________   ___ v=0
         ^  ^  ^
         |  |  |     absorption into several vibrational levels
  S0  ___|__|__|__   ___ v=0
```

---

## 4. Diffraction basics

When waves meet:

- **in phase** (path difference $= n\lambda$): constructive, bright,
- **out of phase** (path difference $= (n + \tfrac12)\lambda$): destructive, dark.

A crystal's atoms are spaced about 0.1 to 0.5 nm apart. To diffract, the wavelength must be of similar size. That is why **X-rays** (about 0.15 nm) are used and visible light (about 500 nm) is not.

| | Spectroscopy | Diffraction |
| :--- | :--- | :--- |
| Measures | absorbed or emitted intensity against $\lambda$ | scattered intensity against angle |
| Energy exchange | yes (inelastic for the sample) | elastic |
| Gives | composition, concentration, electronic structure | crystal structure, phase, size |

---

## 5. Worked examples

### Example 1: frequency and region

$\lambda = 5.00\times10^{-8}$ m: $\nu = c/\lambda = 6.0\times10^{15}$ Hz. This is 50 nm, in the ultraviolet.

### Example 2: gamma ray wavelength

$\nu = 2.80\times10^{20}$ Hz: $\lambda = c/\nu = 1.07\times10^{-12}$ m (gamma).

### Example 3: photon energies

| $\lambda$ (nm) | $E$ (eV) | $E$ (kJ mol$^{-1}$) | $\bar\nu$ (cm$^{-1}$) |
| :---: | :---: | :---: | :---: |
| 254 | 4.88 | 471 | 39370 |
| 450 | 2.76 | 266 | 22222 |
| 700 | 1.77 | 171 | 14286 |

### Example 4: can light of 254 nm break a C-C bond?

A C-C bond is about 350 kJ mol$^{-1}$. The photon carries 471 kJ mol$^{-1}$, so energetically yes, if absorbed.

---

## Populations and selection rules

At thermal equilibrium the ratio of molecules in two levels follows the Boltzmann factor $N_1/N_0 = e^{-\Delta E/k_BT}$.

### Example 5: is HCl vibrationally excited at room temperature?

With $\bar\nu = 2990$ cm$^{-1}$, $\Delta E = hc\bar\nu$, and at 298 K:

$$\frac{N_1}{N_0} = e^{-hc\bar\nu/k_BT} = 5.4\times10^{-7}$$

Almost every molecule is in $v = 0$, so IR absorption starts from the ground state.

| Spectroscopy | Condition to be seen |
| :--- | :--- |
| Rotational (microwave) | permanent dipole moment |
| Vibrational (IR) | dipole moment changes during the vibration |
| Electronic (UV-Vis) | allowed redistribution of electron charge; spin unchanged |

$\text{N}_2$ and $\text{O}_2$ show no IR absorption; $\text{CO}_2$ and water do.

---

## 6. Common mistakes

- Saying longer wavelength means higher energy.
- Forgetting to convert nm to m.
- Saying diffraction measures absorption.

---

## Exam notes

**Memorise**

- $c = \lambda\nu$, $E = hc/\lambda$, $1240/\lambda$ shortcut.
- Order of the spectrum and the molecular motion for each region.
- Condition for absorption and for constructive interference.

**Likely questions**

1. *Which radiation causes vibrational transitions?* Infrared.
2. *Why are UV-Vis bands broad?* Vibrational and rotational levels accompany each electronic transition, and solvent smears them.
3. *Why X-rays for crystals?* Wavelength comparable to interatomic spacing.
4. *Difference between absorption and emission spectra?* Dark lines from light removed versus bright lines from light given out.
