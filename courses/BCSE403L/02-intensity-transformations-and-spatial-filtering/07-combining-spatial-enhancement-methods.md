---
title: "Combining Spatial Enhancement Methods"
summary: "Chaining sharpening, smoothing, masking and gamma correction when one operation is not enough."
---

# Combining Spatial Enhancement Methods

## Why combine

Each tool fixes one problem and creates another. The Laplacian shows fine detail but amplifies noise. Smoothing removes noise but blurs. A good result usually needs a **chain** in which the weakness of one step is covered by another.

## The classic chain (noisy, dark, low contrast scan such as a bone image)

```mermaid
flowchart TB
    A["a. Original f"] --> B["b. Laplacian of f"]
    A --> C["c. a + b: sharpened, noisy"]
    B --> C
    A --> D["d. Sobel gradient magnitude"]
    D --> E["e. Smooth d with a box filter"]
    C --> F["f. Mask = c x e"]
    E --> F
    A --> G["g. a + f: sharpened"]
    F --> G
    G --> H["h. Power law on g"]
```

| Step | Why |
| --- | --- |
| Laplacian | brings out fine detail |
| Sobel gradient | responds strongly at real edges, weakly to noise in flat areas |
| Smoothing the gradient | gives a soft weight map |
| Product $c \times e$ (mask normalised to 0..1) | keeps sharp detail only near strong edges, suppresses noise elsewhere |
| Add to original | restores the grey tones |
| Gamma with $\gamma<1$ | stretches the dark region |

## Worked example: why the mask helps

**At a small intensity bump (likely detail on a flat area):**

$$\text{window} = \begin{bmatrix}40&40&40\\40&70&40\\40&40&40\end{bmatrix}$$

- $L_4$ response: $4(40) - 4(70) = -120$.
- Sharpened value: $70 - (-120) = 190$.
- Sobel: $g_x = g_y = 0$ by symmetry.

The Laplacian reacts violently to an isolated point, while the gradient at that point is zero. Its neighbours do have nonzero gradient, so after smoothing the weight there is moderate, much less than on a long real edge. The product therefore damps isolated noise more than it damps edges.

**At a noisy impulse** $\begin{bmatrix}60&62&61\\63&200&60\\61&59&62\end{bmatrix}$ the $L_4$ response is $63+60+62+59-800 = -556$. Sharpening alone would push this pixel to 756 (clipped to 255). A $3\times3$ median gives 61, so **remove impulses first, then sharpen**.

## Designing your own chain

| Symptom | Step | Put it |
| --- | --- | --- |
| salt and pepper | median | first |
| Gaussian noise | mild Gaussian | first |
| uneven lighting | subtract or divide by a heavily blurred copy | before thresholding |
| low contrast | stretching or equalisation | after noise removal |
| dark shadows | gamma below 1 or log | near the end |
| soft edges | unsharp mask or Laplacian | after noise removal |

**Order rule:** denoise, correct illumination, fix contrast, sharpen last. Sharpening or equalising first magnifies the noise, which later steps cannot separate from detail.

## Order matters: a short proof by example

For the row $10, 10, 90, 10, 10$ (one impulse), a 3 point median first (replicated ends) gives $10,10,10,10,10$, and sharpening then changes nothing. Sharpening first with $f - f''$ gives $-70, 250, -70$ at the three inner points, clipped to $0, 255, 0$. A median applied afterwards gives $10, 10, 0, 10, 10$: a false dark pixel remains. Median filtering first is correct.

## Exam answer template

1. State the problems visible (noise, contrast, blur, shading).
2. Give one operation per problem with its formula or mask.
3. Give the order and one line of reason each.
4. Say what parameter you would tune.

## A second chain: unevenly lit document

1. Estimate the background with a very large mean filter, much bigger than the letter strokes.
2. Subtract: $d = f_{background} - f$, so dark text on light paper becomes bright on black.
3. Apply a $3\times3$ median to remove specks.
4. Threshold with Otsu.
5. Close with a small element to join broken strokes.

Each step has one job. Thresholding directly would fail, because paper in shadow can be darker than ink in the bright part. **Example:** ink 40 on paper 90 in the shaded corner, and ink 130 on paper 210 in the lit corner. No single $T$ separates ink from paper, since the lit ink (130) is brighter than the shaded paper (90). After subtraction the differences are 50 and 80 for ink and about 0 for paper, and one threshold works.

## Common mistakes

- Listing filters with no order or justification.
- Applying a median and then claiming to recover detail it removed.
- Forgetting to scale and clip between steps.

## Exam notes

**Memorise:** the chain Laplacian, sharpened, Sobel, smoothed Sobel, product, sum, gamma.

**Likely questions**

1. *Why smooth the Sobel image?* To make a continuous mask without speckle.
2. *Why not use only the Laplacian?* It amplifies noise.
3. *Is the result the same if the order changes?* No; median and clipping are non linear.
