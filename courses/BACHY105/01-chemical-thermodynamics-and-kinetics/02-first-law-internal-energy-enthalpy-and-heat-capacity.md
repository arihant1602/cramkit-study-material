---
title: "First Law, Internal Energy, Enthalpy and Heat Capacity"
summary: "The first law as energy conservation, internal energy and enthalpy, heat capacities, the relation between Cp and Cv, and Hess law."
---

# First Law, Internal Energy, Enthalpy and Heat Capacity

> **First law:** energy can be changed from one form to another but cannot be created or destroyed. The energy of an isolated system is constant.

It rules out a **perpetual motion machine of the first kind**, one that delivers work without any energy input.

---

## 1. Internal energy

The **internal energy** $U$ is the total energy stored inside the system: kinetic energy of molecules (translation, rotation, vibration) plus potential energy from interactions and bonds. We can only measure changes, $\Delta U$.

For a closed system:

$$\Delta U = q + w \qquad \text{and in differential form} \qquad dU = \delta q + \delta w$$

($w$ positive when done **on** the system, $q$ positive when absorbed.)

- $U$ is a state function, so $\oint dU = 0$.
- For an **ideal gas**, $U$ depends only on $T$ (no intermolecular forces). This is Joule's law.

---

## 2. Heat at constant volume

If only $pV$ work is possible and $V$ is fixed, $w = 0$, so

$$q_V = \Delta U$$

A **bomb calorimeter** measures exactly this.

---

## 3. Enthalpy

Most chemistry happens at constant (atmospheric) pressure, where the system also pushes back the air. Define

$$H = U + pV$$

### Derivation of $q_p = \Delta H$

At constant pressure $p = p_{ext}$, so $w = -p\,\Delta V$:

$$\Delta U = q_p - p\Delta V$$

$$q_p = (U_2 + pV_2) - (U_1 + pV_1) = H_2 - H_1 = \Delta H$$

- $\Delta H < 0$: **exothermic**. $\Delta H > 0$: **endothermic**.

For reactions involving ideal gases at constant $T$:

$$\Delta H = \Delta U + \Delta n_g RT$$

where $\Delta n_g$ = moles of gaseous products minus moles of gaseous reactants.

---

## 4. Heat capacity

The **heat capacity** is the heat needed to raise the temperature by 1 K:

$$C = \frac{\delta q}{dT}$$

| Term | Meaning | Unit |
| :--- | :--- | :--- |
| Heat capacity $C$ | for the whole sample | $\text{J K}^{-1}$ |
| Specific heat capacity $c$ | per gram | $\text{J g}^{-1}\text{K}^{-1}$ |
| Molar heat capacity $C_m$ | per mole | $\text{J mol}^{-1}\text{K}^{-1}$ |

$$C_V = \left(\frac{\partial U}{\partial T}\right)_V, \qquad C_p = \left(\frac{\partial H}{\partial T}\right)_p$$

So $\Delta U = \int nC_{V,m}\,dT$ and $\Delta H = \int nC_{p,m}\,dT$. For an ideal gas both hold for **any** process, because $U$ and $H$ depend only on $T$.

### Relation between $C_p$ and $C_V$ (ideal gas)

$$H = U + pV = U + nRT$$

Differentiate with respect to $T$:

$$C_p = C_V + nR \quad\Rightarrow\quad C_{p,m} - C_{V,m} = R$$

$C_p$ is larger because at constant pressure part of the heat goes into expansion work.

| Ideal gas | $C_{V,m}$ | $C_{p,m}$ | $\gamma = C_p/C_V$ |
| :--- | :---: | :---: | :---: |
| Monatomic (He, Ar) | $\tfrac{3}{2}R$ | $\tfrac{5}{2}R$ | 1.67 |
| Diatomic, near room $T$ ($\text{N}_2$, $\text{O}_2$) | $\tfrac{5}{2}R$ | $\tfrac{7}{2}R$ | 1.40 |
| Non-linear polyatomic, vibrations ignored | $3R$ | $4R$ | 1.33 |

### Temperature dependence

Real heat capacities vary with $T$, often fitted as

$$C_{p,m} = a + bT + \frac{c}{T^2}$$

---

## 5. Thermochemistry: Hess law and Kirchhoff equation

**Hess law:** because $H$ is a state function, $\Delta H$ of a reaction is the same whether it happens in one step or many.

$$\Delta_r H^\circ = \sum \nu\,\Delta_f H^\circ(\text{products}) - \sum \nu\,\Delta_f H^\circ(\text{reactants})$$

**Kirchhoff equation** (how $\Delta H$ changes with $T$):

$$\Delta H(T_2) = \Delta H(T_1) + \int_{T_1}^{T_2} \Delta C_p\,dT$$

---

## 6. Worked examples

### Example 1: heating nitrogen with temperature dependent heat capacity

For $\text{N}_2$: $C_{p,m} = 28.58 + 3.77\times10^{-3}T - 0.50\times10^{5}/T^2$ (J K$^{-1}$ mol$^{-1}$). Find $\Delta H$ for 1 mol heated from 298 K to 500 K at constant pressure.

