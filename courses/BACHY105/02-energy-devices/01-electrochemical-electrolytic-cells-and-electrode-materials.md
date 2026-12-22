---
title: "Electrochemical and Electrolytic Cells and Electrode Materials"
summary: "Galvanic and electrolytic cells, cell notation, electrode types and materials including semiconductor electrodes, and Faraday laws."
---

# Electrochemical and Electrolytic Cells and Electrode Materials

An **electrochemical cell** links a redox reaction to an electric current. Oxidation and reduction are separated in space, so the electrons must travel through a wire where they can do work.

Every cell needs:

- two **electrodes** (electronic conductors),
- an **electrolyte** (ionic conductor),
- an external circuit, and usually a **salt bridge** or porous separator.

---

## 1. Two kinds of cell

| Feature | Galvanic (voltaic) | Electrolytic |
| :--- | :--- | :--- |
| Energy change | chemical to electrical | electrical to chemical |
| Reaction | spontaneous, $\Delta G < 0$, $E_{cell} > 0$ | non-spontaneous, $\Delta G > 0$ |
| External source | none | required |
| Anode (oxidation) | negative terminal | positive terminal |
| Cathode (reduction) | positive terminal | negative terminal |
| Examples | battery in use, Daniell cell, fuel cell | electroplating, water splitting, charging a battery |

> [!IMPORTANT]
> **Anode = oxidation, cathode = reduction, in every cell.** Only the sign of the terminal changes. Memory aid: "An Ox, Red Cat".

---

## 2. Daniell cell

```text
          e- flows  --->   [ voltmeter ]   --->
        |                                        |
   Zn (anode, -)          salt bridge       Cu (cathode, +)
        |          anions <==  KCl  ==> cations    |
   ZnSO4(aq)                                  CuSO4(aq)
```

- Anode: $\text{Zn} \rightarrow \text{Zn}^{2+} + 2e^-$
- Cathode: $\text{Cu}^{2+} + 2e^- \rightarrow \text{Cu}$
- Overall: $\text{Zn} + \text{Cu}^{2+} \rightarrow \text{Zn}^{2+} + \text{Cu}$, $E^\circ = 0.34 - (-0.76) = 1.10$ V

**Salt bridge** (KCl, $\text{KNO}_3$ or $\text{NH}_4\text{NO}_3$ in agar gel): completes the circuit, keeps both half cells electrically neutral, and minimises the liquid junction potential. Do not use KCl with $\text{Ag}^+$ solutions.

### Cell notation

$$\text{Zn(s)} \mid \text{Zn}^{2+}(c_1) \parallel \text{Cu}^{2+}(c_2) \mid \text{Cu(s)}$$

Anode on the left, cathode on the right. A single line is a phase boundary, a double line is the salt bridge.

---

## 3. Electrolytic cells

| Electrolysis of | Cathode | Anode |
| :--- | :--- | :--- |
| Molten NaCl | $\text{Na}^+ + e^- \rightarrow \text{Na}$ | $2\text{Cl}^- \rightarrow \text{Cl}_2 + 2e^-$ |
| Water (with a little $\text{H}_2\text{SO}_4$) | $4\text{H}^+ + 4e^- \rightarrow 2\text{H}_2$ | $2\text{H}_2\text{O} \rightarrow \text{O}_2 + 4\text{H}^+ + 4e^-$ |

Water needs at least 1.23 V. In practice it needs more, because of **overpotential** (extra voltage to drive the electrode kinetics) and resistance losses.

### Faraday laws

1. Mass deposited is proportional to the charge passed.
2. For the same charge, masses are proportional to the equivalent masses $M/z$.

$$m = \frac{Q M}{zF} = \frac{I t M}{zF}, \qquad F = 96485\ \text{C mol}^{-1}$$

---

## 4. Electrode types and materials

| Electrode type | Construction | Example |
| :--- | :--- | :--- |
| Metal in its ion | metal dipped in its salt | $\text{Zn}\mid\text{Zn}^{2+}$, $\text{Cu}\mid\text{Cu}^{2+}$ |
| Gas | inert Pt with gas bubbling | hydrogen electrode |
| Redox | inert metal in two oxidation states | $\text{Pt}\mid\text{Fe}^{2+},\text{Fe}^{3+}$ |
| Metal, insoluble salt | metal coated with salt | calomel $\text{Hg}\mid\text{Hg}_2\text{Cl}_2\mid\text{Cl}^-$, $\text{Ag}\mid\text{AgCl}$ |
| Membrane | potential across a selective membrane | glass pH electrode |
| Semiconductor | light or gate voltage controls carriers | $\text{TiO}_2$, Si, $\text{WO}_3$ |

