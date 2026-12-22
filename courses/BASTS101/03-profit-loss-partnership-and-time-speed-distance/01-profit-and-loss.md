---
title: "Profit and Loss"
summary: "Master CP, SP, MP relationships, discount-markup shortcuts, dishonest dealer false-weight traps, same-SP vs same-CP rules, article-equivalence problems, and timed drills."
---

# Profit and Loss

## 1. Core Terms and Base Trap (`CP` vs `MP`)

Every profit-and-loss problem connects three prices: **Cost Price (CP)**, **Marked Price / List Price (MP)**, and **Selling Price (SP)**.

- **Profit ($P$) and Loss ($L$):**
  - Profit when $SP > CP$: $P = SP - CP$.
  - Loss when $SP < CP$: $L = CP - SP$.

- **Profit % and Loss % (ALWAYS on `CP` base, unless stated otherwise):**

  $$P\% = \frac{SP - CP}{CP} \times 100\%, \qquad L\% = \frac{CP - SP}{CP} \times 100\%$$

- **Markup % (on `CP` base):**

  $$MP = CP\left(1 + \frac{m}{100}\right)$$

- **Discount ($D$) and Discount % (ALWAYS on `MP` base):**

  $$D = MP - SP, \qquad D\% = \frac{MP - SP}{MP} \times 100\%$$

> [!IMPORTANT]
> **The Base Trap:** Profit and loss percentages divide by **`CP`**, whereas discount percentage divides by **`MP`**. Mixing the two bases is the #1 error in this topic!

---

## 2. Master Markup–Discount Relationship

Because **both** `CP` (via profit/loss) and `MP` (via discount) produce the exact same `SP`:

$$SP = CP\left(1 + \frac{p}{100}\right) = MP\left(1 - \frac{d}{100}\right)$$

*(Use negative $p$ if there is a loss!)*

- **Instant CP-to-MP ratio shortcut:**

  $$\frac{CP}{MP} = \frac{100 - d}{100 + p}$$

- **Net profit % from markup $m\%$ and discount $d\%$** (successive change formula!):

  $$p = m - d - \frac{md}{100}$$

---

## 3. High-Frequency Exam Shortcuts

### 3.1 Successive Discounts & "Buy $x$, Get $y$ Free"

- **Two successive discounts $d_1\%, d_2\%$:**

  $$D_{\text{eq}} = d_1 + d_2 - \frac{d_1 d_2}{100}$$

- **Three or more discounts:** Use multiplying factors:

  $$D_{\text{eq}} = \bigl(1 - (1 - d_1/100)(1 - d_2/100)(1 - d_3/100)\bigr) \times 100\%$$

- **"Buy $x$, Get $y$ Free" effective discount %:**
  - Customer receives $(x + y)$ items total, of which $y$ are free!

  $$D\% = \frac{\text{Free}}{\text{Total Received}} \times 100\% = \frac{y}{x + y} \times 100\%$$

- **Combined offer ("Buy $x$, Get $y$ Free + extra $d\%$ off"):** Multiply the two MFs:

  $$\text{MF}_{\text{net}} = \frac{x}{x + y} \times \left(1 - \frac{d}{100}\right), \qquad D_{\text{eq}} = (1 - \text{MF}_{\text{net}}) \times 100\%$$

### 3.2 Dishonest Dealer / False Weights

**Golden rule:** Track **Money Received (Selling side)** divided by **Actual Cost Paid (True weight delivered)**!

$$\text{MF}_{\text{net}} = \frac{\text{Price MF}}{\text{Weight MF}} = \left(\text{Price Multiplier}\right) \times \frac{\text{Claimed Weight}}{\text{Actual Weight Delivered}}$$

- **Claims to sell at CP, uses false weight $W_{\text{actual}}$ instead of $W_{\text{claimed}}$:**

  $$P\% = \frac{W_{\text{claimed}} - W_{\text{actual}}}{W_{\text{actual}}} \times 100\% = \frac{\text{Error}}{\text{True Value}} \times 100\%$$

  - **Always divide by the weight actually handed over** (`800 g`), NEVER by `1000 g`!

