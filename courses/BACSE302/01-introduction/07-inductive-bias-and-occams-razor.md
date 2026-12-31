---
title: "Inductive Bias and Occam's Razor"
summary: "Why every learner needs assumptions, the kinds of inductive bias, No Free Lunch and the preference for simpler explanations."
---

# Inductive Bias and Occam's Razor

Data alone never tells us what happens at a point we have not seen. To predict, a learner must assume something. Those assumptions are its **inductive bias**.

## 1. Definition

The **inductive bias** of a learner is the set of assumptions $B$ that, added to the training data $D$ and a new instance $x$, would let us **deduce** the learner's prediction:

$$(B \wedge D \wedge x) \vdash L(x, D)$$

### Two kinds

| Kind | Meaning | Example |
|---|---|---|
| **Restriction** (language) bias | some functions are not in $H$ at all | only linear models |
| **Preference** (search) bias | $H$ is rich, but some hypotheses are favoured | ID3 prefers short trees; ridge prefers small weights |

### Bias of common learners

| Learner | Assumption |
|---|---|
| Linear regression | target is linear in the features |
| k-NN | nearby inputs have similar outputs |
| Naive Bayes | features are independent given the class |
| SVM | the boundary with the largest margin is best |
| Decision tree (ID3) | a short tree with informative attributes near the root |
| Convolutional network | useful patterns are local and can appear anywhere |
| Candidate Elimination | the target is in $H$ |

```mermaid
flowchart LR
  A["Training data"] --> C["Learner"]
  B["Inductive bias"] --> C
  C --> D["Prediction on unseen input"]
```

## 2. No Free Lunch

Wolpert's **No Free Lunch** theorems say that, averaged over **all** possible target functions, every learning algorithm has the same off-training-set performance. A learner is good only when its bias matches the problems it actually meets. There is no universally best algorithm, which is why we compare several on validation data.

## 3. Worked example: same data, different answers

Training points: $(1,2), (2,4), (3,6)$. Predict $y$ at $x = 4$.

**Hypothesis A:** $y = 2x$.

**Hypothesis B:** $y = 2x + (x-1)(x-2)(x-3)$.

Check B at $x = 2$: $4 + (1)(0)(-1) = 4$. The extra term vanishes at all three training points, so both have **zero training error**.

At $x = 4$:

- A: $2 \times 4 = 8$.
- B: $8 + (3)(2)(1) = 14$.

Adding $k(x-1)(x-2)(x-3)$ for any $k$ gives $8 + 6k$, so **every** value is consistent with the data. Only a bias, such as "prefer the lowest degree", picks 8.

```plot
y = 2*x
y = 2*x + (x-1)*(x-2)*(x-3)
x: 0, 4.2
y: -6, 16
```

## 4. Occam's razor

**Occam's razor:** among hypotheses that explain the data about equally well, prefer the simplest.

### Why it is reasonable

There are few short descriptions and very many long ones. A short hypothesis that happens to fit $m$ examples is unlikely to do so by luck. The finite-class PAC bound makes this exact: if hypotheses are described in $k$ bits there are at most $2^k$ of them, so a consistent one has, with probability at least $1-\delta$,

$$R(h) \le \frac{k\ln 2 + \ln(1/\delta)}{m}$$

A smaller $k$ gives a tighter guarantee.

### What it does not say

"Simple" depends on the **representation**: one split in one feature space may be a huge tree in another. Occam's razor is a preference, not a law of nature, and a simpler model that fits badly is not preferred.

## 5. Minimum Description Length

MDL turns the razor into arithmetic: minimise

$$L(h) + L(D \mid h)$$

where $L(h)$ is the bits to describe the model and $L(D \mid h)$ the bits to describe the data with its help, here the list of exceptions. This matches the MAP rule $\arg\max P(D\mid h)P(h)$ after taking $-\log_2$.

### Worked example

100 training examples. To send the errors we send which examples are wrong: with $e$ errors that costs $\log_2\binom{100}{e}$ bits (we ignore the few bits for $e$ itself).

| Tree | Model bits | Errors | Exception bits | Total |
|---|---|---|---|---|
| Small | 20 | 6 | $\log_2 \binom{100}{6} = \log_2 1{,}192{,}052{,}400 = 30.15$ | **50.15** |
| Large | 80 | 1 | $\log_2 100 = 6.64$ | 86.64 |

MDL picks the small tree although it makes more training errors: the extra 60 bits of structure save only 23.5 bits of exceptions.

```python
from math import comb, log2

for name, bits, errors in [("small", 20, 6), ("large", 80, 1)]:
    ex = log2(comb(100, errors))
    print(f"{name}: exceptions {ex:.2f} total {bits + ex:.2f}")
```

Output:

```text
small: exceptions 30.15 total 50.15
large: exceptions 6.64 total 86.64
```

## 6. Bias strength and overfitting

| Bias | Data needed | Risk |
|---|---|---|
| Too strong (wrong restriction) | little | underfits, cannot represent the truth |
| Well matched | moderate | generalises |
| Too weak | very large | overfits noise |

"Inductive bias" is different from the **bias term** $b$ in $w^Tx+b$, from **statistical bias** of an estimator, and from **social bias** in data.

## Common mistakes

- Thinking an unbiased learner is ideal. It cannot generalise at all.
- Saying Occam's razor proves simple models are always more accurate.
- Confusing restriction bias with preference bias. Ridge regression is a preference within linear models; choosing linear models is a restriction.

## Exam notes

**Memorise:** the definition of inductive bias, restriction vs preference, Occam's razor, the MDL expression.

**Likely questions**

1. **Inductive bias of k-NN?** Points close together share a label.
2. **Bias of ID3?** A preference for shorter trees with high-gain attributes near the root.
3. **What does No Free Lunch imply in practice?** Choose models by knowledge of the problem and by validation.
4. **How is MDL related to Bayes?** Minimising description length is maximising the posterior when code lengths are negative log probabilities.