**A good electrode** conducts well, is stable in the electrolyte, has a large surface area, catalyses the wanted reaction and is affordable.

| Material | Used in |
| :--- | :--- |
| Platinum | reference and fuel cell catalyst |
| Graphite, carbon | Li ion anode, electrolysis |
| Metal oxides ($\text{LiCoO}_2$, $\text{PbO}_2$, $\text{MnO}_2$) | battery cathodes |
| Ni-yttria stabilised zirconia | SOFC anode |
| Si, $\text{TiO}_2$, GaAs, CdTe | solar and photoelectrochemical cells |

### Semiconductor electrodes

A semiconductor has a filled **valence band** (VB), an empty **conduction band** (CB) and a gap $E_g$ between them.

- **n-type** (donor doped): electrons are the majority carriers. Under light it acts as a **photoanode** ($\text{TiO}_2$, ZnO, $\text{Fe}_2\text{O}_3$): holes move to the surface and oxidise.
- **p-type** (acceptor doped): holes are the majority. It acts as a **photocathode** (p-Si, $\text{Cu}_2\text{O}$): electrons reach the surface and reduce.
- At the electrode-electrolyte contact the bands **bend**, giving an electric field that separates photo-generated electrons and holes.

Silicon forms: single crystal (most ordered, most efficient, costliest), polycrystalline (cheaper), amorphous (thin film, lowest efficiency).

---

## 5. Worked examples

### Example 1: identify and write a cell

For $\text{Ni} + 2\text{Ag}^+ \rightarrow \text{Ni}^{2+} + 2\text{Ag}$ ($E^\circ$: Ni $-0.25$ V, Ag $+0.80$ V):

- Ni is oxidised, so it is the anode.
- Notation: $\text{Ni}\mid\text{Ni}^{2+}\parallel\text{Ag}^+\mid\text{Ag}$
- $E^\circ = 0.80 - (-0.25) = 1.05$ V, positive, so galvanic.

### Example 2: copper plating

2.00 A for 30 min in $\text{CuSO}_4$:

$$Q = 2.00 \times 1800 = 3600\ \text{C}, \qquad m = \frac{3600 \times 63.55}{2 \times 96485} = 1.19\ \text{g}$$

### Example 3: gas from water electrolysis

1.50 A for 1 h gives $Q = 5400$ C.

- $n(\text{H}_2) = 5400/(2F) = 0.0280$ mol, or 627 mL at STP (22.414 L mol$^{-1}$)
- $n(\text{O}_2)$ is half of that, 314 mL

---

## One more example and a summary

### Example 4: time needed for plating

How long must 0.500 A flow to deposit 0.500 g of silver ($M = 107.87$, $z = 1$)?

$$t = \frac{mzF}{MI} = \frac{0.500 \times 96485}{107.87 \times 0.500} = 894\ \text{s} \approx 14.9\ \text{min}$$

### Example 5: electrolysis of concentrated brine

- Anode: $2\text{Cl}^- \rightarrow \text{Cl}_2 + 2e^-$ (chlorine wins over oxygen at high concentration, because oxygen evolution has a large overpotential).
- Cathode: $2\text{H}_2\text{O} + 2e^- \rightarrow \text{H}_2 + 2\text{OH}^-$ (water is reduced instead of $\text{Na}^+$).
- Solution left: NaOH. This is the chlor-alkali process.

---

## 6. Common mistakes

- Calling the anode always negative.
- Sending electrons through the salt bridge. Only **ions** move there.
- Forgetting $z$ in Faraday's law.
- Multiplying $E^\circ$ values when an equation is multiplied. $E$ is intensive.

---

## Exam notes

**Memorise**

- Galvanic versus electrolytic table, cell notation rules.
- Faraday's law formula.
- Electrode types with one example each; n-type as photoanode, p-type as photocathode.

**Likely questions**

1. *What is the salt bridge for?* Completes the circuit and keeps the solutions neutral.
2. *Why is platinum used in the hydrogen electrode?* It is inert, conducts, and catalyses $\text{H}_2 \rightleftharpoons 2\text{H}^+ + 2e^-$.
3. *How does a secondary battery show both cell types?* It is galvanic on discharge and electrolytic on charge.
4. *Why does a semiconductor's conductivity rise on heating?* More electrons cross the gap, creating more carriers.
