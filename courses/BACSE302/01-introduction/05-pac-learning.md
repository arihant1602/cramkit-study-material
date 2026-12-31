---
title: "PAC Learning"
summary: "Probably Approximately Correct learning, sample complexity bounds for finite hypothesis spaces and their derivations."
---

# PAC Learning

From random examples we can never promise a perfect rule. **PAC learning** asks for less: with high **probability**, output a rule that is **approximately** correct. It then asks how many examples that needs.

## 1. Definitions

- Examples are drawn independently from an unknown distribution $D$.
- **True error** $R(h) = P_{x \sim D}[h(x) \ne c(x)]$.
- **Training error** $\hat R(h)$: fraction of the $m$ training examples that $h$ gets wrong.
- $\varepsilon \in (0,1)$: **accuracy** parameter, the error we accept.
- $\delta \in (0,1)$: **confidence** parameter, the chance of failure we accept.

A concept class $C$ is **PAC learnable** by $H$ if there is an algorithm that, for every $c \in C$, every $D$ and all $\varepsilon, \delta$, outputs with probability at least $1 - \delta$ a hypothesis with $R(h) \le \varepsilon$, using a number of examples polynomial in $1/\varepsilon$, $1/\delta$ and the size of the problem. It is **efficiently** PAC learnable if the running time is also polynomial.

The **realizable** (consistent) setting assumes some $h \in H$ has zero true error. The **agnostic** setting assumes nothing.

```mermaid
flowchart LR
  A["Unknown distribution D"] --> B["m random labelled examples"]
  B --> C["Learner picks h from H"]
  C --> D{"True error at most epsilon?"}
  D -->|"with probability at least 1 minus delta"| E["Success"]
```

## 2. Finite $H$, realizable case

**Claim.** Any learner that outputs a hypothesis consistent with the data succeeds if

$$m \ge \frac{1}{\varepsilon}\left(\ln\lvert H\rvert + \ln\frac1\delta\right)$$

**Derivation.**

1. Call $h$ **bad** if $R(h) > \varepsilon$.
2. A particular bad $h$ agrees with one random example with probability below $1 - \varepsilon$.
3. It agrees with all $m$ with probability below $(1-\varepsilon)^m$.
4. There are at most $\lvert H\rvert$ bad hypotheses. By the **union bound**, the chance that any of them survives is at most $\lvert H\rvert(1-\varepsilon)^m$.
5. Since $1 - \varepsilon \le e^{-\varepsilon}$, this is at most $\lvert H\rvert e^{-\varepsilon m}$.
6. Require $\lvert H\rvert e^{-\varepsilon m} \le \delta$ and solve for $m$.

## 3. Finite $H$, agnostic case

Now the best hypothesis may make errors, so we need training error to be close to true error **for all** $h$ at once. Hoeffding's inequality for one fixed $h$ says

$$P\big[\lvert \hat R(h) - R(h)\rvert > \varepsilon\big] \le 2e^{-2m\varepsilon^2}$$

A union bound over $H$ gives $2\lvert H\rvert e^{-2m\varepsilon^2} \le \delta$, so

$$m \ge \frac{1}{2\varepsilon^2}\left(\ln\lvert H\rvert + \ln\frac2\delta\right)$$

Equivalently, with probability at least $1-\delta$, every $h \in H$ satisfies

$$\lvert R(h) - \hat R(h)\rvert \le \sqrt{\frac{\ln\lvert H\rvert + \ln(2/\delta)}{2m}}$$

> [!NOTE]
> Many books use the **one-sided** Hoeffding bound, $P[R(h) - \hat R(h) > \varepsilon] \le e^{-2m\varepsilon^2}$, and so write $\ln(1/\delta)$ instead of $\ln(2/\delta)$. That bounds only how much the true error can exceed the training error. Say which one you use.

With the two-sided bound, the hypothesis minimising training error has true error at most $2\varepsilon$ above the best in $H$, because each side of the comparison can be off by $\varepsilon$. To guarantee "within $\varepsilon$ of the best", replace $\varepsilon$ by $\varepsilon/2$ in the sample bound.

