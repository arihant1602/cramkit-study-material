---
title: "Addition and Subtraction of Bigger Numbers"
summary: "Master fast mental and low-scratch addition, subtraction, complement methods, mixed-sign chains, and error-checking techniques for timed aptitude tests."
---

# Addition and Subtraction of Bigger Numbers

## 1. Why Mental Speed Matters in Timed Tests

In placement and aptitude examinations, addition and subtraction rarely appear as standalone questions. Instead, they sit inside data interpretation tables, profit-and-loss differences, percentage adjustments, simplification chains, and ratio totals. Spending 25 seconds writing out a vertical column sum for every intermediate step quietly steals minutes from the hardest questions on the paper.

School arithmetic teaches right-to-left column computation because it is easy to teach on paper with minimal memory load. Timed aptitude tests reward three different goals:

1. **Speed:** Fewer carry/borrow stalls and fewer digits written on scratch paper.
2. **Early elimination:** Reading the most significant digits (left-to-right) or the trailing digits (unit digit and last two digits) lets you rule out wrong MCQ options before finishing the full calculation.
3. **Low error rate:** Built-in sanity checks catch silly arithmetic slips in 2–4 seconds instead of costing negative marks.

> [!NOTE]
> Exact question counts and per-question time budgets vary widely across exams and employers. As a general training benchmark, aim to complete a single 4-digit addition or subtraction in under 5–8 seconds and a 4-to-5-term mixed-sign chain in under 15–20 seconds.

> [!WARNING]
> Only the BASTS101 syllabus PDF was available for calibration (no faculty slides or previous question papers). The course references Dr R. S. Aggarwal's *Quantitative Aptitude for Competitive Examinations* and M. Tyra's *Magical Book on Quicker Maths*; specific notation preferences (such as bar-digit notation versus plain complement subtraction) may differ slightly by instructor.

---

## 2. Formal Foundation: Place Value and Algebraic Properties

Every base-10 non-negative integer $N$ with $n + 1$ digits $d_n d_{n-1} \dots d_1 d_0$ represents a polynomial in $10$:

$$N = \sum_{k=0}^{n} d_k \cdot 10^k = d_n \cdot 10^n + d_{n-1} \cdot 10^{n-1} + \dots + d_1 \cdot 10 + d_0$$

Every speed-math technique for addition and subtraction follows from four elementary properties of real numbers:

| Property | Formal Statement | Speed-Math Consequence |
| --- | --- | --- |
| **Commutativity of addition** | $a + b = b + a$ | Reorder terms freely to put compatible numbers next to each other. |
| **Associativity of addition** | $(a + b) + c = a + (b + c)$ | Regroup terms into round hundreds or thousands without changing the sum. |
| **Additive identity** | $a + 0 = a$ | Adding and subtracting the same adjustment ($+k - k$) leaves the value unchanged (compensation). |
| **Subtraction as inverse addition** | $A - B = d \iff B + d = A$ | Subtract by counting forward from $B$ to $A$, or add a complement and drop a power of $10$. |

```mermaid
flowchart TD
    Q["Need to add or subtract large numbers?"] --> T{"What is the expression shape?"}
    T -->|"2 numbers, add"| A1["Left-to-right split or compensate"]
    T -->|"4+ numbers, add"| A2{"Easy round pairs exist?"}
    A2 -->|"Yes"| P["Pair to tens, hundreds, thousands"]
    A2 -->|"No (tall column)"| D["Vedic Dot Method column by column"]
    T -->|"Subtract from 10^k"| N["Nikhilam: all from 9, last from 10"]
    T -->|"Subtract A - B (close or awkward borrows)"| S["Add up from B to A, or compensate"]
    T -->|"Mixed + and - chain"| M["Group signs, or signed digit-wise columns"]
    A1 --> V["Verify: last digit, last 2 digits, mod 9 / mod 11"]
    P --> V
    D --> V
    N --> V
    S --> V
    M --> V
```

---

## 3. Fast Addition Techniques

### 3.1 Left-to-Right Addition

**Intuition:** When you read `4786 + 3549`, you care about the size of the answer immediately—is it around 8,000 or 9,000? Working from left to right gives you the magnitude first, keeps working memory short (one running total instead of remembered digits plus carries), and matches how humans speak numbers ("eight thousand three hundred thirty-five").

**Algorithm (add the second number piece by piece onto the first):**

1. Split the second operand $B$ by place value: $B = B_{\text{th}} + B_{\text{h}} + B_{\text{t}} + B_{\text{u}}$.
2. Update the running total from the largest place down: $A \to A + B_{\text{th}} \to + B_{\text{h}} \to + B_{\text{t}} \to + B_{\text{u}}$.

Equivalently, add **column by column from the left** and adjust the previous partial sum whenever a column hits $10$ or more:

$$4786 + 3549 = (4000+3000) + (700+500) + (80+40) + (6+9)$$

$$= 7000 + 1200 + 120 + 15 = 8200 + 120 + 15 = 8320 + 15 = 8335$$

### 3.2 Column Grouping and Splitting (Breaking into Round Parts)

