---
title: "Performance Metrics"
summary: "Confusion matrix, accuracy, precision, recall, F1, ROC and AUC, multi class averaging and regression error measures."
---

# Performance Metrics

A metric turns predictions into a number. Choose it from the **cost of each kind of error**.

---

## 1. Confusion Matrix

| | Predicted positive | Predicted negative |
| :--- | :---: | :---: |
| **Actual positive** | TP | FN (miss) |
| **Actual negative** | FP (false alarm) | TN |

| Metric | Formula | Question answered |
| :--- | :--- | :--- |
| Accuracy | $\frac{TP+TN}{TP+TN+FP+FN}$ | How often right |
| Precision | $\frac{TP}{TP+FP}$ | Of predicted positives, how many are real |
| Recall (sensitivity, TPR) | $\frac{TP}{TP+FN}$ | Of real positives, how many were found |
| Specificity (TNR) | $\frac{TN}{TN+FP}$ | Of real negatives, how many were cleared |
| FPR | $\frac{FP}{FP+TN} = 1 - TNR$ | Share of negatives falsely flagged |
| F1 | $\frac{2PR}{P+R}$ | Harmonic mean of precision and recall |
| $F_\beta$ | $\frac{(1+\beta^2)PR}{\beta^2 P + R}$ | $\beta > 1$ favours recall |

- Disease screening: favour **recall**.
- Spam filter: favour **precision** (do not lose real mail).

---

## 2. Worked Example 1: Imbalanced Data

1000 patients, 10 sick. A model predicts "healthy" for everyone.

- TP = 0, FN = 10, FP = 0, TN = 990.
- Accuracy = 99%. Recall = 0. Precision is undefined (0/0).

A second model: TP = 8, FN = 2, FP = 40, TN = 950.

- Accuracy = 95.8%. Recall = 0.8. Precision $= 8/48 = 0.167$. F1 $= 0.276$.

The second is far more useful although its accuracy is **lower**.

---

## 3. ROC Curve and AUC

A classifier gives a **score**; a **threshold** turns it into a label. The **ROC curve** plots TPR against FPR for every threshold. **AUC** is the area under it.

- 1.0: perfect ranking. 0.5: random guessing.
- AUC equals the probability that a random positive gets a **higher score** than a random negative (ties count half).

## 4. Worked Example 2

| Score | 0.95 | 0.80 | 0.70 | 0.60 | 0.40 | 0.35 | 0.30 | 0.20 | 0.10 | 0.05 |
| :--- | :-: | :-: | :-: | :-: | :-: | :-: | :-: | :-: | :-: | :-: |
| Actual | 1 | 1 | 0 | 1 | 0 | 0 | 1 | 0 | 0 | 0 |

At threshold 0.5 the predicted positives are the first four.

- TP = 3, FP = 1, FN = 1, TN = 5.
- Accuracy $= 8/10$, precision $= 3/4$, recall $= 3/4$, F1 $= 0.75$, specificity $= 5/6$.

**AUC by counting pairs:** there are $4 \times 6 = 24$ positive-negative pairs. Positive 0.95 and 0.80 each beat all 6 negatives, 0.60 beats 5, 0.30 beats 3. Total $6+6+5+3 = 20$. AUC $= 20/24 = 0.833$.

