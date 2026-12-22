---
title: "Squares, Square Roots, Cubes, and Cube Roots"
summary: "Master exact reference tables, non-square elimination rules, Vedic squaring and cubing shortcuts, exact root extraction, long division, and fast approximations."
---

# Squares, Square Roots, Cubes, and Cube Roots

## 1. Plain-Language Intuition and Formal Definitions

Squaring and cubing are repeated multiplication of a number by itself; square roots and cube roots reverse that process. In aptitude exams, recognizing a square or cube instantly saves 20–30 seconds inside compound interest, mensuration, algebra, number series, and simplification problems.

For a real number $n$:

- **Square:** $n^2 = n \times n$. Always non-negative ($n^2 \ge 0$).
- **Principal Square Root:** For $x \ge 0$, $\sqrt{x}$ is the **unique non-negative** real number $r \ge 0$ such that $r^2 = x$. (By convention, $\sqrt{25} = 5$, **not** $\pm 5$; only the equation $x^2 = 25$ has two roots $\pm 5$.)
- **Cube:** $n^3 = n \times n \times n$. Preserves the sign of $n$ ($n^3 < 0$ when $n < 0$).
- **Real Cube Root:** For every real number $x$ (positive, zero, or negative), $\sqrt[3]{x}$ is the **unique** real number $r$ such that $r^3 = x$. In particular, $\sqrt[3]{-x} = -\sqrt[3]{x}$.
- **Perfect Square / Perfect Cube:** A non-negative integer of the form $k^2$ (respectively, any integer $k^3$) for some integer $k$.

---

## 2. Essential Reference Tables (Memorise Completely)

### 2.1 Squares from $1^2$ to $30^2$

| $n$ | $n^2$ | $n$ | $n^2$ | $n$ | $n^2$ |
| --- | --- | --- | --- | --- | --- |
| $1$ | $1$ | $11$ | $121$ | $21$ | $441$ |
| $2$ | $4$ | $12$ | $144$ | $22$ | $484$ |
| $3$ | $9$ | $13$ | $169$ | $23$ | $529$ |
| $4$ | $16$ | $14$ | $196$ | $24$ | $576$ |
| $5$ | $25$ | $15$ | $225$ | $25$ | $625$ |
| $6$ | $36$ | $16$ | $256$ | $26$ | $676$ |
| $7$ | $49$ | $17$ | $289$ | $27$ | $729$ |
| $8$ | $64$ | $18$ | $324$ | $28$ | $784$ |
| $9$ | $81$ | $19$ | $361$ | $29$ | $841$ |
| $10$ | $100$ | $20$ | $400$ | $30$ | $900$ |

> [!TIP]
> Notice the mirror symmetry around $25$: for any integer $d$, $(25 + d)^2 - (25 - d)^2 = 100d$. For instance, $26^2 - 24^2 = 676 - 576 = 100$, and $29^2 - 21^2 = 841 - 441 = 400$. Memorising $1^2$–$25^2$ automatically gives you $26^2$–$50^2$ via $(50 - k)^2 = (25 - k)\cdot 100 + k^2$!

### 2.2 Cubes from $1^3$ to $20^3$

| $n$ | $n^3$ | $n$ | $n^3$ | $n$ | $n^3$ | $n$ | $n^3$ |
| --- | --- | --- | --- | --- | --- | --- | --- |
| $1$ | $1$ | $6$ | $216$ | $11$ | $1331$ | $16$ | $4096$ |
| $2$ | $8$ | $7$ | $343$ | $12$ | $1728$ | $17$ | $4913$ |
| $3$ | $27$ | $8$ | $512$ | $13$ | $2197$ | $18$ | $5832$ |
| $4$ | $64$ | $9$ | $729$ | $14$ | $2744$ | $19$ | $6859$ |
| $5$ | $125$ | $10$ | $1000$ | $15$ | $3375$ | $20$ | $8000$ |

---

## 3. Instant Elimination Rules: Perfect Squares and Perfect Cubes

Before wasting time extracting a root, screen out impossible numbers in 1 second.

### 3.1 Last-Digit Patterns

| Units Digit of $n$ | Units Digit of $n^2$ | Units Digit of $n^3$ |
| --- | --- | --- |
| `0` | `0` | `0` |
| `1` | `1` | `1` |
| `2` | `4` | `8` |
| `3` | `9` | `7` |
| `4` | `6` | `4` |
| `5` | `5` | `5` |
| `6` | `6` | `6` |
| `7` | `9` | `3` |
| `8` | `4` | `2` |
| `9` | `1` | `9` |

Key structural facts:

- **Perfect squares can ONLY end in `0, 1, 4, 5, 6, 9`.** A number ending in **`2, 3, 7, or 8`** is **never** a perfect square.
- **Trailing zeros:** A perfect square has an **even** number of trailing zeros (`0`, `2`, `4`, `6`, and so on — e.g., $400$, never $4000$). A perfect cube has a number of trailing zeros divisible by **`3`** (`0`, `3`, `6`, `9`, and so on — e.g., $8000$, never $800$ or $80000$).
- **Perfect cubes can end in ANY digit `0`–`9`**, and the mapping is a **one-to-one bijection**! (Crucial for instant cube roots!)

### 3.2 Stronger Tests to Rule Out Non-Squares

