---
title: "Soil Pollution: Causes, Effects and Control"
summary: "Soil structure, sources of soil contamination and degradation, erosion and salinity, remediation methods and soil conservation."
---

# Soil Pollution: Causes, Effects and Control

**Soil pollution** is the addition of substances, or changes, that lower soil quality and fertility or harm organisms living on it.

Soil is a mix of minerals, organic matter, water, air and organisms. A few centimetres of topsoil can take **hundreds of years** to form, so it is effectively non-renewable.

---

## 1. Soil profile

| Horizon | Layer |
| :--- | :--- |
| O | Organic litter and humus |
| A | Topsoil, most roots and life |
| B | Subsoil, collects leached clay and minerals |
| C | Weathered parent material |
| R | Bedrock |

## 2. Causes

| Source | Pollutants |
| :--- | :--- |
| Agriculture | Excess fertiliser, pesticides, saline irrigation water |
| Industry and mining | Heavy metals, solvents, fly ash, tailings |
| Municipal waste | Plastics, leachate from dumps |
| E-waste and batteries | Lead, cadmium, mercury |
| Biomedical waste | Pathogens, sharps |
| Spills | Petroleum products |
| Air fallout | Acid deposition, lead dust |

**Degradation without added chemicals:** erosion, salinisation, waterlogging, compaction, loss of organic matter, desertification.

## 3. Effects

- Lower crop yield and fewer beneficial organisms.
- Toxins enter the food chain.
- Leachate contaminates groundwater.
- Silted rivers and reservoirs after erosion.
- Health risk from dust and direct contact, especially for children.

## 4. Erosion and salinity

Agents of erosion: water (sheet, rill, gully) and wind. Human causes: deforestation, overgrazing, ploughing up and down slopes.

The **Universal Soil Loss Equation**:

$$A = R \times K \times LS \times C \times P$$

| Symbol | Factor |
| :--- | :--- |
| $A$ | Soil loss per area per year |
| $R$ | Rainfall erosivity |
| $K$ | Soil erodibility |
| $LS$ | Slope length and steepness |
| $C$ | Crop cover |
| $P$ | Support practice (contouring, terraces) |

**Salinisation:** irrigation water evaporates and leaves salts. A soil is usually called **saline** when the electrical conductivity of its saturation extract exceeds 4 dS/m, and **sodic** when exchangeable sodium exceeds 15%.

| Problem soil | Remedy |
| :--- | :--- |
| Saline | Leaching with good water plus drainage |
| Sodic (alkaline) | Gypsum, then leaching |
| Acidic | Lime |

## 5. Control and remediation

| Method | Idea | Type |
| :--- | :--- | :--- |
| Excavation and safe disposal | Remove contaminated soil | Ex-situ |
| Soil washing | Wash out pollutants | Ex-situ |
| Bioremediation | Microbes degrade organics such as oil | In or ex-situ |
| Phytoremediation | Plants extract or stabilise metals (mustard, vetiver, sunflower) | In-situ |
| Composting | Restores organic matter | Both |
| Soil vapour extraction | Pull out volatile compounds | In-situ |
| Thermal treatment | Heat destroys or drives off | Ex-situ |

**Conservation practices:** contour ploughing, terracing, strip cropping, crop rotation, cover crops, mulching, windbreaks, afforestation, minimum tillage.

**Better farming:** soil testing before fertiliser (India's Soil Health Card scheme, 2015), integrated pest management, organic manure.

---

## 6. Worked examples

### Example 1: Soil loss with and without terracing

$R = 500$, $K = 0.3$, $LS = 1.2$, $C = 0.4$. Units are taken so that $A$ is in tonnes per hectare per year.

```python
R, K, LS, C = 500, 0.3, 1.2, 0.4
for name, P in [("up-and-down ploughing", 1.0), ("contour or terrace", 0.5)]:
    print(f"{name:22s} A = {R * K * LS * C * P:.0f} t/ha/yr")
```

```text
up-and-down ploughing  A = 72 t/ha/yr
contour or terrace     A = 36 t/ha/yr
```

The support practice halves the loss.

### Example 2: Depth lost

Soil loss of 72 t/ha/yr with bulk density 1,300 kg/m³. One hectare is 10,000 m².

$$\text{Volume} = \frac{72{,}000}{1300} = 55.4\ \text{m}^3, \qquad \text{depth} = \frac{55.4}{10{,}000} = 5.54\ \text{mm per year}$$

That is about 5.5 cm in 10 years, far faster than soil forms.

### Example 3: Choose a remedy

| Case | Remedy |
| :--- | :--- |
| Oil-soaked soil at a depot | Bioremediation with added nutrients and aeration |
| Cadmium at low level over a wide field | Phytoremediation, keep food crops off |
| White salt crust in canal-irrigated land | Drainage and leaching |
| Gully on a slope | Check dams and vegetation |

---

## Common mistakes

- Calling soil renewable on human time scales.
- Using lime for sodic soil. Gypsum is used; lime is for acidity.
- Saying phytoremediation destroys metals. It only moves or holds them; harvested plants need safe disposal.
- Blaming only chemicals and forgetting erosion.

## Exam notes

**Memorise**

- Horizons O, A, B, C, R.
- USLE and its five factors.
- Bioremediation and phytoremediation.
- Contour ploughing and terracing.

**Likely questions**

1. *Two agricultural causes of soil pollution?* Excess fertiliser and pesticides.
2. *What is salinisation?* Build-up of salts in soil, often from irrigation.
3. *What is leachate?* Liquid that drains through waste and carries pollutants.
4. *Define phytoremediation.* Using plants to remove or stabilise contaminants.
5. *How does contour ploughing help?* Furrows across the slope slow run-off.
