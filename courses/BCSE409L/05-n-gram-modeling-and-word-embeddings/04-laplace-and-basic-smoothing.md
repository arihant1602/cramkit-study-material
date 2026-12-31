---
title: "Basic Smoothing and Laplace Smoothing"
summary: "Add-one and add-k smoothing, reconstituted counts, backoff and interpolation."
---

# Basic Smoothing and Laplace Smoothing

## The idea in plain language

Any unseen N-gram gets probability 0, and one zero wipes out a whole sentence. **Smoothing** takes a little probability from seen events and gives it to unseen ones. This is **probability mass redistribution**.

## Laplace (add-one) smoothing

Add 1 to every count, and $V$ (vocabulary size) to every denominator.

$$P_{unigram}(w) = \frac{C(w) + 1}{N + V} \qquad P(w_n \mid w_{n-1}) = \frac{C(w_{n-1} w_n) + 1}{C(w_{n-1}) + V}$$

For trigrams: $\dfrac{C(w_1 w_2 w_3) + 1}{C(w_1 w_2) + V}$.

$V$ is the number of word types that can be predicted: include `</s>` (and `<UNK>` if used), exclude `<s>`. If a question fixes $V$, use that.

## Worked example

Corpus: "i like green tea", "i like black coffee", "you like green apples", "we drink green tea". Vocabulary: apples, black, coffee, drink, green, i, like, tea, we, you, `</s>`, so $V = 11$.

After `like` (count 3):

| Next word | Count | MLE | Add-1 |
|---|---|---|---|
| green | 2 | 0.667 | 3/14 = 0.214 |
| black | 1 | 0.333 | 2/14 = 0.143 |
| each of 9 others | 0 | 0 | 1/14 = 0.071 |

Check: $3/14 + 2/14 + 9/14 = 1$.

"we like green tea": $\frac{2}{15} \cdot \frac{1}{12} \cdot \frac{3}{14} \cdot \frac{3}{14} \cdot \frac{3}{13} = 0.000118$, perplexity $6.11$ instead of infinity.

## Reconstituted counts

$$c^*(w_{n-1} w_n) = \frac{(C(w_{n-1}w_n) + 1)\, C(w_{n-1})}{C(w_{n-1}) + V}$$

`like green`: $3 \times 3 / 14 = 0.643$, down from 2. The **discount** $d = c^*/c = 0.32$ shows that add-1 moves too much mass.

### Large vocabulary effect

$C(\text{drone}) = 10$, $C(\text{drone scanned}) = 5$, $V = 100{,}000$:

- MLE: $5/10 = 0.5$
- Add-1: $6/100010 = 0.00006$

A frequently observed event is crushed, because the 100,000 pseudo counts swamp the 10 real ones. So add-1 is poor for N-gram LMs, though it is fine for text classification.

## Add-k

$$P = \frac{C(w_{n-1}w_n) + k}{C(w_{n-1}) + kV}$$

With $k = 0.1$, "we like green tea" gets 0.00183 and perplexity 3.53. Choose $k$ on a development set.

## Backoff and interpolation

**Backoff:** use the trigram if it was seen; otherwise the bigram; otherwise the unigram. **Katz backoff** discounts the higher order estimates so the total still sums to 1. **Stupid backoff** simply multiplies by 0.4 at each step (scores, not true probabilities).

**Linear interpolation:** mix all orders, with weights summing to 1:

$$\hat{P}(w_n \mid w_{n-2}w_{n-1}) = \lambda_3 P_{tri} + \lambda_2 P_{bi} + \lambda_1 P_{uni}$$

Example with bigram and unigram, $\lambda = 0.7, 0.3$, total tokens 20 (excluding `<s>`):

- green after like: $0.7 \times \frac23 + 0.3 \times \frac{3}{20} = 0.512$
- like after like (unseen): $0.7 \times 0 + 0.3 \times \frac{3}{20} = 0.045$

Stupid backoff for the unseen `like like`: $0.4 \times 3/20 = 0.060$.

## Better methods

**Kneser-Ney** subtracts a fixed discount and backs off using how many different contexts a word appears in. **Good-Turing** uses the number of things seen once to estimate mass for unseen things.

## Effect of increasing N

| Problem going from bigram to 5-gram | Kind | Remedy |
|---|---|---|
| Almost all 5-grams unseen, poor estimates | statistical | backoff or interpolation to shorter contexts |
| Table size grows towards $V^5$, memory and time | computational | pruning, hashing, neural LMs |

## Common mistakes

- Adding 1 to the numerator but not $V$ to the denominator.
- Including `<s>` in $V$, or forgetting `</s>`.
- Using unigram $V$ different between models being compared.

## Exam notes

**Memorise**

- Add-1 and add-k formulas, reconstituted count, backoff versus interpolation.

**Likely questions**

1. *Compute smoothed bigram probabilities.* Count, state $V$, apply the formula.
2. *Why can Laplace hurt?* With large $V$ it takes most mass from seen events.
3. *Backoff versus interpolation?* One order at a time versus a weighted mix of all.