1. **Last two digits of a perfect square:** Because $(50k \pm r)^2 = 2500k^2 \pm 100kr + r^2 \equiv r^2 \pmod{100}$, every perfect square's final two digits must match the final two digits of $r^2$ for some $r \in \{0, 1, 2, \dots, 25\}$. There are **only 22 valid endings**:
   `00, 01, 04, 09, 16, 21, 24, 25, 29, 36, 41, 44, 49, 56, 61, 64, 69, 76, 81, 84, 89, 96`.
2. **Tens-digit parity shortcut:**
   - If a perfect square ends in **`6`**, its tens digit is always **odd** (`1, 3, 5, 7, 9`).
   - If a perfect square ends in **`1`, `4`, or `9`**, its tens digit is always **even** (`0, 2, 4, 6, 8`).
   - If it ends in **`5`**, its tens digit is always **`2`** (and hundreds digit must be `0, 2, or 6`, since $(10a+5)^2 = 100a(a+1)+25$ and $a(a+1)$ ends in `0, 2, or 6`).
   - If it ends in **`0`**, its tens digit must be **`0`**.
3. **Modulo 4 rule (with proof):** Every integer $n$ is either even ($n = 2k \implies n^2 = 4k^2 \equiv 0 \pmod 4$) or odd ($n = 2k+1 \implies n^2 = 4k(k+1)+1 \equiv 1 \pmod 4$). Thus:
   $$n^2 \bmod 4 \in \{0, 1\}$$
   A number leaving remainder **`2` or `3` mod 4** (check its last two digits!) is **never** a perfect square. (Even stronger: an odd square satisfies $n^2 \equiv 1 \pmod 8$, because $k(k+1)$ is always even!)
4. **Digital root / Modulo 9 rule (with proof):** Testing every residue $r \in \{0, 1, 2, 3, 4, 5, 6, 7, 8\}$:
   - $0^2 \equiv 0$, $1^2 \equiv 1$, $2^2 \equiv 4$, $3^2 \equiv 0$, $4^2 \equiv 7$, $5^2 \equiv 7$, $6^2 \equiv 0$, $7^2 \equiv 4$, $8^2 \equiv 1 \pmod 9$.
   - Converting mod 9 residue `0` to digital root `9`: the **digital root of a perfect square can ONLY be `1, 4, 7, or 9`**. Any number with digital root `2, 3, 5, 6, or 8` is **never** a perfect square!
5. **Digital root / Modulo 9 rule for perfect cubes (with proof):** Testing $r^3 \bmod 9$:
   - $0^3, 3^3, 6^3 \equiv 0$; $1^3, 4^3, 7^3 \equiv 1$; $2^3, 5^3, 8^3 \equiv 8 \pmod 9$.
   - Therefore, the **digital root of a perfect cube can ONLY be `1, 8, or 9`**. (Note: for negative cubes, apply this to $|N|$.)

> [!IMPORTANT]
> All five checks above are **necessary** conditions, not **sufficient** ones. For example, `144` passes every test and IS a square ($12^2$), whereas `184` ends in `4`, has even tens digit `8`, is `0 (mod 4)`, and has DR `4` — yet `184` is NOT a perfect square ($13^2 = 169 < 184 < 196 = 14^2$).

---

## 4. Squaring Shortcuts

### 4.1 Numbers Ending in `5` (*Ekadhikena Purvena*)

The Vedic sutra ***Ekadhikena Purvena*** means **"By one more than the previous one."**

**Algebraic proof:** Any number ending in `5` has the form $10a + 5$. Then:

$$(10a + 5)^2 = 100a^2 + 100a + 25 = 100 \cdot a(a + 1) + 25$$

**Rule:** Multiply the prefix $a$ by $a + 1$, and append `25` to the right!

- $65^2$: $6 \times 7 = 42 \implies \mathbf{4225}$.
- $125^2$: $12 \times 13 = 156 \implies \mathbf{15625}$.
- Decimals work identically: $(3.5)^2 \implies 3 \times 4 = 12$, place `.25` $\implies \mathbf{12.25}$.

*(Extension: this also generalizes to **any** two numbers with identical prefix $a$ and units digits summing to $10$: $(10a + u)(10a + (10-u)) = 100a(a+1) + u(10-u)$ — covered in Topic 03!)*

### 4.2 Base Method Near 50, 100, 200, 1000 (*Yavadunam*)

The sutra ***Yavadunam Tavadunikritya Varga cha Yojayet*** states: "Whatever the deficiency (or surplus), lessen (or increase) the number by it, and set down the square of the deficiency (or surplus)."

**Algebraic proof:** Let base $b$ be a convenient round number and let $n = b + d$ (where $d$ is positive for surplus and negative for deficiency):

$$(b + d)^2 = b^2 + 2bd + d^2 = b(b + 2d) + d^2 = b(n + d) + d^2$$

