---
title: "Computational Chemistry and Quantum Mechanical Calculations"
summary: "What computational chemistry does, the Schrodinger equation, approximations, and the families of methods from molecular mechanics to DFT."
---

# Computational Chemistry and Quantum Mechanical Calculations

**Computational chemistry** uses computers and physical theory to predict the structures, energies, properties and reactions of molecules and materials.

It lets you study things that are dangerous, expensive or too short lived to measure, such as transition states, and screen many candidates before making any.

---

## 1. Classical versus quantum

Newton's $F = ma$ works for large objects. Electrons are light and show wave behaviour: energies are **quantised**, and we can only give **probabilities** of position. They need **quantum mechanics**.

### Time independent Schrodinger equation

$$\hat H\Psi = E\Psi$$

| Symbol | Meaning |
| :--- | :--- |
| $\hat H$ | Hamiltonian operator (kinetic plus potential energy) |
| $\Psi$ | wavefunction |
| $E$ | energy of that state (an eigenvalue) |
| $\mid\Psi\mid^2$ | probability density of finding the particles |

For a molecule:

$$\hat H = \hat T_{electrons} + \hat T_{nuclei} + V_{ne} + V_{ee} + V_{nn}$$

$V_{ne}$ is attraction (negative); $V_{ee}$ and $V_{nn}$ are repulsions.

A good wavefunction is single valued, continuous, finite and normalised: $\int\mid\Psi\mid^2 d\tau = 1$.

### Exactly solvable model: particle in a box

$$\psi_n = \sqrt{\tfrac2L}\sin\frac{n\pi x}{L}, \qquad E_n = \frac{n^2h^2}{8mL^2}, \quad n = 1, 2, 3, \dots$$

Lessons: energy is quantised, the lowest energy is not zero (**zero point energy**), and a smaller box means wider spacing.

Exact solutions exist only for simple cases: particle in a box, rigid rotor, harmonic oscillator, hydrogen-like atoms. Anything with two or more electrons needs approximations.

---

## 2. The key approximations

1. **Born-Oppenheimer:** nuclei are thousands of times heavier than electrons, so solve for electrons with nuclei **fixed**. Repeating for many geometries gives the potential energy surface.
2. **Orbital approximation:** each electron occupies its own orbital; the many electron wavefunction is an antisymmetrised product (**Slater determinant**), which obeys the Pauli principle.
3. **LCAO:** molecular orbitals are combinations of atomic-like **basis functions**, $\psi = \sum_i c_i\phi_i$.
4. **Variational principle:** any trial wavefunction gives $E_{trial} \ge E_{exact}$. So vary the coefficients to minimise the energy.

### Self consistent field (Hartree-Fock)

Each electron moves in the **average** field of the others. But that field depends on the orbitals we are solving for, so iterate:

```mermaid
flowchart TD
    G["Guess orbitals"] --> F["Build average field (Fock matrix)"]
    F --> S["Solve for new orbitals and energies"]
    S --> C{"Changed much?"}
    C -->|"yes"| F
    C -->|"no"| E["Converged: energy and properties"]
```

Hartree-Fock misses **electron correlation** (electrons avoid each other instantaneously).

---

## 3. Families of methods

| Method | Idea | Accuracy | Cost and size | Can break bonds? |
| :--- | :--- | :--- | :--- | :--- |
| Molecular mechanics (MM) | balls and springs, force field | good only near what it was fitted to | very cheap, $10^5$ atoms or more | no (standard force fields) |
| Molecular dynamics (MD) | Newton's laws over time on a force field or QM forces | depends on forces | large systems | only with QM or reactive forces |
| Semi-empirical (AM1, PM7) | simplified HF with fitted parameters | moderate | hundreds to thousands of atoms | yes |
| Ab initio (HF, MP2, CCSD(T)) | from fundamental constants only | systematically improvable | expensive | yes |
| Density functional theory (DFT) | energy from the **electron density** | good for the cost | hundreds of atoms | yes |

