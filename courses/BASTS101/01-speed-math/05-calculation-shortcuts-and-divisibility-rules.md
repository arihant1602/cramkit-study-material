---
title: "Calculation Shortcuts and Divisibility Rules"
summary: "Master fast division tricks, unit-digit cyclicity, last-two-digit rules, Vedic Paravartya and Flag division, complete divisibility rules with proofs for 2 through 125, osculators for primes, and missing-digit MCQs."
---

# Calculation Shortcuts and Divisibility Rules

## 1. High-Value Calculation Shortcuts

### 1.1 Fast Division by `5`, `25`, and `125`

Just as multiplication converts `5, 25, 125` into fractions of powers of `10`, division multiplies numerator and denominator by `2, 4, 8`:

| Divisor | Identity | Shortcut | Worked Example |
| --- | --- | --- | --- |
| **`÷ 5`** | $\dfrac{N}{5} = \dfrac{2N}{10}$ | Double $N$, move decimal **1 place left** | $634 \div 5 = \dfrac{1268}{10} = \mathbf{126.8}$ |
| **`÷ 25`** | $\dfrac{N}{25} = \dfrac{4N}{100}$ | Quadruple $N$ (double twice), move decimal **2 places left** | $123 \div 25 = \dfrac{492}{100} = \mathbf{4.92}$ |
| **`÷ 125`** | $\dfrac{N}{125} = \dfrac{8N}{1000}$ | Multiply $N$ by `8` (double thrice), move decimal **3 places left** | $412 \div 125 = \dfrac{3296}{1000} = \mathbf{3.296}$ |

### 1.2 Fast Division by `9` and `11`

#### Division by `9` (Prefix-Sum Shortcut)

Because $\frac{1}{9} = 0.1 + 0.01 + 0.001 + \dots$, dividing a number with digits $d_k d_{k-1} \dots d_1 d_0$ by `9` gives:

- Quotient digits (before normalizing carries/remainder): **running prefix sums** from left to right, stopping before the last digit.
- Raw remainder: the **final prefix sum** (total digit sum).
- If the raw remainder is $\ge 9$, divide it by `9` — add its quotient to the running quotient and keep its remainder! (Similarly carry tens leftward if any prefix sum hits $\ge 10$.)

**Example:** $2413 \div 9$:
- Digits: `2, 4, 1, 3`.
- Prefix sums: `2`, `2+4 = 6`, `6+1 = 7`, and final `7+3 = 10`.
- Raw quotient `267`, raw remainder `10 = 1 × 9 + 1`.
- Normalized result: Quotient $= 267 + 1 = \mathbf{268}$, Remainder $= \mathbf{1}$. *(Check: $268 \times 9 + 1 = 2413$!)*

#### Division by `11` (Exact-Quotient Reversal & Remainder)

- **Remainder mod 11:** Alternating sum starting from the **units digit** with `+`: $R \equiv d_0 - d_1 + d_2 - d_3 + \dots \pmod{11}$.
- **Exact quotient when divisible by `11` (clean non-carrying case):** Reverse the `× 11` rule from **left to right** — start with the leading digit $q_0 = d_k$, then each next digit is $q_i = d_{k-i} - q_{i-1}$, ending on `0`:
  - $1452 \div 11$: `1`, `4-1 = 3`, `5-3 = 2`, `2-2 = 0` $\implies \mathbf{132}$.
  - $4785 \div 11$: `4`, `7-4 = 3`, `8-3 = 5`, `5-5 = 0` $\implies \mathbf{435}$.
  *(Note: if a subtraction dips negative or hits $\ge 10$, borrow/carry using standard short division or Paravartya below.)*

### 1.3 Splitting Numerators and Factoring Denominators

- **Split numerator** into easy multiples of the divisor:
  $$\frac{1456}{7} = \frac{1400 + 56}{7} = 200 + 8 = \mathbf{208}, \qquad \frac{756}{18} = \frac{720 + 36}{18} = 40 + 2 = \mathbf{42}$$
- **Factor denominator** into small sequential divisions:
  $$\frac{756}{18} = \frac{756}{9 \times 2} = \frac{84}{2} = \mathbf{42}$$

### 1.4 Unit-Digit Cyclicity for Powers $a^n$ (Complete `0`–`9` Table)

The units digit of $a^n$ depends **only** on the units digit $u$ of the base $a$ and repeats periodically as $n = 1, 2, 3, \dots$ grows.

