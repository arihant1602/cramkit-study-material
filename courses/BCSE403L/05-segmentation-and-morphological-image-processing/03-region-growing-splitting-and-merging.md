---
title: "Region Growing and Region Splitting and Merging"
summary: "Similarity based segmentation with a worked grow from a seed and a quadtree split and merge."
---

# Region Growing and Region Splitting and Merging

## Region growing

Start from **seed** pixels and add neighbours that satisfy a similarity predicate, until nothing more can be added.

Choices to state: seed positions, connectivity (4 or 8), threshold, and **what each candidate is compared with**: the seed value, the current region mean, or the neighbouring region pixel.

### Worked example 1

$$f=\begin{bmatrix}10&11&12&30&31\\11&12&13&32&30\\12&13&15&33&32\\29&30&17&31&30\\31&30&29&30&31\end{bmatrix}$$

Seed $(1,1)$ with value 12, 8-connectivity, rule $\lvert f-12\rvert\le T$.

**$T=3$** accepts values 9 to 15. From the seed the region grows over the top left $3\times3$ block: 10, 11, 12, 11, 12, 13, 12, 13, 15. Its neighbours 30, 32, 33, 29, 17 fail. Size **9**.

**$T=5$** accepts 7 to 17, so 17 at $(3,2)$ joins. Size **10**.

**Neighbour comparison** with $T=3$ also gives 10, because $\lvert17-15\rvert=2$. This rule can "creep" along a smooth gradient into another object.

| $T$ too small | $T$ too large |
| --- | --- |
| region incomplete, holes (over-segmentation) | region leaks into neighbours (under-segmentation) |

Compared with a global threshold, growing uses **position and connectivity**, so two separate objects with the same grey level stay separate. It costs more and depends on the seeds.

## Splitting and merging

1. Start with the whole image.
2. **Split** any region with $Q(R)=\text{FALSE}$ into four quadrants (a **quadtree**).
3. Repeat until all are TRUE or a minimum size is reached.
4. **Merge** adjacent regions if $Q(R_i\cup R_j)=\text{TRUE}$.

```mermaid
flowchart TB
    R["R"] --> R1["R1"]
    R --> R2["R2"]
    R --> R3["R3"]
    R --> R4["R4"]
    R4 --> a["R41"]
    R4 --> b["R42"]
    R4 --> c["R43"]
    R4 --> d["R44"]
```

### Worked example 2

$$f=\begin{bmatrix}10&12&50&52\\11&13&51&53\\10&11&90&14\\12&12&95&92\end{bmatrix}, \qquad Q: \sigma<5$$

The whole image clearly varies too much, so split.

| Quadrant | values | mean | $\sigma$ | decision |
| --- | --- | --- | --- | --- |
| R1 top left | 10,12,11,13 | 11.5 | 1.12 | keep |
| R2 top right | 50,52,51,53 | 51.5 | 1.12 | keep |
| R3 bottom left | 10,11,12,12 | 11.25 | 0.83 | keep |
| R4 bottom right | 90,14,95,92 | 72.75 | 33.97 | split into pixels |

**Merge.** R1, R3 and the pixel 14 (all adjacent) give nine values with $\sigma=1.25$: one region. The pixels 90, 95, 92 give mean 92.33 and $\sigma=2.05$: one region. R2 stays alone, since joining it to either neighbour exceeds the limit.

$$\text{labels}=\begin{bmatrix}1&1&2&2\\1&1&2&2\\1&1&3&1\\1&1&3&3\end{bmatrix}$$

## Other predicates

$\max-\min\le T$, or "at least 80 percent of pixels within $2\sigma$ of the mean", or mean and variance together for texture. If the question says "threshold 3" without a predicate, state that you use $\max - \min \le 3$.

## Writing the answer

Show the grown region as a binary matrix after each ring of growth, list rejected neighbours with their difference, and finish with one line on the threshold. For example 1 with $T=3$ the final matrix has 1s in rows 0 to 2, columns 0 to 2, and 0 elsewhere. A global threshold at, say, 20 would give the same result here plus the isolated 17, because it ignores connectivity to the seed: growing includes a pixel only if a path of accepted pixels reaches it.

## Common mistakes

- Merging only siblings. Any **adjacent** regions may merge.
- Forgetting to recompute statistics of the merged region.
- Not saying which predicate was used.

## Exam notes

**Memorise:** the five segmentation conditions and both algorithms.

**Likely questions**

1. *Why can a region grow result depend on order?* If the mean is updated while growing.
2. *Data structure for split and merge?* Quadtree.
3. *Effect of a strict predicate?* Many small regions.
