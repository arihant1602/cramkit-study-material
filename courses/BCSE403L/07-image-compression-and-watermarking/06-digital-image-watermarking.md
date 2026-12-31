---
title: "Digital Image Watermarking: Visible and Invisible"
summary: "Purpose, requirements, visible blending, invisible LSB embedding and attacks."
---

# Digital Image Watermarking: Visible and Invisible

## Idea

**Watermarking** embeds data into an image so that it stays with it: to show ownership, trace copies or detect tampering. Unlike encryption, the image stays viewable.

```mermaid
flowchart LR
    F["Image f"] --> E["Embedder"]
    W["Watermark w"] --> E
    K["Key"] --> E
    E --> FW["Watermarked image"]
    FW --> C["Distribution and attacks"]
    C --> D["Detector with key"]
    D --> WH["Recovered w"]
```

## Uses

Copyright identification, fingerprinting of each buyer, authentication, copy control, broadcast monitoring.

## Requirements (they conflict)

- **Imperceptibility**: invisible marks must not be noticed.
- **Robustness**: survives compression, noise, cropping, filtering.
- **Capacity**: number of bits hidden.
- **Security**: cannot be found or removed without the key.

## Visible watermarking

$$f_w=(1-\alpha)f+\alpha w, \qquad 0\le\alpha\le1$$

**Example.** $\alpha=0.3$, pixels $f=(100,200)$, $w=(255,0)$ gives $(146.5,\ 140)$. Dark areas brighten under the white mark and bright areas darken under the black mark. Small $\alpha$ is faint.

## Invisible watermarking

### Spatial domain: least significant bit

$$f_w=2\left\lfloor\frac f2\right\rfloor+w, \qquad w\in\{0,1\}, \qquad \text{extract: } w=f_w \bmod 2$$

**Worked example.** $f=(200,113,54,87)$, bits $(1,0,1,1)$ give $f_w=(201,112,55,87)$. MSE $=3/4=0.75$, PSNR $=10\log_{10}(65025/0.75)=49.4$ dB, invisible. But setting all LSBs to zero, or JPEG compression, destroys it.

### Transform domain

Add the mark to DCT or wavelet coefficients. It spreads over many pixels and survives more processing.

$$\text{additive: } c'=c+\alpha w, \qquad \text{multiplicative: } c'=c(1+\alpha w)$$

## Classification

| Basis | Types |
| --- | --- |
| Visibility | visible, invisible |
| Strength | robust (ownership), fragile (tamper detection), semi fragile |
| Domain | spatial, frequency |
| Detection | non blind (needs original), semi blind, blind |

| | Visible | Invisible |
| --- | --- | --- |
| Seen by viewer | yes | no |
| Deters copying | yes | no, but proves ownership |
| Degrades image | yes | hardly |

## Attacks and evaluation

Compression, added noise, filtering, rotation, scaling, cropping, collusion. Imperceptibility is measured by PSNR; recovery by **normalised correlation** $NC=\sum w\hat w/\sqrt{\sum w^2\sum\hat w^2}$ or **bit error rate**.

## Spread spectrum embedding

A robust scheme takes the largest DCT coefficients (excluding DC) and modifies each as $v_i'=v_i(1+\alpha x_i)$, where $x$ is a key generated random sequence. Placing the mark in perceptually important coefficients means an attacker cannot remove it without visibly damaging the image. Detection compares the extracted sequence with $x$ by correlation; a random sequence gives a value near zero, the true one a large peak.

**Example.** A coefficient of 200 with $\alpha=0.1$ and $x=-1$ becomes 180.

## Common mistakes

- Calling watermarking the same as steganography. Steganography hides the existence of a message; watermarking protects the carrier.
- Claiming LSB marks are robust.

## Exam notes

**Memorise:** blending and LSB equations, requirements.

**Likely questions**

1. *Which watermark detects tampering?* Fragile.
2. *Why transform domain?* Robustness.
3. *What is blind detection?* Extraction without the original.
