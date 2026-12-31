---
title: "Image Capturing Devices"
summary: "Digital camera architecture, the image pipeline, JPEG compression, requirements and data rate calculations."
---

# Image Capturing Devices

## The idea

A digital camera turns light into a file. Light passes through a lens onto a **sensor**, the charges are digitised, processed to look natural, compressed and stored. It is a classic embedded design: heavy computation, tight power and cost.

## Sensor types

| Point | CCD | CMOS |
| --- | --- | --- |
| Readout | Charge shifted out to one amplifier | Amplifier at each pixel |
| Power | Higher | Lower |
| Integration with logic | Separate chips | On the same chip |
| Use | Scientific, older cameras | Phones and most cameras |

Each pixel sits under a colour filter, usually a **Bayer pattern** (two green, one red, one blue in each 2 x 2 block).

## Architecture

```mermaid
flowchart LR
    L["Lens, aperture, shutter"] --> S["CMOS or CCD sensor"]
    S --> AD["ADC"]
    AD --> ISP["Image signal processor"]
    ISP --> J["JPEG codec"]
    J --> F["Flash or memory card"]
    M["Microcontroller: buttons, focus and exposure control"] --> L
    M --> S
    ISP <--> R["Frame buffer RAM"]
    ISP --> LCD["Preview LCD"]
    J --> U["USB or wireless"]
```

## The image pipeline

1. **Capture:** expose and read pixels.
2. **Black level correction:** subtract the sensor's dark offset.
3. **Demosaic:** estimate the two missing colours at each pixel.
4. **White balance and colour correction.**
5. **Noise reduction and sharpening.**
6. **Compression:** JPEG.
7. **Store and display.**

## JPEG in brief

1. Convert RGB to YCbCr and usually subsample colour.
2. Split into 8 x 8 blocks.
3. **DCT** turns each block into frequency coefficients.
4. **Quantise**: divide by a table and round. This is the lossy step.
5. Zigzag scan, run length and **Huffman** code.

## Requirements and constraints

| Type | Requirement |
| --- | --- |
| Functional | Capture, preview, compress, store, transfer |
| Performance | Picture saved within about a second |
| Power | Many shots per battery charge |
| Size and cost | Small, inexpensive |
| Quality | Resolution, low noise |

**Design choice:** run JPEG in software (cheap, slow) or in a dedicated codec (fast, low energy, more silicon). Using fixed-point DCT instead of floating point is a common saving on small processors.

## Worked example 1: sizes

A 1600 x 1200 sensor (1.92 megapixels), 24 bit colour.

| Quantity | Calculation | Result |
| --- | --- | --- |
| Raw RGB image | $1600 \times 1200 \times 3$ bytes | 5.76 MB |
| JPEG at 10:1 | $5.76/10$ | about 576 kB |
| Photos on a 16 GB card | $16{,}000/0.576$ | about 27,700 |
| 8 x 8 luminance blocks | $200 \times 150$ | 30,000 |

## Worked example 2: video bandwidth

640 x 480, 16 bits per pixel, 30 frames per second:

$$640 \times 480 \times 16 \times 30 = 147{,}456{,}000\ \text{bits/s} \approx 147\ \text{Mbit/s}$$

This explains why video is compressed by hardware.

## Exposure and focus control

The controller runs feedback loops while you preview:

- **Auto exposure:** measure average brightness, then change shutter time, aperture or gain.
- **Auto focus:** move the lens and keep the position where image contrast (edge sharpness) is highest.
- **Auto white balance:** scale red and blue so that neutral objects look grey.

These are soft real time: a late update only makes the preview lag. Reading rows from the sensor is hard real time, because a missed line cannot be read again.

```text
on shutter press:
    lock focus and exposure
    read sensor into frame buffer
    demosaic, correct colour, reduce noise
    compress to JPEG
    write file to card
    show thumbnail
```

## Attendance camera design sketch

A classroom attendance system captures a frame periodically, detects faces, compares them with enrolled students and marks presence only if seen in most samples. Hardware: camera, processor with accelerator, storage, network. Challenges: lighting, occlusion, look-alikes, photo spoofing (use liveness checks) and privacy (consent, encryption, store features not photos).

## Common mistakes

- Saying JPEG is lossless.
- Placing the ADC after the image processor.
- Forgetting the colour filter and demosaicing.
- Confusing megapixels with file size.

## Exam notes

**Memorise:** pipeline order, block diagram, JPEG steps, size formula.

**Likely questions**

1. *CCD versus CMOS?* CMOS is cheaper, lower power and integrates with logic.
2. *Which JPEG step loses information?* Quantisation.
3. *Why a frame buffer?* Processing needs the whole image or several lines held in memory.
4. *Raw size of a 1024 x 768, 8 bit grey image?* 786,432 bytes.
