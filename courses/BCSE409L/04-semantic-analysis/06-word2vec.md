---
title: "Word2vec"
summary: "CBOW and skip-gram architectures, training pairs, softmax, negative sampling and worked updates."
---

# Word2vec

## The idea in plain language

**Word2vec** learns a short dense vector for every word by training a tiny network on a made-up task: predict a word from its neighbours, or the neighbours from a word. The task is thrown away and the learned weights are the embeddings.

## Two architectures

| | CBOW | Skip-gram |
|---|---|---|
| Input | context words | centre word |
| Output | centre word | each context word |
| Speed | faster | slower |
| Rare words | weaker | better |

```mermaid
flowchart LR
  A["Context one-hot vectors, size V"] --> B["Embedding matrix W, V by N"]
  B --> C["Average: hidden vector h, size N"]
  C --> D["Output matrix, N by V"]
  D --> E["Softmax over V words"]
```

| Layer | Size | Parameters |
|---|---|---|
| Input | $V$ (one-hot) | none |
| Hidden (no activation) | $N$ | $W$: $V \times N$ |
| Output | $V$ | $W'$: $N \times V$ |

The row of $W$ for a word is its embedding. With vocabulary {he, poured, the, waste, water} and $N = 3$, $W$ is $5 \times 3$ and the embedding of `waste` is row 4, a 3 dimensional vector.

## Training pairs

Sentence "we love natural language processing", window 2:

| Target | CBOW context |
|---|---|
| we | love, natural |
| love | we, natural, language |
| natural | we, love, language, processing |
| language | love, natural, processing |
| processing | natural, language |

Skip-gram turns each row into pairs (target, one context word).

## CBOW forward pass

$$h = \frac{1}{C} \sum_{c=1}^{C} v_c \qquad u_j = v'_j \cdot h \qquad y_j = \frac{e^{u_j}}{\sum_k e^{u_k}} \qquad L = -\ln y_{target}$$

### Worked example

Vocabulary: the, cat, sat, on, mat. $N = 2$.

| Word | input vector $v$ | output vector $v'$ |
|---|---|---|
| the | (0.2, 0.1) | (0.1, 0.2) |
| cat | (0.6, 0.4) | (0.3, 0.1) |
| sat | (0.3, 0.8) | (0.7, 0.5) |
| on | (0.2, 0.4) | (0.2, 0.3) |
| mat | (0.5, 0.1) | (0.4, 0.6) |

Context {cat, on}, target `sat`.

$h = \big((0.6,0.4) + (0.2,0.4)\big)/2 = (0.4, 0.4)$

| Word | $u$ | $e^u$ | $y$ |
|---|---|---|---|
| the | 0.12 | 1.127 | 0.170 |
| cat | 0.16 | 1.174 | 0.177 |
| sat | 0.48 | 1.616 | 0.244 |
| on | 0.20 | 1.221 | 0.184 |
| mat | 0.40 | 1.492 | 0.225 |

Sum $= 6.630$, loss $= -\ln 0.244 = 1.412$.

## Backward pass and update

Error $e_j = y_j - t_j$ (with $t = 1$ for the target):

$$e = (0.170,\ 0.177,\ -0.756,\ 0.184,\ 0.225)$$

$$v'_j \leftarrow v'_j - \eta\, e_j\, h \qquad EH = \sum_j e_j v'_j = (-0.332, -0.136) \qquad v_c \leftarrow v_c - \frac{\eta}{C} EH$$

With $\eta = 0.1$, `sat` output vector becomes $(0.730, 0.530)$, `cat` input becomes $(0.617, 0.407)$, `on` input becomes $(0.217, 0.407)$. The loss on this example drops from 1.412 to 1.382.

## Skip-gram with negative sampling (SGNS)

A full softmax over a huge vocabulary is expensive. SGNS instead asks, for a pair, "real neighbour or random?" using one positive and $k$ random **negative** words.

$$L = -\ln \sigma(c_{pos} \cdot w) - \sum_{i=1}^{k} \ln \sigma(-c_{neg_i} \cdot w) \qquad \sigma(x) = \frac{1}{1 + e^{-x}}$$

Updates:

$$c_{pos} \leftarrow c_{pos} - \eta (\sigma(c_{pos}\cdot w) - 1) w$$

$$c_{neg} \leftarrow c_{neg} - \eta\, \sigma(c_{neg} \cdot w)\, w$$

$$w \leftarrow w - \eta \big[ (\sigma(c_{pos}\cdot w) - 1) c_{pos} + \sigma(c_{neg}\cdot w) c_{neg} \big]$$

### Worked update

$w = (0.5, 0.2)$, $c_{pos} = (0.4, 0.3)$, $c_{neg} = (-0.2, 0.6)$, $\eta = 0.5$.

- $c_{pos} \cdot w = 0.26$, $\sigma = 0.565$. $c_{neg} \cdot w = 0.02$, $\sigma = 0.505$. Loss $= 1.275$.
- New $c_{pos} = (0.509, 0.344)$
- New $c_{neg} = (-0.326, 0.550)$
- New $w = (0.638, 0.114)$
- New loss $= 1.151$: the positive dot product rose to 0.364 and the negative fell to -0.145.

Negatives are sampled from the unigram distribution raised to **0.75**, which gives rare words more chance. Counts 100, 10, 1 give probabilities 0.901, 0.090, 0.009 unweighted and 0.827, 0.147, 0.026 weighted.

**Hierarchical softmax** is the other speed up: a binary tree reduces cost from $O(V)$ to $O(\log V)$.

## Properties and limits

- Analogies: king - man + woman is close to queen.
- **One vector per word**, so all senses of `bank` are merged.
- No vector for unseen words.
- Learns biases present in the text.

## Common mistakes

- Updating with the old softmax sign reversed.
- Confusing CBOW and skip-gram directions.
- Forgetting to average the context vectors.

## Exam notes

**Memorise**

- Architectures and matrix sizes, softmax and loss, SGNS objective.

**Likely questions**

1. *Draw CBOW with dimensions.* Input $V$, $W$ is $V \times N$, hidden $N$, $W'$ is $N \times V$, output $V$.
2. *List context target pairs for a window.* As in the table.
3. *Why negative sampling?* It replaces a $V$ way softmax with $k+1$ binary decisions.
