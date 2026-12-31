---
title: "Machine Learning in Fog Computing"
summary: "Where to train and infer, ML for security and prediction, lightweight models, and a healthcare numerical example."
---

# Machine Learning in Fog Computing

## The idea in plain language

A fog node can use a **trained model** to make decisions immediately. **Training** is heavy and usually done in the cloud; **inference** (using the model) is light enough for the fog or even the device.

## Workflow

```mermaid
flowchart LR
    D["Sensor data"] --> P["Pre-process and extract features"]
    P --> I["Fog: inference"]
    I --> A["Alert or actuate"]
    P --> U["Upload samples"]
    U --> T["Cloud: train or retrain"]
    T -->|"send updated model"| I
```

**Federated learning** is a variation: nodes train locally and send only model updates, which a server averages, so raw data stays put.

## Common algorithms

| Type | Algorithms | Fog use |
|---|---|---|
| Supervised classification | Logistic regression, decision tree, random forest, SVM, neural network | Detect disease, intrusion |
| Regression | Linear regression | Predict load or temperature |
| Unsupervised | k-means, anomaly detection | Find unusual behaviour |
| Reinforcement | Q-learning | Offloading and scheduling policies |

## ML for security and privacy of IoT

IoT devices are weak targets for spoofing, denial of service, malware and eavesdropping. ML on fog nodes can learn normal traffic and flag deviations, authenticate devices from signal features, and detect malware. Limits: needs good data, false alarms, attackers can poison or evade models, and it costs compute.

## Making models fit

Pruning (remove weights), quantisation (fewer bits), knowledge distillation (small model copies a big one), and splitting a neural network between device and fog.

**Example:** a 12-million-parameter model stored in 32-bit floats needs 48 MB; in 8-bit integers it needs 12 MB.

## Numerical example: predicting patient risk

A logistic regression model (coefficients invented for illustration):

$$z = -10 + 0.05\,HR + 1.0\,(Temp - 37) + 0.2\,(96 - SpO_2), \qquad p = \frac{1}{1 + e^{-z}}$$

Alert if $p \ge 0.5$.

| Patient | HR | Temp | SpO2 | $z$ | $p$ | Decision |
|---|---|---|---|---|---|---|
| A | 75 | 36.8 | 98 | -6.85 | 0.001 | Normal |
| B | 118 | 38.6 | 91 | -1.50 | 0.182 | Watch |
| C | 135 | 39.0 | 88 | 0.35 | 0.587 | Alert |

The fog node computes this in microseconds and alerts without the cloud.

## Evaluating the model

1000 test cases: TP = 45, FP = 30, FN = 5, TN = 920.

| Measure | Formula | Value |
|---|---|---|
| Accuracy | (TP+TN)/all | 0.965 |
| Precision | TP/(TP+FP) | 0.60 |
| Recall | TP/(TP+FN) | 0.90 |
| F1 | 2TP/(2TP+FP+FN) | 0.72 |

In health care **recall** matters most: a missed patient is worse than a false alarm. Lowering the threshold raises recall and lowers precision.

## Second example: predicting a trend

Predictive analytics can also forecast a value. Heart rate readings at minutes 1 to 4 are 80, 84, 88 and 92. A straight line fits exactly: $HR = 76 + 4t$. At minute 8 the forecast is $108$. A fog node can raise an early warning now, before the limit is crossed. Real data is noisy, so a least squares fit over a sliding window is used, and forecasts far beyond the window should not be trusted.

## Choosing the model for a fog node

| Constraint | Prefer |
|---|---|
| Very little memory | Logistic regression, small decision tree |
| Images or audio | Compressed neural network |
| Few labelled faults | Anomaly detection |
| Decisions must be explained | Tree or linear model |

## Splitting a neural network

A network can be cut after some layer: the device runs the first part and sends the intermediate features to the fog. The best cut is where the features are small and the device has done little work. For example, if the raw input is 600 kB, features after the chosen layer are 50 kB and the link is 8 Mbps, transmission falls from 600 ms to 50 ms. The price is the device compute for the first layers, which must be less than the 550 ms saved.

## Common mistakes

- Training large models on small fog nodes without justification.
- Judging rare-event detection by accuracy alone: predicting "normal" for all gives 0.95 here and finds nobody.
- Forgetting to update models as data changes.

## Exam notes

**Memorise**

- [ ] Train in cloud, infer in fog
- [ ] Logistic function; precision, recall, F1
- [ ] Model compression methods

**Likely questions**

1. **Why run inference in the fog?**
   Low latency, less bandwidth, privacy.
2. **Show predictive health analytics numerically.**
   Use the logistic model above with your own readings.
3. **How does ML help IoT security?**
   Detects anomalous traffic and devices.
