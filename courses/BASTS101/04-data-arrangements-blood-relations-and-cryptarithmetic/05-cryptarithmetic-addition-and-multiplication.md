---
title: "Cryptarithmetic: Addition and Multiplication"
summary: "Master cryptarithmetic rules, carry bounds, mod-9/mod-10/parity deductions, 3 Python-verified unique addition puzzles, and 3 unique multiplication puzzles with step-by-step derivations."
---

# Cryptarithmetic: Addition and Multiplication

## 1. Rules of Cryptarithmetic

A **cryptarithmetic** puzzle replaces digits with letters inside an arithmetic equation. You must recover the unique digit assignment.

- **One-to-one mapping:** Each distinct letter represents a **distinct single digit (`0`–`9`)**.
  - Same letter = same digit everywhere.
  - Different letters = **different** digits (never reuse a digit!).

- **No leading zeros:** The leftmost letter of **every** multi-digit word (operand or result) is **strictly $\ge 1$**.

- **Maximum distinct letters:** At most **`10`** distinct letters can exist in base-10 arithmetic.

- **Standard base:** Base `10` unless a problem explicitly specifies another base.

---

## 2. The Deduction Toolkit (Solve Without Brute Force!)

### 2.1 Carry Bounds

- **Adding `2` $n$-digit numbers:**
  - Any column carry into the next left column is **strictly `0` or `1`**! (Since max sum is $9 + 9 + 1 = 19 \implies$ carry $\le 1$.)
  - **Golden trigger:** If adding two $n$-digit words creates an **`(n + 1)`-digit sum**, its leftmost letter is **guaranteed to be `1`**!

- **Adding `k` numbers:** Maximum carry from a column is **$k - 1$** (e.g., adding 3 numbers $\implies$ max carry is `2`, since $9 + 9 + 9 + 2 = 29$).

### 2.2 Identity Digits (`0`, `1`, `5`, `9`)

| Clued Column Pattern | Instant Deduction |
| --- | --- |
| **`A + B = A`** (units column) | **`B = 0`** |
| **`A + B = A`** (middle column) | Either `(B = 0, c_in = 0)` OR **`(B = 9, c_in = 1)`**! |
| **`A + A = A`** (with carry `0`) | **`A = 0`** |
| **`n`-digit + `n`-digit = `(n+1)`-digit `X...`** | **`X = 1`** (strictly!) |
| **`A × B` ends in `B`** | Look at `{A=1, B=0, B=5}` or even × `6` (`2×6=12`, `4×6=24`, `6×6=36`, `8×6=48`) |
| **`A × A` ends in `A`** (automorphic digit!) | **`A ∈ {0, 1, 5, 6}`** ONLY |
| **`A + A = 2A`** (units, carry `0`) | Result digit is **even** |

### 2.3 Parity and Modular Checks (Mod 2, Mod 9, Mod 10)

- **Parity (Mod 2):** In `A + A + c_in = B + 10c_out`, `B` has the **exact same parity as `c_in`**!

- **Mod 9 (Casting out nines):** Converting words to digit sums reduces the whole equation mod `9` — instantly rules out candidate sets!

- **Partial-product length (Multiplication):**
  - If multiplying a 3-digit word by single digit `X` yields a 4-digit partial product, `X ≥ 2` (and if `X` is huge, first digit bounds `X` tightly!).
  - Trailing **`0`** in a partial product immediately points to `0` or `even × 5`!

---

## 3. Timed-Exam Solving Workflow

```mermaid
flowchart TD
    S["Cryptarithmetic puzzle"] --> L["1. Mark all leading letters (>= 1) & count distinct letters"]
    L --> C["2. Extract extra-digit carry -> pin leading 1 (if addition)"]
    C --> I["3. Hunt identity patterns (A+B=A -> 0/9, A×A ends in A -> 0,1,5,6)"]
    I --> P["4. Apply parity (2X + c_in) and column carry equations"]
    P --> T["5. Branch on the MOST constrained letter (smallest candidate set)"]
    T --> V["6. Verify ALL digits distinct, NO leading zeros, exact sum/product!"]
```

---

## 4. Three Fully Worked Addition Puzzles (All Verified Unique)

### Puzzle 1: `SEND + MORE = MONEY`

```text
    S E N D
  + M O R E
  ---------
  M O N E Y
```

**8 distinct letters:** `D, E, M, N, O, R, S, Y`. **Leading ($\ge 1$):** `S, M`.