| Base Units Digit $u$ | $u^1$ | $u^2$ | $u^3$ | $u^4$ | Cycle Pattern | Cycle Length $L$ |
| --- | --- | --- | --- | --- | --- | --- |
| **`0`** | `0` | `0` | `0` | `0` | `[0]` | `1` |
| **`1`** | `1` | `1` | `1` | `1` | `[1]` | `1` |
| **`2`** | `2` | `4` | `8` | `6` | `[2, 4, 8, 6]` | `4` |
| **`3`** | `3` | `9` | `7` | `1` | `[3, 9, 7, 1]` | `4` |
| **`4`** | `4` | `6` | `4` | `6` | `[4, 6]` (odd $\to 4$, even $\to 6$) | `2` |
| **`5`** | `5` | `5` | `5` | `5` | `[5]` | `1` |
| **`6`** | `6` | `6` | `6` | `6` | `[6]` | `1` |
| **`7`** | `7` | `9` | `3` | `1` | `[7, 9, 3, 1]` | `4` |
| **`8`** | `8` | `4` | `2` | `6` | `[8, 4, 2, 6]` | `4` |
| **`9`** | `9` | `1` | `9` | `1` | `[9, 1]` (odd $\to 9$, even $\to 1$) | `2` |

**Algorithm for the units digit of $a^n$ ($n \ge 1$):**

1. Take $u = a \bmod 10$.
2. Compute $r = n \bmod L$ (you can always use $L = 4$ universally since every cycle length divides `4` — and to find $n \bmod 4$, check only the **last two digits** of $n$!).
3. **CRITICAL:** If $r = 0$, use position **`L`** (the **last** entry in the cycle — e.g., for $L = 4$, take $u^4$, **never** $u^0 = 1$! Check: $2^4$ ends in **`6`**, NOT `1`!).

*(Quick examples: $7^{134} \to 134 \bmod 4 = 2 \implies 7^2$ ends in **`9`**. $3^{2025} \to 25 \bmod 4 = 1 \implies 3^1$ ends in **`3`**. $2^{100} + 8^{99} \to (2^4) + (8^3) \equiv 6 + 2 = \mathbf{8}$.)*

### 1.5 Last-Two-Digits Basics (Modulo 100)

Four power rules handle the vast majority of last-two-digit aptitude MCQs:

1. **Base ending in `1`:** By the binomial theorem, $(10t + 1)^n = 1 + n(10t) + \binom{n}{2}(100t^2) + \dots \equiv 10(t \cdot n) + 1 \pmod{100}$.
   - **Rule:** Units digit = **`1`**. Tens digit = **`(tens digit of base × units digit of exponent) mod 10`**.
   - Example: $41^{67} \to 4 \times 7 = 28 \to$ tens digit `8`, units `1` $\implies$ **`81`**.

2. **Base ending in `3`, `7`, or `9`:** First raise to a small power so the base ends in **`1`**, then apply Rule 1!
   - $3^4 = 81$, $7^4 = 2401 \equiv 01$, $9^2 = 81 \pmod{100}$.
   - Example: $3^{84} = (3^4)^{21} = 81^{21} \to (8 \times 1) \bmod 10 = 8 \implies$ **`81`**.
   - Example: $7^{203} = (7^4)^{50} \cdot 7^3 \equiv (01)^{50} \cdot 343 \equiv \mathbf{43} \pmod{100}$.

3. **Base ending in `5` (for $n \ge 2$):**
   - If the **tens digit of the base is ODD** AND the **exponent $n$ is ODD** $\implies$ last two digits are **`75`**.
   - In **all other cases** ($n \ge 2$) $\implies$ last two digits are **`25`**.
   - Examples: $35^{73} \to \mathbf{75}$; $45^{73} \to \mathbf{25}$; $35^{74} \to \mathbf{25}$.

4. **Powers of `2` (anchor identity $2^{10} = 1024 \equiv 24 \pmod{100}$):**
   - $24^{\text{even}} \equiv \mathbf{76} \pmod{100}$ and $24^{\text{odd}} \equiv \mathbf{24} \pmod{100}$.
   - Magic absorber property: for every $k \ge 2$, **$76 \times 2^k \equiv 2^k \pmod{100}$**!
   - Examples: $2^{100} = (2^{10})^{10} \equiv 24^{10} \equiv \mathbf{76}$; $2^{2026} = (2^{10})^{202} \cdot 2^6 \equiv 76 \cdot 64 \equiv \mathbf{64} \pmod{100}$.

### 1.6 Digital Root Sanity Check for Division

For every integer division $D = d \times Q + R$, check modulo `9` in 2 seconds:

$$\text{DR}(D) \equiv \text{DR}(d) \times \text{DR}(Q) + \text{DR}(R) \pmod 9$$

