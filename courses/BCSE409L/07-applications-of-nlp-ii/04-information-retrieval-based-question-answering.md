---
title: "Question Answering and IR Based QA"
summary: "QA types, the retrieve and read pipeline, BM25 ranking, span extraction and QA metrics."
---

# Question Answering and IR Based QA

## The idea in plain language

A **question answering (QA)** system returns an answer, not a list of documents. **IR based** QA first retrieves relevant passages, then reads them to find the answer.

## Types of QA

| Basis | Types |
|---|---|
| Question | factoid, list, definition, yes or no, why and how |
| Source | documents, knowledge base, language model |
| Domain | open, closed |
| Answer | extractive span, generated text |

## Pipeline

```mermaid
flowchart LR
  Q["Question"] --> P["Query processing"]
  P --> R["Retriever"]
  D["Indexed passages"] --> R
  R --> K["Top k passages"]
  K --> M["Reader"]
  M --> A["Answer with source"]
```

1. **Query processing:** tokenize, remove stop words, find the expected answer type ("when" expects a time).
2. **Indexing:** split documents into passages and build an inverted index (word to list of passages).
3. **Retrieval:** rank passages.
4. **Reading:** extract or generate the answer.

## Ranking with BM25

$$score(q,d) = \sum_{t \in q} \ln\left(1 + \frac{N - df_t + 0.5}{df_t + 0.5}\right) \cdot \frac{tf_{t,d}(k_1+1)}{tf_{t,d} + k_1\left(1 - b + b\frac{\vert d \vert}{avgdl}\right)}$$

Common values $k_1 = 1.2$, $b = 0.75$. It adds term frequency saturation and length normalisation to TF-IDF.

### Worked example

- P1: "the library opens at eight and closes at ten" (9 words)
- P2: "the hostel mess serves dinner at eight" (7)
- P3: "library books can be renewed online" (6)

Query terms: what, time, library, closes. $avgdl = 7.333$. `what` and `time` occur nowhere. $idf(library) = 0.470$ ($df = 2$), $idf(closes) = 0.981$ ($df = 1$).

| Passage | library | closes | Score |
|---|---|---|---|
| P1 | 0.430 | 0.897 | **1.327** |
| P2 | 0 | 0 | 0 |
| P3 | 0.508 | 0 | 0.508 |

P1 is retrieved first.

## Dense retrieval

Encode question and passage as vectors with two BERT encoders and rank by dot product (**DPR**). It matches "when does it shut" with "closes", which BM25 cannot.

## Reader: span extraction

BERT reads `[CLS] question [SEP] passage [SEP]` and outputs a start score and end score per passage token. Choose $i \le j$ maximising $P_{start}(i) \cdot P_{end}(j)$, with a length limit.

Question: "When does the library close?" Passage tokens: `opens, at, eight, closes, at, ten`.

| Token | opens | at | eight | closes | at | ten |
|---|---|---|---|---|---|---|
| $P_{start}$ | 0.056 | 0.092 | 0.249 | 0.041 | 0.151 | 0.411 |
| $P_{end}$ | 0.040 | 0.044 | 0.097 | 0.048 | 0.053 | 0.718 |

Best span: start = end = `ten`, probability $0.411 \times 0.718 = 0.295$. Next is "at ten" with 0.109. The answer is **ten**. If even the best span scores below the "no answer" score at `[CLS]`, the system should say it does not know.

## Evaluation

| Metric | Meaning |
|---|---|
| Exact match | answer string identical after normalisation |
| Token F1 | overlap of answer words |
| MRR | mean of $1/\text{rank}$ of the first correct answer |
| Recall@k | correct passage among top $k$ |

MRR example: first correct ranks 1, 3, none, 2 give $(1 + 0.333 + 0 + 0.5)/4 = 0.458$.

## Case: a university handbook assistant

Index handbook sections, retrieve the top few, read with an extractive or grounded generative model, show the section used, and hand over to a person when confidence is low. The answer updates when the document is re-indexed, with no retraining.

## Common mistakes

- Expecting the reader to answer when retrieval missed the passage.
- Choosing an end position before the start.
- Using a classifier of fixed FAQ replies for open questions.

## Exam notes

**Memorise**

- Retrieve then read, BM25 idea, start and end prediction, MRR.

**Likely questions**

1. *Explain IR based QA with a diagram.* As above.
2. *Why BM25 over raw TF-IDF?* Saturation and length normalisation.
3. *How does BERT answer a question?* Start and end scores over passage tokens.
