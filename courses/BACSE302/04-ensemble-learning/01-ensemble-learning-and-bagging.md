---
title: "Ensemble Learning and Bagging"
summary: "Why combining models helps, voting and stacking, bootstrap aggregating and out-of-bag error."
---

# Ensemble Learning and Bagging

An **ensemble** combines several **base learners** into one predictor. A crowd of different, reasonably good models usually beats any single member, because their mistakes partly cancel.

## 1. Ways to combine

| Method | Members | Combination | Mainly reduces |
|---|---|---|---|
| Voting or averaging | different algorithms | majority or mean | variance |
| **Bagging** | same algorithm, resampled data | majority or mean | variance |
| **Boosting** | same weak algorithm, in sequence | weighted sum | bias |
| **Stacking** | different algorithms | a second model learns how to combine | both |

Hard voting counts labels; soft voting averages probabilities.

## 2. Why it works

For independent classifiers each wrong with probability $p<0.5$, the majority of $M$ is wrong with probability $\sum_{k>M/2}\binom{M}{k}p^k(1-p)^{M-k}$. With $p = 0.3$: $M=5$ gives $0.163$, $M=21$ gives $0.026$.

Real models are correlated. For $B$ predictors with variance $\sigma^2$ and pairwise correlation $\rho$, the variance of their average is

$$\rho\sigma^2 + \frac{1-\rho}{B}\sigma^2$$

With $\sigma^2 = 4$, $\rho = 0.4$: $B = 1, 10, 100$ gives $4, 1.84, 1.62$. More members cannot push below $\rho\sigma^2 = 1.6$, so **diversity** matters.

## 3. Bagging (bootstrap aggregating)

1. Draw $B$ bootstrap samples: $n$ rows **with replacement**.
2. Train one model on each, independently (so in parallel).
3. Average (regression) or vote (classification).

```mermaid
flowchart TB
  D["Training data"] --> S1["Bootstrap 1"]
  D --> S2["Bootstrap 2"]
  D --> S3["Bootstrap 3"]
  S1 --> M1["Model 1"]
  S2 --> M2["Model 2"]
  S3 --> M3["Model 3"]
  M1 --> V["Vote or average"]
  M2 --> V
  M3 --> V
```

It helps **unstable** learners such as deep trees, and does little for stable ones such as linear regression.

## 4. Out-of-bag estimate

A given row is missed by one bootstrap sample with probability $(1-1/n)^n \to e^{-1} = 0.368$. So each sample has about **63.2 percent** unique rows. Predict every row using only the models that did not see it: the **out-of-bag (OOB) error**, a free validation estimate.

## 5. Worked example

Bootstrap samples of rows {1..5} and the predictions of three models for row 5:

| Model | Sample | Row 5 in sample? | Prediction |
|---|---|---|---|
| 1 | 1,2,2,4,5 | yes | A |
| 2 | 1,1,3,3,4 | no | B |
| 3 | 2,3,4,4,4 | no | B |

Bagged prediction: B (2 votes of 3). OOB prediction for row 5 uses models 2 and 3 only: B.

```python
from math import comb

for M in (5, 21):
    p = sum(comb(M, k) * 0.3 ** k * 0.7 ** (M - k) for k in range(M // 2 + 1, M + 1))
    print(M, round(p, 3))
print([round(0.4 * 4 + 0.6 * 4 / B, 3) for B in (1, 10, 100)])
print(round(1 - (1 - 1 / 1000) ** 1000, 4))
```

Output:

```text
5 0.163
21 0.026
[4.0, 1.84, 1.624]
0.6323
```

## 6. Hard and soft voting

Three classifiers give probabilities of class 1 as $0.9, 0.4, 0.4$.

- **Hard voting:** the labels are 1, 0, 0, so the answer is **0**.
- **Soft voting:** the mean is $1.7/3 = 0.567$, so the answer is **1**.

Soft voting uses how sure each model is, and works well when the probabilities are reasonably calibrated. For regression, predictions 10, 12 and 17 are bagged to their mean, 13.

## Common mistakes

- Sampling without replacement and calling it a bootstrap.
- Claiming bagging reduces bias much.
- Using the independent-voter formula for correlated models.

## Exam notes

**Memorise:** $\rho\sigma^2 + (1-\rho)\sigma^2/B$, 63.2 percent.

**Likely questions**

1. **Bagging vs boosting?** Parallel independent models against sequential error-correcting ones.
2. **What is OOB error?** Error on rows each model never saw.
3. **Why trees?** High variance, low bias.
4. **What is stacking?** A meta-model trained on base models' out-of-fold predictions.
