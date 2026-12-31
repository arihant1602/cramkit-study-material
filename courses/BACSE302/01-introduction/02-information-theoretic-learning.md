---
title: "Information Theoretic Learning"
summary: "Entropy, mutual information, KL divergence and cross-entropy, and how learners use them as objectives."
---

# Information Theoretic Learning

Information theory measures **uncertainty**. A learner can be described as something that reduces uncertainty about the target. That single idea explains how decision trees choose splits, why classifiers minimise cross-entropy, and why simpler explanations are preferred.

## 1. Surprise and entropy

An event with probability $p$ carries $-\log p$ units of **information** (surprise): rare events tell us more. The base of the logarithm sets the unit: base 2 gives **bits**, base $e$ gives **nats**. $1$ nat $= 1.4427$ bits.

The **entropy** of a random variable $Y$ with values $y$ and probabilities $p(y)$ is its average surprise:

$$H(Y) = -\sum_y p(y)\log_2 p(y), \qquad 0 \log 0 = 0$$

It is zero when the outcome is certain and largest, $\log_2 K$, when all $K$ outcomes are equally likely. For a yes/no variable with $P(\text{yes}) = p$:

```plot
y = -x*log(x)/log(2) - (1-x)*log(1-x)/log(2)
x: 0.001, 0.999
y: 0, 1.1
```

The curve peaks at 1 bit when $p = 0.5$.

## 2. The related quantities

| Quantity | Formula | Meaning |
|---|---|---|
| Joint entropy | $H(X,Y) = -\sum p(x,y)\log p(x,y)$ | uncertainty of the pair |
| Conditional entropy | $H(Y \mid X) = \sum_x p(x)\,H(Y \mid X = x)$ | uncertainty of $Y$ left after seeing $X$ |
| Chain rule | $H(X,Y) = H(X) + H(Y \mid X)$ | links the two |
| Mutual information | $I(X;Y) = H(Y) - H(Y \mid X)$ | how much $X$ tells about $Y$ |
| KL divergence | $D(P \Vert Q) = \sum_x P(x)\log\dfrac{P(x)}{Q(x)}$ | extra cost of using $Q$ when the truth is $P$ |
| Cross-entropy | $H(P,Q) = -\sum_x P(x)\log Q(x)$ | total cost of coding $P$ with a code built for $Q$ |

Two facts to remember:

- $D(P \Vert Q) \ge 0$, with equality only when $P = Q$. It is **not symmetric** and so is not a distance.
- $H(P,Q) = H(P) + D(P \Vert Q)$. When $P$ is the fixed data distribution, minimising cross-entropy is the same as minimising KL divergence.

### Why the KL divergence is non-negative

$-\log$ is convex, so by Jensen's inequality, summing over $x$ with $P(x) > 0$:

$$D(P\Vert Q) = \sum P(x)\left(-\log\frac{Q(x)}{P(x)}\right) \ge -\log \sum P(x)\frac{Q(x)}{P(x)} = -\log\sum_{P(x)>0} Q(x) \ge -\log 1 = 0$$

```mermaid
flowchart TB
  A["H of Y: total uncertainty"] --> B["I of X and Y: removed by observing X"]
  A --> C["H of Y given X: still left"]
```

## 3. Where learning uses these

| Use | Objective |
|---|---|
| Decision trees (ID3) | split on the attribute with the largest information gain, which is $I(X;Y)$ estimated from counts |
| Classifier training | minimise cross-entropy (log loss); this equals maximum likelihood |
| Feature selection | keep features with high mutual information with the target |
| Minimum Description Length | choose the model that gives the shortest total description of model plus data |
| Information bottleneck | find a representation $T$ of $X$ that compresses $X$ but keeps information about $Y$: minimise $I(X;T) - \beta I(T;Y)$ |
| Variational methods, t-SNE | minimise a KL divergence between two distributions |

## 4. Worked example

Sixteen days are recorded. $X$ is the weather and $Y$ says whether a match was played.

| | Play | No play | Total |
|---|---|---|---|
| Sunny | 6 | 2 | 8 |
| Rainy | 2 | 6 | 8 |
| Total | 8 | 8 | 16 |

**Step 1: entropy of $Y$.** $P(\text{play}) = 8/16 = 0.5$, so $H(Y) = 1$ bit. Also $H(X) = 1$ bit.

