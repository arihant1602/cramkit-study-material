---
title: "Vedic Math and Multiplication Shortcuts"
summary: "Learn key Vedic Math sutras, rapid special-case multiplication tricks, near-base products, and the universal Urdhva-Tiryagbhyam method for 3-digit, 4-digit, and larger numbers."
---

# Vedic Math and Multiplication Shortcuts

## 1. Plain-Language Intuition and Key Vedic Math Sutras

Standard school multiplication computes one partial row per digit of the multiplier and then adds the rows — slow on paper and nearly impossible mentally beyond 2-digit numbers. **Vedic Math** (popularised by Swami Bharati Krishna Tirthaji in his 1965 book *Vedic Mathematics*) organizes fast arithmetic around concise verbal rules called **sutras**, each of which turns out to be a clean algebraic identity in disguise.

> [!NOTE]
> The six sutras below are standard in BASTS101-style speed-math modules and M. Tyra's *Magical Book on Quicker Maths*. Treat each sutra as a **pattern-recognition trigger**: spot the structure of the factors first, then apply the matching algebraic shortcut.

| Vedic Sutra (Sanskrit) | Literal Meaning | Underlying Algebraic Identity | Best Speed-Math Use |
| --- | --- | --- | --- |
| ***Urdhva-Tiryagbhyam*** | Vertically and crosswise | Convolution of polynomial coefficients | Universal multiplication of **any** 2-, 3-, 4-, or higher-digit numbers |
| ***Nikhilam Navatashcaramam Dashatah*** | All from 9 and the last from 10 | $(B + d_1)(B + d_2) = B(B + d_1 + d_2) + d_1 d_2$ | Multiplying numbers close to $10, 100, 1000, 10000$; complements |
| ***Ekadhikena Purvena*** | By one more than the previous one | $(10a + u)(10a + 10 - u) = 100a(a+1) + u(10-u)$ | Squaring numbers ending in `5`; same-prefix products with units sum `10` |
| ***Ekanyunena Purvena*** | By one less than the previous one | $N(10^k - 1) = (N - 1)\cdot 10^k + (10^k - N)$ | Multiplying by `9, 99, 999, 9999` |
| ***Anurupyena*** | Proportionately | $(kB + d_1)(kB + d_2) = kB(kB + d_1 + d_2) + d_1 d_2$ | Scaling near-base products to sub-bases like `50`, `200`, `500` |
| ***Antyayor Dashakepi*** | Last digits summing to 10 | Paired with *Ekadhikena* (same prefix, $u_1 + u_2 = 10$) | Products like `73 × 77` or `112 × 118` in 2 seconds |

```mermaid
flowchart TD
    M["Multiply A × B"] --> Q1{"Special multiplier (5, 25, 125, 50, 9s, 11s, 101)?"}
    Q1 -->|"Yes"| S1["Use shift/divide, Ekanyunena, or sliding sum"]
    Q1 -->|"No"| Q2{"Both close to 50, 100, 200, or 1000?"}
    Q2 -->|"Yes"| S2["Nikhilam / Anurupyena base method"]
    Q2 -->|"No"| Q3{"Same prefix & units sum 10, OR same units & tens sum 10?"}
    Q3 -->|"Yes"| S3["Antyayor Dashakepi / dual rule"]
    Q3 -->|"No"| Q4{"Even gap (A+B)/2 is clean round number?"}
    Q4 -->|"Yes"| S4["Difference of squares: m^2 - d^2"]
    Q4 -->|"No"| Q5{"Even factor × multiple of 5 or 25?"}
    Q5 -->|"Yes"| S5["Halving and doubling"]
    Q5 -->|"No"| S6["General Urdhva-Tiryagbhyam (Vertically & Crosswise)"]
```

---

## 2. Special-Case Multiplication Shortcuts

### 2.1 Multiplying by `5`, `25`, `125`, and `50`

Every factor of $5^k$ pairs with $2^k$ to create a power of $10$:

