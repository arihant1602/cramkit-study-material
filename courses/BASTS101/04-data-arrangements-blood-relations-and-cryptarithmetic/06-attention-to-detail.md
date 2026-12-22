---
title: "Attention to Detail"
summary: "Master exact string/ID comparisons, lookalike traps, rule-based eligibility screening, operator substitution, tabular/date error spotting, sequence counting, and 12 Python-verified practice problems."
---

# Attention to Detail

## 1. What Attention-to-Detail Questions Test

Placement tests evaluate **accuracy under monotony and time pressure** across five recurring categories:

1. **Exact string, address, ID, and number comparison** (finding exact matches or single-character slips).

2. **Rule-based classification and eligibility screening** (applying `>=` vs `>` boundaries and exception clauses!).

3. **Symbol / operator substitution and coding errors** (re-mapping `+ - × ÷` and obeying VBODMAS!).

4. **Error spotting in tables, invoices, and calendar dates** (totals, line-item math, leap years!).

5. **Symbol / letter / digit counting and alphabet-pair distance** (sliding a 3-character window carefully!).

---

## 2. Speed Tactics and Classic Lookalike Traps

- **Chunking method for long IDs/numbers:** Read in blocks of **`3` or `4` characters** comparing left block to left block (`REF# | 9045 | 5832 | 1190`), **never** as one giant blur!

- **Scan the classic visual lookalikes deliberately:**
  - **Letter `O` vs Digit `0`**
  - **Uppercase `I`, lowercase `l`, Digit `1`**
  - **Letter `S` vs Digit `5`** (and `Z` vs `2`, `B` vs `8`, `G` vs `6`)
  - **Digraph `rn` vs single letter `m`** (e.g., `Karnavati` vs `Kamavati`!)
  - **Adjacent digit transpositions** (`5832` vs `5382`)
  - **Punctuation & spacing** (commas, hyphens, double spaces, trailing periods, case sensitivity!)

- **Boundary rule for eligibility tables:**
  - **`>=` / `"at least"` / `"not less than"`:** exact boundary value **PASSES**!
  - **`>` / `"more than"` / `"above"`:** exact boundary value **FAILS**!
  - Always check **hard disqualifiers** (e.g., active backlog) **FIRST**, before checking exceptions!

- **3-character window method for counting strings:** Underline every target center character first, then check its **left neighbor** and **right neighbor** — zero double-counting or skipped hits!

---

## 3. Twelve Fully Worked Practice Problems (All Verified in Python)

### Category 1: Exact String, Address, and ID Comparison (Problems 1–5)

| # | String A | String B | Exact Match? | Exact Difference Found |
| --- | --- | --- | --- | --- |
| **1** | `INV-2026-08O4-K7B` | `INV-2026-0804-K7B` | **NO** | Index 12: uppercase letter **`O`** vs digit **`0`** |
| **2** | `Dr. A. K. Subramanian, 42B` | `Dr. A. K. Subramanian, 42B` | **YES** | Identical character for character |
| **3** | `acorn-modem-v2.1l` | `acorn-modem-v2.11` | **NO** | Last char: lowercase **`l`** vs digit **`1`** |
| **4** | `M/s Karnavati Logistics` | `M/s Kamavati Logistics` | **NO** | Digraph **`rn`** vs single letter **`m`** |
| **5** | `REF#9045-5832-1190` | `REF#9045-5382-1190` | **NO** | Middle block transposed: **`83`** vs **`38`** |

---

### Category 2: Rule-Based Eligibility Screening (Problems 6–7)

**Policy Rules:**
- **Criterion A:** Age between **`21` and `30` years** *(inclusive: `21 <= Age <= 30`)*.
- **Criterion B:** Graduation percentage **`>= 65.0%`**.
- **Criterion C:** Work experience **`>= 2` years**.
- **Hard Disqualifier:** Any **active backlog** $\implies$ **Rejected** (overrides all exceptions!).
- **Exception E1:** If **only B fails** with `60.0% <= % < 65.0%` AND `Exp >= 4` yrs $\implies$ **Refer to Manager**.
- **Exception E2:** If **only A fails** with `30 < Age <= 33` AND **Postgraduate = Yes** $\implies$ **Refer to Director**.

