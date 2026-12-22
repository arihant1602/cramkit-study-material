---
title: "Superconductors"
summary: "Zero resistance, critical temperature, field and current, the Meissner effect, type I and II superconductors, BCS idea and applications."
---

# Superconductors

A **superconductor** has **exactly zero DC resistance** and expels magnetic flux when cooled below a **critical temperature** $T_c$. Kamerlingh Onnes discovered it in mercury in 1911, at about 4.2 K.

```text
 R
 |                        ___---- normal metal behaviour
 |                  ___---
 |             |----
 |             |   sudden drop at Tc
 |_____________|______________________ T
 0            Tc (4.2 K for Hg)
```

(Schematic: resistance is zero below Tc.)

---

## 1. Characteristic properties

- **Zero resistivity:** a current in a closed loop persists without a battery.
- **Meissner effect:** flux is pushed **out** of the bulk ($B = 0$ inside). So it is a **perfect diamagnet**, $\chi = -1$. A "perfect conductor" alone would only freeze in the flux it already had. This is why superconductivity is a distinct thermodynamic state.
- **Critical values:** superconductivity is destroyed above $T_c$, above a critical magnetic field $H_c$, or above a critical current density $J_c$.

$$H_c(T) = H_0\left[1 - \left(\frac{T}{T_c}\right)^2\right]$$

- **Isotope effect:** $T_c \propto M^{-1/2}$ in many simple metals, showing that lattice vibrations matter.

```text
 normal          |  before cooling: field lines pass through
 superconducting |  below Tc: field lines bend around the sample
                 |
   --->  ( ----- )  --->        --->  ,--(   )--,  --->
   --->  ( ----- )  --->        --->  '--(   )--'  --->
```

---

## 2. Type I and type II

| Feature | Type I | Type II |
| :--- | :--- | :--- |
| Critical fields | one, $H_c$ | two, $H_{c1}$ and $H_{c2}$ |
| Meissner effect | complete up to $H_c$ | complete below $H_{c1}$; **mixed (vortex) state** between |
| Field tolerance | low (hundredths of a tesla) | very high (tens of tesla) |
| Examples | Hg, Pb, Sn, Al | Nb, Nb-Ti, $\text{Nb}_3\text{Sn}$, YBCO |
| Use | limited | magnets and cables |

In the mixed state, flux threads through thin normal cores (vortices) while the rest stays superconducting.

---

## 3. BCS theory in words

Bardeen, Cooper and Schrieffer (1957):

1. A moving electron slightly pulls the positive lattice towards it.
2. That region of extra positive charge attracts a second electron.
3. The two form a **Cooper pair** (opposite momentum and spin), bound through lattice vibrations (**phonons**).
4. Pairs act together in one quantum state with an **energy gap**; small disturbances cannot scatter them.

BCS explains conventional (low $T_c$) superconductors. The mechanism in **cuprate high temperature** superconductors is still not settled.

---

## 4. Materials

| Material | $T_c$ (K), about | Class |
| :--- | :---: | :--- |
| Al | 1.2 | element |
| Hg | 4.2 | element |
| Pb | 7.2 | element |
| Nb | 9.2 | element |
| $\text{Nb}_3\text{Sn}$ | 18 | alloy compound |
| $\text{MgB}_2$ | 39 | compound |
| $\text{YBa}_2\text{Cu}_3\text{O}_{7-x}$ (YBCO) | 92 | high $T_c$ cuprate |
| Hg-Ba-Ca-Cu oxide | 133 | cuprate, ambient pressure |

YBCO matters because $T_c$ is above **77 K**, the boiling point of liquid nitrogen, which is far cheaper than liquid helium.

---

## 5. Applications

- **MRI and NMR magnets** (Nb-Ti in liquid helium).
- Particle accelerators and fusion devices.
- **Maglev** trains (levitation).
- Loss free power cables, fault current limiters.
- **SQUID** magnetometers, Josephson junctions, superconducting qubits.

Limits: cooling cost, brittleness of ceramic superconductors, difficulty of making long wires.

---

## 6. Worked examples

### Example 1: critical field of lead

$T_c = 7.2$ K, $H_0 = 6.4\times10^{4}$ A m$^{-1}$. At 4.2 K:

$$H_c = 6.4\times10^{4}\left[1 - \left(\frac{4.2}{7.2}\right)^2\right] = 4.2\times10^{4}\ \text{A m}^{-1}$$

### Example 2: will it superconduct?

Which of Nb, YBCO works in liquid nitrogen (77 K)? Only YBCO, since $92 > 77$; Nb needs below 9.2 K.

### Example 3: power saved

A cable with $R = 0.50\ \Omega$ carrying 1000 A wastes $I^2R = 0.5$ MW. A superconducting DC cable wastes none in the conductor, though cooling costs energy.

---

## Isotope effect and junction devices

### Example 4: isotope shift

Mercury of average mass 199.5 has $T_c = 4.185$ K. With $T_c \propto M^{-1/2}$, the value for mass 203.4 is

$$T_c = 4.185\sqrt{\frac{199.5}{203.4}} = 4.145\ \text{K}$$

The small but measurable shift showed that the lattice takes part in superconductivity.

### Josephson junction and SQUID

- A **Josephson junction** is two superconductors separated by a very thin barrier. Cooper pairs tunnel through it, giving a current even at zero voltage.
- A **SQUID** is a superconducting loop with such junctions. Flux through it is quantised in units of $\Phi_0 = h/2e = 2.07\times10^{-15}$ Wb, so it detects extremely weak magnetic fields, such as those from brain activity.

### Cooling a superconductor

| Coolant | Boiling point (K) | Serves |
| :--- | :---: | :--- |
| Liquid helium | 4.2 | Nb-Ti, $\text{Nb}_3\text{Sn}$ magnets |
| Liquid nitrogen | 77 | YBCO and other cuprates with $T_c$ above 77 K |

---

## 7. Common mistakes

- Calling it "very low" resistance. It is zero for DC.
- Explaining the Meissner effect as a result of zero resistance alone.
- Saying BCS explains all high $T_c$ materials.
- Forgetting that AC use of superconductors still has small losses.

---

## Exam notes

**Memorise**

- Definition, $T_c$, $H_c$, $J_c$, Meissner effect.
- $H_c(T)$ formula, type I versus type II table.
- Cooper pair idea; YBCO 92 K.

**Likely questions**

1. *State the Meissner effect.* Expulsion of magnetic flux from a material as it becomes superconducting.
2. *Why are type II used in magnets?* They stay superconducting up to very high fields.
3. *What is a Cooper pair?* Two electrons bound by a phonon mediated attraction.
4. *Why is YBCO important?* It superconducts in liquid nitrogen.
