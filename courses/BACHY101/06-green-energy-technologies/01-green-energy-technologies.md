---
title: "Green Energy Technologies"
summary: "Solar, wind, hydro, biomass, geothermal, ocean and hydrogen energy, storage and smart grids, India's programmes and basic energy calculations."
---

# Green Energy Technologies

**Green energy** is energy from sources with low environmental impact that are naturally replenished or produce very little emission in use.

| Term | Meaning |
| :--- | :--- |
| Renewable | Replenished naturally (sun, wind, water, biomass, geothermal) |
| Green | Renewable with low environmental harm |
| Clean | Very low emissions; often includes nuclear |
| Non-renewable | Finite: coal, oil, gas, uranium |

Nuclear is **non-fossil** and low-carbon, but **not renewable**.

No source is impact free.

---

## 1. Solar energy

### Photovoltaic (PV)

A semiconductor **p-n junction** absorbs photons with energy above the band gap. Electron-hole pairs are created and the junction field separates them, giving direct current. An **inverter** converts it to AC.

| Panel type | Typical module efficiency |
| :--- | :--- |
| Monocrystalline silicon | about 19 to 23% |
| Polycrystalline silicon | about 15 to 18% |
| Thin film | about 10 to 19% |

A single-junction silicon cell is limited to about 30% (Shockley-Queisser limit is about 33% for an ideal band gap).

```mermaid
flowchart LR
    S["Sunlight"] --> P["PV array"]
    P --> I["Inverter"]
    I --> L["Loads"]
    I --> G["Grid through net meter"]
    P --> B["Battery, optional"]
```

### Solar thermal

Collects heat: water heaters, solar cookers, and **concentrating solar power** (mirrors heat a fluid to run a turbine).

Uses also include floating solar on reservoirs and **agrivoltaics** (crops under panels).

## 2. Wind energy

Moving air turns blades, which drive a generator.

$$P = \tfrac{1}{2} \rho A v^3 C_p$$

| Symbol | Meaning |
| :--- | :--- |
| $\rho$ | Air density, about 1.225 kg/m³ |
| $A$ | Swept area $\pi D^2/4$ |
| $v$ | Wind speed |
| $C_p$ | Power coefficient, at most $16/27 \approx 0.593$ (**Betz limit**) |

Power goes with the **cube** of speed. Onshore and offshore turbines. Concerns: bird and bat deaths, noise, intermittency.

## 3. Hydropower

Falling water drives a turbine.

$$P = \eta \rho g Q H$$

$Q$ is flow (m³/s), $H$ head (m), $\eta$ efficiency.

| Type | Note |
| :--- | :--- |
| Reservoir (storage) | Dispatchable; floods land, displaces people |
| Run-of-river | Little storage, smaller impact |
| Pumped storage | Pumps water up when power is surplus; a giant battery |
| Small hydro | In India, up to 25 MW |

## 4. Biomass and biofuels

| Form | Source and use |
| :--- | :--- |
| Biogas | Anaerobic digestion of dung and food waste; mostly CH4 and CO2 |
| Bioethanol | Fermentation of sugar or grain; blended with petrol (India reached about 20% blending in 2025) |
| Biodiesel | Transesterification of oils |
| Compressed biogas | Cleaned biogas for vehicles |
| Briquettes and pellets | Crop residue; co-fired in power plants |

Carbon released was recently taken from air, but farming, transport and land use change can add emissions. **Food versus fuel** is a concern.

## 5. Geothermal and ocean energy

- **Geothermal:** heat from inside Earth for power or direct heating. Indian potential sites include Puga valley (Ladakh).
- **Tidal:** barrage or underwater turbines.
- **Wave:** motion of the sea surface.
- **OTEC (ocean thermal energy conversion):** uses the temperature difference between warm surface and cold deep water.

## 6. Hydrogen and fuel cells

| Colour | How made |
| :--- | :--- |
| Grey | From natural gas, CO2 released |
| Blue | Grey with carbon capture |
| **Green** | Electrolysis of water with renewable power |

$$2H_2O \xrightarrow{\text{electricity}} 2H_2 + O_2$$

A **fuel cell** reverses this: hydrogen and oxygen give electricity, heat and water. Uses: steel, fertiliser (ammonia), refineries, heavy transport. Challenges: cost, storage, transport, energy losses.

## 7. Storage and grids

Solar and wind are **variable**. Balance them with:

- Batteries (lithium-ion, sodium-ion, flow batteries).
- Pumped hydro.
- Hydrogen.
- Demand response and **smart grids** with two-way communication.
- Wider transmission links.

