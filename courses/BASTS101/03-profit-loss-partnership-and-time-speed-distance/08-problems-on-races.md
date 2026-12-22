---
title: "Problems on Races"
summary: "Master race terminology, speed-ratio translations, transitive 3-runner races with exact proof, circular track meetings (anywhere vs starting point), and games of skill."
---

# Problems on Races

## 1. Race Terminology and Speed-Ratio Equations

For a race of total length **$L$ metres** between faster runner $A$ and slower runner $B$:

| Exam Phrasing | Distance Run by $A$ | Distance Run by $B$ | Exact Meaning / Equation |
| --- | --- | --- | --- |
| **"$A$ beats $B$ by $x$ metres"** | $L$ | $L - x$ | $\dfrac{v_A}{v_B} = \dfrac{L}{L - x}$ |
| **"$A$ beats $B$ by $t$ seconds"** | $L$ (in $T_A$) | $L$ (in $T_A + t$) | $T_B - T_A = t$ |
| **"$A$ beats $B$ by $x$ m *or* $t$ s"** | $L$ | $L - x$ | **$v_B = \dfrac{x}{t}$** (instant!) |
| **"$A$ gives $B$ a start of $x$ metres"** | $L$ | $L - x$ (head start!) | $B$ starts $x$ m ahead of start line |
| **"$A$ gives $B$ a start of $t$ seconds"** | $L$ | $L$ | $B$ leaves $t$ s earlier than $A$ |
| **"$A$ gives $B$ $x$ m and still beats by $y$ m"** | $L$ | $L - x - y$ | $\dfrac{v_A}{v_B} = \dfrac{L}{L - x - y}$ |
| **Dead heat** | $L$ | $L$ (same instant!) | $T_A = T_B$ (simultaneous finish!) |

---

## 2. Transitive 3-Runner Races (Exact Proof!)

In a race of length **$L$**: suppose **$A$ beats $B$ by $x$ m**, and **$B$ beats $C$ by $y$ m**. How far does **$A$ beat $C$**?

*(Common trap: it is **NOT** $x + y$!)*

- From Race 1: $\dfrac{v_B}{v_A} = \dfrac{L - x}{L}$.

- From Race 2: $\dfrac{v_C}{v_B} = \dfrac{L - y}{L}$.

- **Multiply both ratios:**

  $$\frac{v_C}{v_A} = \frac{L - x}{L} \cdot \frac{L - y}{L}$$

- When $A$ runs $L$ metres, $C$ covers:

  $$d_C = L \cdot \frac{v_C}{v_A} = \frac{(L - x)(L - y)}{L} = L - x - y + \frac{xy}{L}$$

- **Margin by which $A$ beats $C$:**

  $$L - d_C = \mathbf{x + y - \frac{xy}{L}}$$

*(Why smaller than $x + y$? Because $B$ beat $C$ by $y$ over a full **$L$**-metre race; when $A$ finishes, $B$ has only run **$L - x$** metres, so $B$'s lead over $C$ hasn't grown to the full $y$ yet!)*

---

## 3. Circular Track Races (Complete Formula Table)

Let track circumference be **$L$**, runner speeds be $v_A, v_B$ (with $v_A > v_B$), and individual lap times be $T_A = \frac{L}{v_A}$ and $T_B = \frac{L}{v_B}$.

| Question | Same Direction | Opposite Direction |
| --- | --- | --- |
| **Time for *first meeting anywhere* (2 runners)** | $\dfrac{L}{v_A - v_B}$ | $\dfrac{L}{v_A + v_B}$ |
| **Time for *first meeting at starting point* (2 or 3 runners)** | **$\text{LCM}(T_A, T_B, T_C)$** | **$\text{LCM}(T_A, T_B, T_C)$** |
| **Distinct meeting points on track** (if $v_A : v_B = p : q$ in lowest terms) | **$|p - q|$** | **$p + q$** |
| **Time for *first meeting anywhere* (3 runners, same dir)** | **$\text{LCM}\!\left(\dfrac{L}{|v_A - v_B|}, \; \dfrac{L}{|v_B - v_C|}\right)$** | Use relative times between pairs |

> [!TIP]
> **Why `LCM` of lap times always gives the starting-point meeting:** Every runner returns to the starting line only at integer multiples of their own lap time ($k T_i$). All runners return together for the first time at the **least common multiple** of their lap times — **regardless of direction**!

---

## 4. Games of Skill (Exact Points Analogy)

In a game of **$P$ points**, saying **"$A$ can give $B$ $x$ points"** means: in the time $A$ scores **$P$ points**, $B$ scores **$(P - x)$ points**!

- Ratio of scoring rates: $\dfrac{A}{B} = \dfrac{P}{P - x}$.

- Use chaining exactly like transitive races!

---

## 5. Fully Worked Examples

### Example 1: "Beats by $x$ m *or* $t$ s"

