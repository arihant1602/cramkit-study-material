---
title: "Abstractive Summarization"
summary: "Sequence to sequence models, pointer generator, pretrained models, hallucination and hybrid design."
---

# Abstractive Summarization

## The idea in plain language

An **abstractive** summariser writes the summary in its own words, the way a person does: it can merge, compress and rephrase.

Source: "Rains flooded several roads on Monday. Schools in the district stayed closed."
Extractive: copies one of these sentences.
Abstractive: "Monday's floods shut roads and schools."

## Models

| Model | Idea |
|---|---|
| Seq2seq with attention | encoder reads document, decoder generates |
| Pointer-generator | at each step either generate from the vocabulary or **copy** from the source |
| Coverage mechanism | penalises attending to the same words again, reduces repetition |
| BART, T5, PEGASUS | transformer encoder-decoders pretrained then fine tuned |
| Large language models | prompted to summarise |

Pointer-generator probability:

$$P(w) = p_{gen} P_{vocab}(w) + (1 - p_{gen}) \sum_{i: w_i = w} a_i$$

**Example:** $p_{gen} = 0.7$, $P_{vocab}(\text{Nagpur}) = 0.001$, and attention on the source positions containing "Nagpur" totals 0.6. Then $P = 0.7 \times 0.001 + 0.3 \times 0.6 = 0.1807$. Copying rescues a rare name.

## Where BERT fits

BERT is an **encoder only**. Alone it suits extractive summarization. For abstraction it needs a decoder (for example BERTSumAbs: BERT encoder plus transformer decoder).

**Pretraining** gives general language knowledge from huge text. **Fine tuning** on (document, summary) pairs teaches what to keep and how to phrase it.

## Hallucination

A summary may state things that are not in the source.

| Cause | Explanation |
|---|---|
| Model rewards fluency | likelihood training does not check truth |
| Background knowledge | pretraining memory leaks into the output |
| Noisy training pairs | reference summaries contain facts absent from the article |
| Long inputs | parts are truncated, the model guesses |
| Decoding randomness | high temperature sampling |

**Reductions:** copy mechanisms, filtering training data, grounding prompts ("use only the article"), checking each claim with an entailment (NLI) model or a fact comparison, lower temperature, human review.

## Extractive versus abstractive

| | Extractive | Abstractive |
|---|---|---|
| Output | source sentences | new sentences |
| Faithfulness | high | risk of errors |
| Fluency across sentences | can be choppy | smooth |
| Compression | limited | strong |
| Data and compute | low | high |
| News advantage | exact quotes, trustworthy | short readable digest |

## Hybrid system design

```mermaid
flowchart TD
  A["Long document"] --> B["Segment and rank sentences"]
  B --> C["Extractive: keep salient, non redundant ones"]
  C --> D["Abstractive model rewrites the selection"]
  D --> E["Faithfulness check against the source"]
  E --> F["Final summary"]
```

The extractive stage handles long input and keeps grounding; the abstractive stage gives coherence; the checker catches unsupported claims.

## Case study: lecture transcripts

1. Clean the transcript: remove fillers and timestamps.
2. Segment by topic.
3. Select key sentences per segment.
4. Rewrite each into short notes.
5. Check names, numbers and formulas against the transcript.
6. Evaluate with ROUGE plus instructor review.

## Training and decoding

- **Data:** pairs of articles and human summaries, for example news with headline bullets.
- **Loss:** cross entropy on each summary token with teacher forcing.
- **Decoding:** beam search, with a minimum and maximum length and a ban on repeated trigrams.

A **length penalty** matters because plain log probability favours short outputs: each extra token adds a negative number. Dividing the score by length corrects this. A 4 token candidate with total log probability $-4$ has average $-1.0$; an 8 token candidate with $-6$ has average $-0.75$ and is preferred after normalisation, although its total is lower.

## Checking faithfulness: example

Source: "The committee approved the budget on Tuesday."

| Summary claim | Entailment check | Verdict |
|---|---|---|
| The budget was approved | entailed | keep |
| The budget was approved unanimously | neutral, not stated | remove "unanimously" |
| The budget was rejected | contradicted | discard |

## Common mistakes

- Saying BERT alone generates summaries.
- Believing a fluent summary is correct.
- Ignoring the input length limit.

## Exam notes

**Memorise**

- Pointer-generator formula, hallucination causes and fixes, comparison table.

**Likely questions**

1. *Differentiate the two approaches.* Use the table.
2. *Why do abstractive summaries invent facts?* Fluency driven generation; fix with verification.
3. *Design a hybrid summariser.* Draw the flow above.
