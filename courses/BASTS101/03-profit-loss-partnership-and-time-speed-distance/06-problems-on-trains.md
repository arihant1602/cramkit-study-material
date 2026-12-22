---
title: "Problems on Trains"
summary: "Master the complete effective-distance table for train crossings, the passenger-inside-moving-train trap, crossing-ratio shortcuts, and train delay/accident problems."
---

# Problems on Trains

## 1. Golden Principle and Complete Effective-Distance Table

Unlike point objects (cars, bikes), a train has **significant length ($L$)**. Crossing finishes only when the **last carriage clears** the obstacle.

$$t_{\text{cross}} = \frac{\text{Effective Distance}}{\text{Effective (Relative) Speed}}$$

*(Always convert speeds to **`m/s`** via `× 5/18` when lengths are in **metres** and times in **seconds**!)*

| Scenario | Effective Distance | Effective Speed |
| --- | --- | --- |
| **Train passes a pole / tree / standing man** | **$L$** | $S_T$ |
| **Train passes a platform / bridge / tunnel / stationary train** | **$L + P$** | $S_T$ |
| **Train passes a man walking in opposite direction** | **$L$** | $S_T + S_M$ |
| **Train passes a man walking in same direction** | **$L$** | $S_T - S_M$ |
| **Two trains pass in opposite directions** | **$L_1 + L_2$** | $S_1 + S_2$ |
| **Faster train overtakes slower train (same direction)** | **$L_1 + L_2$** | $|S_1 - S_2|$ |
| **Train B passes a *man sitting inside* moving Train A** | **$L_B$ ONLY!** | $S_B \pm S_A$ |

> [!CAUTION]
> **The #1 Train Exam Trap — "A Man Sitting Inside a Moving Train"!**
> The man acts as a **point object** moving at Train A's speed!
> - **Ignore Train A's length ($L_A$) completely!**
> - Effective distance is **strictly the length of the OTHER train ($L_B$)**, while speed is still the relative speed ($S_B + S_A$ opposite, $|S_B - S_A|$ same)!

---

## 2. Two-Crossing and Accident-Delay Shortcuts

### 2.1 Same Train Crossing Two Objects (Zero-Algebra Speed Finder!)

- **Pole in $t_1$ seconds and platform of length $P$ in $t_2$ seconds:**
  - Extra time $(t_2 - t_1)$ covers **strictly the platform length $P$**!

  $$S_T = \frac{P}{t_2 - t_1}, \qquad L = S_T \times t_1$$

- **Platform $P_1$ in $t_1$ seconds and Platform $P_2$ in $t_2$ seconds:**

  $$S_T = \frac{P_2 - P_1}{t_2 - t_1}, \qquad L = S_T \cdot t_1 - P_1$$

### 2.2 Crossing-Time Ratio (Equal-Length / Equal-Speed Trains)

- Two trains of **equal length $L$** crossing a pole in $t_1$ and $t_2$ seconds:
  - Time to cross each other in **opposite directions:** $\dfrac{2 t_1 t_2}{t_1 + t_2}$.
  - Time to cross each other in **same direction:** $\dfrac{2 t_1 t_2}{|t_1 - t_2|}$.

### 2.3 Train Accident / Breakdown Delay Pattern

If a train suffers an accident at distance $d_1$, slows to $\frac{a}{b}$ of usual speed $S$, and arrives $T_1$ late — whereas if it had occurred $\Delta d$ km **further along**, it would arrive $T_2$ late (saving $\Delta T = T_1 - T_2$):

1. That extra **$\Delta d$ km segment** alone causes the time difference $\Delta T$!
2. Set $\left(\frac{b}{a} - 1\right) \times \dfrac{\Delta d}{S} = \Delta T$ to find **usual speed $S$** immediately.
3. Then apply $\left(\frac{b}{a} - 1\right) \times \dfrac{D - d_1}{S} = T_1$ to get **total distance $D$**!

---

## 3. Fully Worked Examples

### Example 1: Crossing a Pole and a Platform

**Problem:** A `240 m` train runs at **`72 km/h`**. Find time to pass **(a)** a pole, and **(b)** a `360 m` platform.

**Solution:**

- Convert speed: $72 \times \frac{5}{18} = \mathbf{20\text{ m/s}}$.

