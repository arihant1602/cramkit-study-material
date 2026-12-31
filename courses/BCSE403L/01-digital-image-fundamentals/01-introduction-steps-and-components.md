---
title: "Digital Image, Applications, Steps and System Components"
summary: "What a digital image is, where image processing is used, the fundamental processing steps and the parts of an image processing system."
---

# Digital Image, Applications, Steps and System Components

## The idea in plain language

A photograph on a computer is a grid of numbers. Each cell of the grid is a **pixel** and its number says how bright that spot is. Image processing means doing arithmetic on this grid so that the picture looks better, or so that a machine can find things in it.

## Precise definitions

An image is a two-dimensional function $f(x,y)$, where $(x,y)$ are spatial coordinates and the value of $f$ is the **intensity** (grey level) at that point. When $x$, $y$ and $f$ are all finite and discrete, it is a **digital image**.

A digital image with $M$ rows and $N$ columns is written as a matrix

$$f = \begin{bmatrix} f(0,0) & f(0,1) & \cdots & f(0,N-1) \\ f(1,0) & f(1,1) & \cdots & f(1,N-1) \\ \vdots & \vdots & & \vdots \\ f(M-1,0) & f(M-1,1) & \cdots & f(M-1,N-1) \end{bmatrix}$$

The convention used here: origin at the top left, $x$ counts rows downward, $y$ counts columns to the right.

| Image type | Values per pixel | Range for usual storage |
| --- | --- | --- |
| Binary | 1 | 0 or 1 |
| Greyscale | 1 | 0 to 255 (8 bit) |
| Colour (RGB) | 3 | 0 to 255 each (24 bit) |
| Multispectral | many bands | depends on sensor |

## Image formation model

The value recorded at a point is the product of how much light falls on the scene and how much of it the object reflects:

$$f(x,y) = i(x,y)\,r(x,y), \qquad 0 < i(x,y) < \infty,\quad 0 \le r(x,y) \le 1$$

- $i(x,y)$: **illumination**, set by the light source. It changes slowly across a scene.
- $r(x,y)$: **reflectance**, set by the material. It changes sharply at object edges. For X-ray imaging this becomes transmissivity.

```mermaid
flowchart LR
    S["Light source: illumination i"] --> O["Object: reflectance r"]
    O --> L["Lens"]
    L --> P["Sensor plane: f = i x r"]
```

**Example.** A surface under 800 units of illumination with reflectance 0.05 gives $f = 40$. White paper (reflectance 0.8) under 100 units gives $f = 80$. So a dark object in strong light can be recorded as darker or brighter than a light object in weak light, depending on both factors.

## Three levels of processing

| Level | Input | Output | Examples |
| --- | --- | --- | --- |
| Low | image | image | noise removal, contrast enhancement, sharpening |
| Mid | image | attributes | segmentation, edge and region description |
| High | attributes | understanding | recognising objects, interpreting a scene |

## Applications, grouped by energy source

| Source | Applications |
| --- | --- |
| Gamma rays | nuclear medicine bone scans, PET |
| X-rays | radiography, CT, baggage inspection, circuit board checks |
| Ultraviolet | fluorescence microscopy, lithography |
| Visible and infrared | cameras, satellite remote sensing, number plate reading, fingerprint matching, industrial inspection |
| Microwave | radar imaging through cloud and darkness |
| Radio | MRI |
| Sound (not electromagnetic) | ultrasound scans, seismic exploration |

## Fundamental steps

```mermaid
flowchart TB
    A["1. Image acquisition"] --> B["2. Filtering and enhancement"]
    B --> C["3. Restoration"]
    C --> D["4. Colour processing"]
    D --> E["5. Wavelets and other transforms"]
    E --> F["6. Compression and watermarking"]
    F --> G["7. Morphological processing"]
    G --> H["8. Segmentation"]
    H --> I["9. Feature extraction"]
    I --> J["10. Pattern classification"]
    K["Knowledge base"] -.-> A
    K -.-> H
    K -.-> J
```

