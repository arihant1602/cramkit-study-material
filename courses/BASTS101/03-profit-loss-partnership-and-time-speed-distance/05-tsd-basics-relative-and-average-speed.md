---
title: "TSD Basics, Relative Speed, and Average Speed"
summary: "Master unit conversions, proportionality shortcuts, early/late and stoppage formulas, relative speed with post-meeting proof, and harmonic vs arithmetic average speeds."
---

# TSD Basics, Relative Speed, and Average Speed

## 1. Fundamental Equation and Unit Conversion

$$\text{Distance} = \text{Speed} \times \text{Time} \qquad \left(D = S \times T, \quad S = \frac{D}{T}, \quad T = \frac{D}{S}\right)$$

### Converting `km/h` $\leftrightarrow$ `m/s` (Exact Derivation)

$$1\text{ km/h} = \frac{1000\text{ m}}{3600\text{ s}} = \frac{5}{18}\text{ m/s} \qquad \Longleftrightarrow \qquad 1\text{ m/s} = \frac{18}{5}\text{ km/h}$$

- **`km/h` $\to$ `m/s`:** multiply by **$\dfrac{5}{18}$** *(smaller number!)*

- **`m/s` $\to$ `km/h`:** multiply by **$\dfrac{18}{5}$** *(larger number!)*

| `km/h` | `18` | `36` | `45` | `54` | `72` | `90` | `108` | `126` | `144` |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| **`m/s`** | `5` | `10` | `12.5` | `15` | `20` | `25` | `30` | `35` | `40` |

> [!TIP]
> **Remember:** `18 km/h = 5 m/s`. Just scale in multiples of `18` and `5` mentally!

---

## 2. Proportionality Cases

| What Is Constant? | Relation | Instant Ratio Rule |
| --- | --- | --- |
| **Distance ($D$)** | $S \propto \dfrac{1}{T}$ | $S_1 T_1 = S_2 T_2 \implies \dfrac{T_1}{T_2} = \dfrac{S_2}{S_1}$ |
| **Time ($T$)** | $D \propto S$ | $\dfrac{D_1}{D_2} = \dfrac{S_1}{S_2}$ |
| **Speed ($S$)** | $D \propto T$ | $\dfrac{D_1}{D_2} = \dfrac{T_1}{T_2}$ |

- **Fractional speed-change shortcut (constant $D$):**
  - If new speed $= \frac{a}{b}$ of usual speed $\implies$ new time $= \frac{b}{a}$ of usual time!
  - Time difference $= \left|\frac{b - a}{a}\right| \times T_{\text{usual}}$.

---

## 3. Early / Late and Stoppage-Time Formulas

### 3.1 Early / Late Distance Formula

If travelling at $S_1$ arrives $t_1$ away from schedule and $S_2$ arrives $t_2$ away from schedule:

$$D = \frac{S_1 \cdot S_2}{|S_1 - S_2|} \times \Delta t$$

- **How to compute time difference $\Delta t$ (convert to **hours** if speeds are in `km/h`!):**
  - **One early, one late:** $\Delta t = t_1 + t_2$ (opposite sides of target time!).
  - **Both late** OR **both early:** $\Delta t = |t_1 - t_2|$ (same side of target time!).

### 3.2 Stoppage Time per Hour

If a vehicle averages $S_{\text{without}}$ excluding stoppages and $S_{\text{with}}$ including stoppages:

$$\text{Stoppage (minutes per hour)} = \frac{S_{\text{without}} - S_{\text{with}}}{S_{\text{without}}} \times 60$$

- **Intuition:** In `1` hour, the vehicle falls short by $(S_{\text{without}} - S_{\text{with}})$ km; divide that shortfall by its cruising speed $S_{\text{without}}$ to get the fraction of the hour spent stopped!

---

## 4. Relative Speed and Post-Meeting Theorem

When two bodies move simultaneously with speeds $S_1$ and $S_2$ ($S_1 > S_2$):

