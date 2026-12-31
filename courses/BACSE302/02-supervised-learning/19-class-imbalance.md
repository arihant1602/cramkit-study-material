---
title: "Handling Class Imbalance"
summary: "Class weights, resampling, SMOTE and threshold moving, with a rare disease screening lab."
---

# Handling Class Imbalance

When only 3 percent of patients have a disease, a model that says "healthy" to everyone is 97 percent accurate and useless. **Class imbalance** needs a suitable metric first, and then a method that makes the rare class count.

## 1. Methods

| Method | Idea | Caution |
|---|---|---|
| Class weights | multiply the loss of rare examples | probabilities become shifted |
| Random oversampling | duplicate rare examples | can overfit the copies |
| Random undersampling | drop common examples | loses information |
| SMOTE | create new rare points between neighbours | can create unrealistic points where classes overlap |
| Threshold moving | lower the decision threshold | choose it on validation data |

A common weighting is $w_c = N/(K N_c)$. For $N = 1000$ with 30 positives: $w_1 = 1000/60 = 16.67$, $w_0 = 1000/1940 = 0.515$.

## 2. SMOTE

For a minority point $x_i$:

1. Find its $k$ nearest **minority** neighbours.
2. Pick one, $x_n$.
3. Create $x_{new} = x_i + u(x_n - x_i)$ with $u$ uniform in $[0,1]$.

**Worked:** $x_i = (2,3)$, $x_n = (4,7)$, $u = 0.25$ gives $(2.5, 4)$.

```mermaid
flowchart TB
  A["Split data first"] --> B["Resample the training part only"]
  B --> C["Fit model"]
  C --> D["Choose threshold on validation data"]
  D --> E["Report recall and precision on untouched test data"]
```

## 3. Choosing a threshold from costs

For calibrated probability $p$, predict positive if $p \ge c_{FP}/(c_{FP}+c_{FN})$. If a missed case costs 9 times a false alarm, the threshold is $1/10 = 0.1$.

**Worked:** with $p = 0.2$, predicting positive costs $0.8 \times 1 = 0.8$ on average and predicting negative costs $0.2 \times 9 = 1.8$. Predict positive.

## Lab 9: Rare heart disease screening

The data is **synthetic**, with about 3 percent positives. SMOTE is written out here; the `imbalanced-learn` package offers the same as `SMOTE()`.

```python
import numpy as np
from sklearn.datasets import make_classification
from sklearn.linear_model import LogisticRegression
from sklearn.metrics import precision_score, recall_score
from sklearn.model_selection import train_test_split
from sklearn.neighbors import NearestNeighbors

X, y = make_classification(n_samples=6000, n_features=8, n_informative=5,
                           weights=[0.97], class_sep=1.2, random_state=9)
Xtr, Xte, ytr, yte = train_test_split(X, y, stratify=y, random_state=0)

def smote(X, y, k=5, seed=0):
    rng = np.random.default_rng(seed)
    P = X[y == 1]
    need = int((y == 0).sum() - len(P))
    nb = NearestNeighbors(n_neighbors=k + 1).fit(P).kneighbors(P)[1][:, 1:]
    i = rng.integers(len(P), size=need)
    j = nb[i, rng.integers(k, size=need)]
    new = P[i] + rng.random((need, 1)) * (P[j] - P[i])
    return np.vstack([X, new]), np.concatenate([y, np.ones(need, int)])

runs = [("plain", Xtr, ytr, None, 0.5), ("weighted", Xtr, ytr, "balanced", 0.5),
        ("smote", *smote(Xtr, ytr), None, 0.5),
        ("threshold 0.1", Xtr, ytr, None, 0.1)]
for name, A, b, cw, t in runs:
    m = LogisticRegression(class_weight=cw, max_iter=2000).fit(A, b)
    p = (m.predict_proba(Xte)[:, 1] >= t).astype(int)
    print(f"{name:14s} recall={recall_score(yte, p):.3f} "
          f"precision={precision_score(yte, p, zero_division=0):.3f}")
```

Output:

```text
plain          recall=0.056 precision=1.000
weighted       recall=0.630 precision=0.083
smote          recall=0.630 precision=0.085
threshold 0.1  recall=0.278 precision=0.179
```

Each remedy raises recall and lowers precision. In screening the false alarms go to a cheap follow-up test, so that trade is often accepted.

## Common mistakes

- Resampling before the train-test split, which leaks copies into the test set.
- Balancing the test set, which misstates real performance.
- Using accuracy to compare methods.
- Treating outputs of a resampled model as true disease probabilities.

## Exam notes

**Memorise:** class weight formula, SMOTE steps, cost-based threshold.

**Likely questions**

1. **SMOTE vs oversampling?** New interpolated points against exact copies.
2. **How to reduce false negatives?** Lower the threshold or weight the positive class.
3. **Which curve to report?** Precision-recall.
4. **Where does resampling go in cross-validation?** Inside each training fold.
