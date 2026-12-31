---
title: "Neural Machine Translation and BLEU"
summary: "Encoder-decoder, attention with numbers, decoding, rare terms, personalisation and BLEU."
---

# Neural Machine Translation and BLEU

## The idea in plain language

**Neural machine translation (NMT)** uses one network that reads a sentence in the source language and writes it in the target language, trained on a parallel corpus.

## Encoder-decoder

```mermaid
flowchart LR
  A["Source tokens"] --> E["Encoder"]
  E --> H["Hidden states h1 to hn"]
  H --> AT["Attention"]
  D["Decoder state"] --> AT
  AT --> C["Context vector"]
  C --> D
  D --> O["Next target token"]
```

- **Encoder:** turns source tokens into hidden states $h_1 \ldots h_n$.
- **Decoder:** generates the target one token at a time from its state, the previous token and the context.

Without attention, the whole sentence must fit into one final vector, a **bottleneck** that hurts long sentences.

## Attention

For decoder state $s$:

$$e_i = score(s, h_i) \qquad \alpha_i = \frac{e^{e_i}}{\sum_j e^{e_j}} \qquad c = \sum_i \alpha_i h_i$$

### Worked example

$h_1 = (1,0)$, $h_2 = (0,1)$, $h_3 = (1,1)$, $s = (0.5, 2)$, dot product score.

| $i$ | $e_i$ | $e^{e_i}$ | $\alpha_i$ |
|---|---|---|---|
| 1 | 0.5 | 1.649 | 0.078 |
| 2 | 2.0 | 7.389 | 0.348 |
| 3 | 2.5 | 12.182 | 0.574 |

$c = \sum \alpha_i h_i = (0.652, 0.922)$. The decoder looks mostly at position 3.

Attention lets each output word focus on the relevant source words, handles reordering, and helps long product descriptions.

## Transformer

Replaces recurrence with self-attention. The decoder has **masked** self-attention (no peeking at future words) and **cross-attention** over the encoder outputs. It trains in parallel and is the standard today.

## Training and decoding

- Loss: cross entropy of each target token; **teacher forcing** feeds the true previous token.
- **Greedy** decoding takes the best token each step; **beam search** keeps the best $k$ partial sentences.
- **Subword** vocabularies (BPE) handle rare words.

## Domain terms and rare words

Product names are often mistranslated because they are rare in general parallel data. Fixes:

| Strategy | Effect |
|---|---|
| Fine tune on in-domain parallel data | learns domain style and terms |
| **Terminology constraints** (glossary with constrained beam search) | forces the approved translation |
| Back translation of domain monolingual text | creates extra training pairs |
| Copy mechanism or placeholders | keeps names and codes unchanged |

For user preferences (formal or informal), add a control tag to the source during training, or fine tune small adapters per client, while testing that general quality does not drop.

## BLEU

**BLEU** compares a candidate with one or more references by n-gram **modified precision**: each candidate n-gram is credited at most as many times as it appears in a single reference.

$$BLEU = BP \cdot \exp\left(\sum_{n=1}^{N} w_n \ln p_n\right) \qquad BP = \begin{cases} 1 & c > r \\ e^{1 - r/c} & c \le r \end{cases}$$

$c$ = candidate length, $r$ = closest reference length, $w_n = 1/N$ (usually $N = 4$).

### Worked example

References: "the boy is playing in the garden", "a boy plays in the garden". Candidate: "the boy is playing in garden" ($c = 6$, $r = 6$, $BP = 1$).

| $n$ | Matched / total | $p_n$ |
|---|---|---|
| 1 | 6/6 | 1.000 |
| 2 | 4/5 | 0.800 |
| 3 | 3/4 | 0.750 |
| 4 | 2/3 | 0.667 |

$BLEU = (1 \times 0.8 \times 0.75 \times 0.667)^{1/4} = 0.795$. With $N = 2$: $\sqrt{0.8} = 0.894$.

**Clipping:** candidate "the the the the the" against the same references: `the` appears at most 2 times in one reference, so $p_1 = 2/5$, and $BP = e^{1 - 6/5} = 0.819$, giving unigram BLEU $0.327$.

**Brevity:** "in the garden" has all unigrams and bigrams correct, but $BP = e^{1 - 6/3} = 0.368$.

Limitations: ignores synonyms and meaning; meant for a whole test corpus, not one sentence. Alternatives: METEOR, chrF, BERTScore, human rating.

## Common mistakes

- Using unclipped precision.
- Forgetting the brevity penalty.
- Arithmetic mean instead of geometric mean.

## Exam notes

**Memorise**

- Encoder, decoder, attention equations, BLEU formula.

**Likely questions**

1. *Why attention?* It removes the fixed vector bottleneck and aligns words.
2. *Compute BLEU.* Clipped counts, precisions, BP, geometric mean.
3. *How to improve domain terminology?* Glossary constraints and fine tuning.
