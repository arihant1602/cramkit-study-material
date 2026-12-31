---
title: "Size Estimation: LOC and Function Points"
summary: "Lines of code, function point counting, the value adjustment factor and productivity measures."
---

# Size Estimation: LOC and Function Points

## The idea in plain language

Cost depends on size, so estimate size first. Two common measures are **lines of code** (size of the code) and **function points** (amount of function seen by the user).

## LOC

Simple to count after the fact, but depends on language and style, and is unknown early. **Three point LOC estimate:** $S = (S_{opt} + 4S_m + S_{pess})/6$.

## Function points (Albrecht)

Count five things, each rated simple, average or complex.

| Information domain value | Meaning | Simple | Average | Complex |
|---|---|---|---|---|
| External inputs (EI) | Data or control entering | 3 | 4 | 6 |
| External outputs (EO) | Derived data leaving, reports | 4 | 5 | 7 |
| External inquiries (EQ) | Input with immediate retrieval | 3 | 4 | 6 |
| Internal logical files (ILF) | Data maintained inside | 7 | 10 | 15 |
| External interface files (EIF) | Data used but maintained elsewhere | 5 | 7 | 10 |

$$UFP = \sum \text{count} \times \text{weight} \qquad VAF = 0.65 + 0.01 \sum F_i \qquad FP = UFP \times VAF$$

There are **14 value adjustment factors** $F_i$, each scored 0 (no influence) to 5 (essential): backup and recovery, data communications, distributed processing, performance, heavily used environment, online data entry, multiple screens input, online file update, complex domain values, complex internal processing, reusable code, conversion and installation, multiple installations, ease of change. So $VAF$ lies between 0.65 and 1.35.

## Worked example 1: a library system

| Item | Simple | Average | Complex | Subtotal |
|---|---|---|---|---|
| EI | 10 | 8 | 2 | $30+32+12 = 74$ |
| EO | 6 | 5 | 3 | $24+25+21 = 70$ |
| EQ | 5 | 4 | 1 | $15+16+6 = 37$ |
| ILF | 2 | 3 | 1 | $14+30+15 = 59$ |
| EIF | 1 | 2 | 0 | $5+14 = 19$ |

$UFP = 259$. With $\sum F_i = 46$, $VAF = 0.65 + 0.46 = 1.11$ and $FP = 259 \times 1.11 = 287.49$.

**From FP to LOC.** Using an assumed 53 LOC per FP for Java (published tables differ, use the figure the question gives): $287.49 \times 53 \approx 15{,}237$ LOC.

**Productivity and cost.** If effort is 20 person-months at \$150,000 a month: productivity $= 287.49/20 = 14.37$ FP per person-month, cost per FP $= 3{,}000{,}000/287.49 = 10{,}435$ dollars.

## Worked example 2: all average weights

EI 18, EO 12, EQ 10, ILF 6, EIF 4, $\sum F_i = 42$.

$UFP = 18(4) + 12(5) + 10(4) + 6(10) + 4(7) = 72+60+40+60+28 = 260$.

$FP = 260 \times (0.65 + 0.42) = 260 \times 1.07 = 278.2$.

If a question gives an "adjustment factor" such as 1.01 directly, it **is** the VAF: multiply UFP by it, do not add 0.65 again.

## LOC against FP

| | LOC | FP |
|---|---|---|
| Language independent | No | Yes |
| Available early | No | Yes, from requirements |
| Counting | Automatic | Needs judgement |
| Weakness | Rewards verbose code | Poor for algorithm heavy software |

## Other size measures

**Object points** (screens, reports, components), **use case points**, and **story points** for agile teams.

## Three point LOC estimate

For a module with optimistic 4,000, likely 6,000 and pessimistic 11,000 lines: $S = (4000 + 4 \times 6000 + 11000)/6 = 6500$ LOC.

## Worked example: estimating effort from two measures

| Module | FP |
|---|---|
| User management | 35 |
| Catalogue | 60 |
| Orders | 85 |

Total $= 180$ FP. With a past productivity of 12 FP per person-month, effort $= 180/12 = 15$ person-months.

The same product estimated as 9,540 LOC (53 per FP) with 600 LOC per person-month gives $9540/600 = 15.9$ person-months. The two agree within 6 percent, which raises confidence. If they differed widely, check the assumptions before choosing.

## Counting tips

- A login screen is one EI; a password reset form is another.
- A summary report with totals is an EO (derived data); fetching one record by key is an EQ.
- A logical file is a user recognised group of data, not a physical table.
- A payment gateway's records you only read are an EIF.

## Common mistakes

- Using average weights when complexity is given.
- Multiplying by $0.65 + \sum F_i$ (forgetting 0.01).
- Counting a file maintained by another system as ILF.

## Exam notes

**Memorise**

- [ ] The weight table
- [ ] $FP = UFP \times (0.65 + 0.01\sum F_i)$
- [ ] 14 factors, each 0 to 5

**Likely questions**

1. **Range of VAF?**
   0.65 to 1.35.
2. **ILF against EIF?**
   Maintained by this application or by another.
3. **Why FP over LOC?**
   Early and language independent.
