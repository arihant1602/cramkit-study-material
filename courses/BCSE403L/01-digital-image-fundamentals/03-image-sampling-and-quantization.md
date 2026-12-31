---
title: "Image Sampling and Quantisation"
summary: "Turning a continuous scene into a pixel grid: sampling, quantisation, resolution, storage size and resampling."
---

# Image Sampling and Quantisation

## The idea

A scene is continuous in position and in brightness. A computer needs both to be discrete.

- **Sampling**: discretise the **coordinates** $(x,y)$. It decides how many pixels there are.
- **Quantisation**: discretise the **amplitude** $f$. It decides how many grey levels there are.

For an $M \times N$ image with $L = 2^k$ grey levels, the levels are the integers $0, 1, \ldots, L-1$.

## Storage size

$$b = M \times N \times k \text{ bits}, \qquad \text{bytes} = b/8$$

For colour, multiply by the number of channels.

**Worked example 1.** A $1024 \times 768$ image with 8 bits in each of 3 channels:

$$b = 1024 \times 768 \times 24 = 18{,}874{,}368 \text{ bits} = 2{,}359{,}296 \text{ bytes} = 2304 \text{ KB} = 2.25 \text{ MB}$$

(1 KB = 1024 bytes.) A real BMP file adds a small header, and pads each row to a multiple of 4 bytes.

**Worked example 2.** A $500 \times 400$ image with **10 bits per channel**, 3 channels: $500\times400\times30 = 6{,}000{,}000$ bits $= 750{,}000$ bytes $= 732.4$ KB.

## Spatial and intensity resolution

- **Spatial resolution**: the smallest detail that can be seen, stated as line pairs per unit distance or dots per inch. A pixel count alone means nothing without the physical size.
- **Intensity resolution**: the smallest change in intensity that can be seen, usually given as $k$ bits.

| Reduced | Visible defect |
| --- | --- |
| Number of samples | blockiness (checkerboard), jagged edges, loss of fine detail |
| Number of levels | **false contouring**: ridge like bands in smooth areas, clear at 16 levels or fewer |

Images with a lot of detail tolerate few grey levels better than smooth images do.

## Sampling theorem and aliasing

A band limited signal can be recovered if the sampling rate is more than twice its highest frequency: $f_s > 2 f_{max}$. If not, high frequencies appear as false low ones. This is **aliasing**, seen as **Moiré patterns** on fine stripes. The cure is to **blur before shrinking**.

## Quantisation by uniform intervals

To go from 256 levels to $2^k$ levels, use a step $\Delta = 256/2^k$:

$$q = \left\lfloor \frac{f}{\Delta} \right\rfloor, \qquad \hat f = q\Delta + \frac{\Delta}{2}$$

**Worked example 3.** Quantise the pixels 12, 70, 130, 200, 255 to 2 bits ($\Delta = 64$).

| $f$ | 12 | 70 | 130 | 200 | 255 |
| --- | --- | --- | --- | --- | --- |
| code $q$ | 0 | 1 | 2 | 3 | 3 |
| reconstructed $\hat f$ | 32 | 96 | 160 | 224 | 224 |

The error is **quantisation error** and is at most $\Delta/2$. It cannot be undone.

## Downsampling methods

Take the image

$$f = \begin{bmatrix}10&20&30&40\\50&60&70&80\\15&25&35&45\\55&65&75&85\end{bmatrix}$$

and reduce it to $2\times2$.

| Method | Rule | Result (rows) |
| --- | --- | --- |
| Point subsampling | keep every second row and column | $[10, 30]$, $[15, 35]$ |
| Average pooling | mean of each $2\times2$ block | $[35, 55]$, $[40, 60]$ |
| Max pooling | maximum of each block | $[60, 80]$, $[65, 85]$ |
| Median | median of each block | $[35, 55]$, $[40, 60]$ |

Point subsampling is fastest but aliases. Averaging first smooths away the detail that would alias.

## Upsampling (zooming) by interpolation

| Method | Uses | Quality |
| --- | --- | --- |
| Nearest neighbour | 1 pixel | blocky, staircase edges |
| Bilinear | 4 pixels | smoother, slight blur |
| Bicubic | 16 pixels | best detail of the three |

Bilinear interpolation inside a unit square, at offsets $a$ (down) and $b$ (right):

$$v = (1-a)(1-b)v_{00} + (1-a)b\,v_{01} + a(1-b)v_{10} + ab\,v_{11}$$

**Worked example 4.** $v_{00}=10$, $v_{01}=20$, $v_{10}=50$, $v_{11}=60$, $a = 0.25$, $b = 0.5$:

$$v = 0.75(0.5)(10) + 0.75(0.5)(20) + 0.25(0.5)(50) + 0.25(0.5)(60) = 25$$

## Representation of intensity

The **dynamic range** of an image is set by the levels actually used, not by the levels available. An 8 bit image whose values lie between 100 and 150 has low contrast even though 256 codes exist. Images with a large dynamic range that must be preserved, such as X-ray or satellite data, are stored with 12 or 16 bits, giving 4096 or 65,536 levels. For example, a $2048\times2048$ X-ray at 12 bits needs $50{,}331{,}648$ bits, which is 6 MB when packed tightly and 8 MB if each pixel is stored in 2 bytes.

## Common mistakes

- Mixing up sampling (position) and quantisation (value).
- Using $L$ instead of $k = \log_2 L$ in the storage formula.
- Forgetting the 3 channels for colour.
- Claiming that interpolation recovers lost detail. It only estimates.

## Exam notes

**Memorise:** $b = MNk$; $L = 2^k$; aliasing and false contouring; the three interpolation methods.

**Likely questions**

1. *How does sampling affect quality?* Fewer samples lower spatial resolution and cause blockiness and aliasing.
2. *How does quantisation affect quality?* Fewer levels cause false contouring.
3. *Bytes needed for a $256\times256$ image with 64 levels?* $k=6$, $65536\times6/8 = 49{,}152$ bytes.
4. *Why smooth before downsampling?* To remove frequencies the smaller grid cannot represent.