When both numbers are awkward, split **both** into clean place-value blocks (or thousands-plus-remainder chunks) so your brain handles pairs of two-digit numbers rather than juggling four-digit carries.

For example, $6348 + 2537$:

- Split into hundreds and tail: $(6300 + 2500) + (48 + 37)$
- Add each clean pair: $8800 + 85 = 8885$

Splitting into 2-digit blocks (thousands/hundreds together, tens/units together) often cuts the number of mental steps in half compared with digit-by-digit addition.

### 3.3 Pairing to Make Tens, Hundreds, and Thousands

**Intuition:** Adding `268 + 132` mentally is instant because the tails `68` and `32` complement each other to `100`, turning the pair into `400`.

Scan the list for numbers whose trailing digits sum to $10$, $100$, or $1000$:

| Tail Pair Summing to 10 | Tail Pair Summing to 100 |
| --- | --- |
| $1 + 9 = 10$ | $18 + 82 = 100$, $24 + 76 = 100$, $35 + 65 = 100$ |
| $2 + 8 = 10$ | $27 + 73 = 100$, $32 + 68 = 100$, $37 + 63 = 100$ |
| $3 + 7 = 10$ | $41 + 59 = 100$, $44 + 56 = 100$, $48 + 52 = 100$ |
| $4 + 6 = 10$ | $15 + 85 = 100$, $05 + 95 = 100$, $11 + 89 = 100$ |
| $5 + 5 = 10$ | $29 + 71 = 100$, $38 + 62 = 100$, $46 + 54 = 100$ |

> [!TIP]
> A quick rule for checking whether two 2-digit numbers sum to $100$: **tens digits sum to $9$, units digits sum to $10$** (unless both units digits are $0$, in which case tens digits sum to $10$). For example, in `68` and `32`, $6 + 3 = 9$ and $8 + 2 = 10$.

### 3.4 Balancing and Compensation (Round and Adjust)

**Intuition:** Numbers like `2988`, `1994`, or `5897` are annoying only because they are slightly shy of clean multiples of `100` or `1000`. Borrow a tiny adjustment to round them up, add or subtract the clean numbers, then undo the adjustment.

Formally, for any adjustment $\delta$:

- **Addition:** $A + B = A + (B + \delta) - \delta$ (round one term up by $\delta$, subtract $\delta$ at the end).
- **Transfer (balancing) in addition:** $A + B = (A - \delta) + (B + \delta)$ (shift $\delta$ from one term to the other—the total never changes).
- **Subtraction:** $A - B = A - (B + \delta) + \delta$ (round the subtrahend $B$ up by $\delta$, then **add** $\delta$ back because you subtracted too much!).

Notice the sign rule carefully: in subtraction, rounding $B$ **up** means you took away too much, so you **add** the excess back.

### 3.5 Vedic Dot Method (*Ekadhika* / Tens-Carry Notation)

**Intuition:** In a tall vertical column of 6 or 8 digits (for instance, summing a data table column), the traditional method forces you to hold a running sum like `37`, `45`, `52` in your head—and one distraction loses the whole column. With the **Dot Method**, your running sum **never exceeds 18**! Every time it reaches or passes `10`, you drop a **dot** next to the current digit (recording one carry of `10`) and keep only the units digit.

**Step-by-step algorithm (for each column, moving right to left):**

1. Start with `running = incoming carry` (0 for the units column).
2. Move down (or up) the column, adding each digit $d$ to `running`.
3. Whenever `running >= 10`:
   - Place a dot (`•`) beside that digit.
   - Replace `running` with `running - 10` (just keep the ones digit).
4. After the last digit of the column:
   - Write down the final `running` digit as this column's answer digit.
   - Count the dots in this column; that count is the exact carry into the next column to the left.

**Why it is mathematically exact:** Every dot discards exactly $10$ from the current column ($10 \cdot 10^k = 10^{k+1}$), which equals adding $1$ to the next column to the left. Therefore:

$$\text{Column sum} + \text{carry}_{\text{in}} = 10 \times (\text{number of dots}) + (\text{final single digit})$$

---

## 4. Fast Subtraction Techniques

### 4.1 Left-to-Right Subtraction (with Mental Look-Ahead)

Split the subtrahend $B$ by place value and subtract from left to right, updating your running total:

For $8342 - 2617$:

1. $8342 - 2000 = 6342$
2. $6342 - 600 = 5742$
3. $5742 - 10 = 5732$
4. $5732 - 7 = 5725$

Alternatively, compare each column from left to right and look one column ahead: if the next digit on top is smaller than the bottom digit, reduce the current difference by $1$ and add $10$ to the next top digit mentally. For short differences, subtracting round chunks from left to right is faster and less error-prone.

### 4.2 Subtraction by Adding Up (Counting Forward / Shopkeeper's Method)

**Intuition:** When a shopkeeper gives change for a ₹1000 note on a ₹638 bill, they do not subtract `1000 - 638` with borrows. They count forward from `638`: "`+2` gives `640`, `+60` gives `700`, `+300` gives `1000` — total change `362`."