| Multiplier | Identity | Rule for Integer $N$ | Remainder Handling ($N = q \cdot 2^k + r$) |
| --- | --- | --- | --- |
| **`× 5`** | $\frac{10}{2}$ | Divide $N$ by `2`, multiply by `10` | `r = 0` $\to$ append `0`; `r = 1` $\to$ append `5` |
| **`× 50`** | $\frac{100}{2}$ | Divide $N$ by `2`, multiply by `100` | `r = 0` $\to$ append `00`; `r = 1` $\to$ append `50` |
| **`× 25`** | $\frac{100}{4}$ | Divide $N$ by `4`, multiply by `100` | `r = 0` $\to$ `00`; `r = 1` $\to$ `25`; `r = 2` $\to$ `50`; `r = 3` $\to$ `75` |
| **`× 125`** | $\frac{1000}{8}$ | Divide $N$ by `8`, multiply by `1000` | Append $125 \times r$ (3 digits: `000, 125, 250, 375, 500, 625, 750, 875`) |

**Quick checks:**
- $468 \times 5 = 234 \times 10 = \mathbf{2340}$.
- $373 \times 5$: $373 = 186 \times 2 + 1 \implies \mathbf{1865}$.
- $364 \times 25 = 91 \times 100 = \mathbf{9100}$.
- $146 \times 25$: $146 = 36 \times 4 + 2 \implies 36 \mid 50 = \mathbf{3650}$.
- $248 \times 125 = 31 \times 1000 = \mathbf{31000}$.
- $372 \times 125$: $372 = 46 \times 8 + 4 \implies 46 \mid 500 = \mathbf{46500}$.
- $734 \times 50 = 367 \times 100 = \mathbf{36700}$.

### 2.2 Multiplying by `9`, `99`, `999`, `9999` (*Ekanyunena Purvena*)

Algebraically, $N \times (10^k - 1) = N \cdot 10^k - N = (N - 1) \cdot 10^k + (10^k - N)$. There are **three distinct cases** depending on the digit count of $N$ versus the count $k$ of `9`s:

1. **Same number of digits ($\text{len}(N) = k$):**
   - Left part: $N - 1$ (*one less than the previous one*).
   - Right part: $k$-digit **10's complement** of $N$ (*Nikhilam* of $N$, or equivalently 9's complement of $N - 1$!).
   - Example: $473 \times 999 \implies (473 - 1) \mid (999 - 472) = 472 \mid 527 = \mathbf{472527}$.

2. **More `9`s than digits of $N$ ($\text{len}(N) < k$):**
   - **Zero-pad $N$ on the left** to $k$ digits first, then apply Case 1! (Equivalently, insert the extra `9`s in the middle!)
   - Example: $47 \times 999 = 047 \times 999 \implies 046 \mid 953 = \mathbf{46953}$.
   - Example: $86 \times 9999 = 0086 \times 9999 \implies 0085 \mid 9914 = \mathbf{859914}$.

3. **Fewer `9`s than digits of $N$ ($\text{len}(N) > k$):**
   - Do **not** blindly concatenate `N - 1` and a complement! Instead use the exact shift-and-subtract identity $N \cdot 10^k - N$:
   - Example: $473 \times 99 = 47300 - 473 = \mathbf{46827}$.
   - Example: $654 \times 9 = 6540 - 654 = \mathbf{5886}$.

### 2.3 Multiplying by `11`, `111`, `101`, and `1001`

#### Multiplying by `11` (Sliding Pair-Sum Rule)

Since $11N = 10N + N$, every output digit is the sum of **two adjacent digits** of $N$ (with imaginary `0`s padding both ends), carrying tens leftward:

- **No carry:** $524 \times 11 \to 5 \mid (5+2) \mid (2+4) \mid 4 = \mathbf{5764}$.
- **With carries (work right to left!):** $7896 \times 11$:
  - Units: `6` $\to$ write **`6`**, carry `0`
  - `9 + 6 = 15` $\to$ write **`5`**, carry `1`
  - `8 + 9 + 1 = 18` $\to$ write **`8`**, carry `1`
  - `7 + 8 + 1 = 16` $\to$ write **`6`**, carry `1`
  - Leading `7 + 1 = 8` $\to$ write **`8`**
  - Answer: **`86856`**.

#### Multiplying by `111` (Sliding Triple-Sum Rule)

Since $111N = 100N + 10N + N$, slide a window of width up to **3 digits** across $N$ from right to left (summing 1, then 2, then 3 digits at each middle position, and tapering back to 2, then 1 digit at the left):

