---
title: "Word Similarity Using Distributional Methods"
summary: "Co-occurrence matrices, PPMI, cosine, Jaccard, Dice and overlap, with worked calculations."
---

# Word Similarity Using Distributional Methods

## The idea in plain language

**Distributional hypothesis:** words that occur in similar contexts have similar meanings. `coffee` and `tea` both appear near `cup` and `drink`, so their count vectors look alike.

## Co-occurrence matrices

| Matrix | Rows | Columns |
|---|---|---|
| Term-document | words | documents |
| Term-term | words | context words within a window |

## PPMI

Raw counts are dominated by frequent context words. **Positive pointwise mutual information** reweights them:

$$\text{PMI}(w,c) = \log_2 \frac{P(w,c)}{P(w)P(c)} \qquad \text{PPMI} = \max(\text{PMI}, 0)$$

### Worked example

| count | cup | drink | screen | total |
|---|---|---|---|---|
| coffee | 4 | 5 | 1 | 10 |
| tea | 3 | 6 | 0 | 9 |
| laptop | 0 | 1 | 9 | 10 |
| total | 7 | 12 | 10 | 29 |

For (coffee, cup): $P(w,c) = 4/29$, $P(w) = 10/29$, $P(c) = 7/29$.

$$\text{PMI} = \log_2 \frac{4 \times 29}{10 \times 7} = \log_2 1.657 = 0.729$$

| PPMI | cup | drink | screen |
|---|---|---|---|
| coffee | 0.729 | 0.273 | 0 |
| tea | 0.466 | 0.688 | 0 |
| laptop | 0 | 0 | 1.384 |

PMI is biased towards rare events. Fixes: raise context probabilities to the power 0.75, or add-$k$ smooth the counts.

## Similarity measures

For vectors $v, w$ with non-negative entries:

| Measure | Formula |
|---|---|
| Cosine | $\dfrac{v \cdot w}{\lVert v \rVert \, \lVert w \rVert}$ |
| Jaccard | $\dfrac{\sum \min(v_i, w_i)}{\sum \max(v_i, w_i)}$ |
| Dice | $\dfrac{2 \sum \min(v_i, w_i)}{\sum (v_i + w_i)}$ |

On the raw counts:

| Pair | Cosine | Cosine on PPMI | Jaccard | Dice |
|---|---|---|---|---|
| coffee, tea | 0.966 | 0.815 | 0.727 | 0.842 |
| coffee, laptop | 0.239 | 0 | 0.111 | 0.200 |
| tea, laptop | 0.099 | 0 | 0.056 | 0.105 |

Cosine ignores vector length, so a frequent word and a rare word can still be similar.

## Set versions for two sentences

$$J = \frac{\vert A \cap B \vert}{\vert A \cup B \vert} \qquad D = \frac{2 \vert A \cap B \vert}{\vert A \vert + \vert B \vert} \qquad O = \frac{\vert A \cap B \vert}{\min(\vert A \vert, \vert B \vert)}$$

Sentence 1: "the chef cooks a tasty meal in the kitchen". Sentence 2: "chefs cooked tasty meals in kitchens".

- A = {the, chef, cooks, a, tasty, meal, in, kitchen}, 8 elements.
- B = {chefs, cooked, tasty, meals, in, kitchens}, 6 elements.
- Intersection = {tasty, in}.

$J = 2/12 = 0.167$, $D = 4/14 = 0.286$, $O = 2/6 = 0.333$.

The pairs chef/chefs, cooks/cooked, meal/meals, kitchen/kitchens failed to match. **Lemmatization** (or stemming) before building the sets fixes this: A = {the, chef, cook, a, tasty, meal, in, kitchen}, B = {chef, cook, tasty, meal, in, kitchen}, giving $J = 6/8 = 0.75$, $D = 0.857$, $O = 1.0$.

**Overlap versus Jaccard:** if B were inside a long document containing every word of A, then $A \cap B = A$, so $O = \vert A \vert / \vert A \vert = 1$ whatever the length. Jaccard divides by the union, which grows with the document, so it falls towards 0.

## Sparse versus dense

| | Count or PPMI | Embeddings |
|---|---|---|
| Length | vocabulary size | 50 to 1000 |
| Entries | mostly zero | dense |
| Interpretable | yes | no |
| Synonyms in different dimensions | treated as unrelated | brought together |

## Common mistakes

- Taking $\log$ of a zero count: PPMI sets those cells to 0.
- Using row totals that do not match the grand total.
- Forgetting to take each set element once.

## Exam notes

**Memorise**

- PPMI, cosine, Jaccard, Dice, overlap.

**Likely questions**

1. *Compute PPMI from counts.* Totals first, then each cell.
2. *Why cosine rather than dot product?* The dot product favours long (frequent) vectors.
3. *Jaccard versus Dice?* Dice gives more weight to the shared part; $D = 2J/(1+J)$.
