---
title: "Hidden Markov Models for POS Tagging"
summary: "HMM components, the two assumptions, estimating transition and emission tables and scoring a sequence."
---

# Hidden Markov Models for POS Tagging

## The idea in plain language

We see words, but the tags are hidden. An **HMM** imagines that a tag sequence is produced first, one tag depending on the previous one, and each tag then emits a word. Tagging means finding the tag sequence most likely to have produced the words.

## Components

| Symbol | Name |
|---|---|
| $Q = q_1 \ldots q_N$ | hidden states (tags) |
| $A = [a_{ij}]$ | transition probabilities $P(t_j \mid t_i)$ |
| $O = o_1 \ldots o_T$ | observations (words) |
| $B = b_i(o_t)$ | emission probabilities $P(w \mid t)$ |
| $\pi$ | initial probabilities, often written $P(t \mid \text{<s>})$ |

## Model

$$\hat{t}_{1:n} = \arg\max_{t_{1:n}} P(t_{1:n} \mid w_{1:n}) = \arg\max_{t_{1:n}} P(w_{1:n} \mid t_{1:n}) \, P(t_{1:n})$$

The denominator $P(w_{1:n})$ is the same for every tag sequence, so it is dropped. Two assumptions make it computable:

1. **Markov assumption:** $P(t_i \mid t_{1:i-1}) \approx P(t_i \mid t_{i-1})$
2. **Output independence:** $P(w_i \mid \text{everything}) \approx P(w_i \mid t_i)$

$$\hat{t}_{1:n} \approx \arg\max_{t_{1:n}} \prod_{i=1}^{n} P(w_i \mid t_i)\, P(t_i \mid t_{i-1})$$

## Estimation by counting

$$P(t_i \mid t_{i-1}) = \frac{C(t_{i-1}, t_i)}{C(t_{i-1})} \qquad P(w_i \mid t_i) = \frac{C(t_i, w_i)}{C(t_i)}$$

## Worked example: build both tables

Tags: N (noun or pronoun), M (modal), V (verb), D (determiner).

```text
<s> dogs/N can/M run/V </s>
<s> the/D can/N will/M rust/V </s>
<s> we/N can/M fish/V </s>
<s> the/D fish/N can/M swim/V </s>
<s> we/N fish/V the/D can/N </s>
```

Tag counts: N 6, M 4, V 5, D 3, `<s>` 5.

**Transition table** $P(\text{column} \mid \text{row})$

| | N | M | V | D | `</s>` |
|---|---|---|---|---|---|
| `<s>` | 3/5 | 0 | 0 | 2/5 | 0 |
| N | 0 | 4/6 | 1/6 | 0 | 1/6 |
| M | 0 | 0 | 4/4 | 0 | 0 |
| V | 0 | 0 | 0 | 1/5 | 4/5 |
| D | 3/3 | 0 | 0 | 0 | 0 |

Each row sums to 1.

**Emission table**

| Word | N | M | V | D |
|---|---|---|---|---|
| dogs | 1/6 | 0 | 0 | 0 |
| can | 2/6 | 3/4 | 0 | 0 |
| will | 0 | 1/4 | 0 | 0 |
| we | 2/6 | 0 | 0 | 0 |
| fish | 1/6 | 0 | 2/5 | 0 |
| run, rust, swim | 0 | 0 | 1/5 each | 0 |
| the | 0 | 0 | 0 | 3/3 |

## Scoring a candidate sequence

Sentence: "we can swim", tags N M V.

$$P = P(N \mid \text{<s>}) P(we \mid N) \cdot P(M \mid N) P(can \mid M) \cdot P(V \mid M) P(swim \mid V) \cdot P(\text{</s>} \mid V)$$

$$= \frac35 \cdot \frac26 \cdot \frac46 \cdot \frac34 \cdot \frac44 \cdot \frac15 \cdot \frac45 = 0.016$$

With `can` tagged N instead, $P(N \mid N) = 0$, so that sequence scores 0.

## Unknown words and zero counts

- Add-one or add-$k$ smoothing on both tables.
- Guess the emission of unknown words from suffixes and capitalisation.

## The three HMM problems

| Problem | Question | Algorithm |
|---|---|---|
| Likelihood | How probable are the observations? | Forward |
| Decoding | Which state sequence is most likely? | Viterbi |
| Learning | What are $A$ and $B$ from unlabelled data? | Forward-backward (Baum-Welch) |

Trying all tag sequences costs $N^T$. Viterbi costs $O(N^2 T)$.

## Common mistakes

- Using $P(t \mid w)$ in place of the emission $P(w \mid t)$.
- Dividing emission counts by the word count instead of the tag count.
- Forgetting the start (and, if used, end) transitions.

## Exam notes

**Memorise**

- The two assumptions and the two counting formulas.
- Forward, Viterbi, Baum-Welch.

**Likely questions**

1. *Build transition and emission tables from a tagged corpus.* Count tag pairs and tag-word pairs, divide by tag counts.
2. *Why is it "hidden"?* States (tags) are not observed, only words.
3. *Compute the probability of a given tagging.* Multiply transition and emission terms position by position.
