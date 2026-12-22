---
title: "Third Law, Gibbs Energy and the Gibbs Helmholtz Equation"
summary: "Absolute entropy, Gibbs and Helmholtz energies, spontaneity criteria, the Gibbs Helmholtz equation and its use with cell EMF."
---

# Third Law, Gibbs Energy and the Gibbs Helmholtz Equation

## 1. Third law

> The entropy of a perfectly crystalline substance is zero at 0 K.

At 0 K a perfect crystal has one arrangement ($W = 1$), so $S = k_B\ln 1 = 0$.

It gives **absolute entropies**:

$$S(T) = \int_0^{T_m}\frac{C_p(s)}{T}dT + \frac{\Delta_{fus}H}{T_m} + \int_{T_m}^{T_b}\frac{C_p(l)}{T}dT + \frac{\Delta_{vap}H}{T_b} + \int_{T_b}^{T}\frac{C_p(g)}{T}dT$$

- At very low $T$, where data are missing, use the **Debye law** $C_p = aT^3$. Integrating gives $S(T) = aT^3/3 = C_p(T)/3$.
- Crystals with frozen disorder (CO, NO, ice) keep a **residual entropy** at 0 K. They are not "perfect crystals".
- It also implies that 0 K cannot be reached in a finite number of steps.

Standard reaction entropy:

$$\Delta_r S^\circ = \sum\nu S^\circ(\text{products}) - \sum\nu S^\circ(\text{reactants})$$

> [!NOTE]
> Elements have $\Delta_f H^\circ = 0$ in their standard state, but their $S^\circ$ is **not** zero at 298 K.

---

## 2. Free energies

Checking $\Delta S_{univ}$ needs the surroundings. Better to have a test using system quantities only.

At constant $T$ and $p$: $\Delta S_{surr} = -\Delta H/T$. So

$$\Delta S_{univ} = \Delta S - \frac{\Delta H}{T} \ge 0 \quad\Longleftrightarrow\quad \Delta H - T\Delta S \le 0$$

Define:

| Function | Definition | Criterion for spontaneity | Meaning of the decrease |
| :--- | :--- | :--- | :--- |
| Gibbs energy | $G = H - TS$ | $\Delta G_{T,p} < 0$ | maximum non-expansion work |
| Helmholtz energy | $A = U - TS$ | $\Delta A_{T,V} < 0$ | maximum total work |

$$\Delta G = \Delta H - T\Delta S$$

| $\Delta H$ | $\Delta S$ | Spontaneous |
| :---: | :---: | :--- |
| $-$ | $+$ | at all temperatures |
| $+$ | $-$ | at no temperature |
| $-$ | $-$ | only at low $T$ (below $\Delta H/\Delta S$) |
| $+$ | $+$ | only at high $T$ (above $\Delta H/\Delta S$) |

### Link with equilibrium and cells

$$\Delta_r G = \Delta_r G^\circ + RT\ln Q, \qquad \Delta_r G^\circ = -RT\ln K, \qquad \Delta_r G = -nFE$$

---

## 3. Gibbs Helmholtz equation

### Derivation

From $G = H - TS$ and $H = U + pV$:

$$dG = dU + p\,dV + V\,dp - T\,dS - S\,dT$$

For a reversible change with only $pV$ work, $dU = T\,dS - p\,dV$, so

$$dG = V\,dp - S\,dT \quad\Rightarrow\quad \left(\frac{\partial G}{\partial T}\right)_p = -S$$

Substitute $S = -(\partial G/\partial T)_p$ into $G = H - TS$:

$$G = H + T\left(\frac{\partial G}{\partial T}\right)_p$$

For a change:

$$\boxed{\Delta G = \Delta H + T\left(\frac{\partial \Delta G}{\partial T}\right)_p}$$

Another form, using the quotient rule:

$$\left(\frac{\partial (\Delta G/T)}{\partial T}\right)_p = -\frac{\Delta H}{T^2}$$

If $\Delta H$ is constant between $T_1$ and $T_2$:

$$\frac{\Delta G_2}{T_2} - \frac{\Delta G_1}{T_1} = \Delta H\left(\frac{1}{T_2} - \frac{1}{T_1}\right)$$

### Application to a galvanic cell (the EMF experiment)

Put $\Delta G = -nFE$:

$$\Delta S = nF\left(\frac{\partial E}{\partial T}\right)_p, \qquad \Delta H = -nFE + nFT\left(\frac{\partial E}{\partial T}\right)_p$$

So measuring the EMF of the $\text{Zn} - \text{Cu}$ cell at two or more temperatures gives $\Delta G$, $\Delta S$ and $\Delta H$ without any calorimeter.

Procedure: set up $\text{Zn} \mid \text{ZnSO}_4 \parallel \text{CuSO}_4 \mid \text{Cu}$ with a salt bridge, read $E$ with a high resistance voltmeter or potentiometer at several temperatures in a water bath, plot $E$ against $T$; the slope is the temperature coefficient.

---

## 4. Worked examples

### Example 1: ammonia synthesis

