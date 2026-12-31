---
title: "VC Dimension"
summary: "Shattering, the Vapnik-Chervonenkis dimension of common classes with proofs, and generalisation bounds."
---

# VC Dimension

How flexible is a classifier family? The **Vapnik–Chervonenkis (VC) dimension** answers: how many points can it label in **every** possible way? It works even when the family is infinite.

## 1. Definitions

A set of points $\{x_1, \dots, x_m\}$ is **shattered** by $H$ if for each of the $2^m$ labellings there is some $h \in H$ producing it.

$VC(H)$ is the size of the **largest** set that $H$ shatters. If arbitrarily large sets can be shattered it is infinite.

To prove $VC(H) = d$ you must show **both**:

1. **Lower bound:** there **exists** one set of $d$ points that is shattered.
2. **Upper bound:** **no** set of $d+1$ points is shattered.

It is "there exists" for the first and "for all" for the second. Some sets of size $d$ may fail to be shattered (three points on a line, for lines in the plane); that does not matter.

## 2. Standard results

| Class | VC dimension |
|---|---|
| Thresholds $[x \ge t]$ | 1 |
| Intervals on a line | 2 |
| Union of $k$ intervals | $2k$ |
| Axis-aligned rectangles in the plane | 4 |
| Discs in the plane | 3 |
| Halfspaces (linear classifiers with bias) in $\mathbb{R}^d$ | $d+1$ |
| Halfspaces through the origin in $\mathbb{R}^d$ | $d$ |
| $[\sin(\omega x) > 0]$, one parameter | infinite |
| 1-nearest neighbour | infinite |
| Finite $H$ | at most $\lfloor\log_2\lvert H\rvert\rfloor$ |

The sine example shows that VC dimension is **not** the number of parameters.

## 3. Proofs

### Intervals: $d = 2$

Two points $x_1 < x_2$: labellings 00, 10, 01, 11 are each produced by a suitable interval. For any three points $x_1 < x_2 < x_3$, the labelling 1, 0, 1 is impossible, because an interval containing $x_1$ and $x_3$ contains $x_2$.

### Lines in the plane: $d = 3$

![A line can realise the shown labellings of three points but not the XOR labelling of four points](vc-lines.svg)

**Lower bound.** Take three points not on one line. All 8 labellings work: all same (put the line far away), or one point differs (draw a line cutting it off).

**Upper bound.** Take any four points. By **Radon's theorem** they can be split into two groups whose convex hulls intersect. Either one point lies inside the triangle of the other three, or two segments cross (or the points are collinear, a degenerate case of the same thing). Label one group $+$ and the other $-$. A half-plane containing a group contains its convex hull, so no line can separate two intersecting hulls.

The same argument with $d+2$ points proves the upper bound $d+1$ in $\mathbb{R}^d$. The lower bound uses the origin and the $d$ unit vectors.

### Axis-aligned rectangles: $d = 4$

Four points in a diamond shape can be shattered. In any five points, take the leftmost, rightmost, topmost and bottommost. Label these (at most four) positive and a remaining point negative. Any rectangle containing the extremes contains the remaining point.

## 4. Generalisation bound

One classical form (due to Vapnik), for 0-1 loss: with probability at least $1-\delta$, for every $h \in H$ with VC dimension $d$ and $m > d$ samples,

$$R(h) \le \hat R(h) + \sqrt{\frac{d\left(\ln\frac{2m}{d} + 1\right) + \ln\frac4\delta}{m}}$$

> [!NOTE]
> Constants and log terms differ between books. Write the form your course uses. The important behaviour is that the gap shrinks roughly like $\sqrt{(d/m)\ln(m/d)}$.

Sample complexity orders:

| Setting | Examples needed |
|---|---|
| Realizable | $O\!\left(\dfrac{d\ln(1/\varepsilon) + \ln(1/\delta)}{\varepsilon}\right)$ |
| Agnostic | $O\!\left(\dfrac{d + \ln(1/\delta)}{\varepsilon^2}\right)$ |

**Fundamental theorem of statistical learning:** for binary classification with 0-1 loss, $H$ is PAC learnable **if and only if** its VC dimension is finite.

## 5. Worked example

A linear classifier in the plane ($d = 3$) is trained on $m = 1000$ points with training error $0.08$. Take $\delta = 0.05$.

1. $\ln(2m/d) = \ln(666.67) = 6.502$.
2. $d(6.502 + 1) = 3 \times 7.502 = 22.507$.
3. $\ln(4/\delta) = \ln 80 = 4.382$.
4. Sum $26.889$, divided by $1000$ gives $0.026889$.
5. Square root: $0.164$.

So with 95 percent confidence, $R(h) \le 0.08 + 0.164 = 0.244$.

With $m = 100{,}000$ the term becomes $\sqrt{(3(\ln 66666.7 + 1) + 4.382)/100000} = 0.0202$.

```python
from math import log, sqrt

gap = lambda m, d, delta=0.05: sqrt((d * (log(2 * m / d) + 1) + log(4 / delta)) / m)
print(f"{gap(1000, 3):.4f} {0.08 + gap(1000, 3):.4f}")
print(f"{gap(100000, 3):.4f}")
```

Output:

```text
0.1640 0.2440
0.0202
```

## Common mistakes

- Proving only that some set of $d+1$ points fails. **All** such sets must fail.
- Saying VC dimension equals the number of parameters.
- Writing $d$ instead of $d+1$ for halfspaces with a bias term.
- Reading the bound as an estimate of the error. It is a worst-case upper limit and is often loose.
- Expecting high VC dimension to mean bad test error. Margins and regularisation can control it: large-margin classifiers generalise well even in very high dimensions.

## Exam notes

**Memorise:** the definition of shattering, the two-part proof, and thresholds 1, intervals 2, rectangles 4, halfspaces $d+1$.

**Likely questions**

1. **VC dimension of lines in 2D, with proof idea?** 3: shatter a triangle; XOR or point-in-triangle defeats any 4.
2. **VC dimension of a finite class of size 100?** At most $\lfloor\log_2 100\rfloor = 6$.
3. **Give a one-parameter class with infinite VC dimension.** $[\sin(\omega x) > 0]$.
4. **Why does VC dimension matter?** It controls the number of samples needed for generalisation.
