---
title: "Hyperparameter Tuning: Grid and Random Search"
summary: "Hyperparameters, proper validation, nested cross-validation and why random search often wins."
---

# Hyperparameter Tuning: Grid and Random Search

**Parameters** (weights) are learned from data. **Hyperparameters** (learning rate, tree depth, $C$, $k$) are set before training. Tuning means finding good ones.

## 1. Setup

1. Define the search space and a metric.
2. For each candidate, train and score on **validation** data or by cross-validation.
3. Pick the best, retrain on all training data.
4. Report once on the **test** set.

```mermaid
flowchart LR
  A["Candidate"] --> B["Cross-validate"]
  B --> C["Record score"]
  C --> A
  C --> D["Best candidate"]
  D --> E["Refit and test once"]
```

## 2. Grid search

Try every combination. With values $C \in \{0.1,1,10\}$, $\gamma \in\{0.01,0.1,1\}$ and 5-fold CV: $3\times3 = 9$ candidates, $45$ fits. Cost grows exponentially with the number of hyperparameters.

## 3. Random search

Sample candidates from distributions, for a fixed budget. If only one of two hyperparameters matters, 9 grid points test just **3** values of it, but 9 random points test **9**.

Sample scale parameters **log-uniformly**: $\eta = 10^{u}$, $u\sim U(-5,-1)$.

**Chance of hitting the top 5 percent** of the space in $n$ independent trials: $1 - 0.95^n$. For $n = 60$ this is $0.954$.

| $n$ | 10 | 30 | 60 |
|---|---|---|---|
| Probability | 0.401 | 0.785 | 0.954 |

## 4. Worked example

Scores from 3-fold CV:

| $k$ (KNN) | folds | mean |
|---|---|---|
| 1 | 0.90, 0.86, 0.88 | 0.880 |
| 5 | 0.92, 0.90, 0.91 | 0.910 |
| 15 | 0.89, 0.91, 0.87 | 0.890 |

Choose $k=5$.

```python
from scipy.stats import loguniform
from sklearn.datasets import load_breast_cancer
from sklearn.model_selection import GridSearchCV, RandomizedSearchCV, cross_val_score
from sklearn.pipeline import make_pipeline
from sklearn.preprocessing import StandardScaler
from sklearn.svm import SVC

print([round(1 - 0.95 ** n, 3) for n in (10, 30, 60)])
X, y = load_breast_cancer(return_X_y=True)
pipe = make_pipeline(StandardScaler(), SVC())
grid = GridSearchCV(pipe, {"svc__C": [0.1, 1, 10],
                           "svc__gamma": [0.01, 0.1, 1]}, cv=5).fit(X, y)
rand = RandomizedSearchCV(pipe, {"svc__C": loguniform(1e-2, 1e2),
                                 "svc__gamma": loguniform(1e-4, 1)},
                          n_iter=9, cv=5, random_state=0).fit(X, y)
for name, s in [("grid", grid), ("random", rand)]:
    print(name, round(s.best_score_, 3))
print("nested:", round(cross_val_score(grid, X, y, cv=5).mean(), 3))
```

Output:

```text
[0.401, 0.785, 0.954]
grid 0.979
random 0.979
nested: 0.979
```

## 5. Nested cross-validation

The best cross-validation score is **optimistic**, because we picked it for being high. Nested CV puts the search inside an outer loop for an honest estimate.

## 6. Beyond

| Method | Idea |
|---|---|
| Successive halving, Hyperband | give many candidates a small budget, keep the best |
| Bayesian optimisation | model the score and choose the next candidate cleverly |
| Early stopping | tune the number of rounds on the fly |

## 7. Successive halving by numbers

Start with 27 candidates on 1 unit of budget each, keep the best third and triple their budget.

| Round | Candidates | Budget each | Cost |
|---|---|---|---|
| 1 | 27 | 1 | 27 |
| 2 | 9 | 3 | 27 |
| 3 | 3 | 9 | 27 |
| 4 | 1 | 27 | 27 |

Total 108 units, against $27 \times 27 = 729$ for training every candidate fully. The risk is dropping a slow starter early. **Hyperband** runs several such schedules with different starting budgets to hedge this.

## Common mistakes

- Tuning on the test set.
- Preprocessing outside the pipeline.
- Uniform sampling of a learning rate.
- A best value at the edge of the grid without widening it.

## Exam notes

**Memorise:** $1-(1-p)^n$, grid cost.

**Likely questions**

1. **Why can random beat grid?** More distinct values of the important parameters.
2. **Parameter vs hyperparameter?** Learned against chosen.
3. **Fits for 4 values each of 3 hyperparameters with 5 folds?** $64\times5 = 320$.
4. **Why nested CV?** To avoid selection bias.
