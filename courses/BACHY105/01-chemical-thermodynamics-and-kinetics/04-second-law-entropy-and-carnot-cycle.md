---
title: "Second Law, Entropy and the Carnot Cycle"
summary: "Statements of the second law, entropy and its calculation, the Clausius inequality, and the Carnot heat engine and refrigerator."
---

# Second Law, Entropy and the Carnot Cycle

The first law allows a cup of cold tea to reheat itself by cooling the room. Energy would be conserved. It never happens. The **second law** gives natural processes their direction.

---

## 1. Statements

- **Clausius:** heat cannot pass by itself from a colder body to a hotter body.
- **Kelvin-Planck:** no cyclic process can take heat from one reservoir and convert all of it into work.
- **Entropy form:** the entropy of an isolated system increases in any spontaneous process.

$$\Delta S_{universe} = \Delta S_{sys} + \Delta S_{surr} \ge 0$$

| $\Delta S_{universe}$ | Process is |
| :--- | :--- |
| $> 0$ | spontaneous (irreversible) |
| $= 0$ | reversible, or at equilibrium |
| $< 0$ | impossible as written (the reverse is spontaneous) |

---

## 2. Entropy

**Entropy** $S$ measures how widely energy and particles are spread. Statistically, $S = k_B\ln W$, where $W$ is the number of microscopic arrangements. "Disorder" is a rough picture of this.

**Thermodynamic definition:**

$$dS = \frac{\delta q_{rev}}{T} \qquad \text{unit: J K}^{-1}$$

$S$ is a state function. To find $\Delta S$ for an irreversible change, **invent a reversible path** between the same two states and integrate along it.

### Clausius inequality

$$dS \ge \frac{\delta q}{T}$$

Equality holds for reversible changes. For an isolated system $\delta q = 0$, so $dS \ge 0$.

---

## 3. Entropy changes you must know

For $n$ moles of ideal gas:

| Change | $\Delta S$ of the system |
| :--- | :--- |
| Isothermal | $nR\ln(V_2/V_1) = -nR\ln(p_2/p_1)$ |
| Heating at constant $V$ | $nC_V\ln(T_2/T_1)$ |
| Heating at constant $p$ | $nC_p\ln(T_2/T_1)$ |
| General, $T$ and $V$ | $nC_V\ln(T_2/T_1) + nR\ln(V_2/V_1)$ |
| General, $T$ and $p$ | $nC_p\ln(T_2/T_1) - nR\ln(p_2/p_1)$ |
| Phase change at its transition temperature | $\Delta H_{trans}/T_{trans}$ |
| Reversible adiabatic | 0 (isentropic) |

For the surroundings (a large reservoir at $T$):

$$\Delta S_{surr} = \frac{-q_{sys}}{T}$$

---

## 4. Carnot cycle

An ideal engine working between a hot reservoir $T_h$ and a cold reservoir $T_c$, using reversible steps only.

```mermaid
flowchart LR
    A["A to B: isothermal expansion at Th"] --> B["B to C: adiabatic expansion, cools to Tc"]
    B --> C["C to D: isothermal compression at Tc"]
    C --> D["D to A: adiabatic compression, warms to Th"]
    D --> A
```

| Step | $\Delta U$ | $q$ | $w$ |
| :--- | :--- | :--- | :--- |
| A to B | 0 | $q_h = nRT_h\ln(V_B/V_A)$ | $-q_h$ |
| B to C | $nC_V(T_c - T_h)$ | 0 | $nC_V(T_c - T_h)$ |
| C to D | 0 | $q_c = nRT_c\ln(V_D/V_C)$, negative | $-q_c$ |
| D to A | $nC_V(T_h - T_c)$ | 0 | $nC_V(T_h - T_c)$ |

The two adiabatic works cancel. The adiabats give $T_hV_B^{\gamma-1} = T_cV_C^{\gamma-1}$ and $T_hV_A^{\gamma-1} = T_cV_D^{\gamma-1}$, so $V_B/V_A = V_C/V_D$.

### Efficiency

$$\eta = \frac{\text{work obtained}}{\text{heat taken in}} = \frac{q_h + q_c}{q_h} = 1 + \frac{q_c}{q_h} = 1 - \frac{T_c}{T_h}$$

Consequences:

- $\eta < 1$ unless $T_c = 0$ K.
- **Carnot theorem:** no engine between the same two temperatures beats a reversible one, and all reversible ones have the same $\eta$, whatever the working substance.
- From $\eta$: $\dfrac{q_h}{T_h} + \dfrac{q_c}{T_c} = 0$, which is how entropy was discovered as a state function.

### Run backwards: refrigerator and heat pump

$$\text{COP}_{ref} = \frac{T_c}{T_h - T_c}, \qquad \text{COP}_{hp} = \frac{T_h}{T_h - T_c}$$