- **Marks up (or claims loss) AND uses a false weight:** Multiply the two MFs directly!

> [!WARNING]
> **Subtle Wording on "Cheats $x\%$ While Buying and $x\%$ While Selling":**
> - By **weight** (gets $1000 + 10x$ g while buying, delivers $1000 - 10x$ g while selling): $\text{MF} = \dfrac{100 + x}{100 - x}$. For $x = 10\%$, profit $= \frac{110}{90} - 1 = \mathbf{22\frac{2}{9}\%}$.
> - By **money/price** (overcharges $10\%$ when buying *value* via successive $10\%$ gains): some older books quote $10 + 10 + \frac{100}{100} = 21\%$. Read the exact phrasing — weight cheating yields $\frac{100+x}{100-x} - 1$!

### 3.3 Same SP vs Same CP (Classic Pair Trap!)

| Condition (two articles, $+x\%$ on one, $-x\%$ on the other) | Net Result | Why? |
| --- | --- | --- |
| **Same `CP`** | **`0%` (no profit, no loss)** | Profit $+x\%$ of $CP$ cancels loss $-x\%$ of $CP$ |
| **Same `SP`** | **Always a LOSS of $\dfrac{x^2}{100}\%$** | Loss-making item had a **larger** $CP$ than the gain item! |

### 3.4 "$x$ Articles' CP = $y$ Articles' SP"

- Set $x \cdot CP = y \cdot SP \implies \dfrac{SP}{CP} = \dfrac{x}{y}$.

- **Net % change:**

  $$\%\text{ Profit or Loss} = \frac{x - y}{y} \times 100\%$$

  - Positive $\implies$ **Profit** ($x > y$); negative $\implies$ **Loss** ($x < y$).

### 3.5 Equal Profit / Loss Bridge

- If selling at $SP_1$ gives a profit equal to the loss when selling at $SP_2$:

  $$CP = \frac{SP_1 + SP_2}{2}$$

- If selling at $+p\%$ instead of $-l\%$ yields ₹$\Delta$ more:

  $$(p + l)\% \text{ of } CP = \Delta$$

---

## 4. Fully Worked Examples

### Example 1: Markup and Discount Chain

**Problem:** A trader buys a jacket for **₹800**, marks it up by `40%`, and offers a `15%` discount. Find `MP`, `SP`, and profit %.

**Solution:**

- $MP = 800 \times 1.40 = \mathbf{\text{₹}1120}$.

- $SP = 1120 \times 0.85 = \mathbf{\text{₹}952}$.

- Profit $= 952 - 800 = \text{₹}152$.

- Profit % $= \dfrac{152}{800} \times 100\% = \mathbf{19\%}$.

- **Formula check:** $p = 40 - 15 - \frac{40 \times 15}{100} = 25 - 6 = 19\%$. Exact!

---

### Example 2: Recovering `MP` Using the `CP/MP` Shortcut

**Problem:** After giving a `20%` discount, a dealer still earns a `25%` profit. If `CP = ₹480`, find `MP`.

**Solution:**

- $\dfrac{CP}{MP} = \dfrac{100 - d}{100 + p} = \dfrac{100 - 20}{100 + 25} = \dfrac{80}{125} = \dfrac{16}{25}$.

- $MP = 480 \times \dfrac{25}{16} = 30 \times 25 = \mathbf{\text{₹}750}$.

- **Check:** $SP = 750 \times 0.80 = 600$, and $\frac{600 - 480}{480} = 25\%$. Exact!

---

### Example 3: Successive Discounts and "Buy $x$, Get $y$ Free"

- **(a) Successive discounts `20%` and `10%`:**
  - $D_{\text{eq}} = 20 + 10 - \frac{20 \times 10}{100} = 30 - 2 = \mathbf{28\%}$.

- **(b) "Buy `5`, Get `2` Free":**
  - $D_{\text{eq}} = \dfrac{2}{5 + 2} \times 100\% = \dfrac{2}{7} \times 100\% = \mathbf{28\frac{4}{7}\%}$.

