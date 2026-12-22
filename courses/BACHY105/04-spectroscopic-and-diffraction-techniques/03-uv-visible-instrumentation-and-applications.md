---
title: "UV Visible Instrumentation and Applications"
summary: "Parts of single and double beam spectrophotometers, calibration curves, colorimetry of nickel and iron including the smartphone method."
---

# UV Visible Instrumentation and Applications

## 1. Parts of a spectrophotometer

```mermaid
flowchart LR
    S["Source"] --> M["Monochromator: slit, grating, slit"]
    M --> C["Sample cuvette"]
    C --> D["Detector"]
    D --> R["Readout or computer"]
```

| Part | Details |
| :--- | :--- |
| Source | deuterium lamp (UV, about 190 to 380 nm); tungsten-halogen (visible and near IR) |
| Monochromator | diffraction grating or prism selects a narrow band |
| Sample holder | **quartz** cuvette for UV (glass and most plastics absorb UV); glass or plastic for visible |
| Reference | cuvette with solvent or reagent blank |
| Detector | photomultiplier tube, photodiode, or diode array/CCD |

| Single beam | Double beam |
| :--- | :--- |
| blank and sample measured one after the other | beam split or chopped, both measured together |
| cheaper; lamp drift causes error | compensates drift, can scan spectra |

A **colorimeter** is the simple version: coloured filter instead of a monochromator, visible region only.

---

## 2. Applications

- Quantitative analysis (metals, drugs, DNA at 260 nm, proteins at 280 nm).
- Purity checks, identifying conjugation and functional groups (supporting evidence).
- Following reaction kinetics.
- Band gaps of semiconductors, plasmon peaks of nanoparticles.
- Water quality and clinical tests.

---

## 3. Calibration method

1. Prepare a series of standards.
2. Develop the colour with the same reagents.
3. Scan one standard to find $\lambda_{max}$.
4. Measure $A$ for all against a **reagent blank**.
5. Plot $A$ against $c$; fit a straight line.
6. Read the unknown from the line.

### Colour reagents used in lab

| Ion | Reagent | Product | $\lambda_{max}$ (about) |
| :--- | :--- | :--- | :---: |
| $\text{Ni}^{2+}$ | dimethylglyoxime with an oxidant (bromine or iodine water) in ammonia | wine red Ni complex | 445 nm |
| $\text{Fe}^{2+}$ | 1,10-phenanthroline (buffer near pH 3 to 5; hydroxylamine keeps iron as Fe$^{2+}$) | orange red $[\text{Fe(phen)}_3]^{2+}$ | 510 nm |

### Worked calibration

```python
import numpy as np

c = np.array([2, 4, 6, 8, 10])                     # ppm standards (sample data)
A = np.array([0.112, 0.221, 0.335, 0.442, 0.556])

m, b = np.polyfit(c, A, 1)
r2 = np.corrcoef(c, A)[0, 1] ** 2
A_unknown = 0.390
print(f"slope = {m:.5f} per ppm, intercept = {b:.4f}, r^2 = {r2:.4f}")
print(f"unknown = {(A_unknown - b) / m:.2f} ppm")
```

```text
slope = 0.05545 per ppm, intercept = 0.0005, r^2 = 0.9999
unknown = 7.02 ppm
```

---

## 4. Smartphone digital imaging method

The camera works as a three channel detector (red, green, blue filters).

1. Place standards, blank and unknown in identical vials in a light box with a fixed white background.
2. Photograph with fixed distance, lighting and camera settings.
3. Read mean RGB values in the same area of each image with an app.
4. Choose the channel **complementary** to the solution colour (green channel for a red solution; blue channel for a yellow or orange one, or whichever gives the best line).
5. Compute pseudo absorbance:

$$A = \log_{10}\frac{I_{blank}}{I_{sample}}$$

6. Make a calibration line and read the unknown.

| | Spectrophotometer | Smartphone |
| :--- | :--- | :--- |
| Light selection | narrow band | broad RGB filters |
| Accuracy | higher | moderate |
| Cost, portability | costly, bench | cheap, field use |
| Main error sources | cuvettes, drift | lighting, auto exposure, white balance |

### Example

Green channel: blank 182, sample 96. $A = \log(182/96) = 0.278$.

---

## 5. More worked examples

### Example: mixtures

At one wavelength two species give $A = (\varepsilon_1c_1 + \varepsilon_2c_2)l$. Measure at two wavelengths and solve the two equations for $c_1$, $c_2$.

### Example: dilution

A sample diluted 5 times reads 7.02 ppm from the curve. Original $= 7.02 \times 5 = 35.1$ ppm.

---

## A full smartphone calibration

Green channel intensities, with blank $I_0 = 200$ (sample data):

| Ni (ppm) | 1 | 2 | 3 | 4 | Unknown |
| :--- | :---: | :---: | :---: | :---: | :---: |
| $I$ | 175 | 153 | 134 | 117 | 142 |
| $A = \log(200/I)$ | 0.058 | 0.116 | 0.174 | 0.233 | 0.149 |

The best line is $A = 0.0582c - 0.0003$, so the unknown is $c = 2.56$ ppm.

Compare it with the spectrophotometer result for the same sample:

$$\%\,\text{difference} = \frac{\lvert c_{phone} - c_{spec}\rvert}{c_{spec}}\times100$$

---

## 6. Common mistakes

- Using a glass cuvette below about 320 nm.
- Blank with plain water when the reagent itself is coloured.
- Fingerprints on the optical faces.
- Letting the camera auto adjust exposure between photos.

---

## Exam notes

**Memorise**

- Block diagram with a component for each box.
- Single versus double beam.
- Reagents for Ni and Fe, and the pseudo absorbance formula.

**Likely questions**

1. *Draw and explain a double beam spectrophotometer.* Source, monochromator, beam splitter, sample and reference, detectors, ratio readout.
2. *Why quartz?* Transparent down to about 190 nm.
3. *Why hydroxylamine in the iron method?* Reduces $\text{Fe}^{3+}$ to $\text{Fe}^{2+}$.
4. *Advantage of smartphone colorimetry?* Low cost and portable on-site analysis.