### 1.7 Vedic Division Intuition: *Paravartya* and Flag (*Dhvajanka*)

#### *Paravartya Yojayet* ("Transpose and Apply")

Best when dividing by a divisor slightly **above** a power of `10` (like `103`, `112`, `1007`).

**Example — $12345 \div 112$:**

1. Base is $100$ (2 zeros $\implies$ split off the **last 2 digits** of the dividend as the remainder block: `1 2 3 | 4 5`).
2. Excess above `100` is `+12` $\implies$ **negate (transpose)** each excess digit to **`-1, -2`**.
3. Move left to right across the quotient block:
   - Column 1 (`1`): bring down **`1`**. Multiply `1 × (-1, -2) = (-1, -2)` and write diagonally under columns 2 and 3.
   - Column 2 (`2 + (-1) = 1`): bring down **`1`**. Multiply `1 × (-1, -2) = (-1, -2)` and write diagonally under columns 3 and 4.
   - Column 3 (`3 + (-2) + (-1) = 0`): bring down **`0`**. Multiply `0 × (-1, -2) = (0, 0)` and write under columns 4 and 5.
4. Add the remainder block columns directly:
   - Column 4: `4 + (-2) + 0 = 2`.
   - Column 5: `5 + 0 = 5`.
5. **Result:** Quotient = **`110`**, Remainder = **`25`**. *(Check: $110 \times 112 + 25 = 12320 + 25 = 12345$!)*

#### *Dhvajanka* (Flag Method)

Best for dividing by an arbitrary 2-digit divisor like `42` or `73` — you only ever divide by a **single digit**!

**Example — $6426 \div 42$:**

1. Split divisor `42` into **main divisor `4`** and **flag digit `2`** (1 flag digit $\implies$ split last 1 digit of dividend as remainder slot: `6 4 2 | 6`).
2. **Step 1:** Divide `6 ÷ 4` $\to$ quotient digit **`1`**, remainder `2`. Carry `2` next to `4` to form gross dividend `24`. Subtract `flag × q_1 = 2 × 1 = 2` $\implies$ net dividend **`22`**.
3. **Step 2:** Divide `22 ÷ 4` $\to$ quotient digit **`5`**, remainder `2`. Carry `2` next to `2` to form gross dividend `22`. Subtract `flag × q_2 = 2 × 5 = 10` $\implies$ net dividend **`12`**.
4. **Step 3:** Divide `12 ÷ 4` $\to$ quotient digit **`3`**, remainder `0`. Carry `0` next to final digit `6` to form gross remainder `06`. Subtract `flag × q_3 = 2 × 3 = 6` $\implies$ final remainder **`0`**.
5. **Result:** Quotient = **`153`**, Remainder = **`0`**. *(Check: $153 \times 42 = 6426$!)*

*(If a net dividend ever turns negative, reduce the previous quotient digit by `1`, increasing its remainder by the main divisor, and retry!)*

---

## 2. Complete Divisibility Rules and Algebraic Proofs

Let $N = \sum_{k=0}^{n} d_k \cdot 10^k$ be a non-negative integer. Every single divisibility rule falls into one of five clean mathematical families!

### Family A: Powers of `2`, `5`, and `10` (`2, 4, 8, 16, 5, 25, 125, 10`)

**Proof:** Since $10^k = 2^k \cdot 5^k$, every term $d_j \cdot 10^j$ with $j \ge k$ is divisible by $2^k$, by $5^k$, and by $10^k$. Therefore, $N \bmod m$ depends **exclusively on the last $k$ digits of $N$**!

- **`2`** ($2^1$): Last **1** digit even (`0, 2, 4, 6, 8`).
- **`4`** ($2^2$): Last **2** digits divisible by `4`.
- **`8`** ($2^3$): Last **3** digits divisible by `8`. *(Tip: if hundreds digit is even, last 2 digits must be div by 8; if odd, last 2 digits + 4 must be div by 8!)*
- **`16`** ($2^4$): Last **4** digits divisible by `16`.
- **`5`** ($5^1$): Last **1** digit is `0` or `5`.
- **`25`** ($5^2$): Last **2** digits are `00, 25, 50, or 75`.
- **`125`** ($5^3$): Last **3** digits are `000, 125, 250, 375, 500, 625, 750, or 875`.
- **`10`** ($2 \times 5$): Last **1** digit is `0`.

### Family B: Digit Sums (`3` and `9`)