```python
import numpy as np
from sklearn.metrics import (confusion_matrix, accuracy_score, precision_score,
                             recall_score, f1_score, roc_auc_score, roc_curve)

y = np.array([1, 1, 1, 1, 0, 0, 0, 0, 0, 0])
score = np.array([0.95, 0.80, 0.60, 0.30, 0.70, 0.40, 0.35, 0.20, 0.10, 0.05])
pred = (score >= 0.5).astype(int)
tn, fp, fn, tp = confusion_matrix(y, pred).ravel()
print(f"TP={tp} FP={fp} FN={fn} TN={tn}")
print(f"accuracy={accuracy_score(y, pred):.4f} precision={precision_score(y, pred):.4f} "
      f"recall={recall_score(y, pred):.4f} F1={f1_score(y, pred):.4f}")
print(f"specificity={tn / (tn + fp):.4f}")
fpr, tpr, thr = roc_curve(y, score, drop_intermediate=False)
for a, b, t in zip(fpr, tpr, thr):
    print(f"  threshold {t:>5.2f}: FPR={a:.3f} TPR={b:.3f}")
print(f"ROC-AUC={roc_auc_score(y, score):.4f}")
pos, neg = score[y == 1], score[y == 0]
wins = sum((p > q) + 0.5 * (p == q) for p in pos for q in neg)
print(f"pairs won by positives: {wins:.0f} of {len(pos) * len(neg)}")

from sklearn.metrics import mean_absolute_error, mean_squared_error, r2_score
a, p = [3, 5, 7, 9], [2.5, 5.5, 8, 8]
mse = mean_squared_error(a, p)
print(f"regression: MAE={mean_absolute_error(a, p):.4f} MSE={mse:.4f} "
      f"RMSE={mse**0.5:.4f} R2={r2_score(a, p):.4f}")
```

Output:

```text
TP=3 FP=1 FN=1 TN=5
accuracy=0.8000 precision=0.7500 recall=0.7500 F1=0.7500
specificity=0.8333
  threshold   inf: FPR=0.000 TPR=0.000
  threshold  0.95: FPR=0.000 TPR=0.250
  threshold  0.80: FPR=0.000 TPR=0.500
  threshold  0.70: FPR=0.167 TPR=0.500
  threshold  0.60: FPR=0.167 TPR=0.750
  threshold  0.40: FPR=0.333 TPR=0.750
  threshold  0.35: FPR=0.500 TPR=0.750
  threshold  0.30: FPR=0.500 TPR=1.000
  threshold  0.20: FPR=0.667 TPR=1.000
  threshold  0.10: FPR=0.833 TPR=1.000
  threshold  0.05: FPR=1.000 TPR=1.000
ROC-AUC=0.8333
pairs won by positives: 20 of 24
regression: MAE=0.7500 MSE=0.6250 RMSE=0.7906 R2=0.8750
```

```mermaid
xychart-beta
    title "ROC points (TPR at FPR in sixths)"
    x-axis "FPR x 6" [0, 1, 2, 3, 4, 5, 6]
    y-axis "TPR" 0 --> 1
    line [0.5, 0.75, 0.75, 1, 1, 1, 1]
```

The chart shows the highest TPR reached at each FPR value.

---

## 5. Multi-class

Compute precision and recall per class, then average.

| Average | How | Effect |
| :--- | :--- | :--- |
| Macro | Plain mean over classes | Rare classes count equally |
| Weighted | Mean weighted by class size | Follows the data mix |
| Micro | Pool all TP, FP, FN | Equals accuracy for single-label problems |

## 6. Regression Metrics

| Metric | Formula | Note |
| :--- | :--- | :--- |
| MAE | $\frac1n\sum\lvert y - \hat y\rvert$ | Less sensitive to outliers |
| MSE | $\frac1n\sum (y-\hat y)^2$ | Punishes large errors |
| RMSE | $\sqrt{MSE}$ | Same unit as target |
| $R^2$ | $1 - \frac{SSE}{SST}$ | Share of variance explained; can be negative |

**Hand check** for actual (3, 5, 7, 9), predicted (2.5, 5.5, 8, 8): errors 0.5, -0.5, -1, 1.

- MAE $= 3/4 = 0.75$. MSE $= (0.25+0.25+1+1)/4 = 0.625$. RMSE $= 0.791$.
- SST $= 9+1+1+9 = 20$, SSE $= 2.5$, $R^2 = 0.875$.

## 7. Common Mistakes

- Swapping precision and recall.
- Using the arithmetic mean for F1.
- Computing AUC from hard labels instead of scores.
- Reporting only accuracy on imbalanced data.

## Exam notes

**Memorise** the confusion matrix and every formula above.

**Likely questions**

1. **Compute the metrics from a matrix.** Substitute directly.
2. **Why harmonic mean in F1?** It is low if either value is low: P = 1, R = 0.01 gives about 0.02.
3. **What does AUC 0.5 mean?** No ability to rank.
4. **When is $R^2$ negative?** When the model is worse than predicting the mean.