---

## 5. Worked examples

### Example 1: full Carnot cycle

1 mol monatomic gas, $T_h = 500$ K, $T_c = 300$ K, $V_A = 10$ L, $V_B = 20$ L.

The adiabats give $V_C = 43.03$ L and $V_D = 21.52$ L.

| Step | $q$ (J) | $w$ (J) |
| :--- | ---: | ---: |
| A to B | $+2881$ | $-2881$ |
| B to C | 0 | $-2494$ |
| C to D | $-1729$ | $+1729$ |
| D to A | 0 | $+2494$ |
| **Total** | $+1153$ | $-1153$ |

$$\eta = \frac{1153}{2881} = 0.400 = 1 - \frac{300}{500}$$

### Example 2: supercooled water freezing at $-10^\circ$C

Is it spontaneous? Data: $\Delta_{fus}H = 6010$ J mol$^{-1}$ at 273.15 K; $C_{p}$(water) = 75.3, $C_p$(ice) = 37.7 J K$^{-1}$ mol$^{-1}$.

The direct change is irreversible, so use a reversible path: warm the water to 273.15 K, freeze it, cool the ice to 263.15 K.

$$\Delta S_{sys} = 75.3\ln\frac{273.15}{263.15} - \frac{6010}{273.15} + 37.7\ln\frac{263.15}{273.15} = -20.60\ \text{J K}^{-1}$$

By Kirchhoff, $\Delta H$ at 263.15 K $= -6010 + (75.3 - 37.7)(10) = -5634$ J.

$$\Delta S_{surr} = \frac{+5634}{263.15} = +21.41\ \text{J K}^{-1}$$

$$\Delta S_{univ} = -20.60 + 21.41 = +0.81\ \text{J K}^{-1} > 0$$

Spontaneous, even though the system entropy falls.

### Example 3: phase changes of water

- Fusion: $\Delta S = 6010/273.15 = 22.0$ J K$^{-1}$ mol$^{-1}$.
- Vaporisation: $\Delta S = 40670/373.15 = 109.0$ J K$^{-1}$ mol$^{-1}$.

Gas formation gains far more entropy than melting.

### Example 4: heating and expansion

- Heating 1 mol water from 298.15 to 373.15 K: $\Delta S = 75.3\ln(373.15/298.15) = 16.9$ J K$^{-1}$.
- 2 mol ideal gas expanding isothermally to three times the volume: $\Delta S = 2R\ln 3 = 18.3$ J K$^{-1}$.

If that expansion is into vacuum, $q = 0$ so $\Delta S_{surr} = 0$ and $\Delta S_{univ} = 18.3$ J K$^{-1}$. If it is reversible, $\Delta S_{surr} = -18.3$ and $\Delta S_{univ} = 0$.

---

## Two more entropy problems

### Example 5: mixing hot and cold water

1 mol of water at 300 K meets 1 mol at 400 K in an insulated, pressurised vessel (both stay liquid). The final temperature is 350 K.

$$\Delta S = 75.3\ln\frac{350}{300} + 75.3\ln\frac{350}{400} = +1.55\ \text{J K}^{-1}$$

The cold water gains more entropy than the hot water loses, so heat flow from hot to cold is spontaneous.

### Example 6: mixing two ideal gases

1 mol each of two gases at the same $T$ and $p$ mix:

$$\Delta S_{mix} = -nR\sum x_i\ln x_i = -2(8.314)(0.5\ln0.5 + 0.5\ln0.5) = 11.5\ \text{J K}^{-1}$$

With $\Delta H_{mix} = 0$, $\Delta G_{mix} = -T\Delta S = -3.43$ kJ at 298 K.

---

## 6. Common mistakes

- Computing $\Delta S = q/T$ with the **irreversible** heat.
- Using $^\circ$C in $\eta = 1 - T_c/T_h$.
- Saying "entropy of the system must increase". Only the total must.
- Forgetting the surroundings.

---

## Exam notes

**Memorise**

- Clausius and Kelvin-Planck statements.
- $dS = \delta q_{rev}/T$ and the ideal gas formulas.
- Four Carnot steps and $\eta = 1 - T_c/T_h$.

**Likely questions**

1. *Derive the efficiency of the Carnot engine.* Use the step table, cancel the adiabatic works, and use $V_B/V_A = V_C/V_D$.
2. *Why is $\eta$ never 100 percent?* Some heat must be dumped to the cold reservoir; full conversion needs $T_c = 0$ K.
3. *$\Delta S$ for a reversible adiabatic process?* Zero, since $\delta q_{rev} = 0$.
4. *An engine runs between 600 K and 300 K. Maximum work from 1000 J of heat?* $1000 \times (1 - 0.5) = 500$ J.
