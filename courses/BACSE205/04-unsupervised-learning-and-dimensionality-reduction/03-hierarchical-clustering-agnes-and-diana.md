---
title: "Hierarchical Clustering with AGNES and DIANA"
summary: "Agglomerative and divisive clustering, linkage measures, dendrograms and both algorithms worked on one distance matrix."
---

# Hierarchical Clustering with AGNES and DIANA

Hierarchical clustering builds a **tree of clusters** (a **dendrogram**). No $k$ is needed in advance: cut the tree at any height.

| | AGNES | DIANA |
| :--- | :--- | :--- |
| Meaning | Agglomerative nesting | Divisive analysis |
| Direction | Bottom up: merge | Top down: split |
| Starts with | $n$ singletons | One cluster of all points |

---

## 1. Linkage (distance between clusters)

| Linkage | Distance | Tendency |
| :--- | :--- | :--- |
| Single | Closest pair | Long chains |
| Complete | Farthest pair | Compact clusters |
| Average | Mean of all pairs | Compromise |
| Centroid | Between means | Can give inversions |
| Ward | Increase in total SSE | Even, round clusters |

## 2. AGNES Algorithm

1. Start with each point as a cluster.
2. Merge the two closest clusters.
3. Update distances using the linkage.
4. Repeat until one cluster remains.

---

## 3. Worked Example 1: AGNES

| | A | B | C | D | E |
| :-: | :-: | :-: | :-: | :-: | :-: |
| **A** | 0 | 2 | 6 | 10 | 9 |
| **B** | 2 | 0 | 5 | 9 | 8 |
| **C** | 6 | 5 | 0 | 4 | 5 |
| **D** | 10 | 9 | 4 | 0 | 3 |
| **E** | 9 | 8 | 5 | 3 | 0 |

**Single linkage, by hand**

1. Smallest entry: d(A,B) = 2. Merge {AB}.
2. d(AB,C) = min(6,5) = 5, d(AB,D) = 9, d(AB,E) = 8. Smallest is d(D,E) = 3. Merge {DE}.
3. d(C,DE) = min(4,5) = 4, d(AB,C) = 5, d(AB,DE) = 8. Merge {CDE} at 4.
4. d(AB,CDE) = min(5, 9, 8) = 5. Merge all at 5.

```python
import numpy as np
from scipy.cluster.hierarchy import linkage
names = "ABCDE"
D = np.array([[0, 2, 6, 10, 9], [2, 0, 5, 9, 8], [6, 5, 0, 4, 5],
              [10, 9, 4, 0, 3], [9, 8, 5, 3, 0]], float)

for name, f in (("single", min), ("complete", max), ("average", lambda v: sum(v) / len(v))):
    cl = [[i] for i in range(5)]
    print(name, "linkage")
    while len(cl) > 1:
        d = lambda a, b: f([D[i, j] for i in a for j in b])
        val, i, j = min((d(cl[i], cl[j]), i, j) for i in range(len(cl)) for j in range(i + 1, len(cl)))
        show = lambda c: '{' + ''.join(names[k] for k in c) + '}'
        print(f"   merge {show(cl[i])} + {show(cl[j])} at height {val:g}")
        cl[i] = sorted(cl[i] + cl[j]); del cl[j]

cond = D[np.triu_indices(5, 1)]
print("scipy single heights:", linkage(cond, 'single')[:, 2].tolist())
```

Output:

```text
single linkage
   merge {A} + {B} at height 2
   merge {D} + {E} at height 3
   merge {C} + {DE} at height 4
   merge {AB} + {CDE} at height 5
complete linkage
   merge {A} + {B} at height 2
   merge {D} + {E} at height 3
   merge {C} + {DE} at height 5
   merge {AB} + {CDE} at height 10
average linkage
   merge {A} + {B} at height 2
   merge {D} + {E} at height 3
   merge {C} + {DE} at height 4.5
   merge {AB} + {CDE} at height 7.83333
scipy single heights: [2.0, 3.0, 4.0, 5.0]
```

```mermaid
flowchart BT
    A["A"] --> AB(("AB at height 2"))
    B["B"] --> AB
    D["D"] --> DE(("DE at height 3"))
    E["E"] --> DE
    C["C"] --> CDE(("CDE at height 4"))
    DE --> CDE
    AB --> ALL(("All at height 5"))
    CDE --> ALL
```

This is the single linkage dendrogram; each circle shows its merge height.

Cutting between 4 and 5 gives {A,B} and {C,D,E}.

---

## 4. DIANA Algorithm

