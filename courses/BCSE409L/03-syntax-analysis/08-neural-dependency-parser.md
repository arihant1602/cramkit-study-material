---
title: "Neural Network Dependency Parser"
summary: "The sparse feature problem, dense inputs, the network with cube activation and a forward pass."
---

# Neural Network Dependency Parser

## The idea in plain language

A transition parser needs a classifier that looks at the current stack and buffer and says SHIFT, LEFT-ARC or RIGHT-ARC. A **neural dependency parser** (Chen and Manning, 2014) uses a small neural network fed with embeddings.

## The problem with traditional features

Older parsers used millions of indicator features such as "$s_1$ word is `good` and $b_1$ tag is NN". These are:

- **Sparse:** most combinations are rarely seen.
- **Incomplete:** templates are designed by hand.
- **Slow:** building the feature strings takes most of the parsing time.

Dense embeddings let similar words and tags share statistical strength, and the network learns combinations itself.

## Inputs representing a configuration

| Group | Elements | Count |
|---|---|---|
| Words | top 3 of stack, first 3 of buffer, first and second leftmost and rightmost children of top 2 stack words, leftmost of leftmost and rightmost of rightmost | 18 |
| POS tags | tags of the same 18 | 18 |
| Arc labels | labels of the 12 child positions | 12 |

Missing positions use a special NULL token. With embedding size $d = 50$ the input has $48 \times 50 = 2400$ numbers.

## Architecture

```mermaid
flowchart TD
  A["Word embeddings"] --> H["Hidden layer with cube activation"]
  B["POS embeddings"] --> H
  C["Label embeddings"] --> H
  H --> O["Softmax over transitions"]
```

$$h = (W x + b)^3 \qquad p = \text{softmax}(U h)$$

The **cube** activation produces products of three input elements, so interactions such as word, tag and label together are captured without hand templates. With labels, the number of output classes is $2 \vert L \vert + 1$.

## Training

- The oracle gives (configuration, correct action) pairs.
- Loss: cross entropy, $-\log p_{\text{correct}}$, plus L2 regularisation.
- Word embeddings start from pretrained vectors and are fine tuned.

At test time the best **legal** action is taken greedily.

## Worked example: one decision

A tiny network with a 4 value input.

$$x = \begin{bmatrix} 1 \\ 0 \\ 0.5 \\ 1 \end{bmatrix},\ W = \begin{bmatrix} 0.5 & 0.2 & 0.4 & -0.1 \\ -0.3 & 0.8 & 0.6 & 0.2 \end{bmatrix},\ b = \begin{bmatrix} 0.1 \\ 0 \end{bmatrix}$$

$$Wx + b = \begin{bmatrix} 0.7 \\ 0.2 \end{bmatrix} \qquad h = \begin{bmatrix} 0.343 \\ 0.008 \end{bmatrix}$$

Output weights (rows SHIFT, LEFT-ARC, RIGHT-ARC): $(1.0, 0.5)$, $(0.2, 1.0)$, $(-0.5, 0.3)$.

| Action | Score $U h$ | Probability |
|---|---|---|
| SHIFT | 0.347 | 0.424 |
| LEFT-ARC | 0.0766 | 0.323 |
| RIGHT-ARC | -0.1691 | 0.253 |

The parser chooses SHIFT. If SHIFT is correct, the loss is $-\ln 0.424 = 0.859$.

## Out of vocabulary words

An unseen word (a new medical acronym) maps to an UNK vector. The parser can still use its POS tag and neighbouring words. Character or subword embeddings give the word a meaningful vector from its spelling. A rule based parser is not automatically better: it also needs the word or a fallback rule.

## Later improvements

| Parser | Change |
|---|---|
| Beam search, global training | Reduce error propagation |
| Stack LSTM | Encodes the whole stack and buffer |
| Biaffine graph parser (Dozat and Manning) | BiLSTM features, scores every head and dependent pair |
| Transformer encoders | Contextual word vectors |

## Example configuration

Stack `[ROOT, ate]`, buffer `[a, mango]`, existing arc ate to boy.

| Feature position | Word | Tag | Label |
|---|---|---|---|
| $s_1$ | ate | VBD | |
| $s_2$ | ROOT | ROOT | |
| $b_1$ | a | DT | |
| $b_2$ | mango | NN | |
| leftmost child of $s_1$ | boy | NN | nsubj |
| $s_3$ | NULL | NULL | |

The correct action here is SHIFT, because `a` and `mango` must reach the stack before any further arc.

## Common mistakes

- Saying the network outputs the tree. It outputs one **action** at a time.
- Forgetting tag and label embeddings.
- Choosing an illegal action.

## Exam notes

**Memorise**

- Inputs (18 words, 18 tags, 12 labels), cube activation, softmax over actions.

**Likely questions**

1. *How does it solve sparsity?* Dense shared embeddings replace indicator features.
2. *What goes into the embedding layer?* Words, POS tags and labels from stack, buffer and child positions.
3. *Why the cube function?* It models three way feature interactions.