| Base $b$ | Formula `(Left Part) \| (Right Part)` | Digits Reserved for Right Part ($d^2$) |
| --- | --- | --- |
| **$b = 100$** | $(100 + 2d) \mid d^2$ (i.e., $(n + d) \mid d^2$) | **2 digits** (pad with `0` or carry excess left) |
| **$b = 50$** | $(25 + d) \mid d^2$ (since $50(50 + 2d) = 100(25 + d)$) | **2 digits** |
| **$b = 200$** | $2(200 + 2d) \mid d^2$ (i.e., $2(n + d) \mid d^2$) | **2 digits** |
| **$b = 1000$** | $(1000 + 2d) \mid d^2$ (i.e., $(n + d) \mid d^2$) | **3 digits** (because $b = 10^3$!) |
| **General $b = k \cdot 10^m$** | $k(n + d) \mid d^2$ | **$m$ digits** |

**Rule for right part ($d^2$):**
- If $d^2$ has **fewer** digits than $m$, **pad on the left with zeros** (e.g., for $b = 100$, $d = 2 \implies d^2 = 04$, so $102^2 = 10404$).
- If $d^2$ has **more** digits than $m$, **carry the extra leading digits left** and add them to the left part (e.g., $113^2 = (100+26) \mid 169 = 126 \mid 169 = 12769$).

### 4.3 Algebraic Split $(a \pm b)^2$

For an arbitrary 2-digit number not close to `50` or `100` (such as `73`), split into tens and units:

$$73^2 = (70 + 3)^2 = 4900 + 2(70)(3) + 9 = 4900 + 420 + 9 = 5329$$

### 4.4 Duplex Method (*Dwandwa Yoga*) for 2-, 3-, and 4-Digit Numbers

The **Duplex** $D$ of a digit string is the exact sum of matching symmetric terms you get when squaring a polynomial in $10$:

- **1 digit:** $D(a) = a^2$
- **2 digits:** $D(ab) = 2ab$
- **3 digits:** $D(abc) = 2ac + b^2$
- **4 digits:** $D(abcd) = 2ad + 2bc$
- **General $k$ digits:** Pair the outermost digits inward ($2 \times \text{first} \times \text{last}$, plus $2 \times \text{second} \times \text{second-last}$, and so on); if $k$ is odd, add the square of the middle digit.

To square an $n$-digit number $x_1 x_2 \dots x_n$, write down the duplexes of all **growing prefixes** from the left, then all **shrinking suffixes** to the right — there are always **$2n - 1$ groups**! Keep **1 digit per group** from right to left, carrying any extra tens leftward.

**Patterns to remember:**

- **2-digit ($ab$):** $D(a) \mid D(ab) \mid D(b)$ — 3 groups.
- **3-digit ($abc$):** $D(a) \mid D(ab) \mid D(abc) \mid D(bc) \mid D(c)$ — 5 groups.
- **4-digit ($abcd$):** $D(a) \mid D(ab) \mid D(abc) \mid D(abcd) \mid D(bcd) \mid D(cd) \mid D(d)$ — 7 groups.

**Why it works (proof for 3 digits):**

$$(100a + 10b + c)^2 = 10^4(a^2) + 10^3(2ab) + 10^2(2ac + b^2) + 10(2bc) + c^2$$

Each coefficient of $10^j$ is literally one duplex!

---

## 5. Square Root Extraction

### 5.1 Exact Square Root of Perfect Squares (Shortcut Method)

**Works ONLY when the number is guaranteed to be a perfect square** (standard aptitude phrasing: "Find the square root of `4624`").

**Step-by-step algorithm:**

1. Split the number into pairs starting from the **right** (last 2 digits form the right group; everything else forms the **left group**).
2. Look at the **units digit** of the square to get the candidate units digit(s) of the root:
   - Ends in `0` $\to$ **`0`**
   - Ends in `5` $\to$ **`5`**
   - Ends in `1` $\to$ **`1` or `9`**
   - Ends in `4` $\to$ **`2` or `8`**
   - Ends in `6` $\to$ **`4` or `6`**
   - Ends in `9` $\to$ **`3` or `7`**
3. Find the largest integer $m$ such that $m^2 \le \text{left group}$. That $m$ is the prefix (all digits except the units digit) of the root.
4. **Tie-breaker** (when two candidate units digits exist): compute $P = m(m + 1)$ and compare **left group** with $P$:
   - If **left group $\ge m(m + 1)$**, choose the **larger** candidate (`6, 7, 8, 9`).
   - If **left group $< m(m + 1)$**, choose the **smaller** candidate (`1, 2, 3, 4`).

**Algebraic proof of the tie-breaker (zero exceptions for all $m \ge 1$!):**

Remember $(10m + 5)^2 = 100m(m+1) + 25$.
- For any smaller digit $d \in \{1, 2, 3, 4\}$:
  $$(10m + d)^2 \le (10m + 4)^2 = 100m(m+1) - 20m + 16 < 100m(m+1)$$
  for all $m \ge 1$. Dividing by $100$ and taking floor: **left group $< m(m+1)$ strictly!**
- For any larger digit $d \in \{6, 7, 8, 9\}$:
  $$(10m + d)^2 \ge (10m + 6)^2 = 100m(m+1) + 20m + 36 > 100m(m+1)$$
  for all $m \ge 0$. Dividing by $100$ and taking floor: **left group $\ge m(m+1)$ always!**

> [!IMPORTANT]
> Many shortcuts wrongly say "if left group $>$ $m(m+1)$ pick larger" and then call **`1296` ($36^2$)** an exception! Actually, equality **always** picks the larger digit — it also happens for **`256` ($16^2$)**, **`289` ($17^2$)**, and **`676` ($26^2$)**. Memorise the true rule: **`left >= m(m+1)` picks the larger digit**.