**Problem:** In a `1000 m` race, $A$ beats $B$ by **`100 m` or `20 s`**. Find $B$'s speed, $B$'s time, $A$'s time, and $A$'s speed.

**Solution:**

- $B$ runs the final `100 m` in `20 s` $\implies v_B = \dfrac{100}{20} = \mathbf{5\text{ m/s}}$.

- $B$'s total time $= \dfrac{1000}{5} = \mathbf{200\text{ s}}$.

- $A$'s total time $= 200 - 20 = \mathbf{180\text{ s}}$.

- $A$'s speed $= \dfrac{1000}{180} = \dfrac{50}{9} \approx \mathbf{5.56\text{ m/s}}$.

---

### Example 2: Giving a Start & Dead-Heat Calculation

- **(a)** In a `100 m` race, $A$ gives $B$ a `10 m` start and still beats $B$ by `10 m`.
  - When $A$ covers `100 m`, $B$ covers $100 - 10 - 10 = 80\text{ m}$.
  - $v_A : v_B = 100 : 80 = \mathbf{5 : 4}$.

- **(b) Dead heat:** In a `400 m` race, $v_A = 8\text{ m/s}$ and $v_B = 5\text{ m/s}$. What head start should $A$ give $B$ for a dead heat?
  - $A$'s finish time $= \dfrac{400}{8} = 50\text{ s}$.
  - In `50 s`, $B$ runs $5 \times 50 = 250\text{ m}$.
  - Head start required $= 400 - 250 = \mathbf{150\text{ m}}$.

---

### Example 3: Transitive 3-Runner Race

**Problem:** In a `1000 m` race, $A$ beats $B$ by `100 m` and $B$ beats $C$ by `200 m`. By how many metres does $A$ beat $C$?

**Solution:**

- **Ratio method:** When $A = 1000$, $B = 900$, and $C = 900 \times \frac{800}{1000} = 720\text{ m}$.
  - Margin $= 1000 - 720 = \mathbf{280\text{ m}}$.

- **Formula check:** $x + y - \dfrac{xy}{L} = 100 + 200 - \dfrac{100 \times 200}{1000} = 300 - 20 = \mathbf{280\text{ m}}$.

---

### Example 4: Circular Track (2 Runners — All Four Questions!)

**Problem:** On a **`1200 m`** circular track, $A$ runs at `12 m/s` and $B$ runs at `8 m/s`, starting together. Find:
1. First meeting anywhere (opposite direction).
2. First meeting anywhere (same direction).
3. First meeting at starting point.
4. Number of distinct meeting points (same vs opposite).

**Solution:**

- Individual lap times: $T_A = \frac{1200}{12} = 100\text{ s}$, $T_B = \frac{1200}{8} = 150\text{ s}$.

1. **Anywhere (opposite):** $\dfrac{1200}{12 + 8} = \dfrac{1200}{20} = \mathbf{60\text{ s}}$.

2. **Anywhere (same):** $\dfrac{1200}{12 - 8} = \dfrac{1200}{4} = \mathbf{300\text{ s}}$.

3. **At starting point:** $\text{LCM}(100, 150) = \mathbf{300\text{ s}}$.

4. **Distinct meeting points** ($v_A : v_B = 12 : 8 = \mathbf{3 : 2}$):
   - Same direction: $|3 - 2| = \mathbf{1}$ point (only the start!).
   - Opposite direction: $3 + 2 = \mathbf{5}$ distinct equally spaced points!

---

### Example 5: Circular Track (3 Runners — Anywhere vs Start!)

**Problem:** On a **`360 m`** circular track, $A$, $B$, and $C$ run in the **same direction** at **`3`, `5`, and `9 m/s`**. Find when all three first meet **(a)** anywhere on the track, and **(b)** at the starting point.

**Solution:**

- **(a) Anywhere:**
  - $A$ and $B$ meet every $\frac{360}{5 - 3} = 180\text{ s}$.
  - $B$ and $C$ meet every $\frac{360}{9 - 5} = 90\text{ s}$.
  - All three meet at $\text{LCM}(180, 90) = \mathbf{180\text{ s}}$!
  - *(Check positions mod `360` at $t = 180\text{ s}$: $A = 540 \equiv \mathbf{180}$, $B = 900 \equiv \mathbf{180}$, $C = 1620 \equiv \mathbf{180}$ — all at the halfway point!)*

- **(b) At starting point:**
  - Lap times: $T_A = 120\text{ s}$, $T_B = 72\text{ s}$, $T_C = 40\text{ s}$.
  - $\text{LCM}(120, 72, 40) = \mathbf{360\text{ s}}$!

---

### Example 6: Games of Skill

**Problem:** In a game of `100` points, $A$ can give $B$ `20` points and $A$ can give $C$ `28` points. How many points can $B$ give $C$ in a game of `100`?

**Solution:**

