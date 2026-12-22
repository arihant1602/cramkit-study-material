---
title: "Linear Arrangement"
summary: "Master single-row (North, South, mixed), double-row parallel seating, uncertain-length rows, exact clue-decoding traps (who vs and/but), and 4 Python-verified unique puzzles."
---

# Linear Arrangement

## 1. Core Setup and Facing-Direction Rules

Linear arrangement places people or objects in a straight line (or two parallel lines) subject to directional and positional clues.

| Facing Direction | Person's **LEFT** | Person's **RIGHT** |
| --- | --- | --- |
| **North (up the page)** | Move **left** (`index - 1`) | Move **right** (`index + 1`) |
| **South (down the page)** | Move **right** (`index + 1`) | Move **left** (`index - 1`) |
| **East (right edge)** | Move **up** (toward North) | Move **down** (toward South) |
| **West (left edge)** | Move **down** (toward South) | Move **up** (toward North) |

- **Double-row parallel seating** (Row 1 faces **South**, Row 2 faces **North**, looking at each other):
  - **Directly opposite (`facing`):** exact **same** column index.
  - **Diagonally opposite:** **opposite extreme ends** of the two rows (`slot 1` of Row 1 $\leftrightarrow$ `slot n` of Row 2, and `slot n` of Row 1 $\leftrightarrow$ `slot 1` of Row 2).
  - **Left/right flip:** Row 1's left is **viewer's right**; Row 2's left is **viewer's left**!

> [!WARNING]
> Only the BASTS101 syllabus PDF was available for calibration (no faculty slides or past papers). Standard competitive-aptitude clue conventions are used throughout.

---

## 2. Exact Clue-Decoding Dictionary (Zero-Mistake Rules!)

Every seating error comes from misreading **one single word**. Memorise this table cold:

| Exact Phrase | Mathematical Meaning | Common Trap |
| --- | --- | --- |
| **"$A$ sits `k`-th to the left/right of $B$"** | Gap $= k$ slots (so **`k - 1` people sit between** them!) | Putting `k` people between them (off by `1`!) |
| **"$A$ sits `2` places away from $B$"** | $|pos(A) - pos(B)| = 2$ (**`1` person between** them) | Treating as `2` people between |
| **"`2` people sit between $A$ and $B$"** | $|pos(A) - pos(B)| = 3$ | Treating as `2` slots apart |
| **"$A$ sits next to $B$, *who* is at the end"** | **`who` / `which` / `whose`** refers to the **nearest noun (`B`)**! | Linking `who` back to `A` |
| **"$A$ sits next to $B$, *and* / *but* is at the end"** | **`and` / `but` / `while` / `whereas`** refers to the **subject (`A`)**! | Linking `and`/`but` to `B` |
| **"$A$ sits immediately left of $B$"** | Adjacent, $A$ strictly on $B$'s left side | Leaving gaps between them |
| **"$A$ sits to the left of $B$"** | Anywhere on $B$'s left (**not** necessarily adjacent!) | Assuming immediately left |
| **"Neither $A$ nor $B$ sits at an extreme end"** | Both $A$ and $B$ excluded from `slot 1` and `slot n` | Excluding only one |

---

## 3. Systematic Constraint-Elimination Checklist

Follow this exact 6-step workflow on every puzzle:

1. **Draw blank numbered slots** immediately (`1, 2, 3` up to `n` — and arrows `↑` / `↓` for facing direction!).

2. **Separate clues into three buckets:**
   - **Fixed anchors** ("C is in the middle", "B is at an end").
   - **Rigid blocks** ("A is 2nd left of C", "E sits immediately right of F").
   - **Negative constraints** ("B is NOT next to A").

3. **Place the biggest fixed anchor first**, never a vague negative clue.

4. **Fork cleanly into at most `2` parallel cases** (Case I, Case II) when a clue offers two positions — kill the invalid case as soon as a contradiction hits!

5. **Use negative clues to prune**, leaving remaining free slots for leftover names.

6. **Verify EVERY single clue one by one** against your final diagram before answering MCQs!

---

## 4. Four Fully Worked Puzzles (All Verified Unique)

### Puzzle 1: Single Row Facing North (7 People)

**Setup:** Seven people `A, B, C, D, E, F, G` sit in a single straight row facing **North** (slots `1` to `7`, left to right).

**Clues:**
1. `C` sits **exactly in the middle** of the row.
2. `A` sits **second to the left** of `C`.
3. `B` sits at one of the **extreme ends**, and is **NOT adjacent to `A`**.
4. **Three people sit between `F` and `D`**, with `D` to the right of `F`.
5. `F` sits **immediately to the left** of `A`.
6. `G` is an **immediate neighbor** of `D`.

**Step-by-Step Solution:**