- $2345 \times 111$:
  - `5` $\to$ **`5`**, c `0`
  - `4 + 5 = 9` $\to$ **`9`**, c `0`
  - `3 + 4 + 5 = 12` $\to$ **`2`**, c `1`
  - `2 + 3 + 4 + 1 = 10` $\to$ **`0`**, c `1`
  - `2 + 3 + 1 = 6` $\to$ **`6`**, c `0`
  - `2` $\to$ **`2`**
  - Answer: **`260295`**.

#### Multiplying by `101` and `1001`

- **`× 101`** ($100N + N$):
  - For any **2-digit** number $\overline{ab}$: $\overline{ab} \times 101 = \overline{abab}$ (e.g., $67 \times 101 = \mathbf{6767}$).
  - For any **3-digit** number: shift left 2 places and add — $348 \times 101 = 34800 + 348 = \mathbf{35148}$.
- **`× 1001`** ($1000N + N$):
  - For any **3-digit** number $\overline{abc}$: $\overline{abc} \times 1001 = \overline{abcabc}$ (e.g., $472 \times 1001 = \mathbf{472472}$).
  - > [!IMPORTANT]
    > High-yield aptitude identity: **$1001 = 7 \times 11 \times 13$**. So **every** 6-digit repeating number $\overline{abcabc}$ is automatically divisible by `7`, `11`, and `13`!

### 2.4 Near-Base Multiplication (*Nikhilam* and *Anurupyena*)

Let base $B = 10^m$ (so the right part **must hold exactly $m$ digits**!). Write $A = B + d_1$ and $C = B + d_2$, where $d_1, d_2$ are signed deviations (`+` for above base, `-` for below base).

**Algebraic proof:**

$$A \times C = (B + d_1)(B + d_2) = B^2 + B(d_1 + d_2) + d_1 d_2 = B(A + d_2) + d_1 d_2 = B(C + d_1) + d_1 d_2$$

