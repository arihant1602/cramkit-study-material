---
title: "Joining and Cutting Processes"
summary: "Welding, brazing, soldering, mechanical and adhesive joints, and machining operations with cutting parameters."
---

# Joining and Cutting Processes

## Part A: Joining

| Method | Base metal melts? | Filler | Strength |
| :--- | :--- | :--- | :--- |
| Welding | Usually yes | Optional | High |
| Brazing | No | Melts above 450 °C | Medium |
| Soldering | No | Melts below 450 °C | Low |
| Mechanical (bolts, rivets) | No | None | Good; bolts can be removed |
| Adhesive | No | Glue | Joins dissimilar materials |

### 1. Welding

**Welding** produces coalescence of materials by heat, pressure or both, with or without filler.

| Group | Process | Idea |
| :--- | :--- | :--- |
| Gas | Oxy-acetylene | Flame melts metal |
| Arc | SMAW (stick) | Flux coated consumable electrode |
| Arc | GMAW (MIG/MAG) | Continuous wire plus shielding gas |
| Arc | GTAW (TIG) | Non-consumable tungsten electrode, inert gas |
| Arc | SAW | Arc hidden under granular flux |
| Resistance | Spot, seam | Current and pressure; heat $= I^2Rt$ |
| Beam | Laser, electron beam | Narrow, deep, little distortion |
| Solid state | Friction, friction stir | No melting |

```text
        weld bead (fusion zone)
              ___
   ==========/   \==========
   base    |HAZ\_/HAZ|    base metal
   =========================
```

- **Fusion zone:** melted and resolidified.
- **Heat affected zone (HAZ):** not melted but changed by heat; often the weak spot.
- **Flux and shielding gas** keep oxygen and nitrogen away from the molten pool.
- **Joints:** butt, lap, T, corner, edge.
- **Defects:** porosity, slag inclusion, lack of fusion, undercut, cracks, distortion.

### Worked example 1: arc heat input

$$H = \eta\,\frac{VI \times 60}{1000\,v}\ \ \text{kJ/mm}, \qquad v\ \text{in mm/min}$$

24 V, 150 A, travel speed 5 mm/s (300 mm/min). Without efficiency: $VI/5 = 720$ J/mm $= 0.72$ kJ/mm. With $\eta = 0.8$: $0.576$ kJ/mm.

### Worked example 2: spot weld heat

10 kA, contact resistance 100 microohm, 0.2 s: $H = (10^4)^2 (10^{-4})(0.2) = 2000$ J.

## Part B: Cutting (machining)

**Machining** is **subtractive**: a harder tool removes chips to give accurate size and finish.

| Operation | Motion | Machine | Makes |
| :--- | :--- | :--- | :--- |
| Turning | Work rotates, tool feeds | Lathe | Cylinders, tapers, threads |
| Facing | Tool moves radially | Lathe | Flat ends |
| Drilling | Rotating drill feeds | Drill press | Holes |
| Milling | Rotating multi-tooth cutter | Milling machine | Flats, slots, pockets, gears |
| Shaping, planing | Straight line cutting | Shaper, planer | Flat surfaces |
| Grinding | Abrasive wheel | Grinder | Fine finish |
| Boring | Enlarges a hole | Lathe, boring mill | Accurate bores |

**Non-traditional cutting:** laser, plasma, water jet, EDM (spark erosion), ultrasonic.

**Cutting tool needs:** hot hardness, toughness, wear resistance. Materials: high speed steel, carbide, ceramic, CBN, diamond. **Coolant** removes heat, lubricates and washes chips.

### Parameters

$$v = \frac{\pi D N}{1000}\ \text{m/min}, \qquad \text{MRR} = 1000\,v f d\ \text{mm}^3/\text{min}, \qquad t = \frac{L}{fN}$$

$f$ is feed (mm/rev), $d$ depth of cut (mm), $N$ rpm. **Taylor's tool life:** $vT^n = C$.

### Worked example 3: turning

Diameter 50 mm, $N = 600$ rpm, $f = 0.2$ mm/rev, $d = 2$ mm, length 150 mm.

- $v = \pi(50)(600)/1000 = 94.25$ m/min
- MRR $= 37\,699$ mm³/min
- $t = 150/(0.2 \times 600) = 1.25$ min

### Worked example 4: tool life ($n = 0.25$, $C = 300$)

| $v$ (m/min) | 100 | 150 | 200 |
| :--- | ---: | ---: | ---: |
| $T$ (min) | 81.0 | 16.0 | 5.1 |

Doubling the speed cuts life by a factor of 16.

## Mechanical and adhesive joining

| Joint | Permanent? | Typical use |
| :--- | :--- | :--- |
| Bolt and nut | No | Machines, structures |
| Screw | No | Sheet, plastic, wood |
| Rivet | Yes | Aircraft skin, bridges |
| Press or shrink fit | Semi permanent | Bearings, gear hubs |
| Adhesive | Usually yes | Composites, glass, dissimilar materials |

**Welding polarity in DC arc welding:** electrode negative (straight polarity) melts the work more deeply in TIG; electrode positive (reverse) gives a higher wire melting rate in MIG and cleans aluminium oxide.

**Gas welding flames:** neutral (steel), carburising (excess acetylene), oxidising (excess oxygen, used for brass).

## Common mistakes

- Saying brazing melts the base metal.
- Confusing MIG (consumable wire) with TIG (tungsten not consumed).
- Using $D$ in metres in the $\pi DN/1000$ formula.
- Calling machining a forming process.

## Exam notes

**Memorise:** 450 °C boundary, welding types, weld zones, machining operations, three formulas.

**Likely questions**

1. **Brazing against soldering?** Filler melting above or below 450 °C.
2. **What is the HAZ?** Unmelted metal whose structure changed due to heat.
3. **Turning against milling?** Rotating work versus rotating cutter.
4. **Why is shielding gas used?** To protect the molten metal from the air.
5. **Which factor affects tool life most?** Cutting speed.
