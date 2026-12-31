---
title: "Fundamentals of Spatial Filtering and Smoothing Filters"
summary: "Masks, correlation and convolution, padding, box and Gaussian filters and the median filter."
---

# Fundamentals of Spatial Filtering and Smoothing Filters

## Idea

A **mask** (kernel, window) slides over the image. At each position the output pixel is computed from the pixels under the mask.

## Linear filtering

For an $m\times n$ kernel $w$ with $m = 2a+1$, $n=2b+1$:

$$g(x,y) = \sum_{s=-a}^{a}\sum_{t=-b}^{b} w(s,t)\,f(x+s,y+t) \quad \text{(correlation)}$$

**Convolution** uses $f(x-s,y-t)$, which is the same as rotating the kernel by $180^\circ$ first. For symmetric kernels the two give identical results.

**Check with an impulse.** Correlating a single 1 with $w=\begin{bmatrix}1&2&3\\4&5&6\\7&8&9\end{bmatrix}$ produces the kernel rotated by $180^\circ$. Convolving it produces $w$ itself.

## Padding at the border

| Method | Outside pixels are |
| --- | --- |
| Zero | 0 (darkens edges) |
| Replicate | copy of the nearest border pixel |
| Mirror | reflection across the border |
| Wrap | taken from the opposite side (periodic) |

## Smoothing (low pass) filters

Used to reduce noise and small detail. The weights are positive and sum to 1, so flat areas are unchanged.

$$\text{Box: } \frac19\begin{bmatrix}1&1&1\\1&1&1\\1&1&1\end{bmatrix} \qquad \text{Gaussian approx: } \frac1{16}\begin{bmatrix}1&2&1\\2&4&2\\1&2&1\end{bmatrix}$$

A sampled Gaussian is $w(s,t) = K e^{-(s^2+t^2)/2\sigma^2}$. It is **separable** and circularly symmetric. A size of about $6\sigma \times 6\sigma$ captures almost all of it. Separable $m\times n$ filtering costs $m+n$ multiplications per pixel instead of $mn$.

## Order statistic (non linear) filters

| Filter | Output | Removes |
| --- | --- | --- |
| Median | middle value | salt and pepper, keeps edges |
| Max | largest | pepper (dark dots) |
| Min | smallest | salt (bright dots) |

## Worked example

$$f = \begin{bmatrix}10&12&11&13\\12&90&14&12\\11&13&0&15\\14&12&13&11\end{bmatrix}$$

**Pixel (1,1)**, value 90. Window: 10, 12, 11, 12, 90, 14, 11, 13, 0.

- Box: sum $=173$, output $173/9 = 19.2$.
- Median: sorted 0, 10, 11, 11, **12**, 12, 13, 14, 90, output 12.

**Whole image with replicate padding:**

$$\text{box} = \begin{bmatrix}19.8&20.2&20.9&12.4\\20.1&19.2&20.0&11.7\\21.0&19.9&20.0&11.4\\12.8&11.3&11.1&11.1\end{bmatrix} \qquad \text{median} = \begin{bmatrix}12&12&12&13\\12&12&13&13\\12&13&13&12\\13&13&12&11\end{bmatrix}$$

The box filter **spreads** the 90 spike into its neighbours. The median **removes** both the spike and the 0.

**Padding changes only the border.** For pixel (0,0): zero padding box gives 13.8, replicate 19.8, wrap 20.7. The median there is 0 with zero padding, and 12 with replicate or wrap.

**Gaussian at (1,1):** $(10 + 2\cdot12 + 11 + 2\cdot12 + 4\cdot90 + 2\cdot14 + 11 + 2\cdot13 + 0)/16 = 494/16 = 30.9$. It weights the centre more, so it smooths a spike less than the box filter does.

## Choosing

| Noise or goal | Filter |
| --- | --- |
| Gaussian noise | Gaussian or box |
| Salt and pepper | median |
| Extract large objects, ignore small ones | large box, then threshold |
| Remove shading | subtract a heavily smoothed copy, or divide by it |

## Second worked example: the same filter with three paddings

$$f=\begin{bmatrix}10&20&30\\40&50&60\\70&80&90\end{bmatrix}, \qquad \text{kernel } \frac1{16}\begin{bmatrix}1&2&1\\2&4&2\\1&2&1\end{bmatrix}$$

| Padding | Output rows |
| --- | --- |
| zero | $[13.1,\,22.5,\,20.6]$, $[32.5,\,50,\,42.5]$, $[35.6,\,52.5,\,43.1]$ |
| replicate | $[20,\,27.5,\,35]$, $[42.5,\,50,\,57.5]$, $[65,\,72.5,\,80]$ |
| wrap | $[40,\,42.5,\,45]$, $[47.5,\,50,\,52.5]$, $[55,\,57.5,\,60]$ |

For wrap padding, the row above row 0 is row 2 and the column left of column 0 is column 2. So the extended image around pixel $(0,0)$ is rows $[90,70,80]$, $[30,10,20]$, $[60,40,50]$, and the weighted sum is $640/16=40$. The centre value is 50 in all three cases because its window lies fully inside the image.

## Common mistakes

- Forgetting to sort before taking the median.
- Updating the image in place; always read from the original.
- Leaving out the $1/9$ or $1/16$.
- Not stating the padding used.

## Exam notes

**Memorise:** correlation formula, the two kernels, median rule, padding types.

**Likely questions**

1. *Why is the median better for impulse noise?* It never averages the outlier into the result.
2. *Difference between correlation and convolution?* A $180^\circ$ rotation of the kernel.
3. *Effect of a larger kernel?* More smoothing and more blur.
