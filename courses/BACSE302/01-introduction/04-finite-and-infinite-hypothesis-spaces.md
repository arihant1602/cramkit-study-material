---
title: "Finite and Infinite Hypothesis Spaces"
summary: "Counting hypotheses, the halving algorithm, and how to measure the capacity of infinite classes with the growth function."
---

# Finite and Infinite Hypothesis Spaces

The **hypothesis space** $H$ is the set of functions a learner is allowed to output. A larger $H$ can express more, but needs more data to pick from reliably. This note shows how to measure the size of $H$.

## 1. Finite spaces

$H$ is finite when it has a countable, limited number of distinct functions. With $n$ Boolean attributes there are $\lvert X\rvert = 2^n$ instances.

| Hypothesis class | Size |
|---|---|
| All Boolean functions | $2^{2^n}$ |
| Conjunctions of literals (each attribute: positive, negated, absent), plus the always-false one | $3^n + 1$ |
| Decision lists, trees of bounded depth | finite, grows quickly |

**Syntactic vs semantic.** For the cafe concept in the version spaces note (value counts 2, 2, 3, 2):

- instances: $2 \times 2 \times 3 \times 2 = 24$;
- all possible concepts: $2^{24} = 16{,}777{,}216$;
- syntactically different conjunctions (values, `?`, `∅`): $4 \times 4 \times 5 \times 4 = 320$;
- **semantically** different conjunctions: every hypothesis containing `∅` means "always no", so $1 + 3 \times 3 \times 4 \times 3 = 109$.

So conjunctions can express only 109 of more than 16 million concepts. That restriction is the bias that allows generalisation.

## 2. The halving algorithm

In online learning the learner predicts, then sees the true label. Suppose the truth is in a finite $H$.

1. Keep the version space $V$, initially $H$.
2. Predict the label chosen by the **majority** of $V$.
3. See the true label and delete every hypothesis that was wrong.

Each **mistake** means the majority was wrong, so at least half of $V$ is deleted. $V$ never drops below 1. Therefore

$$\text{mistakes} \le \lfloor \log_2 \lvert H\rvert \rfloor$$

### Worked example

Let $H$ be eight thresholds $h_t(x) = 1$ if $x \ge t$, for $t = 1, \dots, 8$. The truth is $t = 6$. Present $x = 4, 6, 5, 7$. On a tie predict 1.

| $x$ | Votes for 1 | Votes for 0 | Predict | Truth | Survivors |
|---|---|---|---|---|---|
| 4 | $t=1..4$ (4) | $t=5..8$ (4) | 1 | 0 | $5,6,7,8$ |
| 6 | $t=5,6$ (2) | $t=7,8$ (2) | 1 | 1 | $5,6$ |
| 5 | $t=5$ (1) | $t=6$ (1) | 1 | 0 | $6$ |
| 7 | $t=6$ (1) | none | 1 | 1 | $6$ |

Two mistakes, within the bound $\log_2 8 = 3$.

```python
H = set(range(1, 9))
mistakes = 0
for x in [4, 6, 5, 7]:
    ones = sum(x >= t for t in H)
    pred = int(ones >= len(H) - ones)
    truth = int(x >= 6)
    mistakes += pred != truth
    H = {t for t in H if int(x >= t) == truth}
    print(x, pred, truth, sorted(H))
print("mistakes:", mistakes)
```

Output:

```text
4 1 0 [5, 6, 7, 8]
6 1 1 [5, 6]
5 1 0 [6]
7 1 1 [6]
mistakes: 2
```

## 3. Infinite spaces

Thresholds on real numbers, intervals, lines in the plane and neural networks have **infinitely many** parameter values, so $\ln\lvert H\rvert$ is useless. But on a particular sample of $m$ points, many different parameters give the **same labelling**. What matters is the number of distinct labellings.

The **growth function** is

$$\Pi_H(m) = \max_{x_1,\dots,x_m} \big\lvert \{(h(x_1),\dots,h(x_m)) : h \in H\}\big\rvert \le 2^m$$

```mermaid
flowchart TB
  A["Hypothesis space H"] --> B{"Finitely many functions?"}
  B -->|Yes| C["Capacity measured by ln of its size"]
  B -->|No| D["Capacity measured by growth function or VC dimension"]
```

### Worked growth functions

**Thresholds** $h_t(x) = [x \ge t]$. On sorted points the labelling is some zeros followed by ones. The cut can be in $m+1$ places: $\Pi(m) = m + 1$.

**Intervals** $h(x) = [a \le x \le b]$. The positives form a contiguous block. Choose 2 of the $m+1$ gaps for its ends, plus the empty labelling:

$$\Pi(m) = \binom{m+1}{2} + 1$$

For $m = 4$: $\binom{5}{2} + 1 = 11$ out of $2^4 = 16$. The five missing labellings are those where the ones are not contiguous: 1010, 1001, 0101, 1101, 1011.

```plot
y = 2^x
y = (x+1)*x/2 + 1
y = x + 1
x: 0, 6
y: 0, 35
```

The curves are $2^m$, intervals and thresholds. Once a class can no longer produce all $2^m$ labellings, its growth is only polynomial.

### Sauer's lemma

If $d$ is the VC dimension (the largest number of points $H$ can label in every possible way), then

$$\Pi_H(m) \le \sum_{i=0}^{d}\binom{m}{i} \le \left(\frac{em}{d}\right)^d \quad (m \ge d \ge 1)$$

For intervals $d = 2$ and $m = 4$: $1 + 4 + 6 = 11$, so the bound is tight.

## 4. Comparison

| | Finite $H$ | Infinite $H$ |
|---|---|---|
| Capacity measure | $\ln \lvert H\rvert$ | VC dimension $d$ |
| Typical example | conjunctions, small trees | linear classifiers, networks |
| Tool for bounds | union bound over hypotheses | union bound over labellings |
| Always learnable? | yes, in the PAC sense | only if $d$ is finite (binary classification) |

A computer with 32-bit weights technically gives a finite $H$: $p$ parameters give $\lvert H\rvert \le 2^{32p}$, so $\ln\lvert H\rvert \approx 22.2p$. This rough count grows with $p$ just as VC bounds often do.

## Common mistakes

- Counting `∅`-containing hypotheses as different concepts.
- Saying an infinite $H$ cannot be learned. Thresholds are infinite and very easy.
- Confusing $\Pi_H(m)$ (labellings) with $\lvert H\rvert$ (hypotheses).
- Using the halving bound when the truth may not be in $H$.

## Exam notes

**Memorise:** $2^{2^n}$, $3^n+1$, halving bound $\log_2\lvert H\rvert$, growth functions $m+1$ and $\binom{m+1}{2}+1$.

**Likely questions**

1. **Conjunctions over 5 Boolean variables?** $3^5 + 1 = 244$ semantically distinct.
2. **Why is $\lvert H\rvert$ not useful for lines?** It is infinite although the labellings on $m$ points are finite.
3. **Why does halving make at most $\log_2\lvert H\rvert$ mistakes?** Every mistake removes at least half the survivors.
4. **What does Sauer's lemma say?** With finite VC dimension, labellings grow polynomially, not exponentially.