**Rule:**
- **Left part:** Cross-add one number with the **other** number's signed deviation ($A + d_2$, or equivalently $C + d_1$).
- **Right part:** Multiply the two signed deviations ($d_1 \times d_2$), formatted to **exactly $m$ digits**:
  - Fewer than $m$ digits $\implies$ **left-pad with zeros**.
  - More than $m$ digits $\implies$ **carry extra leading digits left** and add to the left part.
  - **Negative** right part (when one number is above $B$ and one is below $B$) $\implies$ compute $\text{Left} \times 10^m - |d_1 d_2|$ (equivalently borrow `1` from the left part and take the $m$-digit 10's complement of $|d_1 d_2|$!).

**Sub-base / Working Base (*Anurupyena*):** If the base is $B' = k \cdot 10^m$ (such as `50 = 100/2`, `200 = 2 × 100`, `500 = 1000/2`), simply multiply the **left part** by $k$ before combining with the $m$-digit right part $d_1 d_2$!

*(Proof: $(k \cdot 10^m + d_1)(k \cdot 10^m + d_2) = 10^m \cdot k(A + d_2) + d_1 d_2$.)*

### 2.5 Same-Prefix with Units Sum 10 (*Antyayor Dashakepi*) — and Its Dual

1. **Same prefix $a$, units digits $u_1 + u_2 = 10$:**
   $$(10a + u_1)(10a + u_2) = 100a^2 + 10a(u_1 + u_2) + u_1 u_2 = 100a(a+1) + u_1 u_2$$
   **Rule:** `a(a + 1) | (u_1 × u_2)` (**2 digits** reserved on the right — pad `1 × 9 = 09`!).
   - $73 \times 77$: $(7 \times 8) \mid (3 \times 7) = \mathbf{5621}$.
   - $61 \times 69$: $(6 \times 7) \mid (1 \times 9) = 42 \mid 09 = \mathbf{4209}$.
   - $112 \times 118$: $(11 \times 12) \mid (2 \times 8) = \mathbf{13216}$.

2. **Dual rule — Same units digit $u$, tens digits $a_1 + a_2 = 10$:**
   $$(10a_1 + u)(10a_2 + u) = 100a_1 a_2 + 10u(a_1 + a_2) + u^2 = 100(a_1 a_2 + u) + u^2$$
   **Rule:** `(a_1 × a_2 + u) | u^2` (**2 digits** reserved on the right!).
   - $34 \times 74$: $(3 \times 7 + 4) \mid 4^2 = 25 \mid 16 = \mathbf{2516}$.
   - $27 \times 87$: $(2 \times 8 + 7) \mid 7^2 = 23 \mid 49 = \mathbf{2349}$.
   - $46 \times 66$: $(4 \times 6 + 6) \mid 6^2 = 30 \mid 36 = \mathbf{3036}$.

### 2.6 Difference of Squares: $(m - d)(m + d) = m^2 - d^2$

Whenever two integers have the **same parity** (both odd or both even), their midpoint $m = \frac{A + B}{2}$ and half-gap $d = \frac{|A - B|}{2}$ are both exact integers:

- $47 \times 53 = (50 - 3)(50 + 3) = 2500 - 9 = \mathbf{2491}$.
- $68 \times 72 = (70 - 2)(70 + 2) = 4900 - 4 = \mathbf{4896}$.
- $29 \times 41 = (35 - 6)(35 + 6) = 1225 - 36 = \mathbf{1189}$ *(using $35^2 = 1225$ instantly!)*.
- $95 \times 105 = 100^2 - 5^2 = 10000 - 25 = \mathbf{9975}$.

### 2.7 Halving and Doubling

Since $A \times B = \left(\frac{A}{2}\right) \times (2B)$, repeatedly halve an even factor while doubling a factor ending in `5` to turn ugly products into trivial multiples of `10`, `100`, or `1000`:

- $16 \times 35 = 8 \times 70 = 4 \times 140 = \mathbf{560}$.
- $24 \times 125 = 12 \times 250 = 6 \times 500 = 3 \times 1000 = \mathbf{3000}$.
- $14 \times 45 = 7 \times 90 = \mathbf{630}$.
- $32 \times 75 = 16 \times 150 = 8 \times 300 = \mathbf{2400}$.

---

## 3. General Multiplication: *Urdhva-Tiryagbhyam* (Vertically and Crosswise)

When no special shortcut applies, ***Urdhva-Tiryagbhyam*** multiplies **any** two $n$-digit numbers directly in a single line of mental/scratch sums — without writing $n$ shifted partial rows!

### 3.1 Formal Structure and Symmetry

Represent two $n$-digit numbers (zero-pad the shorter one on the left so both have length $n$!) as $A = a_0 a_1 \dots a_{n-1}$ and $B = b_0 b_1 \dots b_{n-1}$. The product contains **$2n - 1$ column sums** $S_0, S_1, \dots, S_{2n-2}$, where:

$$S_k = \sum_{\substack{0 \le i, j < n \\ i + j = k}} a_i \cdot b_j$$

Count how many pairs $(i, j)$ enter each step — it forms a perfect pyramid:

| Size | Total Steps ($2n - 1$) | Number of Digit Products per Step (left to right) |
| --- | --- | --- |
| **2-digit × 2-digit** | `3` | `1, 2, 1` |
| **3-digit × 3-digit** | `5` | `1, 2, 3, 2, 1` |
| **4-digit × 4-digit** | `7` | `1, 2, 3, 4, 3, 2, 1` |
| **5-digit × 5-digit** | `9` | `1, 2, 3, 4, 5, 4, 3, 2, 1` |

> [!TIP]
> **Carry direction matters!** Always compute the raw column sums `S_k` cleanly (left-to-right or right-to-left) and **resolve carries from RIGHT to LEFT**, keeping **exactly 1 digit per column** and carrying the tens/hundreds portion leftward. (If you work right-to-left mentally, you can add each incoming carry immediately and write down the final answer digits straight away!)

### 3.2 Visual Arrow Patterns

#### 2-Digit × 2-Digit (`ab × cd` — 3 steps)

```text
Step 1 (left vertical)    Step 2 (crosswise)     Step 3 (right vertical)
   a   b                    a   b                   a   b
   |                          X                         |
   c   d                    c   d                   c   d
  (a·c)                 (a·d + b·c)                (b·d)
```

#### 3-Digit × 3-Digit (`abc × def` — 5 steps)

```text
Step 1: a·d                  (1 product:  leftmost column)
Step 2: a·e + b·d            (2 products: left 2×2 cross)
Step 3: a·f + b·e + c·d      (3 products: full 3×3 star — outer cross + middle vertical!)
Step 4: b·f + c·e            (2 products: right 2×2 cross)
Step 5: c·f                  (1 product:  rightmost column)
```

#### 4-Digit × 4-Digit (`abcd × efgh` — 7 steps)

| Step | Columns Active | Exact Sum of Crosswise/Vertical Products | Count |
| --- | --- | --- | --- |
| 1 | `a` with `e` | $a e$ | 1 |
| 2 | `ab` with `ef` | $a f + b e$ | 2 |
| 3 | `abc` with `efg` | $a g + b f + c e$ | 3 |
| 4 | `abcd` with `efgh` | $a h + b g + c f + d e$ | 4 |
| 5 | `bcd` with `fgh` | $b h + c g + d f$ | 3 |
| 6 | `cd` with `gh` | $c h + d g$ | 2 |
| 7 | `d` with `h` | $d h$ | 1 |

Notice the sliding-window beauty: **grow the window from the left until it covers all $n$ digits, then shrink it off to the right!** Inside every window, pair the 1st top digit with the last bottom digit, 2nd top with 2nd-last bottom, and move inward until you meet.

*(Higher-digit numbers like 5-digit × 5-digit follow the exact same rule: 9 steps with counts `1, 2, 3, 4, 5, 4, 3, 2, 1`, pairing outermost digits inward in each active window.)*

---

## 4. Verification Shortcut for Multiplication

Always cross-check large products using **digital sum (mod 9)**:

$$\text{DR}(A \times B) \equiv \text{DR}(A) \times \text{DR}(B) \pmod 9$$

For 4-digit+ products where a transposition would evade mod 9, add a 3-second **mod 11 check** (alternating sum from the right) and check the **units digit**!

---

## 5. Fully Worked Examples

### Example 1: Near-Base *Nikhilam* — Both Below Base

**(a) Compute $94 \times 97$** (base $B = 100$, $m = 2$ digits on right):

- Deviations: $94 - 100 = -6$, $97 - 100 = -3$.
- Left part (cross-add): $94 + (-3) = 91$ (check: $97 - 6 = 91$).
- Right part (multiply deviations): $(-6)(-3) = 18$ (2 digits — exact fit!).
- **Answer:** **`9118`**.

**(b) Compute $988 \times 993$** (base $B = 1000$, $m = 3$ digits on right):

- Deviations: $-12$ and $-7$.
- Left part: $988 - 7 = 981$.
- Right part: $(-12)(-7) = 84 \to$ **pad to 3 digits:** `084`.
- **Answer:** **`981084`**.

**(c) Compute $88 \times 91$** (base $B = 100$, $m = 2$, carry case!):

- Deviations: $-12$ and $-9$.
- Left part: $88 - 9 = 79$.
- Right part: $(-12)(-9) = 108$ (3 digits — carry `1` left!).
- Combine: $(79 + 1) \mid 08 = \mathbf{8008}$.

---

### Example 2: Near-Base *Nikhilam* — Both Above Base

**(a) Compute $106 \times 109$** (base $B = 100$, $m = 2$):

- Deviations: $+6$ and $+9$.
- Left part: $106 + 9 = 115$.
- Right part: $(+6)(+9) = 54$.
- **Answer:** **`11554`**.

**(b) Compute $1012 \times 1007$** (base $B = 1000$, $m = 3$):

- Deviations: $+12$ and $+7$.
- Left part: $1012 + 7 = 1019$.
- Right part: $12 \times 7 = 84 \to$ pad to 3 digits: **`084`**.
- **Answer:** **`1019084`**.

---

### Example 3: Near-Base *Nikhilam* — One Above and One Below Base

**(a) Compute $96 \times 107$** (base $B = 100$, $m = 2$):

- Deviations: $d_1 = -4$, $d_2 = +7$.
- Left part: $96 + 7 = 103$ (check: $107 - 4 = 103$).
- Right part: $(-4)(+7) = -28$.
- Resolve negative right part (borrow `1` = `100`):
  $$10300 - 28 = \mathbf{10272}$$

**(b) Compute $992 \times 1005$** (base $B = 1000$, $m = 3$):

- Deviations: $d_1 = -8$, $d_2 = +5$.
- Left part: $992 + 5 = 997$.
- Right part: $(-8)(+5) = -40$.
- Resolve negative right part (borrow `1` = `1000`):
  $$997000 - 40 = \mathbf{996960}$$

---

### Example 4: Sub-Base Multiplication (*Anurupyena*)

**(a) Compute $48 \times 46$** (sub-base $50 = \frac{100}{2}$, so scale left part by $k = \frac{1}{2}$, reserve $m = 2$ digits):

- Deviations from `50`: $-2$ and $-4$.
- Unscaled left part: $48 - 4 = 44$.
- Scaled left part: $\frac{44}{2} = 22$.
- Right part: $(-2)(-4) = 8 \to$ pad to `08`.
- **Answer:** **`2208`**.

**(b) Compute $197 \times 204$** (sub-base $200 = 2 \times 100$, scale left part by $k = 2$, reserve $m = 2$ digits):

- Deviations from `200`: $-3$ and $+4$.
- Unscaled left part: $197 + 4 = 201$.
- Scaled left part: $2 \times 201 = 402$.
- Right part: $(-3)(+4) = -12$.
- Combine: $40200 - 12 = \mathbf{40188}$.

---

### Example 5: 2-Digit × 2-Digit *Urdhva-Tiryagbhyam* (`47 × 63`)

- Step 1 (`4·6`): $24$
- Step 2 (`4·3 + 7·6`): $12 + 42 = 54$
- Step 3 (`7·3`): $21$

Carry right to left:
- Step 3: `21` $\to$ write **`1`**, carry `2`.
- Step 2: `54 + 2 = 56` $\to$ write **`6`**, carry `5`.
- Step 1: `24 + 5 = 29` $\to$ write **`29`**.

**Check (DR):** $\text{DR}(47) = 2$, $\text{DR}(63) = 9$, product DR $= 9$. $\text{DR}(2961) = 2+9+6+1 = 18 \to 9$. Match!

**Answer:** **`2961`**.

---

### Example 6: 3-Digit × 3-Digit *Urdhva-Tiryagbhyam* (`243 × 516`)

Align digits: `2 4 3` over `5 1 6`.

| Step | Pattern | Calculation | Raw Sum |
| --- | --- | --- | --- |
| 1 | `2` / `5` | $2 \times 5$ | `10` |
| 2 | `2 4` / `5 1` | $2(1) + 4(5) = 2 + 20$ | `22` |
| 3 | `2 4 3` / `5 1 6` | $2(6) + 4(1) + 3(5) = 12 + 4 + 15$ | `31` |
| 4 | `4 3` / `1 6` | $4(6) + 3(1) = 24 + 3$ | `27` |
| 5 | `3` / `6` | $3 \times 6$ | `18` |

Resolve carries right to left:
- Step 5: `18 + 0 = 18` $\to$ write **`8`**, carry `1`.
- Step 4: `27 + 1 = 28` $\to$ write **`8`**, carry `2`.
- Step 3: `31 + 2 = 33` $\to$ write **`3`**, carry `3`.
- Step 2: `22 + 3 = 25` $\to$ write **`5`**, carry `2`.
- Step 1: `10 + 2 = 12` $\to$ write **`12`**.

**Check (DR):** $\text{DR}(243) = 9$, $\text{DR}(516) = 3$, expected DR $= 9$. $\text{DR}(125388) = 1+2+5+3+8+8 = 27 \to 9$. Match!

**Answer:** **`125388`**.

---

### Example 7: Unequal Lengths — 3-Digit × 2-Digit (`432 × 57`)

**Always zero-pad the shorter number on the left:** `4 3 2` over **`0 5 7`**.

| Step | Active Digits | Calculation | Raw Sum |
| --- | --- | --- | --- |
| 1 | `4` / `0` | $4 \times 0$ | `0` |
| 2 | `4 3` / `0 5` | $4(5) + 3(0)$ | `20` |
| 3 | `4 3 2` / `0 5 7` | $4(7) + 3(5) + 2(0) = 28 + 15 + 0$ | `43` |
| 4 | `3 2` / `5 7` | $3(7) + 2(5) = 21 + 10$ | `31` |
| 5 | `2` / `7` | $2 \times 7$ | `14` |

Carry right to left:
- Step 5: `14 + 0 = 14` $\to$ **`4`**, carry `1`.
- Step 4: `31 + 1 = 32` $\to$ **`2`**, carry `3`.
- Step 3: `43 + 3 = 46` $\to$ **`6`**, carry `4`.
- Step 2: `20 + 4 = 24` $\to$ **`4`**, carry `2`.
- Step 1: `0 + 2 = 2` $\to$ **`2`**.

**Check (DR):** $\text{DR}(432) = 9$, $\text{DR}(57) = 3 \implies 9$. $\text{DR}(24624) = 2+4+6+2+4 = 18 \to 9$. Match!

**Answer:** **`24624`**.

---

### Example 8: 4-Digit × 4-Digit *Urdhva-Tiryagbhyam* with Dual Checks (`1234 × 5678`)

Align digits: `1 2 3 4` over `5 6 7 8` ($n = 4 \implies 7$ steps!).

| Step | Window | Calculation | Raw Sum |
| --- | --- | --- | --- |
| 1 | `1` / `5` | $1(5)$ | `5` |
| 2 | `1 2` / `5 6` | $1(6) + 2(5) = 6 + 10$ | `16` |
| 3 | `1 2 3` / `5 6 7` | $1(7) + 2(6) + 3(5) = 7 + 12 + 15$ | `34` |
| 4 | `1 2 3 4` / `5 6 7 8` | $1(8) + 2(7) + 3(6) + 4(5) = 8 + 14 + 18 + 20$ | `60` |
| 5 | `2 3 4` / `6 7 8` | $2(8) + 3(7) + 4(6) = 16 + 21 + 24$ | `61` |
| 6 | `3 4` / `7 8` | $3(8) + 4(7) = 24 + 28$ | `52` |
| 7 | `4` / `8` | $4(8)$ | `32` |

Resolve carries right to left:
- Step 7: `32 + 0 = 32` $\to$ **`2`**, carry `3`.
- Step 6: `52 + 3 = 55` $\to$ **`5`**, carry `5`.
- Step 5: `61 + 5 = 66` $\to$ **`6`**, carry `6`.
- Step 4: `60 + 6 = 66` $\to$ **`6`**, carry `6`.
- Step 3: `34 + 6 = 40` $\to$ **`0`**, carry `4`.
- Step 2: `16 + 4 = 20` $\to$ **`0`**, carry `2`.
- Step 1: `5 + 2 = 7` $\to$ **`7`**, carry `0`.

**Dual Verification:**
- **Mod 9 (DR):** $\text{DR}(1234) = 1+2+3+4 = 10 \to 1$. $\text{DR}(5678) = 26 \to 8$. Expected product DR: $1 \times 8 = \mathbf{8}$. Check `7006652`: $7+0+0+6+6+5+2 = 26 \to \mathbf{8}$. Pass!
- **Mod 11 (alternating from right):**
  - $1234 \equiv 4 - 3 + 2 - 1 = 2 \pmod{11}$.
  - $5678 \equiv 8 - 7 + 6 - 5 = 2 \pmod{11}$.
  - Expected mod 11: $2 \times 2 = \mathbf{4}$.
  - Check `7006652`: $2 - 5 + 6 - 6 + 0 - 0 + 7 = \mathbf{4} \pmod{11}$. Pass!

**Answer:** **`7006652`**.

---

## 6. Shortcut Selection Summary

| Pattern Recognized | Fastest Method | Time Target |
| --- | --- | --- |
| `× 5`, `× 25`, `× 125`, `× 50` | Divide by `2, 4, 8, 2` and shift decimal | 2–4 sec |
| `× 99`, `× 999`, `× 9999` (same or more `9`s) | *Ekanyunena*: `(N - 1) \| comp(N)` | 2–3 sec |
| `× 99` (more digits in $N$ than `9`s) | Shift-and-subtract: `N00 - N` | 4–6 sec |
| `× 11`, `× 111`, `× 101`, `× 1001` | Sliding sums or repeat pattern | 3–6 sec |
| Both near `100`, `1000`, `50`, `200` | *Nikhilam* / *Anurupyena* | 3–6 sec |
| Same prefix, units sum `10` (e.g., `73 × 77`) | `a(a+1) \| u_1 u_2` (pad to 2 digits) | 2 sec |
| Same units, tens sum `10` (e.g., `34 × 74`) | `(a_1 a_2 + u) \| u^2` (pad to 2 digits) | 2–3 sec |
| Symmetric around round $m$ (e.g., `47 × 53`) | $m^2 - d^2$ | 2–4 sec |
| Arbitrary 3-digit / 4-digit pair | *Urdhva-Tiryagbhyam* + DR check | 15–30 sec |

---

## 7. Common Mistakes and Misconceptions

1. **Forgetting to zero-pad the right part in *Nikhilam* or *Antyayor Dashakepi*.**
   *Why:* Writing `61 × 69 = 429` instead of `4209`, or `988 × 993 = 98184` instead of `981084`.
   *Fix:* Base $10^m$ **locks** exactly $m$ digits on the right; *Antyayor Dashakepi* locks exactly `2` digits on the right.

2. **Applying *Ekanyunena* directly when $N$ has more digits than `9`s.**
   *Why:* Students memorize `(N - 1) | comp(N)` without checking lengths and break `473 × 99`.
   *Fix:* Whenever `digits(N) > count(9s)`, immediately switch to `N × 10^k - N` (`47300 - 473 = 46827`).

3. **Forgetting the scaling factor $k$ in sub-base *Anurupyena*.**
   *Why:* Multiplying `48 × 46` near `50` and forgetting to divide the left part `44` by `2`, yielding `4408` instead of `2208`.
   *Fix:* Cross-check magnitude immediately (`50 × 50 = 2500`, so `48 × 46` must be near `2200`, never `4400`).

4. **Mis-aligning *Urdhva-Tiryagbhyam* for unequal digit counts.**
   *Why:* Starting `432 × 57` without zero-padding `57` to `057` pairs `4` with `5` in Step 1 and shifts the product off by a factor of `10`!
   *Fix:* **Always** left-pad the shorter operand with zeros so both have equal length $n$ before writing any arrow steps.

5. **Handling a negative right part by dropping the minus sign.**
   *Why:* In `96 × 107`, getting `103 | -28` and writing `10328` instead of `10272`.
   *Fix:* Multiply the left part by $10^m$ and **subtract** the magnitude: `10300 - 28 = 10272`.

---

## 8. Exam Notes

### Memorisation Checklist

- [ ] `× 5 = ÷2 × 10`, `× 25 = ÷4 × 100`, `× 125 = ÷8 × 1000`, `× 50 = ÷2 × 100`.
- [ ] `1001 = 7 × 11 × 13`, and `abc × 1001 = abcabc`.
- [ ] *Ekanyunena* for `N × (10^k - 1)`: pad `N` to `k` digits if shorter; use `N·10^k - N` if longer.
- [ ] *Nikhilam*: `(A + d_2) | (d_1 d_2)` with `m` right digits for base $10^m$; scale left by $k$ for sub-base $k \cdot 10^m$.
- [ ] Same prefix, units sum `10`: `a(a+1) | u_1 u_2` (2 right digits). Same units, tens sum `10`: `(a_1 a_2 + u) | u^2` (2 right digits).
- [ ] *Urdhva-Tiryagbhyam* for $n \times n$: $2n - 1$ steps; counts pyramid $1, 2, \dots, n, \dots, 2, 1$; zero-pad shorter number; resolve carries right-to-left.
- [ ] Verify every large product with $\text{DR}(A \times B) \equiv \text{DR}(A)\text{DR}(B) \pmod 9$ and (when high-stakes) mod 11!

### Likely Exam Questions and Crisp Answers

1. **Q: Multiply `994 × 1007` using *Nikhilam*.**
   **A:** Base `1000` ($m = 3$), deviations `-6` and `+7`. Left: `994 + 7 = 1001`. Right: `-6 × 7 = -42`. Result: `1001000 - 42 =` **`1000958`**.

2. **Q: Why is `473 × 99` NOT solved with a single `472 | comp` split?**
   **A:** Because `473` has more digits (`3`) than `99` (`2`). Using the identity $N(10^2 - 1) = 47300 - 473$ gives **`46827`** directly without borrow confusion.

3. **Q: Prove why `34 × 74 = (3 × 7 + 4) | 4² = 2516`.**
   **A:** Let $a_1 + a_2 = 10$. Then $(10a_1 + u)(10a_2 + u) = 100a_1 a_2 + 10u(a_1 + a_2) + u^2 = 100(a_1 a_2 + u) + u^2$.

4. **Q: How many vertical/crosswise steps does *Urdhva-Tiryagbhyam* take for a 4-digit × 4-digit multiplication, and how many digit products are in the middle step?**
   **A:** $2(4) - 1 = \mathbf{7}$ steps. The middle (4th) step sums **`4`** crosswise digit products ($ah + bg + cf + de$).

5. **Q: What factorisation makes every 6-digit number of the form `abcabc` divisible by `7`, `11`, and `13`?**
   **A:** $\overline{abcabc} = \overline{abc} \times 1001$, and $1001 = 7 \times 11 \times 13$.
