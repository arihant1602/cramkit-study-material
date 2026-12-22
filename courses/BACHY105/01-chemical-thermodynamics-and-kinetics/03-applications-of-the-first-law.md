---
title: "Applications of the First Law to Gas Processes"
summary: "Work, heat, internal energy and enthalpy changes for isothermal, adiabatic, isobaric, isochoric and free expansion, with numericals."
---

# Applications of the First Law to Gas Processes

The recipe for every problem:

1. Name the process (what is constant? reversible or not?).
2. Get $w$ from $w = -\int p_{ext}\,dV$.
3. Get $\Delta U = nC_{V,m}\Delta T$ and $\Delta H = nC_{p,m}\Delta T$ (ideal gas).
4. Get $q = \Delta U - w$.

Sign convention: $\Delta U = q + w$, work done **on** the system is positive.

---

## 1. Kinds of expansion work

### Free expansion ($p_{ext} = 0$)

$w = 0$. For an ideal gas in an insulated vessel, $q = 0$, so $\Delta U = 0$ and $\Delta T = 0$.

### Against a constant external pressure

$$w = -p_{ext}(V_2 - V_1)$$

### Reversible isothermal (ideal gas)

Here $p_{ext} = p = nRT/V$ at every step:

$$w = -\int_{V_1}^{V_2}\frac{nRT}{V}dV = -nRT\ln\frac{V_2}{V_1} = -nRT\ln\frac{p_1}{p_2}$$

Since $T$ is constant: $\Delta U = 0$, $\Delta H = 0$, $q = -w$.

```text
p
|*
| *
|  *              reversible work = whole area under the curve
|    *
|      **
|   .....***.....
|   :  irreversible (rectangle) ***
+---+---------------------------+---- V
    V1                          V2
```

The work **done by** the gas in an expansion is **maximum** for the reversible path.

---

## 2. Reversible adiabatic process

$q = 0$, so $dU = \delta w$:

$$nC_{V,m}\,dT = -\frac{nRT}{V}dV \quad\Rightarrow\quad C_{V,m}\frac{dT}{T} = -R\frac{dV}{V}$$

Integrate:

$$C_{V,m}\ln\frac{T_2}{T_1} = -R\ln\frac{V_2}{V_1}$$

Using $R/C_{V,m} = \gamma - 1$:

$$TV^{\gamma-1} = \text{const}, \qquad pV^{\gamma} = \text{const}, \qquad T^{\gamma}p^{1-\gamma} = \text{const}$$

The work is

$$w = \Delta U = nC_{V,m}(T_2 - T_1) = \frac{p_2V_2 - p_1V_1}{\gamma - 1}$$

Expansion cools the gas (it pays for the work from its own internal energy). This is why a $\text{CO}_2$ extinguisher jet is cold, although real extinguishers also involve throttling and phase change.

### Irreversible adiabatic (constant $p_{ext}$)

The relations $pV^\gamma$ do **not** apply. Instead solve

$$nC_{V,m}(T_2 - T_1) = -p_{ext}(V_2 - V_1)$$

---

## 3. Summary table (ideal gas)

| Process | $w$ | $q$ | $\Delta U$ | $\Delta H$ |
| :--- | :--- | :--- | :--- | :--- |
| Isothermal reversible | $-nRT\ln(V_2/V_1)$ | $-w$ | 0 | 0 |
| Isothermal, constant $p_{ext}$ | $-p_{ext}\Delta V$ | $-w$ | 0 | 0 |
| Isochoric | 0 | $nC_V\Delta T$ | $nC_V\Delta T$ | $nC_p\Delta T$ |
| Isobaric | $-p\Delta V = -nR\Delta T$ | $nC_p\Delta T$ | $nC_V\Delta T$ | $nC_p\Delta T$ |
| Adiabatic | $nC_V\Delta T$ | 0 | $nC_V\Delta T$ | $nC_p\Delta T$ |
| Free expansion | 0 | 0 | 0 | 0 |

($C_V$, $C_p$ here are molar values.)

---

## 4. Worked examples

### Example 1: reversible versus irreversible isothermal expansion

2.00 mol of ideal gas at 300 K expands from 10.0 L to 30.0 L.

**Reversible:**

$$w = -(2)(8.314)(300)\ln 3 = -5480\ \text{J}, \quad q = +5480\ \text{J}$$

**Irreversible**, against the constant final pressure $p_2 = nRT/V_2 = 166.3$ kPa:

$$w = -(166280\ \text{Pa})(0.020\ \text{m}^3) = -3326\ \text{J}, \quad q = +3326\ \text{J}$$

$\Delta U = \Delta H = 0$ in both. The reversible path does more work.

### Example 2: constant external pressure

A gas expands from 10 $\text{dm}^3$ to 30 $\text{dm}^3$ against 1 atm.

$$w = -101325\ \text{Pa} \times 20\times10^{-3}\ \text{m}^3 = -2026.5\ \text{J}$$

