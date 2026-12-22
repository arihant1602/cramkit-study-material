---
title: "Bipolar Junction Transistor"
summary: "BJT structure, current relations, configurations, characteristic curves, regions of operation, biasing and switching."
---

# Bipolar Junction Transistor

A **BJT** is a three layer device in which a **small base current controls a large collector current**. It is used as an amplifier and as a switch. "Bipolar" means both electrons and holes take part.

## 1. Structure

| Terminal | Doping | Size | Job |
| :--- | :--- | :--- | :--- |
| Emitter (E) | Heaviest | Moderate | Injects carriers |
| Base (B) | Light | Very thin | Controls the flow |
| Collector (C) | Moderate | Largest | Collects carriers, removes heat |

Two types: **NPN** and **PNP**.

```text
   NPN                               PNP

          o C                               o C
         /                                 /
   B o--|                            B o--|
         \                                 \
          >  arrow points OUT               <  arrow points IN
           o E                               o E
```

Memory aid: **NPN: Not Pointing iN**.

## 2. How an NPN works (active region)

1. The base-emitter junction is **forward** biased: electrons flow from emitter into base.
2. The base is thin and lightly doped, so very few electrons recombine there.
3. The collector-base junction is **reverse** biased: its field sweeps the electrons into the collector.
4. Only the small recombination current flows out of the base lead.

$$I_E = I_B + I_C$$

$$\alpha = \frac{I_C}{I_E}, \qquad \beta = \frac{I_C}{I_B}, \qquad \beta = \frac{\alpha}{1-\alpha}, \qquad \alpha = \frac{\beta}{\beta+1}$$

$\alpha$ is just under 1; $\beta$ is typically 50 to 300. For $\beta = 100$, $\alpha = 0.990$. For $\alpha = 0.98$, $\beta = 49$.

## 3. Regions of operation

| Region | BE junction | CB junction | Behaviour | Use |
| :--- | :--- | :--- | :--- | :--- |
| Cut-off | Reverse | Reverse | $I_C \approx 0$ | Open switch |
| Active | Forward | Reverse | $I_C = \beta I_B$ | Amplifier |
| Saturation | Forward | Forward | $V_{CE} \approx 0.2$ V | Closed switch |
| Reverse active | Reverse | Forward | Poor gain | Rare |

## 4. Configurations

| Property | Common base | Common emitter | Common collector |
| :--- | :--- | :--- | :--- |
| Input resistance | Low | Medium | High |
| Output resistance | High | Medium | Low |
| Current gain | About $\alpha$ (below 1) | $\beta$ | $\beta+1$ |
| Voltage gain | High | High | Just below 1 |
| Phase shift | 0 | 180 degrees | 0 |
| Use | High frequency | General amplifier | Buffer (emitter follower) |

### Characteristics (common emitter)

- **Input:** $I_B$ against $V_{BE}$ at constant $V_{CE}$. Looks like a diode curve.
- **Output:** $I_C$ against $V_{CE}$ for several $I_B$.

```text
  IC
   |    ____________________  IB = 60 uA
   |   /
   |  |  __________________   IB = 40 uA
   |  | /
   |  |/ __________________   IB = 20 uA
   |  | /
   |__|/___________________   IB = 0 (cut-off)
   +------------------------------ VCE
     saturation |   active
```

The **load line** $V_{CE} = V_{CC} - I_CR_C$ joins $(V_{CC}, 0)$ and $(0, V_{CC}/R_C)$. Where it meets the curve for the chosen $I_B$ is the **Q point**.

## 5. Worked examples

### Example 1: fixed bias

$V_{CC} = 12$ V, $R_B = 470$ k, $R_C = 2.2$ k, $\beta = 100$, $V_{BE} = 0.7$ V.

- $I_B = (12 - 0.7)/470\text{k} = 24.04\ \mu$A
- $I_C = 100 I_B = 2.404$ mA
- $V_{CE} = 12 - (2.404)(2.2) = 6.71$ V
- Saturation current $= 12/2.2\text{k} = 5.45$ mA, and $I_C$ is below it, so the BJT is **active**.

If $\beta$ doubles to 200, $I_C = 4.81$ mA and $V_{CE} = 1.42$ V. The Q point moves a lot: fixed bias is unstable.

### Example 2: voltage divider bias

$V_{CC} = 12$ V, $R_1 = 47$ k, $R_2 = 10$ k, $R_C = 3.3$ k, $R_E = 1$ k.

Thevenin at the base: $V_{th} = 12 \times 10/57 = 2.105$ V, $R_{th} = 47 \parallel 10 = 8.246$ k.

$$I_B = \frac{V_{th} - 0.7}{R_{th} + (\beta+1)R_E}, \qquad V_{CE} = V_{CC} - I_CR_C - I_ER_E$$

| $\beta$ | $I_B$ | $I_C$ | $V_{CE}$ |
| ---: | ---: | ---: | ---: |
| 100 | 12.86 microamp | 1.286 mA | 6.46 V |
| 200 | 6.72 microamp | 1.343 mA | 6.22 V |

Doubling $\beta$ barely moves the Q point. This is why divider bias is preferred.

### Example 3: BJT as a switch

A load draws current through $R_C = 1$ k from 5 V. $\beta = 100$, $R_B = 10$ k, input 5 V.

- $I_{C,sat} = (5 - 0.2)/1000 = 4.8$ mA
- Base current needed $= 4.8/100 = 48\ \mu$A
- Actual $I_B = (5-0.7)/10\text{k} = 430\ \mu$A, far above 48, so firmly **saturated** (output about 0.2 V).
- Input 0 V: cut-off, output 5 V. This is a logic inverter.

A **Darlington pair** connects two transistors so that the gain is about $\beta_1\beta_2$.

## 6. Common mistakes

- Using $I_C = \beta I_B$ in saturation. There $I_C < \beta I_B$.
- Forgetting $(\beta+1)$ on $R_E$.
- Thinking a BJT is two separate diodes back to back. The thin base is essential.
- Reversing the arrow direction of NPN and PNP.

## Exam notes

**Memorise:** $I_E = I_B + I_C$, $\alpha$ and $\beta$ relations, region table, configuration table.

**Likely questions**

1. **Why is the base thin and lightly doped?** To minimise recombination so most carriers reach the collector.
2. **Why is the collector the largest?** To dissipate heat.
3. **Which configuration is used for amplification and why?** CE: both current and voltage gain.
4. **Is a BJT voltage or current controlled?** Commonly treated as current controlled.
5. **Conditions for active region?** BE forward, CB reverse.
