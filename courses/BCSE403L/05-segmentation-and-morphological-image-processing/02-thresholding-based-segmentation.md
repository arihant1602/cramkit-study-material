---
title: "Thresholding: Global, Otsu and Adaptive"
summary: "Iterative global thresholding and Otsu's method worked step by step, plus variable thresholds."
---

# Thresholding: Global, Otsu and Adaptive

## Idea

$$g(x,y)=\begin{cases}1 & f(x,y)>T\\0 & f(x,y)\le T\end{cases}$$

Works when the histogram has two well separated peaks. **Global** uses one $T$; **variable** (local) lets $T$ change across the image. Noise, small objects and uneven illumination fill in the valley and cause failure.

## Basic global algorithm

1. Choose an initial $T$ (often the mean).
2. Split into $G_1$ (values $>T$) and $G_2$ (values $\le T$).
3. Compute means $m_1,m_2$.
4. $T_{new}=\frac12(m_1+m_2)$.
5. Repeat until the change is below $\Delta T$.

### Worked example 1

$$f=\begin{bmatrix}20&30&35&200\\25&40&210&220\\30&190&205&215\\45&50&180&230\end{bmatrix}$$

Start $T=35$, stop when the change is below 0.5.

| $T$ | pixels in $G_1$ | $m_1$ | pixels in $G_2$ | $m_2$ | new $T$ |
| --- | --- | --- | --- | --- | --- |
| 35 | 11 | 162.27 | 5 | 28.00 | 95.14 |
| 95.14 | 8 | 206.25 | 8 | 34.38 | 120.31 |
| 120.31 | 8 | 206.25 | 8 | 34.38 | 120.31 |

$T=120.31$. Binary image:

$$\begin{bmatrix}0&0&0&1\\0&0&1&1\\0&1&1&1\\0&0&1&1\end{bmatrix}$$

## Otsu's method

Choose $k$ to **maximise the between class variance**. With normalised histogram $p_i$:

$$P_1(k)=\sum_{i=0}^k p_i,\quad m(k)=\sum_{i=0}^k ip_i,\quad m_G=\sum_{i=0}^{L-1}ip_i$$

$$\sigma_B^2(k)=\frac{[m_GP_1(k)-m(k)]^2}{P_1(k)[1-P_1(k)]}$$

Equivalently $\sigma_B^2=P_1P_2(m_1-m_2)^2$. **Separability** $\eta=\sigma_B^2(k^*)/\sigma_G^2$, between 0 and 1. If several $k$ tie, average them.

### Worked example 2

Six levels with counts $n=\{3,5,4,1,2,6\}$, total 21.

| $k$ | $P_1$ | $m(k)$ | $\sigma_B^2$ |
| --- | --- | --- | --- |
| 0 | 0.143 | 0 | 1.102 |
| 1 | 0.381 | 0.238 | 2.331 |
| 2 | 0.571 | 0.619 | **2.953** |
| 3 | 0.619 | 0.762 | 2.921 |
| 4 | 0.714 | 1.143 | 2.359 |
| 5 | 1.000 | 2.571 | undefined (one class empty) |

$m_G=2.571$. So $k^*=2$: levels 0 to 2 are one class, 3 to 5 the other. $\sigma_G^2=3.483$, $\eta=0.848$, a good separation.

## Improving a global threshold

- **Smooth first** to sharpen the histogram peaks.
- Build the histogram only from pixels **near edges** (select with a gradient or Laplacian), so that small objects count more.
- **Multiple thresholds**: Otsu extends to $K$ classes by maximising $\sum P_k(m_k-m_G)^2$.

## Variable thresholding

- **Image partitioning**: split into blocks and run Otsu in each.
- **Local statistics**: $T_{xy}=a\,\sigma_{xy}+b\,m_{xy}$.
- **Moving average** along scan lines, good for scanned text with shading.

| | Global | Adaptive |
| --- | --- | --- |
| Cost | low | higher |
| Uneven light | fails | works |
| Parameters | none with Otsu | window and constants |

## Choosing the initial threshold

The final value usually does not depend much on the start when the histogram is clearly bimodal. In example 1, starting at the image mean (120.31) converges immediately, while starting at 35 needs two updates. A start outside the range of the data is invalid, because one group would be empty and its mean undefined.

## Common mistakes

- Averaging the two pixel counts instead of the two means.
- Using $T$ as the mean of all pixels after the first step.

## Exam notes

**Memorise:** iterative steps, $\sigma_B^2$.

**Likely questions**

1. *When is global thresholding suitable?* Bimodal histogram, even lighting.
2. *What does Otsu maximise?* Between class variance.
3. *Effect of noise?* Peaks overlap, errors rise.
