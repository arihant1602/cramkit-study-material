---
title: "Bias and Variance Trade-off"
summary: "Decomposing expected squared error, diagnosing underfitting and overfitting, and how ensembles act."
---

# Bias and Variance Trade-off

Imagine training the same model on many different samples. **Bias** is how far the average prediction is from the truth. **Variance** is how much predictions jump from sample to sample.

## 1. Decomposition

Let $y = f(x)+\epsilon$ with $E[\epsilon]=0$, $\text{Var}(\epsilon)=\sigma^2$, and $\hat f$ learned from random data. At a point $x$:

$$E[(y-\hat f)^2] = \underbrace{(E[\hat f]-f)^2}_{bias^2} + \underbrace{E[(\hat f - E[\hat f])^2]}_{variance} + \underbrace{\sigma^2}_{noise}$$

**Derivation.** Write $y - \hat f = \epsilon + (f - E\hat f) + (E\hat f - \hat f)$. Squaring and taking expectations, the cross terms vanish because $\epsilon$ and the last term have mean zero and the new noise is independent of $\hat f$.

The noise term cannot be reduced by any model.

```plot
y = 1/x
y = 0.2*x
y = 1/x + 0.2*x + 0.3
x: 0.4, 6
y: 0, 3
```

As complexity (horizontal axis) grows, bias squared falls, variance rises, and total error has a minimum.

## 2. Worked example

Estimate a mean $\mu = 2$ from $n = 4$ samples with noise variance 4, using $\hat\mu = c\,\bar y$.

- Bias $= (c-1)\mu$. Variance $= c^2\sigma^2/n = c^2$.

| $c$ | Bias² | Variance | Sum |
|---|---|---|---|
| 1.0 | 0 | 1.00 | 1.00 |
| 0.8 | 0.16 | 0.64 | **0.80** |
| 0.5 | 1.00 | 0.25 | 1.25 |

A little bias (shrinkage, as in ridge) gives lower total error.

```python
import numpy as np

rng = np.random.default_rng(0)
means = rng.normal(2, 2, (200000, 4)).mean(1)
for c in (1.0, 0.8, 0.5):
    e = c * means
    print(c, f"bias2={(e.mean() - 2) ** 2:.2f} var={e.var():.2f} "
             f"mse={((e - 2) ** 2).mean():.2f}")
```

Output:

```text
1.0 bias2=0.00 var=1.00 mse=1.00
0.8 bias2=0.16 var=0.64 mse=0.80
0.5 bias2=1.00 var=0.25 mse=1.25
```

## 3. Diagnosis

| Symptom | Problem | Remedies |
|---|---|---|
| high training and validation error | high bias (underfit) | richer model, more features, less regularisation |
| low training, much higher validation error | high variance (overfit) | more data, regularisation, simpler model, bagging |

**Learning curves** plot error against training size. A persistent gap means variance; two curves that meet at a high level mean bias.

```mermaid
flowchart TB
  A{"Training error high?"} -->|Yes| B["Reduce bias"]
  A -->|No| C{"Validation error much higher?"}
  C -->|Yes| D["Reduce variance"]
  C -->|No| E["Good fit"]
```

## 4. Ensembles and the trade-off

| Method | Bias | Variance |
|---|---|---|
| Bagging, random forest | about the same | lower |
| Boosting | lower | can rise with many rounds |
| Regularisation | higher | lower |

Very large networks can show **double descent**: test error falls again after the model is big enough to fit the training set exactly. The simple U curve is a guide, not a law. The clean decomposition above is for squared loss.

## 5. Estimating the parts from predictions

The true value at a point is $f = 10$ and noise variance is 2. Models trained on three different samples predict 8, 12 and 13.

- Mean prediction $= 11$, so bias² $= (11-10)^2 = 1$.
- Variance $= (9 + 1 + 4)/3 = 4.667$.
- Expected squared error $= 1 + 4.667 + 2 = 7.667$.

Averaging such models would leave the bias at 1 and shrink the variance part.

## Common mistakes

- Saying more data fixes high bias.
- Forgetting the noise term.
- Confusing statistical bias with the intercept term.

## Exam notes

**Memorise:** the decomposition and its derivation.

**Likely questions**

1. **Effect of larger $k$ in KNN?** More bias, less variance.
2. **Deep tree: which problem?** High variance.
3. **Which does bagging reduce?** Variance.
4. **What is irreducible error?** Noise $\sigma^2$.
