---
title: "Lossless and Lossy Compression"
summary: "Redundancy, compression ratio, entropy, fidelity criteria and the general codec."
---

# Lossless and Lossy Compression

## Idea

Images contain more bits than their information needs. Compression removes the excess, called **redundancy**.

| Redundancy | Meaning | Removed by |
| --- | --- | --- |
| Coding | codes longer than needed | Huffman, arithmetic |
| Spatial or temporal | neighbouring pixels are similar | run length, prediction, transforms |
| Irrelevant information | detail the eye does not notice | quantisation |

## Measures

With $b$ bits originally and $b'$ after compression:

$$C=\frac{b}{b'}, \qquad R=1-\frac1C \ \text{(relative redundancy)}$$

Average code length and entropy (bits per symbol):

$$L_{avg}=\sum_kp_k\,l_k, \qquad H=-\sum_kp_k\log_2p_k, \qquad \eta=\frac{H}{L_{avg}}$$

**Shannon's noiseless coding limit:** no lossless code for independent symbols can average fewer than $H$ bits per symbol.

**Example.** A $256\times256$ 8 bit image (524,288 bits) stored in 65,536 bits has $C=8$, $R=0.875$, and a bit rate of 1 bit per pixel.

## Lossless against lossy

| | Lossless | Lossy |
| --- | --- | --- |
| Reconstruction | exact | approximate |
| Typical ratio | about 2 to 4 for photographs | 10 or far more |
| Methods | Huffman, arithmetic, LZW, run length, predictive | BTC, JPEG, wavelet with quantisation |
| Formats | PNG, TIFF (LZW), GIF | JPEG, most video |
| Use | medical, legal, archive, text | web, photos, video |

The irreversible step in lossy coding is **quantisation**.

## The general system

```mermaid
flowchart LR
    A["f"] --> B["Mapper (transform)"]
    B --> C["Quantiser (lossy only)"]
    C --> D["Symbol coder"]
    D --> E["Channel or storage"]
    E --> F["Symbol decoder"]
    F --> G["Inverse mapper"]
    G --> H["f hat"]
```

## Fidelity criteria

$$\text{RMSE}=\sqrt{\frac1{MN}\sum(\hat f-f)^2}, \qquad \text{PSNR}=10\log_{10}\frac{255^2}{\text{MSE}}$$

$$\text{SNR}_{ms}=\frac{\sum\hat f^2}{\sum(\hat f-f)^2}$$

**Subjective** criteria are human ratings; they matter because equal MSE can look very different.

**Example.** MSE $=16$ gives PSNR $=10\log_{10}(65025/16)=36.1$ dB. Above about 35 dB the difference is usually hard to see.

## Run length coding, a simple lossless method

Row $255,255,255,255,0,0,255,255$ becomes $(255,4),(0,2),(255,2)$. It helps binary and flat images and can **expand** noisy ones.

## Predictive coding in brief

Send the difference from the previous pixel instead of the pixel. Row $100,102,103,103,105$ becomes $100,2,1,0,2$. The differences are small and repeat often, so their entropy is lower and Huffman coding does better. The decoder adds them back, so this is lossless. Quantising the differences makes it lossy (as in DPCM).

## Choosing for an application

| Data | Choice | Reason |
| --- | --- | --- |
| Diagnostic X-ray | lossless | a lost detail may change a diagnosis |
| Scanned contract | lossless binary coding | text must stay sharp |
| Holiday photo | JPEG | large saving, loss not noticed |
| Master copy that will be edited | lossless | repeated lossy saves accumulate error |

## Common mistakes

- Reporting $C$ upside down.
- Saying lossless can reach any ratio.
- Calling GIF lossy for greyscale data. LZW itself is lossless; reducing colours is what loses data.

## Exam notes

**Memorise:** $C$, $R$, $H$, $\eta$, PSNR.

**Likely questions**

1. *Which redundancy does Huffman remove?* Coding redundancy.
2. *Which step makes JPEG lossy?* Quantisation (also rounding and colour subsampling).
3. *Entropy of four equally likely symbols?* 2 bits.
