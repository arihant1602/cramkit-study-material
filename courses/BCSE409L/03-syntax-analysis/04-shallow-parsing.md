---
title: "Shallow Parsing"
summary: "Chunking with IOB tags, regular expression chunkers, classifier chunkers and evaluation."
---

# Shallow Parsing

## The idea in plain language

Often a full tree is not needed. **Shallow parsing** (chunking) finds the basic phrases, such as noun groups and verb groups, without saying how they nest.

```text
[NP The little boy] [ADVP quickly] [VP ate] [NP a red apple]
```

## Definition

Chunking divides a sentence into **non-overlapping, non-recursive** phrases built around a head word.

| | Shallow parsing | Full parsing |
|---|---|---|
| Output | Flat chunks | Complete tree |
| Recursion | None | Yes |
| Speed | Fast, linear | Slower, $O(n^3)$ for CYK |
| Robustness | High on noisy text | Lower |
| Use | Information extraction, entity spotting | Deep analysis |

## IOB tagging

Chunking becomes sequence labelling:

- **B-X** begins a chunk of type X
- **I-X** is inside it
- **O** is outside any chunk

| Word | The | little | boy | quickly | ate | a | red | apple | . |
|---|---|---|---|---|---|---|---|---|---|
| POS | DT | JJ | NN | RB | VBD | DT | JJ | NN | . |
| Chunk | B-NP | I-NP | I-NP | B-ADVP | B-VP | B-NP | I-NP | I-NP | O |

## Regular expression chunking

Rules are written over POS tags:

| Chunk | Pattern | Meaning |
|---|---|---|
| NP | `<DT>?<JJ>*<NN.*>+` | optional determiner, adjectives, one or more nouns |
| VP | `<MD>?<VB.*>+` | optional modal, verbs |
| PP | `<IN>` | preposition |

### Worked example

```python
import re

words = "The little boy quickly ate a red apple .".split()
tags = ["DT", "JJ", "NN", "RB", "VBD", "DT", "JJ", "NN", "."]
rules = [("NP", r"(<DT>)?(<JJ>)*(<NN[SP]*>)+"),
         ("VP", r"(<MD>)?(<VB[DGNPZ]?>)+"),
         ("ADVP", r"(<RB>)+")]
s = "".join(f"<{t}>" for t in tags)
chunks = []
for label, pat in rules:
    for m in re.finditer(pat, s):
        i = s[:m.start()].count("<")
        j = i + m.group().count("<")
        chunks.append((i, label, " ".join(words[i:j])))
for _, label, text in sorted(chunks):
    print(label, text)
```

Output:

```text
NP The little boy
ADVP quickly
VP ate
NP a red apple
```

**Chinking** is the reverse: chunk everything, then cut out the material that should be outside.

## Classifier and sequence model chunkers

Train on IOB tagged data with features such as current and neighbouring words, POS tags and the previous chunk tag. Models: HMM, maximum entropy, **CRF**, BiLSTM, transformers. The training data usually comes from a treebank (CoNLL 2000 chunking set).

## Evaluation

Scored per **whole chunk**: boundaries and type must both match.

$$P = \frac{\text{correct chunks}}{\text{predicted chunks}} \qquad R = \frac{\text{correct chunks}}{\text{gold chunks}} \qquad F_1 = \frac{2PR}{P+R}$$

Example: gold has 4 chunks, the system predicts 4 but splits "a red apple" into "a" and "red apple" and misses the ADVP. Predicted chunks: The little boy, ate, a, red apple. Correct: 2. So $P = 2/4$, $R = 2/4$, $F_1 = 0.5$.

## Chunks from a full parse

Treebank trees are converted to chunk labels by keeping only the lowest phrases:

```text
(S (NP (DT The) (NN dog)) (VP (VBD sat) (PP (IN on) (NP (DT the) (NN mat)))))
chunks: [NP The dog] [VP sat] [PP on] [NP the mat]
```

The PP chunk holds only the preposition, because chunks may not contain other chunks.

## Features for a learned chunker

To decide the tag of the word `red` in "ate a red apple":

| Feature | Value |
|---|---|
| word | red |
| POS, previous POS, next POS | JJ, DT, NN |
| previous chunk tag | B-NP |

With previous tag B-NP and POS JJ followed by NN, the model predicts I-NP. A sequence model must also respect the scheme: I-VP can never follow B-NP.

## Common mistakes

- Making chunks overlap or nest, such as putting a PP inside an NP.
- Using I- at the start of a chunk in the IOB2 scheme.
- Scoring chunking by token accuracy only.

## Exam notes

**Memorise**

- IOB scheme, NP regex pattern, precision and recall on chunks.

**Likely questions**

1. *Chunk a sentence using regular expression rules.* Tag it, apply each pattern, bracket the chunks.
2. *Why shallow parsing instead of full parsing?* Faster, more robust, enough for extraction.
3. *Give IOB tags for a sentence.* As in the table.
