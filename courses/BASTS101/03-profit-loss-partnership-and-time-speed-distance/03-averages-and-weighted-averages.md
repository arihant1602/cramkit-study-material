---
title: "Averages and Weighted Averages"
summary: "Master arithmetic mean, the assumed-mean deviation shortcut, member add/remove/replace formulas, overlapping groups, AP averages, weighted balancing, cricket averages, and age shifts."
---

# Averages and Weighted Averages

## 1. Core Definition and Fundamental Equation

The **average (arithmetic mean)** is the equal-share value each item would hold if the total sum were redistributed evenly.

$$\bar{x} = \frac{\text{Sum of observations}}{\text{Number of observations}} = \frac{\sum_{i=1}^{n} x_i}{n}$$

- **Golden mental rewrite:** Never forget $\mathbf{\text{Sum} = \text{Average} \times \text{Count}}$.

- **Scaling and shifting properties:**
  - Add/subtract $k$ to every item $\implies$ average shifts by $\pm k$.
  - Multiply/divide every item by $k$ $\implies$ average scales by $\times k$ or $\div k$.

---

## 2. Assumed-Mean / Deviation Method (Huge Timed-Test Saver!)

**Intuition:** Adding `748 + 754 + 739 + 761 + 743` directly is slow. Pick a convenient round guess $A$ (e.g., `750`), add only the **tiny signed deviations** $(x_i - A)$, and divide by $n$!

$$\bar{x} = A + \frac{\sum_{i=1}^{n} (x_i - A)}{n}$$

- **Why it works:** $\frac{1}{n}\sum(x_i - A) = \frac{1}{n}\sum x_i - A = \bar{x} - A$.

- **Bonus:** Works identically for **checking whether a candidate average is right** — the sum of signed deviations around the **true** average is **always `0`**!

---

## 3. Fast Operational Shortcuts

### 3.1 Adding, Removing, or Replacing a Member

Assume initial count is $n$ and initial average is $\bar{x}$, and the average **changes by $\Delta$** (`+` if it rises, `-` if it falls).

| Event | Exact Shortcut Formula | Intuition |
| --- | --- | --- |
| **1 member joins** (count $\to n + 1$) | $x_{\text{new}} = \bar{x}_{\text{old}} + (n + 1)\Delta$ | New person brings old avg **plus** extra $\Delta$ for all $(n+1)$ people |
| **1 member leaves** (count $\to n - 1$) | $x_{\text{removed}} = \bar{x}_{\text{old}} - (n - 1)\Delta$ | If avg **drops** ($\Delta < 0$), removed person was **above** average! |
| **1 member replaced** (count stays $n$) | $x_{\text{new}} = x_{\text{old}} + n\Delta$ | Replacement only changes the sum by $n\Delta$ |
| **1 value misread** ($x_{\text{wrong}}$ read instead of $x_{\text{true}}$) | $\bar{x}_{\text{true}} = \bar{x}_{\text{wrong}} + \dfrac{x_{\text{true}} - x_{\text{wrong}}}{n}$ | Fix only the net error divided by $n$ |

### 3.2 Overlapping Groups

Given total count $n$ with average $\bar{x}$, first $p$ items with average $\bar{x}_1$, and last $q$ items with average $\bar{x}_2$ where $p + q = n + 1$ (so one middle item $M$ is counted **twice**!):

$$M = (p \cdot \bar{x}_1 + q \cdot \bar{x}_2) - n \cdot \bar{x}$$

- **Deviation shortcut (zero big multiplication!):**

  $$M = \bar{x} + p(\bar{x}_1 - \bar{x}) + q(\bar{x}_2 - \bar{x})$$

- If $p + q = n - 1$ (one middle item $M$ is **omitted**): $M = n\bar{x} - (p\bar{x}_1 + q\bar{x}_2)$.

### 3.3 Arithmetic Progressions (AP) and Consecutive Numbers

For **any** evenly spaced sequence (consecutive integers, consecutive even/odd integers, multiples of `k`, or any AP):

$$\bar{x} = \frac{\text{First term} + \text{Last term}}{2} = \text{Exact middle term}$$

- **Odd count $n$:** average equals the $\left(\frac{n+1}{2}\right)$-th term (an actual element of the list!).

- **Even count $n$:** average sits halfway between the two central terms.

- **Key shortcut:** Adding the next consecutive number increases the average of consecutive integers by **`0.5`** (or by **`1`** for consecutive even/odd numbers!).

---

## 4. Weighted Average and Mean-Balancing Intuition

When combining groups of sizes $n_1, n_2, \dots, n_k$ with averages $\bar{x}_1, \bar{x}_2, \dots, \bar{x}_k$:

$$\bar{x}_w = \frac{n_1 \bar{x}_1 + n_2 \bar{x}_2 + \dots + n_k \bar{x}_k}{n_1 + n_2 + \dots + n_k}$$

