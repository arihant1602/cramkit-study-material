---
title: "Project Tracking with Earned Value Analysis"
summary: "Planned value, earned value, actual cost, variances, indices and forecasts with a worked status report."
---

# Project Tracking with Earned Value Analysis

## The idea in plain language

"We spent half the budget" says nothing about whether half the work is done. **Earned value analysis (EVA)** measures progress in money or effort units: what you planned, what you actually accomplished, and what it cost.

## The three base values

| Name | Also called | Meaning |
|---|---|---|
| PV | BCWS, budgeted cost of work scheduled | Budget of work **planned** to be done by now |
| EV | BCWP, budgeted cost of work performed | Budget of work **actually** done |
| AC | ACWP, actual cost of work performed | What the done work really cost |
| BAC | Budget at completion | Total planned budget |

## Derived measures

| Measure | Formula | Reading |
|---|---|---|
| Schedule variance | $SV = EV - PV$ | Negative means behind |
| Cost variance | $CV = EV - AC$ | Negative means over budget |
| Schedule performance index | $SPI = EV/PV$ | Below 1 is behind |
| Cost performance index | $CPI = EV/AC$ | Below 1 is over |
| Percent complete | $EV/BAC$ | Work done |
| Percent scheduled | $PV/BAC$ | Work that should be done |
| Estimate at completion | $EAC = BAC/CPI$ | Forecast total if the cost trend continues |
| Estimate to complete | $ETC = EAC - AC$ | Still to spend |
| Variance at completion | $VAC = BAC - EAC$ | Forecast overrun (negative) |
| To complete performance index | $TCPI = (BAC - EV)/(BAC - AC)$ | Efficiency needed to finish on budget |

## How to earn value

- **0/100**: all value on completion.
- **50/50**: half on start, half on finish.
- **Percent complete**: estimated fraction.

Simple rules (0/100 or 50/50) reduce optimistic guessing.

## Worked example 1: a status report

Units are person-days. PV counts tasks due by today, plus 10 days of T5.

```python
# task: (budget, fraction done, actual cost, scheduled by today?)  units: person-days
tasks = {"T1": (10, 1.0, 11, True), "T2": (15, 1.0, 14, True),
         "T3": (20, 1.0, 24, True), "T4": (25, 0.6, 18, True),
         "T5": (30, 0.0, 0, False), "T6": (50, 0.0, 0, False)}
# T5 was planned to have 10 person-days of work done by today
BAC = sum(b for b, *_ in tasks.values())
PV = sum(b for b, _, _, due in tasks.values() if due) + 10
EV = sum(b * f for b, f, _, _ in tasks.values())
AC = sum(a for _, _, a, _ in tasks.values())
SPI, CPI = EV / PV, EV / AC
print(f"BAC={BAC}  PV={PV}  EV={EV:.0f}  AC={AC}")
print(f"SV={EV - PV:.0f}  CV={EV - AC:.0f}  SPI={SPI:.3f}  CPI={CPI:.3f}")
print(f"EAC={BAC / CPI:.1f}  ETC={BAC / CPI - AC:.1f}  VAC={BAC - BAC / CPI:.1f}")
print(f"TCPI={(BAC - EV) / (BAC - AC):.3f}  complete={100 * EV / BAC:.1f}%  "
      f"planned={100 * PV / BAC:.1f}%")
```

Output:

```text
BAC=150  PV=80  EV=60  AC=67
SV=-20  CV=-7  SPI=0.750  CPI=0.896
EAC=167.5  ETC=100.5  VAC=-17.5
TCPI=1.084  complete=40.0%  planned=53.3%
```

Reading the output:

- SV is $-20$ and SPI is 0.75: only three quarters of the planned work is done.
- CV is $-7$ and CPI is 0.896: each day spent produced about 0.9 days of value.
- EAC is 167.5 days against a budget of 150: an overrun of 17.5.
- TCPI is 1.084: the rest must be done about 8 percent more efficiently than budgeted to hit 150.

```mermaid
xychart-beta
  title "Value at today's status (person-days)"
  x-axis ["PV", "EV", "AC"]
  y-axis "person-days" 0 --> 100
  bar [80, 60, 67]
```

## Worked example 2: the four situations

| Case | PV | EV | AC | SPI | CPI | Meaning |
|---|---|---|---|---|---|---|
| 1 | 100 | 120 | 110 | 1.20 | 1.09 | Ahead and under cost |
| 2 | 100 | 90 | 80 | 0.90 | 1.13 | Behind but cheap |
| 3 | 100 | 110 | 130 | 1.10 | 0.85 | Ahead but overspending |
| 4 | 100 | 70 | 95 | 0.70 | 0.74 | Behind and overspending |

Case 4 needs a replan: reduce scope, add capability or move the date.

## Other forecasts

- If the remaining work will go as originally planned: $EAC = AC + (BAC - EV)$. Here $67 + 90 = 157$.
- If both cost and schedule trends continue: $EAC = AC + \dfrac{BAC - EV}{CPI \times SPI}$. Here about 201.

State which assumption you use.

## Other tracking methods

- Milestones met or missed.
- Defect trends and DRE.
- **Error tracking**: errors per review hour compared with past projects.
- Agile: velocity and burndown.

## Common mistakes

- Using $AC - EV$ for cost variance. The sign matters: $CV = EV - AC$.
- Computing SPI with AC.
- Reading SPI near the end of a project: it tends to 1 even if the project is late, because all value is eventually earned.
- Counting a half finished task as 90 percent done.

## Exam notes

**Memorise**

- [ ] PV, EV, AC and their long names
- [ ] $SV, CV, SPI, CPI, EAC$
- [ ] SPI and CPI below 1 are bad

**Likely questions**

1. **PV=200, EV=160, AC=200. Find SPI and CPI.**
   $SPI = 0.8$, $CPI = 0.8$: behind and over budget.
2. **If BAC = 1000 and CPI = 0.8, what is EAC?**
   $1250$.
3. **What does negative CV mean?**
   Cost overrun for the work done.
4. **What does TCPI above 1 imply?**
   Future work must be more efficient than planned.
