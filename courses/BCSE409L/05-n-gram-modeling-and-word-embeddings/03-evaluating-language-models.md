---
title: "Evaluating Language Models"
summary: "Extrinsic and intrinsic evaluation, perplexity, cross entropy and worked comparisons."
---

# Evaluating Language Models

## The idea in plain language

A good language model gives high probability to real text it has **not** seen.

## Two kinds of evaluation

| | Extrinsic | Intrinsic |
|---|---|---|
| Method | put the model in an application and measure that | score the model on held out text |
| Cost | high | low |
| Meaning | what really matters | quick proxy |

## Perplexity

For a test set $W = w_1 \ldots w_N$:

$$PP(W) = P(w_1 w_2 \ldots w_N)^{-1/N}$$

For a bigram model:

$$PP(W) = \left( \prod_{i=1}^{N} \frac{1}{P(w_i \mid w_{i-1})} \right)^{1/N}$$

- **Lower is better.**
- $N$ counts predicted tokens, including `</s>` but not `<s>`.
- It is the inverse probability, normalised by length: roughly the average number of choices per word.

Perplexity and cross entropy: $H = -\frac1N \log_2 P(W)$ and $PP = 2^{H}$.

A uniform model over 10 digits gives every word $1/10$, so $PP = 10$ for any test string.

## Worked example

Training corpus: "i like green tea", "i like black coffee", "you like green apples", "we drink green tea". Test sentence: "i like green tea", $N = 5$.

**Unsmoothed bigram:** $P = 0.2222$, so $PP = 0.2222^{-1/5} = 1.351$.

**Add-1 bigram** ($V = 11$): the five probabilities are $3/15, 3/13, 3/14, 3/14, 3/13$.

$$P = 0.000489 \qquad PP = 0.000489^{-1/5} = 4.593$$

**Add-1 trigram:** probabilities $3/15, 3/13, 2/13, 2/13, 3/13$, $P = 0.000252$, $PP = 5.244$.

| Model | $P$ | Perplexity |
|---|---|---|
| Bigram, no smoothing | 0.222222 | 1.35 |
| Bigram, add-1 | 0.000489 | 4.59 |
| Trigram, add-1 | 0.000252 | 5.24 |

Here the smoothed **bigram** beats the smoothed trigram: with tiny data, trigram contexts are rare and add-1 spreads much of their mass over unseen words. A longer context is not automatically better. Compare on the test sentence and report which is lower.

```python
for name, p in [("bi", 0.000489), ("tri", 0.000252)]:
    print(name, round(p ** (-1 / 5), 2))
```

Output:

```text
bi 4.59
tri 5.24
```

## Rules for fair comparison

- Same test set and same vocabulary. A smaller vocabulary lowers perplexity artificially.
- Never let test sentences into training.
- Tune smoothing constants on a development set.
- Any zero probability makes perplexity **infinite**.

## Worked example 2: a sentence with unseen bigrams

Same training corpus, test sentence "you drink black tea". Three of its five bigrams were never seen.

| Model | $P(sentence)$ | Perplexity |
|---|---|---|
| MLE | 0 | infinite |
| Add-1 | 0.0000178 | 8.91 |
| Add-0.1 | 0.0000158 | 9.13 |

Add-1 does slightly better than add-0.1 on this sentence because it gives unseen bigrams more mass. On "i like green tea", which is made of seen bigrams, the order reverses: add-0.1 gives 1.82 and add-1 gives 4.59. The best constant therefore depends on how much unseen material the data holds, which is why it is tuned on a development set.

## Perplexity as cross entropy

For the add-1 bigram result on "i like green tea":

$$H = -\tfrac15 \log_2 0.000489 = 2.20 \text{ bits per token} \qquad PP = 2^{2.20} = 4.59$$

A perplexity of 4.59 means the model is as unsure, on average, as if it chose uniformly among about 4.6 words at each step.

## Common mistakes

- Treating higher perplexity as better.
- Using the wrong $N$, such as counting `<s>`.
- Comparing perplexities computed on different test sets.

## Exam notes

**Memorise**

- Perplexity formula and "lower is better".

**Likely questions**

1. *Compute perplexity for bigram and trigram and compare.* Show each probability, the product, then the $N$th root of the inverse.
2. *Extrinsic versus intrinsic?* Task performance versus held out likelihood.
3. *Perplexity of a uniform model over $V$ words?* $V$.
