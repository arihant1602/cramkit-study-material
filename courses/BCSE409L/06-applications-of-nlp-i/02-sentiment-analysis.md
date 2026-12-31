---
title: "Sentiment Analysis"
summary: "Levels of sentiment, the full pipeline, lexicon and learned methods, negation, aspects and ethics."
---

# Sentiment Analysis

## The idea in plain language

**Sentiment analysis** finds the opinion in text: positive, negative or neutral.

## Levels and types

| Level | Question | Example |
|---|---|---|
| Document | overall opinion of the review | positive |
| Sentence | opinion of each sentence | mixed |
| Aspect based | opinion on each feature | battery negative, screen positive |
| Emotion | which emotion | anger, joy |
| Intensity | how strong | rating 1 to 5 |

## Pipeline

```mermaid
flowchart TD
  A["Collect reviews"] --> B["Clean and normalise"]
  B --> C["Tokenize, lemmatize, keep negations"]
  C --> D["Features: TF-IDF or embeddings"]
  D --> E["Classifier"]
  E --> F["Evaluate on held out data"]
  F --> G["Report and monitor"]
```

| Step | Notes and tools |
|---|---|
| Collection | app stores, surveys, social media; respect terms and privacy |
| Cleaning | remove markup, handle emojis (they carry sentiment) |
| Features | bag of words, TF-IDF, n-grams, embeddings |
| Model | Naive Bayes, logistic regression, LSTM, BERT |
| Tools | NLTK, spaCy, scikit-learn, Hugging Face |
| Metrics | precision, recall, F1, confusion matrix |

## Lexicon based method

Each word has a polarity score. Sum the scores, with rules for negation and intensifiers.

Lexicon: good +2, great +3, bad -2, slow -1. Rule: a negator flips the next sentiment word, `very` multiplies by 1.5.

| Sentence | Calculation | Label |
|---|---|---|
| "very good food" | $1.5 \times 2 = 3$ | positive |
| "not good, slow service" | $-2 + (-1) = -3$ | negative |

## Handling negation in learned models

A common trick adds `NOT_` to every word after a negation until punctuation:

`did not like the taste , but` becomes `did not NOT_like NOT_the NOT_taste , but`.

Do not remove `not` as a stop word.

## Aspect based sentiment

"The phone is light but the battery drains fast."

| Aspect | Opinion words | Polarity |
|---|---|---|
| weight | light | positive |
| battery | drains fast | negative |

A single label would be neutral or mixed and hide both facts. Contextual models such as **BERT** fine tuned on aspect data work well, because `light` is good for weight and the meaning depends on context. TF-IDF and static embeddings treat words separately.

## Challenges

| Challenge | Example |
|---|---|
| Sarcasm | "Great, it broke on day one" |
| Negation scope | "not only good but excellent" |
| Domain dependence | "unpredictable" is good for a film, bad for brakes |
| Comparisons | "better than the old one" |
| Code mixing | "mast movie but climax bekar" |
| Implicit opinion | "I had to restart it five times" |

## Deep learning considerations

| Factor | Effect |
|---|---|
| Feature representation | contextual embeddings capture negation and sense |
| Interpretability | attention maps or methods such as LIME show influential words, only approximately |
| Emotion granularity | finer classes are more useful but harder to label and less accurate |
| Ethics | biased data, privacy, demographic skew, misuse for surveillance |

Social media users are not a random sample, so public opinion estimates from posts can be badly skewed, and bots can inflate one side.

## Logistic regression example

Weights: great 2.0, slow -1.5, not -1.0, food 0.1, bias -0.2. Probability of positive is $\sigma(w \cdot x + b)$.

| Text | $z$ | $P(+)$ |
|---|---|---|
| great food | 1.9 | 0.87 |
| not great slow | -0.7 | 0.33 |

Unlike Naive Bayes, the weights are learned jointly, so correlated words are not counted twice. Note the limit: `not` only subtracts a fixed amount, it does not flip `great`, which is why n-grams or contextual models are used.

## Common mistakes

- Deleting negations and punctuation.
- Testing on data from the same reviewers used in training.
- Reporting only accuracy when most reviews are positive.

## Exam notes

**Memorise**

- Levels, pipeline, challenges, metrics.

**Likely questions**

1. *Design a sentiment system for an airline.* Pipeline, aspects (staff, food, punctuality), model, evaluation.
2. *Lexicon versus machine learning?* No training but rigid, versus needs data but adapts.
3. *Ethical risks?* Bias, privacy, unrepresentative samples.