- **(c) "Buy `3`, Get `1` Free" plus an extra `20%` discount:**
  - $\text{MF}_{\text{net}} = \dfrac{3}{4} \times 0.80 = \dfrac{3}{5} = 0.60$.
  - Single equivalent discount $= (1 - 0.60) \times 100\% = \mathbf{40\%}$.

---

### Example 4: Dishonest Dealer (All Three Variants)

- **(a) Sells at claimed CP using `800 g` instead of `1 kg`:**
  - $P\% = \dfrac{1000 - 800}{800} \times 100\% = \dfrac{200}{800} \times 100\% = \mathbf{25\%}$.

- **(b) Marks up `20%` AND uses `800 g` for `1 kg`:**
  - $\text{MF}_{\text{net}} = 1.20 \times \dfrac{1000}{800} = 1.20 \times 1.25 = 1.50$.
  - Profit % $= (1.50 - 1) \times 100\% = \mathbf{50\%}$.

- **(c) Cheats `10%` in weight while buying (`1100 g` for `1000 g` price) AND `10%` while selling (`900 g` for `1000 g` price):**
  - $\text{MF}_{\text{net}} = \dfrac{1100}{900} = \dfrac{11}{9}$.
  - Profit % $= \dfrac{2}{9} \times 100\% = \mathbf{22\frac{2}{9}\%}$.

---

### Example 5: Same `SP` vs Same `CP`

- **(a) Same SP:** Two items sold at **₹9,900 each** — one at `+10%` profit, the other at `-10%` loss. Find overall % and rupee loss.
  - Net % $= -\dfrac{10^2}{100}\% = \mathbf{-1\%\text{ loss}}$.
  - Verify rupees: $CP_1 = \frac{9900}{1.1} = 9000$, $CP_2 = \frac{9900}{0.9} = 11000$.
  - Total $CP = 20000$, Total $SP = 19800$ $\implies$ **Loss = ₹200** ($\frac{200}{20000} = 1\%$).

- **(b) Same CP:** Two items bought at **₹10,000 each**, sold at `+10%` and `-10%`.
  - $SP_1 = 11000$, $SP_2 = 9000$ $\implies$ Total $SP = 20000 = \text{Total } CP$ $\implies$ **`0%` (no profit, no loss)**.

---

### Example 6: Article Equivalence (`x CP = y SP`)

- **(a) CP of `20` articles equals SP of `16` articles:**
  - $\dfrac{20 - 16}{16} \times 100\% = \dfrac{4}{16} \times 100\% = \mathbf{25\%\text{ profit}}$.

- **(b) CP of `15` articles equals SP of `20` articles:**
  - $\dfrac{15 - 20}{20} \times 100\% = \dfrac{-5}{20} \times 100\% = \mathbf{25\%\text{ loss}}$.

---

### Example 7: Equal Profit and Equal Loss

**Problem:** Profit earned by selling an item at **₹1,200** equals the loss incurred when selling it at **₹800**. At what price must it be sold to earn `25%` profit?

**Solution:**

- $CP = \dfrac{1200 + 800}{2} = \mathbf{\text{₹}1000}$.

- Target $SP = 1000 \times 1.25 = \mathbf{\text{₹}1250}$.

---

### Example 8: Shift from Loss to Profit

**Problem:** A book was sold at a `10%` loss. Had it been sold for **₹140 more**, there would have been a `4%` profit. Find `CP`.

**Solution:**

- Percentage swing: $10\% + 4\% = 14\%$ of $CP = 140$.

- $CP = \dfrac{140}{0.14} = \mathbf{\text{₹}1000}$.

---

## 5. Timed Drill (5 Problems with Full Solutions)

1. **(Target: 5 sec)** If `CP` of `18` pens equals `SP` of `15` pens, find profit %.

2. **(Target: 4 sec)** Two phones are sold at ₹15,000 each — one at `20%` gain, one at `20%` loss. Find net % result.

