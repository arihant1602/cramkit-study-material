---
title: "Block Truncation Coding (BTC)"
summary: "A lossy block coder that keeps each block's mean and standard deviation using one bit per pixel."
---

# Block Truncation Coding (BTC)

## Idea

For each small block (usually $4\times4$), send a **1 bit map** saying which pixels are above the mean, plus **two grey levels**. The levels are chosen so the block keeps its original **mean and standard deviation**.

## Procedure

With $n$ pixels in the block:

1. Mean $\bar x=\frac1n\sum x_i$ and second moment $\overline{x^2}=\frac1n\sum x_i^2$.
2. $\sigma=\sqrt{\overline{x^2}-\bar x^2}$.
3. Bitmap: 1 if $x_i\ge\bar x$, else 0. Let $q$ = number of 1s.
4. Levels:

$$a=\bar x-\sigma\sqrt{\frac{q}{n-q}}, \qquad b=\bar x+\sigma\sqrt{\frac{n-q}{q}}$$

5. Decode: 0 becomes $a$, 1 becomes $b$.

**Where the formulas come from.** Require $(n-q)a+qb=n\bar x$ and $(n-q)a^2+qb^2=n\overline{x^2}$, and solve for $a,b$.

## Worked example

$$x=\begin{bmatrix}60&62&120&130\\58&65&128&140\\55&70&135&150\\50&75&145&155\end{bmatrix}$$

- $\bar x=99.875$, $\overline{x^2}=11508.875$, $\sigma=39.16$
- Bitmap: every row is $0\,0\,1\,1$, so $q=8$
- $a=99.875-39.16=60.71\to61$
- $b=99.875+39.16=139.04\to139$

$$\hat x=\begin{bmatrix}61&61&139&139\\61&61&139&139\\61&61&139&139\\61&61&139&139\end{bmatrix}$$

The reconstruction has mean 100 and $\sigma=39$, close to the original. MSE $=90.875$, PSNR $\approx28.5$ dB.

## Bit rate

16 bits bitmap + 8 + 8 for the levels = **32 bits for 16 pixels = 2 bpp**, so $C=4$ for 8 bit images. Sending $\bar x$ and $\sigma$ instead of $a,b$ costs the same.

## Properties

| Good | Bad |
| --- | --- |
| very simple and fast | only ratio 4 |
| keeps edges sharp | false contours in smooth areas |
| error stays inside a block | blocky, ragged edges |

**Variant:** Absolute Moment BTC sets $a$ and $b$ to the means of the low and high groups, which needs no square root.

For a flat block ($\sigma=0$, every pixel $\ge\bar x$, $q=n$) the formula for $a$ divides by zero; simply output the mean.

## BTC against JPEG

BTC works directly on pixel values with a fixed ratio of 4 and needs only means and square roots, so encoder and decoder are tiny. JPEG transforms each block, reaches much higher ratios at similar quality, but costs far more computation. BTC also has a constant bit rate, which makes it easy to locate any block in memory, a property used in texture compression on graphics hardware.

## Common mistakes

- Using the sample standard deviation with $n-1$.
- Swapping the two square root ratios.

## Exam notes

**Memorise:** $a$, $b$ formulas and the 2 bpp figure.

**Likely questions**

1. *What is preserved?* Block mean and standard deviation.
2. *Is it lossy?* Yes.
3. *Effect of bigger blocks?* Higher ratio, more visible error.