| Direction | Relative Speed ($S_{\text{rel}}$) | Physical Meaning |
| --- | --- | --- |
| **Opposite directions** (towards or away) | **$S_1 + S_2$** | Gap shrinks or grows **faster** |
| **Same direction** (chase or overtake) | **$S_1 - S_2$** | Faster body gains $(S_1 - S_2)$ per unit time |

- **Catch-up / Meeting time:**

  $$t_{\text{meet}} = \frac{\text{Initial Gap (or Head Start)}}{S_{\text{rel}}}$$

### Post-Meeting Speed Ratio (Exact Proof!)

Two travellers start simultaneously from **A** and **B** moving toward each other at speeds $S_1$ and $S_2$. They meet at point $M$ after time $t$. After meeting, **A** takes $T_1$ to reach B, and **B** takes $T_2$ to reach A.

- Distance $AM$ was covered by A in time $t$ AND by B in time $T_2$: $AM = S_1 t = S_2 T_2$.

- Distance $BM$ was covered by B in time $t$ AND by A in time $T_1$: $BM = S_2 t = S_1 T_1$.

- **Divide the two equations:**
  $$\frac{S_1 t}{S_2 t} = \frac{S_2 T_2}{S_1 T_1} \implies S_1^2 T_1 = S_2^2 T_2 \implies \mathbf{\frac{S_1}{S_2} = \sqrt{\frac{T_2}{T_1}}}$$

- **Multiply the two equations to get meeting time $t$:**
  $$t^2 = T_1 T_2 \implies \mathbf{t = \sqrt{T_1 T_2}}$$

*(Notice the subscript swap: $S_1$ pairs with $\sqrt{T_2}$, NOT $\sqrt{T_1}$!)*

---

## 5. Average Speed (Never Take a Blind Mean!)

$$\text{Average Speed} = \frac{\text{Total Distance}}{\text{Total Time}}$$

| Scenario | Exact Formula | Mean Type |
| --- | --- | --- |
| **General (unequal distances & times)** | $\dfrac{d_1 + d_2 + \dots + d_k}{t_1 + t_2 + \dots + t_k}$ | Ratio of totals |
| **2 equal distances** at $S_1, S_2$ | $\dfrac{2 S_1 S_2}{S_1 + S_2}$ | **Harmonic Mean** |
| **3 equal distances** at $S_1, S_2, S_3$ | $\dfrac{3 S_1 S_2 S_3}{S_1 S_2 + S_2 S_3 + S_3 S_1}$ | **Harmonic Mean** |
| **Equal time intervals** at $S_1, S_2, \dots, S_k$ | $\dfrac{S_1 + S_2 + \dots + S_k}{k}$ | **Arithmetic Mean** |

> [!IMPORTANT]
> For equal distances with $S_1 \ne S_2$, the **Harmonic Mean is strictly smaller than the Arithmetic Mean** ($\frac{2S_1S_2}{S_1+S_2} < \frac{S_1+S_2}{2}$), because you spend **more time** travelling at the slower speed!

---

## 6. Fully Worked Examples

### Example 1: Proportionality (Fractional Speed)

**Problem:** Walking at $\frac{3}{4}$ of his usual speed, a student arrives **`20` minutes late**. Find his usual time.

**Solution:**

- New speed $= \frac{3}{4} S \implies$ new time $= \frac{4}{3} T$.

- Extra time $= \frac{4}{3} T - T = \frac{1}{3} T = 20\text{ min}$.

- **Usual time** $T = 3 \times 20 = \mathbf{60\text{ minutes}}$ (new time $= 80\text{ min}$).

---

### Example 2: Early / Late Distance

**Problem:** Walking at `4 km/h`, Neha is `10` min late. At `5 km/h`, she is `5` min early. Find distance and usual time.

**Solution:**

- One late + one early $\implies \Delta t = 10 + 5 = 15\text{ min} = \frac{1}{4}\text{ hr}$.

- $D = \dfrac{4 \times 5}{5 - 4} \times \dfrac{1}{4} = \mathbf{5\text{ km}}$.

