---
title: "Machine Learning and Learning Paradigms"
summary: "What learning from data means, and how supervised, unsupervised, semi-supervised, self-supervised and reinforcement learning differ."
---

# Machine Learning and Learning Paradigms

A normal program follows rules that a person wrote. A **machine learning** program is given data and works out the rule itself. We use it when the rule is hard to write (recognising a face), changes over time (spam), or must be fitted to each user (recommendations).

## 1. Definition

Tom Mitchell's definition is the standard one: a program learns from **experience** $E$ with respect to a **task** $T$ and a **performance measure** $P$ if its performance on $T$, measured by $P$, improves with $E$.

| Problem | Task $T$ | Performance $P$ | Experience $E$ |
|---|---|---|---|
| Spam filter | label a mail spam or not | fraction labelled correctly | mails already labelled by users |
| House pricing | predict a price | mean squared error | past sales |
| Game agent | choose a move | win rate | games played against itself |

In symbols, we have inputs $x \in X$, possibly targets $y \in Y$, an unknown distribution $D$ that generates the data, and a set of candidate functions $H$ called the **hypothesis space**. Learning means using a sample to pick $h \in H$ that does well on **new** data from $D$. Doing well on new data is called **generalisation**; doing well only on the training sample is memorisation.

## 2. The learning pipeline

```mermaid
flowchart LR
  A["Collect data"] --> B["Clean and split"]
  B --> C["Choose hypothesis space"]
  C --> D["Fit on training set"]
  D --> E["Tune on validation set"]
  E --> F["Report on test set once"]
  F --> G["Deploy and monitor"]
  G --> A
```

## 3. The paradigms

| Paradigm | What the data looks like | Goal | Examples of methods |
|---|---|---|---|
| Supervised | pairs $(x, y)$ | predict $y$ for a new $x$ | regression, logistic regression, SVM, trees |
| Unsupervised | only $x$ | find structure | k-means, DBSCAN, PCA |
| Semi-supervised | few $(x, y)$, many $x$ | use the unlabelled data to help | self-training, label propagation |
| Self-supervised | only $x$; labels are manufactured from $x$ | learn a reusable representation | SimCLR, masked word prediction |
| Reinforcement | states, actions, rewards over time | learn a policy with high long-term reward | Q-learning, policy gradient |

**Supervised** learning splits into **classification** ($y$ is a category) and **regression** ($y$ is a number).

**Reinforcement** learning differs in two ways. The learner is told how good its action was, not what the right action was. And its actions change which data it sees next, so it must balance **exploration** (try something new) with **exploitation** (use what already works).

### Other ways to classify learners

| Split | First kind | Second kind |
|---|---|---|
| How data arrives | **Batch**: train once on the whole set | **Online**: update after each example |
| What is modelled | **Discriminative**: $P(y \mid x)$ or a boundary | **Generative**: $P(x, y)$, can create samples |
| Model size | **Parametric**: fixed number of parameters | **Non-parametric**: grows with the data (KNN) |
| When work happens | **Eager**: builds a model while training | **Lazy**: waits until a query arrives |
| Who picks the examples | **Passive** learning | **Active** learning: the learner asks for labels |

**Transfer learning** reuses a model trained on one task as the starting point for another.

## 4. Worked example: the same numbers, three paradigms

Hours studied by six students: $1, 2, 3, 7, 8, 9$.

### Supervised

Suppose we also know the labels: the first three failed, the last three passed. A threshold classifier "pass if hours $> t$" puts $t$ midway between the closest opposite examples:

$$t = \frac{3 + 7}{2} = 5$$

A new student with 6 hours is predicted to **pass**.

### Unsupervised

Now there are no labels. Run 2-means starting with centres $c_1 = 1$, $c_2 = 2$.

1. Assign each point to the nearer centre. Cluster 1 is $\{1\}$, cluster 2 is $\{2, 3, 7, 8, 9\}$.
2. New centres: $c_1 = 1$, $c_2 = (2+3+7+8+9)/5 = 29/5 = 5.8$.
3. The midpoint is now $(1 + 5.8)/2 = 3.4$. Cluster 1 is $\{1,2,3\}$, cluster 2 is $\{7,8,9\}$.
4. New centres: $c_1 = 2$, $c_2 = 8$. The next assignment is unchanged, so stop.

The algorithm finds two groups, but it cannot say which group "passed". Naming clusters needs outside knowledge.

### Reinforcement

A study app can show one kind of reminder and observes reward 1 if the student opens it, else 0. It keeps a running average $Q$ with the incremental rule

$$Q_n = Q_{n-1} + \frac{1}{n}(r_n - Q_{n-1}), \qquad Q_0 = 0$$

With rewards $1, 0, 1, 1$:

| $n$ | $r_n$ | Calculation | $Q_n$ |
|---|---|---|---|
| 1 | 1 | $0 + (1 - 0)/1$ | 1.000 |
| 2 | 0 | $1 + (0 - 1)/2$ | 0.500 |
| 3 | 1 | $0.5 + (1 - 0.5)/3$ | 0.667 |
| 4 | 1 | $0.667 + (1 - 0.667)/4$ | 0.750 |

```python
x = [1, 2, 3, 7, 8, 9]
c1, c2 = 1.0, 2.0
while True:
    a = [p for p in x if abs(p - c1) <= abs(p - c2)]
    b = [p for p in x if p not in a]
    new = (sum(a) / len(a), sum(b) / len(b))
    if new == (c1, c2):
        break
    c1, c2 = new
    print("centres", c1, c2)

q = 0.0
for n, r in enumerate([1, 0, 1, 1], 1):
    q += (r - q) / n
    print(f"n={n} Q={q:.3f}")
```

Output:

```text
centres 1.0 5.8
centres 2.0 8.0
n=1 Q=1.000
n=2 Q=0.500
n=3 Q=0.667
n=4 Q=0.750
```

## 5. Challenges

- **Data:** too little, unrepresentative, noisy or with missing values.
- **Overfitting:** the model follows noise. **Underfitting:** it is too simple.
- **Data leakage:** information from the test set sneaks into training, giving a false good score.
- **Distribution shift:** the world changes after deployment.

## Common mistakes

- Calling clustering "classification". Classification uses known classes; clustering discovers groups.
- Calling self-supervised learning the same as unsupervised. It uses only unlabelled data, but trains with a supervised-style objective on labels it creates itself.
- Saying reinforcement learning is supervised because there is feedback. A reward scores an action; it does not give the correct one.
- Reporting the score on training data as the quality of the model.

## Exam notes

**Memorise:** Mitchell's $T, P, E$ definition and the five-paradigm table.

**Likely questions**

1. **Define a well-posed learning problem for handwriting recognition.** $T$: classify character images. $P$: percentage classified correctly. $E$: a set of labelled images.
2. **Supervised vs unsupervised?** Labelled pairs and prediction, against unlabelled inputs and structure discovery.
3. **What is semi-supervised learning useful for?** When labels are expensive but raw data is cheap, such as medical images.
4. **Why is exploration needed in reinforcement learning?** Without trying other actions the agent can never learn that they are better.
5. **Parametric vs non-parametric?** A fixed parameter count, against complexity that grows with the data.
