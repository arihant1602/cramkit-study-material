---
title: "Concept Screening, Scoring and Selection"
summary: "Pugh screening, weighted scoring, sensitivity analysis and concept testing for choosing a design concept defensibly."
---

# Concept Screening, Scoring and Selection

## The idea in plain language

Choosing by argument rewards the most persuasive member. A **decision matrix** makes the criteria visible, so the choice can be checked and challenged.

**Definition.** Concept selection evaluates concepts against needs and other criteria, compares their strengths and weaknesses, and picks one or more for further work.

It has two passes:

| Pass | Method | Precision | Purpose |
| :--- | :--- | :--- | :--- |
| Screening (Pugh) | better, same, worse against a reference | Coarse | Drop weak ideas, combine good ones |
| Scoring | Weighted ratings | Finer | Rank the survivors |

## Screening, step by step

1. Choose criteria from the needs and specifications.
2. Choose a **reference** (datum), often an existing product.
3. Mark each concept **+** (better), **0** (same) or **-** (worse).
4. Net score = number of + minus number of -.
5. Rank, then ask: can a weakness be fixed by borrowing from another concept?
6. Keep a few.

## Worked example 1: Pugh screening

Concepts A to D from the previous topic. Reference: concept B (NDIR on USB mains), taken as the datum.

| Criterion | A | B (datum) | C | D |
| :--- | :---: | :---: | :---: | :---: |
| Accuracy | 0 | 0 | - | 0 |
| Ease of installation | + | 0 | + | + |
| Unit cost | 0 | 0 | + | - |
| Low maintenance | - | 0 | - | - |
| Alert clarity | 0 | 0 | 0 | + |
| **Count of +** | 1 | 0 | 2 | 2 |
| **Count of -** | 1 | 0 | 2 | 2 |
| **Net** | 0 | 0 | 0 | 0 |

Every net score is zero. That is a real possibility and shows the limit of screening: it ignores how much each criterion matters and how large each difference is. All four go to scoring.

## Scoring, step by step

1. Give each criterion a weight; weights total 100%.
2. Rate each concept 1 to 5 on each criterion (5 is best).
3. Weighted score = sum of weight x rating.
4. Rank, then check sensitivity.

$$S_j = \sum_{i=1}^{n} w_i\, r_{ij}, \qquad \sum_{i=1}^{n} w_i = 1$$

## Worked example 2: weighted scoring

| Criterion | Weight | A | B | C | D |
| :--- | :---: | :---: | :---: | :---: | :---: |
| Accuracy | 0.30 | 5 | 5 | 2 | 5 |
| Ease of installation | 0.25 | 5 | 2 | 5 | 5 |
| Unit cost | 0.20 | 3 | 3 | 5 | 1 |
| Low maintenance | 0.15 | 3 | 5 | 3 | 1 |
| Alert clarity | 0.10 | 4 | 4 | 4 | 5 |
| **Total** | 1.00 | **4.20** | **3.75** | **3.70** | **3.60** |

For A: $0.30(5) + 0.25(5) + 0.20(3) + 0.15(3) + 0.10(4) = 1.50 + 1.25 + 0.60 + 0.45 + 0.40 = 4.20$.

**Selected:** concept A. Ranking: A, B, C, D.

## Sensitivity analysis

A winner that changes with a small change of weights is not a safe choice. Test by halving and increasing each weight by half, then renormalising.

```python
import numpy as np
weights = np.array([30, 25, 20, 15, 10], dtype=float)
names = ["accuracy", "install", "cost", "upkeep", "clarity"]
ratings = {"A": [5, 5, 3, 3, 4], "B": [5, 2, 3, 5, 4],
           "C": [2, 5, 5, 3, 4], "D": [5, 5, 1, 1, 5]}

def scores(w):
    w = w / w.sum()
    return {k: float(w @ np.array(v)) for k, v in ratings.items()}

print("base", {k: round(v, 2) for k, v in scores(weights).items()})
for i, name in enumerate(names):
    for factor in (0.5, 1.5):
        w = weights.copy()
        w[i] *= factor
        s = scores(w)
        best = max(s, key=s.get)
        second = sorted(s.values())[-2]
        print(f"{name:8s} x{factor}: winner {best}, margin {s[best] - second:.2f}")
```

```text
base {'A': 4.2, 'B': 3.75, 'C': 3.7, 'D': 3.6}
accuracy x0.5: winner A, margin 0.06
accuracy x1.5: winner A, margin 0.39
install  x0.5: winner A, margin 0.09
install  x1.5: winner A, margin 0.44
cost     x0.5: winner A, margin 0.44
cost     x1.5: winner A, margin 0.27
upkeep   x0.5: winner A, margin 0.49
upkeep   x1.5: winner A, margin 0.28
clarity  x0.5: winner A, margin 0.47
clarity  x1.5: winner A, margin 0.43
```

A wins in all ten cases, though the margin becomes small when accuracy or installation carry less weight. The choice is reasonably robust to weights. It is **not** tested against errors in the ratings themselves.

## Improve, do not just pick

- D's alert clarity (rating 5) suggests making A's LEDs larger.
- C's low cost suggests hunting for a cheaper NDIR module for A.
- Hybrid concepts are allowed; score them too.

## Concept testing

Show the chosen concept (sketch, storyboard or mock-up) to potential users and ask:

- What do you think this does?
- Would you act when it turns red?
- What would stop you from using it?

Their answers test understanding and value, which a matrix cannot.

## Other selection methods

| Method | Note |
| :--- | :--- |
| External decision | The client chooses |
| Product champion | One influential member chooses |
| Intuition | Fast, hard to defend |
| Multivoting | Members vote for several |
| Pros and cons | Simple list |
| Prototype and test | Strongest evidence, most expensive |
| Decision matrices | Documented and repeatable |

## Common mistakes

- Choosing weights **after** seeing which concept wins.
- Criteria that overlap, so one strength is counted twice.
- Treating 4.20 versus 4.15 as a real difference.
- Using "+, 0, -" scores as if they were measurements.
- Not checking a concept against hard constraints first. A concept that fails a constraint is out, whatever its total.

## Exam notes

**Memorise**

- Screening uses +, 0, - against a datum. Scoring uses weights and ratings.
- $S_j = \sum w_i r_{ij}$ with weights summing to 1.
- Sensitivity analysis and concept testing.

**Likely review and viva questions**

1. **Why did you select this concept?**
   - Quote the scores, the deciding criteria and the sensitivity result.
2. **What is the datum in Pugh's method?**
   - The reference concept all others are compared against.
3. **Weights 0.6 and 0.4, ratings 3 and 5. Score?**
   - $0.6(3) + 0.4(5) = 3.8$.
4. **How did you choose the weights?**
   - From need importance, agreed before rating.
5. **What if two concepts tie?**
   - Examine the critical criterion, refine ratings with calculations or prototypes, or combine them.
