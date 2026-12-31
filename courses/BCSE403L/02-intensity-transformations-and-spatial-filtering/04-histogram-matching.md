---
title: "Histogram Matching (Specification)"
summary: "Reshaping an image histogram to a desired one using two equalisations and an inverse mapping."
---

# Histogram Matching (Specification)

## Idea

Equalisation always aims at a flat histogram. Sometimes you want a particular shape, for example that of a good reference image. That is **histogram matching**.

## Method

Equalise both the input and the target, then link them through the common uniform variable.

1. Input: $s_k = (L-1)\sum_{j=0}^{k} p_r(r_j)$, rounded.
2. Target: $G(z_q) = (L-1)\sum_{i=0}^{q} p_z(z_i)$, rounded.
3. For each $s_k$, choose the $z_q$ whose $G(z_q)$ is **closest** to $s_k$. If there is a tie, take the smallest $z_q$.

In continuous terms $z = G^{-1}[T(r)]$.

```mermaid
flowchart LR
    R["input level r"] -->|"T: equalise"| S["uniform level s"]
    Z["target level z"] -->|"G: equalise"| S
    S -->|"inverse of G"| Z
```

## Worked example

3 bit image with 100 pixels.

| level | 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| input $n_k$ | 10 | 20 | 30 | 20 | 10 | 5 | 3 | 2 |
| target $p_z$ | 0 | 0 | 0 | 0.1 | 0.2 | 0.3 | 0.2 | 0.2 |

**Step 1.** Input CDF and $s_k$:

| $k$ | 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| CDF | 0.10 | 0.30 | 0.60 | 0.80 | 0.90 | 0.95 | 0.98 | 1.00 |
| $7\times$CDF | 0.7 | 2.1 | 4.2 | 5.6 | 6.3 | 6.65 | 6.86 | 7 |
| $s_k$ | 1 | 2 | 4 | 6 | 6 | 7 | 7 | 7 |

**Step 2.** Target:

| $q$ | 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| $7\times$CDF | 0 | 0 | 0 | 0.7 | 2.1 | 4.2 | 5.6 | 7 |
| $G(z_q)$ | 0 | 0 | 0 | 1 | 2 | 4 | 6 | 7 |

**Step 3.** Look up each $s_k$ in the $G$ row.

| $r_k$ | 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| $s_k$ | 1 | 2 | 4 | 6 | 6 | 7 | 7 | 7 |
| output $z$ | 3 | 4 | 5 | 6 | 6 | 7 | 7 | 7 |

**Output histogram:**

| $z$ | 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| count | 0 | 0 | 0 | 10 | 20 | 30 | 30 | 10 |

The target asked for 10, 20, 30, 20, 20. The result is close but not exact, again because pixels of one input level move together.

## Equalisation against matching

| | Equalisation | Matching |
| --- | --- | --- |
| Target | uniform | any given histogram |
| Parameters | none | the target |
| Steps | one mapping | two equalisations and a lookup |
| Use | general contrast boost | match a reference, avoid washed out results |

For images dominated by dark pixels, a target that keeps some weight in the dark region and then rises smoothly usually looks better than plain equalisation.

## Matching to a reference image

In practice the target often comes from another image. Compute the reference image's histogram, form its $G$ table, and apply the same three steps. This is used to make satellite tiles taken on different days, or scans from different machines, look consistent before they are compared or stitched. For colour images apply it to the intensity component only, so that hues are not disturbed.

## Common mistakes

- Looking up $G^{-1}$ the wrong way round: find $s_k$ in the **target** $G$ table.
- Comparing unrounded and rounded values inconsistently.
- Picking the larger $z$ when several share the same $G$.

## Exam notes

**Memorise:** $z = G^{-1}(T(r))$ and the three steps.

**Likely questions**

1. *Why specify a histogram?* Flat output is not always the best looking.
2. *What if no $G(z_q)$ equals $s_k$?* Take the closest.
3. *What makes $G^{-1}$ awkward in discrete form?* $G$ may repeat values or skip some, so we use the nearest match.
