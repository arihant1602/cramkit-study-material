---
title: "Relationships Between Pixels"
summary: "Neighbourhoods, adjacency, paths, connectivity, regions and distance measures."
---

# Relationships Between Pixels

## Neighbours of a pixel $p=(x,y)$

| Set | Members |
| --- | --- |
| $N_4(p)$ | $(x\pm1,y)$, $(x,y\pm1)$ |
| $N_D(p)$ | the four diagonals $(x\pm1,y\pm1)$ |
| $N_8(p)$ | $N_4(p) \cup N_D(p)$ |

Border pixels have some neighbours outside the image.

## Adjacency

Let $V$ be the set of intensity values that count as "connected" (for a binary image usually $V=\{1\}$). Pixels $p$ and $q$ with values in $V$ are:

- **4-adjacent** if $q \in N_4(p)$.
- **8-adjacent** if $q \in N_8(p)$.
- **m-adjacent** (mixed) if $q \in N_4(p)$, **or** $q \in N_D(p)$ and $N_4(p)\cap N_4(q)$ contains no pixel with a value in $V$.

m-adjacency exists to remove the double routes that 8-adjacency creates: a diagonal step is allowed only when the same move cannot be made with two straight steps.

## Paths, connectivity, regions

- A **path** from $p$ to $q$ is a sequence of pixels where each is adjacent to the next. Its **length** is the number of steps.
- $p$ and $q$ are **connected** in a set $S$ if a path between them lies inside $S$.
- A **connected component** is all pixels of $S$ connected to a given pixel. If $S$ has one component it is a **connected set**, also called a **region**.
- The **boundary** (inner border) of a region is the set of its pixels that have at least one background neighbour.

## Worked example: shortest 4, 8 and m paths

$V = \{1,2\}$. Rows and columns are numbered from 0. $p = (4,0)$ (bottom left), $q=(0,4)$ (top right).

| row \ col | 0 | 1 | 2 | 3 | 4 |
| --- | --- | --- | --- | --- | --- |
| 0 | 2 | 0 | 1 | 1 | **2** (q) |
| 1 | 1 | 1 | 0 | 2 | 0 |
| 2 | 0 | 2 | 1 | 0 | 1 |
| 3 | 1 | 0 | 0 | 2 | 1 |
| 4 | **2** (p) | 1 | 0 | 1 | 1 |

**4-path.** From $q$, the only usable 4-neighbour is $(0,3)$, then $(0,2)$ and $(1,3)$. Neither leads any further: $(1,2)$ and $(0,1)$ are 0, and $(2,3)$ is 0. So $\{q,(0,3),(0,2),(1,3)\}$ is an isolated 4-component. **No 4-path exists.**

**8-path.** $(4,0) \to (3,0) \to (2,1) \to (2,2) \to (1,3) \to (0,4)$. Length **5**.

**m-path.** A diagonal is allowed only if the two shared 4-neighbours are both outside $V$.

$(4,0) \to (3,0) \to (2,1) \to (1,1)$, then the route continues through $(0,2) \to (0,3) \to (0,4)$. The step $(1,1)\to(0,2)$ is diagonal and its shared neighbours $(0,1)=0$ and $(1,2)=0$, so it is legal. Length **6**.

The 8-route diagonal $(2,2)\to(1,3)$ has shared neighbours $(1,2)=0$ and $(2,3)=0$, so it is m-legal too, but reaching $q$ from $(1,3)$ needs $(1,3)\to(0,4)$, whose shared neighbour $(0,3)=1$ is in $V$. That diagonal is forbidden in m-adjacency; the path must go through $(0,3)$.

> [!TIP]
> When answering, state that no path exists if that is the case, and show which pixel blocks it.

## Distance measures

For $p=(x,y)$ and $q=(u,v)$:

| Name | Formula | Pixels at distance 1 or less |
| --- | --- | --- |
| Euclidean $D_e$ | $\sqrt{(x-u)^2+(y-v)^2}$ | disc |
| City block $D_4$ | $\lvert x-u\rvert + \lvert y-v\rvert$ | diamond ($N_4$) |
| Chessboard $D_8$ | $\max(\lvert x-u\rvert, \lvert y-v\rvert)$ | square ($N_8$) |

**Example.** $p=(2,3)$, $q=(7,6)$: differences are 5 and 3, so $D_e=\sqrt{34}=5.83$, $D_4=8$, $D_8=5$. Always $D_8 \le D_e \le D_4$.

### Distance is not connectivity

$D_4$, $D_8$ and $D_e$ depend only on coordinates, not on pixel values. Two pixels can be 2 apart and still have no path between them. The **$D_m$ distance** is the length of the shortest m-path, so it does depend on the values along the way.

## Which adjacency to use

Choose the connectivity of the foreground and background together. If both use 8-adjacency, a thin diagonal ring of foreground pixels counts as closed, yet the inside and outside background also remain connected through the same diagonal gaps, which is contradictory. The usual rule is 8 for objects and 4 for background, or the reverse.

**Example.** The pixels $(0,1),(1,0),(1,2),(2,1)$ form a diamond. With 4-adjacency they are four separate components. With 8-adjacency they are one component enclosing the pixel $(1,1)$, and that pixel is cut off from outside only if the background uses 4-adjacency.

Connected component counts, areas and Euler numbers all change with this choice, so state it before computing them.

## Common mistakes

- Applying the set $V$ to distance formulas.
- Taking a diagonal in an m-path when a shared 4-neighbour is in $V$.
- Counting pixels instead of steps as path length.

## Exam notes

**Memorise:** three neighbourhoods, three adjacencies, three distance formulas.

**Likely questions**

1. *Why m-adjacency?* To remove multiple paths that arise with 8-adjacency.
2. *$D_4$ and $D_8$ between $(0,0)$ and $(3,4)$?* 7 and 4.
3. *Define a region and its boundary.* A connected set; its pixels that touch the background.