3. **(Target: 5 sec)** Find the effective discount of "Buy `4`, Get `1` Free."

4. **(Target: 8 sec)** A shopkeeper allows `25%` discount and still gains `20%`. If `CP = ₹600`, find `MP`.

5. **(Target: 10 sec)** A dishonest dealer claims to sell at a `10%` loss, but uses a `900 g` weight instead of `1 kg`. Find his actual profit/loss %.

### Step-by-Step Solutions

1. $\dfrac{18 - 15}{15} \times 100\% = \dfrac{3}{15} \times 100\% = \mathbf{20\%\text{ profit}}$.

2. Same `SP` $\implies -\dfrac{20^2}{100}\% = \mathbf{4\%\text{ loss}}$.

3. $\dfrac{1}{4 + 1} \times 100\% = \mathbf{20\%\text{ discount}}$.

4. $MP = 600 \times \dfrac{100 + 20}{100 - 25} = 600 \times \dfrac{120}{75} = 600 \times \dfrac{8}{5} = \mathbf{\text{₹}960}$.

5. $\text{MF} = 0.90 \times \dfrac{1000}{900} = 1.00 \implies \mathbf{0\%}$ (breaks even!).

---

## 6. Common Mistakes and Misconceptions

- **Dividing false-weight profit by `1000 g` instead of actual weight given.**
  - *Fix:* The dealer only **paid for** `800 g`, so denominator is always `800 g`!

- **Saying "Buy `4`, Get `1` Free" is `25%` discount.**
  - *Fix:* Free items divided by **total items received** (`1/5 = 20%`, NOT `1/4 = 25%`).

- **Using `CP/MP = (100+p)/(100-d)` upside down.**
  - *Fix:* `MP` is always the **larger** price when discount and profit are both positive — so $(100 + p)$ goes with `MP` (cross-multiplied)!

- **Applying the $-x^2/100\%$ loss shortcut to equal `CP`.**
  - *Fix:* Same `CP` gives **`0%`**; only **same `SP`** gives $-x^2/100\%$ loss!

---

## 7. Exam Notes

### Memorisation Checklist

- [ ] Profit/loss/markup % use **`CP`** base; discount % uses **`MP`** base.
- [ ] $\dfrac{CP}{MP} = \dfrac{100 - d}{100 + p}$; net profit $p = m - d - \frac{md}{100}$.
- [ ] Buy $x$, get $y$ free: $D\% = \frac{y}{x+y} \times 100\%$.
- [ ] False weight: $\text{MF} = \text{Price MF} \times \frac{\text{Claimed Weight}}{\text{Actual Weight}}$.
- [ ] Same `SP` ($\pm x\%$): **$-x^2/100\%$ loss**. Same `CP` ($\pm x\%$): **`0%`**.
- [ ] $x \cdot CP = y \cdot SP \implies \frac{x - y}{y} \times 100\%$.

### Likely Exam Questions and Crisp Answers

- **Q: Why does selling two items at the same `SP` with `+20%` profit and `-20%` loss always produce a loss?**
  - **A:** The losing item has a **higher `CP`** ($\frac{SP}{0.8} = 1.25\,SP$) than the winning item ($\frac{SP}{1.2} = 0.833\,SP$), so the `20%` loss outweighs the `20%` gain, yielding net **`-4%`**.

- **Q: A merchant claims to sell goods at CP using `750 g` for `1 kg`. Find profit %.**
  - **A:** $\frac{1000 - 750}{750} \times 100\% = \frac{250}{750} \times 100\% = \mathbf{33\frac{1}{3}\%}$.

- **Q: What is the difference between `50%` off and "Buy `1`, Get `1` Free"?**
  - **A:** Mathematically identical (`1/2 = 50%` off per item), **provided** the customer buys an even number of equally priced items.

- **Q: If `CP` of `12` oranges equals `SP` of `15` oranges, is there a profit or loss, and how much?**
  - **A:** $\frac{12 - 15}{15} \times 100\% = \mathbf{-20\%}$ (**20% loss**).
