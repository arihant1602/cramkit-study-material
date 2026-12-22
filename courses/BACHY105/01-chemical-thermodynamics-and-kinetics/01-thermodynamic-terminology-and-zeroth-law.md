---
title: "Thermodynamic Terminology and the Zeroth Law"
summary: "Systems, properties, state and path functions, processes, sign convention, and the zeroth law that defines temperature."
---

# Thermodynamic Terminology and the Zeroth Law

**Thermodynamics** is the study of energy changes: how much heat and work move when matter changes, and which changes can happen on their own. It says nothing about **how fast** a change happens. Speed is the job of chemical kinetics (later topics).

It works with bulk, measurable quantities (pressure, volume, temperature, amount). It does not need any model of atoms.

---

## 1. System, surroundings, boundary

- **System:** the part of the universe you study.
- **Surroundings:** everything else.
- **Boundary:** the real or imaginary surface between them.
- **Universe** = system + surroundings.

| Type of system | Exchanges matter? | Exchanges energy? | Example |
| :--- | :---: | :---: | :--- |
| Open | Yes | Yes | Boiling water in an open pan |
| Closed | No | Yes | Gas in a cylinder with a movable piston |
| Isolated | No | No | Ideal sealed thermos flask |

A boundary that lets heat pass is **diathermal**. One that does not is **adiabatic**.

---

## 2. Properties of a system

- **Extensive** properties depend on how much matter there is: mass, volume, internal energy $U$, enthalpy $H$, entropy $S$, heat capacity $C$.
- **Intensive** properties do not: temperature, pressure, density, molar volume, concentration, refractive index.

> [!TIP]
> Quick test: imagine joining two identical samples. If the value doubles, it is extensive. If it stays the same, it is intensive. The ratio of two extensive properties (mass / volume) is intensive.

---

## 3. State, state function, path function

The **state** of a system is fixed by the values of its variables (for a fixed amount of an ideal gas, any two of $p$, $V$, $T$). The relation between them is the **equation of state**:

$$pV = nRT, \qquad R = 8.314\ \text{J K}^{-1}\text{mol}^{-1}$$

| State function | Path function |
| :--- | :--- |
| Depends only on the initial and final states | Depends on the route taken |
| Has an exact differential ($dU$) | Has an inexact differential ($\delta q$, $\delta w$) |
| Integral over a cycle is zero: $\oint dU = 0$ | Integral over a cycle is generally not zero |
| $U, H, S, G, A, p, V, T$ | heat $q$, work $w$ |

A system does not "contain" heat or work. They exist only while energy is being transferred.

---

## 4. Kinds of process

| Process | Held constant | Useful consequence (closed system, ideal gas) |
| :--- | :--- | :--- |
| Isothermal | $T$ | $\Delta U = 0$, $\Delta H = 0$ |
| Isobaric | $p$ | $q_p = \Delta H$ |
| Isochoric | $V$ | $w = 0$, $q_V = \Delta U$ |
| Adiabatic | no heat flow ($q = 0$) | $\Delta U = w$ |
| Cyclic | returns to start | $\Delta U = \Delta H = \Delta S = 0$ |

### Reversible and irreversible

- A **reversible** process runs through a continuous series of equilibrium states. An infinitesimal change in a variable reverses it. It is infinitely slow and is an ideal limit.
- An **irreversible** (spontaneous) process happens at a finite rate with a finite driving force, such as a gas rushing into a vacuum. Every real process is irreversible.

---

## 5. Sign convention for heat and work

These notes use the **IUPAC (chemistry) convention** everywhere:

$$\Delta U = q + w$$

| Quantity | Positive means | Negative means |
| :--- | :--- | :--- |
| $q$ | heat enters the system | heat leaves the system |
| $w$ | work is done **on** the system (compression) | work is done **by** the system (expansion) |

For pressure-volume work:

$$\delta w = -p_{ext}\,dV$$

> [!WARNING]
> Physics and engineering books often write $\Delta U = q - w$, where $w$ is work done **by** the system. Both are correct inside their own convention. Never mix them in one solution.

---

## 6. The zeroth law

**Thermal equilibrium:** two systems in contact through a diathermal wall are in thermal equilibrium when there is no net flow of heat between them.

> **Zeroth law:** if system A is in thermal equilibrium with system C, and system B is also in thermal equilibrium with C, then A and B are in thermal equilibrium with each other.

```mermaid
flowchart LR
    A["System A"] ---|"equilibrium"| C["System C (thermometer)"]
    B["System B"] ---|"equilibrium"| C
    A -.->|"therefore equilibrium"| B
```

Why it matters:

- It shows there is a property that is equal for all systems in mutual equilibrium. That property is **temperature**.
- It justifies the **thermometer**: the thermometer is system C. If it reads the same for A and B, no heat would flow between A and B.
- It is called "zeroth" because it was stated after the first and second laws but is logically needed before them.

---

## 7. Worked examples

### Example 1: classify the system and process

A reaction is run in a sealed, rigid, insulated steel bomb.

- No matter crosses (sealed), no heat crosses (insulated), no work (rigid, so $dV = 0$).
- So the contents form an **isolated** system and $\Delta U = 0$, even though the temperature can rise a lot (chemical energy turns into thermal energy).

### Example 2: state versus path function

A gas has $\Delta U = +300$ J between states 1 and 2.

| Path | $q$ (J) | $w$ (J) | $\Delta U = q + w$ (J) |
| :--- | ---: | ---: | ---: |
| A | 500 | $-200$ | 300 |
| B | 300 | 0 | 300 |
| C | 0 | 300 | 300 |

$q$ and $w$ change with the path. Their sum does not.

For the reverse change (2 to 1), $\Delta U = -300$ J on any path.

### Example 3: using the equation of state

Find the pressure of 2.00 mol of an ideal gas in 30.0 L at 300 K.

$$p = \frac{nRT}{V} = \frac{2.00 \times 8.314 \times 300}{30.0\times10^{-3}\ \text{m}^3} = 1.663\times10^{5}\ \text{Pa} \approx 1.66\ \text{bar}$$

---

## 8. Common mistakes

- Calling heat or work a state function.
- Saying "isothermal means no heat flows". In an isothermal expansion heat flows **in** so that $T$ stays constant. "No heat flow" is **adiabatic**.
- Saying "isothermal implies $\Delta U = 0$" for every substance. It holds for an **ideal gas**, not for melting ice.
- Using $^\circ$C in gas law or entropy formulas. Use kelvin.
- Using litres with $R = 8.314$ without converting to $\text{m}^3$.

---

## Exam notes

**Memorise**

- Open, closed, isolated: what each exchanges.
- Extensive versus intensive, with three examples of each.
- State functions: $U, H, S, G$. Path functions: $q, w$.
- $\Delta U = q + w$, $\delta w = -p_{ext}dV$, $pV = nRT$.
- Statement of the zeroth law and that it defines temperature.

**Likely questions**

1. *Why is work a path function?* The work equals the area under the $p_{ext}$ versus $V$ curve, and different routes between the same two states enclose different areas.
2. *Is molar volume extensive or intensive?* Intensive, since it is volume divided by amount.
3. *State the zeroth law and give one application.* Two systems each in thermal equilibrium with a third are in equilibrium with each other. It is the basis of thermometry and thermometer calibration.
4. *Can an isothermal process be adiabatic for an ideal gas?* Yes in one special case: free expansion into vacuum, where $q = 0$, $w = 0$ and $T$ is unchanged.