**Formal justification:** Because $A - B = d \iff B + d = A$, stepping from $B$ to $A$ through friendly landmarks $L_1, L_2, \dots, L_m$ gives:

$$A - B = (L_1 - B) + (L_2 - L_1) + \dots + (A - L_m)$$

All you ever do is **addition**, which is noticeably faster and less mistake-prone than borrowing across zeros.

### 4.3 Complement Method: 9's and 10's Complements (*Nikhilam*)

The Vedic sutra ***Nikhilam Navatashcaramam Dashatah*** translates to **"All from 9 and the last from 10."**

For a $k$-digit positive integer $B$:

- The **9's complement** of $B$ is $\bar{B}_9 = (10^k - 1) - B = \underbrace{99\dots 9}_{k} - B$. Subtract **every** digit of $B$ from $9$ (zero borrows!).
- The **10's complement** of $B$ is $\bar{B}_{10} = 10^k - B = \bar{B}_9 + 1$. Subtract every digit before the last non-zero digit from $9$, and subtract the **last non-zero digit** from $10$ (keeping any trailing zeros as `0`!).

#### Case 1: Subtracting from a Power of 10 ($10^k - B$)

Apply *Nikhilam* directly! First pad $B$ on the left with leading zeros so $B$ has exactly $k$ digits (the number of zeros in $10^k$).

- **No trailing zeros:** $10000 - 3748$: subtract `3, 7, 4` from `9`, and `8` from `10` $\implies 6252$.
- **Leading zero needed:** $10000 - 486 = 10000 - 0486$: subtract `0, 4, 8` from `9`, and `6` from `10` $\implies 9514$.
- **Trailing zeros present:** $10000 - 6080$: keep trailing `0` as `0`, subtract `8` (the **last non-zero digit**) from `10` giving `2`, and subtract `6, 0` from `9` giving `3, 9` $\implies 3920$.

**Proof for trailing zeros:** If $B = m \cdot 10^t$ where $m$ is not divisible by $10$ (so $m$ has $k - t$ digits), then:

$$10^k - m \cdot 10^t = (10^{k-t} - m) \cdot 10^t$$

So *Nikhilam* applies to $m$ (its final digit is the last **non-zero** digit of $B$), followed by $t$ unchanged trailing zeros!

#### Case 2: General Subtraction ($A - B$) Using 10's Complement

**Algebraic derivation:** Let $k$ be the number of digits in the **larger** of $A$ and $B$ (pad the shorter one with leading zeros so both have $k$ digits). Then:

$$A - B = A + (10^k - B) - 10^k = A + \bar{B}_{10} - 10^k$$

Therefore:

1. Compute the $k$-digit 10's complement $\bar{B}_{10} = 10^k - B$ using *Nikhilam*.
2. Add $S = A + \bar{B}_{10}$.
3. Inspect the length of $S$:
   - **If $A \ge B$:** then $S = 10^k + (A - B) \ge 10^k$, so $S$ has a leading carry digit `1` in the $10^k$ place. **Drop that leading `1`** (equivalently subtract $10^k$) to get the exact positive difference $A - B$.
   - **If $A < B$:** then $S = 10^k - (B - A) < 10^k$, so there is **no** leading carry `1`. The magnitude $B - A$ equals $10^k - S$, which is simply the **10's complement of $S$** with a minus sign: $A - B = -\bar{S}_{10}$.

> [!NOTE]
> Why also learn **9's complement**? Using $\bar{B}_9 = (10^k - 1) - B$, we have $A - B = A + \bar{B}_9 - (10^k - 1)$. So when $A \ge B$, dropping the leading `1` leaves you short by $1$, which you fix with an **end-around carry** (add `1` to the units digit). In mental math, 10's complement directly avoids that extra step.

#### Brief Note on Vinculum (Bar Digits)

In Vedic arithmetic, writing a digit with a bar over it means a negative digit—for instance, $\bar{2} = -2$, so $10 - 2 = 8$ can be written as $1\bar{2}$. Subtracting digit by digit directly yields bar digits (e.g., $73 - 48$: tens $7-4=3$, units $3-8=-5=\bar{5}$, giving $3\bar{5} = 30 - 5 = 25$). De-vinculating simply replaces each bar digit block with its *Nikhilam* complement while reducing the preceding positive digit by $1$. This completely eliminates borrowing during multi-column subtraction.

---

## 5. Mixed-Sign Chain Expressions

Expressions like $7843 - 4569 + 3217 - 2894 + 1528$ appear constantly in simplification questions. You have three reliable strategies:

### Method A: Separate Positives and Negatives

Group all `+` terms into $P$, all `-` terms into $N$, then compute $P - N$ once. This reduces four alternating operations to two pure additions and one subtraction.

### Method B: Digit-Wise Signed Column Method

Process each place value independently with signs attached, then combine the signed column totals from left to right.

For example, if the thousands, hundreds, tens, and units signed sums are $+5, +2, -8, +5$:

$$5(1000) + 2(100) + (-8)(10) + 5(1) = 5200 - 80 + 5 = 5125$$

