---
title: "Introduction to Corpora"
summary: "What a corpus is, its types, annotation and the design choices that decide its quality."
---

# Introduction to Corpora

## The idea in plain language

A **corpus** (plural **corpora**) is a large, organised collection of real text or speech stored for computer processing. Statistical and neural NLP learn from corpora, so the corpus decides what a system knows.

## Precise definition

A corpus is a finite, machine-readable body of naturally occurring language, sampled according to stated criteria so that it can represent a language or a variety of it.

## Types of corpora

| Type | Description | Typical use |
|---|---|---|
| Raw (unannotated) | Plain text | Pretraining, word embeddings |
| Annotated | Text with labels | Supervised training |
| Monolingual | One language | Language models |
| Parallel | Same content in two or more languages, aligned | Machine translation |
| Comparable | Similar topics in several languages, not translations | Cross-lingual study |
| General or balanced | Many genres in set proportions | Linguistic study |
| Specialised | One domain such as medical or legal | Domain systems |
| Spoken | Transcripts and audio | Speech recognition |
| Historical (diachronic) | Texts across time | Language change |

## Well-known examples

| Corpus | What it is |
|---|---|
| Brown Corpus | About one million words of American English from 1961, balanced over genres |
| Penn Treebank | Text annotated with POS tags and syntax trees |
| British National Corpus | About 100 million words of British English, written and spoken |
| WordNet | A lexical database of word senses (a resource, not a corpus) |
| SemCor | Text annotated with WordNet senses |
| Europarl | Parallel text from European Parliament proceedings |
| SQuAD | Questions with answer spans in Wikipedia passages |

## Levels of annotation

```text
Raw:        The dogs barked .
POS:        The/DT dogs/NNS barked/VBD ./.
Lemma:      the dog bark .
Parse:      (S (NP (DT The) (NNS dogs)) (VP (VBD barked)) (. .))
Entities:   O O O O
Senses:     dogs -> dog (the animal sense)
```

## Designing a corpus

| Factor | Why it matters |
|---|---|
| Purpose | Decides what to collect and how to label |
| Size | Rare words and constructions appear only in large samples |
| Representativeness | The sample must reflect the language the system will meet |
| Balance and sampling | Stops one genre or author dominating |
| Time period | Language changes |
| Copyright, consent, privacy | Legal and ethical use; remove personal data |
| Format and metadata | Source, date, speaker allow filtering and reuse |
| Annotation guidelines | Consistent labels from different annotators |

## Worked example: annotator agreement

Two annotators label 100 sentences as positive or negative.

| | B positive | B negative |
|---|---|---|
| A positive | 45 | 5 |
| A negative | 10 | 40 |

Observed agreement: $p_o = (45+40)/100 = 0.85$.

Chance agreement uses each annotator's totals. A says positive 50 times, B says positive 55 times:

$$p_e = 0.50 \times 0.55 + 0.50 \times 0.45 = 0.50$$

**Cohen's kappa** removes the chance part:

$$\kappa = \frac{p_o - p_e}{1 - p_e} = \frac{0.85 - 0.50}{0.50} = 0.70$$

A value of 0.70 is usually read as substantial agreement. Low kappa means the guidelines need work before the labels are used for training.

## Training, development and test splits

| Split | Use |
|---|---|
| Training | Estimate counts or weights |
| Development | Tune choices such as the smoothing constant |
| Test | Final evaluation, used once |

Test data must never be seen in training, otherwise the score is too optimistic.

## Common mistakes

- Assuming bigger is always better. A huge news corpus still performs poorly on medical chat.
- Confusing a parallel corpus (translations) with a comparable corpus.
- Reporting raw agreement and ignoring chance agreement.

## Exam notes

**Memorise**

- Definition, types, design factors.
- $\kappa = (p_o - p_e)/(1 - p_e)$.

**Likely questions**

1. *What should be considered when building a corpus?* Purpose, size, representativeness, balance, copyright and privacy, annotation, metadata, each with a reason.
2. *Which corpus does machine translation need?* A sentence-aligned parallel corpus.
3. *Why annotate?* Supervised models learn the mapping from text to labels, and annotation supplies those labels.
