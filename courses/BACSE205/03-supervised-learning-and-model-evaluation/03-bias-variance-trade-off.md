---
title: "Bias Variance Trade-off"
summary: "Underfitting and overfitting, the decomposition of expected squared error, its derivation, a simulation and the remedies."
---

# Bias Variance Trade-off

A model can be wrong because it is **too simple** to capture the pattern, or because it is **so flexible** that it follows the noise of one particular training set.

| Term | Meaning |
| :--- | :--- |
| **Bias** | Error of the **average** model from the truth |
| **Variance** | How much the model changes from one training set to another |
| **Irreducible noise** | Randomness in the target itself |

---

## 1. Decomposition

Assume $y = f(x) + \varepsilon$ with $E[\varepsilon] = 0$, $Var(\varepsilon) = \sigma^2$. Let $\hat f$ be trained on a random data set.

$$E\big[(y - \hat f(x))^2\big] = \underbrace{(E[\hat f] - f)^2}_{\text{bias}^2} + \underbrace{E\big[(\hat f - E[\hat f])^2\big]}_{\text{variance}} + \underbrace{\sigma^2}_{\text{noise}}$$

### Derivation

1. Write $y - \hat f = \varepsilon + (f - E[\hat f]) + (E[\hat f] - \hat f)$.
2. Square and take expectations. There are three squares and three cross terms.
3. $\varepsilon$ is independent of $\hat f$ and has mean 0, so both cross terms containing $\varepsilon$ vanish.
4. $f - E[\hat f]$ is a constant and $E[E[\hat f] - \hat f] = 0$, so the third cross term vanishes.
5. The three squares are exactly noise, bias squared and variance.

---

## 2. Underfitting and Overfitting

| | Underfit | Good fit | Overfit |
| :--- | :--- | :--- | :--- |
| Bias | High | Low | Low |
| Variance | Low | Moderate | High |
| Training error | High | Low | Very low |
| Test error | High | Low | High |

```plot
y = 1/x
y = x/4
y = 1/x + x/4
x: 0.3, 5
y: 0, 4
```

Read the curves against model complexity on the horizontal axis: the falling curve is bias squared, the rising one variance, and their sum is U shaped. The plot is a schematic, not data.

---

## 3. Worked Example 1: Simulation

True function $\sin(2\pi x)$, noise $\sigma = 0.3$, 20 points per training set, 500 training sets, polynomial fits of degree 1, 3 and 9.

```python
import numpy as np
rng = np.random.default_rng(0)
f = lambda x: np.sin(2 * np.pi * x)
x_test = np.linspace(0.05, 0.95, 50)
sigma, n, trials = 0.3, 20, 500

print("degree  bias^2  variance  noise  expected test MSE")
for deg in (1, 3, 9):
    preds = np.empty((trials, len(x_test)))
    for t in range(trials):
        x = np.linspace(0, 1, n)
        y = f(x) + rng.normal(0, sigma, n)
        preds[t] = np.polyval(np.polyfit(x, y, deg), x_test)
    bias2 = np.mean((preds.mean(0) - f(x_test)) ** 2)
    var = np.mean(preds.var(0))
    print(f"{deg:4d}   {bias2:.4f}   {var:.4f}   {sigma**2:.4f}   {bias2 + var + sigma**2:.4f}")
```

Output:

```text
degree  bias^2  variance  noise  expected test MSE
   1   0.1819   0.0080   0.0900   0.2799
   3   0.0053   0.0135   0.0900   0.1088
   9   0.0001   0.0374   0.0900   0.1275
```

- Degree 1: large bias, small variance. **Underfits.**
- Degree 3: both small. **Best.**
- Degree 9: almost no bias, larger variance. **Overfits.**

## 4. Worked Example 2: By Hand

At one point the truth is $f = 10$. Four models trained on four data sets predict 8, 9, 7, 8. Noise variance is 1.

1. Mean prediction $= 32/4 = 8$.
2. Bias squared $= (8 - 10)^2 = 4$.
3. Variance $= (0 + 1 + 1 + 0)/4 = 0.5$.
4. Expected squared error $= 4 + 0.5 + 1 = 5.5$.

Check: mean of $(10 - \hat f)^2$ is $(4 + 1 + 9 + 4)/4 = 4.5$, and adding the noise 1 gives 5.5.

---

## 5. Diagnosing with Learning Curves

| Observation | Diagnosis | What helps |
| :--- | :--- | :--- |
| Training and validation error both high and close | High bias | More features, more complex model, less regularisation |
| Training low, validation much higher | High variance | More data, simpler model, regularisation, ensembles |
| More data does not lower either | Bias or noise | Better features |

## 6. Controlling the Trade-off

| Method | Effect |
| :--- | :--- |
| L2 (ridge) $\lambda \sum w_j^2$ | Shrinks weights; more bias, less variance |
| L1 (lasso) $\lambda \sum \lvert w_j \rvert$ | Some weights become exactly zero |
| Pruning or depth limit | Simpler tree |
| Larger $k$ in KNN | Smoother, more bias |
| Early stopping, dropout | Less variance in networks |
| Bagging (random forest) | Mainly reduces variance |
| Boosting | Mainly reduces bias |

## Worked Example 3: A Little Bias Can Help

Estimate a mean $\mu = 2$ from $n = 4$ samples with variance $\sigma^2 = 4$. Compare the sample mean $\bar y$ with a shrunk estimate $c\,\bar y$.

$$\text{bias}^2 = (1-c)^2\mu^2, \qquad \text{variance} = c^2\sigma^2/n$$

| $c$ | bias squared | variance | total |
| :-: | :-: | :-: | :-: |
| 1.0 | 0 | 1.00 | 1.00 |
| 0.8 | 0.16 | 0.64 | **0.80** |
| 0.5 | 1.00 | 0.25 | 1.25 |

A small bias lowers the total error; too much raises it. **Ridge regression** works the same way. The best $c$ here is $\mu^2/(\mu^2 + \sigma^2/n) = 0.8$.

---

## 7. Common Mistakes

- Treating bias here as the intercept $b$, or as social bias.
- Thinking more data fixes high bias.
- Forgetting the noise term: test error cannot go below $\sigma^2$ on average.
- Choosing complexity by training error.

## Exam notes

**Memorise**

- Error = bias squared + variance + noise.
- High bias is underfitting; high variance is overfitting.

**Likely questions**

1. **Derive the decomposition.** The five steps above.
2. **Training error 1%, test error 20%. What is wrong?** High variance.
3. **How does $k$ affect KNN?** Small $k$: low bias, high variance. Large $k$: the opposite.
4. **Can both be zero?** Not in general, and noise remains anyway.