**Proof:** Because $10 \equiv 1 \pmod 9$ (and therefore $10 \equiv 1 \pmod 3$), $10^k \equiv 1$ for all $k \ge 0$, so:

$$N = \sum_{k=0}^{n} d_k \cdot 10^k \equiv \sum_{k=0}^{n} d_k \pmod{9 \text{ and } 3}$$

- **`3`**: Sum of digits divisible by `3`.
- **`9`**: Sum of digits divisible by `9`.

### Family C: Alternating Sums and Multi-Digit Blocks (`11`, `99`, and `7/11/13` via `1001`)

- **`11` (Proof):** Since $10 \equiv -1 \pmod{11}$, $10^k \equiv (-1)^k \pmod{11}$. Thus:
  $$N \equiv (d_0 + d_2 + d_4 + \dots) - (d_1 + d_3 + d_5 + \dots) \pmod{11}$$
  $11 \mid N \iff$ the difference between the sum of digits in odd positions and even positions (counted from the right!) is **`0` or a multiple of `11`**.
- **`99` (2-digit block proof):** Since $100 \equiv 1 \pmod{99}$, $(100)^k \equiv 1 \pmod{99}$. Split $N$ into **2-digit blocks from the right** and sum them: $99 \mid N \iff 99 \mid (\text{sum of 2-digit blocks})$. *(Also works via coprime split `9 × 11`!)*
- **`1001 = 7 × 11 × 13` (3-digit alternating block proof):** Since $1000 \equiv -1 \pmod{1001}$, split $N$ into **3-digit blocks from the right** and take their alternating sum $B_0 - B_1 + B_2 - \dots$. That single small number has the exact same divisibility (and remainder!) as $N$ modulo **`7`**, **`11`**, **and `13`**!
  - Example: `148876` $\to$ `876 - 148 = 728`. Check: $728 = 7 \times 104$ (div by `7`!), $728 = 13 \times 56$ (div by `13`!), $728 = 11 \times 66 + 2$ (NOT div by `11`!).

### Family D: Osculator (Seed-Number) Method for Primes (`7, 13, 17, 19, 23, 29, 31`)

**Plain-language intuition:** To test a huge number for divisibility by a prime like `17` or `23`, strip off its last digit $b$, multiply $b$ by a tiny magic integer $k$ (the **osculator**), and add/subtract that from the remaining prefix $a$. Every step shrinks the number by **one digit** until you recognize immediately whether it is a multiple of $p$!

**Exact algebraic proof:** Let $p$ be any prime with $\gcd(10, p) = 1$, and write $N = 10a + b$. Choose an integer $k$ such that:

$$10k \equiv 1 \pmod p$$

Multiply $N$ by $k$:

$$kN = 10ka + kb \equiv a + kb \pmod p$$

Since $\gcd(k, p) = 1$, $p$ divides $kN$ **if and only if** $p$ divides $N$! Therefore:

$$\mathbf{p \mid (10a + b) \iff p \mid (a + kb)}$$

- Positive $k$ gives a **positive osculator** ($a + |k|b$, found from a multiple of $p$ ending in **`9`**, e.g., $10k - 1 = \text{multiple of } p$).
- Negative $k$ gives a **negative osculator** ($a - |k|b$, found from a multiple of $p$ ending in **`1`**, e.g., $10|k| + 1 = \text{multiple of } p$).

| Prime $p$ | Check Multiple of $p$ | Osculator $k$ | Step Rule on $N = 10a + b$ | Verification ($10k - 1$) |
| --- | --- | --- | --- | --- |
| **`7`** | $3 \times 7 = 21$ | **`-2`** | $a - 2b$ | $10(-2) - 1 = -21 = -3(7)$ |
| **`13`** | $3 \times 13 = 39$ | **`+4`** | $a + 4b$ | $10(4) - 1 = 39 = 3(13)$ |
| **`17`** | $3 \times 17 = 51$ | **`-5`** | $a - 5b$ | $10(-5) - 1 = -51 = -3(17)$ |
| **`19`** | $1 \times 19 = 19$ | **`+2`** | $a + 2b$ | $10(2) - 1 = 19 = 1(19)$ |
| **`23`** | $3 \times 23 = 69$ | **`+7`** | $a + 7b$ | $10(7) - 1 = 69 = 3(23)$ |
| **`29`** | $1 \times 29 = 29$ | **`+3`** | $a + 3b$ | $10(3) - 1 = 29 = 1(29)$ |
| **`31`** | $1 \times 31 = 31$ | **`-3`** | $a - 3b$ | $10(-3) - 1 = -31 = -1(31)$ |

