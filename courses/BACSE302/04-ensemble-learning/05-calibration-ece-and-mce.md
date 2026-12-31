---
title: "Calibration in Large Models: ECE and MCE"
summary: "Confidence estimation for large networks and language models, with expected and maximum calibration error computed."
---

# Calibration and Confidence Estimation in Large Models

A large model's **confidence** is the probability it gives its chosen answer. It is **calibrated** if, among answers given with 80 percent confidence, about 80 percent are right. Large modern networks are often **over-confident**.

## 1. Measuring calibration

Split predictions into $M$ confidence bins $B_m$. For each:

$$acc(B_m) = \frac{1}{\lvert B_m\rvert}\sum_{i\in B_m}[\hat y_i = y_i], \qquad conf(B_m) = \frac1{\lvert B_m\rvert}\sum_{i\in B_m}\hat p_i$$

$$ECE = \sum_{m=1}^M\frac{\lvert B_m\rvert}{n}\,\lvert acc(B_m)-conf(B_m)\rvert$$

$$MCE = \max_m\,\lvert acc(B_m)-conf(B_m)\rvert$$

ECE is the average gap; MCE is the worst bin, which matters in safety-critical use.

## 2. Worked example

100 predictions:

| Bin | Count | Confidence | Accuracy | Gap | Weighted gap |
|---|---|---|---|---|---|
| 0.5–0.6 | 10 | 0.55 | 0.50 | 0.05 | 0.005 |
| 0.6–0.7 | 30 | 0.65 | 0.60 | 0.05 | 0.015 |
| 0.7–0.9 | 40 | 0.80 | 0.70 | 0.10 | 0.040 |
| 0.9–1.0 | 20 | 0.95 | 0.80 | 0.15 | 0.030 |

$ECE = 0.09$, $MCE = 0.15$. Accuracy is below confidence in every bin: over-confident.

```python
import numpy as np

n = np.array([10, 30, 40, 20])
conf = np.array([0.55, 0.65, 0.80, 0.95])
acc = np.array([0.50, 0.60, 0.70, 0.80])
gap = np.abs(acc - conf)
print(f"ECE={(n / n.sum() * gap).sum():.3f} MCE={gap.max():.3f}")
```

Output:

```text
ECE=0.090 MCE=0.150
```

## 3. Cautions about ECE

- It depends on the number and type of bins (equal width or equal count).
- Over and under-confidence in one bin can cancel inside its average.
- A useless model that always outputs the base rate has ECE 0.
- Multiclass ECE usually checks only the top class.

Report it with accuracy and a **proper scoring rule** (Brier score or log loss).

## 4. Confidence estimation in large models

| Method | How |
|---|---|
| Maximum softmax probability | simplest; often too high |
| Temperature scaling | one parameter fitted on validation data |
| Deep ensembles | average several independently trained models |
| Monte Carlo dropout | keep dropout on at test time and average |
| Token probabilities (language models) | use the probability of the answer tokens |
| Self-consistency | sample many answers and measure agreement |
| Verbalised confidence | ask the model to state a percentage; check it, as it can be unreliable |
| Conformal prediction | return a set of answers with a coverage guarantee under exchangeability |

```mermaid
flowchart LR
  A["Trained model"] --> B["Held-out calibration set"]
  B --> C["Fit temperature"]
  C --> D["Measure ECE on test set"]
```

**Self-consistency example:** of 10 sampled answers, 7 say "Paris". The confidence estimate is 0.7.

A temperature fitted on one data distribution may fail after a **distribution shift**.

## 5. ECE from raw predictions

Six predictions, two equal-width bins:

| Bin | (confidence, correct?) | Accuracy | Mean confidence | Gap |
|---|---|---|---|---|
| 0.50 to 0.75 | (0.65, yes), (0.55, no), (0.60, no) | 0.333 | 0.600 | 0.267 |
| 0.75 to 1.00 | (0.95, yes), (0.85, no), (0.90, yes) | 0.667 | 0.900 | 0.233 |

$ECE = 0.5(0.267) + 0.5(0.233) = 0.250$ and $MCE = 0.267$.

## Common mistakes

- Taking an unweighted average of bin gaps.
- Treating high accuracy as proof of calibration.
- Fitting temperature on the test set.

## Exam notes

**Memorise:** ECE and MCE formulas.

**Likely questions**

1. **ECE vs MCE?** Weighted average gap against largest gap.
2. **Does temperature scaling change accuracy?** No.
3. **Why are large networks over-confident?** Training keeps lowering log loss on correct training labels by pushing logits up.
4. **What is a reliability diagram?** Accuracy plotted against confidence per bin.