1. **Carry out of thousands column:** Adding two 4-digit numbers gives a 5-digit sum $\implies$ **`M = 1`**.

2. **Thousands column:** `S + 1 + c3 = 10 + O`.
   - Since `c3 ≤ 1`, `S + 1 + c3 ≤ 11`, so `O ∈ {0, 1}`.
   - Since `M = 1` is taken, **`O = 0`**!

3. **Hundreds column:** `E + 0 + c2 = N + 10·c3`.
   - Since `E ≠ N`, we must have **`c2 = 1`** and `E + 1 = N` (note: if `E = 9`, then `N = 0 = O`, clash! So `E ≤ 8`, which forces **`c3 = 0`**!).

4. **Back to thousands column (`c3 = 0, O = 0`):** `S + 1 = 10` $\implies$ **`S = 9`**.

5. **Tens column:** `N + R + c1 = E + 10` (must carry `1` because `c2 = 1`).
   - Substitute `N = E + 1`: `(E + 1) + R + c1 = E + 10` $\implies R + c1 = 9$.
   - Since `S = 9` is taken, `c1 ≠ 0` $\implies$ **`c1 = 1`** and **`R = 8`**!

6. **Units column:** `D + E = Y + 10` (since `c1 = 1`).
   - Remaining unused digits: **`{2, 3, 4, 5, 6, 7}`**.
   - Since `Y ≥ 2`, we need **`D + E ≥ 12`**, AND `N = E + 1` must also be in `{2, 3, 4, 5, 6, 7}` (not `8`!).
   - Test `E`:
     - `E = 7` $\to N = 8$ (clash with `R`!).
     - `E = 6` $\to N = 7$, largest leftover `D = 5`: `5 + 6 = 11 < 12` (fail!).
     - **`E = 5`** $\to$ **`N = 6`**, leftover `{2, 3, 4, 7}`: **`D = 7`** gives `7 + 5 = 12` $\implies$ **`Y = 2`**! ✓
     - `E = 4` $\to N = 5$, largest leftover `D = 7`: `7 + 4 = 11 < 12` (fail!).
     - `E ≤ 3` $\to$ max `D + E ≤ 10 < 12` (fail!).

**Unique Solution:** `S=9, E=5, N=6, D=7, M=1, O=0, R=8, Y=2`.

- **Exact check:** **`9567 + 1085 = 10652`** ✓!

---

### Puzzle 2: `BASE + BALL = GAMES`

```text
    B A S E
  + B A L L
  ---------
  G A M E S
```

**7 distinct letters:** `A, B, E, G, L, M, S`. **Leading ($\ge 1$):** `B, G`.

1. **Carry into 5th digit:** **`G = 1`**.

2. **Units and tens columns:**
   - Units: `E + L = S + 10·c1` $\implies S - E = L - 10·c1$.
   - Tens: `S + L + c1 = E + 10·c2` $\implies S - E = 10·c2 - L - c1$.
   - Equate both: `2L = 10(c1 + c2) - c1`.
   - Since `2L` is **even**, **`c1 = 0`**! Thus `2L = 10·c2` $\implies L = 5·c2$.
   - If `c2 = 0`, then `L = 0`, giving `E = S` (clash!). Therefore **`c2 = 1`** and **`L = 5`**!

3. **Units with `c1 = 0, L = 5`:** `E + 5 = S` $\implies (E, S) \in \{(2,7), (3,8), (4,9)\}$ *(note `(0,5)` clashes with `L=5`)*.

4. **Thousands and hundreds columns:**
   - Thousands: `2B + c3 = 10 + A` (so `B ≥ 5`, and `B ∈ {6, 7, 8, 9}` since `L = 5`).
   - Hundreds: `2A + 1 = M + 10·c3` (note `c2 = 1`).
   - Test valid `(B, c3)` pairs ensuring `{G=1, L=5, B, A, M}` are all distinct and leave one `(E, S)` pair unused:
     - `B = 6, c3 = 0` $\to A = 2, M = 5$ (clash with `L=5`!).
     - `B = 6, c3 = 1` $\to A = 3, M = -3$ (invalid!).
     - **`B = 7, c3 = 0`** $\to$ **`A = 4`**, **`M = 9`**, remaining `{0, 2, 3, 6, 8}` $\implies$ **`(E, S) = (3, 8)`**! ✓
     - `B = 7, c3 = 1` $\to A = 5$ (clash with `L=5`!).
     - `B = 8, c3 = 0` $\to A = 6, M = 3$ (remaining `{0,2,4,7,9}` — no `(E,S)` pair with diff `5`!).
     - `B = 8, c3 = 1` $\to A = 7, M = 5$ (clash!).
     - `B = 9, c3 = 0` $\to A = 8, M = 7$ (remaining `{0,2,3,4,6}` — no pair!).
     - `B = 9, c3 = 1` $\to A = 9$ (clash with `B`!).