## 4. Worked example 1: conjunctions

Ten Boolean attributes, conjunctions of literals: $\lvert H\rvert = 3^{10} = 59049$. Take $\varepsilon = 0.1$, $\delta = 0.05$.

$\ln 59049 = 10 \ln 3 = 10.986$, $\ln(1/0.05) = \ln 20 = 2.996$, $\ln(2/0.05) = \ln 40 = 3.689$.

**Realizable:**

$$m \ge \frac{10.986 + 2.996}{0.1} = 139.82 \Rightarrow m = 140$$

**Agnostic:**

$$m \ge \frac{10.986 + 3.689}{2 (0.1)^2} = 50 \times 14.675 = 733.75 \Rightarrow m = 734$$

Always round **up**. Halving $\varepsilon$ doubles the first figure but roughly quadruples the second.

## 5. Worked example 2: axis-aligned rectangles (infinite $H$)

The target is a rectangle; positives lie inside. The learner returns the **tightest** rectangle around the positive examples. It lies inside the true one, so it errs only in the gap.

1. Cut four strips along the inner sides of the true rectangle, each of probability $\varepsilon/4$. (If a whole side has less mass, that side cannot cause trouble.)
2. If the sample hits all four strips, the error is at most $\varepsilon$.
3. The chance of missing one strip is $(1 - \varepsilon/4)^m$; of missing any, at most $4(1-\varepsilon/4)^m \le 4e^{-m\varepsilon/4}$.
4. Setting this to at most $\delta$:

$$m \ge \frac{4}{\varepsilon}\ln\frac{4}{\delta}$$

For $\varepsilon = 0.1$, $\delta = 0.05$: $m \ge 40 \ln 80 = 40 \times 4.382 = 175.3$, so $m = 176$.

```python
from math import ceil, log

H, eps, delta = 3 ** 10, 0.1, 0.05
print("realizable:", ceil((log(H) + log(1 / delta)) / eps))
print("agnostic  :", ceil((log(H) + log(2 / delta)) / (2 * eps ** 2)))
print("rectangle :", ceil(4 / eps * log(4 / delta)))
```

Output:

```text
realizable: 140
agnostic  : 734
rectangle : 176
```

## 6. Reading the bounds

| Change | Realizable $m$ | Agnostic $m$ |
|---|---|---|
| $\varepsilon$ halved | $\times 2$ | $\times 4$ |
| $\delta$ made 10 times smaller | adds $\ln 10/\varepsilon$ | adds $\ln 10/(2\varepsilon^2)$ |
| $\lvert H\rvert$ squared | the $\ln\lvert H\rvert$ term doubles | the $\ln\lvert H\rvert$ term doubles |

The bounds are **distribution-free** and therefore pessimistic; real learners often need far fewer examples. Sample complexity is also not computational complexity: finding a consistent 3-term DNF formula is NP-hard even though few examples suffice.

## Common mistakes

- Using the realizable bound when labels are noisy.
- Using $\log_{10}$ or $\log_2$ where $\ln$ is required.
- Thinking $\delta$ is the error rate. $\varepsilon$ is error; $\delta$ is the probability the whole training run fails.
- Forgetting that test data must come from the same $D$.

## Exam notes

**Memorise**

- Realizable: $m \ge \frac1\varepsilon(\ln\lvert H\rvert + \ln\frac1\delta)$.
- Agnostic: $m \ge \frac{1}{2\varepsilon^2}(\ln\lvert H\rvert + \ln\frac2\delta)$.

**Likely questions**

1. **What do "probably" and "approximately" refer to?** $1-\delta$ and $\varepsilon$.
2. **Why is the union bound needed?** The learner chooses $h$ after seeing data, so the guarantee must hold for all hypotheses together.
3. **Why $1/\varepsilon^2$ in the agnostic case?** Estimating an error rate to accuracy $\varepsilon$ needs that many samples.
4. **Is every finite class PAC learnable?** Yes in sample terms; efficiency is a separate question.
