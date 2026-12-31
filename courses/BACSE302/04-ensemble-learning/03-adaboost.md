---
title: "Boosting and AdaBoost"
summary: "Reweighting misclassified points round by round, with three rounds worked by hand."
---

# Boosting and AdaBoost

**Boosting** builds a strong model from **weak learners** (barely better than chance), one after another, each concentrating on what the earlier ones got wrong. **AdaBoost** does this by re-weighting the training points.

## 1. Algorithm (labels $\pm1$)

1. Weights $w_i = 1/n$.
2. For $t = 1..T$:
   - train $h_t$ with the weights;
   - error $\epsilon_t = \sum_{h_t(x_i)\ne y_i}w_i$;
   - say $\alpha_t = \tfrac12\ln\dfrac{1-\epsilon_t}{\epsilon_t}$;
   - update $w_i \leftarrow w_i\,e^{-\alpha_ty_ih_t(x_i)}$ and normalise.
3. Output $H(x) = \text{sign}\sum_t\alpha_th_t(x)$.

If $\epsilon_t = 0.5$ then $\alpha_t = 0$. After normalising, the misclassified points of the last round always hold total weight 0.5.

```mermaid
flowchart LR
  A["Equal weights"] --> B["Fit weak learner"]
  B --> C["Compute error and alpha"]
  C --> D["Raise weights of mistakes"]
  D --> B
  C --> E["Weighted vote of all learners"]
```

## 2. Why that alpha

AdaBoost is stage-wise minimisation of the **exponential loss** $\sum e^{-y_iF(x_i)}$. Adding $\alpha h$ gives $(1-\epsilon)e^{-\alpha} + \epsilon e^{\alpha}$ (times a constant). Its derivative vanishes at $\alpha = \tfrac12\ln\frac{1-\epsilon}{\epsilon}$.

Training error is at most $\prod_t 2\sqrt{\epsilon_t(1-\epsilon_t)}$, which falls exponentially if every $\epsilon_t$ stays below $0.5$ by a fixed amount.

## 3. Worked example

$x = 1..10$, $y = +,+,+,-,-,-,+,+,+,-$. Weak learners are threshold stumps. All weights start at $0.1$.

| Round | Stump predicts $+$ when | $\epsilon$ | $\alpha$ | Mistakes by this stump | Ensemble errors |
|---|---|---|---|---|---|
| 1 | $x < 3.5$ | 0.3000 | 0.4236 | 7, 8, 9 | 3 |
| 2 | $x < 9.5$ | 0.2143 | 0.6496 | 4, 5, 6 | 3 |
| 3 | $x > 6.5$ | 0.1818 | 0.7520 | 1, 2, 3, 10 | **0** |

**Round 1 update.** Right points: $0.1e^{-0.4236} = 0.0655$; wrong: $0.1e^{0.4236} = 0.1528$. Sum $7(0.0655)+3(0.1528) = 0.9165$. Normalised: $0.0714$ and $0.1667$.

**Final scores** $F = \sum\alpha h$: points 1–3: $0.321$; 4–6: $-0.526$; 7–9: $0.978$; 10: $-0.321$. All signs match.

```python
import numpy as np

x = np.arange(1, 11)
y = np.array([1, 1, 1, -1, -1, -1, 1, 1, 1, -1])
w, F = np.ones(10) / 10, np.zeros(10)
for r in range(1, 4):
    stumps = [(s, t) for t in np.arange(1.5, 10) for s in (1, -1)]
    err = [round(w[np.where(x < t, s, -s) != y].sum(), 10) for s, t in stumps]
    s, t = stumps[int(np.argmin(err))]
    p = np.where(x < t, s, -s)
    e = w[p != y].sum()
    a = 0.5 * np.log((1 - e) / e)
    w = w * np.exp(-a * y * p)
    w /= w.sum()
    F += a * p
    print(r, float(t), s, f"eps={e:.4f} alpha={a:.4f} errors={(np.sign(F) != y).sum()}")
print(np.round(F, 3).tolist())
```

Output:

```text
1 3.5 1 eps=0.3000 alpha=0.4236 errors=3
2 9.5 1 eps=0.2143 alpha=0.6496 errors=3
3 6.5 -1 eps=0.1818 alpha=0.7520 errors=0
[0.321, 0.321, 0.321, -0.526, -0.526, -0.526, 0.978, 0.978, 0.978, -0.321]
```

## 4. Strengths and limits

Few parameters and often strong results, but sensitive to **label noise**: wrong labels keep gaining weight. Multiclass versions such as SAMME exist.

## 5. Checking the error bound

For the three rounds above, $2\sqrt{\epsilon(1-\epsilon)}$ equals $0.9165$, $0.8207$ and $0.7714$. Their product is $0.580$, so training error is guaranteed to be at most 58 percent. The actual error is 0: the bound is loose, but it keeps shrinking with every round that has $\epsilon < 0.5$.

For comparison, a single stump cannot do better than 3 errors in 10 on this data, because the labels switch sign three times. A weighted vote of three stumps produces three boundaries.

## Common mistakes

- Forgetting to normalise the weights.
- Using $\log_{10}$ for $\alpha$.
- Weighting the final vote equally.
- Boosting a very deep tree.

## Exam notes

**Memorise:** $\epsilon$, $\alpha$, weight update.

**Likely questions**

1. **What is a weak learner?** One slightly better than random.
2. **What if $\epsilon > 0.5$?** $\alpha$ is negative, the learner's vote is flipped; many implementations stop instead.
3. **Loss minimised?** Exponential.
4. **Can it run in parallel?** No, rounds depend on each other.
