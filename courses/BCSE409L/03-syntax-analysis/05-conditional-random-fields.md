---
title: "Conditional Random Fields"
summary: "Linear chain CRFs, feature functions, the normaliser, decoding and a worked calculation."
---

# Conditional Random Fields

## The idea in plain language

A **CRF** labels a whole sequence at once. It gives each possible label sequence a score built from features, then turns the scores into probabilities by comparing with **all** sequences. It is used for POS tagging, chunking and named entity recognition.

## Definition (linear chain CRF)

$$P(y \mid x) = \frac{1}{Z(x)} \exp\left( \sum_{t=1}^{T} \sum_{k} w_k\, f_k(y_{t-1}, y_t, x, t) \right)$$

$$Z(x) = \sum_{y'} \exp\left( \sum_{t} \sum_{k} w_k f_k(y'_{t-1}, y'_t, x, t) \right)$$

- $f_k$: feature functions of the previous label, current label, the **whole** input and the position.
- $w_k$: learned weights.
- $Z(x)$: normaliser over all label sequences.

Example features: "word is capitalised and label is B"; "previous label is B and label is I"; "next word is Road and label is I".

## Why CRF

| Model | Models | Features | Normalisation | Issue |
|---|---|---|---|---|
| HMM | $P(x, y)$ | tag to tag, tag to word only | local | hard to add features |
| MEMM | $P(y \mid x)$ | any | per position | label bias |
| CRF | $P(y \mid x)$ | any | whole sequence | slower training |

## Worked example

Label the two words "New York" with B, I, O. Scores:

| | B | I | O |
|---|---|---|---|
| start | 0.5 | -2.0 | 0.5 |
| "New" emission | 2.0 | 0.5 | 0.2 |
| "York" emission | 0.5 | 1.5 | 0.3 |

Transition weights (row to column):

| | B | I | O |
|---|---|---|---|
| B | -0.5 | 1.5 | 0.0 |
| I | -0.5 | 0.5 | 0.0 |
| O | 0.5 | -2.0 | 0.5 |

Score of B then I: start(B) + emit(New,B) + trans(B,I) + emit(York,I) $= 0.5 + 2.0 + 1.5 + 1.5 = 5.5$.

| Sequence | Score | $e^{score}$ | Probability |
|---|---|---|---|
| B I | 5.5 | 244.692 | 0.854 |
| B O | 2.8 | 16.445 | 0.057 |
| B B | 2.5 | 12.182 | 0.043 |
| O B | 1.7 | 5.474 | 0.019 |
| O O | 1.5 | 4.482 | 0.016 |
| I I | 0.5 | 1.649 | 0.006 |
| O I | 0.2 | 1.221 | 0.004 |
| I O | -1.2 | 0.301 | 0.001 |
| I B | -1.5 | 0.223 | 0.001 |

$Z = 286.67$, and the best labelling is **B I**: "New York" is one entity.

```python
import math
L = ["B", "I", "O"]
start = {"B": 0.5, "I": -2.0, "O": 0.5}
emit = [{"B": 2.0, "I": 0.5, "O": 0.2}, {"B": 0.5, "I": 1.5, "O": 0.3}]
trans = {"B": {"B": -0.5, "I": 1.5, "O": 0.0},
         "I": {"B": -0.5, "I": 0.5, "O": 0.0},
         "O": {"B": 0.5, "I": -2.0, "O": 0.5}}
score = {a + b: start[a] + emit[0][a] + trans[a][b] + emit[1][b]
         for a in L for b in L}
Z = sum(math.exp(v) for v in score.values())
best = max(score, key=score.get)
print(best, score[best], round(Z, 2), round(math.exp(score[best]) / Z, 3))
```

Output:

```text
BI 5.5 286.67 0.854
```

## Inference and training

| Task | Algorithm |
|---|---|
| Best label sequence | Viterbi (add scores and take max) |
| $Z(x)$ | Forward algorithm (sum), $O(TK^2)$ instead of $K^T$ |
| Learning weights | Maximise log likelihood by gradient methods (L-BFGS, SGD) with regularisation |

The gradient for a weight is (observed feature count) minus (expected count under the model).

A **BiLSTM-CRF** or **BERT-CRF** uses a neural network to produce the emission scores and a CRF layer for the transitions.

## Common mistakes

- Treating the scores as probabilities before dividing by $Z$.
- Saying a CRF is generative.
- Normalising at each position: that is an MEMM.

## Exam notes

**Memorise**

- The CRF formula and meaning of $Z(x)$.
- HMM, MEMM, CRF comparison.

**Likely questions**

1. *What problem does a CRF solve that HMM does not?* Arbitrary features of the whole input.
2. *What is label bias?* Per state normalisation lets low branching states ignore observations; global normalisation removes it.
3. *Applications?* Chunking, NER, POS tagging, semantic role labelling.
