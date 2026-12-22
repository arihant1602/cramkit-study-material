---
title: "Empirical Estimation Models and COCOMO"
summary: "Basic and intermediate COCOMO, COCOMO II, the software equation, with worked numbers."
---

# Empirical Estimation Models and COCOMO

## The idea in plain language

An **empirical model** is a formula fitted to data from past projects: give it size, it returns effort. It is only as good as how well those projects resemble yours, so **calibrate** with local data.

General shape: $E = A \times (\text{size})^B$, where $B$ near 1 means effort grows nearly in proportion to size.

## Basic COCOMO (Boehm, 1981)

$$E = a(KLOC)^b \ \text{person-months} \qquad D = c(E)^d \ \text{months} \qquad \text{Staff} = E/D$$

| Mode | Description | $a$ | $b$ | $c$ | $d$ |
|---|---|---|---|---|---|
| Organic | Small, familiar, relaxed | 2.4 | 1.05 | 2.5 | 0.38 |
| Semidetached | Medium, mixed experience | 3.0 | 1.12 | 2.5 | 0.35 |
| Embedded | Tight hardware and rules | 3.6 | 1.20 | 2.5 | 0.32 |

### Worked example 1: 32 KLOC in all three modes

```python
BASIC = {"organic": (2.4, 1.05, 2.5, 0.38),
         "semidetached": (3.0, 1.12, 2.5, 0.35),
         "embedded": (3.6, 1.20, 2.5, 0.32)}

def basic(kloc, mode):
    a, b, c, d = BASIC[mode]
    effort = a * kloc ** b
    months = c * effort ** d
    return effort, months, effort / months

print(f"{'mode':14s}{'PM':>8s}{'months':>8s}{'staff':>7s}{'LOC/PM':>8s}")
for mode in BASIC:
    e, t, s = basic(32, mode)
    print(f"{mode:14s}{e:8.2f}{t:8.2f}{s:7.2f}{32000 / e:8.0f}")
```

Output:

```text
mode                PM  months  staff  LOC/PM
organic          91.33   13.90   6.57     350
semidetached    145.51   14.29  10.18     220
embedded        230.40   14.25  16.16     139
```

Organic by hand: $E = 2.4 \times 32^{1.05} = 91.3$ PM, $D = 2.5 \times 91.33^{0.38} = 13.9$ months, staff $\approx 6.6$.

## Intermediate COCOMO

$$E = a_i (KLOC)^{b_i} \times EAF \qquad EAF = \prod EM_j$$

| Mode | $a_i$ | $b_i$ |
|---|---|---|
| Organic | 3.2 | 1.05 |
| Semidetached | 3.0 | 1.12 |
| Embedded | 2.8 | 1.20 |

Duration uses the same $c, d$ as basic. There are **15 cost drivers** in four groups:

| Group | Drivers |
|---|---|
| Product | RELY (reliability), DATA, CPLX (complexity) |
| Computer | TIME, STOR, VIRT, TURN |
| Personnel | ACAP, AEXP, PCAP, VEXP, LEXP |
| Project | MODP (modern practices), TOOL, SCED (schedule) |

A nominal rating is 1.00. Values above 1 increase effort.

### Worked example 2: 40 KLOC semidetached

| Driver | Rating | Multiplier |
|---|---|---|
| RELY | High | 1.15 |
| CPLX | High | 1.15 |
| ACAP | High | 0.86 |
| PCAP | High | 0.86 |
| TOOL | High | 0.91 |
| SCED | High (stretched schedule) | 1.04 |

- $EAF = 1.15 \times 1.15 \times 0.86 \times 0.86 \times 0.91 \times 1.04 = 0.926$.
- Nominal $E = 3.0 \times 40^{1.12} = 186.8$ PM.
- $E = 186.8 \times 0.926 = 172.9$ PM.
- $D = 2.5 \times 172.9^{0.35} = 15.2$ months, staff $\approx 11.4$.

**Detailed COCOMO** also applies drivers phase by phase.

## COCOMO II

An update for modern practice with three models used as knowledge grows:

| Model | When | Size input |
|---|---|---|
| Application composition | Prototyping, GUI tools | Object points |
| Early design | Requirements and early architecture | Function points or KSLOC |
| Post architecture | Architecture settled | KSLOC |

### Post architecture form (COCOMO II.2000 constants)

$$PM = A \times Size^{E} \times \prod EM_i \qquad E = B + 0.01 \sum SF_j$$

$$TDEV = C \times PM_{ns}^{F} \qquad F = D + 0.2(E - B)$$

with $A = 2.94$, $B = 0.91$, $C = 3.67$, $D = 0.28$ and $PM_{ns}$ = effort without the schedule multiplier.