### 5.2 Long-Division Method (Non-Perfect Squares and Decimals)

This exact digit-by-digit algorithm works for **any** non-negative number to **any** decimal precision.

**Rules:**
1. Pair digits outward **from the decimal point**: pairs go **right-to-left** for the integer part and **left-to-right** for the fractional part (pad a trailing `0` if needed so every decimal group has 2 digits, e.g., `152.7` becomes `1 | 52 . 70 | 00 | 00`).
2. Find the largest digit $q_1$ with $q_1^2 \le$ first group; subtract $q_1^2$ and bring down the next pair of digits to form the new dividend.
3. **Trial divisor step:** Double the current quotient formed so far to get prefix $P = 2Q$. Find the largest single digit $x \in \{0, 1, \dots, 9\}$ such that:
   $$(10P + x) \times x \le \text{current dividend}$$
   *(Equivalently, write $x$ next to $P$ as the new divisor, multiply that whole number by $x$.)*
4. Write $x$ in the quotient, subtract $(10P + x)x$, bring down the next pair, and repeat!

*(Why it works: $(10Q + x)^2 - (10Q)^2 = 20Qx + x^2 = (10(2Q) + x)x$.)*

### 5.3 Fast Linear Approximation for Non-Perfect Squares

For quick MCQ estimates of $\sqrt{x}$, pick the **closest perfect square** $N$ to $x$, with $r = \sqrt{N}$:

$$\sqrt{x} \approx r + \frac{x - N}{2r}$$

**Derivation:** Write $\sqrt{x} = r + h$. Squaring gives $x = r^2 + 2rh + h^2 = N + 2rh + h^2$. Dropping the tiny $h^2$ term gives $h \approx \frac{x - N}{2r}$.

**Direction of error:** Because $h^2 > 0$ was dropped (equivalently, $f(x) = \sqrt{x}$ is strictly concave, so its tangent line always lies **above** the curve), this formula **always slightly overestimates** the true value of $\sqrt{x}$ (for $x \ne N$).

```plot
x: 9, 25
y: 2.5, 5.5
y = sqrt(x)
y = 4 + (x - 16) / 8
```

Notice how tightly the tangent line at $N = 16$ hugs $y = \sqrt{x}$ near $16$ — and stays strictly above it on both sides!

---

## 6. Cubing Shortcuts

### 6.1 Ratio Method for 2-Digit Numbers

From the binomial expansion:

$$(10a + b)^3 = 10^3(a^3) + 10^2(3a^2b) + 10(3ab^2) + b^3$$

Notice that the four base terms $a^3, \; a^2b, \; ab^2, \; b^3$ form a **geometric progression** with common ratio $r = \frac{b}{a}$! And writing $2a^2b$ and $2ab^2$ directly underneath the middle two terms produces $3a^2b$ and $3ab^2$.

**4-step procedure for $\overline{ab}^3$:**

1. Write Row 1: $a^3 \mid a^2b \mid ab^2 \mid b^3$ (start from $a^3$ and keep multiplying by $\frac{b}{a}$).
2. Write Row 2 directly under the **middle two columns**: double them ($2a^2b$ and $2ab^2$).
3. Add each column vertically: $a^3 \mid 3a^2b \mid 3ab^2 \mid b^3$.
4. Resolve carries right-to-left, keeping **1 digit per column** (except the leftmost column, which keeps all remaining digits).

*(If $a = 1$, e.g., $12^3$, just write powers of $b$: $1, 2, 4, 8$. If $b = 1$, write powers of $a$ backwards. If $a = b$, all four terms are identical: $a^3 \mid a^3 \mid a^3 \mid a^3$!)*

### 6.2 Near-Base Cubing Formula

For numbers very close to $b = 100$ or $1000$, use $(b + d)^3 = b^3 + 3b^2d + 3bd^2 + d^3$ (with signed $d$):

- **Near 100:** $104^3 = 100^3 + 3(100^2)(4) + 3(100)(16) + 64 = 1000000 + 120000 + 4800 + 64 = 1124864$.
- **Below 100:** $97^3 = (100 - 3)^3 = 100^3 - 3(100^2)(3) + 3(100)(9) - 27 = 1000000 - 90000 + 2700 - 27 = 912673$.

---

## 7. Exact Cube Root Extraction

### 7.1 Unit-Digit Lookup Table

| Units Digit of Perfect Cube $N$ | Units Digit of $\sqrt[3]{N}$ | Pattern |
| --- | --- | --- |
| `0` | `0` | Same digit |
| `1` | `1` | Same digit |
| `2` | **`8`** | Mirror pair ($2 \leftrightarrow 8$, sum = 10) |
| `3` | **`7`** | Mirror pair ($3 \leftrightarrow 7$, sum = 10) |
| `4` | `4` | Same digit |
| `5` | `5` | Same digit |
| `6` | `6` | Same digit |
| `7` | **`3`** | Mirror pair ($7 \leftrightarrow 3$, sum = 10) |
| `8` | **`2`** | Mirror pair ($8 \leftrightarrow 2$, sum = 10) |
| `9` | `9` | Same digit |

