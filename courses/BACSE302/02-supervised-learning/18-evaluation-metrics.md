---
title: "Evaluation Metrics for Supervised Learning"
summary: "Confusion matrix measures, ROC and precision-recall curves, regression errors and cross-validation."
---

# Evaluation Metrics

A **metric** is the number you report to say how good a model is on data it did not train on. Pick it to match the cost of mistakes.

## 1. Confusion matrix

| | Predicted positive | Predicted negative |
|---|---|---|
| **Actual positive** | TP | FN |
| **Actual negative** | FP | TN |

| Metric | Formula | Question answered |
|---|---|---|
| Accuracy | $(TP+TN)/N$ | how often right |
| Precision | $TP/(TP+FP)$ | of the alarms, how many real |
| Recall (sensitivity, TPR) | $TP/(TP+FN)$ | of the real cases, how many found |
| Specificity (TNR) | $TN/(TN+FP)$ | of the negatives, how many cleared |
| FPR | $FP/(FP+TN)$ | $1 -$ specificity |
| F1 | $2PR/(P+R)$ | balance of precision and recall |
| $F_\beta$ | $(1+\beta^2)PR/(\beta^2P+R)$ | $\beta>1$ favours recall |
| MCC | $\dfrac{TP\cdot TN - FP\cdot FN}{\sqrt{(TP+FP)(TP+FN)(TN+FP)(TN+FN)}}$ | correlation, fair under imbalance |

## 2. Worked example

$TP = 40$, $FN = 10$, $FP = 20$, $TN = 130$, so $N = 200$.

- Accuracy $= 170/200 = 0.85$
- Precision $= 40/60 = 0.667$, Recall $= 40/50 = 0.8$
- F1 $= 2(0.667)(0.8)/1.467 = 0.727$, $F_2 = 0.769$
- Specificity $= 130/150 = 0.867$, MCC $= 0.630$

**Cohen's kappa** compares accuracy with chance agreement $p_e = (60 \times 50 + 140 \times 150)/200^2 = 0.6$: $\kappa = (0.85-0.6)/(1-0.6) = 0.625$.

**Multiclass:** compute per class, then **macro** average (classes equal), **weighted** (by support) or **micro** (pool the counts; equals accuracy for single-label problems).

## 3. ROC and precision-recall

The **ROC curve** plots TPR against FPR as the threshold moves. **AUC** is the probability that a random positive scores above a random negative.

Scores with labels: 0.9 (+), 0.8 (+), 0.7 (−), 0.6 (+), 0.4 (−), 0.2 (−). Of the $3 \times 3 = 9$ positive-negative pairs only (0.6, 0.7) is wrong, so AUC $= 8/9 = 0.889$.

```mermaid
xychart-beta
  title "ROC points: TPR at each FPR"
  x-axis "False positive rate" ["0", "0.33", "0.67", "1"]
  y-axis "True positive rate" 0 --> 1
  line [0.67, 1, 1, 1]
```

The **precision-recall curve** ignores true negatives, so it is more informative when positives are rare. Its summary, average precision, has a baseline equal to the positive rate.

## 4. Regression metrics

| Metric | Formula | Note |
|---|---|---|
| MAE | $\frac1n\sum\lvert e\rvert$ | same units, robust |
| MSE | $\frac1n\sum e^2$ | punishes large errors |
| RMSE | $\sqrt{MSE}$ | same units |
| $R^2$ | $1 - SSE/SST$ | 1 is perfect, 0 is the mean model |
| MAPE | $\frac{100}{n}\sum\lvert e/y\rvert$ | breaks when $y$ is near 0 |

## 5. Cross-validation

```mermaid
flowchart LR
  A["Split into k folds"] --> B["Train on k-1 folds"]
  B --> C["Score on the left-out fold"]
  C --> D["Repeat k times and average"]
```

Use **stratified** folds for classification, **grouped** folds when samples from one person must stay together, and forward splits for time series.

```python
from sklearn.metrics import (cohen_kappa_score, f1_score, fbeta_score,
                             matthews_corrcoef, roc_auc_score)

y = [1] * 50 + [0] * 150
p = [1] * 40 + [0] * 10 + [1] * 20 + [0] * 130
print(f"F1={f1_score(y, p):.3f} F2={fbeta_score(y, p, beta=2):.3f} "
      f"MCC={matthews_corrcoef(y, p):.3f} kappa={cohen_kappa_score(y, p):.3f}")
print(f"AUC={roc_auc_score([1,1,0,1,0,0], [.9,.8,.7,.6,.4,.2]):.3f}")
```

Output:

```text
F1=0.727 F2=0.769 MCC=0.630 kappa=0.625
AUC=0.889
```

## Common mistakes

- Reporting accuracy on imbalanced data.
- Computing AUC from hard 0/1 predictions instead of scores.
- Averaging per-fold precision and recall and then calling their combination the mean F1.
- Tuning the threshold on the test set.

## Exam notes

**Memorise:** the confusion matrix formulas, AUC meaning, $R^2$.

**Likely questions**

1. **Precision or recall for cancer screening?** Recall: a missed case is costly.
2. **What is AUC 0.5?** Random ranking.
3. **Why the harmonic mean in F1?** It is low if either precision or recall is low.
4. **Why stratify?** To keep class proportions in every fold.