> [!WARNING]
> The osculator preserves **divisibility** ($p \mid N \iff p \mid (a + kb)$), **NOT the exact remainder**! (Because $a + kb \equiv kN \pmod p$, the remainder gets multiplied by $k$.) Also, stop as soon as the value is small enough to recognize (for instance, `39` is a fixed point under `+4` for `13`: $3 + 4(9) = 39$!).

### Family E: Composite Coprime Factorization Rule (`6, 12, 18, 24, 36, 72, 88, 99`)

**Theorem:** For any two positive integers $a$ and $b$:

$$(a \mid N \text{ and } b \mid N) \iff \text{LCM}(a, b) \mid N$$

In particular, **$ab \mid N \iff (a \mid N \text{ and } b \mid N)$ ONLY when $\gcd(a, b) = 1$ (coprime factors)!**

> [!CAUTION]
> **Classic Trap — Why `4` and `6` Do NOT Prove Divisibility by `24`!**
> Because $\gcd(4, 6) = 2 \ne 1$, their LCM is $\text{LCM}(4, 6) = \mathbf{12}$, **not** `24`!
> - Counterexample: **`12`** is divisible by both `4` and `6`, yet NOT by `24`.
> - Counterexample: **`36`** and **`60`** are both divisible by `4` and `6`, yet NOT by `24`!
> Always decompose into **coprime** factors (distinct prime powers!):
> - `6` = **`2 × 3`**
> - `12` = **`3 × 4`** *(NOT `2 × 6`!)*
> - `18` = **`2 × 9`** *(NOT `3 × 6`!)*
> - `24` = **`3 × 8`** *(NOT `4 × 6` or `2 × 12`!)*
> - `36` = **`4 × 9`** *(NOT `6 × 6` or `3 × 12`!)*
> - `72` = **`8 × 9`** *(NOT `6 × 12` or `4 × 18`!)*
> - `88` = **`8 × 11`** *(NOT `4 × 22`!)*
> - `99` = **`9 × 11`** *(NOT `3 × 33`!)*

---

## 3. Master Divisibility Rules Table (All 23 Required Divisors)

| Divisor | Exact Rule | Proof / Reason | Common Wrong Split to Avoid |
| --- | --- | --- | --- |
| **`2`** | Last digit even (`0, 2, 4, 6, 8`) | $10 \equiv 0 \pmod 2$ | — |
| **`3`** | Sum of digits divisible by `3` | $10^k \equiv 1 \pmod 3$ | — |
| **`4`** | Last **2** digits divisible by `4` | $100 \equiv 0 \pmod 4$ | Checking only units digit |
| **`5`** | Last digit `0` or `5` | $10 \equiv 0 \pmod 5$ | — |
| **`6`** | Divisible by **`2` AND `3`** | $\gcd(2, 3) = 1$ | — |
| **`7`** | Osculator **`-2`** ($a - 2b$), OR alternating 3-digit blocks | $10(-2) \equiv 1 \pmod 7$; $1000 \equiv -1 \pmod 7$ | Expecting exact remainder from osculator |
| **`8`** | Last **3** digits divisible by `8` | $1000 \equiv 0 \pmod 8$ | Checking `2` and `4` (LCM is `4`!) |
| **`9`** | Sum of digits divisible by `9` | $10^k \equiv 1 \pmod 9$ | Checking `3` twice |
| **`10`** | Last digit `0` | $10 = 2 \times 5$ | — |
| **`11`** | Alternating digit sum (from right) div by `11` | $10^k \equiv (-1)^k \pmod{11}$ | Mixing odd/even count when adding digits |
| **`12`** | Divisible by **`3` AND `4`** | $\gcd(3, 4) = 1$ | Splitting as `2 × 6` (LCM = `6`!) |
| **`13`** | Osculator **`+4`** ($a + 4b$), OR alternating 3-digit blocks | $10(4) \equiv 1 \pmod{13}$; $1000 \equiv -1 \pmod{13}$ | — |
| **`16`** | Last **4** digits divisible by `16` | $10000 \equiv 0 \pmod{16}$ | Splitting as `4 × 4` |
| **`17`** | Osculator **`-5`** ($a - 5b$) | $10(-5) \equiv 1 \pmod{17}$ | Sign flip (`+5` fails!) |
| **`18`** | Divisible by **`2` AND `9`** | $\gcd(2, 9) = 1$ | Splitting as `3 × 6` (LCM = `6`!) |
| **`19`** | Osculator **`+2`** ($a + 2b$) | $10(2) \equiv 1 \pmod{19}$ | — |
| **`24`** | Divisible by **`3` AND `8`** | $\gcd(3, 8) = 1$ | Splitting as `4 × 6` (LCM = `12`!) |
| **`25`** | Last **2** digits `00, 25, 50, 75` | $100 \equiv 0 \pmod{25}$ | Checking `5` twice |
| **`36`** | Divisible by **`4` AND `9`** | $\gcd(4, 9) = 1$ | Splitting as `6 × 6` or `3 × 12` |
| **`72`** | Divisible by **`8` AND `9`** | $\gcd(8, 9) = 1$ | Splitting as `6 × 12` or `4 × 18` |
| **`88`** | Divisible by **`8` AND `11`** | $\gcd(8, 11) = 1$ | Splitting as `4 × 22` (LCM = `44`!) |
| **`99`** | Divisible by **`9` AND `11`**, OR sum of **2-digit blocks** div by `99` | $\gcd(9, 11) = 1$; $100 \equiv 1 \pmod{99}$ | Splitting as `3 × 33` (LCM = `33`!) |
| **`125`** | Last **3** digits multiple of `125` (`000`–`875`) | $1000 \equiv 0 \pmod{125}$ | Checking only last 2 digits |

