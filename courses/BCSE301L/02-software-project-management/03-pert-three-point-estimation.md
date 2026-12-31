---
title: "PERT and Three Point Estimation"
summary: "Expected time, variance, standard deviation and the probability of meeting a date."
---

# PERT and Three Point Estimation

## The idea in plain language

Task times are uncertain. **PERT** asks for three guesses and combines them, then tells you how likely a deadline is.

## Formulas

For optimistic $O$, most likely $M$, pessimistic $P$:

$$T_E = \frac{O + 4M + P}{6} \qquad \sigma = \frac{P - O}{6} \qquad V = \sigma^2$$

For the **project**: add $T_E$ along the critical path, and add **variances** (not standard deviations) along it.

$$T = \sum T_E \qquad \sigma_{T} = \sqrt{\sum V} \qquad Z = \frac{D - T}{\sigma_T}$$

$Z$ is looked up in a normal table to get the probability of finishing by date $D$. This assumes independent tasks and a normal project time.

| $Z$ | 0 | 0.5 | 1 | 1.28 | 1.645 | 2 |
|---|---|---|---|---|---|---|
| Probability | 50% | 69% | 84% | 90% | 95% | 98% |

## Worked example (weeks)

| Task | Predecessor | O | M | P | $T_E$ | Variance |
|---|---|---|---|---|---|---|
| A | none | 2 | 4 | 6 | 4 | 0.444 |
| B | A | 3 | 5 | 13 | 6 | 2.778 |
| C | A | 4 | 6 | 8 | 6 | 0.444 |
| D | B | 2 | 3 | 4 | 3 | 0.111 |
| E | C | 5 | 8 | 17 | 9 | 4.000 |
| F | D, E | 1 | 2 | 9 | 3 | 1.778 |

Paths: A-B-D-F = 4+6+3+3 = **16**; A-C-E-F = 4+6+9+3 = **22**.

**Critical path A, C, E, F. Expected duration 22 weeks.** B and D each have 6 weeks of total float.

**Variance** $= 0.444 + 0.444 + 4.000 + 1.778 = 6.667$, so $\sigma_T = \sqrt{6.667} = 2.582$ weeks.

**Probability of finishing in 24 weeks:**

$$Z = \frac{24 - 22}{2.582} = 0.775 \quad\Rightarrow\quad P \approx 78\%$$

**By 26 weeks:** $Z = 1.549$, $P \approx 94\%$.

**Date with 95 percent confidence:** $D = 22 + 1.645 \times 2.582 = 26.2$ weeks.

### Script to check any PERT table

```python
def pert(o, m, p):
    return (o + 4 * m + p) / 6, ((p - o) / 6) ** 2

for name, t in {"A": (2, 4, 6), "C": (4, 6, 8),
                "E": (5, 8, 17), "F": (1, 2, 9)}.items():
    te, var = pert(*t)
    print(name, round(te, 2), round(var, 3))
```

Output:

```text
A 4.0 0.444
C 6.0 0.444
E 9.0 4.0
F 3.0 1.778
```

## Networks given as event pairs

Sometimes activities are written as $(i,j)$, for example 1-2, 2-3, 1-4. Nodes are **events** and arrows are **activities** (activity on arrow). The same passes work: the earliest time of an event is the largest arrival over incoming arrows; the latest is the smallest over outgoing ones.

## PERT against CPM

| | PERT | CPM |
|---|---|---|
| Time estimates | Three, probabilistic | One, deterministic |
| Focus | Uncertainty | Time and cost trade off |
| Typical use | Research, new work | Repetitive, known work |

## A network with a near critical path

| Path | $T_E$ | Variance |
|---|---|---|
| X | 20 weeks | 1.0 |
| Y | 19 weeks | 9.0 |

X is critical, but for a 21 week date: $Z_X = (21-20)/1 = 1.0$ (84 percent) while $Z_Y = (21-19)/3 = 0.667$ (75 percent). Path Y is the greater threat to the date. Always check high variance paths, not just the longest.

## Answer layout for a PERT question

1. Table of $O, M, P, T_E$ and variance for every activity.
2. Network diagram with $T_E$ on each node.
3. All paths with their lengths; name the critical one.
4. Sum of variances on the critical path, then its square root.
5. $Z$ and probability if a date is given.

## Reading Z backwards

For a probability of 90 percent, $Z = 1.28$, so with $T = 22$ and $\sigma = 2.582$: $D = 22 + 1.28 \times 2.582 = 25.3$ weeks.

## Common mistakes

- Dividing by 3 instead of 6, or forgetting the weight 4.
- Adding standard deviations.
- Including variances of non critical tasks.
- Choosing the critical path by $M$ rather than $T_E$.

## Exam notes

**Memorise**

- [ ] $T_E$, $\sigma$, variance, $Z$
- [ ] 1.645 for 95 percent

**Likely questions**

1. **Find $T_E$ for 3, 5, 13.**
   $(3+20+13)/6 = 6$.
2. **Why add variances?**
   Variances of independent tasks add; standard deviations do not.
3. **Limitation of PERT?**
   Ignores that a near critical path may overtake the critical one.
