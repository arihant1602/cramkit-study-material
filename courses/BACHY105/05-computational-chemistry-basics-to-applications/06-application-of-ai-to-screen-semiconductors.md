---
title: "Application of AI to Screen Semiconductors"
summary: "The machine learning screening workflow for new semiconductors: data, descriptors, models, validation, a small runnable example and limits."
---

# Application of AI to Screen Semiconductors

There are far more possible compounds than can be synthesised or even computed with DFT. **Machine learning (ML)** learns the link between composition or structure and a property from known examples, then ranks new candidates in seconds.

---

## 1. The workflow

```mermaid
flowchart TD
    A["Define target: e.g. band gap 1.1 to 1.7 eV, stable, non toxic"] --> B["Collect data: DFT databases and experiments"]
    B --> C["Describe materials as numbers (descriptors or graphs)"]
    C --> D["Train and validate model"]
    D --> E["Predict for many new candidates"]
    E --> F["Filter: stability, toxicity, cost"]
    F --> G["Check the best by DFT"]
    G --> H["Synthesise and measure"]
    H -->|"feed results back"| B
```

The last arrow is **active learning**: the model chooses what to compute or make next.

---

## 2. Each step

### Data

Databases: Materials Project, OQMD, AFLOW, NOMAD. Most entries are DFT results. Note that common GGA functionals (PBE) **underestimate band gaps**, often by 30 to 50%, so a model trained on them inherits the error.

### Descriptors

| Type | Examples |
| :--- | :--- |
| Elemental | electronegativity difference, atomic radius, period, valence electrons |
| Structural | bond lengths, coordination, density, space group |
| Graph | atoms as nodes, bonds as edges (crystal graph neural networks such as CGCNN, MEGNet) |

A good descriptor is cheap to get for an unseen compound.

### Models

| Model | Note |
| :--- | :--- |
| Linear, ridge regression | simple, interpretable baseline |
| Random forest, gradient boosting | strong on small tabular data |
| Gaussian process | gives uncertainty, useful for active learning |
| Neural and graph networks | best with large data |
| Generative models | propose new structures |

- **Regression** predicts a number (the gap). **Classification** predicts a class (metal or non-metal).

### Validation

Split into training and test data, or use **cross validation**. Report mean absolute error (MAE) and $R^2$. Test error, not training error, matters.

---

## 3. Screening criteria for a solar absorber

| Property | Wanted |
| :--- | :--- |
| Band gap | about 1.1 to 1.5 eV (single junction) |
| Gap type | direct preferred (thin films) |
| Stability | low energy above the convex hull |
| Carriers | small effective masses, high mobility |
| Practicality | abundant, non toxic |

---

## 4. Toy example that runs

Data: 21 binary semiconductors with approximate room temperature experimental gaps. Two descriptors: mean period of the two elements (bigger atoms, weaker bonds) and electronegativity difference (more ionic, larger gap).

