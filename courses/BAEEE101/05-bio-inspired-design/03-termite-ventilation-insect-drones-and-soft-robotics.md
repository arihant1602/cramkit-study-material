---
title: "Case Studies: Termite Ventilation, Insect Drones and Soft Robotics"
summary: "Passive building ventilation inspired by termite mounds, flapping insect inspired drones, swarms, and soft robots."
---

# Case Studies: Termite Ventilation, Insect Drones and Soft Robotics

## Part A: Termite mounds and green buildings

### 1. The natural system

Some African and Asian termites (for example *Macrotermes*) build tall mounds with a network of tunnels and porous walls. The mound **exchanges gases** for a colony that produces heat and carbon dioxide.

- **Wind** blowing over the mound creates pressure differences that push air through.
- **Stack effect:** warm air rises and draws in cooler air.
- **Daily temperature swings** drive air back and forth, a bit like a lung.
- Thick soil gives **thermal mass**, which smooths temperature changes.

> [!NOTE]
> The popular picture of a mound holding a perfectly constant temperature by chimney flow is simplified. Field studies show nest temperature largely follows the soil, and the mound mainly helps with gas exchange.

### 2. The building: Eastgate Centre, Harare

Designed by architect **Mick Pearce** with Arup engineers and opened in 1996, this office and shopping block uses the idea instead of conventional air conditioning.

```text
             ^        ^        ^      chimneys release warm air
            | |      | |      | |
        +---+ +------+ +------+ +---+
        |    ^        ^        ^    |  warm air rises up a central stack
        |  [floor]  [floor]  [floor]|
        |    ^        ^        ^    |  cool air is drawn in low down
        +----+--------+--------+----+
             ^ fans push night air through hollow floor slabs
```

- At **night**, cool air is flushed through the concrete, which stores the coolness.
- By **day**, the cool mass absorbs heat; warm air rises out through chimneys.
- Fans are used, so it is **low energy**, not zero energy.

### Worked example 1: stack effect pressure

$$\Delta p \approx \rho g h \frac{\Delta T}{T_i}$$

With $\rho = 1.2$ kg/m³, a 20 m stack, inside air 303 K and outside 293 K: $\Delta p = 1.2 \times 9.81 \times 20 \times 10/303 = 7.8$ Pa. The pressure is small, which is why ducts must be wide and smooth.

**Uses:** natural ventilation, atria, solar chimneys. **Limits:** works best with cool nights and depends on climate.

## Part B: Insect inspired drones

### 1. What insects do well

Hovering, sharp turns, flying in gusts and landing anywhere, with tiny brains. Insects flap their wings and use unsteady aerodynamics, such as a **leading edge vortex** that increases lift.

| Insect feature | Engineering version |
| :--- | :--- |
| Flapping, twisting wings | Flapping wing micro air vehicles (for example Harvard's RoboBee) |
| Compound eyes | Wide angle, optic flow sensors |
| Halteres of flies (balance organs) | Vibrating gyroscope principle |
| Flexible bodies surviving collisions | Foldable or cage protected frames |
| Swarms following simple local rules | Drone swarms |

**Swarm rules:** keep apart (separation), match neighbours' heading (alignment), stay with the group (cohesion). No central controller is needed.

**Uses:** search in collapsed buildings, crop monitoring, inspection, pollination research.
**Limits:** tiny batteries, short flight time, little payload.

### Worked example 2: scaling

Scale every length by $L$. Weight goes as $L^3$, but wing and surface areas as $L^2$. At $L = 0.1$: weight becomes $1/1000$, area $1/100$, so weight per unit area falls to $1/10$. Small flyers live in a different physical world: viscosity matters more, and a small version of an aeroplane does not work well.

## Part C: Soft robotics

**Soft robots** are built from compliant materials (silicone, rubber, fabric, gels), inspired by the **octopus arm**, elephant trunk, worms and caterpillars, which have no rigid joints.

| Point | Rigid robot | Soft robot |
| :--- | :--- | :--- |
| Body | Metal links and joints | Continuous flexible body |
| Degrees of freedom | Few, well defined | Practically unlimited |
| Safety near people | Needs guards or sensing | Naturally gentle |
| Precision and force | High | Lower |
| Control | Well understood | Difficult |

**Actuation:** pneumatic chambers (air inflates one side so it bends), tendons or cables, shape memory alloys, electroactive polymers.

```text
   pneumatic bending finger
   unpressurised          pressurised
   [][][][][]             [ ][ ][ ]_
   ==========             ========== \      chambers expand on top,
   (stiff base layer)                 )     the inextensible base curls
```

### Worked example 3: gripper force

A soft pad of area 4 cm² pressed by an internal gauge pressure of 50 kPa gives at most $F = 50\,000 \times 4 \times 10^{-4} = 20$ N, before losses in stretching the material. A two finger grip with friction coefficient 0.8 could then hold $2 \times 0.8 \times 20 = 32$ N, about 3.3 kg.

**Uses:** handling fruit and food, surgery and endoscopy tools, rehabilitation gloves, exploring narrow spaces.

## Common mistakes

- Saying Eastgate uses no electricity or no fans.
- Describing termites as cooling the mound by evaporation only.
- Assuming a drone with more than one rotor is insect inspired. The inspiration must be in the principle.
- Saying soft robots are stronger or more precise than rigid ones.

## Exam notes

**Memorise:** Eastgate and Harare, stack effect and thermal mass, leading edge vortex, swarm rules, octopus and pneumatic actuation.

**Likely questions**

1. **Which building copies termite mounds?** Eastgate Centre, Harare.
2. **What is the stack effect?** Warm, less dense air rises and draws in cooler air.
3. **Why use flapping wings for tiny drones?** Unsteady lift mechanisms work well at small scale.
4. **Name two soft actuators.** Pneumatic chambers, shape memory alloy.
5. **Advantage of a soft gripper?** Holds delicate and irregular objects safely.