- Time at `4 km/h` $= \frac{5}{4}\text{ hr} = 75\text{ min}$ (`10` min late) $\implies$ **Usual time** $= 75 - 10 = \mathbf{65\text{ min}}$.

---

### Example 3: Stoppage Time per Hour

**Problem:** A bus runs at `54 km/h` excluding stoppages and `45 km/h` including stoppages. How many minutes per hour does it stop?

**Solution:**

$$\text{Stoppage} = \frac{54 - 45}{54} \times 60 = \frac{9}{54} \times 60 = \mathbf{10\text{ min/hr}}$$

---

### Example 4: Head-Start Catch-Up (Relative Speed)

**Problem:** Car A leaves City X at `8:00 AM` at `40 km/h`. Car B leaves City X at `9:30 AM` at `60 km/h` in the same direction. When and how far from X does B overtake A?

**Solution:**

- Head start of A in `1.5` hours: $40 \times 1.5 = 60\text{ km}$.

- Relative speed (same direction): $60 - 40 = 20\text{ km/h}$.

- Catch-up time after `9:30 AM`: $\dfrac{60}{20} = \mathbf{3\text{ hours}}$ $\implies$ **`12:30 PM`**.

- Distance from X: $60 \times 3 = \mathbf{180\text{ km}}$.

---

### Example 5: Post-Meeting Speed Ratio and Total Distance

**Problem:** Two cyclists start from A and B toward each other at the same time. After meeting, A takes **`4` hrs** to reach B and B takes **`9` hrs** to reach A. If A's speed is **`60 km/h`**, find B's speed, meeting time, and distance $AB$.

**Solution:**

- $\dfrac{S_1}{S_2} = \sqrt{\dfrac{T_2}{T_1}} = \sqrt{\dfrac{9}{4}} = \dfrac{3}{2}$.

- $S_2 = 60 \times \dfrac{2}{3} = \mathbf{40\text{ km/h}}$.

- Time until meeting: $t = \sqrt{4 \times 9} = \mathbf{6\text{ hrs}}$.

- Total distance $AB = (S_1 + S_2) \times t = (60 + 40) \times 6 = \mathbf{600\text{ km}}$.

---

### Example 6: Average Speed — 2 Equal Legs

**Problem:** A car drives from P to Q at `40 km/h` and returns at `60 km/h`. Find average speed.

**Solution:**

$$S_{\text{avg}} = \frac{2(40)(60)}{40 + 60} = \frac{4800}{100} = \mathbf{48\text{ km/h}} \quad (\text{NOT } 50\text{ km/h!})$$

---

### Example 7: Average Speed — 3 Equal Legs

**Problem:** Three equal segments are travelled at `10`, `20`, and `60 km/h`. Find average speed.

**Solution:**

$$S_{\text{avg}} = \frac{3(10)(20)(60)}{(10)(20) + (20)(60) + (10)(60)} = \frac{36000}{200 + 1200 + 600} = \frac{36000}{2000} = \mathbf{18\text{ km/h}}$$

---

### Example 8: Equal Time vs Unequal Legs

- **(a) Equal time (`2 hrs` at `40 km/h` + `2 hrs` at `60 km/h`):**
  - Arithmetic mean applies: $\dfrac{40 + 60}{2} = \mathbf{50\text{ km/h}}$.

- **(b) Unequal distances (`120 km` at `40`, `180 km` at `60`, `100 km` at `50`):**
  - Total $D = 120 + 180 + 100 = 400\text{ km}$.
  - Total $T = \frac{120}{40} + \frac{180}{60} + \frac{100}{50} = 3 + 3 + 2 = 8\text{ hrs}$.
  - $S_{\text{avg}} = \dfrac{400}{8} = \mathbf{50\text{ km/h}}$.

---

## 7. Timed Drill (5 Problems with Full Solutions)

1. **(Target: 3 sec)** Convert `72 km/h` to `m/s`.

