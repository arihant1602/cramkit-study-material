---
title: "Thermal Engineering Systems and IC Engines"
summary: "Laws of thermodynamics, heat engines, two and four stroke IC engines, SI and CI engines and performance numbers."
---

# Thermal Engineering Systems and IC Engines

A **thermal system** converts or moves heat. A **heat engine** takes heat from a hot source, turns part of it into work and rejects the rest to a cold sink.

## 1. Basics

| Law | Meaning |
| :--- | :--- |
| Zeroth | Defines temperature |
| First | Energy is conserved: $Q - W = \Delta U$ |
| Second | No engine can convert all heat into work |

$$\eta = \frac{W}{Q_H} = 1 - \frac{Q_C}{Q_H}, \qquad \eta_{Carnot} = 1 - \frac{T_C}{T_H}\ \ (\text{kelvin})$$

**Heat transfer:** conduction, convection, radiation.

| Engine type | Fuel burns | Examples |
| :--- | :--- | :--- |
| External combustion | Outside the cylinder; heats a working fluid | Steam engine, steam turbine |
| Internal combustion | Inside the cylinder; gases do the work | Petrol, diesel, gas turbine |

## 2. Parts of an IC engine

```text
       intake valve   spark plug / injector   exhaust valve
              \             |                /
            +--\------------+---------------/--+
            |                                  |  cylinder
            |   TDC - - - - - - - - - - - -    |
            |  [==========  piston  ========]  |
            |   BDC - - - - - - - - - - - -    |
            +----------------+-----------------+
                             |  connecting rod
                             o  crank (crankshaft, flywheel)
```

**TDC, BDC:** top and bottom dead centres. **Stroke** $L$: distance between them. **Bore** $D$: cylinder diameter.

$$V_s = \frac{\pi}{4}D^2L, \qquad r = \frac{V_s + V_c}{V_c}$$

## 3. Four stroke cycle

| Stroke | Piston | Intake valve | Exhaust valve | What happens |
| :--- | :--- | :--- | :--- | :--- |
| Suction | Down | Open | Closed | Charge (SI) or air (CI) enters |
| Compression | Up | Closed | Closed | Temperature and pressure rise |
| Power | Down | Closed | Closed | Combustion pushes the piston |
| Exhaust | Up | Closed | Open | Burnt gas leaves |

One power stroke per **two** crank revolutions.

## 4. Two stroke engine

Ports in the cylinder wall replace valves. One cycle takes **one** revolution: the upward stroke compresses and draws charge into the crankcase; the downward stroke delivers power, then exhausts and scavenges.

| Point | Four stroke | Two stroke |
| :--- | :--- | :--- |
| Power strokes | 1 per 2 revolutions | 1 per revolution |
| Power to weight | Lower | Higher |
| Fuel economy and emissions | Better | Worse (charge escapes) |
| Lubrication | Separate oil sump | Oil mixed with fuel (small engines) |
| Flywheel | Heavier | Lighter |

## 5. SI against CI

| Point | SI (petrol) | CI (diesel) |
| :--- | :--- | :--- |
| Ideal cycle | Otto | Diesel |
| Intake | Air-fuel mixture (port injection); air in direct injection | Air only |
| Ignition | Spark | Heat of compression |
| Compression ratio | About 6 to 11 | About 14 to 22 |
| Efficiency | Lower | Higher |
| Weight, noise | Light, quiet | Heavy, noisy |
| Use | Cars, two wheelers | Trucks, generators |

Ideal efficiencies ($\gamma = 1.4$, cutoff ratio $r_c$):

$$\eta_{Otto} = 1 - \frac{1}{r^{\gamma-1}}, \qquad \eta_{Diesel} = 1 - \frac{1}{r^{\gamma-1}}\cdot\frac{r_c^\gamma - 1}{\gamma(r_c - 1)}$$

| Otto $r$ | 6 | 8 | 10 |
| :--- | ---: | ---: | ---: |
| $\eta$ | 51.2% | 56.5% | 60.2% |

Diesel with $r_c = 2$: $r = 16$ gives 61.4%, $r = 18$ gives 63.2%. Real engines achieve far less.

## 6. Worked examples

### Example 1: displacement

4 cylinders, bore 80 mm, stroke 90 mm: $V_s = 452.4$ cm³ per cylinder, total 1810 cm³. With $r = 9$, clearance volume $V_c = V_s/(r-1) = 56.5$ cm³.

### Example 2: brake power and efficiency

Torque 60 N m at 3000 rpm, fuel 5 kg/h, calorific value 43 MJ/kg.

- $BP = 2\pi NT/60 = 18.85$ kW
- Fuel power $= (5/3600)(43\times10^6) = 59.7$ kW
- Brake thermal efficiency $= 31.6\%$
- Specific fuel consumption $= 5/18.85 = 0.265$ kg/kWh

### Example 3: mechanical efficiency

Indicated power 18.85 kW but brake power 15 kW: $\eta_m = 15/18.85 = 79.6\%$.

## 7. Engine support systems

| System | Job |
| :--- | :--- |
| Fuel | Carburettor or injectors meter the fuel |
| Ignition (SI) | Battery, coil, spark plug |
| Cooling | Air fins, or water jacket with radiator |
| Lubrication | Oil reduces friction and wear |
| Exhaust | Silencer and catalytic converter |

**Valve timing:** in real engines valves open a little before and close a little after the dead centres, to use the inertia of the gases.

**Emissions:** CO and unburnt hydrocarbons (incomplete combustion), NOx (high temperature), soot (mainly diesel).

## 8. Common mistakes

- Counting a power stroke every revolution in a four stroke.
- Using Celsius in the Carnot formula.
- Saying a diesel engine has a spark plug.
- Including clearance volume in displacement.

## Exam notes

**Memorise:** four strokes with valve positions, SI versus CI, 2 versus 4 stroke, $BP$ formula.

**Likely questions**

1. **Why is a diesel more efficient?** Higher compression ratio.
2. **What is the flywheel for?** Stores energy to carry the engine through non-power strokes.
3. **What ignites diesel?** Hot compressed air.
4. **Define compression ratio.** Total volume at BDC over clearance volume.
5. **Internal against external combustion?** Where the fuel burns.