#### Candidate Decisions Table

| Candidate | Age | Grad % | Exp | Backlog | PG? | Final Decision | Exact Reason |
| --- | --- | --- | --- | --- | --- | --- | --- |
| **Riya** | `24` | `72.0%` | `2` | No | No | **Selected** | Clears A, B, C, no backlog |
| **Karan** | `21` | `65.0%` | `2` | No | No | **Selected** | Hits exact inclusive lower bounds on A, B, C! |
| **Meera** | `26` | `62.5%` | `4` | No | No | **Refer to Manager (E1)** | Only B fails (`62.5%`), `Exp = 4 >= 4` |
| **Vikram** | `32` | `68.0%` | `3` | No | Yes | **Refer to Director (E2)** | Only A fails (`32`), `PG = Yes` |
| **Siddh** | `25` | `64.9%` | `3` | No | No | **Rejected** | `64.9 < 65.0` AND `Exp = 3 < 4` (E1 fails!) |
| **Tanya** | `23` | `81.0%` | `2` | **Yes** | No | **Rejected** | Hard disqualifier: active backlog |

- **Problem 6:** *What happens to Karan (all exact boundary numbers)?* $\implies$ **`Selected`**!
- **Problem 7:** *What happens to Siddh (`64.9%`, `3` yrs exp)?* $\implies$ **`Rejected`** (misses B by `0.1%` AND misses E1's `>= 4` yrs requirement!).

---

### Category 3: Operator Substitution (Problem 8)

**Rule:** If **`+`** means **`×`**, **`-`** means **`+`**, **`×`** means **`÷`**, and **`÷`** means **`-`**, evaluate:

`18 × 3 + 4 - 12 ÷ 5`

**Step-by-step (substitute ALL operators FIRST before computing!):**

- Translated expression: **`18 ÷ 3 × 4 + 12 - 5`**.

- Left-to-right `÷` and `×`: $(18 \div 3) \times 4 = 6 \times 4 = 24$.

- Left-to-right `+` and `-`: $24 + 12 - 5 = 36 - 5 = \mathbf{31}$.

- **Answer:** **`31`**.

---

### Category 4: Tabular Invoice and Date Error Spotting (Problems 9–10)

#### Problem 9: Invoice Line-Item Audit

| Item | Qty | Unit Price (₹) | Billed Total (₹) | Correct Total (₹) | Variance |
| --- | --- | --- | --- | --- | --- |
| Notebook | `12` | `45` | `540` | `540` | `0` |
| **Pen Box** | **`5`** | **`120`** | **`620`** | **`600`** | **`+₹20` OVERCHARGED!** |
| Folder | `18` | `25` | `450` | `450` | `0` |
| Marker | `8` | `35` | `280` | `280` | `0` |
| **Grand Total** | — | — | **`1,890`** | **`1,870`** | **`+₹20`** |

- **Answer:** **`Pen Box`** is overbilled by **`₹20`** (`5 × 120 = 600`, not `620`).

#### Problem 10: Calendar Date Validity Audit

Check each date for exact validity (leap-year rule: divisible by `4`, EXCEPT century years unless divisible by `400`!):

- **`29/02/2024`:** **VALID** (`2024` divisible by `4`, non-century $\to$ leap year!).
- **`29/02/2025`:** **INVALID** (`2025` is not a leap year!).
- **`29/02/1900`:** **INVALID** (century year NOT divisible by `400`!).
- **`29/02/2000`:** **VALID** (century year divisible by `400`!).
- **`31/04/2026`:** **INVALID** (April has only **`30`** days!).

---

### Category 5: String Counting & Alphabet-Pair Distance (Problems 11–12)

#### Problem 11: Counting Patterns in `A7#B2@E4!U9$C6*I8&O3%D5`

- **(a) How many vowels (`A, E, I, O, U`) are immediately preceded by a symbol (`#, @, !, $, *, &, %`) AND immediately followed by a digit?**
  - Scan every vowel inside the string:
    - `A` (index 0): nothing precedes it $\to$ **✗**
    - `E`: `@E4` $\to$ **✓ (1)**
    - `U`: `!U9` $\to$ **✓ (2)**
    - `I`: `*I8` $\to$ **✓ (3)**
    - `O`: `&O3` $\to$ **✓ (4)**
  - **Answer:** **`4`**.

- **(b) How many even digits (`2, 4, 6, 8`) are immediately followed by a symbol?**
  - Hits: `2@`, `4!`, `6*`, `8&` $\implies$ **Answer: `4`**.

#### Problem 12: Alphabet-Pair Distance in `"PARADISE"`

**Question:** How many pairs of letters in **`PARADISE`** have the same number of letters between them in the word (forward OR backward!) as in the English alphabet?

- Write alphabet positions directly under each letter:

| Position in word | `1` | `2` | `3` | `4` | `5` | `6` | `7` | `8` |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| **Letter** | `P` | `A` | `R` | `A` | `D` | `I` | `S` | `E` |
| **Alphabet # (`A=1..Z=26`)** | `16` | `1` | `18` | `1` | `4` | `9` | `19` | `5` |

- Check pairs `(i, j)` where `|alpha(j) - alpha(i)| == (j - i)`:
  - **`(P, R)`**: positions `(1, 3)` (gap `2`), alphabet `|18 - 16| = 2` $\implies$ **✓ (1)** (`Q` between them in both!).
  - **`(A, D)`**: positions `(2, 5)` (gap `3`), alphabet `|4 - 1| = 3` $\implies$ **✓ (2)** (`2` letters between: `R, A` in word; `B, C` in alphabet!).
  - **`(A, E)`**: positions `(4, 8)` (gap `4`), alphabet `|5 - 1| = 4` $\implies$ **✓ (3)** (`3` letters between: `D, I, S` in word; `B, C, D` in alphabet!).

- **Total:** **`3` pairs** (`P–R`, `A–D`, `A–E`).

*(Quick extra drill — digits immediately preceded by a consonant and followed by a vowel in **`B4A7E#K2I9O!T6U`**: hits are **`B4A`**, **`K2I`**, **`T6U`** $\implies$ **`3`**!)*

---

## 4. Common Mistakes and Misconceptions

- **Evaluating substituted operators in place before rewriting the entire string.**
  - *Fix:* Rewrite the **entire** expression cleanly with the new symbols first, then apply VBODMAS!

- **Treating `1900` as a leap year.**
  - *Fix:* Century years (`1700, 1800, 1900, 2100`) are leap years **only** if divisible by **`400`** (`1600, 2000, 2400`).

- **Only scanning forward in alphabet-pair distance problems.**
  - *Fix:* Always check **both** forward (`A → D`) and backward (`E → A`) unless the question explicitly says *"in alphabetical order"* or *"forward direction only"*!

- **Missing exact boundary cases (`64.9%` vs `65.0%`, `21` vs `20`).**
  - *Fix:* Highlight `>=` vs `>` and `<=` vs `<` before scoring any candidate row!

---

## 5. Exam Notes

### Memorisation Checklist

- [ ] Lookalikes to hunt: **`O/0`**, **`I/l/1`**, **`S/5`**, **`Z/2`**, **`B/8`**, **`rn/m`**, transpositions.
- [ ] Chunk long IDs into `3–4` character blocks.
- [ ] Leap year rule: `(year % 4 == 0 and year % 100 != 0) or (year % 400 == 0)`.
- [ ] 30-day months: **April, June, September, November**.
- [ ] Alphabet-pair rule: `|alpha(j) - alpha(i)| == (j - i)` (check forward & backward!).
- [ ] Eligibility screening: **hard disqualifiers first**, then main rules, then exceptions!

### Likely Exam Questions and Crisp Answers

- **Q: Is `29/02/1900` a valid date?**
  - **A:** **No** — century years must be divisible by `400` to be leap years (`1900 % 400 ≠ 0`).

- **Q: In operator substitution, after rewriting `+` as `×` and `÷` as `-`, which step comes next?**
  - **A:** Apply standard **VBODMAS / PEMDAS** strictly to the rewritten expression (never evaluate left-to-right ignoring precedence!).

- **Q: What distinguishes `A-01l` from `A-011` under exam pressure?**
  - **A:** The trailing character: lowercase letter **`l`** versus digit **`1`** — always zoom in on `0/O` and `1/l/I` clusters!
