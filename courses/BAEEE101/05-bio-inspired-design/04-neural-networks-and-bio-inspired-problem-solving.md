---
title: "Neural Networks and Bio Inspired Problem Solving"
summary: "Artificial neurons and networks modelled on the brain, a worked forward pass and training step, and a method to brainstorm bio inspired solutions."
---

# Neural Networks and Bio Inspired Problem Solving

## Part A: Neural networks from the brain

### 1. The biological neuron

| Part | Job | Artificial counterpart |
| :--- | :--- | :--- |
| Dendrites | Receive signals | Inputs $x_i$ |
| Synapses | Strengthen or weaken signals | Weights $w_i$ |
| Cell body (soma) | Sums them | Weighted sum plus bias |
| Firing threshold | Fires or not | Activation function |
| Axon | Sends the output on | Output $y$ |

The human brain has roughly 86 billion neurons. Learning changes synapse strengths.

### 2. The artificial neuron

$$z = \sum_i w_ix_i + b, \qquad y = f(z)$$

| Activation | Formula | Output |
| :--- | :--- | :--- |
| Step | 1 if $z \ge 0$ else 0 | 0 or 1 |
| Sigmoid | $1/(1+e^{-z})$ | 0 to 1 |
| tanh | $\tanh z$ | $-1$ to 1 |
| ReLU | $\max(0,z)$ | 0 upward |

```mermaid
flowchart LR
    x1["x1"] --> h1["hidden 1"]
    x2["x2"] --> h1
    x1 --> h2["hidden 2"]
    x2 --> h2
    h1 --> y["output"]
    h2 --> y
```

Layers: **input**, one or more **hidden**, **output**. Many hidden layers is **deep learning**.

**Training:** make a prediction (forward pass), measure the error, pass the error backwards to find how each weight contributed (**backpropagation**), then nudge the weights (**gradient descent**).

### Worked example 1: a neuron that does AND

Weights 1 and 1, bias $-1.5$, step activation.

| $x_1$ | $x_2$ | $z$ | $y$ |
| :---: | :---: | ---: | :---: |
| 0 | 0 | $-1.5$ | 0 |
| 0 | 1 | $-0.5$ | 0 |
| 1 | 0 | $-0.5$ | 0 |
| 1 | 1 | $0.5$ | 1 |

A single neuron can only separate classes with a straight line, so it **cannot** compute XOR. A hidden layer can.

### Worked example 2: one training step

Inputs $(1, 0.5)$, weights $(0.6, 0.4)$, bias $-0.5$, sigmoid, target 1, loss $\tfrac12(y-t)^2$, learning rate 0.5.

```python
import numpy as np
x = np.array([1.0, 0.5]); w = np.array([0.6, 0.4]); b = -0.5; t = 1
f = lambda z: 1 / (1 + np.exp(-z))
for step in range(2):
    y = f(w @ x + b)
    print(f"step {step}: y={y:.4f} loss={0.5*(y-t)**2:.4f}")
    delta = (y - t) * y * (1 - y)
    w = w - 0.5 * delta * x
    b = b - 0.5 * delta
print("weights", w.round(4), "bias", round(float(b), 4))
```

```text
step 0: y=0.5744 loss=0.0905
step 1: y=0.6028 loss=0.0789
weights [0.6996 0.4498] bias -0.4004
```

The output moves towards the target and the loss falls.

### 3. Brain against artificial network

| Point | Brain | Artificial network |
| :--- | :--- | :--- |
| Power | About 20 W | Large models need far more to train |
| Learning | Few examples, lifelong | Usually much data |
| Signals | Spikes in time | Numbers |
| Damage | Degrades gracefully | Depends on design |

The resemblance is **loose**: the artificial neuron is a very simplified cartoon.

**Uses:** image and speech recognition, translation, fault detection, medical images, control. Related nature inspired methods: genetic algorithms (evolution), ant colony and particle swarm optimisation.

## Part B: Identify a problem and brainstorm

### 1. Steps

```mermaid
flowchart LR
    A["Observe and pick a problem"] --> B["State the function"] --> C["Ask how nature does it"] --> D["List several organisms"] --> E["Abstract principles"] --> F["Sketch ideas"] --> G["Score and choose"] --> H["Prototype and test"]
```

**Brainstorming rules:** defer judgement, aim for quantity, welcome wild ideas, build on others.

### 2. Worked example 3: cooling water bottles without power

- **Problem:** water left in the sun gets hot.
- **Function:** reduce heat gain and remove heat.
- **Models:** camel fur (insulation), elephant skin cracks (hold water for evaporation), Saharan silver ant (reflective hairs).
- **Principles:** insulate, reflect, evaporate.
- **Ideas:** A, reflective outer sleeve. B, grooved wet fabric jacket. C, thick fur-like lining.

Score each from 1 to 5 with weights: cooling 0.5, cost 0.3, ease of use 0.2.

| Idea | Cooling | Cost | Ease | Weighted score |
| :--- | ---: | ---: | ---: | ---: |
| A Reflective sleeve | 3 | 4 | 5 | 3.7 |
| B Wet grooved jacket | 5 | 4 | 2 | 4.1 |
| C Thick lining | 2 | 3 | 4 | 2.7 |

Choose B, then test it: measure water temperature against an unwrapped bottle in the same sun.

### 3. More prompts

| Problem | Nature's hint |
| :--- | :--- |
| Water collection in dry areas | Namib desert beetle shell, cactus spines |
| Packaging that protects | Pomelo peel, honeycomb |
| Glare and reflection | Moth eye nanostructure |
| Traffic routing | Ant trail pheromones |

## Common mistakes

- Saying neural networks work exactly like the brain.
- Choosing the organism before stating the function.
- Judging ideas during brainstorming.
- Skipping the test against a baseline.

## Exam notes

**Memorise:** neuron mapping table, $y = f(\sum wx + b)$, training loop, brainstorming steps.

**Likely questions**

1. **What do weights correspond to?** Synaptic strengths.
2. **Why is an activation function needed?** Without non-linearity, many layers collapse into one linear map.
3. **What is backpropagation?** Computing each weight's share of the error using the chain rule.
4. **Can a single perceptron solve XOR?** No.
5. **First step of bio inspired problem solving?** Define the problem as a function.
