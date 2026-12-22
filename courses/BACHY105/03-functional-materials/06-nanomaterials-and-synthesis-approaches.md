---
title: "Nanomaterials and Their Synthesis"
summary: "What makes materials nano, surface area effects, top down and bottom up synthesis, and lab preparation of silver, zinc oxide and hydroxyapatite."
---

# Nanomaterials and Their Synthesis

A **nanomaterial** has at least one dimension roughly between **1 and 100 nm**.

| Dimensions at nanoscale | Name | Example |
| :---: | :--- | :--- |
| 3 | 0D: nanoparticle, quantum dot | Au colloid, CdSe dot |
| 2 | 1D: nanowire, nanorod, nanotube | carbon nanotube |
| 1 | 2D: thin film, sheet | graphene |

(Named by the number of dimensions that are **not** nanoscale.)

---

## 1. Why nano is different

**Surface to volume ratio.** For a sphere of diameter $d$:

$$\frac{S}{V} = \frac{\pi d^2}{\pi d^3/6} = \frac6d$$

Smaller $d$, larger share of atoms on the surface. Surface atoms have missing neighbours, so they are reactive. **Quantum confinement** also changes energy levels (next topic).

| $d$ (nm) | $S/V$ (nm$^{-1}$) | Surface atoms in gold, rough estimate |
| :---: | :---: | :---: |
| 100 | 0.06 | about 1% |
| 10 | 0.6 | about 14% |
| 5 | 1.2 | about 28% |
| 2 | 3.0 | about 70% |

---

## 2. Two approaches

```mermaid
flowchart LR
    B["Bulk solid"] -->|"top down: break, cut, etch"| N["Nanomaterial"]
    A["Atoms, ions, molecules"] -->|"bottom up: nucleate, grow, assemble"| N
```

| | Top down | Bottom up |
| :--- | :--- | :--- |
| Start | bulk material | atoms or molecules |
| Methods | ball milling, lithography, laser ablation, sputtering, etching | chemical reduction, sol-gel, precipitation, hydrothermal, CVD, molecular beam epitaxy, green synthesis |
| Size control | limited (milling), very precise (lithography) | good, narrow distribution possible |
| Defects | surface damage, contamination | fewer |
| Scale and cost | milling is easy to scale; lithography is costly | wet chemistry is cheap |

### Key methods

- **Ball milling:** hard balls crush powder in a rotating drum.
- **Lithography:** a pattern is printed with light or electrons, then etched.
- **Sol-gel:** metal alkoxide hydrolyses and condenses into a sol, then a gel, then oxide on heating.
- **CVD:** gaseous precursors react on a hot surface.
- **Chemical reduction:** a metal salt is reduced; a **capping agent** stops the particles from clumping.

Nucleation theory: a burst of many nuclei followed by slow growth gives small, uniform particles.

---

## 3. Lab preparations

### Silver nanoparticles (chemical reduction)

$$\text{AgNO}_3 + \text{NaBH}_4 + 3\text{H}_2\text{O} \rightarrow \text{Ag} + \tfrac72\text{H}_2 + \text{B(OH)}_3 + \text{NaNO}_3$$

Add $\text{AgNO}_3$ to ice cold excess $\text{NaBH}_4$ with stirring; citrate or a polymer caps the particles. The solution turns **yellow**, with a plasmon absorption near **400 nm**. Green routes use plant extracts as reductant. Uses: antimicrobial coatings, sensors, conductive inks.

### ZnO (precipitation)

Zinc salt plus base gives $\text{Zn(OH)}_2$, calcined to ZnO (see the semiconductor topic).

### Hydroxyapatite (wet precipitation) for heavy metal removal

Hydroxyapatite, $\text{Ca}_{10}(\text{PO}_4)_6(\text{OH})_2$, is the mineral of bone and teeth.

$$10\text{Ca(NO}_3)_2 + 6(\text{NH}_4)_2\text{HPO}_4 + 8\text{NH}_4\text{OH} \rightarrow \text{Ca}_{10}(\text{PO}_4)_6(\text{OH})_2 + 20\text{NH}_4\text{NO}_3 + 6\text{H}_2\text{O}$$

Add phosphate dropwise to calcium solution at high pH (about 10), age, filter, wash, dry, calcine.

It removes $\text{Pb}^{2+}$, $\text{Cd}^{2+}$ and similar ions by **ion exchange** with $\text{Ca}^{2+}$, surface complexation and precipitation of insoluble metal phosphates.

$$q_e = \frac{(C_0 - C_e)V}{m}, \qquad \%\,\text{removal} = \frac{C_0 - C_e}{C_0}\times100$$

---

## 4. Characterisation

| Tool | Gives |
| :--- | :--- |
| Powder XRD | phase, crystallite size |
| SEM, TEM | shape and size images |
| UV-Vis | band gap, plasmon peak |
| Dynamic light scattering | size in liquid |
| FTIR | surface groups, capping agent |

---

## 5. Worked examples

### Example 1: area gain from cutting a cube

A 1 cm cube has area 6 cm$^2$. Cut into 10 nm cubes ($10^{-6}$ cm edge): number $= 10^{18}$, area $= 10^{18}\times 6\times 10^{-12} = 6\times10^{6}$ cm$^2$ $= 600$ m$^2$. A million times more.

### Example 2: adsorption capacity

0.100 g of hydroxyapatite in 100 mL of 50 mg L$^{-1}$ $\text{Pb}^{2+}$ leaves 4.0 mg L$^{-1}$ (sample data).

$$q_e = \frac{(50 - 4)(0.100)}{0.100} = 46\ \text{mg g}^{-1}, \qquad \text{removal} = 92\%$$

---

## Theoretical yields in the lab

### Example 3: ZnO from zinc nitrate

2.97 g of $\text{Zn(NO}_3)_2\cdot6\text{H}_2\text{O}$ ($M = 297.49$) is 9.98 mmol. One mole gives one mole of ZnO ($M = 81.38$):

$$m = \frac{2.97}{297.49}\times81.38 = 0.812\ \text{g}$$

### Example 4: hydroxyapatite from calcium nitrate

10 mmol of $\text{Ca}^{2+}$ with 6 mmol of phosphate (Ca/P $= 1.67$) gives 1 mmol of $\text{Ca}_{10}(\text{PO}_4)_6(\text{OH})_2$ ($M = 1004.6$), about 1.00 g.

### What controls particle size

| Change | Usual effect |
| :--- | :--- |
| Stronger or faster reducing agent | more nuclei, smaller particles |
| More capping agent | smaller, more stable particles |
| Higher calcination temperature or longer time | larger crystallites |
| Slow addition of precipitant | more uniform growth |

---

## 6. Common mistakes

- Calling ball milling bottom up.
- Leaving out the capping agent: particles agglomerate.
- Treating crystallite size (XRD) and particle size (TEM) as the same.
- Saying surface area per gram falls as size falls. It rises as $1/d$.

---

## Exam notes

**Memorise**

- 1 to 100 nm; $S/V = 6/d$.
- Top down versus bottom up with three methods each.
- Hydroxyapatite formula and what it removes.

**Likely questions**

1. *Why are nanoparticles better catalysts?* More surface atoms per gram.
2. *Classify sol-gel and lithography.* Bottom up and top down.
3. *Role of $\text{NaBH}_4$?* Reducing agent: $\text{Ag}^+$ to Ag.
4. *How does hydroxyapatite capture lead?* Ion exchange and formation of lead phosphates.