- **Ab initio** means "from the beginning": no experimental fitting.
- **DFT:** the Hohenberg-Kohn theorems say the ground state density determines all ground state properties. The Kohn-Sham method solves it with orbitals and an approximate **exchange-correlation functional** (LDA, GGA such as PBE, hybrid such as B3LYP). Density depends on 3 coordinates, the wavefunction of $N$ electrons on $3N$.
- Walter Kohn and John Pople shared the 1998 Nobel Prize in Chemistry for DFT and computational methods. Karplus, Levitt and Warshel (2013) for multiscale (QM/MM) models.

### Basis sets

| Basis | Meaning |
| :--- | :--- |
| STO-3G | minimal: one function per atomic orbital, each built from 3 Gaussians |
| 6-31G(d) | split valence plus d functions on heavy atoms (polarisation) |
| 6-31+G(d,p) | adds diffuse functions (anions, lone pairs) and p on H |
| Plane waves | used for periodic solids |

Bigger basis: better energy, more cost (HF cost grows roughly as the fourth power of the number of functions).

---

## 4. What can be calculated

Equilibrium geometry, relative stability, reaction and activation energies, vibrational (IR, Raman) spectra, UV-Vis excitations, NMR shifts, dipole moment, charge distribution, band gaps and thermochemistry.

A typical job: **build the molecule, choose method and basis, optimise, compute frequencies, analyse**. An input is written as for example `B3LYP/6-31G(d) Opt Freq`.

---

## 5. Worked examples

### Example 1: particle in a box for a conjugated chain

For butadiene, treat 4 $\pi$ electrons in a box of length $L \approx 0.58$ nm. The lowest absorption is $n = 2 \rightarrow 3$:

```python
h, m, c = 6.626e-34, 9.109e-31, 2.998e8
L = 0.58e-9
E = lambda n: n**2 * h**2 / (8 * m * L**2)
dE = E(3) - E(2)
print(f"gap = {dE/1.602e-19:.2f} eV, wavelength = {h*c/dE*1e9:.0f} nm")
```

```text
gap = 5.59 eV, wavelength = 222 nm
```

Experiment gives about 217 nm. A very crude model lands near it.

### Example 2: choosing a method

| Task | Sensible choice |
| :--- | :--- |
| Folding motion of a protein over time | MD with a force field |
| Reaction barrier of a 30 atom organic molecule | DFT |
| Benchmark energy of $\text{H}_2\text{O}$ | CCSD(T) with a large basis |
| Band gap of a solid | periodic DFT (hybrid functional for better gaps) |

---

## A second model calculation

### Example 3: electron in a 1 nm box

$$E_1 = \frac{h^2}{8mL^2} = 0.376\ \text{eV}, \qquad E_2 = 4E_1 = 1.50\ \text{eV}, \qquad E_3 = 9E_1 = 3.38\ \text{eV}$$

Halving $L$ multiplies every level by 4. This is the same confinement effect that makes small quantum dots emit bluer light.

---

## 6. Common mistakes

- Saying DFT is exact in practice. The functional is approximate.
- Saying MM gives orbital energies.
- Comparing total energies from different methods or basis sets.
- Trusting a result without checking convergence.

---

## Exam notes

**Memorise**

- $\hat H\Psi = E\Psi$; Born-Oppenheimer; variational principle; LCAO.
- MM, semi-empirical, ab initio, DFT comparison.
- Advantages: cheap, safe, fast, atomic detail.

**Likely questions**

1. *What is Born-Oppenheimer?* Separation of nuclear and electronic motion due to the mass difference.
2. *Why is DFT popular?* Includes correlation at about the cost of HF.
3. *What does $\mid\Psi\mid^2$ mean?* Probability density.
4. *Limitations of computational chemistry?* Approximations, cost for large systems, environment effects; results need experimental validation.
