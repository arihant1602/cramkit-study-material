---
title: "Boundary Preprocessing"
summary: "Boundary following, chain codes, polygon approximation, signatures and skeletons."
---

# Boundary Preprocessing

## Why

After segmentation we have pixels. Before measuring shape we need an ordered, compact form. **Feature detection** finds features; **feature description** gives them numbers. Good descriptors are **invariant** (unchanged) or **covariant** (change predictably) under translation, rotation and scale.

## Boundary following (Moore tracing)

1. Start $b_0$ = the uppermost, leftmost foreground pixel; let $c_0$ be its west neighbour (background).
2. Examine the 8 neighbours of $b_0$ clockwise from $c_0$. The first foreground one is $b_1$; the background pixel checked just before it becomes $c_1$.
3. Repeat from $b_1$, $c_1$.
4. Stop when you are back at $b_0$ **and** the next boundary point is $b_1$.

The second condition matters when the start pixel is visited twice.

## Chain codes (Freeman)

A boundary is a list of step directions.

| Code set | Directions |
| --- | --- |
| 4-code | 0 right, 1 up, 2 left, 3 down |
| 8-code | 0 right, 1 up-right, 2 up, ... 7 down-right (steps of $45^\circ$, anticlockwise) |

Problems: depends on the start point and rotation, and is sensitive to noise. Fixes:

- **Start point normalisation**: treat the code as circular and pick the rotation forming the smallest integer.
- **Rotation normalisation**: use the **first difference**, the number of anticlockwise direction changes: $d_i=(c_i-c_{i-1}) \bmod 4$ (or 8).
- **Scale**: resample on a coarser grid first.

**Worked example.** A rectangle 3 steps wide and 2 tall, traced clockwise from the top left corner: $0\,0\,0\,3\,3\,2\,2\,2\,1\,1$.

Circular first difference (first element compares with the last): $3\,0\,0\,3\,0\,3\,0\,0\,3\,0$.

Smallest rotation of the difference: $0\,0\,3\,0\,3\,0\,0\,3\,0\,3$.

## Polygon approximation

Represent the boundary with few vertices.

| Method | Idea |
| --- | --- |
| Minimum perimeter polygon | shrink a rubber band inside a strip of cells covering the boundary |
| Merging | add points to a line until the fit error exceeds a threshold, then start a new one |
| Splitting | join the two farthest points; split at the point with the largest perpendicular distance if it exceeds a threshold; repeat |

The distance from a point $(x_0,y_0)$ to the line $ax+by+c=0$ is $\lvert ax_0+by_0+c\rvert/\sqrt{a^2+b^2}$.

**Example.** The segment from $(0,0)$ to $(8,0)$ and a boundary point $(3,2)$: distance 2. With threshold 1, split there.

## Signatures

A signature is a 1D function of the boundary, for example distance from the centroid against angle $r(\theta)$.

- Circle: constant.
- Square of side $2a$: $r(\theta)$ goes from $a$ to $a\sqrt2$, four times per turn.

Translation invariant. For rotation, start at the farthest point; for scale, divide by the maximum or normalise to zero mean and unit variance.

## Skeletons

The **medial axis transform** gives the set of points with more than one closest boundary point. It reduces a region to a graph. Compute it by morphological thinning or with a distance transform. It is sensitive to boundary noise, so smooth and prune.

## Resampling before coding

A chain code taken on the raw pixel grid is long and jagged. Lay a coarser grid over the boundary, move each boundary point to its nearest grid node, and code the steps between nodes. A larger spacing removes noise and shortens the code but loses small features. For two objects to be compared, use a spacing proportional to object size, for example a fixed number of cells along the major axis, which also gives scale normalisation.

## Common mistakes

- Forgetting the wraparound term in the first difference.
- Mixing 4 and 8 direction numbering.

## Exam notes

**Memorise:** direction numbering, first difference, splitting rule.

**Likely questions**

1. *Why the first difference?* Invariance to rotation by multiples of $90^\circ$ or $45^\circ$.
2. *What is a signature?* A 1D representation of a 2D boundary.
3. *Stopping rule in Moore tracing?* Return to $b_0$ with next point $b_1$.
