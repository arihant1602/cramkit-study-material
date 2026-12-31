---
title: "Self-Organising Map"
summary: "Kohonen's competitive learning that maps data onto a grid while keeping neighbours close."
---

# Self-Organising Map (SOM)

A **self-organising map** (Kohonen) is a grid of units, usually two-dimensional. Each unit has a weight vector in the input space. After training, nearby units respond to similar inputs, so the grid is a flat map of high-dimensional data.

## 1. Algorithm

1. Initialise weights (small random values or samples).
2. Take an input $x$.
3. **Competition:** find the **best matching unit** $c = \arg\min_j\lVert x - w_j\rVert$.
4. **Cooperation:** compute a neighbourhood value on the grid, $h_{cj} = \exp\!\left(-\dfrac{\lVert r_c - r_j\rVert^2}{2\sigma^2}\right)$.
5. **Adaptation:** $w_j \leftarrow w_j + \eta\,h_{cj}(x - w_j)$.
6. Decrease $\eta$ and $\sigma$; repeat.

```mermaid
flowchart LR
  A["Input x"] --> B["Find best matching unit"]
  B --> C["Pull it and its grid neighbours towards x"]
  C --> D["Shrink eta and sigma"]
  D --> A
```

$r_j$ is the unit's position **on the grid**, while $w_j$ is its position **in data space**.

| Phase | $\sigma$, $\eta$ | Effect |
|---|---|---|
| Ordering | large | global layout forms |
| Convergence | small | fine tuning |

## 2. Worked example

Three units in a row. Weights $w_1=(0.2,0.8)$, $w_2=(0.5,0.5)$, $w_3=(0.9,0.1)$; input $x=(1,0)$; $\eta = 0.5$, $\sigma = 1$.

**Competition:** squared distances $1.28, 0.50, 0.02$. Unit 3 wins.

**Neighbourhood:** unit 3: 1; unit 2 (one step): $e^{-0.5} = 0.607$; unit 1 (two steps): $e^{-2} = 0.135$.

**Update:**

- $w_3 = (0.9,0.1) + 0.5(1)(0.1,-0.1) = (0.95, 0.05)$
- $w_2 = (0.5,0.5) + 0.5(0.607)(0.5,-0.5) = (0.652, 0.348)$
- $w_1 = (0.2,0.8) + 0.5(0.135)(0.8,-0.8) = (0.254, 0.746)$

```python
import numpy as np

W = np.array([[0.2, 0.8], [0.5, 0.5], [0.9, 0.1]])
x = np.array([1.0, 0.0])
d = ((x - W) ** 2).sum(1)
c = int(d.argmin())
h = np.exp(-(np.arange(3) - c) ** 2 / 2)
W += 0.5 * h[:, None] * (x - W)
print(np.round(d, 2).tolist(), "winner unit", c + 1)
print(np.round(W, 3).tolist())
```

Output:

```text
[1.28, 0.5, 0.02] winner unit 3
[[0.254, 0.746], [0.652, 0.348], [0.95, 0.05]]
```

## 3. Reading a trained map

- **Hit map:** how many inputs each unit wins.
- **U-matrix:** average distance from a unit's weight to its neighbours. High ridges separate clusters.
- **Component planes:** one attribute shown over the grid.

Quality: **quantisation error** (mean distance from inputs to their winning weight) and **topographic error** (share of inputs whose first and second winners are not grid neighbours).

## 4. Comparison

| | SOM | K-means | PCA |
|---|---|---|---|
| Output | grid map | $k$ centres | linear axes |
| Neighbour structure | yes | no | not applicable |
| Nonlinear | yes | partly | no |

With the neighbourhood reduced to the winner alone, the SOM update is online k-means.

## 5. Second training step

Continue with the updated weights and present $x = (0,1)$, keeping $\eta$ and $\sigma$ for this step.

- Squared distances: unit 1 $= 0.129$, unit 2 $= 0.850$, unit 3 $= 1.805$. Unit 1 wins.
- $w_1 = (0.127, 0.873)$ with $h = 1$.
- $w_2 = (0.454, 0.546)$ with $h = 0.607$.
- $w_3 = (0.886, 0.114)$ with $h = 0.135$.

Each end of the row is specialising on one of the two inputs, and the middle unit stays between them. That ordering is the map forming.

## Common mistakes

- Measuring neighbourhood distance in data space instead of on the grid.
- Updating only the winner.
- Keeping $\sigma$ and $\eta$ fixed.
- Skipping feature scaling.

## Exam notes

**Memorise:** the three stages (competition, cooperation, adaptation) and the update rule.

**Likely questions**

1. **Is SOM supervised?** No.
2. **What is preserved?** Topology: similar inputs map to nearby units.
3. **Why shrink the neighbourhood?** First order the map, then refine it.
4. **Is there backpropagation?** No, it is competitive learning.