### 7.2 3-Step Instant Extraction Algorithm

For any **perfect cube** (e.g., up to 9 digits):

1. Read the **last digit** of $N$ and map it via the table above (only `2, 3, 7, 8` flip to `10 - d`; everything else stays identical!).
2. **Drop the last 3 digits** of $N$ completely.
3. Find the largest integer $m$ such that $m^3 \le \text{remaining left group}$.

The answer is simply $10m + u$! (If $N < 0$, take $\sqrt[3]{|N|}$ and prepend a minus sign.)

### 7.3 Why Cube Roots Are Faster Than Square Roots — and When the Trick Fails

- **Why faster:** For square roots, endings `1, 4, 6, 9` each correspond to **two** root digits, forcing an $m(m+1)$ tie-break. For cube roots, $d \mapsto d^3 \bmod 10$ is a **bijection** on $\{0, 1, \dots, 9\}$, so the units digit is **100% uniquely determined** — zero tie-break needed!
- **When it fails:** The shortcut **assumes** $N$ is an exact perfect cube. Feed it a non-perfect cube and it silently outputs a **wrong** integer!
  - Example A: `54875` ends in `5` and left group is `54` ($3^3 = 27 \le 54 < 64 = 4^3$), giving `35`. Check DR: $5+4+8+7+5 = 29 \to 2 \notin \{1, 8, 9\}$ — **not a perfect cube!** (Indeed $35^3 = 42875$.)
  - Example B: `19684` (just $27^3 + 1$) passes the DR check? $1+9+6+8+4 = 28 \to 1 \in \{1, 8, 9\}$! The shortcut spits out `24`, even though $24^3 = 13824 \ne 19684$! When in doubt, verify by checking the exact cube (or checking mod 7/mod 11/last two digits).

---

## 8. Fully Worked Examples

### Example 1: Base Method Squaring (Above/Below 50, 100, 200, 1000)

Evaluate: (a) $108^2$, (b) $93^2$, (c) $47^2$, (d) $56^2$, (e) $207^2$, (f) $994^2$, (g) $113^2$.

- **(a) $108^2$** ($b = 100, d = +8$): $(108 + 8) \mid 8^2 = 116 \mid 64 = \mathbf{11664}$.
- **(b) $93^2$** ($b = 100, d = -7$): $(93 - 7) \mid (-7)^2 = 86 \mid 49 = \mathbf{8649}$.
- **(c) $47^2$** ($b = 50, d = -3$): $(25 - 3) \mid (-3)^2 = 22 \mid 09 = \mathbf{2209}$ *(pad `9` to `09`!)*.
- **(d) $56^2$** ($b = 50, d = +6$): $(25 + 6) \mid 6^2 = 31 \mid 36 = \mathbf{3136}$.
- **(e) $207^2$** ($b = 200, d = +7$): $2(207 + 7) \mid 7^2 = 2(214) \mid 49 = 428 \mid 49 = \mathbf{42849}$.
- **(f) $994^2$** ($b = 1000, d = -6$): $(994 - 6) \mid (-6)^2 = 988 \mid 036 = \mathbf{988036}$ *(pad `36` to 3 digits `036`!)*.
- **(g) $113^2$** ($b = 100, d = +13$): $(113 + 13) \mid 13^2 = 126 \mid 169 = (126 + 1) \mid 69 = \mathbf{12769}$ *(carry `1` left!)*.

---

### Example 2: Duplex Method for 2-, 3-, and 4-Digit Squares

**(a) Compute $67^2$:**

- Groups: $D(6) \mid D(67) \mid D(7) = 6^2 \mid 2(6)(7) \mid 7^2 = 36 \mid 84 \mid 49$.
- Carry right to left (1 digit per slot):
  - `49` $\to$ write **`9`**, carry `4`.
  - `84 + 4 = 88` $\to$ write **`8`**, carry `8`.
  - `36 + 8 = 44` $\to$ write **`44`**.
- **Answer:** **$4489$**.

**(b) Compute $346^2$:**

- Groups:
  - $D(3) = 3^2 = 9$
  - $D(34) = 2(3)(4) = 24$
  - $D(346) = 2(3)(6) + 4^2 = 36 + 16 = 52$
  - $D(46) = 2(4)(6) = 48$
  - $D(6) = 6^2 = 36$
- Layout: $9 \mid 24 \mid 52 \mid 48 \mid 36$.
- Carry right to left:
  - `36` $\to$ **`6`**, carry `3`
  - `48 + 3 = 51` $\to$ **`1`**, carry `5`
  - `52 + 5 = 57` $\to$ **`7`**, carry `5`
  - `24 + 5 = 29` $\to$ **`9`**, carry `2`
  - `9 + 2 = 11` $\to$ **`11`**
- **Answer:** **$119716$**.

**(c) Compute $1234^2$:**

- Groups:
  - $D(1) = 1^2 = 1$
  - $D(12) = 2(1)(2) = 4$
  - $D(123) = 2(1)(3) + 2^2 = 6 + 4 = 10$
  - $D(1234) = 2(1)(4) + 2(2)(3) = 8 + 12 = 20$
  - $D(234) = 2(2)(4) + 3^2 = 16 + 9 = 25$
  - $D(34) = 2(3)(4) = 24$
  - $D(4) = 4^2 = 16$
