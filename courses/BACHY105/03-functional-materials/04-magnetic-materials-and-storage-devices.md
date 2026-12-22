---
title: "Magnetic Materials and Storage Devices"
summary: "Origin of magnetism, dia, para, ferro and antiferromagnetism, hysteresis, soft and hard magnets and their use in data storage."
---

# Magnetic Materials and Storage Devices

## 1. Where magnetism comes from

Electrons have **spin** and **orbital** motion, each acting as a tiny magnet. Paired electrons cancel. **Unpaired electrons** give a net atomic moment.

Spin only magnetic moment for $n$ unpaired electrons:

$$\mu = \sqrt{n(n+2)}\ \mu_B$$

**Magnetisation** $M = \chi H$, where $\chi$ is the magnetic susceptibility. $B = \mu_0(H + M)$.

---

## 2. The four classes

| Class | Moments without field | In a field | $\chi$ | Temperature | Examples |
| :--- | :--- | :--- | :--- | :--- | :--- |
| Diamagnetic | none (all paired) | weakly **opposes** | small negative (about $-10^{-5}$) | nearly independent | Cu, Zn, $\text{H}_2\text{O}$, NaCl, Bi |
| Paramagnetic | present, random | weakly aligns | small positive | $\chi = C/T$ (Curie law) | Al, $\text{O}_2$, $\text{CuSO}_4$, Pt |
| Ferromagnetic | parallel in **domains** | very strong, stays magnetised | large positive ($10^2$ to $10^5$) | becomes paramagnetic above $T_C$: $\chi = C/(T - \theta)$ | Fe, Co, Ni |
| Antiferromagnetic | neighbours antiparallel and equal | weak | small positive | peaks at Neel temperature $T_N$ | MnO, NiO, Cr |

```text
 paramagnetic:     ^  >  v  <  ^  v      (random)
 ferromagnetic:    ^  ^  ^  ^  ^  ^      (parallel)
 antiferro:        ^  v  ^  v  ^  v      (cancel)
 ferrimagnetic:    ^  v  ^  v  (unequal sizes, net moment; e.g. Fe3O4, ferrites)
```

- Diamagnetism exists in **all** matter but is hidden when unpaired spins are present.
- Curie temperatures: Fe 1043 K, Co about 1390 K, Ni 627 K. MnO Neel temperature about 118 K.

---

## 3. Domains and hysteresis

A ferromagnet is split into **domains**, each magnetised in some direction. A field makes favourable domains grow and rotate. After the field is removed, much of the alignment remains.

```text
                M
                |        ___---- saturation (Ms)
     Mr (remanence) ___/    /
             __/ |      /
            /    |    /
   --------/-----+---/----------> H
          /      | Hc (coercivity)
     ___/    ___/
 ----_______/
```

- **Remanence:** magnetisation left at $H = 0$.
- **Coercivity:** reverse field needed to bring $M$ to zero.
- **Loop area:** energy lost as heat per cycle per unit volume.

| | Soft magnet | Hard magnet |
| :--- | :--- | :--- |
| Coercivity | low | high |
| Loop | narrow | wide |
| Examples | soft iron, Fe-Si, permalloy, soft ferrites | Nd-Fe-B, SmCo, Alnico, hard ferrites |
| Use | transformer cores, read/write heads | permanent magnets, recording media |

---

## 4. Storage devices

A bit is stored as the **direction** of magnetisation of a small region. Good media need high enough coercivity to keep data, but low enough to be written.

| Device | How it works |
| :--- | :--- |
| Hard disk drive | thin Co alloy film on a spinning disk; an inductive head writes, a **GMR or TMR** head reads |
| Magnetic tape | magnetic particles on polymer film; cheap archival storage |
| Magnetic stripe card | stripe of ferromagnetic particles |
| MRAM | bit stored in a magnetic tunnel junction; non volatile |

- **GMR (giant magnetoresistance):** in thin ferromagnetic and non magnetic layers, resistance changes strongly with the relative alignment of the magnetic layers. It allows very small bits to be read.
- **Superparamagnetic limit:** if grains are too small, thermal energy flips them and data is lost. Higher anisotropy media and heat assisted recording push this limit.

---

## 5. Worked examples

### Example 1: spin only moments

| Ion | d electrons | Unpaired $n$ | $\mu$ ($\mu_B$) |
| :--- | :---: | :---: | :---: |
| $\text{Cu}^{2+}$ | 9 | 1 | 1.73 |
| $\text{Ni}^{2+}$ | 8 | 2 | 2.83 |
| $\text{Fe}^{2+}$ (high spin) | 6 | 4 | 4.90 |
| $\text{Fe}^{3+}$, $\text{Mn}^{2+}$ (high spin) | 5 | 5 | 5.92 |
| $\text{Zn}^{2+}$ | 10 | 0 | 0 (diamagnetic) |

### Example 2: Curie law

A paramagnet has $\chi = 1.2\times10^{-3}$ at 300 K. At 150 K, $\chi = 1.2\times10^{-3}\times 300/150 = 2.4\times10^{-3}$.

### Example 3: choose a material

- Transformer core: soft (small hysteresis loss at 50 Hz).
- Loudspeaker magnet: hard (Nd-Fe-B).

---

## Writing, keeping and reading a bit

1. **Write:** current in the head coil makes a field larger than the coercivity of the grains under it.
2. **Keep:** with no field, the remanent magnetisation stays.
3. **Read:** the stray field from each transition changes the resistance of the GMR or TMR sensor.

In **perpendicular recording** the magnetisation points out of the disk surface, which packs bits more densely than the older longitudinal method.

### Example 4: size of a bit

At an areal density of 1 terabit per square inch, the area per bit is $(0.0254)^2/10^{12} = 645$ nm$^2$, about 25 nm on a side.

### Example 5: hysteresis loss

A core of volume $10^{-3}$ m$^3$ with loop area 200 J m$^{-3}$ per cycle, at 50 Hz:

$$P = 200 \times 10^{-3} \times 50 = 10\ \text{W}$$

A soft material with a narrower loop wastes less.

---

## 6. Common mistakes

- Saying diamagnetic materials are not affected by a field. They are weakly repelled.
- Confusing antiferro (cancel) with ferri (partial cancel).
- Using a soft magnet to store data.
- Quoting the Curie temperature for antiferromagnets instead of Neel.

---

## Exam notes

**Memorise**

- Four classes with sign of $\chi$, spin picture and examples.
- Hysteresis terms; soft versus hard.
- GMR read head, bit as magnetisation direction.

**Likely questions**

1. *Why is iron ferromagnetic?* Exchange interaction aligns unpaired d electrons in domains.
2. *What happens above the Curie temperature?* Thermal motion destroys alignment; it turns paramagnetic.
3. *Is $\text{O}_2$ paramagnetic?* Yes, two unpaired $\pi^*$ electrons.
4. *Which property keeps stored data safe?* High coercivity and enough anisotropy per grain.