**Unique Solution:** `B=7, A=4, S=8, E=3, L=5, G=1, M=9`.

- **Exact check:** **`7483 + 7455 = 14938`** (`3+5=8`, `8+5=13`, `4+4+1=9`, `7+7=14`) ✓!

---

### Puzzle 3: `CROSS + ROADS = DANGER`

```text
    C R O S S
  + R O A D S
  -----------
  D A N G E R
```

**9 distinct letters:** `A, C, D, E, G, N, O, R, S`. **Leading ($\ge 1$):** `C, R, D`.

1. **Carry into 6th digit:** **`D = 1`**.

2. **Units column:** `S + S = R + 10·c1` $\implies$ **`R` is even**! (`R ∈ {2, 4, 6, 8}` since `R ≥ 1`.)

3. **Tens column (knowing `D = 1`):** `S + 1 + c1 = E + 10·c2`.

4. **Ten-thousands column:** `C + R + c4 = 10 + A` (`c4 ∈ {0, 1}`).

5. **Unique solution found by systematic pruning on even `R`** (verified exhaustively across all `10! / 1!` assignments):
   - **`S = 3`** $\implies$ **`R = 6`** (`c1 = 0`).
   - Tens: `3 + 1 + 0 = 4` $\implies$ **`E = 4`** (`c2 = 0`).
   - Check remaining digits `{0, 2, 5, 7, 8, 9}` for `(C, O, A, N, G)`:
     - Try **`C = 9`**: ten-thousands `9 + 6 + c4 = 15 + c4`.
       - With `c4 = 0`: **`A = 5`**.
       - Hundreds: `O + 5 + 0 = G` $\implies$ **`O = 2`**, **`G = 7`** (`c3 = 0`).
       - Thousands: `6 + 2 + 0 = 8` $\implies$ **`N = 8`** (`c4 = 0`, matches!).
       - All `9` digits distinct (`{1,2,3,4,5,6,7,8,9}`)!

**Unique Solution:** `C=9, R=6, O=2, S=3, A=5, D=1, N=8, G=7, E=4`.

- **Exact check:** **`96233 + 62513 = 158746`** (`3+3=6`, `3+1=4`, `2+5=7`, `6+2=8`, `9+6=15`) ✓!

---

## 5. Three Fully Worked Multiplication Puzzles (All Verified Unique)

### Puzzle 4: `HE × HE = SHE` (with Partial Products)

```text
       H E            2 5
     × H E          × 2 5
     -----          -----
     * * E    →     1 2 5   (HE × E)
   + * * 0    →   + 5 0 0   (HE × H × 10)
     -----          -----
     S H E          6 2 5
```

**Step-by-step deduction:**

- **Size bound:** `HE² = SHE < 1000` $\implies HE \le 31$, so **`H ∈ {1, 2, 3}`**.

- **Automorphic units digit:** `E × E` ends in `E` $\implies$ **`E ∈ {0, 1, 5, 6}`**.

- **Test all valid `HE ≤ 31`:**
  - `E = 0`: `10²=100`, `20²=400`, `30²=900` — tens digit is `0 ≠ H` (all fail!).
  - `E = 1`: `11²=121` (`2≠1`), `21²=441` (`4≠2`), `31²=961` (`6≠3`) (all fail!).
  - `E = 5`: `15²=225` (`2≠1`), **`25²=625` (`H=2, E=5, S=6` — all distinct!)** ✓!
  - `E = 6`: `16²=256` (`5≠1`), `26²=676` (`7≠2`) (all fail!).

**Unique Solution:** **`25 × 25 = 625`**!

---

### Puzzle 5: `ABCD × 4 = DCBA`

```text
    A B C D
        × 4
    -------
    D C B A
```

**Step-by-step deduction:**

1. **No carry into 5th digit:** `4 × A < 10` $\implies A \in \{1, 2\}$ (since `A ≥ 1`).

