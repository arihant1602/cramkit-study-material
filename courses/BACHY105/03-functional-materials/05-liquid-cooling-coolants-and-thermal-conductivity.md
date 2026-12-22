---
title: "Liquid Cooling, Coolants and Thermal Conductivity"
summary: "Why liquid cooling is used, types of coolants, heat transfer by conduction and convection, flow rate calculations and applications."
---

# Liquid Cooling, Coolants and Thermal Conductivity

Electronics, batteries and engines produce heat. If it is not removed, performance drops and parts fail. **Liquid cooling** moves heat with a fluid, which carries far more heat per volume than air.

---

## 1. Heat transfer basics

**Conduction (Fourier law):**

$$\dot Q = \frac{kA\,\Delta T}{L}$$

$k$ = **thermal conductivity** (W m$^{-1}$K$^{-1}$): the rate of heat flow through unit area for a unit temperature gradient.

**Convection:** $\dot Q = hA\Delta T$, $h$ = heat transfer coefficient.

**Heat carried by a flowing coolant:**

$$\dot Q = \dot m\,c_p\,\Delta T$$

| Material | $k$ (W m$^{-1}$K$^{-1}$), about room $T$ |
| :--- | :---: |
| Diamond | about 2000 |
| Copper | 400 |
| Aluminium | 237 |
| Water | 0.6 |
| Ethylene glycol | 0.25 |
| Mineral or dielectric oil | 0.13 |
| Air | 0.026 |

In **metals** heat is carried mainly by free electrons (so good electrical conductors are good thermal conductors, the Wiedemann-Franz law). In **non metals** it is carried by lattice vibrations (phonons), and diamond is excellent at this.

---

## 2. Types of coolants

| Coolant | Strength | Weakness | Used in |
| :--- | :--- | :--- | :--- |
| Water (deionised) | high $c_p$ (4.18 J g$^{-1}$K$^{-1}$), cheap | freezes at 0 $^\circ$C, corrodes, conducts if contaminated | data centre loops, cold plates |
| Water with ethylene or propylene glycol | lower freezing point, higher boiling point | lower $c_p$ and $k$; ethylene glycol is toxic | car radiators, EV battery packs |
| Dielectric fluids (mineral oil, synthetic esters, fluorinated liquids) | electrically insulating | low $k$, cost, some fluorinated types have environmental concerns | immersion cooling, transformers |
| Liquid metals (Ga alloys, Na) | very high $k$ | reactive or corrosive to Al, conductive | special processors, fast reactors |
| Refrigerants (two phase) | large latent heat | pressurised system | heat pipes, two phase cooling |
| Nanofluids (water with Al$_2$O$_3$, CuO, graphene) | raised $k$ | settling, clogging, viscosity | research and niche use |

**A good coolant** has high $c_p$ and $k$, low viscosity, a wide liquid range, is non corrosive, stable, safe and cheap.

---

## 3. Cooling arrangements

```mermaid
flowchart LR
    C["Hot chip or battery"] -->|"conduction through paste"| P["Cold plate"]
    P -->|"convection into coolant"| F["Pumped liquid"]
    F --> R["Radiator or heat exchanger"]
    R -->|"heat to air or water"| A["Surroundings"]
    R --> M["Pump"]
    M --> P
```

- **Direct to chip (cold plate):** liquid flows through a plate on the component.
- **Immersion:** the whole board sits in dielectric fluid. Single phase (fluid stays liquid) or two phase (fluid boils and condenses).
- **Indirect** loops keep the liquid away from live parts.

**Applications:** data centres, gaming and AI processors, electric vehicle batteries and motors, power electronics, lasers, nuclear reactors.

---

## 4. Worked examples

### Example 1: flow rate needed

Remove 300 W with a water temperature rise of 10 K:

$$\dot m = \frac{\dot Q}{c_p\Delta T} = \frac{300}{4186 \times 10} = 7.17\times10^{-3}\ \text{kg s}^{-1} \approx 0.43\ \text{L min}^{-1}$$

### Example 2: compare fluids for the same job

Volume flow $= \dot Q/(\rho c_p\Delta T)$, 300 W, 10 K:

| Fluid | $\rho$ (kg m$^{-3}$) | $c_p$ (J kg$^{-1}$K$^{-1}$) | Flow (L min$^{-1}$) |
| :--- | :---: | :---: | ---: |
| Water | 997 | 4180 | 0.43 |
| 50% glycol | 1070 | 3300 | 0.51 |
| Dielectric oil | 850 | 1900 | 1.11 |
| Air | 1.18 | 1005 | 1520 |

Air needs about 3500 times more volume than water.

### Example 3: temperature drop across parts

300 W through a 4 cm $\times$ 4 cm area:

- 2 mm copper plate ($k = 400$): $\Delta T = \dfrac{\dot QL}{kA} = \dfrac{300 \times 0.002}{400 \times 0.0016} = 0.94$ K
- 0.1 mm thermal paste ($k = 5$): $\Delta T = \dfrac{300\times10^{-4}}{5 \times 0.0016} = 3.75$ K

The thin paste matters more than the thick copper.

---

## Choosing a cooling method

### Example 4: a small battery pack

A pack gives off 240 W and is cooled by 50% glycol ($c_p = 3300$ J kg$^{-1}$K$^{-1}$, $\rho = 1070$ kg m$^{-3}$) with a 5 K rise:

$$\dot m = \frac{240}{3300 \times 5} = 0.0145\ \text{kg s}^{-1} \approx 0.82\ \text{L min}^{-1}$$

A small rise is chosen so that all cells stay at nearly the same temperature.

| Method | Heat removal | Complexity | Typical use |
| :--- | :--- | :--- | :--- |
| Natural air | lowest | none | phones, routers |
| Forced air | low to medium | fans | laptops, desktops |
| Cold plate liquid | high | pump and loop | servers, EVs |
| Two phase immersion | very high | sealed tank | dense computing |

A **heat pipe** is a sealed tube with a little fluid: it evaporates at the hot end, condenses at the cold end and returns through a wick. It needs no pump.

---

## 5. Common mistakes

- Thinking a coolant is chosen on $k$ alone. $c_p$, viscosity and safety matter.
- Saying pure water is a safe dielectric. It picks up ions and conducts.
- Saying glycol improves heat transfer. It trades some for antifreeze protection.
- Using $\rho c_p$ with mixed units.

---

## Exam notes

**Memorise**

- $\dot Q = kA\Delta T/L$ and $\dot Q = \dot mc_p\Delta T$.
- Coolant types with one use each, and properties of an ideal coolant.
- Order of $k$: metals above water above oil above air.

**Likely questions**

1. *Why is liquid better than air cooling?* Higher density, $c_p$ and $k$.
2. *Why add glycol?* Lower freezing point, higher boiling point, with inhibitors against corrosion.
3. *What is immersion cooling?* Hardware submerged in an insulating liquid.
4. *Define thermal conductivity and its unit.* Heat flow per unit area per unit temperature gradient, W m$^{-1}$K$^{-1}$.
