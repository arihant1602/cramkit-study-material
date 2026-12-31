---
title: "Word Sense Disambiguation and the Lesk Algorithm"
summary: "Choosing the right sense: supervised, nearest neighbour and dictionary based methods."
---

# Word Sense Disambiguation and the Lesk Algorithm

## The idea in plain language

"I deposited cash at the **bank**." Which sense of `bank`? **Word sense disambiguation (WSD)** picks the sense of a word that fits its context.

## Approaches

| Approach | Needs | How it works |
|---|---|---|
| Most frequent sense (baseline) | sense frequencies | always pick the first WordNet sense |
| Supervised | sense tagged corpus (SemCor) | classifier or nearest neighbour on context |
| Knowledge based | dictionary or WordNet | Lesk, graph methods |
| Unsupervised | raw text | cluster contexts into induced senses |

**All words** tasks disambiguate every content word; **lexical sample** tasks handle a fixed set of target words. A related heuristic is **one sense per discourse**.

## Nearest neighbour with contextual embeddings

1. For each sense, average the contextual embeddings of its labelled occurrences.
2. Embed the target occurrence.
3. Choose the sense with the nearest vector (usually by cosine).

### Worked example

Target $t = (1, 2)$. Sense 1 examples $(2, 3), (0, 2)$. Sense 2 examples $(4, 1), (3, -1), (5, 2)$.

| Example | Sense | Euclidean distance to $t$ | Cosine with $t$ |
|---|---|---|---|
| (2,3) | 1 | 1.414 | 0.992 |
| (0,2) | 1 | 1.000 | 0.894 |
| (4,1) | 2 | 3.162 | 0.651 |
| (3,-1) | 2 | 3.606 | 0.141 |
| (5,2) | 2 | 4.000 | 0.747 |

**1 nearest neighbour** by distance picks $(0,2)$, so **sense 1**. By sense centroids: $(1, 2.5)$ with cosine 0.997 versus $(4, 0.667)$ with cosine 0.588, again sense 1.

## Simplified Lesk

Choose the sense whose **gloss and examples** share the most content words with the context.

```text
best = most frequent sense
for each sense s of the word:
    signature = words in gloss and examples of s
    overlap   = count of shared non stop words with the sentence
    if overlap > best overlap: best = s
return best
```

### Worked example

Sentence: "The **bat** flew out of the cave at night."

| Sense | Gloss and example | Shared words |
|---|---|---|
| bat1 | a small mammal that has wings and is active at night; "bats sleep in a cave" | night, cave |
| bat2 | a wooden club used to hit the ball in cricket; "he swung the bat" | none |

Overlap 2 versus 0, so **bat1**. (The target word itself and stop words are not counted.)

## Extended Lesk

Glosses are short, so overlap is often zero. Extended Lesk also includes glosses of **related synsets** (hypernyms, hyponyms, meronyms).

Sentence: "The boat drifted along the **bank** while we watched fish."

| Sense | Gloss | Meronyms | Overlap |
|---|---|---|---|
| bank (money) | establishment that keeps and lends money | locker, ATM, cash counter | 0 |
| bank (river) | land alongside a body of water | water, fish, boat | 2 (boat, fish) |

Simplified Lesk sees no shared word in either gloss and would fall back to the most frequent (money) sense. Extended Lesk picks the river sense correctly.

**Corpus Lesk** adds words from sense tagged sentences to each signature and weights them by inverse document frequency, so rare words count more.

## Original Lesk

The original version compares the glosses of the target's senses with the glosses of the **neighbouring words'** senses and picks the combination with most overlap.

## Supervised versus knowledge based

| | Supervised | Knowledge based |
|---|---|---|
| Accuracy | higher | lower |
| Labelled data | needed for each word | not needed |
| New domain (medicine, law) | needs new annotation | needs a domain lexicon |
| Explainable | less | overlap is easy to inspect |

For a specialised domain with little labelled data, start with a knowledge based method and a domain lexicon, then fine tune a contextual model as annotations arrive.

## Evaluation

Accuracy or F1 against sense tagged text, compared with the most frequent sense baseline, which is strong.

## Common mistakes

- Counting stop words in the overlap.
- Ignoring that different word forms (`fish`, `fishes`) should be lemmatized before matching.
- Forgetting the fallback when all overlaps are zero.

## Exam notes

**Memorise**

- Simplified Lesk steps and the extension.

**Likely questions**

1. *Disambiguate with Lesk.* Table of senses, signature, overlap, choice.
2. *When is extended Lesk needed?* When glosses share no words with the sentence.
3. *Apply 1 nearest neighbour to embeddings.* Compute all distances and take the sense of the closest point.
