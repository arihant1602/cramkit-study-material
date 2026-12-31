---
title: "Cost and Effort Estimation with COCOMO"
summary: "Human resources, time scale and cost from basic and intermediate COCOMO, with worked numericals."
---

# Cost and Effort Estimation with COCOMO

## The idea in plain language

Three questions: how many **people**, how long (**time scale**) and how much **money**. COCOMO (Constructive Cost Model, Boehm 1981) answers them from size.

Other techniques: expert judgement (Delphi), analogy, decomposition (WBS or function based) and empirical models. Use at least two and compare.

## Human resources and cost

Plan who is needed (skills, number, start and end) and what else: reusable components, tools, hardware. Cost includes salaries, overheads, hardware, software, travel and training.

$$\text{Staff} = \frac{E}{D} \qquad \text{Cost} = E \times \text{cost per person-month}$$

## Basic COCOMO

$$E = a(KLOC)^b \qquad D = c(E)^d$$

| Mode | Project | $a$ | $b$ | $c$ | $d$ |
|---|---|---|---|---|---|
| Organic | Small, familiar team, flexible | 2.4 | 1.05 | 2.5 | 0.38 |
| Semidetached | Medium, mixed experience | 3.0 | 1.12 | 2.5 | 0.35 |
| Embedded | Tight hardware, rules, timing | 3.6 | 1.20 | 2.5 | 0.32 |

Typical guides: organic up to about 50 KLOC, semidetached 50 to 300, embedded any size with tight constraints.

### Worked example 1: 60 KLOC in each mode

| Mode | Effort (PM) | Duration (months) | Staff | LOC per PM |
|---|---|---|---|---|
| Organic | 176.71 | 17.86 | 9.89 | 340 |
| Semidetached | 294.21 | 18.28 | 16.09 | 204 |
| Embedded | 489.87 | 18.15 | 27.00 | 122 |

Embedded by hand: $60^{1.20} = 136.08$, $E = 3.6 \times 136.08 = 489.87$; $D = 2.5 \times 489.87^{0.32} = 18.15$.

## Intermediate COCOMO

$$E = a_i(KLOC)^{b_i} \times EAF \qquad EAF = \prod \text{effort multipliers}$$

| Mode | $a_i$ | $b_i$ |
|---|---|---|
| Organic | 3.2 | 1.05 |
| Semidetached | 3.0 | 1.12 |
| Embedded | 2.8 | 1.20 |

$D$ uses the same $c$ and $d$. The 15 **cost drivers** are:

| Group | Drivers |
|---|---|
| Product | RELY, DATA, CPLX |
| Computer | TIME, STOR, VIRT, TURN |
| Personnel | ACAP, AEXP, PCAP, VEXP, LEXP |
| Project | MODP, TOOL, SCED |

Nominal is 1.00; only multiply the ones that differ.

### Worked example 2: 50 KLOC embedded

RELY 1.15, CPLX 1.30, PCAP 0.86, VEXP 1.10, TOOL 0.91, SCED 1.08.

1. $EAF = 1.15 \times 1.30 \times 0.86 \times 1.10 \times 0.91 \times 1.08 = 1.3899$
2. Nominal $E = 2.8 \times 50^{1.2} = 306.14$ PM
3. $E = 306.14 \times 1.3899 = 425.52$ PM
4. $D = 2.5 \times 425.52^{0.32} = 17.35$ months
5. Staff $= 425.52/17.35 = 24.5$, so about 25 people
6. At \$120,000 per person-month, cost $\approx$ \$51.1 million

Some question papers print the embedded or organic constants themselves. Use the constants **given in the question**, even if they differ from the table.

### A custom single equation

If a paper gives $E = a \times (KLOC)^b$ with its own $a$ and $b$, plug in: with $a = 2.0$, $b = 1.3$ and 10 KLOC, $E = 2.0 \times 10^{1.3} = 39.9$ PM.

## Detailed COCOMO and COCOMO II

**Detailed** COCOMO applies drivers separately to each phase. **COCOMO II** has application composition, early design and post architecture models and replaces the three modes with five **scale factors** (precedentedness, flexibility, risk resolution, team cohesion, process maturity) in the exponent.

## Make or buy

Compare expected costs: $\text{expected cost} = \sum p_i \times \text{cost}_i$. If building costs 380,000 with probability 0.3 (easy) or 450,000 with 0.7 (hard), expected build $= 0.3(380) + 0.7(450) = 429$ thousand; buy if a package costs less.

## Worked example 3: compressed schedule

Take 30 KLOC semidetached: $E = 3.0 \times 30^{1.12} = 135.36$ PM, $D = 2.5 \times 135.36^{0.35} = 13.93$ months, staff $= 9.72$, productivity $= 30000/135.36 = 222$ LOC per PM. At ₹100,000 per person-month the cost is about ₹13.54 million.

If the manager demands a 20 percent shorter schedule, basic COCOMO cannot express it. Use the **SCED** driver in intermediate COCOMO (above 1.00 when compressed), so effort rises even though time falls.

## Delphi estimation steps

1. A coordinator gives each expert the specification.
2. Experts estimate privately.
3. The coordinator returns the anonymous spread.
4. Experts discuss assumptions and re-estimate until the range is acceptable.

## Choosing a technique

| Situation | Technique |
|---|---|
| Similar past projects exist | Analogy |
| Size known in KLOC | COCOMO |
| Only requirements | Function points |
| New technology | Delphi |
| Agile backlog | Story points |

State your assumptions with every estimate and give a range, for example 14 to 19 months, when inputs are uncertain.

## Common mistakes

- Putting LOC instead of KLOC.
- Using basic $a$ values in intermediate COCOMO.
- Adding multipliers.
- Applying $b$ to $a \times KLOC$ instead of to $KLOC$ only.

## Exam notes

**Memorise**

- [ ] Both constant tables
- [ ] Order: E, then D, then staff, then productivity
- [ ] 15 drivers in four groups

**Likely questions**

1. **What does organic mean?**
   Small, well understood project with an experienced team.
2. **What is EAF?**
   Product of effort multipliers.
3. **Unit of effort?**
   Person-months.
