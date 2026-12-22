---
title: "Electromechanical Energy Conversion and the DC Motor"
summary: "Faraday and force laws, energy flow in machines, DC machine construction, back EMF, torque, speed control and starting."
---

# Electromechanical Energy Conversion and the DC Motor

An **electrical machine** converts energy between electrical and mechanical forms through a **magnetic field**. A **motor** takes electrical input and gives mechanical output. A **generator** does the reverse.

## 1. The two laws behind every machine

| Law | Statement | Formula |
| :--- | :--- | :--- |
| Faraday (generator action) | A changing flux linkage induces an EMF | $e = N\,d\phi/dt$ |
| Motional EMF | A conductor cutting flux gets an EMF | $e = Blv$ |
| Force on conductor (motor action) | A current-carrying conductor in a field feels a force | $F = BIl$ |
| Lenz | The induced effect opposes its cause | The minus sign |

- **Fleming's left hand rule:** motors. Thumb = force, first finger = field, second finger = current.
- **Fleming's right hand rule:** generators. Thumb = motion, first finger = field, second finger = induced current.

### Energy balance

$$\text{Electrical input} = \text{Mechanical output} + \text{Change in field energy} + \text{Losses}$$

The magnetic field is the **coupling medium**. It stores energy but, over a full cycle in steady running, gives no net energy of its own.

## 2. DC machine construction

| Part | Role |
| :--- | :--- |
| Yoke (frame) | Mechanical support and flux path |
| Pole cores and field winding | Produce the main flux |
| Armature core (laminated) | Rotating iron with slots |
| Armature winding | Where EMF is induced and force acts |
| Commutator | Reverses coil connections so torque stays in one direction |
| Carbon brushes | Carry current to the commutator |

```text
                 field flux (left to right)
        +---+   - - - - - - - - - - - - >   +---+
        | N |        (X)          (.)       | S |
        +---+         armature rotor        +---+
                  (X) current into page
                  (.) current out of page
     The two conductors feel forces in opposite directions: a torque.
```

## 3. Principle of the DC motor

Current in the armature conductors, sitting in the field of the poles, produces forces $F = BIl$. Conductors on opposite sides push in opposite directions, giving a **torque**. The commutator reverses the current in each coil as it passes the neutral plane, so the torque never reverses.

### Back EMF

The rotating armature also cuts flux, so it generates an EMF that **opposes** the supply:

$$E_b = \frac{P\phi Z N}{60A}$$

$P$ = poles, $\phi$ = flux per pole (Wb), $Z$ = total armature conductors, $N$ = rpm, $A$ = parallel paths ($A = 2$ for wave winding, $A = P$ for lap winding).

$$V = E_b + I_aR_a$$

Back EMF is self-regulating: more load slows the motor, $E_b$ falls, and more current flows to make more torque.

### Torque and speed

Multiply $V = E_b + I_aR_a$ by $I_a$: $VI_a = E_bI_a + I_a^2R_a$. So $E_bI_a$ is the power converted to mechanical form, and $E_b I_a = T\omega$.

$$T = \frac{PZ}{2\pi A}\phi I_a \;\Rightarrow\; T \propto \phi I_a, \qquad N \propto \frac{V - I_aR_a}{\phi}$$

## 4. Types

| Type | Field connection | Speed with load | Torque | Uses |
| :--- | :--- | :--- | :--- | :--- |
| Shunt | Parallel with armature | Nearly constant | $T \propto I_a$ | Lathes, fans, pumps |
| Series | In series with armature | Falls sharply | $T \propto I_a^2$ before saturation | Traction, cranes, starters |
| Compound | Both | In between | High starting | Presses, rolling mills |
| Permanent magnet (PMDC) | Magnets | Nearly linear drop | $T \propto I_a$ | Toys, wipers, small drives |

A **series motor must never run unloaded**: flux becomes very small and speed rises dangerously.

## 5. Speed control and starting

From $N \propto (V - I_aR_a)/\phi$:

| Method | Changes | Speed range |
| :--- | :--- | :--- |
| Armature voltage control | $V$ (by a chopper or rectifier) | Below rated |
| Field (flux) control | Weaken $\phi$ | Above rated |
| Armature resistance control | Add series $R$ | Below rated, wasteful |

At start $N = 0$, so $E_b = 0$ and $I_a = V/R_a$ is very large. A **starter** adds resistance (3-point or 4-point starter) or ramps the voltage.

## 6. Worked examples

### Example 1: back EMF and torque

220 V motor, $R_a = 0.5\ \Omega$, $I_a = 40$ A, 1500 rpm.

- $E_b = 220 - 40 \times 0.5 = 200$ V
- Converted power $= 200 \times 40 = 8000$ W
- $\omega = 2\pi(1500)/60 = 157.08$ rad/s
- $T = 8000/157.08 = 50.93$ N m

### Example 2: load change (flux constant)

The same motor's current drops to 10 A.

- $E_{b2} = 220 - 5 = 215$ V
- $N_2 = 1500 \times 215/200 = 1612.5$ rpm

### Example 3: starting

- Direct start current $= 220/0.5 = 440$ A, which is 11 times normal.
- To limit it to 60 A (1.5 times 40 A): $R_{start} = 220/60 - 0.5 = 3.17\ \Omega$.

### Example 4: shunt motor efficiency

230 V shunt motor, line current 42 A, $R_{sh} = 115\ \Omega$, $R_a = 0.25\ \Omega$, rotational (iron plus mechanical) losses 600 W.

| Quantity | Value |
| :--- | ---: |
| $I_{sh} = 230/115$ | 2 A |
| $I_a = 42 - 2$ | 40 A |
| $E_b = 230 - 40(0.25)$ | 220 V |
| Input $230 \times 42$ | 9660 W |
| Field copper loss $230 \times 2$ | 460 W |
| Armature copper loss $40^2 \times 0.25$ | 400 W |
| Converted $E_bI_a$ | 8800 W |
| Output $8800 - 600$ | 8200 W |
| Efficiency | 84.9% |

### Example 5: EMF equation

4 poles, 480 conductors, 20 mWb per pole, 1000 rpm.

- Wave ($A=2$): $E = 4(0.02)(480)(1000)/(60 \times 2) = 320$ V
- Lap ($A=4$): $E = 160$ V

## 7. Common mistakes

- Using line current as armature current in a shunt motor.
- Using $A = P$ for wave winding.
- Saying back EMF aids the supply.
- Forgetting that weakening the field **raises** speed.

## Exam notes

**Memorise:** $V = E_b + I_aR_a$, the EMF equation, $T \propto \phi I_a$, commutator function, the types and one use each.

**Likely questions**

1. **State the principle of a DC motor.** A current-carrying conductor in a magnetic field experiences a force.
2. **What is the significance of back EMF?** It limits current and makes the motor self-regulating.
3. **Why is a starter needed?** Back EMF is zero at start, so current would be very large.
4. **Which motor for electric traction?** DC series (high starting torque); modern trains often use AC drives.
5. **Function of the commutator?** Converts between the alternating current in coils and DC at the terminals, keeping torque unidirectional.