No borrowing ever crosses columns until the final clean 2-step resolution!

### Method C: MCQ Tail Elimination

If options are `5125, 5135, 5129, 5145`:

- Check the **units digit** first (eliminates `5129`).
- Check the **last two digits** (mod 100): $43 - 69 + 17 - 94 + 28 = -75 \equiv 25 \pmod{100}$. That immediately leaves only `5125`!

> [!CAUTION]
> Never stop at the unit digit alone when two or more MCQ options share the same final digit. Always check either the last two digits, the magnitude (via left-to-right rounding), or mod 9 / mod 11 before locking your answer.

---

## 6. Rapid Verification and Error-Checking Tricks

Never trust a rushed speed-math calculation blindly when a 3-second check can catch careless slips.

### 6.1 Unit-Digit Check (Mod 10)

Compute only the units digits of every term with their signs and take the last digit (adding 10 if negative). If it disagrees with your answer's units digit, your answer is guaranteed wrong.

### 6.2 Last-Two-Digits Check (Mod 100)

Same idea using the final two digits of every term. If the running result is negative, add $100$ (or a multiple of $100$) to wrap it into $00$–$99$. This catches 99% of random errors.

### 6.3 Digital Root / Casting Out Nines (Mod 9)

**Formal proof:** Since $10 \equiv 1 \pmod 9$, raising both sides to any power $k \ge 0$ gives $10^k \equiv 1 \pmod 9$. Therefore, for any non-negative integer $N = \sum_{k=0}^{n} d_k \cdot 10^k$:

$$N \equiv \sum_{k=0}^{n} d_k \pmod 9$$

Repeating the digit sum until a single digit remains gives the **digital root** $\text{DR}(N)$:

- $\text{DR}(0) = 0$.
- For $N > 0$: $\text{DR}(N) = 9$ if $9 \mid N$, otherwise $N \bmod 9$.
- Shortcut ("casting out nines"): while summing digits, **cross out every `9` and every group of digits adding to `9`** (like `4+5`, `2+7`, `3+6`) because they contribute $0 \pmod 9$.

Because congruence modulo $9$ preserves addition and subtraction:

$$\text{DR}(A \pm B) \equiv \text{DR}(A) \pm \text{DR}(B) \pmod 9$$

(If $\text{DR}(A) - \text{DR}(B) < 0$, add $9$ before matching!)

**Limitations of Casting Out Nines (MUST KNOW):**

A matching digital root is a **necessary** condition, never a **sufficient** condition. It **cannot** detect:

1. **Digit transpositions** (swapping two digits, e.g., writing `8353` instead of `8335`), because digit order does not change the digit sum.
2. **Errors that are multiples of $9$** (e.g., off by `9`, `90`, `900`, or `99` — writing `9235` instead of `8335` differs by `900`, and both have digital root `1`).
3. **Inserted or omitted `0`s or `9`s** (e.g., `83035` or `83935` both still have digital root `1`).
4. **Two compensating errors** whose net difference is divisible by $9$ (e.g., $+5$ in one column and $+4$ in another).

### 6.4 Casting Out Elevens (Mod 11) — Fixing the Transposition Blind Spot

**Formal proof:** Since $10 \equiv -1 \pmod{11}$, we have $10^k \equiv (-1)^k \pmod{11}$. So starting from the **rightmost (units) digit** with alternating signs $+, -, +, -, \dots$:

$$N \equiv (d_0 - d_1 + d_2 - d_3 + \dots) \pmod{11}$$

Swapping two **adjacent** digits $d_i$ and $d_{i+1}$ flips the error by $\pm 9(d_i - d_{i+1})$, which is divisible by $11$ **only if** $d_i = d_{i+1}$! So mod 11 catches every adjacent transposition (and catches `8335` vs `8353`, and even `8335` vs `9235`!).

---

## 7. Method Comparison Table