- **Clue 1:** `C` is at slot **`4`**.

- **Clue 2:** `A` is `2`nd left of `4` $\implies$ **`A = 2`**.

- **Clue 3:** Extreme ends are `1` and `7`. Since `1` is adjacent to `A = 2`, **`B = 7`**.

- **Clue 5:** Immediately left of `A = 2` $\implies$ **`F = 1`**.

- **Clue 4:** Three people between `F` and `D` means `D = F + 4 = 1 + 4` $\implies$ **`D = 5`**.

- **Clue 6:** Neighbors of `D = 5` are `4` (`C`, occupied!) and **`6`** $\implies$ **`G = 6`**.

- **Last remaining person (`E`)** takes the only empty slot **`3`**.

```text
Slot:     1    2    3    4    5    6    7
Person:   F    A    E    C    D    G    B
Facing:   ↑    ↑    ↑    ↑    ↑    ↑    ↑   (North)
```

- **Full clue check:** `C=4` (middle) ✓; `A=2` (2nd left of 4) ✓; `B=7` (end, not adj 2) ✓; `F=1, D=5` (3 people `A,E,C` between) ✓; `F=1` (imm left of `A=2`) ✓; `G=6` (adj `D=5`) ✓.

- **Sample MCQ:** *Who sits between `A` and `C`?* $\implies$ **`E`**.

---

### Puzzle 2: Single Row with Mixed Directions (6 People)