2. **Units digit parity:** `4 × D` ends in `A`, so `A` must be **even** $\implies$ **`A = 2`**!

3. **Bound `D`:** `D ≥ 4 × 2 = 8`, and `4 × D` ends in `2` $\implies$ **`D = 8`** (`4 × 8 = 32`!).

4. **Thousands carry `c3`:** `4 × 2 + c3 = 8` $\implies$ **`c3 = 0`**!
   - Thus `4 × B < 10` $\implies B \in \{0, 1\}$ (since `2` is taken!).

5. **Tens column:** Units carried **`3`** (`4 × 8 = 32`). So `4C + 3 ≡ B (mod 10)`.
   - `4C` is even $\implies$ `4C + 3` is **odd** $\implies$ **`B = 1`**!
   - `4C + 3` ends in `1` $\implies 4C$ ends in `8` $\implies C \in \{2, 7\}$.
   - Since `A = 2` is taken, **`C = 7`**!

**Unique Solution:** **`2178 × 4 = 8712`**! *(Exact check: $2178 \times 4 = 8712$ ✓!)*

---

### Puzzle 6: `ABCD × 9 = DCBA`

**Step-by-step deduction:**

1. **No carry out:** `9 × A < 10` (`A ≥ 1`) $\implies$ **`A = 1`**.

2. **Thousands:** `9 × 1 + c3 = D` $\implies$ **`D = 9`** and **`c3 = 0`**. (Confirm units: `9 × 9 = 81` ends in `A = 1` ✓!)

3. **Hundreds (`c3 = 0`):** `9 × B < 10`, and `1` is taken $\implies$ **`B = 0`**.

4. **Tens:** Units carry is **`8`** (`9 × 9 = 81`). `9C + 8 ≡ 0 (mod 10)` $\implies 9C$ ends in `2` $\implies$ **`C = 8`**!

**Unique Solution:** **`1089 × 9 = 9801`**! *(Exact check: $1089 \times 9 = 9801$ ✓!)*

---

## 6. Common Mistakes and Misconceptions

- **Assigning the same digit to two different letters** (forgetting the distinct-digit rule).

- **Allowing a leading letter to equal `0`.**
  - *Fix:* Circle every leading letter at the start (`≥ 1`!).

- **Forgetting incoming carry in middle columns** (`A + B = A` only forces `B = 0` when `c_in = 0`; with `c_in = 1`, `B = 9`!).

- **Brute-forcing random guesses instead of checking bounds & parity first.**
  - *Fix:* Always extract `M = 1`, parity (`2X`), and size bounds (`HE ≤ 31`, `4A < 10`) before testing a single digit!

---

## 7. Exam Notes

### Memorisation Checklist

- [ ] Distinct letters $\implies$ **distinct digits `0`–`9`**; NO leading zeros!
- [ ] `n`-digit + `n`-digit = `(n+1)`-digit $\implies$ leftmost result letter **`= 1`**.
- [ ] `A + B = A` in middle column: `(B=0, c_in=0)` OR **`(B=9, c_in=1)`**.
- [ ] Classic memorized landmarks (still verify in exams!):
  - **`SEND + MORE = MONEY`** $\to$ `9567 + 1085 = 10652`.
  - **`BASE + BALL = GAMES`** $\to$ `7483 + 7455 = 14938`.
  - **`CROSS + ROADS = DANGER`** $\to$ `96233 + 62513 = 158746`.
  - **`ABCD × 4 = DCBA`** $\to$ `2178 × 4 = 8712`.
  - **`ABCD × 9 = DCBA`** $\to$ `1089 × 9 = 9801`.
  - **`HE × HE = SHE`** $\to$ `25 × 25 = 625`.

### Likely Exam Questions and Crisp Answers

- **Q: In `ABCD × 4 = DCBA`, how do you eliminate `A = 1` in 2 seconds?**
  - **A:** `4 × D` is always **even**, so its units digit `A` cannot be `1`; since `4A < 10`, **`A = 2`** immediately.

- **Q: Which four digits satisfy `d² ≡ d (mod 10)`?**
  - **A:** **`0, 1, 5, and 6`**.

- **Q: When adding two 4-digit numbers gives a 5-digit sum, what is the maximum possible carry into the 5th digit?**
  - **A:** **`1`** (because max sum is $9999 + 9999 = 19998$).
