---
title: "Named Entity Recognition"
summary: "Entity types, BIO tagging, sequence models, evaluation and adapting to custom entities."
---

# Named Entity Recognition

## The idea in plain language

**Named entity recognition (NER)** finds spans that name things and labels their type: people, places, organisations, dates, amounts.

## Common types

| Tag | Entity | Example |
|---|---|---|
| PER | person | Sunita Sharma |
| ORG | organisation | Indian Space Research Organisation |
| LOC | location | Ganga |
| GPE | geo-political entity | Chennai |
| DATE, TIME | | 5 March 2024 |
| MONEY, PERCENT | | \$40, 12% |

## Why it is hard

- **Segmentation:** where does the name start and end?
- **Type ambiguity:** `Washington` can be a person, a city or a government.
- New names appear constantly.
- **Nested entities:** "Bank of India Chennai Branch".

## BIO tagging

| Word | Arun | Kumar | joined | Tata | Motors | in | Pune | . |
|---|---|---|---|---|---|---|---|---|
| BIO | B-PER | I-PER | O | B-ORG | I-ORG | O | B-LOC | O |

With $n$ entity types there are $2n + 1$ tags. **BIOES** adds End and Single.

## Worked example: processing a news sentence

"Chief Minister Lata Rao opened a metro line in Nagpur on 2 June 2024."

1. Tokenize and POS tag (NNP runs suggest names).
2. Predict a tag per token from features or a neural encoder.
3. Decode the best legal tag sequence (`I-PER` cannot follow `O`).
4. Merge tags into spans.

| Span | Type |
|---|---|
| Lata Rao | PER |
| Nagpur | LOC (or GPE) |
| 2 June 2024 | DATE |

`Chief Minister` is a title, usually outside the person span (follow the annotation guideline). News uses: indexing by person and place, linking related stories, alerts and search.

## Methods

| Method | Idea |
|---|---|
| Rules and gazetteers | lists of names and patterns; precise, low recall |
| CRF with features | capitalisation, suffix, word shape, neighbours, gazetteer |
| BiLSTM-CRF | learned features with a CRF output layer |
| Fine tuned BERT | token classification, current standard |

**Word shape** maps `DC10-30` to `XXdd-dd`, useful for codes.

## Evaluation

Entity level: a prediction counts only if **both span and type** are exactly right.

Gold entities: 3. Predicted: 3, of which 2 are exact and 1 has the wrong boundary. $P = 2/3$, $R = 2/3$, $F_1 = 0.667$.

## Adapting to custom entities

| Need | Technique |
|---|---|
| New types (product codes, team names) | annotate examples and fine tune; add gazetteers and regular expressions |
| User specific preferences | per customer lexicon layered over a shared model |
| Keep general ability | mix old and new data to avoid forgetting; freeze lower layers |
| Ambiguous or nested | span based models that score every span |
| Scale | distil the model; cache; monitor drift |

## Uses

Information extraction, question answering, search, de-identification of medical records, routing of support tickets.

## Sequence model features and constraints

| Feature for the word `Motors` | Value |
|---|---|
| capitalised | yes |
| previous word | Tata |
| previous tag | B-ORG |
| in company gazetteer | yes |

A CRF layer learns transition scores so that illegal moves such as `O` to `I-ORG` or `B-PER` to `I-ORG` are effectively never chosen. An HMM can also tag entities, but it cannot use features like these easily.

**Entity linking** is the next step: it maps the span "Tata Motors" to one entry in a knowledge base, which NER alone does not do.

## Common mistakes

- Token level accuracy looks high because most tokens are `O`. Use entity F1.
- Tagging the second word of a name with B-.
- Assuming capitalisation exists in all languages or in social media.

## Exam notes

**Memorise**

- Types, BIO scheme, entity level F1.

**Likely questions**

1. *Tag a sentence with BIO labels.* Table of words and tags.
2. *How would NER help a news agency?* Automatic tagging, search, linking, recommendation.
3. *Design NER for custom types.* Annotation, fine tuning, gazetteer, evaluation.