## 8. India

| Item | Detail |
| :--- | :--- |
| Targets | 500 GW non-fossil capacity by 2030; 60% non-fossil installed capacity by 2035 |
| Status, 31 July 2026 | **300.50 GW** non-fossil: solar 164.59, wind 58.14, large and small hydro 57.24, bio 11.75, nuclear 8.78 |
| National Solar Mission | 2010 |
| International Solar Alliance | launched 2015 with France |
| PM-KUSUM | solar pumps for farmers, 2019 |
| PM Surya Ghar: Muft Bijli Yojana | 2024; rooftop solar for 1 crore households |
| National Green Hydrogen Mission | 2023; 5 million tonnes a year by 2030 |

**Capacity** (GW) is the maximum power. **Generation** (GWh) is energy actually produced. So 60% of capacity is not 60% of electricity.

$$\text{Capacity utilisation factor} = \frac{\text{actual energy}}{\text{rated power} \times 8760\ \text{h}}$$

---

## 9. Comparison

| Source | Strength | Limit |
| :--- | :--- | :--- |
| Solar | Modular, falling cost | Night, land, panel waste |
| Wind | Cheap where windy | Variable, site specific |
| Hydro | Flexible, long life | Displacement, ecology |
| Biomass | Uses waste, dispatchable | Air pollution, land |
| Geothermal | Steady | Few suitable sites |
| Tidal | Predictable | Costly, few sites |
| Green hydrogen | Cuts hard sectors | Costly, lossy |

---

## 10. Worked examples

### Example 1: Rooftop solar

A 3 kW system, 5 peak sun hours a day, performance ratio 0.75.

```python
kW, psh, pr = 3, 5, 0.75
energy = kW * psh * pr * 365
print(f"Energy       : {energy:.0f} kWh per year")
print(f"CO2 avoided  : {energy * 0.727 / 1000:.2f} t per year")
print(f"Bill saved   : Rs {energy * 8:,.0f} at Rs 8 per kWh")
print(f"CUF          : {energy / (kW * 8760):.1%}")
```

```text
Energy       : 4106 kWh per year
CO2 avoided  : 2.99 t per year
Bill saved   : Rs 32,850 at Rs 8 per kWh
CUF          : 15.6%
```

### Example 2: Wind turbine

Rotor diameter 80 m, $C_p = 0.4$.

```python
from math import pi
rho, D, Cp = 1.225, 80, 0.4
A = pi * D ** 2 / 4
for v in (6, 12):
    print(f"v = {v:2d} m/s: P = {0.5 * rho * A * v ** 3 * Cp / 1e6:.2f} MW")
```

```text
v =  6 m/s: P = 0.27 MW
v = 12 m/s: P = 2.13 MW
```

Doubling the speed gives $2^3 = 8$ times the power. Real turbines cap output at their rated power.

### Example 3: Hydro plant

$\eta = 0.85$, $Q = 50$ m³/s, $H = 100$ m.

$$P = 0.85 \times 1000 \times 9.81 \times 50 \times 100 = 41.7\ \text{MW}$$

At a 45% capacity factor: $41.69 \times 8760 \times 0.45 = 164{,}350$ MWh, about 164 GWh a year.

### Example 4: Electricity for green hydrogen

Assume electrolysis needs 52 kWh per kg of H2, and hydrogen holds 33.3 kWh per kg (lower heating value).

```python
per_kg, lhv = 52, 33.3
print(f"Efficiency: {lhv / per_kg:.0%}")
print(f"5 million t needs {5e9 * per_kg / 1e9:.0f} TWh")
```

```text
Efficiency: 64%
5 million t needs 260 TWh
```

---

## Common mistakes

- Confusing kW (power) with kWh (energy).
- Saying wind power is proportional to speed. It is proportional to speed cubed.
- Calling nuclear renewable.
- Saying hydrogen is an energy **source**. It is mainly an energy **carrier**.
- Quoting capacity share as generation share.

## Exam notes

**Memorise**

- $P = \tfrac12\rho A v^3 C_p$, Betz 59.3%.
- $P = \eta\rho g Q H$.
- PV effect; biogas; green hydrogen.
- India: 500 GW by 2030; net zero 2070.

**Likely questions**

1. *Renewable versus non-renewable?* Replenished naturally versus finite stock.
2. *Principle of a solar cell?* Photovoltaic effect at a p-n junction.
3. *What is green hydrogen?* Hydrogen from water electrolysis using renewable power.
4. *Why is storage needed?* Solar and wind vary with time.
5. *Two drawbacks of large dams?* Displacement and ecological damage.
