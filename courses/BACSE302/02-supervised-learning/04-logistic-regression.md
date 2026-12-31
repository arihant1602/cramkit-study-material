---
title: "Logistic Regression"
summary: "The sigmoid model, log loss and its gradient, odds ratios, softmax for many classes and a fraud detection lab."
---

# Logistic Regression

Despite its name, logistic regression is a **classifier**. It computes a linear score and squashes it into a probability.

## 1. Model

$$z = w^Tx + b, \qquad p = P(y=1\mid x) = \sigma(z) = \frac{1}{1+e^{-z}}$$

```plot
y = 1/(1+exp(-x))
x: -7, 7
y: -0.1, 1.1
```

Rearranging gives the **log-odds** (logit), which is linear in $x$:

$$\ln\frac{p}{1-p} = w^Tx + b$$

So a one-unit rise in $x_j$ multiplies the odds by $e^{w_j}$, the **odds ratio**. Predicting 1 when $p \ge 0.5$ is the same as $z \ge 0$: the decision boundary is a hyperplane.

## 2. Training by maximum likelihood

Each label is Bernoulli, so the likelihood is $\prod p_i^{y_i}(1-p_i)^{1-y_i}$. Its negative average logarithm is the **log loss** (binary cross-entropy):

$$J(w,b) = -\frac1n\sum_{i=1}^n \big[y_i\ln p_i + (1-y_i)\ln(1-p_i)\big]$$

Using $\sigma'(z) = \sigma(z)(1-\sigma(z))$, the chain rule collapses to

$$\frac{\partial J}{\partial w} = \frac1n\sum(p_i - y_i)x_i, \qquad \frac{\partial J}{\partial b} = \frac1n\sum(p_i-y_i)$$

$J$ is **convex**. There is no closed-form solution, so we use gradient descent or Newton-type methods.

**Algorithm**

1. Initialise $w = 0, b = 0$.
2. Compute all $p_i$.
3. Compute the gradient.
4. $w \leftarrow w - \eta\,\partial J/\partial w$, $b \leftarrow b - \eta\,\partial J/\partial b$.
5. Repeat until the loss stops falling.

> [!NOTE]
> If the classes are perfectly separable, the unregularised weights grow without bound. A penalty such as $\lambda\lVert w\rVert^2$ fixes this. In scikit-learn, `C` is the **inverse** of the regularisation strength, and it is on by default.

## 3. Worked example: one gradient step

$x = (1,2,3,4)$, $y = (0,0,1,1)$, start $w = b = 0$, $\eta = 0.5$.

**Step 1.** All $p_i = 0.5$. Initial loss $= \ln 2 = 0.6931$.

**Step 2.** $p - y = (0.5, 0.5, -0.5, -0.5)$.

**Step 3.** $\partial J/\partial w = (0.5 + 1 - 1.5 - 2)/4 = -0.5$, $\partial J/\partial b = 0$.

**Step 4.** $w = 0.25$, $b = 0$.

**Step 5.** New probabilities $\sigma(0.25), \sigma(0.5), \sigma(0.75), \sigma(1.0)$: $0.5622, 0.6225, 0.6792, 0.7311$.

New loss: $(-\ln 0.4378 - \ln 0.3775 - \ln 0.6792 - \ln 0.7311)/4 = (0.8260+0.9741+0.3867+0.3133)/4 = 0.6250$.

The loss fell. The bias will become negative in later steps, moving the boundary towards $x = 2.5$.

```python
import numpy as np

x, y = np.array([1., 2, 3, 4]), np.array([0., 0, 1, 1])
sig = lambda z: 1 / (1 + np.exp(-z))
loss = lambda p: -np.mean(y * np.log(p) + (1 - y) * np.log(1 - p))
w = b = 0.0
p = sig(w * x + b)
print(f"loss {loss(p):.4f}")
w, b = w - 0.5 * np.mean((p - y) * x), b - 0.5 * np.mean(p - y)
p = sig(w * x + b)
print(f"w={w} b={b} p={np.round(p, 4)} loss {loss(p):.4f}")
```

