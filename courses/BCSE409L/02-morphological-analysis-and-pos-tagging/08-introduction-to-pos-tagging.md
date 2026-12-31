---
title: "Introduction to POS Tagging"
summary: "Parts of speech, tagsets, tagging approaches and a maximum entropy tagger."
---

# Introduction to POS Tagging

## The idea in plain language

**Part of speech (POS) tagging** labels each word with its grammatical class: noun, verb, adjective and so on. The same word may take different tags in different places, so the tagger has to use context.

```text
Book/VB that/DT flight/NN
Read/VB that/DT book/NN
```

## Word classes

| Class | Members | Examples |
|---|---|---|
| Open (new words keep arriving) | nouns, verbs, adjectives, adverbs | phone, google, green, fast |
| Closed (small fixed sets) | determiners, pronouns, prepositions, conjunctions, auxiliaries, particles | the, she, on, and, will |

## Penn Treebank tags you should know

| Tag | Meaning | Tag | Meaning |
|---|---|---|---|
| NN | singular noun | VB | verb base form |
| NNS | plural noun | VBD | past tense |
| NNP | proper noun | VBG | gerund or present participle |
| DT | determiner | VBN | past participle |
| JJ | adjective | VBZ | 3rd person singular present |
| RB | adverb | MD | modal |
| IN | preposition | PRP | personal pronoun |
| CC | coordinating conjunction | TO | to |

## Why it is hard

Most word **types** have only one tag, but the ambiguous ones are very common words, so many **tokens** in running text are ambiguous. `back` can be a noun, verb, adjective, adverb or particle.

## Approaches

| Approach | Idea | Note |
|---|---|---|
| Rule based | Dictionary gives candidates, hand rules remove some | ENGTWOL |
| Transformation based | Start with the most frequent tag, learn correction rules | Brill tagger |
| Generative statistical | Model $P(\text{words}, \text{tags})$ | HMM |
| Discriminative | Model $P(\text{tags} \mid \text{words})$ | Maximum entropy, CRF |
| Neural | Learned representations | BiLSTM, BERT |

**Baseline:** give each word its most frequent tag from training, and tag unknown words as nouns. On English news this already reaches about 90 percent; good taggers reach about 97 percent.

## Maximum entropy tagging

A **maximum entropy** model is multinomial logistic regression applied word by word:

$$P(t \mid c) = \frac{\exp\left(\sum_i w_{t,i} f_i(c, t)\right)}{\sum_{t'} \exp\left(\sum_i w_{t',i} f_i(c, t')\right)}$$

- $c$ is the context (current word, neighbours, previous tag).
- $f_i$ are feature functions, usually 0 or 1, such as "word ends in -ed" or "previous tag is DT".
- $w$ are learned weights.

The name comes from the principle: among all distributions that agree with the training statistics, choose the one that assumes least, which is the one with maximum entropy.

Used left to right with the previous tag as a feature, it is a **maximum entropy Markov model (MEMM)**, decoded with Viterbi.

### Worked example

Word "the **painted** wall". Active features: `suffix=ed` and `prev=DT`.

| Tag | weight suffix=ed | weight prev=DT | score | $e^{score}$ | probability |
|---|---|---|---|---|---|
| NN | -1.0 | 2.0 | 1.0 | 2.718 | 0.186 |
| VBD | 2.0 | -0.5 | 1.5 | 4.482 | 0.307 |
| JJ | 1.0 | 1.0 | 2.0 | 7.389 | 0.506 |

The sum is $14.589$. The model picks **JJ**, although the suffix alone would suggest a verb.

## Maximum entropy versus HMM

| | HMM | Maximum entropy |
|---|---|---|
| Type | Generative | Discriminative |
| Features | Word given tag, tag given previous tag | Any overlapping features |
| Unknown words | Poor without extra models | Good, using suffixes and capitals |
| Training | Counting | Iterative optimisation |

A weakness of MEMMs is **label bias**: because probabilities are normalised at each step, a state with few successors can pass on its score while nearly ignoring the word. CRFs normalise over whole sequences to avoid this.

## Evaluation

Accuracy = correct tags / total tags. A **confusion matrix** shows frequent errors such as NN versus JJ, or VBD versus VBN.

## Common mistakes

- Tagging from the word alone and ignoring context.
- Confusing VBD ("I walked") with VBN ("I have walked").
- Reporting accuracy without comparing to the baseline.

## Exam notes

**Memorise**

- Open versus closed classes, common Penn tags.
- Maximum entropy formula.

**Likely questions**

1. *Tag "The old man the boats."* The/DT old/NNS man/VBP the/DT boats/NNS: `old` is a plural noun (old people) and `man` is the verb.
2. *Advantages of maximum entropy over HMM?* Arbitrary overlapping features and better unknown word handling.
3. *What is the most frequent tag baseline?* Each word gets its commonest training tag.
