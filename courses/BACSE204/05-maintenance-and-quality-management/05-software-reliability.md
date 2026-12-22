---
title: "Software Reliability, Availability and Safety"
summary: "MTTF, MTTR, MTBF, availability, reliability functions, series and parallel systems, and software safety."
---

# Software Reliability, Availability and Safety

## The idea in plain language

**Reliability** is the probability that software runs without failure for a given time in a given environment. **Availability** is the fraction of time it is usable when needed.

A **failure** is any departure from required behaviour. Failures differ in seriousness and in how long they take to fix.

## Basic measures

| Measure | Meaning |
|---|---|
| MTTF | Mean time to failure |
| MTTR | Mean time to repair |
| MTBF | Mean time between failures $= MTTF + MTTR$ |
| Availability | $\dfrac{MTTF}{MTTF + MTTR}$ |
| Failure rate | $\lambda \approx 1/MTTF$ |

With a constant failure rate, the reliability over time $t$ is

$$R(t) = e^{-\lambda t}$$

That assumption suits a stable release. Note that $R$ is not the same as availability: a system can fail often but recover fast and still be available.

## Worked example 1: from a log

Five runs before failure (hours) 190, 210, 240, 160, 200 and repair times 2, 4, 3, 1, 5.

```python
import math
uptimes = [190, 210, 240, 160, 200]     # hours between a repair and the next failure
repairs = [2, 4, 3, 1, 5]               # hours to repair

mttf = sum(uptimes) / len(uptimes)
mttr = sum(repairs) / len(repairs)
avail = mttf / (mttf + mttr)
lam = 1 / mttf
print(f"MTTF={mttf} h  MTTR={mttr} h  MTBF={mttf + mttr} h")
print(f"availability={avail:.4f}  downtime per year={(1 - avail) * 8760:.1f} h")
print(f"failure rate={lam} per h  R(100 h)={math.exp(-lam * 100):.4f}")

series = math.prod([0.99, 0.95, 0.98])
parallel = 1 - (1 - 0.95) ** 2
print(f"series={series:.4f}  two 0.95 units in parallel={parallel:.4f}")
print(f"series with duplicated middle unit={0.99 * parallel * 0.98:.4f}")
```

Output:

```text
MTTF=200.0 h  MTTR=3.0 h  MTBF=203.0 h
availability=0.9852  downtime per year=129.5 h
failure rate=0.005 per h  R(100 h)=0.6065
series=0.9217  two 0.95 units in parallel=0.9975
series with duplicated middle unit=0.9678
```

So MTTF 200 h, MTTR 3 h, availability 98.52 percent, about 129 hours of downtime a year. Chance of 100 hours without failure is about 61 percent.

## Availability targets

| Availability | Downtime per year |
|---|---|
| 99% | 87.6 h |
| 99.9% | 8.76 h |
| 99.99% | 52.6 min |
| 99.999% | 5.3 min |

## Series and parallel

- **Series** (all needed): $R = \prod R_i$.
- **Parallel** (one is enough): $R = 1 - \prod (1 - R_i)$.

### Worked example 2

Three parts 0.99, 0.95, 0.98 in series give 0.9217. Duplicating the 0.95 part gives $1 - 0.05^2 = 0.9975$ and the system 0.9678. Three 0.95 units in parallel give $1 - 0.05^3 = 0.999875$.

Parallel copies of the **same software** often fail on the same input, so copies do not protect against design faults the way they protect against hardware failure.

## Reliability growth

As defects are removed during test, failure intensity tends to fall. Models (for example Musa, Jelinski and Moranda) fit the failure data to predict when a target is met. They assume tests resemble real use (an **operational profile**).

```mermaid
xychart-beta
  title "Illustrative failures per test week"
  x-axis "Week" [1, 2, 3, 4, 5, 6]
  y-axis "Failures" 0 --> 30
  line [28, 20, 15, 9, 6, 3]
```

## Software safety

Safety is about **hazards**, events that can cause harm. A reliable system can be unsafe, and a safe one may stop (and so be unreliable).

Steps: identify hazards, rate severity and likelihood, analyse causes (fault tree analysis), add safeguards (fail safe states, interlocks, checks), and test them.

Example: a railway booking defect is a reliability issue; a signalling defect is a safety hazard.

### Fault tree sketch

```mermaid
flowchart TD
  H["Hazard: two trains on one block"] --> O{"OR"}
  O --> S["Signal software shows green wrongly"]
  O --> D["Driver passes red"]
```

## Improving reliability

Fault **avoidance** (good process), fault **removal** (testing, reviews), fault **tolerance** (retries, redundancy, recovery) and fault **forecasting** (models).

## Reliability from requirements

State reliability targets that can be tested: "no more than 1 failed booking in 10000 attempts". From 30000 test bookings with 2 failures the observed rate is $2/30000 = 6.7 \times 10^{-5}$, below the $10^{-4}$ target. A small number of failures gives weak statistical confidence, so do not overclaim.

## Fault tolerance techniques

| Technique | Idea |
|---|---|
| Retry with a unique request id | Repeat safely without double charging |
| Timeout and circuit breaker | Stop calling a failing service for a while |
| Checkpoint and recovery | Restart from the last good state |
| N version programming | Independently written versions vote |

## Improving availability

Availability rises by failing less (higher MTTF) or repairing faster (lower MTTR). With MTTF 200 h, cutting MTTR from 3 h to 1 h raises availability from $200/203 = 0.9852$ to $200/201 = 0.9950$.

## Common mistakes

- Using $MTBF$ as if it were $MTTF$ when repair time matters.
- Averaging reliabilities of series parts.
- Using $R(t) = e^{-\lambda t}$ with mismatched units.
- Confusing reliability with availability or safety.

## Exam notes

**Memorise**

- [ ] MTBF $=$ MTTF $+$ MTTR, availability formula
- [ ] $R(t) = e^{-\lambda t}$
- [ ] Series and parallel formulas

**Likely questions**

1. **MTTF 450 h, MTTR 50 h. Availability?**
   $450/500 = 0.9$.
2. **What is software reliability?**
   Probability of failure free operation for a given time in a given environment.
3. **Reliability versus safety?**
   Reliability concerns any failure; safety concerns failures that cause harm.
4. **Two units of 0.9 in parallel?**
   $1 - 0.1^2 = 0.99$.