The five **scale factors**: PREC (precedentedness), FLEX (development flexibility), RESL (risk resolution), TEAM (team cohesion), PMAT (process maturity).

### Worked example 3: 40 KSLOC

Scale factors all nominal: PREC 3.72, FLEX 3.04, RESL 4.24, TEAM 2.19, PMAT 4.68, so $\sum SF = 17.87$ and $E = 0.91 + 0.1787 = 1.0887$.

Multipliers: RELY 1.10, CPLX 1.17, PCAP 0.88, TOOL 0.90, product $= 1.0193$.

- $PM = 2.94 \times 40^{1.0887} \times 1.0193 = 163.1 \times 1.0193 = 166.3$ PM.
- $F = 0.28 + 0.2 \times 0.1787 = 0.3157$.
- $TDEV = 3.67 \times 166.3^{0.3157} = 18.4$ months, staff $\approx 9.0$.

### Application composition (object points)

Weights: screens 1, 2, 3; reports 2, 5, 8 (simple, medium, difficult); 3GL component 10.

$$NOP = OP \times \frac{100 - \%reuse}{100} \qquad E = \frac{NOP}{PROD}$$

| PROD level | Very low | Low | Nominal | High | Very high |
|---|---|---|---|---|---|
| NOP per PM | 4 | 7 | 13 | 25 | 50 |

Example: 8 simple and 6 medium screens, 2 difficult screens, 3 simple and 4 medium reports, 1 difficult report, 2 3GL components:

$OP = 8(1) + 6(2) + 2(3) + 3(2) + 4(5) + 1(8) + 2(10) = 80$. With 20 percent reuse, $NOP = 64$; nominal effort $= 64/13 = 4.9$ PM.

## The software equation (Putnam)

$$E = \left(\frac{LOC \times B^{0.333}}{P}\right)^3 \times \frac{1}{t^4}$$

$E$ effort, $t$ duration, $B$ a special skills factor (about 0.16 for small programs to 0.39 above 70 KLOC), $P$ a productivity parameter (about 2000 for real time embedded, 10000 for systems software, 28000 for business systems).

A common simplified pair:

$$t_{min} = 8.14 \left(\frac{LOC}{P}\right)^{0.43} \text{ months} \qquad E = 180\,B\,t^3 \text{ person-months, with } t \text{ in years}$$

The first equation gives $E$ in person-years when $t$ is in years. Example, 40000 LOC, $P = 12000$, $B = 0.28$: $t_{min} = 13.7$ months and $E = 180 \times 0.28 \times (13.66/12)^3 = 74.3$ PM.

The big lesson is the **fourth power** in the first equation: with the same numbers, stretching from 1.25 to 1.5 years lowers effort from about 51 to 25 person-months. Compressing a schedule is very expensive.

## Other empirical and alternative methods

- **Delphi**: experts estimate anonymously, see the spread, discuss, repeat.
- **Planning poker**: agile team version of Delphi.
- **Analogy**: compare with similar finished projects.

## Calibrating a model

Published constants come from other people's projects. To fit $E = a \cdot KLOC^{b}$ to your own data, take logarithms:

$$\ln E = \ln a + b \ln KLOC$$

and fit a straight line by least squares to past projects. Even keeping $b$ fixed and re estimating $a$ improves results a lot.

## Worked example 4: sensitivity

For the 40 KLOC semidetached product, one change at a time:

| Change | Effect on effort |
|---|---|
| Size 10 percent larger | $1.1^{1.12} = 1.113$, about 11 percent more |
| ACAP from 0.86 to 1.00 (average analysts) | $1/0.86 = 1.163$, about 16 percent more |
| Both | $1.113 \times 1.163 = 1.294$, about 29 percent more |

People factors often matter more than modest errors in size.

## Common mistakes

- Using LOC where the formula needs KLOC.
- Using the basic $a$ values in intermediate COCOMO.
- Adding multipliers instead of multiplying.
- Quoting COCOMO II constants without saying which calibration.
- Believing three decimal places mean three decimal places of accuracy.

## Exam notes

**Memorise**

- [ ] Basic COCOMO table of $a, b, c, d$
- [ ] Intermediate $a_i$ values and EAF
- [ ] COCOMO II three models and five scale factors
- [ ] Software equation and its fourth power of time

**Likely questions**

1. **Name the COCOMO modes.**
   Organic, semidetached, embedded.
2. **What is EAF?**
   Product of the effort multipliers of the cost drivers.
3. **Why does COCOMO II use scale factors?**
   They set the exponent, modeling economies or diseconomies of scale.
4. **For 10 KLOC organic, find effort.**
   $2.4 \times 10^{1.05} = 26.9$ PM.
