---
title: "Mechanisms: Four Bar Linkage and Hexapod"
summary: "Links, kinematic pairs, degrees of freedom, constrained motion, the four bar chain and its inversions with Grashof law, and hexapods."
---

# Mechanisms: Four Bar Linkage and Hexapod

A **mechanism** is a set of bodies connected so that motion of one causes a **definite, predictable** motion of the others. A **machine** is one or more mechanisms that also transmit force and do useful work. **Kinematics** studies the motion alone, without forces.

## 1. Links, pairs, chains

- **Link:** a rigid body that moves relative to others (binary, ternary, quaternary by number of joints).
- **Kinematic pair:** two links in contact with constrained relative motion.
- **Kinematic chain:** links joined by pairs, closed. Fix one link and it becomes a mechanism.

| Pair | Freedoms | Example |
| :--- | :---: | :--- |
| Revolute (turning) | 1 | Door hinge |
| Prismatic (sliding) | 1 | Piston in cylinder |
| Screw | 1 | Bolt and nut |
| Cylindrical | 2 | Shaft free to turn and slide |
| Spherical | 3 | Ball and socket |
| Planar | 3 | Block on a table |

**Lower pair:** surface contact. **Higher pair:** point or line contact (gear teeth, cam and follower).

| Constrained motion | Meaning | Example |
| :--- | :--- | :--- |
| Completely | One definite motion whatever the force direction | Square bar in square hole |
| Incompletely | Several motions possible | Round shaft in round hole |
| Successfully | Made definite by external force | Piston in cylinder, foot step bearing, valve with spring |

## 2. Degrees of freedom

A free rigid body has 6 in space, 3 in a plane. **Kutzbach (Grubler) criterion** for planar mechanisms:

$$F = 3(n - 1) - 2j_1 - j_2$$

$n$ = links, $j_1$ = one-DoF joints, $j_2$ = higher pairs.

| Case | $n$ | $j_1$ | $F$ | Meaning |
| :--- | ---: | ---: | ---: | :--- |
| Three bar | 3 | 3 | 0 | Structure |
| Four bar | 4 | 4 | 1 | Mechanism |
| Five bar | 5 | 5 | 2 | Needs two inputs |

## 3. Four bar mechanism

```text
              B  ________ coupler ________  C
               /                             \
        crank /                               \ rocker (follower)
             /                                 \
          A o--------------- frame --------------o D
```

### Grashof's law

With $s$ shortest, $l$ longest, $p$ and $q$ the others: at least one link can rotate fully if

$$s + l \le p + q$$

| Condition and which link is fixed | Type |
| :--- | :--- |
| Grashof, shortest is **adjacent** to frame (frame next to crank) | Crank rocker |
| Grashof, shortest **is** the frame | Double crank (drag link) |
| Grashof, shortest is the coupler (opposite frame) | Double rocker |
| $s + l > p + q$ | Triple rocker (no full rotation) |
| $s + l = p + q$ | Change point, as in a parallelogram linkage |

An **inversion** is what you get by fixing a different link of the same chain.

Other chains: **slider crank** (IC engine; inversions include the quick return and the rotary engine) and **double slider crank** (elliptical trammel, Scotch yoke, Oldham coupling).

### Worked examples

| Links: frame, crank, coupler, rocker (mm) | $s + l$ | $p + q$ | Result |
| :--- | ---: | ---: | :--- |
| 100, 40, 120, 80 | 160 | 180 | Grashof, crank rocker |
| 40, 100, 120, 80 | 160 | 180 | Grashof, double crank |
| 100, 80, 40, 120 | 160 | 180 | Grashof, double rocker |
| 100, 30, 60, 50 | 130 | 110 | Non-Grashof, triple rocker |

```python
def classify(frame, crank, coupler, rocker):
    L = [frame, crank, coupler, rocker]
    s, p, q, l = sorted(L)
    if s + l > p + q: return "triple rocker"
    if s + l == p + q: return "change point"
    i = L.index(s)
    return {0: "double crank", 2: "double rocker"}.get(i, "crank rocker")
for links in [(100,40,120,80), (40,100,120,80), (100,80,40,120), (100,30,60,50)]:
    print(links, classify(*links))
```

```text
(100, 40, 120, 80) crank rocker
(40, 100, 120, 80) double crank
(100, 80, 40, 120) double rocker
(100, 30, 60, 50) triple rocker
```

Uses: windscreen wiper, pumpjack, sewing machine treadle, bicycle pedalling (with the leg as links), vehicle steering.

## 4. Hexapod mechanisms

"Hexapod" has two meanings.

| | Parallel manipulator (Stewart-Gough platform) | Walking robot |
| :--- | :--- | :--- |
| Structure | Base and platform joined by **six** extendable legs | Body on six legs |
| Motion | 6 DoF: X, Y, Z, roll, pitch, yaw | Walking on rough ground |
| Strength | Stiff, accurate, high load | Stable, fault tolerant |
| Limit | Small workspace | Slow, many actuators |
| Uses | Flight simulators, telescope mirrors, precision machining | Exploration, inspection |

**Tripod gait:** legs 1, 3, 5 (front and rear on one side, middle on the other) lift together while the other three form a stable triangle. **Wave gait** lifts one leg at a time: slower, more stable.

## 5. Common mistakes

- Using $s + l \ge p + q$.
- Forgetting to count the fixed link in $n$.
- Naming the type from lengths without saying which link is fixed.

## Exam notes

**Memorise:** DoF formula, Grashof's law, inversion table, Stewart platform.

**Likely questions**

1. **Mechanism against structure?** $F \ge 1$ versus $F = 0$.
2. **State Grashof's law.** $s + l \le p + q$ for full rotation of a link.
3. **What is an inversion?** A new mechanism by fixing another link.
4. **How many DoF has a Stewart platform?** Six.
5. **Why is six legged walking stable?** Three feet can always be on the ground.