---

## 4. Fully Worked Examples (Including Missing-Digit MCQs)

### Example 1: Testing Prime Divisibility via Osculators (`7, 13, 17, 19, 23, 29, 31`)

1. **Is `3073` divisible by `7`?** ($k = -2$):
   $307 - 2(3) = 301 \to 30 - 2(1) = 28$. Since $7 \mid 28$, **YES**. *(Check: $3073 = 7 \times 439$.)*
2. **Is `2457` divisible by `13`?** ($k = +4$):
   $245 + 4(7) = 273 \to 27 + 4(3) = 39$. Since $13 \mid 39$, **YES**. *(Check: $2457 = 13 \times 189$.)*
3. **Is `2958` divisible by `17`?** ($k = -5$):
   $295 - 5(8) = 255 \to 25 - 5(5) = 0$. Since $17 \mid 0$, **YES**. *(Check: $2958 = 17 \times 174$.)*
4. **Is `4237` divisible by `19`?** ($k = +2$):
   $423 + 2(7) = 437 \to 43 + 2(7) = 57$. Since $19 \mid 57$, **YES**. *(Check: $4237 = 19 \times 223$.)*
5. **Is `3151` divisible by `23`?** ($k = +7$):
   $315 + 7(1) = 322 \to 32 + 7(2) = 46$. Since $23 \mid 46$, **YES**. *(Check: $3151 = 23 \times 137$.)*
6. **Is `2755` divisible by `29`?** ($k = +3$):
   $275 + 3(5) = 290 \to 29 + 3(0) = 29$. Since $29 \mid 29$, **YES**. *(Check: $2755 = 29 \times 95$.)*
7. **Is `3813` divisible by `31`?** ($k = -3$):
   $381 - 3(3) = 372 \to 37 - 3(2) = 31$. Since $31 \mid 31$, **YES**. *(Check: $3813 = 31 \times 123$.)*

---

### Example 2: Missing-Digit MCQ — Divisible by `72`

**Problem:** If the 9-digit number **`547x8326y`** is divisible by **`72`**, find the value of **`2x + 3y`**.

**Solution:**

1. Split `72 = 8 × 9` ($\gcd(8, 9) = 1$).
2. **Apply rule of `8` FIRST** (pins down $y$ immediately using the last 3 digits `26y`):
   - Test $260 + y$ modulo `8`: $260 = 8 \times 32 + 4$, so we need $4 + y \equiv 0 \pmod 8$.
   - The **only** digit $y \in \{0, \dots, 9\}$ is **`y = 4`** (`264 = 8 × 33`).
3. **Apply rule of `9`** (digit sum):
   $$5 + 4 + 7 + x + 8 + 3 + 2 + 6 + 4 = 39 + x$$
   Next multiple of `9` after `39` is `45` $\implies 39 + x = 45 \implies$ **`x = 6`**.
4. Compute $2x + 3y = 2(6) + 3(4) = 12 + 12 = \mathbf{24}$.

*(Verification: $547683264 \div 72 = 7606712$ exact!)*

---

### Example 3: Missing-Digit MCQ — Divisible by `88`

**Problem:** If the 10-digit number **`6824x7591y`** is divisible by **`88`**, find **`x + y`**.

**Solution:**

1. Split `88 = 8 × 11` ($\gcd(8, 11) = 1$).
2. **Apply rule of `8` FIRST** on last 3 digits `91y`:
   - $910 = 8 \times 113 + 6$, so $6 + y \equiv 0 \pmod 8 \implies$ **`y = 2`** (`912 = 8 × 114`).
