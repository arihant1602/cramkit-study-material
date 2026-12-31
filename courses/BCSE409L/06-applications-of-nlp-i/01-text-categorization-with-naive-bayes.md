---
title: "Text Categorization and Naive Bayes"
summary: "Classification setup, multinomial and binary Naive Bayes with smoothing, a categorical example and metrics."
---

# Text Categorization and Naive Bayes

## The idea in plain language

**Text categorization** assigns a document to one of a fixed set of classes: spam or not, sport or politics, positive or negative.

## Naive Bayes

$$\hat{c} = \arg\max_c P(c \mid d) = \arg\max_c P(c) \prod_{i} P(w_i \mid c)$$

It is "naive" because it assumes words are independent given the class (and ignores their positions).

$$P(c) = \frac{N_c}{N_{doc}} \qquad P(w \mid c) = \frac{count(w,c) + 1}{\sum_{w'} count(w',c) + \vert V \vert}$$

Words not in the training vocabulary are ignored at test time.

## Worked example

| Class | Training document |
|---|---|
| + | great food and friendly staff |
| + | loved the tasty food |
| + | great value great service |
| - | cold food and rude staff |
| - | slow service and bland food |

$P(+) = 3/5$, $P(-) = 2/5$, $\vert V \vert = 14$. Positive class has 13 tokens, negative 10.

Test: "great food but slow staff". `but` is unknown and dropped.

| Word | count + | $P(w \mid +)$ | count - | $P(w \mid -)$ |
|---|---|---|---|---|
| great | 3 | 4/27 = 0.148 | 0 | 1/24 = 0.042 |
| food | 2 | 3/27 = 0.111 | 2 | 3/24 = 0.125 |
| slow | 0 | 1/27 = 0.037 | 1 | 2/24 = 0.083 |
| staff | 1 | 2/27 = 0.074 | 1 | 2/24 = 0.083 |

- Positive: $0.6 \times 0.148 \times 0.111 \times 0.037 \times 0.074 = 2.71 \times 10^{-5}$
- Negative: $0.4 \times 0.042 \times 0.125 \times 0.083 \times 0.083 = 1.45 \times 10^{-5}$

Prediction: **positive**. Note that "but" mattered to a human: the complaint follows it, and a bag of words model misses that.

## Binary Naive Bayes

Count each word at most once per document. For sentiment, presence often matters more than frequency. Here the positive class then has 12 tokens, and the scores are $2.36 \times 10^{-5}$ versus $1.45 \times 10^{-5}$: still positive.

## Categorical features (tabular data)

The same rule works on attributes. Predict whether to play, from weather and wind:

| Weather | Wind | Play |
|---|---|---|
| sunny | weak | yes |
| sunny | strong | no |
| rainy | weak | yes |
| rainy | strong | no |
| sunny | weak | yes |

For Weather = sunny: $P(yes) P(sunny \mid yes) = \frac35 \cdot \frac23 = 0.4$ and $P(no) P(sunny \mid no) = \frac25 \cdot \frac12 = 0.2$. Normalising, $P(yes \mid sunny) = 0.667$: predict **yes**.

## Other classifiers

| Method | Note |
|---|---|
| Logistic regression | discriminative, handles correlated features |
| SVM | strong with TF-IDF features |
| CNN, RNN | learn features from word sequences |
| Fine tuned BERT | usually most accurate |

## Evaluation

| | Gold positive | Gold negative |
|---|---|---|
| Predicted positive | TP | FP |
| Predicted negative | FN | TN |

$$P = \frac{TP}{TP+FP} \quad R = \frac{TP}{TP+FN} \quad F_1 = \frac{2PR}{P+R} \quad Acc = \frac{TP+TN}{\text{all}}$$

Example: TP 40, FP 10, FN 20 gives $P = 0.8$, $R = 0.667$, $F_1 = 0.727$. With several classes, **macro** averaging treats classes equally and **micro** averaging treats decisions equally. Accuracy misleads on imbalanced data. Use $k$-fold cross validation on small data.

## Common mistakes

- No smoothing, so one unseen word gives zero.
- Forgetting the prior.
- Multiplying many probabilities without logs in code.

## Exam notes

**Memorise**

- NB rule, smoothed likelihood, P, R, F1.

**Likely questions**

1. *Classify a test sentence with Naive Bayes.* Priors, likelihood table, product, compare.
2. *Why "naive"?* Independence assumption.
3. *When is accuracy a poor measure?* With imbalanced classes.