- Scores when $A = 100$: $B = 80$, $C = 72$.

- Scale $B$ up from `80` to `100`: $C = 72 \times \dfrac{100}{80} = 90$.

- Therefore **$B$ can give $C$ `100 - 90 = 10` points**!

---

### Example 7: Head-Start Winner by Distance

**Problem:** In a `500 m` race, $A$ has a start of **`140 m`**, and speed ratio $v_A : v_B = 3 : 4$. By how many metres does $A$ win?

**Solution:**

- Distance remaining for $A$: $500 - 140 = 360\text{ m}$.

- While $A$ runs `360 m`, $B$ runs $360 \times \dfrac{4}{3} = 480\text{ m}$.

- **$A$ wins by** $500 - 480 = \mathbf{20\text{ m}}$!

---

## 6. Timed Drill (4 Problems with Full Solutions)

1. **(Target: 5 sec)** In a `500 m` race, $A$ beats $B$ by `50 m` or `10 s`. Find $A$'s finish time.

2. **(Target: 5 sec)** In a `100 m` race, $A$ beats $B$ by `20 m` and $B$ beats $C$ by `25 m`. By how far does $A$ beat $C$?

3. **(Target: 4 sec)** Track is `400 m`; runners move opposite at `10 m/s` and `6 m/s`. First meeting anywhere?

4. **(Target: 8 sec)** In a `60`-point game, $A$ gives $B$ `15` points and $C$ `20` points. How many points can $B$ give $C$ in a **`90`-point** game?

### Step-by-Step Solutions

1. $v_B = \frac{50}{10} = 5\text{ m/s} \implies T_B = \frac{500}{5} = 100\text{ s} \implies T_A = 100 - 10 = \mathbf{90\text{ s}}$.

2. $20 + 25 - \dfrac{20 \times 25}{100} = 45 - 5 = \mathbf{40\text{ m}}$.

3. $\dfrac{400}{10 + 6} = \dfrac{400}{16} = \mathbf{25\text{ s}}$.

4. When $A = 60$, $B = 45$ and $C = 40$. Scale $B$ to `90` (×`2`): $C = 80$ $\implies B$ gives $C$ **`90 - 80 = 10` points**.

---

## 7. Common Mistakes and Misconceptions

- **Adding margins blindly (`100 + 200 = 300 m`) in transitive races.**
  - *Fix:* Always subtract $\frac{xy}{L}$ (`280 m`, not `300 m`)!

- **Using `v_A` instead of `v_B` for `x / t` in "$A$ beats $B$ by $x$ m or $t$ s".**
  - *Fix:* $B$ is the runner still **$x$ m behind** who needs **$t$ more seconds** — so $\frac{x}{t}$ is strictly **$v_B$**!

- **Confusing "first meeting anywhere" with "first meeting at starting point".**
  - *Fix:* Anywhere = `L / S_rel` (2 runners) or `LCM` of pairwise meeting times (3 runners); starting point = `LCM` of **individual lap times**.

- **Forgetting to reduce $v_A : v_B$ to lowest terms before computing distinct meeting points.**
  - *Fix:* `12 : 8` must become `3 : 2` first (`3 + 2 = 5` opposite points, NOT `20`!).

---

## 8. Exam Notes

### Memorisation Checklist

- [ ] "$A$ beats $B$ by $x$ m or $t$ s" $\implies v_B = \frac{x}{t}$, $T_B = \frac{L}{v_B}$, $T_A = T_B - t$.
- [ ] Transitive margin ($A$ beats $B$ by $x$, $B$ beats $C$ by $y$ in $L$): $x + y - \frac{xy}{L}$.
- [ ] Circular track (2 runners): anywhere `L / (v_A ± v_B)`; start `LCM(T_A, T_B)`; distinct points `p + q` (opp) or `|p - q|` (same) in lowest terms!
- [ ] Circular track (3 runners, same dir): anywhere `LCM(t_AB, t_BC)`; start `LCM(T_A, T_B, T_C)`.
- [ ] Games of skill: "$A$ gives $B$ $x$ in $P$" $\implies A : B = P : (P - x)$.

### Likely Exam Questions and Crisp Answers

- **Q: In a `1000 m` race, why is "$A$ beats $B$ by `100 m` and $B$ beats $C$ by `200 m`" NOT equal to "$A$ beats $C$ by `300 m`"?**
  - **A:** $B$ takes `1000 m` to build a `200 m` lead over $C$. When $A$ finishes, $B$ is only at `900 m`, so $B$'s lead over $C$ is `180 m`, making $A$'s total lead `100 + 180 =` **`280 m`**.

- **Q: Two runners have speed ratio `5 : 3` on a circular track. How many distinct meeting points exist in opposite vs same direction?**
  - **A:** Opposite: $5 + 3 = \mathbf{8}$ points. Same: $5 - 3 = \mathbf{2}$ points.
