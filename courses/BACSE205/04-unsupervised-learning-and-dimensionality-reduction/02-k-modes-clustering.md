---
title: "K-Modes Clustering"
summary: "Clustering categorical data with matching dissimilarity and modes, with a worked run and comparison to K-means."
---

# K-Modes Clustering

K-means needs a mean, but there is no mean of "Red" and "Green". **K-modes** clusters **categorical** data by replacing:

| K-means | K-modes |
| :--- | :--- |
| Euclidean distance | **Number of mismatched attributes** |
| Mean | **Mode** (most frequent value per attribute) |

---

## 1. Definitions

**Simple matching dissimilarity** between objects with $m$ attributes:

$$d(x, z) = \sum_{j=1}^m \delta(x_j, z_j), \qquad \delta = \begin{cases} 0 & x_j = z_j \\ 1 & x_j \ne z_j\end{cases}$$

**Cost** to minimise:

$$P = \sum_{l=1}^k \sum_{x \in C_l} d(x, q_l)$$

where $q_l$ is the mode of cluster $l$.

## 2. Algorithm

1. Choose $k$ initial modes.
2. Assign each object to the nearest mode.
3. Recompute each mode attribute by attribute.
4. Repeat until no object moves.

**Tie rules used here:** an object goes to the lower cluster; a tied attribute value takes the one seen first.

---

## 3. Worked Example 1

| Object | Colour | Size | Shape |
| :-: | :--- | :--- | :--- |
| 1 | Red | Small | Round |
| 2 | Red | Small | Oval |
| 3 | Red | Large | Round |
| 4 | Green | Large | Long |
| 5 | Green | Large | Oval |
| 6 | Yellow | Large | Long |

Start with objects 1 and 3 as modes.

**Iteration 1:** object 2 differs from mode 1 only in shape (1) and from mode 2 in size and shape (2), so it joins cluster 1. Object 5 differs from (Red, Small, Round) in 3 and from (Red, Large, Round) in 2.

Cluster 1 = {1, 2}; cluster 2 = {3, 4, 5, 6}.

**New modes:** cluster 1 = (Red, Small, Round), since Round and Oval tie. Cluster 2 = (Green, Large, Long).

**Iteration 2:** object 3 now has distance 1 to mode 1 and 2 to mode 2, so it moves.

```python
from collections import Counter
X = [('Red', 'Small', 'Round'), ('Red', 'Small', 'Oval'), ('Red', 'Large', 'Round'),
     ('Green', 'Large', 'Long'), ('Green', 'Large', 'Oval'), ('Yellow', 'Large', 'Long')]
modes = [X[0], X[2]]
prev = None
dist = lambda a, b: sum(i != j for i, j in zip(a, b))      # simple matching
for it in range(1, 10):
    D = [[dist(x, m) for m in modes] for x in X]
    lab = [d.index(min(d)) for d in D]                     # tie -> lower cluster
    print(f"iteration {it}: modes {modes}")
    print("   distances", D, "\n   labels", [l + 1 for l in lab])
    if lab == prev:
        break
    prev = lab
    modes = [tuple(Counter(col).most_common(1)[0][0]
             for col in zip(*[x for x, l in zip(X, lab) if l == k])) for k in (0, 1)]
print("total cost:", sum(min(d) for d in D))
```

Output:

```text
iteration 1: modes [('Red', 'Small', 'Round'), ('Red', 'Large', 'Round')]
   distances [[0, 1], [1, 2], [1, 0], [3, 2], [3, 2], [3, 2]] 
   labels [1, 1, 2, 2, 2, 2]
iteration 2: modes [('Red', 'Small', 'Round'), ('Green', 'Large', 'Long')]
   distances [[0, 3], [1, 3], [1, 2], [3, 0], [3, 1], [3, 1]] 
   labels [1, 1, 1, 2, 2, 2]
iteration 3: modes [('Red', 'Small', 'Round'), ('Green', 'Large', 'Long')]
   distances [[0, 3], [1, 3], [1, 2], [3, 0], [3, 1], [3, 1]] 
   labels [1, 1, 1, 2, 2, 2]
total cost: 4
```

Final clusters: {1, 2, 3} and {4, 5, 6}, cost 4.

---

## 4. Worked Example 2: Finding a Mode

Cluster members: (M, Urban, Yes), (F, Urban, No), (F, Rural, Yes).

| Attribute | Counts | Mode |
| :--- | :--- | :--- |
| Gender | M 1, F 2 | F |
| Area | Urban 2, Rural 1 | Urban |
| Buys | Yes 2, No 1 | Yes |

Mode = (F, Urban, Yes). It is **not** one of the members, and that is allowed. Each member differs from it in exactly one attribute, so the cluster cost is 3.

## 5. Related Method

**K-prototypes** handles mixed data:

$$d = \sum_{numeric}(x_j - z_j)^2 + \gamma \sum_{categorical}\delta(x_j, z_j)$$

| | K-means | K-modes | K-prototypes |
| :--- | :--- | :--- | :--- |
| Data | Numeric | Categorical | Mixed |
| Centre | Mean | Mode | Both |

## Worked Example 3: A Poor Start

Run Example 1 again with objects **1 and 2** as the initial modes. It stops at clusters {1, 3, 4, 5, 6} and {2}, with modes (Red, Large, Round) and (Red, Small, Oval) and cost **7** instead of 4.

| Start | Final clusters | Cost |
| :--- | :--- | :-: |
| Objects 1 and 3 | {1,2,3}, {4,5,6} | 4 |
| Objects 1 and 2 | {1,3,4,5,6}, {2} | 7 |

- Both are stable: no object wants to move. The second is a **local minimum**.
- Two very similar starting modes are a bad choice. Pick modes that differ in many attributes, run several starts and keep the lowest cost.

---

## 6. Common Mistakes

- Coding categories as 1, 2, 3 and running K-means. It invents an order and distances.
- Taking the mode of whole rows instead of each attribute.
- Forgetting that results depend on initial modes.

## Exam notes

**Memorise** matching distance, mode update, cost.

**Likely questions**

1. **Why not K-means for categories?** No meaningful mean or Euclidean distance.
2. **Distance between (Red, S) and (Red, L)?** 1.
3. **Is a mode unique?** No, ties are possible.
4. **What is K-prototypes?** A combination for mixed data.