- Layout: $1 \mid 4 \mid 10 \mid 20 \mid 25 \mid 24 \mid 16$.
- Carry right to left:
  - `16` $\to$ **`6`**, carry `1`
  - `24 + 1 = 25` $\to$ **`5`**, carry `2`
  - `25 + 2 = 27` $\to$ **`7`**, carry `2`
  - `20 + 2 = 22` $\to$ **`2`**, carry `2`
  - `10 + 2 = 12` $\to$ **`2`**, carry `1`
  - `4 + 1 = 5` $\to$ **`5`**, carry `0`
  - `1 + 0 = 1` $\to$ **`1`**
- **Answer:** **$1522756$**.

---

### Example 3: Instant Non-Square Screening

**Problem:** Without computing roots, identify which of `2347`, `5476`, `3146`, `6724`, `9855`, `48000` can immediately be eliminated as non-perfect squares.

- **`2347`:** Ends in `7` $\implies$ **NOT a square**.
- **`3146`:** Ends in `6`, but tens digit is `4` (even — squares ending in `6` must have an odd tens digit!) $\implies$ **NOT a square**.
- **`9855`:** Ends in `5`, but tens digit is `5` (must be `2`!) $\implies$ **NOT a square**.
- **`48000`:** Three trailing zeros (odd count!) $\implies$ **NOT a square**.
- **`5476`:** Ends in `6`, odd tens digit `7`, `76` mod 4 = 0, DR = $5+4+7+6 = 22 \to 4 \in \{1,4,7,9\}$. Passes! (In fact $74^2 = 5476$.)
- **`6724`:** Ends in `4`, even tens digit `2`, `24` mod 4 = 0, DR = $6+7+2+4 = 19 \to 1 \in \{1,4,7,9\}$. Passes! (In fact $82^2 = 6724$.)

---

### Example 4: Exact Square Roots (Including Tie-Break Equality Case!)

Compute the exact square roots of: (a) `1296`, (b) `2916`, (c) `4624`, (d) `15129`, (e) `27889`.

- **(a) $\sqrt{1296}$:** Split `12 | 96`. Ending `6` $\to$ `4` or `6`. Prefix $m = 3$ ($3^2 = 9 \le 12 < 16$). Compute $m(m+1) = 3 \times 4 = 12$. Since **left group `12` $\ge 12$** (equality!), pick larger digit **`6`**. Answer: **`36`**.
- **(b) $\sqrt{2916}$:** Split `29 | 16`. Ending `6` $\to$ `4` or `6`. $m = 5$ ($5^2 = 25 \le 29 < 36$). $5 \times 6 = 30$. Since $29 < 30$, pick smaller digit **`4`**. Answer: **`54`**.
- **(c) $\sqrt{4624}$:** Split `46 | 24`. Ending `4` $\to$ `2` or `8`. $m = 6$ ($6^2 = 36 \le 46 < 49$). $6 \times 7 = 42$. Since $46 \ge 42$, pick larger digit **`8`**. Answer: **`68`**.
- **(d) $\sqrt{15129}$:** Split `151 | 29`. Ending `9` $\to$ `3` or `7`. $m = 12$ ($12^2 = 144 \le 151 < 169$). $12 \times 13 = 156$. Since $151 < 156$, pick smaller digit **`3`**. Answer: **`123`**.
- **(e) $\sqrt{27889}$:** Split `278 | 89`. Ending `9` $\to$ `3` or `7`. $m = 16$ ($16^2 = 256 \le 278 < 289$). $16 \times 17 = 272$. Since $278 \ge 272$, pick larger digit **`7`**. Answer: **`167`**.

---

### Example 5: Long-Division Square Root ($\sqrt{7}$ and $\sqrt{152.7}$)

**(a) Find $\sqrt{7}$ to 3 decimal places.**

Pair digits: `7 . 00 | 00 | 00 | 00`.

| Step | Current Dividend | Doubled Quotient Prefix $P$ | Trial $(10P+x) \times x$ | Remainder | Quotient So Far |
| --- | --- | --- | --- | --- | --- |
| 1 | `7` | — | $2 \times 2 = 4$ | $7 - 4 = 3$ | `2` |
| 2 | `300` | $2(2) = 4$ | $46 \times 6 = 276$ | $300 - 276 = 24$ | `2.6` |
| 3 | `2400` | $2(26) = 52$ | $524 \times 4 = 2096$ | $2400 - 2096 = 304$ | `2.64` |
| 4 | `30400` | $2(264) = 528$ | $5285 \times 5 = 26425$ | $30400 - 26425 = 3975$ | `2.645` |
| 5 | `397500` | $2(2645) = 5290$ | $52907 \times 7 = 370349$ | $27151$ | `2.6457` |

Rounding `2.6457` to 3 decimal places gives **`2.646`**.

**(b) Find $\sqrt{152.7}$ to 2 decimal places.**

Pair outward from the decimal point: `1 | 52 . 70 | 00 | 00`.