- **Only the ratio $n_1 : n_2$ matters!** (E.g., weights `30` and `20` give the exact same average as `3` and `2`.)

- **Lever / see-saw intuition:** The weighted average always sits **closer to the heavier group** and divides the gap $|\bar{x}_2 - \bar{x}_1|$ in the **inverse ratio** $n_2 : n_1$:

  $$\frac{\bar{x}_w - \bar{x}_1}{\bar{x}_2 - \bar{x}_w} = \frac{n_2}{n_1}$$

  *(This exact equation is the foundation of the Rule of Alligation in Topic 04!)*

---

## 5. Cricket Averages and Age Shifts

- **Cricket Batting Average:** $\dfrac{\text{Total runs scored}}{\text{Number of times OUT}}$ (in standard aptitude problems, assumed equal to total innings unless "not out" is specified).
  - Higher batting average = **better**.
  - After scoring $R$ in the $n$-th inning raising the average by $\Delta$:
    $$\text{New avg} = R - (n - 1)\Delta, \qquad \text{Old avg} = R - n\Delta$$

- **Cricket Bowling Average:** $\dfrac{\text{Total runs conceded}}{\text{Total wickets taken}}$.
  - **Lower** bowling average = **better** ("improves by $0.4$" means the average **decreases** by `0.4`!).

- **Age-Average Shifts:** If no one joins or leaves, **every year** adds **`+1`** to the average age of a group (so over $t$ years, total sum increases by $n \cdot t$!).

---

## 6. Fully Worked Examples

### Example 1: Assumed-Mean / Deviation Method

**Problem:** Find the average of **`748, 754, 739, 761, 743`**.

**Solution:**

- Choose assumed mean $A = \mathbf{750}$.

- Compute deviations $(x_i - 750)$: **`-2, +4, -11, +11, -7`**.

- Sum of deviations: $(-2 + 4) + (-11 + 11) - 7 = 2 + 0 - 7 = \mathbf{-5}$.

- $\bar{x} = 750 + \dfrac{-5}{5} = 750 - 1 = \mathbf{749}$.

---

### Example 2: Adding, Replacing, and Removing a Member

- **(a) Joining:** Average age of `20` students is `14` yrs. When a teacher joins, average rises to `15` yrs ($\Delta = +1$).
  - Teacher's age $= 14 + 21(1) = \mathbf{35\text{ yrs}}$. *(Check: $21 \times 15 - 20 \times 14 = 315 - 280 = 35$.)*

- **(b) Replacing:** Average weight of `12` men increases by `2.5 kg` when a `54 kg` man is replaced.
  - New man's weight $= 54 + 12(2.5) = 54 + 30 = \mathbf{84\text{ kg}}$.

- **(c) Removing:** Average of `15` numbers is `24`. Removing one reduces average to `22` ($\Delta = -2$).
  - Removed number $= 24 - 14(-2) = 24 + 28 = \mathbf{52}$. *(Check: $15 \times 24 - 14 \times 22 = 360 - 308 = 52$.)*

---

### Example 3: Overlapping Groups

**Problem:** Average of `11` numbers is `50`. Average of the first `6` is `48`, and of the last `6` is `53`. Find the **6th number**.

**Solution (deviation shortcut):**

- Deviation of first `6`: $6 \times (48 - 50) = -12$.

- Deviation of last `6`: $6 \times (53 - 50) = +18$.

- 6th number $= 50 + (-12) + 18 = \mathbf{56}$.

- *(Sum check: $6(48) + 6(53) - 11(50) = 288 + 318 - 550 = 56$!)*

---

### Example 4: Consecutive Even Numbers (AP Shortcut)

**Problem:** The average of `7` consecutive even numbers is `44`. Find the smallest, largest, and total sum.

**Solution:**

- Middle (`4th`) number $= \mathbf{44}$.

- List symmetrically by stepping $\pm 2$: **`38, 40, 42, 44, 46, 48, 50`**.

- Smallest = **`38`**, Largest = **`50`**, Sum = $7 \times 44 = \mathbf{308}$.

---

### Example 5: Weighted Average

**Problem:** Class A has `30` students (avg `72`), and Class B has `20` students (avg `82`). Find the combined average.

**Solution:**

- Simplify weights `30 : 20` to **`3 : 2`** (total `5`).

- $\bar{x}_w = \dfrac{3(72) + 2(82)}{5} = \dfrac{216 + 164}{5} = \dfrac{380}{5} = \mathbf{76}$.

- *(Lever check: `76` is `4` units from `72` and `6` units from `82`, ratio `4 : 6 = 2 : 3` — exact inverse of `3 : 2`!)*

---

### Example 6: Cricket Batting and Bowling Averages

- **(a) Batting:** A batter scores `87` runs in the `16th` inning, raising their average by `3`. Find the **new** average.
  - $\text{New avg} = 87 - 15(3) = 87 - 45 = \mathbf{42}$ (old average $= 39$).
  - *(Check: $(15 \times 39 + 87) / 16 = 672 / 16 = 42$.)*

