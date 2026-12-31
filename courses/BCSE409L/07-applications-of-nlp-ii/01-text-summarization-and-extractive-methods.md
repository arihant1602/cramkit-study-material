---
title: "Text Summarization and Extractive Summarization"
summary: "Types of summarization, frequency scoring, TextRank, redundancy control and neural extractive models."
---

# Text Summarization and Extractive Summarization

## The idea in plain language

**Summarization** produces a shorter text that keeps the important information. **Extractive** methods pick existing sentences; **abstractive** methods write new ones.

## Types

| Basis | Types |
|---|---|
| Output | extractive, abstractive, hybrid |
| Input | single document, multi-document |
| Purpose | generic, query focused |
| Detail | indicative (what it is about), informative (the content) |

## Extractive pipeline

1. Split into sentences and preprocess.
2. Represent each sentence (words, TF-IDF, embeddings).
3. Score sentences.
4. Select top sentences while avoiding repetition.
5. Order them as in the source.

Useful signals: word frequency, position (first sentences of news), cue phrases ("in conclusion"), title overlap.

## Frequency scoring: worked example

| No. | Sentence |
|---|---|
| S1 | solar power is cheap clean energy |
| S2 | solar panels turn sunlight into energy |
| S3 | wind power is also clean |
| S4 | the minister visited the city |
| S5 | cheap solar panels help the city save energy |

Stop words removed: is, the, into, also. Frequencies: solar 3, energy 3; cheap, power, clean, panels, city 2; others 1.

| Sentence | Total frequency | Words | Average |
|---|---|---|---|
| S1 | 12 | 5 | 2.40 |
| S2 | 10 | 5 | 2.00 |
| S3 | 5 | 3 | 1.67 |
| S4 | 4 | 3 | 1.33 |
| S5 | 14 | 7 | 2.00 |

A two sentence summary takes S1, then S2 or S5 (tie). Averaging by length stops long sentences winning only because they are long.

## TextRank

Sentences are graph nodes; edge weight is normalised word overlap; run PageRank.

$$w_{ij} = \frac{\vert S_i \cap S_j \vert}{\ln \vert S_i \vert + \ln \vert S_j \vert} \qquad R_i = (1-d) + d \sum_j \frac{w_{ji}}{\sum_k w_{jk}} R_j$$

with $d = 0.85$. For the same five sentences the scores converge to:

| Sentence | S1 | S2 | S3 | S4 | S5 |
|---|---|---|---|---|---|
| Score | 1.549 | 1.042 | 0.591 | 0.353 | 1.464 |

Summary: **S1 and S5**. S4 is about something else and is ranked last.

```python
import math
s = ["solar power is cheap clean energy",
     "solar panels turn sunlight into energy",
     "wind power is also clean",
     "the minister visited the city",
     "cheap solar panels help the city save energy"]
T = [set(x.split()) - {"is", "the", "into", "also"} for x in s]
n = len(T)
W = [[0 if i == j else len(T[i] & T[j]) / (math.log(len(T[i])) + math.log(len(T[j])))
      for j in range(n)] for i in range(n)]
R = [1.0] * n
for _ in range(100):
    R = [0.15 + 0.85 * sum(W[j][i] / sum(W[j]) * R[j] for j in range(n))
         for i in range(n)]
print([round(r, 3) for r in R])
```

Output:

```text
[1.549, 1.042, 0.591, 0.353, 1.464]
```

## Redundancy: maximal marginal relevance

$$MMR = \arg\max_{s \notin S} \left[ \lambda\, sim(s, D) - (1-\lambda) \max_{s' \in S} sim(s, s') \right]$$

Each new sentence must be relevant and different from those already chosen.

## Neural extractive models

Label each sentence keep or drop. **BERTSum** puts a `[CLS]` before every sentence, encodes the document, and classifies each `[CLS]` vector. Training labels are made by choosing the sentences that best match the human summary.

## Strengths and weaknesses

| Strength | Weakness |
|---|---|
| Sentences are grammatical and faithful to the source | may be incoherent |
| Simple, can be unsupervised | dangling pronouns |
| Fast | cannot compress or paraphrase |

## Challenges

Coherence, redundancy, very long inputs, conflicting sources, domain terms and evaluation.

## Common mistakes

- Reordering sentences by score in the final summary.
- Not removing stop words before frequency scoring.
- Calling extractive output factually safe in all cases: a sentence out of context can mislead.

## Exam notes

**Memorise**

- Types, pipeline, TextRank, MMR.

**Likely questions**

1. *Summarise a long article in three sentences: which method?* Explain extractive scoring or an abstractive model, with reasons.
2. *How does TextRank work?* Sentence graph plus PageRank.
3. *Why MMR?* To avoid repeated content.
