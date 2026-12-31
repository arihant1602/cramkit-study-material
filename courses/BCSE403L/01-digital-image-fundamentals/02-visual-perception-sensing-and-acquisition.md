---
title: "Visual Perception, Image Sensing and Acquisition"
summary: "How the eye forms and perceives images, and how sensors capture them."
---

# Visual Perception, Image Sensing and Acquisition

## Why study the eye

Enhancement is judged by people, so it helps to know what people can and cannot see.

## Structure of the eye

| Part | Role |
| --- | --- |
| Cornea and sclera | outer protective cover |
| Choroid | blood supply, reduces stray light |
| Iris | controls pupil size, so the amount of light |
| Lens | focuses; its shape changes with distance (accommodation) |
| Retina | light sensitive surface where the image forms |
| Fovea | small central pit with the sharpest vision |
| Blind spot | where the optic nerve leaves; no receptors |

| | Cones | Rods |
| --- | --- | --- |
| Count per eye | about 6 to 7 million | about 75 to 150 million |
| Location | concentrated at the fovea | spread over the retina |
| Wiring | each often has its own nerve end | many share one nerve end |
| Sees | colour and fine detail | overall shape, dim light |
| Vision type | **photopic** (bright light) | **scotopic** (dim light) |

## Image formation in the eye

Similar triangles give the size of the image on the retina. With object height $H$, distance $D$, retinal image height $h$ and focal length $f_L$ (about 17 mm for a relaxed eye):

$$\frac{H}{D} = \frac{h}{f_L}$$

**Worked example.** A 6 m tall pole is viewed from 120 m. Then $h = 17 \times 6/120 = 0.85$ mm.

## Brightness adaptation and discrimination

- The eye covers a range of about $10^{10}$ intensity levels, but not all at once. It shifts its **adaptation level** and can separate only a much narrower range around it.
- Perceived (subjective) brightness is roughly a **logarithmic** function of the incoming light intensity.
- **Weber ratio**: $\Delta I_c / I$, where $\Delta I_c$ is the smallest increment noticed half the time on a background $I$. A small ratio means good discrimination. It is large (poor) in dim light and small (good) in bright light.

**Example.** If on a background of intensity 200 the just noticeable increment is 4, the Weber ratio is $4/200 = 0.02$. If on a background of 10 it is 1, the ratio is 0.1, so discrimination is five times worse.

### Perceived brightness is not simple intensity

| Effect | What happens |
| --- | --- |
| **Mach bands** | near a step between two flat strips, the eye sees an overshoot and undershoot that are not there |
| **Simultaneous contrast** | the same grey square looks darker on a light background than on a dark one |
| **Optical illusions** | the eye fills in edges or misjudges lengths |

## The electromagnetic spectrum in one line

$$\lambda = \frac{c}{\nu}, \qquad E = h\nu$$

Visible light covers roughly 400 to 700 nm. Shorter wavelength means higher energy per photon. Light with no colour is **monochromatic** and is described only by intensity. Chromatic light is described by **radiance** (energy emitted), **luminance** (energy an observer perceives, in lumens) and **brightness** (subjective).

## Sensing: turning energy into numbers

A sensor converts incoming energy into a voltage. A filter in front of it makes it selective (a green filter for green light).

| Arrangement | How the 2D image is formed | Examples |
| --- | --- | --- |
| **Single sensor** | sensor moves in both directions relative to the object | drum scanner, microdensitometer |
| **Sensor strip (line)** | strip gives one line at once; motion gives the other direction | flatbed scanner, airborne and satellite imaging |
| **Circular strip** | ring of sensors with a rotating source; slices reconstructed by computer | CT |
| **Sensor array** | whole frame at once, no motion needed | CCD and CMOS cameras |

```mermaid
flowchart LR
    A["Illumination source"] --> B["Scene element"]
    B --> C["Imaging system (lens)"]
    C --> D["Sensor array integrates energy"]
    D --> E["Analogue signal"]
    E --> F["Sampling and quantisation"]
    F --> G["Digital image"]
```

An array sensor **integrates** the light arriving at each element over the exposure time, so longer exposure reduces noise but blurs moving objects.

### CCD and CMOS

| | CCD | CMOS |
| --- | --- | --- |
| Readout | charge shifted out to common amplifiers | amplifier at each pixel |
| Noise | traditionally lower | higher in older designs |
| Power and cost | higher | lower |
| Random access to pixels | no | yes |

## What controls image quality at capture

- **Optics**: focus, aperture, lens aberration.
- **Exposure**: aperture, shutter time, sensor gain. Too little light gives noise, too much gives saturation.
- **Sensor**: pixel count (spatial resolution), pixel size (light gathering), dynamic range.
- **Lighting**: even illumination avoids shading that later breaks thresholding.
- **Motion**: relative movement during exposure causes blur.
- **Digitiser**: number of bits per pixel.

## Saturation and noise

**Dynamic range** is the ratio of the largest measurable intensity to the smallest detectable one. The top is set by **saturation** (values clip), the bottom by **noise**. **Image contrast** is the difference between the highest and lowest intensity actually present.

**Worked example.** A sensor saturates at 4000 electrons and its noise floor is 5 electrons. Dynamic range is $4000/5 = 800$, or $20\log_{10}800 = 58.1$ dB. It needs at least $\lceil \log_2 800 \rceil = 10$ bits to keep that range.

## From perception to processing choices

| Property of vision | Consequence in image processing |
| --- | --- |
| Response is roughly logarithmic | log and gamma curves match how we judge brightness |
| Poor discrimination in the dark | noise and banding rules differ between shadows and highlights |
| Less sensitive to colour detail than to brightness detail | colour channels can be subsampled when compressing |
| Less sensitive to fine high frequency error | JPEG quantises high frequencies coarsely |
| Cones are most sensitive to green | luminance weights green most heavily |

This is why two images with the same mean squared error can look very different: the error may sit where the eye notices it, such as in a smooth sky, or where it hides, such as inside busy texture. It is also why enhancement results are judged by viewers, while segmentation results are judged by whether the machine task succeeds.

## Common mistakes

- Swapping rods and cones. Cones are for colour and bright light.
- Saying perceived brightness is linear in intensity.
- Forgetting to use the same length units on both sides of the similar triangle relation.

## Exam notes

**Memorise:** rods against cones; $H/D = h/17$; Weber ratio; three sensor arrangements; dynamic range.

**Likely questions**

1. *What are Mach bands?* Apparent brightness overshoot and undershoot at intensity steps.
2. *Compare photopic and scotopic vision.* Cone vision in bright light with colour and detail; rod vision in dim light without colour.
3. *Which physical factors matter when capturing an image?* Illumination, optics, exposure, sensor resolution and noise, motion, bit depth.
4. *Why does a colourful object look grey in moonlight?* Only rods are active and they do not sense colour.