$$\Delta H = \int_{298}^{500}\left(a + bT + cT^{-2}\right)dT = \left[aT + \tfrac{1}{2}bT^2 - \tfrac{c}{T}\right]_{298}^{500}$$

with $a = 28.58$, $b = 3.77\times10^{-3}$, $c = -0.50\times10^{5}$. Evaluating gives

$$\Delta H = 6009\ \text{J mol}^{-1} \approx 6.01\ \text{kJ mol}^{-1}$$

### Example 2: constant volume versus constant pressure

2.00 mol of an ideal diatomic gas is heated from 300 K to 400 K.

| Path | $q$ | $w$ | $\Delta U$ | $\Delta H$ |
| :--- | ---: | ---: | ---: | ---: |
| Constant $V$ | $+4157$ J | 0 | $+4157$ J | $+5820$ J |
| Constant $p$ | $+5820$ J | $-1663$ J | $+4157$ J | $+5820$ J |

- $\Delta U = nC_{V,m}\Delta T = 2 \times \tfrac{5}{2}\times 8.314 \times 100 = 4157$ J.
- $\Delta H = nC_{p,m}\Delta T = 2 \times \tfrac{7}{2}\times 8.314 \times 100 = 5820$ J.
- At constant $p$: $w = -nR\Delta T = -1663$ J.

$\Delta U$ and $\Delta H$ are the same on both paths. $q$ and $w$ are not.

### Example 3: $\Delta H$ from $\Delta U$

For $\text{N}_2(g) + 3\text{H}_2(g) \rightarrow 2\text{NH}_3(g)$, $\Delta H = -91.8$ kJ at 298 K. Find $\Delta U$.

$$\Delta n_g = 2 - 4 = -2$$

$$\Delta U = \Delta H - \Delta n_g RT = -91.8 - (-2)(8.314\times10^{-3})(298) = -91.8 + 4.96 = -86.8\ \text{kJ}$$

### Example 4: Hess law

Given $\text{C} + \text{O}_2 \rightarrow \text{CO}_2$, $\Delta H_1 = -393.5$ kJ, and $\text{CO} + \tfrac12\text{O}_2 \rightarrow \text{CO}_2$, $\Delta H_2 = -283.0$ kJ, find $\Delta H$ for $\text{C} + \tfrac12\text{O}_2 \rightarrow \text{CO}$.

Reverse the second and add to the first: $\Delta H = -393.5 + 283.0 = -110.5$ kJ.

---

## Further worked problems

### Enthalpy of combustion from formation data

$\text{CH}_4(g) + 2\text{O}_2(g) \rightarrow \text{CO}_2(g) + 2\text{H}_2\text{O}(l)$, with $\Delta_fH^\circ$ (kJ mol$^{-1}$): $\text{CH}_4$ $-74.8$, $\text{CO}_2$ $-393.5$, $\text{H}_2\text{O}(l)$ $-285.8$.

$$\Delta H = [-393.5 + 2(-285.8)] - [-74.8] = -890.3\ \text{kJ}$$

Here $\Delta n_g = 1 - 3 = -2$, so at 298 K:

$$\Delta U = -890.3 + 2(8.314)(298)\times10^{-3} = -885.3\ \text{kJ}$$

A bomb calorimeter would measure $\Delta U$, the second number.

### How a calorimeter is used

1. Burn a known mass of a standard of known $\Delta U$ and record $\Delta T$. This gives the calorimeter constant $C_{cal} = q/\Delta T$.
2. Burn the unknown in the same calorimeter: $\Delta U = -C_{cal}\Delta T/n$.
3. Convert to $\Delta H$ with $\Delta n_g RT$.

---

## 7. Common mistakes

- Writing $\Delta U = q - w$ while also taking expansion work as negative.
- Using $q = \Delta H$ when the pressure is not constant.
- Counting liquids and solids in $\Delta n_g$.
- Adding $\Delta n_g RT$ in J to $\Delta H$ in kJ.
- Using $C_p - C_V = R$ for a whole sample of $n$ moles. It is $nR$.

---

## Exam notes

**Memorise**

- $\Delta U = q + w$; $H = U + pV$; $q_V = \Delta U$; $q_p = \Delta H$.
- $\Delta H = \Delta U + \Delta n_g RT$.
- $C_{p,m} - C_{V,m} = R$ and the $\gamma$ values.
- Hess law and Kirchhoff equation.

**Likely questions**

1. *Derive $q_p = \Delta H$.* Put $w = -p\Delta V$ into the first law and group $U + pV$.
2. *Why is $C_p > C_V$?* At constant pressure some of the heat does expansion work, so more heat is needed per kelvin.
3. *When is $\Delta H = \Delta U$ for a reaction?* When $\Delta n_g = 0$, or only condensed phases take part (the $p\Delta V$ term is negligible).
4. *Define molar heat capacity.* Heat needed to raise the temperature of one mole by one kelvin.
