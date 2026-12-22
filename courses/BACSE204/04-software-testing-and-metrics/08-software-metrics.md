---
title: "Software Metrics: Requirements, OO Design, Testing and SCM"
summary: "Metrics for requirement quality, object oriented design, testing effort and configuration management."
---

# Software Metrics: Requirements, OO Design, Testing and SCM

## The idea in plain language

Metrics give early warnings: a requirement set that is ambiguous, a class doing too much, a module that needs most of the testing.

A good metric is simple, computable, consistent, objective, language independent and gives useful feedback.

## Requirements metrics

Function points are the best known size metric from requirements. Davis and colleagues suggest quality ratios. Let $n_r = n_f + n_{nf}$ be functional plus non-functional requirements.

| Metric | Formula | Meaning |
|---|---|---|
| Specificity (no ambiguity) | $Q_1 = n_{ui}/n_r$ | $n_{ui}$ requirements all reviewers read the same way |
| Completeness | $Q_2 = n_u/(n_i \times n_s)$ | $n_u$ unique functional requirements, $n_i$ inputs, $n_s$ states |
| Validation degree | $Q_3 = n_c/(n_c + n_{nv})$ | $n_c$ validated correct, $n_{nv}$ not yet validated |

### Worked example 1

50 functional and 20 non-functional requirements, reviewers agree on 63: $Q_1 = 63/70 = 0.90$. With $n_u = 90$, $n_i = 12$, $n_s = 10$: $Q_2 = 90/120 = 0.75$. With 56 validated and 14 not: $Q_3 = 56/70 = 0.80$.

## Object oriented design metrics (CK suite)

| Metric | Meaning | High value suggests |
|---|---|---|
| WMC | Weighted methods per class (sum of method complexities) | Complex, less reusable |
| DIT | Depth of inheritance tree | More inherited behaviour, harder to predict |
| NOC | Number of children | Reuse, but a bad parent affects many |
| CBO | Coupling between object classes | Hard to change and test |
| RFC | Response for a class: own methods plus methods called | More testing |
| LCOM | Lack of cohesion of methods | Should perhaps be split |

For LCOM (CK): $P$ = method pairs sharing no attribute, $Q$ = pairs sharing at least one, $LCOM = \max(P - Q, 0)$.

### Worked example 2

```python
# class: (parent, methods with their complexity, attributes used by each method,
#         other classes it is coupled to, outside methods it calls)
classes = {
  "User":    (None,   {"login": 2, "logout": 1}, [{"pwd"}, {"session"}], [], 0),
  "Student": ("User", {"enrol": 4, "drop": 2, "view": 1},
              [{"courses"}, {"courses"}, {"courses", "name"}], ["Course"], 3),
  "Faculty": ("User", {"approve": 3}, [{"queue"}], ["Course", "Student"], 2),
  "Course":  (None,   {"add": 2, "full": 1}, [{"seats", "roll"}, {"seats"}], ["Student"], 1),
}

def dit(c):
    return 0 if classes[c][0] is None else 1 + dit(classes[c][0])

def lcom(sets):
    pairs = [(a, b) for i, a in enumerate(sets) for b in sets[i + 1:]]
    p = sum(1 for a, b in pairs if not a & b)
    q = len(pairs) - p
    return max(p - q, 0)

print(f"{'class':9s}{'WMC':>4s}{'DIT':>4s}{'NOC':>4s}{'CBO':>4s}{'RFC':>4s}{'LCOM':>5s}")
for name, (parent, methods, attrs, coupled, calls) in classes.items():
    noc = sum(1 for c in classes.values() if c[0] == name)
    print(f"{name:9s}{sum(methods.values()):4d}{dit(name):4d}{noc:4d}{len(coupled):4d}"
          f"{len(methods) + calls:4d}{lcom(attrs):5d}")
```

Output:

```text
class     WMC DIT NOC CBO RFC LCOM
User        3   0   2   0   2    1
Student     7   1   0   1   6    0
Faculty     3   1   0   2   3    0
Course      3   0   0   1   3    0
```