- **(b) Bowling:** A bowler has average `12.4` runs/wicket. Taking `5` wickets for `26` runs **improves** their average by `0.4` (down to **`12.0`**). Find wickets taken before this match.
  - Let previous wickets $= W$.
  - $12.4W + 26 = 12.0(W + 5) \implies 0.4W = 60 - 26 = 34 \implies W = \dfrac{34}{0.4} = \mathbf{85\text{ wickets}}$ (new total $= 90$).
  - *(Check: $(85 \times 12.4 + 26)/90 = 1080/90 = 12.0$!)*

---

### Example 7: Age-Average Shift

**Problem:** Three years ago, the average age of a family of `5` was `21` years. A baby having been born, the average age of the family today is **still `21` years**. Find the baby's age.

**Solution:**

- Sum of the `5` members **3 years ago**: $5 \times 21 = 105$.

- Sum of those same `5` members **today**: $105 + 5(3) = 120$.

- Sum of all `6` members **today**: $6 \times 21 = 126$.

- Baby's age $= 126 - 120 = \mathbf{6\text{ years}}$.

---

## 7. Timed Drill (5 Problems with Full Solutions)

1. **(Target: 4 sec)** Average of `9` consecutive integers is `35`. Find the largest integer.

2. **(Target: 6 sec)** Average weight of `8` men increases by `1.5 kg` when a `65 kg` man is replaced. Find the new man's weight.

3. **(Target: 6 sec)** Weighted average of `40` items averaging `60` and `60` items averaging `80`.

4. **(Target: 6 sec)** Scoring `90` in the `11th` inning increases a batter's average by `5`. Find the new average.

5. **(Target: 8 sec)** Average of `12` numbers was found as `45`, but `62` was misread as `26`. Find the true average.

### Step-by-Step Solutions

1. **Middle term (`5th`) = `35`** $\implies$ largest (`9th`) $= 35 + 4 = \mathbf{39}$.

2. **Replacement:** $65 + 8(1.5) = 65 + 12 = \mathbf{77\text{ kg}}$.

3. **Weight ratio `2 : 3`:** $\dfrac{2(60) + 3(80)}{5} = \dfrac{120 + 240}{5} = \mathbf{72}$.

4. **Batting:** $\text{New avg} = 90 - 10(5) = \mathbf{40}$.

5. **Misread correction:** $45 + \dfrac{62 - 26}{12} = 45 + \dfrac{36}{12} = \mathbf{48}$.

---

## 8. Common Mistakes and Misconceptions

- **Averaging the averages** (taking $\frac{72 + 82}{2} = 77$ instead of weighting by group sizes `30` and `20`).
  - *Fix:* Only equal group sizes allow an unweighted mean of means!

- **Treating "bowling average improves by `0.4`" as `+0.4` instead of `-0.4`.**
  - *Fix:* Fewer runs conceded per wicket is **better** — improvement always **subtracts**!

- **Using $n$ instead of $n + 1$ when a member joins** (or forgetting to add $+3$ per existing member in age-shift problems).

- **Writing the sign of a misread error backwards.**
  - *Fix:* True value (`62`) $>$ Wrong value (`26`) means true average must be **higher**!

---

## 9. Exam Notes

### Memorisation Checklist

- [ ] Assumed mean: $\bar{x} = A + \frac{\sum(x_i - A)}{n}$.
- [ ] Join: $\bar{x}_{\text{old}} + (n+1)\Delta$; Leave: $\bar{x}_{\text{old}} - (n-1)\Delta$; Replace: $x_{\text{old}} + n\Delta$.
- [ ] Overlapping middle term: $\bar{x} + p(\bar{x}_1 - \bar{x}) + q(\bar{x}_2 - \bar{x})$.
- [ ] AP / consecutive numbers: $\bar{x} = \frac{\text{first} + \text{last}}{2} = \text{middle term}$.
- [ ] Weighted average lever: $\frac{\bar{x}_w - \bar{x}_1}{\bar{x}_2 - \bar{x}_w} = \frac{n_2}{n_1}$.
- [ ] Batting new avg $= R - (n-1)\Delta$; Bowling average **decreases** to improve.

### Likely Exam Questions and Crisp Answers

- **Q: Why is the sum of deviations from the true mean always zero?**
  - **A:** $\sum_{i=1}^n (x_i - \bar{x}) = \sum x_i - n\bar{x} = n\bar{x} - n\bar{x} = 0$.

- **Q: If the average of `5` numbers is `20` and we multiply every number by `3` then add `4`, what is the new average?**
  - **A:** Averages preserve linear transforms: $3(20) + 4 = \mathbf{64}$.

- **Q: When does an unweighted average of two class averages equal the combined average?**
  - **A:** Only when both classes have the **exact same number of students** ($n_1 = n_2$), or when both classes share the same average.