### Example 3: vaporising water

Find $w$, $q$ and $\Delta U$ when 1 mol of water boils at 373.15 K and 1 atm. $\Delta_{vap}H = 40670$ J mol$^{-1}$; liquid volume is 18.8 mL.

$$V_g = \frac{RT}{p} = \frac{8.314 \times 373.15}{101325} = 0.03062\ \text{m}^3$$

$$w = -p(V_g - V_l) = -101325\,(0.03062 - 0.0000188) = -3100\ \text{J}$$

$$q = \Delta H = +40670\ \text{J}, \qquad \Delta U = q + w = 37570\ \text{J}$$

### Example 4: reversible adiabatic expansion

1 mol monatomic ideal gas at 300 K expands reversibly and adiabatically from 10 to 20 L.

$$T_2 = T_1\left(\frac{V_1}{V_2}\right)^{\gamma-1} = 300\left(\tfrac12\right)^{2/3} = 189.0\ \text{K}$$

- $q = 0$
- $\Delta U = w = \tfrac32 R(189.0 - 300) = -1384$ J
- $\Delta H = \tfrac52 R(189.0 - 300) = -2307$ J

> [!NOTE]
> $\Delta H = \gamma\,\Delta U$ here. A quick check: $1.667 \times (-1384) = -2307$ J.

### Example 5: irreversible adiabatic expansion

1 mol monatomic gas at 300 K and 5 bar expands adiabatically against a constant 1 bar until $p_2 = 1$ bar.

$$\tfrac32 R(T_2 - T_1) = -p_{ext}\left(\frac{RT_2}{p_{ext}} - \frac{RT_1}{p_1}\right)$$

Cancel $R$: $1.5T_2 - 450 = -T_2 + 300\times\tfrac15$, so $2.5T_2 = 510$ and $T_2 = 204$ K.

The numbers, next to the reversible path with the same final pressure:

```python
R = 8.314
T1, p1, p2 = 300.0, 5.0, 1.0          # K, bar, bar
Cv, gamma = 1.5 * R, 5 / 3

T_irr = T1 * (1.5 + p2 / p1) / 2.5
T_rev = T1 * (p2 / p1) ** ((gamma - 1) / gamma)

for name, T2 in (("irreversible", T_irr), ("reversible", T_rev)):
    print(f"{name:13s} T2 = {T2:6.1f} K   w = dU = {Cv * (T2 - T1):8.1f} J")
```

```text
irreversible  T2 =  204.0 K   w = dU =  -1197.2 J
reversible    T2 =  157.6 K   w = dU =  -1776.0 J
```

The reversible path does more work and ends colder.

---

## Compression and a problem solving checklist

### Example 6: reversible versus one step compression

5 mol of ideal gas at 300 K is compressed isothermally from 1 bar to 10 bar.

**Reversible:**

$$w = -nRT\ln\frac{p_1}{p_2} = +5(8.314)(300)\ln 10 = +28.7\ \text{kJ}$$

**One step**, with 10 bar applied at once:

$$w = -p_2(V_2 - V_1) = nRT\left(\frac{p_2}{p_1} - 1\right) = 9nRT = +112.2\ \text{kJ}$$

Reversible compression needs the **least** work, and reversible expansion gives the **most**.

### Checklist

| Question | If yes |
| :--- | :--- |
| Is $p_{ext}$ constant? | $w = -p_{ext}\Delta V$ |
| Reversible and isothermal? | logarithm formula |
| Insulated? | $q = 0$, so $w = \Delta U$ |
| Rigid vessel? | $w = 0$, so $q = \Delta U$ |
| Ideal gas and $T$ unchanged? | $\Delta U = \Delta H = 0$ |

---

## 5. Common mistakes

- Using $w = -nRT\ln(V_2/V_1)$ for an irreversible expansion.
- Using $pV^\gamma = $ const for an irreversible adiabatic change.
- Saying $\Delta H = q$ for an adiabatic change. $q = 0$ but $\Delta H \ne 0$.
- Forgetting that the compression work is positive.
- Mixing $\text{dm}^3\,\text{atm}$ with joules: $1\ \text{dm}^3\,\text{atm} = 101.325$ J.

---

## Exam notes

**Memorise**

- $w_{rev,iso} = -nRT\ln(V_2/V_1)$.
- Adiabatic: $TV^{\gamma-1}$ and $pV^\gamma$ constant (reversible only).
- The summary table.

**Likely questions**

1. *Derive the work of reversible isothermal expansion.* Put $p = nRT/V$ into $-\int p\,dV$.
2. *Derive $pV^\gamma =$ constant.* Set $nC_VdT = -p\,dV$, integrate, then use $T = pV/nR$.
3. *Which is steeper on a $pV$ plot, isotherm or adiabat?* The adiabat, by a factor $\gamma$, since the temperature also falls.
4. *Why is reversible work maximum?* The external pressure is as high as it can be (equal to the gas pressure) at every step.
