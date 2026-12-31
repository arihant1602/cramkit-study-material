---
title: "Homogeneous Region Extraction, Representation and Descriptors"
summary: "Connected components, run lengths and quadtrees, regional descriptors, moments and principal components."
---

# Homogeneous Region Extraction, Representation and Descriptors

## Extracting regions

A **homogeneous** region satisfies a uniformity rule: similar intensity, colour or texture. Get it with thresholding, region growing, split and merge or clustering, then **label connected components**.

**Two pass labelling (4-connectivity).** Scan row by row. For each foreground pixel look at the top and left neighbours: none labelled, give a new label; one labelled, copy it; both with different labels, copy one and record them as equivalent. In the second pass, replace each label by its class representative.

## Representing a region

| Method | Stores |
| --- | --- |
| Label matrix | region number per pixel |
| Run length code | (row, start column, length) per run |
| Quadtree | recursive quadrants until uniform |
| Boundary | chain code of the outline |
| Skeleton | medial lines |

**Example.** Row $0\,1\,1\,1\,0\,0\,1\,1$ has runs (start 1, length 3) and (start 6, length 2).

## Regional descriptors

| Descriptor | Formula or meaning |
| --- | --- |
| Area $A$ | number of pixels |
| Perimeter $p$ | boundary length |
| Compactness | $p^2/A$ |
| Circularity | $4\pi A/p^2$ (1 for a disc) |
| Effective diameter | $2\sqrt{A/\pi}$ |
| Eccentricity | from the eigenvalues of the covariance of the pixel coordinates |
| Solidity | area / convex hull area |
| Mean, median, max, min | of grey values |

**Example.** A $10\times10$ square: $A=100$, $p=40$, compactness 16, circularity $4\pi(100)/1600=0.785$.

## Topological descriptors

Unchanged by stretching: number of connected components $C$, number of holes $H$, **Euler number** $E=C-H$. The letter A has $E=0$, B has $E=-1$, C has $E=1$.

## Moment invariants

$$m_{pq}=\sum_x\sum_y x^py^qf(x,y), \quad \mu_{pq}=\sum\sum(x-\bar x)^p(y-\bar y)^qf, \quad \eta_{pq}=\frac{\mu_{pq}}{\mu_{00}^{(p+q)/2+1}}$$

with $\bar x=m_{10}/m_{00}$, $\bar y=m_{01}/m_{00}$. Central moments give translation invariance, normalisation gives scale invariance, and Hu's seven combinations add rotation, for example $\phi_1=\eta_{20}+\eta_{02}$.

## Principal components as descriptors

Treat data points (pixel coordinates or band values) as vectors. Compute the mean $\mathbf m$ and covariance $\mathbf C$, then its eigenvalues and eigenvectors. The eigenvector with the largest eigenvalue is the direction of maximum variance. The transform $\mathbf y=A(\mathbf x-\mathbf m)$ (rows of $A$ are eigenvectors) decorrelates the data.

**Worked example.** Points with $x=\{2,3,4,5,6,7\}$, $y=\{1,3,4,4,6,6\}$.

- Mean $(4.5,\ 4)$.
- Sample covariance (divide by $N-1$): $\begin{bmatrix}3.5&3.4\\3.4&3.6\end{bmatrix}$.
- Eigenvalues from $\lambda^2-7.1\lambda+1.04=0$: $6.950$ and $0.150$.
- Principal direction $(0.702,\ 0.712)$, about $45^\circ$. Second direction is perpendicular.
- It carries $6.950/7.1=97.9\%$ of the variance.

Uses: aligning an object to its major axis, and reducing dimensions of multispectral data.

## Quadtree representation

A quadtree stores a region by splitting the square into four quadrants until each is uniform. An $8\times8$ mask whose left half is foreground needs only the root and four leaves, instead of 64 pixels. A checkerboard of single pixels needs the full tree and saves nothing. So the method suits large uniform regions, and it arises naturally as the output of split and merge segmentation.

## Common mistakes

- Dividing by $N$ in one place and $N-1$ in another without saying so.
- Calling area a topological property.

## Exam notes

**Memorise:** compactness, circularity, Euler number, PCA steps.

**Likely questions**

1. *Most compact shape?* A disc.
2. *Euler number of a ring?* 0.
3. *Why PCA?* Rotation normalisation and data reduction.
