---
title: "Naive Bayes"
summary: "Bayes' rule with conditional independence; Gaussian, Multinomial and Bernoulli variants; and a spam detection lab."
---

# Naive Bayes

Naive Bayes asks: under which class is this input most probable? It makes one bold simplification: **features are independent once the class is known**.

## 1. Derivation

Bayes' rule:

$$P(c\mid x) = \frac{P(c)\,P(x\mid c)}{P(x)}$$

The naive assumption $P(x\mid c) = \prod_j P(x_j\mid c)$ and the fact that $P(x)$ is the same for all classes give

$$\hat c = \arg\max_c \Big[\ln P(c) + \sum_j \ln P(x_j\mid c)\Big]$$

Logs prevent numerical underflow.

```mermaid
flowchart TB
  C["Class"] --> X1["feature 1"]
  C --> X2["feature 2"]
  C --> X3["feature 3"]
```

## 2. Variants

| Variant | Features | Likelihood estimate |
|---|---|---|
| **Multinomial** | word counts | $\dfrac{N_{wc}+\alpha}{N_c + \alpha\lvert V\rvert}$ per token |
| **Bernoulli** | word present or absent | $\dfrac{D_{wc}+\alpha}{D_c+2\alpha}$; **absent words also count** |
| **Gaussian** | real values | $\dfrac{1}{\sqrt{2\pi\sigma_{jc}^2}}\exp\!\left(-\dfrac{(x_j-\mu_{jc})^2}{2\sigma_{jc}^2}\right)$ |
| Categorical | discrete values | $\dfrac{N_{v,jc}+\alpha}{N_c+\alpha k_j}$ |

$N_{wc}$: occurrences of word $w$ in class $c$; $N_c$: total tokens in class $c$; $D_{wc}$: documents of class $c$ containing $w$; $D_c$: documents in class $c$; $\lvert V\rvert$: vocabulary size; $k_j$: number of values of feature $j$. $\alpha = 1$ is **Laplace smoothing**; without it one unseen word makes the whole product zero.

## 3. Worked example: text

| Class | Documents |
|---|---|
| spam | "win money now", "win prize" |
| ham | "meet now", "project meet money" |

Vocabulary: win, money, now, prize, meet, project ($\lvert V\rvert = 6$). Priors $0.5$ each. Test: **"win money now"**.

### Multinomial

Spam has 5 tokens (win 2, money 1, now 1, prize 1). Ham has 5 tokens (meet 2, now 1, project 1, money 1). Denominator $5 + 6 = 11$.

- Spam: $\frac{3}{11}\cdot\frac{2}{11}\cdot\frac{2}{11} = \frac{12}{1331}$
- Ham: $\frac{1}{11}\cdot\frac{2}{11}\cdot\frac{2}{11} = \frac{4}{1331}$

Equal priors cancel: $P(\text{spam}\mid x) = 12/16 = 0.75$.

### Bernoulli

Each class has 2 documents; denominator $2 + 2 = 4$.

| Word | present in test | $P(w\mid\text{spam})$ | $P(w\mid \text{ham})$ |
|---|---|---|---|
| win | yes | 3/4 | 1/4 |
| money | yes | 2/4 | 2/4 |
| now | yes | 2/4 | 2/4 |
| prize | no | 2/4 | 1/4 |
| meet | no | 1/4 | 3/4 |
| project | no | 1/4 | 2/4 |

For absent words use $1 - p$:

- Spam: $0.75\times0.5\times0.5\times(1-0.5)(1-0.25)(1-0.25) = 0.052734$
- Ham: $0.25\times0.5\times0.5\times(1-0.25)(1-0.75)(1-0.5) = 0.005859$

$P(\text{spam}\mid x) = 0.052734/0.058594 = 0.90$.

## 4. Worked example: Gaussian

Class 0: $\mu = 2$, $\sigma^2 = 1$. Class 1: $\mu = 5$, $\sigma^2 = 4$. Equal priors, $x = 3$.

- $p(x\mid 0) = 0.39894\, e^{-0.5} = 0.24197$
- $p(x\mid 1) = 0.19947\, e^{-4/8} = 0.12099$

$P(0\mid x) = 0.24197/0.36296 = 0.667$.