| Method | Best Situation | Scratch Work Needed | Typical Pitfall |
| --- | --- | --- | --- |
| **Left-to-right addition** | Two 3-to-5-digit numbers; mental estimation | None | Forgetting to push a carry back into the already-formed higher digit |
| **Column grouping / splitting** | Two awkward multi-digit numbers | Minimal | Misaligning place values (mixing hundreds with tens) |
| **Pairing friendly numbers** | 4–8 numbers containing complements to 10/100/1000 | Minimal (cross off used terms) | Counting a term twice or skipping an unpaired term |
| **Balancing / compensation** | Operands near round numbers (ending in `97`, `88`, or `04`) | None | Reversing adjustment sign in subtraction (must **add** back when rounding $B$ up) |
| **Vedic Dot Method** | Tall column of 5+ multi-digit numbers | Dots only | Miscounting dots or forgetting to add incoming carry before the first digit |
| **Adding up (counting forward)** | Subtraction across zeros or awkward borrows | Tiny bridge steps | Adding the landmark instead of the jump sizes |
| ***Nikhilam* (10's complement)** | $10^k - B$, or multi-borrow $A - B$ | Complement written inline | Subtracting trailing zeros from 10; forgetting to zero-pad shorter $B$; forgetting minus sign when no carry |
| **Digit-wise signed columns** | Mixed-sign chains of 4–6 terms | One line of signed totals | Dropping a minus sign on one digit inside a negative term |
| **Mod 9 / Mod 11 check** | Quick post-calculation audit | None | Assuming a mod 9 match guarantees correctness (misses transpositions and multiples of 9!) |

---

## 8. Fully Worked Examples

### Example 1: Left-to-Right Addition with Mod 9 Check

**Problem:** Evaluate $4786 + 3549$.

**Solution (adding place values of `3549` onto `4786`):**

1. Add thousands: $4786 + 3000 = 7786$.
2. Add hundreds: $7786 + 500 = 8286$.
3. Add tens: $8286 + 40 = 8326$.
4. Add units: $8326 + 9 = 8335$.

*(Equivalent column-by-column view: $7000 + 1200 + 120 + 15 = 8200 + 120 + 15 = 8335$.)*

**Digital-root check:**

- $\text{DR}(4786)$: $4+7+8+6 = 25 \implies 2+5 = 7$.
- $\text{DR}(3549)$: cast out `9` and `5+4`, leaving `3` $\implies 3$.
- Sum of DRs: $7 + 3 = 10 \implies 1$.
- $\text{DR}(8335)$: $8+3+3+5 = 19 \implies 1+9 = 10 \implies 1$. Match!

**Answer:** **$8335$**.

---

### Example 2: Pairing Friendly Numbers

**Problem:** Evaluate $268 + 437 + 132 + 563 + 295 + 105$.

**Solution:**

Notice the exact hundred/thousand pairs (remember: tens sum to 9, units sum to 10):

- $268 + 132 = (200+100) + (68+32) = 300 + 100 = 400$
- $437 + 563 = (400+500) + (37+63) = 900 + 100 = 1000$
- $295 + 105 = (200+100) + (95+05) = 300 + 100 = 400$

Add the clean totals: $400 + 1000 + 400 = 1800$.

**Answer:** **$1800$**.

---

### Example 3: Balancing and Compensation (Addition and Subtraction)

**Problem (a):** Evaluate $5897 + 2988 + 1994$.

**Solution (a):**

Round each term up to the nearest clean hundred/thousand and track the excess added:

- $5897 = 5900 - 3$ (added $+3$)
- $2988 = 3000 - 12$ (added $+12$)
- $1994 = 2000 - 6$ (added $+6$)

Add rounded numbers: $5900 + 3000 + 2000 = 10900$.
Subtract total excess: $3 + 12 + 6 = 21$.
Result: $10900 - 21 = 10879$.

**Problem (b):** Evaluate $8423 - 3987$.

**Solution (b):**

Round $3987$ up to $4000$ (an extra $13$ was subtracted). Compensate by **adding** $13$ back:

$$8423 - 3987 = 8423 - 4000 + 13 = 4423 + 13 = 4436$$

**Answers:** **(a) $10879$**, **(b) $4436$**.

---

### Example 4: Vedic Dot Method on a 6-Number Column

**Problem:** Find the sum of `4876`, `7593`, `6489`, `8957`, `3768`, and `5684`.

**Setup (moving top to bottom in each column, right to left; `•` marks each time running total hits $\ge 10$):**

- **Units column** `[6, 3, 9, 7, 8, 4]`, incoming carry $= 0$:
  - $0 + 6 = 6$
  - $6 + 3 = 9$
  - $9 + 9 = 18 \to$ write dot `•`, keep $8$
  - $8 + 7 = 15 \to$ write dot `•`, keep $5$
  - $5 + 8 = 13 \to$ write dot `•`, keep $3$
  - $3 + 4 = 7$
  - **Result:** Write **`7`**, dots $= 3 \implies$ carry $3$ to tens. *(Check: $6+3+9+7+8+4 = 37$.)*

- **Tens column** `[7, 9, 8, 5, 6, 8]`, incoming carry $= 3$:
  - $3 + 7 = 10 \to$ `•`, keep $0$
  - $0 + 9 = 9$
  - $9 + 8 = 17 \to$ `•`, keep $7$
  - $7 + 5 = 12 \to$ `•`, keep $2$
  - $2 + 6 = 8$
  - $8 + 8 = 16 \to$ `•`, keep $6$
  - **Result:** Write **`6`**, dots $= 4 \implies$ carry $4$ to hundreds. *(Check: $3 + 43 = 46$.)*

- **Hundreds column** `[8, 5, 4, 9, 7, 6]`, incoming carry $= 4$:
  - $4 + 8 = 12 \to$ `•`, keep $2$
  - $2 + 5 = 7$
  - $7 + 4 = 11 \to$ `•`, keep $1$
  - $1 + 9 = 10 \to$ `•`, keep $0$
  - $0 + 7 = 7$
  - $7 + 6 = 13 \to$ `•`, keep $3$
  - **Result:** Write **`3`**, dots $= 4 \implies$ carry $4$ to thousands. *(Check: $4 + 39 = 43$.)*

- **Thousands column** `[4, 7, 6, 8, 3, 5]`, incoming carry $= 4$:
  - $4 + 4 = 8$
  - $8 + 7 = 15 \to$ `•`, keep $5$
  - $5 + 6 = 11 \to$ `•`, keep $1$
  - $1 + 8 = 9$
  - $9 + 3 = 12 \to$ `•`, keep $2$
  - $2 + 5 = 7$
  - **Result:** Write **`7`**, dots $= 3 \implies$ final leading carry **`3`**. *(Check: $4 + 33 = 37$.)*

Reading leftmost carry and column digits together: **`37367`**.

**Answer:** **$37367$**.

---

### Example 5: *Nikhilam* Subtraction from Powers of 10 (Including Trailing Zeros)

**Problem:** Evaluate (a) $100000 - 37486$, (b) $100000 - 46200$, and (c) $10000 - 6080$.

**Solutions:**

- **(a) $100000 - 37486$** (5 zeros, 5 digits, no trailing zeros):
  - Digits `3, 7, 4, 8` from $9$: `6, 2, 5, 1`.
  - Last digit `6` from $10$: `4`.
  - Result: **`62514`**.

- **(b) $100000 - 46200$** (5 zeros, 5 digits, two trailing zeros):
  - Keep trailing `00` unchanged.
  - Last non-zero digit `2` from $10$: `8`.
  - Preceding digits `4, 6` from $9$: `5, 3`.
  - Result: **`53800`**.

- **(c) $10000 - 6080$** (4 zeros, 4 digits, one trailing zero):
  - Keep trailing `0` unchanged.
  - Last non-zero digit `8` from $10$: `2`.
  - Preceding digits `6, 0` from $9$: `3, 9`.
  - Result: **`3920`**.

**Answers:** **(a) $62514$**, **(b) $53800$**, **(c) $3920$**.

---

### Example 6: General 10's Complement Subtraction (Equal, Unequal, and Negative Cases)

**Problem:** Compute (a) $7342 - 4869$, (b) $52041 - 6875$, and (c) $3428 - 5913$ using 10's complement.

**Solution (a): $7342 - 4869$ ($A \ge B$, equal length $k = 4$)**

1. 10's complement of `4869`: $(9-4)(9-8)(9-6)(10-9) = 5131$.
2. Add: $7342 + 5131 = 12473$.
3. Carry `1` appears in the $10^4$ position $\implies$ drop it: **`2473`**.

**Solution (b): $52041 - 6875$ ($A \ge B$, unequal length $\implies$ pad to $k = 5$)**

1. Pad `6875` to **`06875`** (critical step!).
2. 10's complement of `06875`: $(9-0)(9-6)(9-8)(9-7)(10-5) = 93125$.
3. Add: $52041 + 93125 = 145166$.
4. Drop the leading carry `1`: **`45166`**.

**Solution (c): $3428 - 5913$ ($A < B$, equal length $k = 4$)**

1. 10's complement of `5913`: $(9-5)(9-9)(9-1)(10-3) = 4087$.
2. Add: $3428 + 4087 = 7515$.
3. **No** carry `1` appears (still 4 digits)! So the answer is negative, and its magnitude is the 10's complement of `7515`:
   $$(9-7)(9-5)(9-1)(10-5) = 2485$$
4. Attach the minus sign: **`-2485`**.

**Answers:** **(a) $2473$**, **(b) $45166$**, **(c) $-2485$**.

---

### Example 7: Subtraction by Adding Up (Across a Zero)

**Problem:** Evaluate $8304 - 5678$.

**Solution (jump from `5678` to `8304` using friendly milestones):**

1. $5678 + \mathbf{22} = 5700$
2. $5700 + \mathbf{300} = 6000$
3. $6000 + \mathbf{2304} = 8304$

Sum the jumps: $22 + 300 + 2304 = 2626$.

*(Quick check: $5678 + 2626 = 8304$.)*

**Answer:** **$2626$**.

---

### Example 8: Mixed-Sign Chain + Digit-Wise Signed Column + Catching a Transposition Error

**Problem (a):** Evaluate $7843 - 4569 + 3217 - 2894 + 1528$.

**Method A (Group signs):**

- Positives: $7843 + 3217 + 1528 = 11060 + 1528 = 12588$.
- Negatives: $4569 + 2894 = 7463$.
- Difference: $12588 - 7463 = 5125$.

**Method B (Digit-wise signed columns):**

| Place | Signed Digits | Column Total |
| --- | --- | --- |
| Thousands | $+7 - 4 + 3 - 2 + 1$ | $+5$ |
| Hundreds | $+8 - 5 + 2 - 8 + 5$ | $+2$ |
| Tens | $+4 - 6 + 1 - 9 + 2$ | $-8$ |
| Units | $+3 - 9 + 7 - 4 + 8$ | $+5$ |

Combine left to right:

$$5000 + 200 - 80 + 5 = 5200 - 80 + 5 = 5125$$

**Verification:**

- Last two digits: $43 - 69 + 17 - 94 + 28 = -75$; add $100 \implies \mathbf{25}$ (matches `5125`).
- Mod 9: $(4 - 6 + 4 - 5 + 7) = 4 \pmod 9$; and $5+1+2+5 = 13 \equiv 4 \pmod 9$. Match!

**Problem (b) — Why Mod 9 Alone Fails:** Suppose a student added $4786 + 3549$ and accidentally wrote **`8353`** (transposing the last two digits of the true answer `8335`). Show what mod 9 and mod 11 report.

- **Mod 9:** Inputs give $(7 + 3) \equiv 1 \pmod 9$. Wrong answer `8353` has $8+3+5+3 = 19 \equiv 1 \pmod 9$ — **false pass!** (Similarly, `9235`, off by $+900$, also passes mod 9 with $1$!)
- **Mod 11** (alternating from the right, $+d_0 - d_1 + d_2 - d_3$):
  - $4786 \equiv 6 - 8 + 7 - 4 = 1 \pmod{11}$.
  - $3549 \equiv 9 - 4 + 5 - 3 = 7 \pmod{11}$.
  - Expected sum mod 11: $1 + 7 = \mathbf{8} \pmod{11}$.
  - True answer `8335`: $5 - 3 + 3 - 8 = -3 \equiv \mathbf{8} \pmod{11}$. Pass!
  - Wrong answer `8353`: $3 - 5 + 3 - 8 = -7 \equiv \mathbf{4} \pmod{11} \ne 8$. **Error caught immediately!**
  - Wrong answer `9235`: $5 - 3 + 2 - 9 = -5 \equiv \mathbf{6} \pmod{11} \ne 8$. **Error caught immediately!**

---

## 9. Timed-Test Practice Set (with Complete Step-by-Step Solutions)

Attempt all six problems before looking at the solutions. Record your time against each target.

1. **(Target: 6 sec)** $6847 + 9586 + 3153$
2. **(Target: 5 sec)** $1000000 - 482730$
3. **(Target: 6 sec)** $9412 - 5867$
4. **(Target: 15 sec)** $8456 - 2918 + 3745 - 4629$
5. **(Target: 8 sec)** $14825 + 6994 - 3988$
6. **(Target: 20 sec)** Sum the column: $5678 + 8432 + 7915 + 6384 + 9249$

### Step-by-Step Solutions

1. **Pairing:** Spot `6847 + 3153` ($47 + 53 = 100$ and $68 + 31 = 99$, so total is $10000$!).
   Then $10000 + 9586 = \mathbf{19586}$.

2. ***Nikhilam* with trailing zero:** Keep trailing `0` as `0`. Subtract last non-zero digit `3` from $10$ (`7`). Subtract `4, 8, 2, 7` from $9$ (`5, 1, 7, 2`).
   Result: **`517270`**. *(Check: $517270 + 482730 = 1000000$.)*

3. **Adding up:**
   - $5867 + \mathbf{33} = 5900$
   - $5900 + \mathbf{100} = 6000$
   - $6000 + \mathbf{3412} = 9412$
   Sum the jumps: $33 + 100 + 3412 = \mathbf{3545}$.

4. **Digit-wise signed columns** (or group positives/negatives: $12201 - 7547 = 4654$):
   - Thousands: $8 - 2 + 3 - 4 = +5$
   - Hundreds: $4 - 9 + 7 - 6 = -4$
   - Tens: $5 - 1 + 4 - 2 = +6$
   - Units: $6 - 8 + 5 - 9 = -6$
   Combine: $5000 - 400 + 60 - 6 = 4600 + 54 = \mathbf{4654}$.

5. **Compensation:** Replace $+6994$ with $+7000 - 6$, and $-3988$ with $-4000 + 12$.
   $$14825 + 7000 - 4000 + (-6 + 12) = 17825 + 6 = \mathbf{17831}$$

6. **Vedic Dot Method** (top to bottom):
   - **Units** `[8, 2, 5, 4, 9]`, carry in `0`: $8 \to 10(\bullet,0) \to 5 \to 9 \to 18(\bullet,8)$. Write **`8`**, carry **`2`**.
   - **Tens** `[7, 3, 1, 8, 4]`, carry in `2`: $9 \to 12(\bullet,2) \to 3 \to 11(\bullet,1) \to 5$. Write **`5`**, carry **`2`**.
   - **Hundreds** `[6, 4, 9, 3, 2]`, carry in `2`: $8 \to 12(\bullet,2) \to 11(\bullet,1) \to 4 \to 6$. Write **`6`**, carry **`2`**.
   - **Thousands** `[5, 8, 7, 6, 9]`, carry in `2`: $7 \to 15(\bullet,5) \to 12(\bullet,2) \to 8 \to 17(\bullet,7)$. Write **`7`**, final carry **`3`**.
   Result: **`37658`**. *(Check sum of columns: units `28`, tens `23`, hundreds `24`, thousands `35`.)*

---

## 10. Common Mistakes and Misconceptions

1. **Subtracting trailing zeros from 10 in *Nikhilam*.**
   *Why it happens:* Students recite "last from 10" mechanically without noticing trailing zeros. Writing `10 - 0 = 10` creates an invalid digit and breaks the rule.
   *Fix:* Preserve all trailing zeros as `0`, and apply "from 10" to the **rightmost non-zero digit**.

2. **Forgetting to zero-pad the subtrahend in 10's complement subtraction.**
   *Why it happens:* Computing the complement of `6875` as `3125` (4 digits) instead of `93125` (5 digits) when subtracting from `52041` drops a `9` in the ten-thousands place and destroys the answer.
   *Fix:* Always match both numbers to the same digit count $k$ using leading zeros **before** complementing.

3. **Wrong sign when compensating in subtraction.**
   *Why it happens:* In $8423 - 3987$, rounding `3987` up to `4000` makes students think "I added 13, so subtract 13." That works for **addition**, not **subtraction**—here you subtracted $13$ *extra*.
   *Fix:* Say aloud: "I took away 13 too much, so give 13 back (`+13`)."

4. **Over-relying on casting out nines.**
   *Why it happens:* Digital-root checks feel magical and quick, so students treat a match as 100% proof.
   *Fix:* Remember mod 9 misses transpositions (`35` vs `53`), multiples of `9` (`9, 90, 900`), and extra `0`s/`9`s. Combine it with magnitude rounding or mod 11 when stakes are high.

5. **Miscounting carry dots in the Vedic Dot Method.**
   *Why it happens:* Placing vague dots between rows makes it hard to tell which column a dot belongs to.
   *Fix:* Put a crisp dot strictly to the top-right of the digit that pushed the sum to `10` or higher, and verify that you subtracted `10` (not kept the whole teens sum) immediately after placing the dot.

6. **Leaving a negative residue when checking units/last-two digits.**
   *Why it happens:* In a chain with tails like `43 - 69`, getting `-26` confuses students into hunting for `26`.
   *Fix:* `-26` modulo $100$ is $100 - 26 = \mathbf{74}$, not `26`!

---

## 11. Exam Notes

### Memorisation Checklist

- [ ] Two 2-digit numbers sum to $100$ iff tens sum to $9$ and units sum to $10$ (unless both end in `0`).
- [ ] Compensation: $A + (B + \delta) - \delta$ for addition; $A - (B + \delta) + \delta$ for subtraction.
- [ ] Dot method invariant: `column sum + carry in = 10 × (dot count) + (final digit)`.
- [ ] *Nikhilam*: "All from 9, last **non-zero** from 10" (keep trailing zeros unchanged).
- [ ] General 10's complement for $k$-digit padded $A, B$: compute $S = A + (10^k - B)$. Carry `1` present $\implies$ drop leading `1`; no carry `1` $\implies$ answer is $-(10^k - S)$.
- [ ] Digital root (mod 9): sum of digits ($10^k \equiv 1 \pmod 9$). Misses transpositions, multiples of `9`, extra/missing `0` or `9`.
- [ ] Mod 11 check: alternating sum from the **right** ($+d_0 - d_1 + d_2 - \dots$). Catches adjacent digit transpositions.

### Likely Exam Questions and Crisp Answers

1. **Q: State the exact rule for the Vedic sutra *Nikhilam Navatashcaramam Dashatah* and evaluate $10000 - 4560$.**
   **A:** "All from 9 and the last (non-zero digit) from 10." Preserve the trailing `0`, take $10 - 6 = 4$, $9 - 5 = 4$, $9 - 4 = 5$. Answer: **`5440`**.

2. **Q: Why does $A - B = A + \bar{B}_{10} - 10^k$ produce a negative answer when there is no leading carry `1`?**
   **A:** No carry means $A + (10^k - B) < 10^k$, which rearranges to $A < B$. Its value is $S - 10^k = -(10^k - S) = -\bar{S}_{10}$.

3. **Q: What happens if you subtract `6875` from `52041` using 10's complement without zero-padding `6875`?**
   **A:** You compute $52041 + (10^4 - 6875) - 10^4$, which shifts the subtracted term wrong if you misread the carry digit (`52041 + 3125 = 55166`, off by $10^4$ because you must subtract $10^4$ and not drop a leading `1` from the $10^5$ place). Zero-padding to `06875` keeps $k = 5$ consistent.

4. **Q: Prove why casting out nines works, and state two errors it cannot detect.**
   **A:** Since $10 \equiv 1 \pmod 9$, $10^k \equiv 1 \pmod 9$, so $N = \sum d_k 10^k \equiv \sum d_k \pmod 9$. It cannot detect digit transpositions (e.g., `8335` vs `8353`) or errors that are multiples of `9` (e.g., `8335` vs `9235`).

5. **Q: Which fast check immediately catches an adjacent digit transposition like `3748` vs `3784`?**
   **A:** Casting out elevens (mod 11): `3748` gives $8 - 4 + 7 - 3 = 8$, while `3784` gives $4 - 8 + 7 - 3 = 0 \ne 8$.

6. **Q: In the Vedic Dot Method, what is the maximum value your running mental sum ever reaches?**
   **A:** `18` (when the kept digit is `9` and the next digit added is `9`), so you never have to mentally store a multi-tens running column total.
