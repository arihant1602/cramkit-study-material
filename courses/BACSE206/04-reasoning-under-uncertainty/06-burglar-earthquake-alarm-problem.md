---
title: "The Burglar and Earthquake Alarm Problem"
summary: "Every standard query on the alarm network, computed step by step."
---

# The Burglar and Earthquake Alarm Problem

## The story

Your house has an alarm that reacts to burglaries and sometimes to earthquakes. Neighbours John and Mary promise to call when they hear it. John sometimes confuses the phone with the alarm; Mary plays loud music and sometimes misses it.

```mermaid
flowchart TD
  B["Burglary 0.001"] --> A["Alarm"]
  E["Earthquake 0.002"] --> A
  A --> J["JohnCalls"]
  A --> M["MaryCalls"]
```

| B | E | $P(a)$ | | A | $P(j)$ | $P(m)$ |
|---|---|---|---|---|---|---|
| T | T | 0.95 | | T | 0.90 | 0.70 |
| T | F | 0.94 | | F | 0.05 | 0.01 |
| F | T | 0.29 | | | | |
| F | F | 0.001 | | | | |

Joint: $P(B,E,A,J,M) = P(B)P(E)P(A\mid B,E)P(J\mid A)P(M\mid A)$.

## Query 1: a full joint entry

Both call, alarm on, no burglary, no earthquake:

$0.999\times0.998\times0.001\times0.9\times0.7 = 0.000628$

## Query 2: probability of the alarm

$$P(a) = \sum_{b,e}P(b)P(e)P(a\mid b,e)$$

| Case | Product |
|---|---|
| b, e | 0.001 x 0.002 x 0.95 = 0.0000019 |
| b, not e | 0.001 x 0.998 x 0.94 = 0.0009381 |
| not b, e | 0.999 x 0.002 x 0.29 = 0.0005794 |
| not b, not e | 0.999 x 0.998 x 0.001 = 0.0009970 |

$P(a) = 0.002516$.

## Query 3: marginals of the calls

$$P(j) = 0.9\,P(a) + 0.05\,(1-P(a)) = 0.052139$$

$$P(m) = 0.7\,P(a) + 0.01\,(1-P(a)) = 0.011736$$

## Query 4: causal, P(j | b)

$P(a\mid b) = 0.002(0.95) + 0.998(0.94) = 0.94002$.

$$P(j\mid b) = 0.9(0.94002) + 0.05(0.05998) = 0.849$$

## Query 5: diagnostic, P(b | a)

$$P(b\mid a) = \frac{P(b)P(a\mid b)}{P(a)} = \frac{0.001\times0.94002}{0.002516} = 0.374$$

## Query 6: explaining away

$$P(b\mid a, e) = \frac{0.001\times0.95}{0.001\times0.95 + 0.999\times0.29} = 0.0033$$

The earthquake explains the alarm, so burglary drops from 0.374 to 0.003.

## Query 7: P(b | j, m)

For $b$, sum over E and A of $P(e)P(a\mid b,e)P(j\mid a)P(m\mid a)$ gives 0.592243; for $\lnot b$ it gives 0.001493. Multiplying by the priors: $0.000592$ and $0.001492$.

$$P(b\mid j,m) = \frac{0.000592}{0.000592+0.001492} = \mathbf{0.284}$$

Even with both calling, a burglary is less likely than not, because burglaries are so rare and false alarms and false calls exist.

## Summary table

| Query | Value |
|---|---|
| $P(a)$ | 0.0025 |
| $P(b\mid j)$ | 0.0163 |
| $P(b\mid j,\lnot m)$ | 0.0051 |
| $P(b\mid j,m)$ | 0.284 |
| $P(a\mid j,m)$ | 0.761 |
| $P(e\mid j,m)$ | 0.176 |
| $P(b\mid a)$ | 0.374 |
| $P(b\mid a,e)$ | 0.0033 |

## Code for any query

```python
from itertools import product

pa = {(1, 1): .95, (1, 0): .94, (0, 1): .29, (0, 0): .001}
q = lambda p, x: p if x else 1 - p
joint = {}
for b, e, a, j, m in product((1, 0), repeat=5):
    joint[b, e, a, j, m] = (q(.001, b) * q(.002, e) * q(pa[b, e], a)
                            * q(.9 if a else .05, j) * q(.7 if a else .01, m))

names = "beajm"
def prob(var, **ev):
    match = [(k, p) for k, p in joint.items()
             if all(k[names.index(n)] == v for n, v in ev.items())]
    return sum(p for k, p in match if k[names.index(var)]) / sum(p for _, p in match)

print(round(prob("b", j=1, m=1), 3), round(prob("b", a=1), 3), round(prob("j", b=1), 3))
```

Output: `0.284 0.374 0.849`.

## Common mistakes

- Using $P(j\mid a)$ as if John's call proved the alarm.
- Leaving out the hidden variables A and E.
- Skipping normalisation.

## Exam notes

**Memorise**

- [ ] Network shape and factorisation
- [ ] $P(b\mid j,m) \approx 0.284$ for these tables

**Likely questions**

1. **Write the joint factorisation.** $P(B)P(E)P(A\mid B,E)P(J\mid A)P(M\mid A)$.
2. **Are J and M independent?** Only given A.
3. **Are B and E independent?** Yes a priori, no given A.
4. **Why is $P(b\mid j,m)$ low?** The prior is tiny.