```python
from sklearn.feature_extraction.text import CountVectorizer
from sklearn.naive_bayes import MultinomialNB, BernoulliNB
from scipy.stats import norm

docs = ["win money now", "win prize", "meet now", "project meet money"]
y = ["spam", "spam", "ham", "ham"]
cv = CountVectorizer()
X = cv.fit_transform(docs)
t = cv.transform(["win money now"])
for m in (MultinomialNB(), BernoulliNB()):
    m.fit(X, y)
    print(type(m).__name__, round(m.predict_proba(t)[0][1], 4))
a, b = norm.pdf(3, 2, 1), norm.pdf(3, 5, 2)
print(f"gaussian P(class 0) = {a / (a + b):.3f}")
```

Output:

```text
MultinomialNB 0.75
BernoulliNB 0.9
gaussian P(class 0) = 0.667
```

## 5. Why it works despite the assumption

Classification only needs the correct class to get the **largest** score, not an accurate probability. Correlated features are counted twice, so the probabilities are usually **over-confident**. Calibrate them if the number matters. It needs little data, trains in one pass and handles huge vocabularies.

## Lab 2: SMS spam detection

The messages are **synthetic**, built from word lists with overlap. For the UCI SMS Spam Collection, load the tab-separated file with `pd.read_csv(path, sep="\t", names=["label","text"])`.

```python
import numpy as np
from sklearn.dummy import DummyClassifier
from sklearn.feature_extraction.text import CountVectorizer
from sklearn.linear_model import LogisticRegression
from sklearn.metrics import accuracy_score, f1_score
from sklearn.model_selection import train_test_split
from sklearn.naive_bayes import MultinomialNB, BernoulliNB, GaussianNB
from sklearn.pipeline import make_pipeline
from sklearn.preprocessing import FunctionTransformer

rng = np.random.default_rng(2)
common = "you the to is call now today please free time".split()
spam_w = "win prize cash offer claim urgent free call".split()
ham_w = "lunch meeting home tomorrow class notes thanks call".split()

def message(words):
    n = rng.integers(5, 12)
    return " ".join(rng.choice(words) if rng.random() < 0.3
                    else rng.choice(common) for _ in range(n))

X = [message(spam_w) for _ in range(300)] + [message(ham_w) for _ in range(1700)]
y = np.array([1] * 300 + [0] * 1700)
Xtr, Xte, ytr, yte = train_test_split(X, y, stratify=y, random_state=0)

dense = FunctionTransformer(lambda m: m.toarray(), accept_sparse=True)
models = {"majority baseline": [DummyClassifier()],
          "MultinomialNB": [MultinomialNB()],
          "BernoulliNB": [BernoulliNB()],
          "GaussianNB": [dense, GaussianNB()],
          "LogisticRegression": [LogisticRegression(max_iter=1000)]}
for name, steps in models.items():
    p = make_pipeline(CountVectorizer(), *steps).fit(Xtr, ytr).predict(Xte)
    print(f"{name:18s} acc={accuracy_score(yte, p):.3f} "
          f"spam F1={f1_score(yte, p, zero_division=0):.3f}")
```

Output:

```text
majority baseline  acc=0.850 spam F1=0.000
MultinomialNB      acc=0.972 spam F1=0.897
BernoulliNB        acc=0.968 spam F1=0.881
GaussianNB         acc=0.916 spam F1=0.781
LogisticRegression acc=0.972 spam F1=0.897
```

**Reading the result.** The majority baseline reaches 85 percent accuracy with zero spam F1, so F1 is the measure to watch. The count-based variants suit text. GaussianNB assumes bell-shaped features, which sparse counts are not, and needs a dense matrix.

## Common mistakes

- Omitting smoothing.
- Ignoring absent words in Bernoulli NB, or including them in Multinomial NB.
- Fitting the vectoriser on all data before splitting.
- Saying "naive" means the model is simple-minded; it refers to the independence assumption.

## Exam notes

**Memorise:** the decision rule, the three likelihoods, Laplace smoothing.

**Likely questions**

1. **State the assumption.** Conditional independence of features given the class.
2. **Why smoothing?** To avoid zero probabilities.
3. **Multinomial vs Bernoulli?** Counts, against presence and absence.
4. **Is it generative?** Yes: it models $P(c)$ and $P(x\mid c)$.