- **(a) Pole:** $t = \dfrac{240}{20} = \mathbf{12\text{ s}}$.

- **(b) Platform:** $t = \dfrac{240 + 360}{20} = \dfrac{600}{20} = \mathbf{30\text{ s}}$.

---

### Example 2: Train Passing a Walking Man

**Problem:** A `180 m` train runs at **`63 km/h`**. How long does it take to pass a man jogging at **`9 km/h`** in **(a)** opposite direction, and **(b)** same direction?

**Solution:**

- **(a) Opposite:** $S_{\text{rel}} = 63 + 9 = 72\text{ km/h} = 20\text{ m/s} \implies t = \dfrac{180}{20} = \mathbf{9\text{ s}}$.

- **(b) Same:** $S_{\text{rel}} = 63 - 9 = 54\text{ km/h} = 15\text{ m/s} \implies t = \dfrac{180}{15} = \mathbf{12\text{ s}}$.

---

### Example 3: Two Trains Passing (Opposite and Same Directions)

**Problem:** Train A (`150 m`, `54 km/h`) and Train B (`210 m`, `36 km/h`) approach each other. Find crossing time for **(a)** opposite directions, and **(b)** same direction (A overtaking B).

**Solution:**

- Convert speeds: $S_A = 15\text{ m/s}$, $S_B = 10\text{ m/s}$. Total length $= 150 + 210 = \mathbf{360\text{ m}}$.

- **(a) Opposite:** $S_{\text{rel}} = 15 + 10 = 25\text{ m/s} \implies t = \dfrac{360}{25} = \mathbf{14.4\text{ s}}$.

- **(b) Same:** $S_{\text{rel}} = 15 - 10 = 5\text{ m/s} \implies t = \dfrac{360}{5} = \mathbf{72\text{ s}}$.

---

### Example 4: Man Sitting Inside a Moving Train

**Problem:** Train A (`160 m`, `54 km/h`) and Train B (`200 m`, `36 km/h`) run in **opposite** directions. How long does Train B take to completely pass a **passenger seated inside Train A**?

**Solution:**

- Ignore Train A's length (`160 m` is a distractor!). Effective distance $= L_B = \mathbf{200\text{ m}}$.

- Relative speed $= 15 + 10 = 25\text{ m/s}$.

- Time $= \dfrac{200}{25} = \mathbf{8\text{ s}}$.

---

### Example 5: Pole + Platform $\implies$ Find Speed and Length

**Problem:** A train passes a pole in `15 s` and a `300 m` platform in `40 s`. Find its speed (in `m/s` and `km/h`) and length.

**Solution:**

- Extra time $= 40 - 15 = 25\text{ s}$ covers `300 m`.

- Speed $S_T = \dfrac{300}{25} = \mathbf{12\text{ m/s}} = 12 \times \frac{18}{5} = \mathbf{43.2\text{ km/h}}$.

- Length $L = 12 \times 15 = \mathbf{180\text{ m}}$.

---

### Example 6: Two Platforms $\implies$ Find Speed and Length

**Problem:** A train crosses a `200 m` platform in `20 s` and a `320 m` platform in `26 s`. Find speed and length.

**Solution:**

- Speed $S_T = \dfrac{320 - 200}{26 - 20} = \dfrac{120}{6} = \mathbf{20\text{ m/s}} = \mathbf{72\text{ km/h}}$.

- Length $L = (20 \times 20) - 200 = 400 - 200 = \mathbf{200\text{ m}}$.

---

### Example 7: Train Accident / Delay Problem

**Problem:** After travelling **`60 km`**, a train meets with an accident and proceeds at $\frac{3}{4}$ of its usual speed, arriving **`40 min` late**. Had the accident happened **`45 km` further on**, it would have arrived **`25 min` late**. Find usual speed and total distance.

**Solution:**

- **Step 1 — Focus on the `45 km` segment:**
  - Time saved $= 40 - 25 = 15\text{ min}$.
  - At $\frac{3}{4}$ speed, time becomes $\frac{4}{3}$ usual $\implies$ extra $\frac{1}{3}$ of usual time $= 15\text{ min}$.
  - Usual time for `45 km` $= 45\text{ min} = \frac{3}{4}\text{ hr}$.
  - **Usual speed** $= \dfrac{45}{3/4} = \mathbf{60\text{ km/h}}$.

