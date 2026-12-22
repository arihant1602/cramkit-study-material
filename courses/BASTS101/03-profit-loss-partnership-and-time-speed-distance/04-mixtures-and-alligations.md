---
title: "Mixtures and Alligations"
summary: "Master the Rule of Alligation with its derivation, unit-consistency trap, 2- and 3-variety mixing, repeated and unequal replacement formulas, milk-water dilution, and vessel mixing."
---

# Mixtures and Alligations

## 1. Plain-Language Intuition and Derivation

**Alligation** *(also spelled "allegations" in the syllabus)* is simply the weighted-average lever equation turned into a super-fast **cross diagram**.

Suppose quantity $Q_c$ of a **cheaper** ingredient (unit cost $c$) is mixed with quantity $Q_d$ of a **dearer** ingredient (unit cost $d$, where $c < d$) to obtain a mixture of **mean price** $m$ ($c < m < d$):

$$m = \frac{c Q_c + d Q_d}{Q_c + Q_d}$$

- Cross-multiply and group terms:
  $$m Q_c + m Q_d = c Q_c + d Q_d \implies (m - c) Q_c = (d - m) Q_d$$

- **Rule of Alligation:**

$$\frac{\text{Quantity of Cheaper}}{\text{Quantity of Dearer}} = \frac{d - m}{m - c}$$

### Visual Cross Diagram

```text
   Cheaper (c)              Dearer (d)
         \                    /
          \                  /
           Mean Price (m)
          /                  \
         /                    \
      (d - m)              (m - c)

   Ratio  (Cheaper : Dearer)  =  (d - m) : (m - c)
```

> [!CAUTION]
> **Unit-Consistency Rule (MUST OBEY!):**
> **All three values ($c$, $d$, and $m$) MUST share the exact same unit and basis!**
> - Never mix **CP** of ingredients with **SP** of the mixture! First convert mixture `SP` back to mixture `CP` via $CP_m = \dfrac{SP_m}{1 + p/100}$.
> - Standard CP of pure **water** added to milk or alcohol is **`₹0`**.

---

## 2. Core Extensions and Shortcuts

### 2.1 Water-at-Cost-Price Milk Dilution Shortcut

If pure milk is bought at CP, diluted with water (cost ₹0), and **sold at CP** to earn a profit of **$P\%$**:

$$\frac{\text{Water}}{\text{Milk}} = \frac{P}{100}$$

- Example: To gain `20%` by selling milk at CP, mix **Water : Milk = `20 : 100 = 1 : 5`**.

### 2.2 Mixing Three Varieties

When mixing prices $p_1 < p_2 < p_3$ to hit target mean $m$ (say $p_1 < p_2 < m < p_3$):

1. Pair every price **below $m$** with a price **above $m$**: here `(p_1, p_3)` and `(p_2, p_3)`.
2. Run standard alligation on each pair to get two ratios.
3. **Add** the weights for the repeated price (`p_3`)! *(Note: for 3+ varieties, infinitely many valid ratios exist — combine any positive multiples of the valid pairs, matching MCQ options!)*

### 2.3 Repeated Equal Replacement Formula (with Derivation)

A vessel holds **$Q_0$** litres of pure liquid. In each step, **$x$** litres of the current mixture are drawn out and replaced with water (or another liquid). Repeat **$n$ times**.

- **After Step 1:** Pure liquid left $= Q_0 - x = Q_0\left(1 - \frac{x}{Q_0}\right)$.

- **After Step 2:** Removing $x$ litres of the homogeneous mixture removes the exact fraction $\frac{x}{Q_0}$ of the **remaining** pure liquid too!
  - Left $= Q_0\left(1 - \frac{x}{Q_0}\right)\left(1 - \frac{x}{Q_0}\right) = Q_0\left(1 - \frac{x}{Q_0}\right)^2$.

- **After $n$ equal operations:**

$$Q_{\text{final}} = Q_0\left(1 - \frac{x}{Q_0}\right)^n$$

- **Ratio of remaining pure liquid to replacement liquid:**

  $$\frac{\text{Pure}}{\text{Water}} = \frac{Q_{\text{final}}}{Q_0 - Q_{\text{final}}}$$

- **Unequal replacements ($x_1, x_2, \dots, x_n$ drawn and refilled to $Q_0$):**

$$Q_{\text{final}} = Q_0\left(1 - \frac{x_1}{Q_0}\right)\left(1 - \frac{x_2}{Q_0}\right)\dots\left(1 - \frac{x_n}{Q_0}\right)$$

> [!TIP]
> Read "repeated **`2` more times**" carefully! One initial operation + `2` more times means **$n = 3$** total operations, NOT `2`!

### 2.4 Vessel Mixing (Equalizing Total Volume First!)

To combine Vessel A (ratio $a : b$, sum $S_1$) and Vessel B (ratio $c : d$, sum $S_2$) in volume ratio **$u : v$**:

1. Compute $L = \text{LCM}(S_1, S_2)$ so both vessels represent the **same** base total volume.
2. Scale Vessel A's parts by $u \times \frac{L}{S_1}$ and Vessel B's parts by $v \times \frac{L}{S_2}$.
3. Add matching components column-wise!

