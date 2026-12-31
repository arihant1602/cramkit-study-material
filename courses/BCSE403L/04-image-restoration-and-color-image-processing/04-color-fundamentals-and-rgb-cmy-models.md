---
title: "Colour Fundamentals, RGB, CMY and CMYK"
summary: "Primaries, chromaticity, the RGB cube, pigment models, pseudocolour and colour depth."
---

# Colour Fundamentals, RGB, CMY and CMYK

## Why colour

Humans tell apart thousands of colours but only a few dozen grey shades, and colour makes objects easier to find.

## Basics

The eye has three cone types, with roughly **65%** sensitive to red, **33%** to green and **2%** to blue light. So colours are seen as mixtures of three **primaries**. The CIE standard wavelengths are blue 435.8 nm, green 546.1 nm, red 700 nm.

| | Additive (light) | Subtractive (pigment) |
| --- | --- | --- |
| Primaries | R, G, B | C, M, Y |
| Secondaries | cyan, magenta, yellow | red, green, blue |
| All three | white | black |
| Used by | screens, cameras | printers |

A colour is described by **brightness**, **hue** (dominant wavelength) and **saturation** (purity, how little white is mixed in). Hue plus saturation is **chromaticity**.

With tristimulus values $X,Y,Z$: $x=X/(X+Y+Z)$, $y=Y/(X+Y+Z)$, $z=1-x-y$. The **CIE chromaticity diagram** plots $(x,y)$; pure spectral colours lie on the boundary. Three real primaries span only a triangle inside it, so they cannot produce every colour.

## RGB model

A unit cube with $R,G,B$ axes. Black at $(0,0,0)$, white at $(1,1,1)$, the grey scale along the diagonal. With 8 bits per channel there are $2^{24}=16{,}777{,}216$ colours. The **safe web colours** are $6^3=216$.

## CMY and CMYK

With values in $[0,1]$:

$$\begin{bmatrix}C\\M\\Y\end{bmatrix}=\begin{bmatrix}1\\1\\1\end{bmatrix}-\begin{bmatrix}R\\G\\B\end{bmatrix}$$

Equal CMY inks give a muddy black, so printers add black $K$:

$$K=\min(C,M,Y), \qquad C'=\frac{C-K}{1-K}, \text{ and likewise } M', Y' \quad (K<1)$$

If $K=1$, set $C'=M'=Y'=0$.

**Worked example 1.** $RGB=(0.2,0.6,0.4)$. $CMY=(0.8,0.4,0.6)$. $K=0.4$. $C'=0.4/0.6=0.667$, $M'=0$, $Y'=0.2/0.6=0.333$.

## Luminance

$$Y = 0.299R+0.587G+0.114B$$

**Example.** $(200,100,50)$ gives $124.2$. Green contributes most, blue least.

## Pseudocolour processing

Assign colours to grey values to make differences visible: **intensity slicing** (one colour per band of grey) or three separate transforms giving R, G and B. Used in thermal imaging and medical scans.

## Choosing a model

| Model | Best for |
| --- | --- |
| RGB | capture and display |
| CMY, CMYK | printing |
| HSI, HSV | describing and segmenting by colour |
| YCbCr | compression (brightness separate from colour) |
| L\*a\*b\* | perceptually even differences |

## Full colour against pseudocolour

**Full colour** processing works on images acquired with a colour sensor. **Pseudocolour** adds colour to a grey image for viewing and adds no information. In intensity slicing for a thermal image, for example, levels 0 to 84 may be shown blue, 85 to 169 green and 170 to 255 red, so a warm spot is seen at once. A grey value of 200 would be displayed as $(255,0,0)$.

Device dependence matters: the same RGB triple can look different on two screens, so printing and colour critical work convert through a device independent space such as CIE XYZ or L\*a\*b\*.

## Common mistakes

- Applying $1-RGB$ to 0..255 values without using $255-$.
- Calling magenta a primary of light.

## Exam notes

**Memorise:** cone percentages, CMY and CMYK formulas, luminance weights.

**Likely questions**

1. *Why K in printing?* True black, less ink, cheaper.
2. *Complement of yellow?* Blue.
3. *Bits for true colour?* 24.
