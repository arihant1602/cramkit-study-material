---
title: "Bayesian Classification and Naive Bayes"
summary: "Bayes theorem, MAP decisions, the naive independence assumption, Laplace smoothing, Gaussian naive Bayes and Bayesian networks."
---

# Bayesian Classification and Naive Bayes

A **Bayesian classifier** picks the class that is most probable **given the evidence**.

$$P(C \mid x) = \frac{P(x \mid C)\,P(C)}{P(x)}$$

| Term | Name |
| :--- | :--- |
| $P(C)$ | Prior |
| $P(x \mid C)$ | Likelihood |
| $P(x)$ | Evidence (same for all classes) |
| $P(C \mid x)$ | Posterior |

- **MAP:** $\arg\max_C P(x \mid C)P(C)$. **ML:** ignores the prior.

---

## 1. The Naive Assumption

Estimating $P(x_1, \dots, x_d \mid C)$ directly needs enormous data. Naive Bayes assumes features are **independent given the class**:

$$\hat C = \arg\max_C \; P(C)\prod_{j=1}^d P(x_j \mid C)$$

The assumption is rarely true, yet the class ranking is often still right.

---

## 2. Worked Example 1: Play Tennis

The 14 rows of the ID3 topic: 9 Yes, 5 No. Classify **x = (Sunny, Cool, High, Strong)**.

| Likelihood | Yes (of 9) | No (of 5) |
| :--- | :-: | :-: |
| Outlook = Sunny | 2 | 3 |
| Temp = Cool | 3 | 1 |
| Humidity = High | 3 | 4 |
| Wind = Strong | 3 | 3 |

- Yes: $\frac9{14}\cdot\frac29\cdot\frac39\cdot\frac39\cdot\frac39 = 0.00529$.
- No: $\frac5{14}\cdot\frac35\cdot\frac15\cdot\frac45\cdot\frac35 = 0.02057$.
- Normalise: $P(No) = 0.02057/(0.00529+0.02057) = 0.795$.

**Prediction: No.**

## 3. Laplace Smoothing

A value never seen with a class gives probability **zero** and wipes out all other evidence. Add-one smoothing:

$$P(x_j = v \mid C) = \frac{count(v, C) + 1}{count(C) + k_j}$$

$k_j$ is the number of values of feature $j$ (3 for Outlook and Temp, 2 for Humidity and Wind).

```python
from collections import Counter
D = """Sunny Hot High Weak No
Sunny Hot High Strong No
Overcast Hot High Weak Yes
Rain Mild High Weak Yes
Rain Cool Normal Weak Yes
Rain Cool Normal Strong No
Overcast Cool Normal Strong Yes
Sunny Mild High Weak No
Sunny Cool Normal Weak Yes
Rain Mild Normal Weak Yes
Sunny Mild Normal Strong Yes
Overcast Mild High Strong Yes
Overcast Hot Normal Weak Yes
Rain Mild High Strong No"""
rows = [r.split() for r in D.splitlines()]
x = ['Sunny', 'Cool', 'High', 'Strong']

def classify(x, alpha):
    score = {}
    for c in ('Yes', 'No'):
        sub = [r for r in rows if r[-1] == c]
        p = len(sub) / len(rows); terms = [f"{len(sub)}/14"]
        for j, v in enumerate(x):
            k = len({r[j] for r in rows})
            cnt = sum(r[j] == v for r in sub)
            p *= (cnt + alpha) / (len(sub) + alpha * k)
            terms.append(f"{cnt + alpha}/{len(sub) + alpha * k}")
        score[c] = p
        print(f"  {c}: {' x '.join(terms)} = {p:.5f}")
    t = sum(score.values())
    print("  posterior:", {c: round(s / t, 3) for c, s in score.items()})

print("No smoothing"); classify(x, 0)
print("Laplace smoothing"); classify(x, 1)
print("Overcast with no smoothing"); classify(['Overcast', 'Cool', 'High', 'Strong'], 0)
```

Output:

