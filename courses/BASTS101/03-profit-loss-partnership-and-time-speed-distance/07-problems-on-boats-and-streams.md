---
title: "Problems on Boats and Streams"
summary: "Master downstream/upstream equations, inverse formulas for boat and stream speeds, round-trip distance formulas, river vs still-water comparison, and the floating-object trick."
---

# Problems on Boats and Streams

## 1. Core Definitions and Inverse Formulas

Let **$b$** be the speed of the boat (or swimmer) in **still water**, and **$s$** be the speed of the **stream (current)**, with **$b > s > 0$** (otherwise the boat cannot move upstream!).

- **Downstream speed ($D_s$, moving *with* the current):**

  $$D_s = b + s$$

- **Upstream speed ($U_s$, moving *against* the current):**

  $$U_s = b - s$$

### Inverse Formulas (Memorise Cold!)

Adding and subtracting the two equations instantly recovers $b$ and $s$:

$$b = \frac{D_s + U_s}{2}, \qquad s = \frac{D_s - U_s}{2}$$

- **Quick sanity check:** $b$ is always the **average** of $D_s$ and $U_s$; $s$ is always **half the difference**!

---

## 2. High-Yield Round-Trip and Ratio Shortcuts

### 2.1 One-Way Distance from Total Round-Trip Time ($T$)

Rowing distance $d$ downstream and $d$ back upstream in total time $T$:

$$T = \frac{d}{b + s} + \frac{d}{b - s} = d \cdot \frac{(b - s) + (b + s)}{b^2 - s^2} = \frac{2bd}{b^2 - s^2}$$

- **Solve for one-way distance $d$:**

  $$d = \frac{T(b^2 - s^2)}{2b}$$

- **If given the *difference* in time ($\Delta T = t_u - t_d$):**

  $$\Delta T = \frac{d}{b - s} - \frac{d}{b + s} = \frac{2sd}{b^2 - s^2} \implies d = \frac{\Delta T(b^2 - s^2)}{2s}$$

### 2.2 Speed Ratio from Time Ratio (Componendo–Dividendo!)

If a boat takes **$k$ times as long** to row upstream as to row the same distance downstream ($t_u / t_d = k$):

$$\frac{D_s}{U_s} = \frac{b + s}{b - s} = \frac{k}{1} \implies \mathbf{\frac{b}{s} = \frac{k + 1}{k - 1}}$$

- Example: Takes twice as long upstream ($k = 2$) $\implies b : s = (2 + 1) : (2 - 1) = \mathbf{3 : 1}$!

### 2.3 Still-Water vs River Round-Trip Comparison

Compare total time for a round trip of one-way distance $d$ in **still water** vs in a **flowing river** ($s > 0$):

- **Still water:** $T_{\text{still}} = \dfrac{2d}{b}$.

- **River:** $T_{\text{river}} = \dfrac{2bd}{b^2 - s^2}$.

- **Ratio:**

  $$\frac{T_{\text{river}}}{T_{\text{still}}} = \frac{b^2}{b^2 - s^2} > 1$$

> [!IMPORTANT]
> **Universal Physical Fact:** A round trip in a flowing river **ALWAYS takes strictly longer** than the same round trip in still water! You spend **more time** fighting the head-current upstream than you save riding it downstream (just like Harmonic Mean $<$ Arithmetic Mean!).

### 2.4 Floating-Object ("Lost Hat / Bottle") Trick

A hat/bottle falls off a boat moving upstream. The rower notices after **$t$ minutes**, turns around, and recovers it at distance **$x$ km downstream** from the drop point. Find the **stream speed $s$**.

- **Frame-of-reference magic:** Relative to the moving water, the current is **zero**!
  - Boat rows away from the hat for **$t$ min**, so returning to it takes **exactly $t$ min** too!
  - Total elapsed time $= \mathbf{2t}$!

- During those $2t$ minutes, the hat drifted **$x$ km** purely with the current:

  $$s = \frac{x}{2t}$$

