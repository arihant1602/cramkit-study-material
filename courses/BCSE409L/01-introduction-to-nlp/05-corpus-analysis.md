---
title: "Corpus Analysis"
summary: "Tokens and types, type-token ratio, Zipf's law, concordances and collocations with PMI."
---

# Corpus Analysis

## The idea in plain language

Corpus analysis means counting things in a collection of text to learn how the language behaves: which words are frequent, which occur together, and how rich the vocabulary is.

## Basic terms

| Term | Meaning |
|---|---|
| Token | Each running word occurrence |
| Type | Each distinct word |
| Vocabulary size $\vert V \vert$ | Number of types |
| Type-token ratio (TTR) | types / tokens, a measure of lexical variety |
| Hapax legomenon | A word occurring exactly once |

TTR falls as texts get longer, so compare only texts of similar length. Vocabulary growth is often modelled by **Heaps' law**, $\vert V \vert = kN^{\beta}$ with $0 < \beta < 1$: new types keep appearing, but more slowly.

## Zipf's law

If words are ranked by frequency, the frequency $f$ of the word at rank $r$ is roughly inversely proportional to the rank:

$$f \approx \frac{C}{r} \qquad \text{that is} \qquad r \times f \approx C$$

A few words are extremely common and most words are rare. This long tail is why NLP suffers from **data sparsity** and needs smoothing and subword methods.

## Worked example

Corpus (punctuation removed before counting):

```text
the dog saw the cat . the cat saw a bird .
a dog chased the bird . the bird saw the dog .
```

```python
from collections import Counter
text = ("the dog saw the cat . the cat saw a bird . "
        "a dog chased the bird . the bird saw the dog .")
tokens = [t for t in text.split() if t != "."]
c = Counter(tokens)
print(len(tokens), len(c), round(len(c) / len(tokens), 2))
for r, (w, f) in enumerate(c.most_common(), 1):
    print(r, w, f, r * f, round(c.most_common(1)[0][1] / r, 2))
```

Output:

```text
20 7 0.35
1 the 6 6 6.0
2 dog 3 6 3.0
3 saw 3 9 2.0
4 bird 3 12 1.5
5 cat 2 10 1.2
6 a 2 12 1.0
7 chased 1 7 0.86
```

- Tokens 20, types 7, TTR $= 7/20 = 0.35$, one hapax (`chased`).
- Using rank 1, $C = 1 \times 6 = 6$. Expected frequencies for ranks 2 to 4 are $3, 2, 1.5$; observed are $3, 3, 3$.
- The fit is poor beyond rank 2. Zipf's law describes **large** corpora; a 20-token sample is far too small.

## Concordance (key word in context)

A concordance lists every occurrence of a word with its neighbours:

```text
        the dog [saw] the cat
        the cat [saw] a bird
       the bird [saw] the dog
```

It shows at a glance that `saw` is used here as a verb with an animal subject.

## Collocations and pointwise mutual information

A **collocation** is a pair that occurs together more often than chance, such as "strong tea". One measure is **PMI**:

$$\text{PMI}(x,y) = \log_2 \frac{P(x,y)}{P(x)P(y)}$$

Example: in $N = 100{,}000$ positions, "machine" occurs 200 times, "learning" 150 times, and "machine learning" 120 times.

$$\text{PMI} = \log_2 \frac{120 \times 100000}{200 \times 150} = \log_2 400 = 8.64$$

The pair is 400 times more frequent than independence predicts, so it is a strong collocation. PMI overrates very rare pairs, so a minimum count is usually required.

## Effects on NLP systems

- Small corpora give unreliable probabilities and many unseen events.
- Frequent function words (*the*, *of*) dominate counts but carry little content, hence stop word removal and TF-IDF.
- Ambiguous words need many examples of **each** sense, and rare senses may be nearly absent.

## Common mistakes

- Counting types when tokens are asked for, or the reverse.
- Forgetting to state the preprocessing (case folding and punctuation change every count).
- Treating Zipf's law as exact.

## Exam notes

**Memorise**

- TTR, $r \times f \approx C$, PMI formula.

**Likely questions**

1. *Find the top words and test Zipf's law.* Count, rank, set $C$ from rank 1, compare $C/r$ with observed counts, comment on corpus size.
2. *Why is Zipf's law a problem for statistical NLP?* Most words are rare, so their probabilities are badly estimated or zero.
3. *Difference between token and type.* "to be or not to be" has 6 tokens and 4 types.