**Step 2: entropy inside each weather value.** For sunny days the probabilities are $0.75$ and $0.25$:

$$H = -0.75\log_2 0.75 - 0.25\log_2 0.25 = 0.75(0.4150) + 0.25(2) = 0.3113 + 0.5 = 0.8113$$

Rainy days are the mirror image, also $0.8113$.

**Step 3: conditional entropy.** $H(Y \mid X) = 0.5(0.8113) + 0.5(0.8113) = 0.8113$.

**Step 4: mutual information.** $I(X;Y) = 1 - 0.8113 = 0.1887$ bits.

**Step 5: check with the joint entropy.** The joint probabilities are $0.375, 0.125, 0.125, 0.375$:

$$H(X,Y) = 2(0.375)(1.4150) + 2(0.125)(3) = 1.0613 + 0.75 = 1.8113$$

This equals $H(X) + H(Y \mid X) = 1 + 0.8113$. Also $I = H(X) + H(Y) - H(X,Y) = 2 - 1.8113 = 0.1887$.

### KL divergence and cross-entropy

Truth $P = (0.5, 0.5)$, model $Q = (0.9, 0.1)$.

$$D(P\Vert Q) = 0.5\log_2\tfrac{0.5}{0.9} + 0.5\log_2\tfrac{0.5}{0.1} = 0.5(-0.8480) + 0.5(2.3219) = 0.7370$$

$$D(Q\Vert P) = 0.9\log_2\tfrac{0.9}{0.5} + 0.1\log_2\tfrac{0.1}{0.5} = 0.9(0.8480) + 0.1(-2.3219) = 0.5310$$

$$H(P,Q) = -0.5\log_2 0.9 - 0.5\log_2 0.1 = 0.5(0.1520) + 0.5(3.3219) = 1.7370 = H(P) + D(P\Vert Q)$$

The two KL values differ, which shows the asymmetry.

```python
import numpy as np

joint = np.array([[6, 2], [2, 6]]) / 16
H = lambda p: -np.sum(p[p > 0] * np.log2(p[p > 0]))
hx, hy, hxy = H(joint.sum(1)), H(joint.sum(0)), H(joint.ravel())
print(f"H(X)={hx:.4f} H(Y)={hy:.4f} H(X,Y)={hxy:.4f}")
print(f"H(Y|X)={hxy - hx:.4f} I(X;Y)={hx + hy - hxy:.4f}")

P, Q = np.array([0.5, 0.5]), np.array([0.9, 0.1])
kl = lambda a, b: np.sum(a * np.log2(a / b))
print(f"D(P||Q)={kl(P, Q):.4f} D(Q||P)={kl(Q, P):.4f}")
print(f"H(P,Q)={-np.sum(P * np.log2(Q)):.4f}")
```

Output:

```text
H(X)=1.0000 H(Y)=1.0000 H(X,Y)=1.8113
H(Y|X)=0.8113 I(X;Y)=0.1887
D(P||Q)=0.7370 D(Q||P)=0.5310
H(P,Q)=1.7370
```

## Common mistakes

- Mixing $\log_2$ and $\ln$ in one calculation. State the base.
- Treating KL divergence as a distance.
- Averaging branch entropies equally. Each must be weighted by $p(x)$.
- Believing $I(X;Y) = 0$ only means "no linear relation". Mutual information is zero exactly when $X$ and $Y$ are independent.

## Exam notes

**Memorise:** $H$, $H(Y\mid X)$, $I = H(Y) - H(Y \mid X)$, $D(P\Vert Q)$, $H(P,Q) = H(P) + D(P\Vert Q)$. Useful values: $H(0.5) = 1$, $H(0.25) = 0.8113$, $H(1/3) = 0.9183$, $H(0.1) = 0.4690$.

**Likely questions**

1. **When is entropy maximum?** When all outcomes are equally likely; it is $\log_2 K$.
2. **Link between cross-entropy and maximum likelihood?** The average negative log likelihood of the labels is the cross-entropy between data and model.
3. **What is information gain?** The drop in target entropy after splitting on an attribute, equal to their empirical mutual information.
4. **State the MDL principle.** Prefer the hypothesis minimising the bits for the hypothesis plus the bits for the data given it.