```python
import numpy as np
from sklearn.linear_model import LinearRegression
from sklearn.model_selection import LeaveOneOut, cross_val_predict

en = {"C":2.55,"Si":1.90,"Ge":2.01,"Al":1.61,"Ga":1.81,"In":1.78,"N":3.04,"P":2.19,
      "As":2.18,"Sb":2.05,"Zn":1.65,"Cd":1.69,"O":3.44,"S":2.58,"Se":2.55,"Te":2.10}
period = {"C":2,"N":2,"O":2,"Al":3,"Si":3,"P":3,"S":3,"Zn":4,"Ga":4,"Ge":4,
          "As":4,"Se":4,"Cd":5,"In":5,"Sb":5,"Te":5}

data = [("C","C",5.47),("Si","Si",1.12),("Ge","Ge",0.66),("Si","C",2.36),
        ("Al","N",6.2),("Al","P",2.45),("Al","As",2.16),("Al","Sb",1.6),
        ("Ga","N",3.4),("Ga","P",2.26),("Ga","As",1.42),("Ga","Sb",0.73),
        ("In","P",1.34),("In","As",0.36),("In","Sb",0.17),("Zn","O",3.37),
        ("Zn","S",3.6),("Zn","Se",2.7),("Zn","Te",2.26),("Cd","S",2.42),("Cd","Te",1.5)]

def feats(a, b):
    return [(period[a] + period[b]) / 2, abs(en[a] - en[b])]

X = np.array([feats(a, b) for a, b, _ in data])
y = np.array([g for _, _, g in data])

pred = cross_val_predict(LinearRegression(), X, y, cv=LeaveOneOut())
model = LinearRegression().fit(X, y)
mae = np.mean(np.abs(pred - y))
r2 = 1 - np.sum((y - pred)**2) / np.sum((y - y.mean())**2)
print(f"gap = {model.intercept_:.2f} {model.coef_[0]:+.2f}*period {model.coef_[1]:+.2f}*dEN")
print(f"leave one out: MAE = {mae:.2f} eV, R2 = {r2:.2f}")

print("screen (compound, predicted, measured):")
for a, b, known in [("Cd", "Se", 1.74), ("In", "N", 0.7), ("Ga", "Se", None)]:
    g = model.predict([feats(a, b)])[0]
    flag = "candidate" if 1.0 <= g <= 1.8 else "reject"
    print(f"  {a}{b}: {g:.2f} eV, measured {known}, {flag}")
```

```text
gap = 5.92 -1.19*period +1.18*dEN
leave one out: MAE = 0.87 eV, R2 = 0.36
screen (compound, predicted, measured):
  CdSe: 1.60 eV, measured 1.74, candidate
  InN: 3.25 eV, measured 0.7, reject
  GaSe: 2.05 eV, measured None, reject
```

Reading it:

- The signs make physical sense: heavier atoms lower the gap, ionicity raises it.
- The error is large. It is a **first filter**, not a replacement for DFT or experiment.
- GaSe here only shows the mechanics: it is not a simple tetrahedral 1:1 compound like the training set (it is layered), so the model should not be trusted for it. This is **extrapolation**.

---

## 5. Benefits and limits

| Benefits | Limits |
| :--- | :--- |
| very fast screening of huge spaces | only as good as the data |
| cuts cost of experiments | poor outside the training domain |
| reveals trends through descriptors | hard to interpret for deep models |
| guides which experiment to do next | predicted compounds may be unstable or hard to make |

The same approach screens battery electrodes, catalysts and **drug** molecules (virtual screening).

---

## Judging a model by hand

### Regression

Measured gaps 1.1, 2.3, 3.4 eV; predicted 1.4, 2.0, 3.9 eV.

$$\text{MAE} = \frac{0.3 + 0.3 + 0.5}{3} = 0.37\ \text{eV}$$

### Classification (metal or non-metal)

| | Predicted metal | Predicted non-metal |
| :--- | :---: | :---: |
| **Actual metal** | 40 | 10 |
| **Actual non-metal** | 5 | 45 |

Accuracy $= (40 + 45)/100 = 85\%$. Precision for metals $= 40/45 = 89\%$, recall $= 40/50 = 80\%$.

In the toy run above, InN shows the danger: predicted 3.25 eV against a measured value near 0.7 eV. Two descriptors cannot capture every chemistry, so more features and data are needed.

---

## 6. Common mistakes

- Reporting training error as accuracy.
- Comparing PBE trained predictions directly with experimental gaps.
- Forgetting stability and synthesisability.
- Using a complex model on 20 data points.

---

## Exam notes

**Memorise**

- Workflow: target, data, descriptors, model, validate, screen, verify.
- Two databases, two model types, MAE and cross validation.

**Likely questions**

1. *Why use AI instead of DFT for screening?* Predictions take milliseconds against hours per DFT calculation.
2. *What is a descriptor?* A numerical feature representing a material to the model.
3. *How would you find a new solar absorber?* Predict gaps, keep about 1.1 to 1.5 eV, filter for stability and toxicity, confirm with DFT, then synthesise.
4. *Name one risk.* Overfitting or extrapolating beyond the training data.