Output:

```text
loss 0.6931
w=0.25 b=0.0 p=[0.5622 0.6225 0.6792 0.7311] loss 0.6250
```

**Interpretation exercise.** With $z = -4 + 1.5\,h$ for $h$ hours studied: at $h = 3$, $z = 0.5$, $p = 0.622$. The odds ratio per hour is $e^{1.5} = 4.48$. The 50 percent point is $h = 4/1.5 = 2.67$.

## 4. Many classes

**Softmax regression:** $p_k = e^{z_k}/\sum_j e^{z_j}$ with $z_k = w_k^Tx + b_k$, loss $-\ln p_{\text{true class}}$, gradient for class $k$ equal to $(p_k - y_k)x$. **One-vs-rest** instead trains one binary model per class.

## 5. Comparison

| | Linear regression | Logistic regression | Linear SVM |
|---|---|---|---|
| Output | number | probability | signed score |
| Loss | squared | log | hinge |
| Solution | closed form | iterative | quadratic programme |

## Lab 7: Fraud detection

The data is **synthetic** and imbalanced (about 2 percent fraud). For real data (for example the public credit card fraud set), load the CSV and set `y = df["Class"]`, `X = df.drop(columns="Class")`.

```python
import numpy as np
from sklearn.datasets import make_classification
from sklearn.linear_model import LogisticRegression
from sklearn.metrics import average_precision_score, confusion_matrix
from sklearn.model_selection import train_test_split
from sklearn.pipeline import make_pipeline
from sklearn.preprocessing import StandardScaler

X, y = make_classification(n_samples=20000, n_features=10, n_informative=5,
                           weights=[0.98], class_sep=1.2, random_state=7)
Xtr, Xte, ytr, yte = train_test_split(X, y, stratify=y, test_size=0.25,
                                      random_state=0)
for cw in (None, "balanced"):
    m = make_pipeline(StandardScaler(),
                      LogisticRegression(class_weight=cw, max_iter=2000))
    m.fit(Xtr, ytr)
    tn, fp, fn, tp = confusion_matrix(yte, m.predict(Xte)).ravel()
    ap = average_precision_score(yte, m.predict_proba(Xte)[:, 1])
    print(f"{str(cw):8s} TP={tp} FN={fn} FP={fp} recall={tp/(tp+fn):.3f} "
          f"precision={tp/(tp+fp):.3f} AP={ap:.3f}")
```

Output:

```text
None     TP=22 FN=100 FP=3 recall=0.180 precision=0.880 AP=0.377
balanced TP=93 FN=29 FP=1042 recall=0.762 precision=0.082 AP=0.325
```

**Reading the result.** Class weighting catches more fraud at the price of many more false alarms. Ranking quality does not improve (average precision 0.377 unweighted, 0.325 weighted): weighting mainly moves the operating point. Choose the threshold on a validation set from the cost of a missed fraud against the cost of blocking a genuine customer. Weighted models output probabilities that are **not calibrated** to the true fraud rate.

## Common mistakes

- Using squared error with a sigmoid: the loss becomes non-convex.
- Saying coefficients change probability by a fixed amount. They change **log-odds** by a fixed amount.
- Reporting accuracy on fraud data: predicting "never fraud" already gives about 98 percent.

## Exam notes

**Memorise:** sigmoid and its derivative, log loss, gradient $(p-y)x$, odds ratio $e^{w}$.

**Likely questions**

1. **Why is it linear?** The boundary $w^Tx+b=0$ is a hyperplane.
2. **Derive the loss.** Negative log of the Bernoulli likelihood.
3. **Effect of small `C`?** Stronger regularisation, smaller weights.
4. **How to handle threshold choice?** By costs, on validation data.
