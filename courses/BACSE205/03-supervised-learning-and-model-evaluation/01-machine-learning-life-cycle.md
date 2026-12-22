---
title: "Machine Learning Life Cycle"
summary: "The stages from problem framing to monitoring, data splits, leakage, cross validation and a small end to end pipeline."
---

# Machine Learning Life Cycle

The **life cycle** is the loop that turns a real problem into a model that is used and kept healthy. Most of the effort is usually in the data, not the algorithm.

```mermaid
flowchart TD
    A["1 Problem framing"] --> B["2 Data collection"]
    B --> C["3 Data preparation"]
    C --> D["4 Exploratory analysis"]
    D --> E["5 Feature engineering"]
    E --> F["6 Model training"]
    F --> G["7 Evaluation"]
    G -->|not good enough| C
    G -->|good| H["8 Deployment"]
    H --> I["9 Monitoring"]
    I -->|drift| B
```

---

## 1. The Stages

| Stage | What you do | Typical mistake |
| :--- | :--- | :--- |
| Framing | Decide the target, the metric and the baseline | Optimising a metric nobody cares about |
| Collection | Gather representative data with labels | Data that does not look like real use |
| Preparation | Handle missing values, duplicates, outliers, types | Cleaning using test data |
| Exploration | Plot distributions and relationships | Skipping it |
| Feature engineering | Scale, encode, create and select features | Leakage |
| Training | Fit candidates and tune hyperparameters | Tuning on the test set |
| Evaluation | Measure on unseen data, check errors by group | Reporting training accuracy |
| Deployment | Serve predictions | Different preprocessing from training |
| Monitoring | Watch inputs and performance, retrain | Assuming the world stays the same |

**Parameter versus hyperparameter:** parameters are learned (weights); hyperparameters are set before training (learning rate, tree depth, $k$).

---

## 2. Data Preparation

| Task | Methods |
| :--- | :--- |
| Missing values | Drop, fill with mean, median or mode, or model them |
| Categories | One-hot for unordered; integer codes for ordered |
| Scaling | Standardise or min-max |
| Imbalance | Class weights, resampling on training data only |

$$\text{standardise: } z = \frac{x - \mu}{\sigma} \qquad \text{min-max: } x' = \frac{x - x_{min}}{x_{max} - x_{min}}$$

Scaling matters for gradient descent, KNN, SVM, PCA and K-means. Trees do not need it.

---

## 3. Splitting the Data

| Split | Purpose | Typical share |
| :--- | :--- | :---: |
| Training | Fit parameters | 60 to 80% |
| Validation | Choose hyperparameters and model | 10 to 20% |
| Test | Final, one-time estimate | 10 to 20% |

- **Stratified** split keeps class proportions.
- For time series, split **by time**, never at random.

### K-fold cross-validation

Cut the training data into $K$ folds. Train on $K-1$, validate on the remaining one, repeat $K$ times and average.

```mermaid
flowchart LR
    D["Training data in 5 folds"] --> R1["Run 1: validate fold 1"]
    D --> R2["Run 2: validate fold 2"]
    D --> R3["Run 3: validate fold 3"]
    D --> R4["Run 4: validate fold 4"]
    D --> R5["Run 5: validate fold 5"]
    R1 --> M["Average score"]
    R2 --> M
    R3 --> M
    R4 --> M
    R5 --> M
```

- $K = n$ is **leave-one-out**: nearly unbiased, expensive.

---

## 4. Data Leakage

**Leakage** is information from outside the training data reaching the model, giving scores that will not hold in real use.

- Fitting a scaler on the whole data set before splitting.
- A feature that is recorded **after** the outcome (discharge medicine to predict the disease).
- The same person in both train and test.

**Fix:** split first, and put all preprocessing inside a pipeline fitted on training data only.

---

## 5. Worked Example 1: Scaling by Hand

Ages 20, 30, 40, 50, 60.

- Mean $= 40$. Variance $= (400+100+0+100+400)/5 = 200$, so $\sigma = 14.14$.
- $z(60) = 20 / 14.14 = 1.414$.
- Min-max of 30: $(30-20)/40 = 0.25$.

## 6. Worked Example 2: An End to End Pipeline

Synthetic data, stratified split, scaler and model together, compared with a baseline.

```python
import numpy as np
from sklearn.datasets import make_classification
from sklearn.model_selection import train_test_split
from sklearn.pipeline import make_pipeline
from sklearn.preprocessing import StandardScaler
from sklearn.linear_model import LogisticRegression

X, y = make_classification(n_samples=300, n_features=4, n_informative=3,
                           n_redundant=0, random_state=0)
X_tr, X_te, y_tr, y_te = train_test_split(X, y, test_size=0.25, stratify=y, random_state=0)
model = make_pipeline(StandardScaler(), LogisticRegression())   # scaler fits on train only
model.fit(X_tr, y_tr)
print("train size", len(y_tr), "test size", len(y_te))
print(f"train accuracy {model.score(X_tr, y_tr):.3f}")
print(f"test accuracy  {model.score(X_te, y_te):.3f}")
print(f"majority-class baseline {max(np.mean(y_te), 1 - np.mean(y_te)):.3f}")
```

Output:

```text
train size 225 test size 75
train accuracy 0.689
test accuracy  0.773
majority-class baseline 0.507
```

- The baseline (always predict the larger class) scores about 0.51, so 0.77 is real learning.
- Test accuracy above training accuracy here is chance on a small test set; do not read it as "better than training".

## 7. Framing Example

| Question | Answer for a house price project |
| :--- | :--- |
| Type | Supervised regression |
| Target | Sale price |
| Features | Size, bedrooms, location score |
| Metric | RMSE in the same currency |
| Baseline | Predict the mean training price |
| Retrain when | Errors on recent sales grow |

**Drift:** *data drift* means input distribution changes; *concept drift* means the relation between inputs and target changes.

## 8. Common Mistakes

- Looking at the test set repeatedly while tuning.
- Oversampling before splitting, which copies rows into the test set.
- No baseline.
- Accuracy on a 99:1 imbalanced problem.

## Exam notes

**Memorise**

- The stages in order.
- Train, validation, test roles.
- Leakage and drift definitions.

**Likely questions**

1. **Why a separate test set?** To estimate performance on unseen data without selection bias.
2. **Standardisation versus min-max?** Zero mean and unit variance versus a fixed range; min-max is sensitive to outliers.
3. **Explain K-fold cross-validation.** Rotate the validation fold and average.
4. **Give an example of leakage.** Scaling before splitting.