2. **(Target: 5 sec)** Average speed for a round trip at `60 km/h` going and `40 km/h` returning.

3. **(Target: 6 sec)** At `3 km/h` arrive `5 min` late; at `4 km/h` arrive `5 min` early. Find distance.

4. **(Target: 5 sec)** Bus runs `80 km/h` without stops and `60 km/h` with stops. Stoppage minutes per hour?

5. **(Target: 5 sec)** After meeting, two walkers take `16` hrs and `9` hrs to reach opposite ends. Find speed ratio $S_1 : S_2$.

### Step-by-Step Solutions

1. $72 \times \frac{5}{18} = \mathbf{20\text{ m/s}}$.

2. $\dfrac{2(60)(40)}{60 + 40} = \mathbf{48\text{ km/h}}$.

3. $\Delta t = 5 + 5 = 10\text{ min} = \frac{1}{6}\text{ hr}$. $D = \frac{3 \times 4}{4 - 3} \times \frac{1}{6} = \mathbf{2\text{ km}}$.

4. $\dfrac{80 - 60}{80} \times 60 = \dfrac{1}{4} \times 60 = \mathbf{15\text{ min/hr}}$.

5. $\dfrac{S_1}{S_2} = \sqrt{\dfrac{9}{16}} = \mathbf{3 : 4}$.

---

## 8. Common Mistakes and Misconceptions

- **Averaging speeds as $\frac{S_1 + S_2}{2}$ for a round trip.**
  - *Fix:* Equal **distance** uses Harmonic Mean ($\frac{2S_1S_2}{S_1+S_2}$); only equal **time** uses Arithmetic Mean!

- **Forgetting to convert minutes into hours inside the Early/Late formula.**
  - *Fix:* Speeds in `km/h` require $\Delta t$ in **hours** (divide minutes by `60`).

- **Using $S_1 / S_2 = \sqrt{T_1 / T_2}$ instead of $\sqrt{T_2 / T_1}$.**
  - *Fix:* Faster runner takes **less** time after meeting — inverse square root!

- **Dividing stoppage difference by $S_{\text{with}}$ instead of $S_{\text{without}}$.**
  - *Fix:* Denominator is always the **non-stop cruising speed**.

---

## 9. Exam Notes

### Memorisation Checklist

- [ ] `km/h → m/s`: `× 5/18`; `m/s → km/h`: `× 18/5` (anchor: `18 km/h = 5 m/s`).
- [ ] Early/Late: $D = \frac{S_1 S_2}{|S_1 - S_2|}\Delta t$ (`+` for opp, `-` for same).
- [ ] Stoppage min/hr $= \frac{S_{\text{without}} - S_{\text{with}}}{S_{\text{without}}} \times 60$.
- [ ] Post-meeting: $\frac{S_1}{S_2} = \sqrt{\frac{T_2}{T_1}}$ and $t_{\text{meet}} = \sqrt{T_1 T_2}$.
- [ ] Avg speed (2 equal legs): $\frac{2S_1S_2}{S_1+S_2}$; (3 equal legs): $\frac{3S_1S_2S_3}{S_1S_2+S_2S_3+S_3S_1}$.

### Likely Exam Questions and Crisp Answers

- **Q: Why is the average speed of a round trip at `40` and `60 km/h` equal to `48`, not `50`?**
  - **A:** Going takes longer (`1/40` hr per km) than returning (`1/60` hr per km), so the slower speed receives more time weight, yielding the harmonic mean `48 km/h`.

- **Q: In the `km/h` to `m/s` conversion, why `5/18`?**
  - **A:** $\frac{1000\text{ m}}{3600\text{ s}}$ simplifies by dividing numerator and denominator by `200`, giving $\frac{5}{18}$.

- **Q: If two runners start at `100 km` apart heading toward each other at `20` and `30 km/h`, when do they meet?**
  - **A:** Relative speed $= 20 + 30 = 50\text{ km/h}$ $\implies t = \frac{100}{50} = \mathbf{2\text{ hours}}$.