Check Student: WMC $= 4+2+1 = 7$; RFC $= 3$ own methods plus 3 called $= 6$; LCOM: all three methods share `courses`, so $P=0$. For User, `login` and `logout` share nothing: $P = 1$, $Q = 0$, LCOM 1.

**Other OO metrics:** Lorenz and Kidd (class size, number of operations overridden, added), MOOD (method and attribute hiding factors, inheritance factors).

## Testing metrics

### Halstead based testing effort

With $n_1, n_2$ distinct operators and operands and $N_1, N_2$ totals:

$$V = N \log_2 n \qquad PL = \frac{1}{(n_1/2)(N_2/n_2)} \qquad e = \frac{V}{PL}$$

The share of testing effort for module $k$ is $e(k)/\sum e(i)$.

```python
import math
n1, n2, N1, N2 = 10, 8, 40, 32      # distinct operators, operands, total operators, operands
n, N = n1 + n2, N1 + N2
volume = N * math.log2(n)
level = 1 / ((n1 / 2) * (N2 / n2))
effort = volume / level
print(f"vocabulary={n} length={N} volume={volume:.1f} level={level} effort={effort:.0f}")
```

Output:

```text
vocabulary=18 length=72 volume=300.2 level=0.05 effort=6005
```

### Other testing metrics

| Metric | Formula |
|---|---|
| Test coverage | requirements (or branches) tested / total |
| Pass rate | passed / executed |
| Defect density | defects / KLOC |
| DRE | $E/(E+D)$ |
| Testability (Binder) | LCOM, percent public and protected, fan in, depth |

Example: 180 of 200 requirements tested gives coverage 0.90; 171 of 180 passed gives pass rate 0.95; 45 defects in 30 KLOC gives $1.5$ per KLOC.

## SCM metrics

| Metric | Meaning |
|---|---|
| Change requests per period | Volatility |
| Time to close a change | Responsiveness |
| Percentage of changes causing defects | Change quality |
| Code churn | Lines added, changed, deleted |
| Build success rate | Pipeline health |
| Software maturity index | Stability (see below) |

$$SMI = \frac{M_T - (F_a + F_c + F_d)}{M_T}$$

$M_T$ modules in the current release, $F_a$ added, $F_c$ changed, $F_d$ deleted. As SMI approaches 1.0 the product stabilises.

### Worked example 3

| Release | $M_T$ | $F_a$ | $F_c$ | $F_d$ | SMI |
|---|---|---|---|---|---|
| 1 | 120 | 10 | 15 | 5 | $90/120 = 0.750$ |
| 2 | 130 | 4 | 6 | 0 | $120/130 = 0.923$ |
| 3 | 131 | 1 | 2 | 0 | $128/131 = 0.977$ |

## Architectural and component metrics

For a module with fan in $f_{in}$ and fan out $f_{out}$, the Henry and Kafura measure is $length \times (f_{in} \times f_{out})^2$. Example: length 40, fan in 3, fan out 2 gives $40 \times 36 = 1440$.

## Using metrics together

| Signal | Possible action |
|---|---|
| High WMC and high CBO | Split the class |
| High cyclomatic complexity | More basis path tests, refactor |
| Falling SMI after stabilising | Investigate the cause of churn |
| Low $Q_1$ | Review requirements again before design |

A metric points to where to look. It does not say what is wrong.

## Common mistakes

- Treating high DIT as always bad: it is a trade off.
- Mixing LCOM versions (CK, Henderson-Sellers) without saying which.
- Using churn alone to judge developers.
- Forgetting $F_d$ in SMI.

## Exam notes

**Memorise**

- [ ] CK six metrics
- [ ] $Q_1, Q_2, Q_3$
- [ ] SMI formula
- [ ] Halstead $V$, $PL$, $e$

**Likely questions**

1. **Expand WMC, DIT, CBO.**
   Weighted methods per class, depth of inheritance tree, coupling between objects.
2. **$M_T = 100$, $F_a=5$, $F_c=10$, $F_d=0$. SMI?**
   $0.85$.
3. **What does high LCOM indicate?**
   Low cohesion, a candidate for splitting.
4. **Name two SCM metrics.**
   Change request rate and software maturity index.