Not every application uses every step, and the order is not fixed. The **knowledge base** holds what is known about the problem (for example, where on an envelope the postcode is likely to be) and guides the modules.

| Step | What it does |
| --- | --- |
| Acquisition | captures the image and digitises it, often with scaling |
| Enhancement | makes the image more useful for a viewer; subjective |
| Restoration | undoes a degradation using a mathematical model; objective |
| Colour processing | works with colour models and colour images |
| Wavelets | represent the image at several resolutions |
| Compression | reduces storage and transmission cost |
| Morphology | extracts shape components |
| Segmentation | splits the image into objects and background |
| Feature extraction | turns regions and boundaries into numbers |
| Classification | assigns a label such as "vehicle" |

## Components of an image processing system

```mermaid
flowchart LR
    Scene["Problem domain"] --> Sen["Sensors"]
    Sen --> HW["Specialised hardware"]
    HW --> C["Computer with processing software"]
    C <--> M["Mass storage"]
    C --> D["Displays"]
    C --> H["Hardcopy"]
    C <--> N["Network and cloud"]
```

- **Sensors**: a physical device sensitive to the energy, plus a **digitiser** that converts its output to numbers.
- **Specialised hardware**: fast arithmetic on whole frames (for example averaging frames at video rate), today often a GPU.
- **Computer and software**: general processing and the algorithm modules.
- **Mass storage**: short term (frame buffers), online (disks) and archival.
- **Displays, hardcopy**: monitors, printers, film.
- **Networking and cloud**: transmission and remote processing; bandwidth is the main limit.

## Worked example: a screening system mapped to the steps

Task: flag damaged leaves in drone photographs.

1. Acquisition: camera on the drone takes RGB frames.
2. Enhancement: median filter for noise, gamma correction for shadows.
3. Colour processing: convert RGB to HSI so that hue can be tested separately from brightness.
4. Segmentation: threshold the hue to separate yellow or brown patches from green.
5. Morphology: opening removes tiny false patches.
6. Features: area of each patch, texture from a co-occurrence matrix.
7. Classification: healthy or diseased, with the percentage of leaf area affected.

This pattern of answer works for any "design a system for ..." question.

## Why the order of steps matters

Each step assumes something about its input. Segmentation assumes objects already stand out, so uneven lighting and noise are dealt with first. Feature extraction assumes clean regions, so morphology tidies the segmented mask before areas or boundaries are measured. Compression usually comes at the end of a pipeline or just before transmission, because analysing a heavily compressed image picks up block edges as if they were real structure.

A good long answer names the input and output of every stage. For a fingerprint system: a greyscale scan goes in; enhancement gives clearer ridges; thresholding gives a binary ridge map; thinning gives one pixel wide ridges; feature extraction gives ridge endings and forks with their positions; matching compares these lists against the stored ones and returns a score. The knowledge base here is the fact that ridges have a fairly regular spacing and local direction, which guides the choice of filter.

## Common mistakes

- Treating enhancement and restoration as the same. Enhancement has no degradation model; restoration does.
- Writing $f = i + r$. The model is a product.
- Saying segmentation outputs a better looking image. It outputs regions.
- Listing hardware components when the question asks for processing steps, or the reverse.

## Exam notes

**Memorise:** definition of a digital image; $f=ir$ with the ranges; the list of steps; the component block diagram.

**Likely questions**

1. *Define a digital image.* A 2D intensity function whose coordinates and values are all finite and discrete.
2. *Explain the image formation model.* $f(x,y)=i(x,y)r(x,y)$; illumination from the source, reflectance from the object, between 0 and 1.
3. *Difference between low, mid and high level processing.* Image to image, image to attributes, attributes to meaning.
4. *List the components of an image processing system.* Sensors, specialised hardware, computer, software, storage, display, hardcopy, network.