3. **Apply rule of `11`** on `6 8 2 4 x 7 5 9 1 2` (alternating from the **right**, `+` on `y = 2`):
   - Odd positions from right (1st, 3rd, 5th, 7th, 9th): $2 + 9 + 7 + 4 + 8 = 30$.
   - Even positions from right (2nd, 4th, 6th, 8th, 10th): $1 + 5 + x + 2 + 6 = 14 + x$.
   - Difference: $30 - (14 + x) = 16 - x$.
   - For $16 - x$ to be a multiple of `11`, the only digit solution is $16 - x = 11 \implies$ **`x = 5`**.
4. Compute $x + y = 5 + 2 = \mathbf{7}$.

*(Verification: $6824575912 \div 88 = 77551999$ exact!)*

---

### Example 4: Missing-Digit MCQ — Divisible by `99` (2-Digit Block Trick!)

**Problem:** If the 8-digit number **`4x73y528`** is divisible by **`99`**, find **`x`** and **`y`**.

**Solution (fast 2-digit block method):**

Split from the right into 2-digit blocks: `4x | 73 | y5 | 28`. Their sum must be divisible by `99`:

$$(40 + x) + 73 + (10y + 5) + 28 = 146 + 10y + x$$

Since $0 \le x, y \le 9$, the range of $146 + 10y + x$ is $[146, \; 245]$. The **only** multiple of `99` in $[146, \; 245]$ is **`198`**!

$$146 + 10y + x = 198 \implies 10y + x = 52 \implies \mathbf{y = 5, \; x = 2}$$

*(Compare how much faster that was than solving two simultaneous equations mod 9 and mod 11! Verification: $42735528 \div 99 = 431672$ exact!)*

*(Bonus contrast: if the blanks sit in the **same** parity, e.g., `4x735y28`, the block sum is $191 + x + y = 198$, which pins down `x + y = 7` uniquely across all eight valid pairs `(0,7), (1,6), (2,5), (3,4), (4,3), (5,2), (6,1), (7,0)`.)*

---

### Example 5: Missing-Digit MCQ — Divisible by `11`

**Problem:** Find the digit **`x`** such that **`73x84915`** is divisible by **`11`**.

**Solution:** Alternating sum from the right (`+` on units digit `5`):

$$(5 + 9 + 8 + 3) - (1 + 4 + x + 7) = 25 - (12 + x) = 13 - x$$

The only digit $x \in \{0, \dots, 9\}$ making $13 - x$ divisible by `11` is $13 - x = 11 \implies \mathbf{x = 2}$.

*(Verification: $73284915 \div 11 = 6662265$ exact, and $5 - 1 + 9 - 4 + 8 - 2 + 3 - 7 = 11$!)*

---

### Example 6: Missing-Digit MCQ — Divisible by `36` (Maximum & Minimum `x + y`)

**Problem:** If **`82x41735y`** is divisible by **`36`**, find the **maximum** and **minimum** possible values of **`x + y`**.

**Solution:**

1. Split `36 = 4 × 9` ($\gcd(4, 9) = 1$).
2. **Rule of `4`** on last 2 digits `5y`: valid digits are **`y = 2`** (`52`) and **`y = 6`** (`56`).
3. **Rule of `9`** (digit sum): $8 + 2 + x + 4 + 1 + 7 + 3 + 5 + y = 30 + x + y$.
   - **Case $y = 2$:** $32 + x$ must be a multiple of `9` $\implies 32 + x = 36 \implies x = 4$. Pair **`(4, 2)`**, $x + y = 6$.
   - **Case $y = 6$:** $36 + x$ must be a multiple of `9` $\implies x = 0$ or $x = 9$. Pairs **`(0, 6)`** ($x + y = 6$) and **`(9, 6)`** ($x + y = 15$).
4. **Result:** Minimum `x + y` = **`6`**, Maximum `x + y` = **`15`**.

---

## 5. Common Mistakes and Misconceptions

1. **Splitting a composite divisor into NON-coprime factors.**
   *Why:* Students see `24 = 4 × 6`, `36 = 6 × 6`, or `72 = 6 × 12` and test both rules independently.
   *Fix:* Always factor into **pairwise coprime** parts (distinct prime powers: `3 × 8`, `4 × 9`, `8 × 9`, `8 × 11`, `9 × 11`).