- **Step 2 — Use the first case (`D - 60` km):**
  - Extra $\frac{1}{3}$ usual time for `(D - 60)` is `40 min` $\implies$ usual time $= 120\text{ min} = 2\text{ hrs}$.
  - $D - 60 = 60 \times 2 = 120 \implies$ **Total distance** $D = \mathbf{180\text{ km}}$.

- **Check:**
  - Normal: `180/60 = 3 hrs (180 min)`.
  - Accident at `60 km`: `1 hr + 120/45 hrs = 60 + 160 = 220 min` (`+40 min` late!).
  - Accident at `105 km`: `1.75 hrs + 75/45 hrs = 105 + 100 = 205 min` (`+25 min` late!). Exact!

---

## 4. Timed Drill (4 Problems with Full Solutions)

1. **(Target: 5 sec)** Time for a `300 m` train at `54 km/h` to pass a pole.

2. **(Target: 6 sec)** Time for a `200 m` train at `90 km/h` to cross a `250 m` bridge.

3. **(Target: 8 sec)** Trains of `120 m` (`40 km/h`) and `180 m` (`50 km/h`) run in opposite directions. Crossing time?

4. **(Target: 8 sec)** Train A (`100 m`, `72 km/h`) overtakes Train B (`140 m`, `36 km/h`). How long for **Train A** to pass a **man sitting in Train B**?

### Step-by-Step Solutions

1. $54\text{ km/h} = 15\text{ m/s}$ $\implies t = \dfrac{300}{15} = \mathbf{20\text{ s}}$.

2. $90\text{ km/h} = 25\text{ m/s}$ $\implies t = \dfrac{200 + 250}{25} = \dfrac{450}{25} = \mathbf{18\text{ s}}$.

3. $S_{\text{rel}} = 90\text{ km/h} = 25\text{ m/s}$ $\implies t = \dfrac{120 + 180}{25} = \dfrac{300}{25} = \mathbf{12\text{ s}}$.

4. **Ignore $L_B = 140\text{ m}$!** Distance $= L_A = 100\text{ m}$. $S_{\text{rel}} = 36\text{ km/h} = 10\text{ m/s} \implies t = \dfrac{100}{10} = \mathbf{10\text{ s}}$.

---

## 5. Common Mistakes and Misconceptions

- **Using `L_1 + L_2` when a train passes a *man sitting inside* another train.**
  - *Fix:* Only the length of the train **doing the passing** counts!

- **Mixing `m` and `km/h` without multiplying by `5/18`.**
  - *Fix:* Always lock units to **`(m, m/s, s)`** or **`(km, km/h, h)`** before dividing.

- **Subtracting lengths (`|L_1 - L_2|`) when trains move in the same direction.**
  - *Fix:* Even in same direction, effective distance is **always $L_1 + L_2$**! Only **speeds** subtract ($|S_1 - S_2|$).

- **Computing $L = S_T \cdot t_2$ instead of $S_T \cdot t_2 - P$** in platform-crossing problems.

---

## 6. Exam Notes

### Memorisation Checklist

- [ ] Pole / standing man: $L$ at $S_T$; Platform / tunnel: $L + P$ at $S_T$.
- [ ] Two trains: **ALWAYS $L_1 + L_2$** (opp: $S_1 + S_2$; same: $|S_1 - S_2|$).
- [ ] Man sitting inside Train A passed by Train B: **$L_B$ only** at $S_B \pm S_A$.
- [ ] Two platforms: $S_T = \frac{P_2 - P_1}{t_2 - t_1}$.
- [ ] Accident delayed $\Delta d$ further: isolate the $\Delta d$ segment first!

### Likely Exam Questions and Crisp Answers

- **Q: In same-direction overtaking of two trains, why do we *add* lengths while *subtracting* speeds?**
  - **A:** The faster train's front must catch the slower train's tail, and its tail must clear the slower train's front — covering a combined span of **$L_1 + L_2$** at the net closing rate **$|S_1 - S_2|$**.

- **Q: A train crosses a pole in `10 s` and a `200 m` platform in `20 s`. Find its length.**
  - **A:** $S = \frac{200}{20 - 10} = 20\text{ m/s} \implies L = 20 \times 10 = \mathbf{200\text{ m}}$.