1. Take the cluster with the largest **diameter** (largest pairwise distance).
2. The point with the greatest **average distance** to the others starts a **splinter group**.
3. For each remaining point compute: (average distance to remaining) minus (average distance to splinter group).
4. Move the point with the largest **positive** difference. Repeat step 3.
5. Stop when no difference is positive. Repeat from step 1 until all are singletons.

## 5. Worked Example 2: DIANA on the Same Matrix

**First split.** Average distances: A = 27/4 = 6.75, B = 6, C = 5, D = 6.5, E = 6.25. A starts the splinter group.

| Point | Avg to remaining | Avg to {A} | Difference |
| :-: | :-: | :-: | :-: |
| B | (5+9+8)/3 = 7.33 | 2 | **5.33** |
| C | (5+4+5)/3 = 4.67 | 6 | -1.33 |
| D | (9+4+3)/3 = 5.33 | 10 | -4.67 |
| E | (8+5+3)/3 = 5.33 | 9 | -3.67 |

B moves. In the next round every difference is negative, so the split is {A,B} and {C,D,E}.

```python
import numpy as np
names = "ABCDE"
D = np.array([[0, 2, 6, 10, 9], [2, 0, 5, 9, 8], [6, 5, 0, 4, 5],
              [10, 9, 4, 0, 3], [9, 8, 5, 3, 0]], float)
show = lambda c: '{' + ''.join(names[i] for i in sorted(c)) + '}'
diam = lambda c: max(D[i, j] for i in c for j in c)

def split(c):
    old, new = list(c), []
    avg = {i: np.mean([D[i, j] for j in old if j != i]) for i in old}
    first = max(old, key=lambda i: avg[i])
    print(f"  split {show(c)}: average distances " +
          ', '.join(f"{names[i]}={avg[i]:.2f}" for i in old) + f" -> splinter starts with {names[first]}")
    old.remove(first); new.append(first)
    while len(old) > 1:
        gain = {i: np.mean([D[i, j] for j in old if j != i]) - np.mean([D[i, j] for j in new]) for i in old}
        best = max(old, key=lambda i: gain[i])
        print("     differences " + ', '.join(f"{names[i]}={gain[i]:.2f}" for i in old))
        if gain[best] <= 0:
            break
        old.remove(best); new.append(best)
    print(f"     result {show(old)} and {show(new)}")
    return old, new

clusters = [list(range(5))]
while any(len(c) > 1 for c in clusters):
    c = max(clusters, key=diam)                   # split the widest cluster
    print(f"diameter {diam(c):g}")
    clusters.remove(c); clusters += split(c)
```

Output:

```text
diameter 10
  split {ABCDE}: average distances A=6.75, B=6.00, C=5.00, D=6.50, E=6.25 -> splinter starts with A
     differences B=5.33, C=-1.33, D=-4.67, E=-3.67
     differences C=-1.00, D=-6.00, E=-4.50
     result {CDE} and {AB}
diameter 5
  split {CDE}: average distances C=4.50, D=3.50, E=4.00 -> splinter starts with C
     differences D=-1.00, E=-2.00
     result {DE} and {C}
diameter 3
  split {DE}: average distances D=3.00, E=3.00 -> splinter starts with D
     result {E} and {D}
diameter 2
  split {AB}: average distances A=2.00, B=2.00 -> splinter starts with A
     result {B} and {A}
```

Splitting order: {AB | CDE}, then {C | DE}, then {D | E}, then {A | B}.

---

## 6. Comparison and Properties

| Property | Hierarchical | K-means |
| :--- | :--- | :--- |
| $k$ needed | No | Yes |
| Undo a merge or split | Never | Points move freely |
| Time | $O(n^2)$ to $O(n^3)$ | $O(nkdi)$ |
| Deterministic | Yes, given tie rules | Depends on start |

Exhaustive divisive splitting would test $2^{n-1}-1$ two-way splits, which is why DIANA uses the splinter heuristic.

## 7. Common Mistakes

- Mixing up min (single) and max (complete).
- Drawing merge heights out of order.
- In DIANA, computing the difference the wrong way round.
- Including a point's zero distance to itself in its average.

## Exam notes

**Memorise** the linkages, both procedures, how to cut a dendrogram.

**Likely questions**

1. **Build a dendrogram with single linkage.** Merge repeatedly and record heights.
2. **AGNES versus DIANA?** Merge upwards versus split downwards.
3. **What is chaining?** Single linkage joining distant groups through a line of close points.
4. **How to get 3 clusters?** Cut so that three branches are crossed.