*(For equal volumes, simply set $u = v = 1$.)*

---

## 3. Fully Worked Examples

### Example 1: Basic 2-Variety Alligation

**Problem:** In what ratio must tea at **₹60/kg** and tea at **₹90/kg** be mixed so the mixture costs **₹72/kg**?

**Solution:**

- Cheaper `c = 60`, Dearer `d = 90`, Mean `m = 72`.

- Cross-differences: $(d - m) = 90 - 72 = 18$, and $(m - c) = 72 - 60 = 12$.

- Ratio $= 18 : 12 = \mathbf{3 : 2}$.

- **Check:** $\dfrac{3(60) + 2(90)}{5} = \dfrac{360}{5} = \text{₹}72\text{/kg}$. Exact!

---

### Example 2: The Unit-Consistency Trap (`SP` vs `CP`!)

**Problem:** Milk costing **₹60/L** is mixed with water (₹0/L). Selling the mixture at **₹60/L** yields a **`25%` profit**. Find the ratio of **Milk : Water**.

**Solution:**

- **First** convert mixture `SP` (`60`) to mixture **`CP`**:
  $$CP_m = \frac{60}{1.25} = \mathbf{\text{₹}48\text{/L}}$$

- Run alligation on `(Water = 0, Milk = 60)` around `m = 48`:
  - Water share $= 60 - 48 = 12$.
  - Milk share $= 48 - 0 = 48$.

- **Ratio (Milk : Water)** $= 48 : 12 = \mathbf{4 : 1}$.

- **Check:** Buy `4 L` milk for `₹240`, add `1 L` water, sell `5 L` at `₹60 = ₹300` $\implies$ profit `₹60/240 = 25%`!

---

### Example 3: Water-at-CP Milk Dilution Shortcut

**Problem:** In what ratio must water be mixed with milk to gain **`20%`** by selling at cost price?

**Solution:**

- $\text{Water : Milk} = 20 : 100 = \mathbf{1 : 5}$.

- *(Check: buy `5 L` for `5p`, add `1 L` water, sell `6 L` for `6p` $\implies +20\%$!)*

---

### Example 4: Mixing Three Varieties

**Problem:** Find one valid ratio to mix varieties priced at **₹50**, **₹65**, and **₹90/kg** to get a mixture costing **₹70/kg**.

**Solution:**

- **Pair 1 (`50` and `90` around `70`):** $(90 - 70) : (70 - 50) = 20 : 20 = \mathbf{1 : 1}$.

- **Pair 2 (`65` and `90` around `70`):** $(90 - 70) : (70 - 65) = 20 : 5 = \mathbf{4 : 1}$.

- **Combine both pairs** (add weights for repeated price `90`):
  - `₹50` : `1`
  - `₹65` : `4`
  - `₹90` : $1 + 1 = 2$

- **Result:** **`1 : 4 : 2`**.

- **Check:** $\dfrac{1(50) + 4(65) + 2(90)}{7} = \dfrac{50 + 260 + 180}{7} = \dfrac{490}{7} = \text{₹}70\text{/kg}$. Exact!

---

### Example 5: Repeated Equal Replacement

**Problem:** A cask holds **80 L** of pure milk. `8 L` are drawn and replaced with water; this process is performed **2 more times** (`3` times total!). Find remaining milk and water.

**Solution:**

- $Q_0 = 80$, $x = 8$, $\mathbf{n = 3}$ (initial + `2` more!).

- Remaining milk:
  $$Q_{\text{final}} = 80\left(1 - \frac{8}{80}\right)^3 = 80\left(\frac{9}{10}\right)^3 = 80 \times 0.729 = \mathbf{58.32\text{ L}}$$

- Water $= 80 - 58.32 = \mathbf{21.68\text{ L}}$.

---

### Example 6: Unequal Replacements

**Problem:** A vessel has **60 L** of wine. First `6 L` are replaced with water, then `12 L` are replaced with water, then `15 L` are replaced with water. Find wine left.

**Solution:**

$$Q_{\text{final}} = 60\left(1 - \frac{6}{60}\right)\left(1 - \frac{12}{60}\right)\left(1 - \frac{15}{60}\right) = 60 \times \frac{9}{10} \times \frac{4}{5} \times \frac{3}{4} = \mathbf{32.4\text{ L}}$$

---

### Example 7: Vessel Mixing (Equal and Unequal Ratios)

**Problem:** Vessel A has Milk : Water = **`3 : 2`** (sum `5`). Vessel B has Milk : Water = **`5 : 3`** (sum `8`). Find the final ratio when mixed in **(a) equal volumes**, and **(b) volume ratio `2 : 3`**.

**Solution:**

- **Equalize base volume:** $\text{LCM}(5, 8) = \mathbf{40}$:
  - Vessel A (×`8`): `24 : 16` (sum `40`).
  - Vessel B (×`5`): `25 : 15` (sum `40`).