*(Notice the boat's own speed **$b$ cancels out completely**!)*

---

## 3. Fully Worked Examples

### Example 1: Recovering $b$ and $s$

**Problem:** A boat goes downstream at `16 km/h` and upstream at `10 km/h`. Find still-water speed and stream speed.

**Solution:**

- $b = \dfrac{16 + 10}{2} = \mathbf{13\text{ km/h}}$.

- $s = \dfrac{16 - 10}{2} = \mathbf{3\text{ km/h}}$.

---

### Example 2: One-Way Distance from Round-Trip Time

**Problem:** Boat speed in still water is `9 km/h`, stream speed is `3 km/h`. A round trip takes **`6` hours**. Find the one-way distance.

**Solution:**

$$d = \frac{T(b^2 - s^2)}{2b} = \frac{6(9^2 - 3^2)}{2(9)} = \frac{6(72)}{18} = \mathbf{24\text{ km}}$$

- **Check:** Downstream $\frac{24}{12} = 2\text{ hrs}$; Upstream $\frac{24}{6} = 4\text{ hrs}$; Total $= 6\text{ hrs}$!

---

### Example 3: Ratio of Upstream to Downstream Time

**Problem:** A swimmer takes **twice as long** to swim upstream as downstream over the same distance. Find the ratio `swimmer : stream`.

**Solution:**

- $k = 2 \implies \dfrac{b}{s} = \dfrac{2 + 1}{2 - 1} = \mathbf{3 : 1}$.

- *(Check with $b = 3, s = 1$: $D_s = 4$, $U_s = 2$, so upstream takes $2\times$ as long!)*

---

### Example 4: Still-Water vs River Round-Trip Comparison

**Problem:** A motorboat has $b = 10\text{ km/h}$ in a river with $s = 2\text{ km/h}$. Compare a `24 km` each-way round trip in still water vs in the river.

**Solution:**

- **Still water:** $T_{\text{still}} = \dfrac{48}{10} = \mathbf{4.8\text{ hrs}}$ (`288 min`).

- **River:** $T_{\text{river}} = \dfrac{24}{12} + \dfrac{24}{8} = 2 + 3 = \mathbf{5.0\text{ hrs}}$ (`300 min` — **12 min longer!**).

- **Formula ratio check:** $\dfrac{5.0}{4.8} = \dfrac{25}{24} = \dfrac{100}{96} = \dfrac{b^2}{b^2 - s^2}$. Exact!

---

### Example 5: Simultaneous Equations (Elimination via Substitution)

**Problem:** A boat covers `30 km` upstream + `44 km` downstream in **`10` hrs**, and `40 km` upstream + `55 km` downstream in **`13` hrs**. Find $b$ and $s$.

**Solution:**

- Set $x = \frac{1}{U_s}$ and $y = \frac{1}{D_s}$:
  - $30x + 44y = 10$
  - $40x + 55y = 13$

- Multiply Eq 1 by `4` (`120x + 176y = 40`) and Eq 2 by `3` (`120x + 165y = 39`). Subtract:
  - $11y = 1 \implies y = \frac{1}{11} \implies \mathbf{D_s = 11\text{ km/h}}$.

- Substitute into Eq 1: $30x + 4 = 10 \implies x = \frac{1}{5} \implies \mathbf{U_s = 5\text{ km/h}}$.

- Recover $b$ and $s$:
  - $b = \dfrac{11 + 5}{2} = \mathbf{8\text{ km/h}}$, and $s = \dfrac{11 - 5}{2} = \mathbf{3\text{ km/h}}$.

---

### Example 6: Lost-Hat Floating-Object Problem

**Problem:** A man rows upstream and drops his hat. He notices `15` minutes later, turns around, and retrieves it **`1 km` downstream** from where it fell. Find stream speed $s$.

**Solution:**

- Total drift time $= 2 \times 15 = 30\text{ min} = \mathbf{0.5\text{ hr}}$.

- Stream speed $s = \dfrac{1\text{ km}}{0.5\text{ hr}} = \mathbf{2\text{ km/h}}$.

- *(Sanity check with arbitrary $b = 7\text{ km/h}$: in `0.25 hr`, boat rows $5(0.25) = 1.25\text{ km}$ up while hat drifts $0.5\text{ km}$ down; gap $= 1.75\text{ km}$; closing speed downstream $= 9 - 2 = 7\text{ km/h}$; catch-up time $= 1.75/7 = 0.25\text{ hr}$; total $= 0.5\text{ hr}$!)*

---

### Example 7: Finding Stream Speed from Time Difference

**Problem:** A boat ($b = 9\text{ km/h}$) takes **`3` hours longer** to go `36 km` upstream than downstream. Find $s$.

**Solution:**

$$\frac{36}{9 - s} - \frac{36}{9 + s} = 3 \implies \frac{12(2s)}{81 - s^2} = 1 \implies s^2 + 24s - 81 = 0$$

- Factor: $(s + 27)(s - 3) = 0 \implies$ discard negative root $\implies \mathbf{s = 3\text{ km/h}}$.

- **Check:** $\frac{36}{6} - \frac{36}{12} = 6 - 3 = 3\text{ hrs}$. Exact!

---

## 4. Timed Drill (4 Problems with Full Solutions)

1. **(Target: 3 sec)** $b = 15$, $s = 3$. Find $D_s$ and $U_s$.

2. **(Target: 4 sec)** $D_s = 20$, $U_s = 12$. Find $b$ and $s$.

3. **(Target: 4 sec)** Boat takes `3` times as long upstream as downstream. Find $b : s$.

4. **(Target: 8 sec)** $b = 6$, $s = 2$. Total round-trip time is `3` hrs. Find one-way distance.

### Step-by-Step Solutions

1. $D_s = 15 + 3 = \mathbf{18\text{ km/h}}$, $U_s = 15 - 3 = \mathbf{12\text{ km/h}}$.

2. $b = \frac{20 + 12}{2} = \mathbf{16\text{ km/h}}$, $s = \frac{20 - 12}{2} = \mathbf{4\text{ km/h}}$.

3. $\dfrac{b}{s} = \dfrac{3 + 1}{3 - 1} = \dfrac{4}{2} = \mathbf{2 : 1}$.

4. $d = \dfrac{3(36 - 4)}{2(6)} = \dfrac{96}{12} = \mathbf{8\text{ km}}$. *(Check: $8/8 + 8/4 = 3\text{ hrs}$.)*

---

## 5. Common Mistakes and Misconceptions

- **Forgetting to divide $(D_s - U_s)$ by `2` when computing stream speed $s$.**
  - *Fix:* $D_s - U_s = 2s$, NOT $s$! Always divide by **`2`**.

- **Assuming a river round trip takes the same time as still water** ("gain downstream cancels loss upstream").
  - *Fix:* River time is **always larger** by factor $\dfrac{b^2}{b^2 - s^2}$.

- **Using $b$ and $s$ directly in simultaneous equations instead of $\frac{1}{U_s}$ and $\frac{1}{D_s}$.**
  - *Fix:* Substitute $x = \frac{1}{U_s}, y = \frac{1}{D_s}$ to keep the equations **linear**!

- **Using `t` instead of `2t` in the floating-object trick.**
  - *Fix:* Hat keeps drifting during BOTH the away leg (`t`) and the return leg (`t`).

---

## 6. Exam Notes

### Memorisation Checklist

- [ ] $D_s = b + s$, $U_s = b - s$; $b = \frac{D_s + U_s}{2}$, $s = \frac{D_s - U_s}{2}$.
- [ ] Round-trip distance: $d = \frac{T(b^2 - s^2)}{2b}$; time-diff distance: $d = \frac{\Delta T(b^2 - s^2)}{2s}$.
- [ ] $t_u / t_d = k \implies b : s = (k + 1) : (k - 1)$.
- [ ] $\frac{T_{\text{river}}}{T_{\text{still}}} = \frac{b^2}{b^2 - s^2} > 1$.
- [ ] Lost hat/bottle: $s = \frac{x}{2t}$.

### Likely Exam Questions and Crisp Answers

- **Q: Why does a boat always take longer for a round trip in a stream than in still water?**
  - **A:** Because $\frac{T_{\text{river}}}{T_{\text{still}}} = \frac{b^2}{b^2 - s^2} > 1$ for any $s > 0$ — the boat spends longer at the slower upstream speed than at the faster downstream speed.

- **Q: If a hat falls off a boat going upstream and is picked up `2 km` downstream after the boat notices `20 min` later, what is the stream speed?**
  - **A:** Total drift time $= 2 \times 20 = 40\text{ min} = \frac{2}{3}\text{ hr} \implies s = \frac{2}{2/3} = \mathbf{3\text{ km/h}}$.
