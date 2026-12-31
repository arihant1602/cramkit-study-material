---
title: "HSI and HSV Colour Models and Conversions"
summary: "Conversion formulas between RGB and HSI or HSV, with the three hue sectors worked."
---

# HSI and HSV Colour Models and Conversions

## Idea

**Hue** says which colour (an angle from red), **saturation** how pure, and **intensity** or **value** how bright. This separates colour from brightness, so shadows affect mainly one component.

Hue: red $0^\circ$, yellow $60^\circ$, green $120^\circ$, cyan $180^\circ$, blue $240^\circ$, magenta $300^\circ$.

## RGB to HSI (RGB in [0,1])

$$\theta=\cos^{-1}\left\{\frac{\frac12[(R-G)+(R-B)]}{\sqrt{(R-G)^2+(R-B)(G-B)}}\right\}, \quad H=\begin{cases}\theta & B\le G\\360-\theta & B>G\end{cases}$$

$$S=1-\frac{3\min(R,G,B)}{R+G+B}, \qquad I=\frac{R+G+B}3$$

**Worked example 1.** $(0.2,0.4,0.6)$: numerator $=\frac12(-0.2-0.4)=-0.3$; denominator $=\sqrt{0.04+(-0.4)(-0.2)}=0.3464$; $\theta=150^\circ$. $B>G$, so $H=210^\circ$. $S=1-0.6/1.2=0.5$. $I=0.4$.

## HSI to RGB: three sectors

In each sector, compute three quantities. Let $h$ be the hue **after** subtracting the sector start:

$$a=I(1-S), \qquad b=I\left[1+\frac{S\cos h}{\cos(60^\circ-h)}\right], \qquad c=3I-(a+b)$$

| Sector | $h$ | R | G | B |
| --- | --- | --- | --- | --- |
| RG, $0\le H<120$ | $H$ | $b$ | $c$ | $a$ |
| GB, $120\le H<240$ | $H-120$ | $a$ | $b$ | $c$ |
| BR, $240\le H\le360$ | $H-240$ | $c$ | $a$ | $b$ |

**Worked example 2.** $H=40^\circ$, $S=0.6$, $I=0.5$ (RG sector): $B=0.2$, $R=0.5[1+0.6\cos40/\cos20]=0.745$, $G=1.5-(0.2+0.745)=0.555$.

**Worked example 3.** $H=200^\circ$, $S=0.6$, $I=0.4$ (GB, $h=80$): $R=0.16$, $G=0.4[1+0.6\cos80/\cos(-20)]=0.444$, $B=1.2-0.604=0.596$.

**Worked example 4.** $H=300^\circ$, $S=0.4$, $I=0.5$ (BR, $h=60$): $G=0.3$, $B=0.5[1+0.4\cos60/\cos0]=0.6$, $R=1.5-0.9=0.6$. A magenta, as expected.

Multiply by 255 for 8 bit display. If a value exceeds 1, that HSI triple lies outside the RGB cube; clip it.

## HSV and RGB

$V=\max$, $S=(\max-\min)/\max$ (0 if $\max=0$). With $\Delta=\max-\min$:

| Max is | $H$ (degrees) |
| --- | --- |
| R | $60\times[(G-B)/\Delta \bmod 6]$ |
| G | $60\times[(B-R)/\Delta+2]$ |
| B | $60\times[(R-G)/\Delta+4]$ |

**HSV to RGB:** $C=VS$, $X=C(1-\lvert (H/60 \bmod 2)-1\rvert)$, $m=V-C$. Pick $(R_1,G_1,B_1)$ by sector: $(C,X,0)$, $(X,C,0)$, $(0,C,X)$, $(0,X,C)$, $(X,0,C)$, $(C,0,X)$ for sectors 0 to 5. Add $m$ to each.

**Worked example 5.** $H=210$, $S=0.5$, $V=0.8$: $C=0.4$, $H/60=3.5$, $X=0.2$, $m=0.4$. Sector 3 gives $(0,0.2,0.4)$, so RGB $=(0.4,0.6,0.8) = (102,153,204)$ in 8 bit. For an $n$ bit display multiply by $2^n-1$ instead of 255.

## HSI against HSV

| | HSI | HSV |
| --- | --- | --- |
| Brightness | average of R, G, B | maximum |
| Pure red brightness | 0.333 | 1.0 |
| Cost | uses $\cos^{-1}$ | only min and max |

For segmentation, threshold **hue** (with a saturation condition, since hue is unreliable near grey). Display still uses RGB because hardware emits red, green and blue light.

## Worked example 6: an orange pixel, RGB to HSI

$(R,G,B)=(0.8,0.4,0.2)$. Numerator $=\frac12(0.4+0.6)=0.5$. Denominator $=\sqrt{0.16+(0.6)(0.2)}=0.529$. $\theta=\cos^{-1}0.945=19.1^\circ$. $B\le G$, so $H=19.1^\circ$ (between red and yellow). $S=1-0.6/1.4=0.571$. $I=1.4/3=0.467$.

## Reading an HSI result

State what the colour looks like: hue gives the name, a saturation near 0 means greyish, intensity near 1 means light. For crop monitoring, healthy leaves sit at green hues, stressed leaves drift toward yellow, and soil is a low saturation orange or brown.

## Common mistakes

- Forgetting to subtract 120 or 240.
- Using the R, G, B order of the first sector everywhere.
- Calculator in radians.

## Exam notes

**Memorise:** $H$, $S$, $I$ formulas and the sector table.

**Likely questions**

1. *Hue of a grey pixel?* Undefined, $S=0$.
2. *Why segment in HSI?* Colour is separated from illumination.
3. *HSI of pure green?* $H=120$, $S=1$, $I=1/3$.
