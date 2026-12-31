---
title: "Model Calibration and Uncertainty Estimation"
summary: "Calibrated probabilities, Platt, isotonic and temperature scaling, types of uncertainty, and confidence versus prediction intervals."
---

# Model Calibration and Uncertainty Estimation

A forecast of "70 percent chance of rain" is **calibrated** if it rains on about 70 percent of the days when that was said. Accuracy asks "is the answer right?"; calibration asks "can I trust the stated confidence?".

## 1. Definition

A binary classifier with predicted probability $\hat p$ is perfectly calibrated if

$$P(Y = 1 \mid \hat p = q) = q \quad \text{for every } q \in [0,1]$$

A **reliability diagram** bins the predictions and plots the observed fraction of positives against the mean predicted probability. Perfect calibration is the diagonal. Below the diagonal the model is **over-confident** for positives; above it, under-confident.

```mermaid
xychart-beta
  title "Reliability diagram: model (bars) and ideal (line)"
  x-axis "Mean predicted probability" ["0.1", "0.3", "0.5", "0.7", "0.9"]
  y-axis "Observed fraction" 0 --> 1
  bar [0.22, 0.38, 0.51, 0.63, 0.77]
  line [0.1, 0.3, 0.5, 0.7, 0.9]
```

Here the observed fractions lie closer to 0.5 than the predictions do, which is typical over-confidence.

**Brier score:** $\frac1n\sum(\hat p_i - y_i)^2$; lower is better. It reflects both calibration and ability to separate classes.

## 2. Post-hoc calibration methods

Fit these on a **separate calibration set** (or by cross-validation), never on the training data used for the model.

| Method | Mapping | Parameters | Use when |
|---|---|---|---|
| **Platt scaling** | $\dfrac{1}{1+e^{Af+B}}$ applied to score $f$ ($A<0$) | 2 | little data, S-shaped distortion (SVMs) |
| **Isotonic regression** | any non-decreasing step function | many | plenty of data; can overfit small sets |
| **Temperature scaling** | $\text{softmax}(z/T)$ on logits $z$ | 1 | neural networks |

**Temperature scaling does not change accuracy**: dividing all logits by the same $T>0$ keeps their order. $T>1$ softens probabilities, $T<1$ sharpens them.

### Worked: temperature scaling

Logits $z = (4, 1, 0)$.

- $T = 1$: $e^4 = 54.598$, $e^1 = 2.718$, $e^0 = 1$, sum $58.316$. Probabilities $0.936, 0.047, 0.017$.
- $T = 2$: logits $(2, 0.5, 0)$: $7.389, 1.649, 1$, sum $10.038$. Probabilities $0.736, 0.164, 0.100$.

The predicted class is still the first.

### Worked: isotonic regression by Pool Adjacent Violators

Labels listed in increasing order of score: $0, 0, 1, 0, 1, 1$.

1. Scan for a decrease. Positions 3 and 4 are $1, 0$: a violation.
2. Pool them into their mean $0.5, 0.5$.
3. The sequence $0, 0, 0.5, 0.5, 1, 1$ is non-decreasing. Stop.

```python
import numpy as np
from scipy.special import softmax
from sklearn.isotonic import IsotonicRegression

for T in (1, 2):
    print("T =", T, np.round(softmax(np.array([4, 1, 0]) / T), 3))
iso = IsotonicRegression()
print(iso.fit_transform([1, 2, 3, 4, 5, 6], [0, 0, 1, 0, 1, 1]))
```

Output:

```text
T = 1 [0.936 0.047 0.017]
T = 2 [0.736 0.164 0.1  ]
[0.  0.  0.5 0.5 1.  1. ]
```

## 3. Kinds of uncertainty

| | **Aleatoric** | **Epistemic** |
|---|---|---|
| Source | noise inherent in the data | lack of knowledge about the model |
| Example | a fair coin toss | a region with no training data |
| More data of the same kind | does not remove it | reduces it |
| Estimated by | predicted noise variance, class probabilities | ensembles, Bayesian posteriors, Monte Carlo dropout |

## 4. Confidence vs prediction intervals

For simple linear regression at input $x_0$, with $s^2 = SSE/(n-2)$:

$$\text{CI for the mean: } \hat y_0 \pm t_{n-2}\, s\sqrt{\frac1n + \frac{(x_0-\bar x)^2}{S_{xx}}}$$

$$\text{PI for a new observation: } \hat y_0 \pm t_{n-2}\, s\sqrt{1 + \frac1n + \frac{(x_0-\bar x)^2}{S_{xx}}}$$

The extra 1 is the noise of the new point itself. So the PI is always wider, and it does not shrink to zero as $n$ grows. Both assume independent normal errors of constant variance.

### Worked example

Use $x = 1..5$, $y = 3,4,6,8,9$ from the linear regression note: $\hat y = 1.2 + 1.6x$, $SSE = 0.4$, $\bar x = 3$, $S_{xx} = 10$. At $x_0 = 4$, 95 percent level, $t_{3} = 3.182$.

1. $s = \sqrt{0.4/3} = 0.3651$, $\hat y_0 = 7.6$.
2. $1/n + (4-3)^2/10 = 0.3$.
3. CI half-width: $3.182 \times 0.3651 \times \sqrt{0.3} = 0.636$. CI $= [6.96, 8.24]$.
4. PI half-width: $3.182 \times 0.3651 \times \sqrt{1.3} = 1.325$. PI $= [6.28, 8.93]$.

```python
import numpy as np
from scipy import stats

s, t = np.sqrt(0.4 / 3), stats.t.ppf(0.975, 3)
for name, extra in [("CI", 0), ("PI", 1)]:
    h = t * s * np.sqrt(extra + 0.3)
    print(f"{name}: half-width {h:.3f} -> [{7.6 - h:.3f}, {7.6 + h:.3f}]")
```

Output:

```text
CI: half-width 0.636 -> [6.964, 8.236]
PI: half-width 1.325 -> [6.275, 8.925]
```

## 5. Other ways to get uncertainty

- **Bootstrap / ensembles:** train on resamples and look at the spread.
- **Quantile regression:** fit the 5th and 95th percentiles with the pinball loss.
- **Gaussian processes:** give a predictive variance that grows away from data.
- **Split conformal prediction:** take absolute residuals on a calibration set of size $n$, let $q$ be the $\lceil (n+1)(1-\alpha)\rceil$-th smallest, and report $\hat y \pm q$. Coverage is at least $1-\alpha$ on average if calibration and test points are exchangeable.

## Common mistakes

- Treating a softmax value as a reliable probability without checking.
- Calibrating on the training set.
- Saying calibration improves accuracy. It is a different property; a model that always predicts the base rate is calibrated and useless.
- Quoting a confidence interval as the range for the next observation.

## Exam notes

**Memorise:** definition of calibration, the three methods, CI vs PI formulas.

**Likely questions**

1. **Platt vs isotonic?** Parametric sigmoid needing little data, against a flexible monotone step function needing more.
2. **Why does temperature scaling keep accuracy?** It preserves the order of the logits.
3. **Which uncertainty does more data reduce?** Epistemic.
4. **Why is a prediction interval wider?** It adds the noise of a single new observation.