2. **Treating remainder `0` in unit-digit cyclicity as $u^0 = 1$.**
   *Why:* Writing `2^100 → 100 mod 4 = 0 → 2^0 = 1` gives an odd units digit for an even power — absurd!
   *Fix:* Remainder `0` always maps to the **4th (last)** entry in the cycle (`2^4 → 6`, `3^4 → 1`, `7^4 → 1`, `8^4 → 6`).

3. **Counting odd/even positions from the wrong end without consistency for mod 11.**
   *Why:* Starting alternating `+ - + -` from the left flips the sign for even-length numbers (still fine for divisibility by `11`, **WRONG for finding the exact remainder**!).
   *Fix:* Always start with **`+` at the rightmost (units) digit** so it works for **both** divisibility AND exact remainder!

4. **Using an osculator to read off the remainder.**
   *Why:* Assuming `a - 2b ≡ N (mod 7)`. Actually $a - 2b \equiv -2N \pmod 7$, which only preserves `0 mod 7`!
   *Fix:* Use osculators strictly for **yes/no divisibility** tests; use the `1001` 3-digit alternating block rule when you need the actual remainder mod `7`, `11`, or `13`.

5. **Solving the digit-sum equation (`9`) before the trailing-digits equation (`8` or `4`).**
   *Why:* Starting with `9` leaves two unknowns (`x + y = k`).
   *Fix:* **Always** apply the trailing-digits rule (`4`, `8`, `25`, `125`) **first** to pin down `y` (1 or 2 possibilities), then plug `y` into `9` or `11`!

---

## 6. Exam Notes

### Memorisation Checklist

- [ ] `÷ 5 = ×2 ÷ 10`, `÷ 25 = ×4 ÷ 100`, `÷ 125 = ×8 ÷ 1000`.
- [ ] Unit-digit cycles: `{0,1,5,6}` length `1`; `{4,9}` length `2`; `{2,3,7,8}` length `4` (rem `0` $\to$ 4th term!).
- [ ] Last two digits: `(10t+1)^n → [tn mod 10]1`; `x5^n (n≥2) → 75` iff both `t, n` odd (else `25`); `2^10 ≡ 24`, `24^even ≡ 76`, `76 × 2^k ≡ 2^k (k≥2)`.
- [ ] Coprime splits: `12 = 3×4`, `18 = 2×9`, `24 = 3×8`, `36 = 4×9`, `72 = 8×9`, `88 = 8×11`, `99 = 9×11` (or 2-digit block sum!).
- [ ] Osculators ($10k \equiv 1 \pmod p$): **`7: -2`**, **`13: +4`**, **`17: -5`**, **`19: +2`**, **`23: +7`**, **`29: +3`**, **`31: -3`**.
- [ ] `1001 = 7 × 11 × 13`: alternating 3-digit blocks from the right give exact remainders mod `7, 11, 13`.
- [ ] Missing-digit order: pin `y` using `4/8/25` **first**, then pin `x` using `9/11`!

### Likely Exam Questions and Crisp Answers

1. **Q: Why does divisibility by both `4` and `6` fail to guarantee divisibility by `24`?**
   **A:** Because $\gcd(4, 6) = 2 \ne 1$, so the combined rule only guarantees divisibility by $\text{LCM}(4, 6) = 12$. Counterexamples: `12`, `36`, and `60`. Use coprime factors **`3` and `8`** instead.

2. **Q: Find the units digit of $7^{134} + 2^{100}$.**
   **A:** $134 \bmod 4 = 2 \implies 7^2$ ends in `9`. $100 \bmod 4 = 0 \implies$ take 4th entry of `[2,4,8,6]`, which is `6`. Units digit: $(9 + 6) \bmod 10 = \mathbf{5}$.

3. **Q: Derive the osculator for `17` and test `2958`.**
   **A:** $3 \times 17 = 51 = 10(5) + 1 \implies 10(-5) \equiv 1 \pmod{17}$, so $k = -5$ ($a - 5b$). Test: $295 - 40 = 255 \to 25 - 25 = 0$. Divisible by `17` (**YES**).

4. **Q: If `547x8326y` is divisible by `72`, find `x` and `y`.**
   **A:** `72 = 8 × 9`. Rule of `8` on `26y` forces `y = 4`. Rule of `9` on digit sum `39 + x` forces `x = 6`.

5. **Q: Find the last two digits of $41^{67}$ and $35^{73}$.**
   **A:** $41^{67}$: tens digit is $(4 \times 7) \bmod 10 = 8$, units `1` $\implies$ **`81`**. $35^{73}$: both tens digit `3` and exponent `73` are odd ($n \ge 2$) $\implies$ **`75`**.
