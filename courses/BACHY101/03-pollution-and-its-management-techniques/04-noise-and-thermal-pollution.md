---
title: "Noise and Thermal Pollution"
summary: "Sound levels in decibels, noise sources, effects, legal limits and control, plus causes, effects and control of thermal pollution, with numericals."
---

# Noise and Thermal Pollution

Both are pollution by **energy** rather than by a substance.

---

## 1. Noise pollution

**Noise** is unwanted or harmful sound.

### The decibel

$$L = 10 \log_{10}\frac{I}{I_0} = 20 \log_{10}\frac{p}{p_0} \ \text{dB}$$

$I_0 = 10^{-12}\ \text{W/m}^2$ and $p_0 = 20\ \mu\text{Pa}$, the threshold of hearing. **dB(A)** weights frequencies the way the human ear hears them.

| Sound | Approximate level (dB) |
| :--- | ---: |
| Whisper | 30 |
| Conversation | 60 |
| Heavy traffic | 80 to 90 |
| Rock concert | 110 |
| Jet take-off nearby | 130 or more |

The logarithm means:

- $+10$ dB = 10 times the intensity.
- $+3$ dB = double the intensity.

### Adding levels

$$L_{total} = 10 \log_{10} \sum_i 10^{L_i/10}$$

### Distance (point source in open air)

$$L_2 = L_1 - 20 \log_{10}\frac{r_2}{r_1}$$

Doubling distance lowers the level by about 6 dB.

### Equivalent level

$$L_{eq} = 10 \log_{10}\left(\frac{1}{T}\sum t_i\, 10^{L_i/10}\right)$$

### Sources and effects

| Sources | Effects |
| :--- | :--- |
| Traffic, horns, rail, aircraft | Hearing loss |
| Industry and construction | Stress, raised blood pressure |
| Loudspeakers, firecrackers, generators | Poor sleep and concentration |
| Household appliances | Disturbed communication among birds and animals |

### Limits: Noise Pollution (Regulation and Control) Rules, 2000

Ambient limits in dB(A) Leq. Day is 6 a.m. to 10 p.m.

| Area | Day | Night |
| :--- | ---: | ---: |
| Industrial | 75 | 70 |
| Commercial | 65 | 55 |
| Residential | 55 | 45 |
| Silence zone | 50 | 40 |

A silence zone covers at least 100 m around hospitals, educational institutions and courts.

### Control

- **Source:** quieter machines, lubrication, silencers, maintenance, ban on needless horns.
- **Path:** barriers, enclosures, absorbing material, green belts, zoning.
- **Receiver:** ear plugs and muffs, shorter exposure.

## 2. Thermal pollution

**Thermal pollution** is a harmful change in the temperature of a natural water body (or air) caused by human activity.

| Causes | Note |
| :--- | :--- |
| Thermal and nuclear power plant cooling water | The largest source |
| Industrial processes (steel, paper, refineries) | Hot effluent |
| Urban run-off from hot pavements | Warm pulses |
| Removing riverside trees | More sunlight on water |
| Cold water released from deep in dams | "Cold pollution" |

### Effects

- Warm water holds **less dissolved oxygen** while fish metabolism **needs more**.
- **Thermal shock:** sudden change kills fish.
- Disturbed breeding and migration.
- Blue-green algae thrive; sensitive species vanish.
- Some toxins become more harmful.

Fresh water saturation DO is about 14.6 mg/L at 0 °C, 9.1 at 20 °C and 7.6 at 30 °C (at sea-level pressure).

### Control

| Method | How | Trade-off |
| :--- | :--- | :--- |
| Cooling pond | Shallow lake loses heat | Needs land |
| Spray pond | Sprays increase evaporation | Water loss |
| Wet cooling tower | Evaporative cooling | Uses water, plume |
| Dry cooling tower | Air-cooled radiator | Costly, lower efficiency |
| Cogeneration (CHP) | Use waste heat | Needs a nearby heat user |
| Riparian planting | Shade | Slow to grow |

---

## 3. Worked examples

### Example 1: Adding noise

```python
from math import log10
def add(*levels):
    return 10 * log10(sum(10 ** (L / 10) for L in levels))

print(f"80 + 80       = {add(80, 80):.1f} dB")
print(f"80 + 70       = {add(80, 70):.1f} dB")
print(f"90 + 85 + 80  = {add(90, 85, 80):.1f} dB")
print(f"ten x 70      = {add(*[70] * 10):.1f} dB")
```

```text
80 + 80       = 83.0 dB
80 + 70       = 80.4 dB
90 + 85 + 80  = 91.5 dB
ten x 70      = 80.0 dB
```

### Example 2: Distance

A machine gives 90 dB at 1 m. At 20 m:

$$L = 90 - 20\log_{10}(20) = 90 - 26.0 = 64.0\ \text{dB}$$

At 40 m it is 58.0 dB, about 6 dB less.

### Example 3: Leq over a shift

2 hours at 90 dB and 6 hours at 75 dB.

```python
from math import log10
parts = [(2, 90), (6, 75)]
T = sum(t for t, L in parts)
Leq = 10 * log10(sum(t * 10 ** (L / 10) for t, L in parts) / T)
print(f"Leq over {T} h = {Leq:.1f} dB")
```

```text
Leq over 8 h = 84.4 dB
```

The short loud period dominates. A simple average of 78.8 dB would be wrong.

### Example 4: Mixing warm water

A plant discharges 10 m³/s at 40 °C into 90 m³/s at 25 °C.

$$T_{mix} = \frac{10(40) + 90(25)}{100} = 26.5\ \text{°C}$$

The average rise is 1.5 °C, but water near the outfall is much hotter before mixing.

---

## Common mistakes

- Adding decibels directly (80 + 80 is 83, not 160).
- Using $10\log$ for the distance rule with a point source. Use $20\log$ of the distance ratio.
- Thinking warm water holds more oxygen.
- Forgetting night limits are lower.

## Exam notes

**Memorise**

- Decibel formula; 3 dB doubles intensity; 6 dB per doubled distance.
- The limits table.
- Thermal pollution lowers DO.
- Cooling towers and ponds.

**Likely questions**

1. *Residential noise limits?* 55 dB(A) day, 45 night.
2. *What is a silence zone?* At least 100 m around hospitals, schools and courts.
3. *Main source of thermal pollution?* Power plant cooling water.
4. *Why does heat harm fish?* Less oxygen, higher demand.
5. *Two noise controls in the path?* Barriers and green belts.