| Step | Current Dividend | $P = 2Q$ | Trial $(10P+x) \times x$ | Remainder | Quotient So Far |
| --- | --- | --- | --- | --- | --- |
| 1 | `1` | — | $1 \times 1 = 1$ | `0` | `1` |
| 2 | `52` | $2(1) = 2$ | $22 \times 2 = 44$ | `8` | `12` |
| 3 | `870` | $2(12) = 24$ | $243 \times 3 = 729$ | `141` | `12.3` |
| 4 | `14100` | $2(123) = 246$ | $2465 \times 5 = 12325$ | `1775` | `12.35` |
| 5 | `177500` | $2(1235) = 2470$ | $24707 \times 7 = 172949$ | `4551` | `12.357` |

Rounding `12.357` to 2 decimal places gives **`12.36`**.

---

### Example 6: Fast Linear Approximation of Square Roots

Estimate: (a) $\sqrt{29}$, (b) $\sqrt{150}$, (c) $\sqrt{68}$.

- **(a) $\sqrt{29}$** (nearest square $N = 25, r = 5$):
  $$\sqrt{29} \approx 5 + \frac{29 - 25}{2(5)} = 5 + \frac{4}{10} = \mathbf{5.40}$$
  *(Exact: `5.38516`; overestimate by only `+0.015`!)*
- **(b) $\sqrt{150}$** (nearest square $N = 144, r = 12$):
  $$\sqrt{150} \approx 12 + \frac{150 - 144}{2(12)} = 12 + \frac{6}{24} = \mathbf{12.25}$$
  *(Exact: `12.24745`; overestimate by only `+0.0026`!)*
- **(c) $\sqrt{68}$** (nearest square $N = 64, r = 8$):
  $$\sqrt{68} \approx 8 + \frac{68 - 64}{2(8)} = 8 + \frac{4}{16} = \mathbf{8.25}$$
  *(Exact: `8.24621`; overestimate by only `+0.0038`!)*

---

### Example 7: Cubing 2-Digit Numbers (Ratio Method)

**(a) Compute $23^3$** ($a = 2, b = 3, r = \frac{3}{2}$):

```text
Row 1 (multiply by 3/2):    8  |  12  |  18  |  27
Row 2 (double middle two):     |  24  |  36  |
--------------------------------------------------
Column sums:                8  |  36  |  54  |  27
```

Carry right to left (1 digit per column):
- `27` $\to$ write **`7`**, carry `2`.
- `54 + 2 = 56` $\to$ write **`6`**, carry `5`.
- `36 + 5 = 41` $\to$ write **`1`**, carry `4`.
- `8 + 4 = 12` $\to$ write **`12`**.
- **Answer:** **$12167$**.

**(b) Compute $34^3$** ($a = 3, b = 4, r = \frac{4}{3}$):

```text
Row 1 (multiply by 4/3):   27  |  36  |  48  |  64
Row 2 (double middle two):     |  72  |  96  |
--------------------------------------------------
Column sums:               27  | 108  | 144  |  64
```

Carry right to left:
- `64` $\to$ **`4`**, carry `6`.
- `144 + 6 = 150` $\to$ **`0`**, carry `15`.
- `108 + 15 = 123` $\to$ **`3`**, carry `12`.
- `27 + 12 = 39` $\to$ **`39`**.
- **Answer:** **$39304$**.

**(c) Compute $62^3$** ($a = 6, b = 2, r = \frac{1}{3}$):

```text
Row 1 (multiply by 1/3):  216  |  72  |  24  |   8
Row 2 (double middle two):     | 144  |  48  |
--------------------------------------------------
Column sums:              216  | 216  |  72  |   8
```

Carry right to left:
- `8` $\to$ **`8`**, carry `0`.
- `72` $\to$ **`2`**, carry `7`.
- `216 + 7 = 223` $\to$ **`3`**, carry `22`.
- `216 + 22 = 238` $\to$ **`238`**.
- **Answer:** **$238328$**.

---

### Example 8: Exact Cube Roots (Up to 7 Digits and Negative)

Assuming each number is a perfect cube:

| Problem | Last Digit $\to$ Root Unit | Drop Last 3 Digits | Largest $m$ with $m^3 \le$ Left Group | Exact Cube Root |
| --- | --- | --- | --- | --- |
| $\sqrt[3]{19683}$ | `3` $\to$ **`7`** | `19` | $2^3 = 8 \le 19 < 27 \implies m = 2$ | **`27`** |
| $\sqrt[3]{54872}$ | `2` $\to$ **`8`** | `54` | $3^3 = 27 \le 54 < 64 \implies m = 3$ | **`38`** |
| $\sqrt[3]{175616}$ | `6` $\to$ **`6`** | `175` | $5^3 = 125 \le 175 < 216 \implies m = 5$ | **`56`** |
| $\sqrt[3]{438976}$ | `6` $\to$ **`6`** | `438` | $7^3 = 343 \le 438 < 512 \implies m = 7$ | **`76`** |
| $\sqrt[3]{-912673}$ | `3` $\to$ **`7`** | `912` | $9^3 = 729 \le 912 < 1000 \implies m = 9$ | **`-97`** |
| $\sqrt[3]{1404928}$ | `8` $\to$ **`2`** | `1404` | $11^3 = 1331 \le 1404 < 1728 \implies m = 11$ | **`112`** |

---

## 9. Common Mistakes and Misconceptions