$S^\circ$ (J K$^{-1}$ mol$^{-1}$): $\text{N}_2$ 191.6, $\text{H}_2$ 130.7, $\text{NH}_3$ 192.8. $\Delta_fH^\circ(\text{NH}_3) = -45.9$ kJ mol$^{-1}$.

For $\text{N}_2 + 3\text{H}_2 \rightarrow 2\text{NH}_3$:

$$\Delta S^\circ = 2(192.8) - 191.6 - 3(130.7) = -198.1\ \text{J K}^{-1}$$

$$\Delta H^\circ = 2(-45.9) = -91.8\ \text{kJ}$$

$$\Delta G^\circ_{298} = -91.8 - 298.15(-0.1981) = -32.7\ \text{kJ}$$

$$K = e^{-\Delta G^\circ/RT} \approx 5.4\times10^{5}$$

It stops being spontaneous (standard conditions) above about $T = \Delta H/\Delta S = 463$ K. At 700 K, $\Delta G^\circ \approx +46.9$ kJ (assuming constant $\Delta H$ and $\Delta S$). Industry still runs hot for speed, and uses high pressure to recover yield.

### Example 2: decomposing limestone

$\text{CaCO}_3 \rightarrow \text{CaO} + \text{CO}_2$: $\Delta H^\circ = 178.3$ kJ, $\Delta S^\circ = 160.5$ J K$^{-1}$.

- At 298 K: $\Delta G^\circ = 178.3 - 298.15(0.1605) = +130.4$ kJ (not spontaneous).
- Minimum temperature: $T = 178300/160.5 = 1111$ K.

### Example 3: integrated Gibbs Helmholtz

For the ammonia reaction, find $\Delta G^\circ$ at 500 K from $\Delta G^\circ_{298} = -32.7$ kJ and $\Delta H^\circ = -91.8$ kJ.

$$\Delta G_{500} = 500\left[\frac{-32.74}{298.15} - 91.8\left(\frac{1}{500} - \frac{1}{298.15}\right)\right] = +7.25\ \text{kJ}$$

### Example 4: thermodynamic functions from EMF

For the Daniell cell ($n = 2$) suppose $E = 1.0990$ V at 303 K and $1.0968$ V at 323 K (illustrative readings).

```python
F = 96485.0
n = 2
T1, E1 = 303.0, 1.0990
T2, E2 = 323.0, 1.0968

slope = (E2 - E1) / (T2 - T1)
dS = n * F * slope
for T, E in ((T1, E1), (T2, E2)):
    dG = -n * F * E
    dH = dG + T * dS
    print(f"T={T:.0f} K  dG={dG/1000:8.2f} kJ/mol  dS={dS:6.2f} J/K/mol  dH={dH/1000:8.2f} kJ/mol")
print(f"dE/dT = {slope:.2e} V/K")
```

```text
T=303 K  dG= -212.07 kJ/mol  dS=-21.23 J/K/mol  dH= -218.51 kJ/mol
T=323 K  dG= -211.65 kJ/mol  dS=-21.23 J/K/mol  dH= -218.51 kJ/mol
dE/dT = -1.10e-04 V/K
```

---

## Spontaneity near a phase change

### Example 5: vaporising water on either side of the boiling point

Take $\Delta H = 40670$ J and $\Delta S = 109.0$ J K$^{-1}$ per mole, both constant.

| $T$ (K) | $\Delta G = \Delta H - T\Delta S$ (J) | Direction |
| :---: | ---: | :--- |
| 363.15 | $+1087$ | condensation is spontaneous |
| 373.15 | about 0 | liquid and vapour in equilibrium (1 atm) |
| 383.15 | $-1093$ | vaporisation is spontaneous |

At equilibrium $\Delta G = 0$, which is why $\Delta S_{vap} = \Delta H_{vap}/T_b$.

---

## 5. Common mistakes

- Subtracting $T\Delta S$ in J from $\Delta H$ in kJ.
- Reading $\Delta G^\circ > 0$ as "no product at all". It means $K < 1$.
- Treating $\Delta G < 0$ as "fast". Diamond to graphite has $\Delta G < 0$ but is immeasurably slow.
- Losing the sign of $\partial E/\partial T$.

---

## Exam notes

**Memorise**

- Third law statement; $S = C_p/3$ in the Debye region.
- $G = H - TS$, $A = U - TS$, $\Delta G = -nFE = -RT\ln K$ (standard values for $K$).
- $\Delta G = \Delta H + T(\partial\Delta G/\partial T)_p$ and $(\partial(\Delta G/T)/\partial T)_p = -\Delta H/T^2$.

**Likely questions**

1. *Derive the Gibbs Helmholtz equation.* Show $dG = Vdp - SdT$, so $(\partial G/\partial T)_p = -S$, then substitute in $G = H - TS$.
2. *Why is $\Delta G$ the spontaneity test at constant $T$, $p$?* Because $-\Delta G/T$ equals $\Delta S_{univ}$.
3. *A cell has positive $\partial E/\partial T$. Sign of $\Delta S$?* Positive.
4. *Find $T$ above which a reaction with $\Delta H = 40$ kJ and $\Delta S = 100$ J K$^{-1}$ is spontaneous.* $40000/100 = 400$ K.
