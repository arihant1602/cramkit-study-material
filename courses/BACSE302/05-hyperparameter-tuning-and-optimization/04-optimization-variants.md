---
title: "Optimization Variants"
summary: "Proximal, coordinate, projected, derivative-free and heuristic methods, with a delivery route lab."
---

# Optimization Variants

Plain gradient descent needs a smooth, unconstrained, continuous problem. Other variants cover the rest.

## 1. Overview

| Variant | When | Core step |
|---|---|---|
| Subgradient | non-smooth convex, e.g. hinge | use any subgradient, decaying step |
| Proximal gradient | smooth + simple non-smooth, e.g. LASSO | gradient step then proximal map |
| Coordinate descent | cheap one-variable updates | optimise one coordinate at a time |
| Projected gradient | simple constraint set | step then project |
| Mirror descent | special geometry, e.g. probabilities | step in a transformed space |
| Frank–Wolfe | projection is costly | move towards a minimiser of the linear model |
| Simulated annealing, genetic algorithms | discrete or rugged problems | randomised search |

For momentum, RMSProp and Adam see the supervised learning module.

## 2. Proximal gradient for L1

To minimise $\frac12\lVert Xw-y\rVert^2 + \lambda\lVert w\rVert_1$:

$$w \leftarrow S_{\eta\lambda}(w - \eta X^T(Xw-y)), \qquad S_t(z) = \text{sign}(z)\max(\lvert z\rvert - t, 0)$$

**Worked:** $z = (1.3, -0.2, -0.9)$, $t = 0.5$ gives $(0.8, 0, -0.4)$. This method is **ISTA**; with momentum it is **FISTA**.

## 3. Projection

Onto the unit ball: $x/\max(1,\lVert x\rVert)$. For $(3,4)$: $(0.6, 0.8)$. Onto a box: clip each coordinate.

## 4. Simulated annealing

Propose a random change. Always accept an improvement; accept a worse move with probability $e^{-\Delta/T}$. Lower the temperature $T$ slowly. For $\Delta = 2$: at $T=4$ the probability is $0.607$; at $T = 0.5$ it is $0.018$.

```mermaid
flowchart LR
  A["Current solution"] --> B["Random neighbour"]
  B --> C{"Better, or lucky?"}
  C -->|Yes| D["Accept"]
  C -->|No| A
  D --> E["Cool down"]
  E --> A
```

Both numbers above can be checked in code:

```python
import numpy as np

z = np.array([1.3, -0.2, -0.9])
print(np.round(np.sign(z) * np.maximum(np.abs(z) - 0.5, 0), 2).tolist())
print(np.round(np.exp(-2 / np.array([4, 0.5])), 3).tolist())
```

Output:

```text
[0.8, -0.0, -0.4]
[0.607, 0.018]
```

## Lab 15: Delivery routes

A courier starts at a depot, visits every stop and returns: the **travelling salesman problem**. Exact search is exponential, so use **nearest neighbour** to build a tour, then **2-opt** to improve it by reversing segments. The stops are **synthetic**; with real addresses use road distances and, for large sets, cluster stops into vehicle zones first.

```python
import numpy as np

P = np.random.default_rng(15).uniform(0, 10, (30, 2))
D = np.linalg.norm(P[:, None] - P[None], axis=2)
length = lambda t: sum(D[t[i - 1], t[i]] for i in range(len(t)))

tour, left = [0], set(range(1, 30))
while left:
    nxt = min(left, key=lambda j: D[tour[-1], j])
    tour.append(nxt)
    left.remove(nxt)
print(f"nearest neighbour: {length(tour):.2f}")

better = True
while better:
    better = False
    for i in range(1, 29):
        for j in range(i + 1, 30):
            new = tour[:i] + tour[i:j + 1][::-1] + tour[j + 1:]
            if length(new) < length(tour) - 1e-9:
                tour, better = new, True
print(f"after 2-opt: {length(tour):.2f}")
```

Output:

```text
nearest neighbour: 48.60
after 2-opt: 45.27
```

2-opt stops at a local optimum; it does not prove the tour is shortest.

## Common mistakes

- Applying a plain gradient to $\lvert w\rvert$ and expecting exact zeros.
- Cooling too fast.
- Calling a heuristic result optimal.

## Exam notes

**Memorise:** soft thresholding, annealing acceptance rule.

**Likely questions**

1. **Why proximal methods?** To handle non-smooth penalties.
2. **Which method solves LASSO in scikit-learn?** Coordinate descent.
3. **Why accept worse moves?** To escape local minima.
4. **What does 2-opt do?** Removes two edges and reconnects the tour.