```text
No smoothing
  Yes: 9/14 x 2/9 x 3/9 x 3/9 x 3/9 = 0.00529
  No: 5/14 x 3/5 x 1/5 x 4/5 x 3/5 = 0.02057
  posterior: {'Yes': 0.205, 'No': 0.795}
Laplace smoothing
  Yes: 9/14 x 3/12 x 4/12 x 4/11 x 4/11 = 0.00708
  No: 5/14 x 4/8 x 2/8 x 5/7 x 4/7 = 0.01822
  posterior: {'Yes': 0.28, 'No': 0.72}
Overcast with no smoothing
  Yes: 9/14 x 4/9 x 3/9 x 3/9 x 3/9 = 0.01058
  No: 5/14 x 0/5 x 1/5 x 4/5 x 3/5 = 0.00000
  posterior: {'Yes': 1.0, 'No': 0.0}
```

The last case shows the problem: "Overcast" never occurs with No, so No gets exactly 0.

---

## 4. Gaussian Naive Bayes

For numeric features, assume a normal distribution per class:

$$P(x \mid C) = \frac{1}{\sqrt{2\pi\sigma_C^2}}\exp\left(-\frac{(x-\mu_C)^2}{2\sigma_C^2}\right)$$

## 5. Worked Example 2: Height

M: 180, 175, 185, 178. F: 160, 165, 158, 163. Equal priors. Classify 170 cm.

1. $\mu_M = 179.5$, $\sigma_M^2 = 13.25$. $\mu_F = 161.5$, $\sigma_F^2 = 7.25$ (dividing by $n$).
2. Densities at 170: M 0.003637, F 0.001016.
3. Posterior for M $= 0.003637/(0.003637 + 0.001016) = 0.782$.

```python
import numpy as np
from sklearn.naive_bayes import GaussianNB
h = {'M': [180, 175, 185, 178], 'F': [160, 165, 158, 163]}   # heights in cm
x = 170
for c, v in h.items():
    mu, var = np.mean(v), np.var(v)                       # ML (divide by n) variance
    lik = np.exp(-(x - mu) ** 2 / (2 * var)) / np.sqrt(2 * np.pi * var)
    print(f"{c}: mean={mu:.2f} var={var:.4f} likelihood={lik:.6f} x prior={0.5 * lik:.6f}")
X = np.array(h['M'] + h['F']).reshape(-1, 1); y = ['M'] * 4 + ['F'] * 4
m = GaussianNB().fit(X, y)
print(dict(zip(m.classes_.tolist(), np.round(m.predict_proba([[x]])[0], 4).tolist())))
```

Output:

```text
M: mean=179.50 var=13.2500 likelihood=0.003637 x prior=0.001818
F: mean=161.50 var=7.2500 likelihood=0.001016 x prior=0.000508
{'F': 0.2183, 'M': 0.7817}
```

A density can exceed 1; it is not a probability.

---

## 6. Variants

| Variant | Features | Use |
| :--- | :--- | :--- |
| Categorical | Discrete values | Tables like Play Tennis |
| Multinomial | Counts | Word counts in documents |
| Bernoulli | Present or absent | Short text |
| Gaussian | Real numbers | Measurements |

With many features, add **log probabilities** to avoid underflow.

## 7. Bayesian Belief Networks

A directed acyclic graph that states which variables depend on which:

$$P(x_1,\dots,x_n) = \prod_i P(x_i \mid parents(x_i))$$

```mermaid
flowchart TD
    Cloudy --> Rain
    Cloudy --> Sprinkler
    Rain --> Wet["Grass wet"]
    Sprinkler --> Wet
```

Naive Bayes is the special case where the class is the only parent of every feature.

## 8. Common Mistakes

- Forgetting the prior.
- Comparing unnormalised scores and calling them probabilities.
- Smoothing the numerator but not the denominator.
- Confusing $P(x \mid C)$ with $P(C \mid x)$.

## Exam notes

**Memorise** Bayes theorem, the naive product, Laplace formula.

**Likely questions**

1. **Why "naive"?** It assumes conditional independence of features.
2. **Why smooth?** To avoid zero products.
3. **Classify a new row.** Count, multiply, compare.
4. **A test is 99% sensitive, 95% specific, disease rate 1%. P(disease | positive)?** $0.0099/(0.0099+0.0495) = 0.167$.
