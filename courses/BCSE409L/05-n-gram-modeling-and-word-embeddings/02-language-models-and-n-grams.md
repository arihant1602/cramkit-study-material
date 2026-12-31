---
title: "Language Models, N-grams and Parameter Estimation"
summary: "The role of language models, the chain rule, Markov assumption and maximum likelihood estimation."
---

# Language Models, N-grams and Parameter Estimation

## The idea in plain language

A **language model (LM)** says how likely a sequence of words is, or which word comes next. "I ate a ___": `mango` is likelier than `bicycle`.

## Role of language models

| Use | How the LM helps |
|---|---|
| Speech recognition | prefers "recognise speech" to "wreck a nice beach" |
| Machine translation | picks fluent word order |
| Spelling correction | chooses the word that fits context |
| Autocomplete | suggests the next word |
| Text generation | large LMs generate word by word |

## Chain rule and Markov assumption

$$P(w_{1:n}) = \prod_{k=1}^{n} P(w_k \mid w_{1:k-1})$$

Long histories are never seen often enough, so an **N-gram model** keeps only the last $N-1$ words:

| Model | Approximation |
|---|---|
| Unigram | $P(w_k)$ |
| Bigram | $P(w_k \mid w_{k-1})$ |
| Trigram | $P(w_k \mid w_{k-2}, w_{k-1})$ |

## Estimating parameters (maximum likelihood)

$$P(w_k \mid w_{k-1}) = \frac{C(w_{k-1} w_k)}{C(w_{k-1})} \qquad P(w_k \mid w_{k-2} w_{k-1}) = \frac{C(w_{k-2} w_{k-1} w_k)}{C(w_{k-2} w_{k-1})}$$

Add `<s>` at the start and `</s>` at the end. A trigram model needs two start symbols, `<s> <s>`. The end marker makes the probabilities of all sentences sum to 1.

## Worked example

```text
<s> i like green tea </s>
<s> i like black coffee </s>
<s> you like green apples </s>
<s> we drink green tea </s>
```

Unigram counts: `<s>` 4, `</s>` 4, like 3, green 3, i 2, tea 2, black, coffee, you, apples, we, drink 1 each.

| Bigram | Count / context count | Probability |
|---|---|---|
| `<s>` i | 2/4 | 0.5 |
| i like | 2/2 | 1.0 |
| like green | 2/3 | 0.667 |
| green tea | 2/3 | 0.667 |
| tea `</s>` | 2/2 | 1.0 |

$$P(\text{<s> i like green tea </s>}) = 0.5 \times 1 \times \tfrac23 \times \tfrac23 \times 1 = 0.222$$

"we like green tea" gets 0, because the bigram `we like` never occurred, although the sentence is perfectly good. Smoothing fixes this.

## Code

```python
from collections import Counter
corpus = ["i like green tea", "i like black coffee",
          "you like green apples", "we drink green tea"]
sents = [["<s>"] + s.split() + ["</s>"] for s in corpus]
uni = Counter(w for s in sents for w in s)
bi = Counter(p for s in sents for p in zip(s, s[1:]))

def prob(sentence):
    s = ["<s>"] + sentence.split() + ["</s>"]
    p = 1.0
    for a, b in zip(s, s[1:]):
        p *= bi[a, b] / uni[a]
    return p

print(round(prob("i like green tea"), 3), prob("we like green tea"))
```

Output:

```text
0.222 0.0
```

## Practical points

- Work with log probabilities to avoid underflow.
- Larger $N$ gives better context but far more parameters (about $V^N$) and more zeros.
- Unknown words are mapped to `<UNK>`.
- A model reflects its training domain.

## Trigram example

With two start symbols, "i like green tea" uses:

| Trigram | MLE |
|---|---|
| `<s> <s>` i | 2/4 |
| `<s>` i like | 2/2 |
| i like green | 1/2 |
| like green tea | 1/2 |
| green tea `</s>` | 2/2 |

$$P = 0.5 \times 1 \times 0.5 \times 0.5 \times 1 = 0.125$$

This is lower than the bigram value 0.222: after "i like" the trigram knows that only one of two continuations was `green`.

## Common mistakes

- Dividing a bigram count by the total number of words instead of the context count.
- Omitting `</s>`.
- Using the trigram context count of the wrong two words.

## Exam notes

**Memorise**

- Chain rule, bigram and trigram MLE.

**Likely questions**

1. *Which of several sentences is most probable?* Multiply bigram probabilities for each and compare.
2. *Why the Markov assumption?* Full histories are too sparse to estimate.
3. *What does MLE mean here?* Relative frequency, which maximises the probability of the training data.