- **(a) Equal volumes (`1 : 1`):**
  - $(24 + 25) : (16 + 15) = \mathbf{49 : 31}$.

- **(b) Volume ratio `2 : 3`:**
  - Scale A by `2` $\to$ `48 : 32`; scale B by `3` $\to$ `75 : 45`.
  - Add: $(48 + 75) : (32 + 45) = \mathbf{123 : 77}$ *(sum = 200)*.

---

### Example 8: Alligation in Disguise (Split Simple Interest!)

**Problem:** **₹15,000** is lent partly at **`6%`** p.a. and partly at **`10%`** p.a. SI. Total annual interest is **₹1,140**. Find both parts.

**Solution:**

- Mean interest rate: $\dfrac{1140}{15000} \times 100\% = \mathbf{7.6\%}$.

- Alligate `6%` and `10%` around `7.6%`:
  - `6%` part : `10%` part $= (10 - 7.6) : (7.6 - 6) = 2.4 : 1.6 = \mathbf{3 : 2}$.

- **Split ₹15,000 in `3 : 2`:** **`₹9,000`** at `6%` and **`₹6,000`** at `10%`.

- **Check:** $540 + 600 = \text{₹}1140$. Exact!

---

## 4. Timed Drill (5 Problems with Full Solutions)

1. **(Target: 5 sec)** Ratio to mix rice at ₹30/kg and ₹45/kg to cost ₹36/kg.

2. **(Target: 3 sec)** Ratio of Water : Milk to gain `25%` selling pure milk at CP.

3. **(Target: 6 sec)** `40 L` pure milk; `4 L` replaced with water twice. Milk left?

4. **(Target: 8 sec)** Vessel A (`2:1`) and Vessel B (`3:1`) mixed in equal quantities. Final ratio?

5. **(Target: 8 sec)** How much water must be added to `40 L` of milk-water mixture containing `10%` water so water becomes `20%`?

### Step-by-Step Solutions

1. $(45 - 36) : (36 - 30) = 9 : 6 = \mathbf{3 : 2}$.

2. $\text{Water : Milk} = 25 : 100 = \mathbf{1 : 4}$.

3. $40\left(1 - \frac{4}{40}\right)^2 = 40(0.81) = \mathbf{32.4\text{ L}}$.

4. $\text{LCM}(3, 4) = 12$: A $= 8:4$, B $= 9:3$ $\implies \mathbf{17 : 7}$.

5. **Invariant milk mass:** Milk $= 90\%$ of $40 = 36\text{ L}$. In new mixture, milk is `80%`, so total $= \frac{36}{0.80} = 45\text{ L}$. Water added $= 45 - 40 = \mathbf{5\text{ L}}$.

---

## 5. Common Mistakes and Misconceptions

- **Plugging `SP` of the mixture directly alongside `CP` of ingredients.**
  - *Fix:* Always convert `SP` to `CP` **before** drawing the cross diagram!

- **Reading "repeated `2` more times" as $n = 2$ instead of $n = 3$.**
  - *Fix:* Count **total** draw-and-replace cycles (`1 + 2 = 3`).

- **Adding vessel ratios directly (`3:2 + 5:3 = 8:5`) without equalizing sums.**
  - *Fix:* Always scale each vessel to `LCM(sum_1, sum_2)` first!

- **Flipping the ratio order (`cheaper : dearer` vs `dearer : cheaper`).**
  - *Fix:* Remember the difference $(d - m)$ sits **under the cheaper side**, and $(m - c)$ sits **under the dearer side**.

- **Treating water fraction as constant when adding pure water.**
  - *Fix:* Equate the **unchanged** component (pure milk!).

---

## 6. Exam Notes

### Memorisation Checklist

- [ ] Alligation: $\dfrac{Q_c}{Q_d} = \dfrac{d - m}{m - c}$ (all three in identical units & basis!).
- [ ] Pure milk at CP with $P\%$ gain: $\text{Water : Milk} = P : 100$.
- [ ] Equal replacement ($n$ times): $Q_{\text{final}} = Q_0\left(1 - \frac{x}{Q_0}\right)^n$.
- [ ] Unequal replacements: $Q_0 \prod\left(1 - \frac{x_i}{Q_0}\right)$.
- [ ] Vessel mixing: equalize sums with `LCM` before adding components.
- [ ] Adding pure component X: equate the **other** unchanged component Y!

### Likely Exam Questions and Crisp Answers

- **Q: Why can you NOT put `₹60/L` SP into an alligation cross with `₹60/L` milk CP?**
  - **A:** Because `SP` embeds profit; alligation derives from weighted-average cost, so all three entries must be **CP** (convert `SP` via $CP = SP / (1 + p/100)$).

- **Q: A `100 L` milk drum has `10 L` replaced by water `3` times. How much milk remains?**
  - **A:** $100(0.9)^3 = \mathbf{72.9\text{ L}}$.

- **Q: Can the mean price $m$ lie outside $[c, d]$ in a physical mixture?**
  - **A:** **No** — for positive quantities, the weighted average always satisfies $c < m < d$.
