---
title: "Design Challenges and Design Metrics"
summary: "The competing metrics of embedded design, NRE cost and unit cost trade-offs, time to market, and how challenges are met."
---

# Design Challenges and Design Metrics

## The idea

Building something that works is only the first step. It must also be cheap enough, small enough, run long enough on a battery, respond fast enough and reach the market in time. These pull against each other: improving one often worsens another.

## Definition

A **design metric** is a measurable feature of an implementation. The central **design challenge** is to meet the required functionality while optimising many metrics at once.

## The metrics

| Metric | Meaning |
| --- | --- |
| Unit cost | Cost of making each copy, excluding NRE |
| NRE cost | Non-recurring engineering cost: one-time design and tooling cost |
| Size | Board area, gates, bytes of memory |
| Performance | Execution time (latency) or work per second (throughput) |
| Power | Affects battery life and heat |
| Flexibility | Ability to change function without a large NRE |
| Time to prototype | Time to build a working version |
| Time to market | Time until it can be sold |
| Maintainability | Ease of later changes, especially by new engineers |
| Correctness and safety | Does what it should and does no harm |

```mermaid
flowchart TD
    P["Better performance"] -->|"tends to raise"| W["Power"]
    P -->|"tends to raise"| S["Size and unit cost"]
    F["More flexibility"] -->|"tends to lower"| P
    N["Lower unit cost by custom chip"] -->|"raises"| NRE["NRE cost and design time"]
```

## Challenges and how designers meet them

| Challenge | Typical remedy |
| --- | --- |
| Meeting deadlines | Choose a suitable processor, use interrupts and real-time scheduling, add hardware accelerators |
| Low power | Sleep modes, lower clock and voltage, switch off unused peripherals |
| Limited memory | Code optimisation, compact data types, compression |
| Cost | Higher integration (SoC), standard parts |
| Harsh environment | Rugged enclosure, industrial temperature parts, shielding, filtering |
| Reliability | Watchdog timer, redundancy, self test |
| Testing without the final hardware | Simulators, emulators, evaluation boards |
| Upgradability | Flash memory, over-the-air update, modular software |
| Security | Secure boot, encryption, authentication |

## NRE and unit cost

$$\text{total cost} = \text{NRE} + (\text{unit cost} \times N)$$

$$\text{per-product cost} = \frac{\text{total cost}}{N} = \frac{\text{NRE}}{N} + \text{unit cost}$$

where $N$ is the number of units. A large NRE is spread thin at high volume.

### Worked example: which technology?

| Option | NRE (rupees) | Unit cost (rupees) |
| --- | --- | --- |
| A (off-the-shelf board) | 2,000 | 100 |
| B (FPGA) | 30,000 | 30 |
| C (custom ASIC) | 100,000 | 2 |

**Totals**

| N | A | B | C |
| --- | --- | --- | --- |
| 100 | 12,000 | 33,000 | 100,200 |
| 1,000 | 102,000 | 60,000 | 102,000 |
| 5,000 | 502,000 | 180,000 | 110,000 |

**Break-even points**

- A = B: $2000 + 100N = 30000 + 30N$, so $N = 400$.
- B = C: $30000 + 30N = 100000 + 2N$, so $N = 2500$.

**Answer:** choose A below 400 units, B from 400 to 2500, and C above 2500. (A and C also meet at $N = 1000$, but B is cheaper than both there.)

```plot
y = 2000 + 100*x
y = 30000 + 30*x
y = 100000 + 2*x
x: 0, 4000
y: 0, 250000
```

## Time to market

Products have a **market window**. A simple model draws the sales curve as a triangle with total life $2W$ and peak at $W$. A delay $D$ lowers the triangle, and the fraction of revenue lost is

$$\text{loss fraction} = \frac{D(3W - D)}{2W^2}$$

### Worked example

Product life is 52 weeks, so $W = 26$. The product is late by $D = 4$ weeks.

$$\text{loss} = \frac{4 \times (78 - 4)}{2 \times 676} = \frac{296}{1352} = 0.219$$

About **22 percent** of revenue is lost by a delay of only four weeks.

## Challenges for a sample product

For a vehicle tracking unit: 24x7 operation needs low power and a backup battery; dust, heat and vibration need a sealed rugged enclosure; tall buildings weaken GPS, so combine GPS with cellular position and motion sensors; loss of network needs local storage and later upload; location data needs encryption.

Always answer design questions this way: **state the challenge, then give your design's response to it.**

## Common mistakes

- Mixing up NRE with unit cost. NRE is paid once.
- Choosing by unit cost alone and ignoring volume.
- Confusing latency (time for one task) with throughput (tasks per second).
- Listing challenges with no link to the given scenario.

## Exam notes

**Memorise:** the metric list; total and per-product cost formulas; the revenue loss formula; challenge and remedy pairs.

**Likely questions**

1. *What is NRE cost?* The one-time cost of designing the system, paid regardless of how many units are made.
2. *Why is time to market important?* A late product misses the period of highest demand and loses revenue that cannot be recovered.
3. *Name three conflicting metrics.* Performance, power and unit cost: a faster processor usually draws more power and costs more.
4. *How is flexibility obtained?* By implementing functions in software on a programmable processor, at some cost in speed and power.