**Setup:** Six friends `P, Q, R, S, T, U` sit in a row (slots `1` to `6`, viewer's left to right). **`P, R, T` face North (`↑`)**; **`Q, S, U` face South (`↓`)**.

**Clues:**
1. `Q` sits **second to the right** of `P`.
2. `R` sits **third to the left** of `Q`.
3. `S` sits **second to the right** of `T`.
4. `U` sits **immediately to the left** of `R`.

**Step-by-Step Solution:**

- **Combine Clues 1 & 2 (chain anchors!):**
  - `P` faces **North (`↑`)** $\implies$ `Q = P + 2`.
  - `Q` faces **South (`↓`)** $\implies$ `Q`'s **left** is viewer's **right (`+`)**! So `R = Q + 3 = P + 5`!
  - In a 6-slot row (`1..6`), `P + 5 <= 6` forces **`P = 1`** and **`R = 6`** immediately!
  - That immediately locks **`Q = 1 + 2 = 3`**.

- **Clue 4:** `R = 6` faces **North (`↑`)**, so `R`'s immediate left is `6 - 1` $\implies$ **`U = 5`**.

- **Clue 3:** Remaining slots are **`2`** and **`4`**. `T` faces **North (`↑`)**, so `S = T + 2` $\implies$ **`T = 2`** and **`S = 4`**!

```text
Slot:     1      2      3      4      5      6
Person:   P      T      Q      S      U      R
Facing:   ↑      ↑      ↓      ↓      ↓      ↑
```

- **Full clue check:** `Q=3` is 2nd right of `P↑=1` ✓; `R=6` is 3rd left of `Q↓=3` ✓; `S=4` is 2nd right of `T↑=2` ✓; `U=5` is imm left of `R↑=6` ✓.

- **Sample MCQ:** *Who sits immediately to the right of `Q`?* Since `Q` faces **South (`↓`)**, `Q`'s right is viewer's left (`slot 2`) $\implies$ **`T`**, NOT `S`!

---

### Puzzle 3: Double-Row Parallel Seating (4 + 4 People)

**Setup:**
- **Row 1 (`A, B, C, D`):** faces **South (`↓`)**, slots `1` to `4` (viewer's left to right).
- **Row 2 (`P, Q, R, S`):** faces **North (`↑`)**, slots `1` to `4` (viewer's left to right).

**Clues:**
1. `A` faces `P`.
2. `B` sits **second to the right** of `A`.
3. `Q` faces the person who sits **immediately to the left** of `B`.
4. `R` sits **diagonally opposite** to `D`.
5. `S` sits **immediately to the right** of `P`.

**Step-by-Step Solution:**

- **Clue 2:** `A` faces **South (`↓`)**, so `A`'s right is viewer's **left (`-`)**: `B = A - 2`.
  - Possible `(A, B)` pairs in `1..4`: **`(3, 1)`** or **`(4, 2)`**.

- **Clue 1 & Clue 5:** `P` sits directly opposite `A`, and `P` faces **North (`↑`)**, so `S = P + 1`.
  - **Kill Case `(4, 2)`:** `A = 4` $\implies$ `P = 4`, leaving NO seat `P + 1 = 5` for `S`!
  - **Only valid case:** **`A = 3`, `B = 1`**, **`P = 3`**, **`S = 4`**.

- **Clue 3:** `B = 1` faces **South (`↓`)**, so `B`'s immediate left is viewer's right (`slot 2`). Therefore **`Q = 2`** in Row 2!

- **Remaining seat in Row 2:** **`R = 1`**.

- **Clue 4:** `R = 1` is at the left end of Row 2, so diagonally opposite in Row 1 is **`D = 4`**!

- **Remaining seat in Row 1:** **`C = 2`**.

```text
Viewer's Left   1     2     3     4   Viewer's Right
Row 1 (↓):      B     C     A     D
                ↕     ↕     ↕     ↕
Row 2 (↑):      R     Q     P     S
```

- **Full clue check:** `A↔P` (col 3) ✓; `B=1` is 2nd right of `A↓=3` ✓; `B↓=1` imm left is `C=2`, faced by `Q=2` ✓; `R=1` diag opp `D=4` ✓; `S=4` imm right of `P↑=3` ✓.

---

### Puzzle 4: Uncertain Number of People in a Row

**Setup:** An unknown number of people sit in a straight row facing **North (`↑`)**.

**Clues:**
1. `M` sits **3rd from the left end**.
2. **Three people** sit between `M` and `K`.
3. `N` sits **2nd to the right** of `K`.
4. `T` sits **4th to the left** of `N`.
5. **Two people** sit between `N` and `W`, with `W` to the right of `N`.
6. `W` sits **2nd from the right end**.

**Step-by-Step Solution (1-indexed from left end):**

- **Clue 1:** `M = 3`.

- **Clue 2:** Gap of `4`: `3 - 4 = -1` (invalid!) or `3 + 4 = 7` $\implies$ **`K = 7`**.

- **Clue 3:** `N = K + 2 = 7 + 2` $\implies$ **`N = 9`**.

- **Clue 4:** `T = N - 4 = 9 - 4` $\implies$ **`T = 5`** (strictly between `M=3` and `K=7` — valid!).

- **Clue 5:** `W = N + 3 = 9 + 3` $\implies$ **`W = 12`**.

- **Clue 6:** `W` is 2nd from the right end $\implies$ **1 more person** sits to the right of `W` $\implies$ **Total $= 12 + 1 = \mathbf{13}$ people!**

```text
Pos:    1   2   3   4   5   6   7   8   9  10  11  12  13
Who:    _   _   M   _   T   _   K   _   N   _   _   W   _
```

- **Full clue check:** `M=3` (3rd from L) ✓; `4,5,6` = 3 between `M` & `K` ✓; `N=9` (2nd R of `K=7`) ✓; `T=5` (4th L of `N=9`) ✓; `10,11` = 2 between `N` & `W` ✓; `W=12` (2nd from R of `13`) ✓.

---

## 5. Common Mistakes and Misconceptions

- **Treating `"2nd to the left"` as `"2 people in between"`.**
  - *Fix:* `k`-th away always means **`k - 1` people between**!

- **Misreading `"who"` vs `"and"` / `"but"`.**
  - *Fix:* `"A sits next to B, **who** ..."` $\to$ **`B`**. `"A sits next to B, **and** ..."` $\to$ **`A`**.

- **Forgetting to flip left/right for South-facing people.**
  - *Fix:* Draw **`↑`** or **`↓`** under every seat so your eyes never flip direction!

- **Confusing "directly opposite" with "diagonally opposite" in parallel rows.**
  - *Fix:* Diagonally opposite means **opposite extreme corners** (`1 ↔ n` or `n ↔ 1`).

---

## 6. Exam Notes

### Memorisation Checklist

- [ ] North: `left = -1`, `right = +1`. South: `left = +1`, `right = -1`.
- [ ] `k`-th to left/right $\implies$ **`k - 1`** people between.
- [ ] **`who` / `which`** $\to$ nearest object (`B`); **`and` / `but` / `while`** $\to$ subject (`A`).
- [ ] Uncertain row total from position `p` from left and `q` from right: **Total $= p + q - 1$**!
- [ ] Parallel row diagonal opposites: `(Row 1, col 1) ↔ (Row 2, col n)`.

### Likely Exam Questions and Crisp Answers

- **Q: In `"P sits third to the left of Q, who sits immediately right of R"`, who is immediately right of `R`?**
  - **A:** **`Q`** — because `"who"` refers to the immediately preceding noun.

- **Q: In a single row, if `X` is `7th` from the left and `9th` from the right, how many people are in the row?**
  - **A:** $7 + 9 - 1 = \mathbf{15}$ people (subtract `1` so `X` isn't counted twice!).

- **Q: If Row 1 faces South and `A` sits at viewer's leftmost seat, is `A` at the row's left end or right end?**
  - **A:** **`A`'s right end** (facing South reverses left and right relative to the viewer!).