1. **Writing $\sqrt{25} = \pm 5$.**
   *Why:* Students confuse the principal square root symbol $\sqrt{x}$ with solving $x^2 = 25$.
   *Fix:* $\sqrt{x}$ is **always non-negative** ($\sqrt{25} = 5$). Only when solving $x^2 = 25$ do you write $x = \pm \sqrt{25} = \pm 5$.

2. **Treating `1296` as a weird exception in the square-root tie-breaker.**
   *Why:* Textbooks often state "strictly greater than $m(m+1)$" instead of "greater than or equal to."
   *Fix:* Remember **`left >= m(m+1)` picks the larger digit** — works cleanly for `256`, `289`, `676`, `1296`, and every larger square!

3. **Forgetting to pad $d^2$ with zeros in the base method.**
   *Why:* Writing `103^2 = 1069` instead of `10609`, or `994^2 = 98836` instead of `988036`.
   *Fix:* Base $100$ (or $50, 200$) **always reserves 2 digits** on the right; base $1000$ **always reserves 3 digits**.

4. **Doubling the first and last columns in the cubing ratio method.**
   *Why:* Rushing through the 4-column table makes students double all four columns.
   *Fix:* $(a+b)^3 = a^3 + 3a^2b + 3ab^2 + b^3$ — only the **middle two** columns carry coefficient `3`, so double **only** the middle two!

5. **Mis-pairing decimals during long-division square roots.**
   *Why:* Students pair `152.7` right-to-left across the decimal point (`15 | 2.7`) instead of outward from the decimal point.
   *Fix:* Always anchor at the decimal dot: `1 | 52 . 70 | 00`.

6. **Applying the exact cube-root or square-root shortcut to a non-perfect power.**
   *Why:* The shortcut produces a plausible-looking integer even for garbage inputs like `19684`.
   *Fix:* Only trust the shortcut when the problem guarantees a perfect square/cube — otherwise screen with digital root/mod 4 and verify!

---

## 10. Exam Notes

### Memorisation Checklist

- [ ] All squares `1²`–`30²` and all cubes `1³`–`20³`.
- [ ] Impossible square endings: **`2, 3, 7, 8`** (and odd count of trailing zeros).
- [ ] Square digital roots: **`1, 4, 7, 9`** only; mod 4: **`0, 1`** only; ending in `6` $\iff$ **odd** tens digit.
- [ ] Cube digital roots: **`1, 8, 9`** only; trailing zeros must be a multiple of **`3`**.
- [ ] *Ekadhikena*: $(10a+5)^2 = a(a+1) \mid 25$.
- [ ] Base squaring: $b = 100 \to (n+d)\mid d^2$ (2 digits); $b = 50 \to (25+d)\mid d^2$ (2 digits); $b = 200 \to 2(n+d)\mid d^2$ (2 digits); $b = 1000 \to (n+d)\mid d^2$ (3 digits).
- [ ] Duplexes: $D(a)=a^2$, $D(ab)=2ab$, $D(abc)=2ac+b^2$, $D(abcd)=2ad+2bc$.
- [ ] Square root tie-break: compare left group to $m(m+1)$; **`>=` picks larger digit**.
- [ ] Linear approximation: $\sqrt{x} \approx r + \frac{x-N}{2r}$ (always slightly **overestimates**).
- [ ] Cube root unit-digit flips: **`2 ↔ 8`** and **`3 ↔ 7`**; all others (`0, 1, 4, 5, 6, 9`) stay identical.

### Likely Exam Questions and Crisp Answers

1. **Q: Explain why no perfect square can end in `2, 3, 7, or 8`, or leave remainder `2` or `3` when divided by `4`.**
   **A:** Checking $d^2 \bmod 10$ for $d \in \{0, \dots, 9\}$ produces only $\{0, 1, 4, 5, 6, 9\}$. Modulo 4, $(2k)^2 \equiv 0$ and $(2k+1)^2 = 4k(k+1)+1 \equiv 1$, never `2` or `3`.

2. **Q: Find $1006^2$ and $48^2$ mentally using the base method.**
   **A:** $1006^2 = (1006+6) \mid 036 = \mathbf{1012036}$ (3 digits reserved for base 1000). $48^2 = (25-2) \mid 04 = \mathbf{2304}$ (2 digits reserved for base 50).

3. **Q: Compute $346^2$ using the Duplex Method.**
   **A:** $D(3)\mid D(34)\mid D(346)\mid D(46)\mid D(6) = 9\mid 24\mid 52\mid 48\mid 36$, which resolves right-to-left to **`119716`**.

4. **Q: Why is finding the exact cube root of a 6-digit perfect cube faster than finding the exact square root of a 6-digit perfect square?**
   **A:** Cube unit digits form a bijection on `0`–`9` (unique match for every ending, zero ambiguity), whereas square endings `1, 4, 6, 9` each map to two candidate digits requiring an extra $m(m+1)$ tie-break.

5. **Q: Does the approximation $\sqrt{x} \approx \sqrt{N} + \frac{x-N}{2\sqrt{N}}$ overestimate or underestimate $\sqrt{29}$ when $N = 25$?**
   **A:** It **overestimates** ($5.40 > 5.385\ldots$) because squaring $r+h$ gives $N + 2rh + h^2$, and dropping the positive $h^2$ term makes the estimated $h$ slightly larger than the true value.
