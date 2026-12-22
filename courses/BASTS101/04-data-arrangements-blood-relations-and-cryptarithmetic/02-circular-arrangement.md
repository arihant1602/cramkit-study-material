---
title: "Circular Arrangement"
summary: "Master center, outward, and mixed circular seating directions, rectangular/polygonal corner vs mid-edge rules, circular permutation count (n-1)!, and 4 Python-verified unique puzzles."
---

# Circular Arrangement

## 1. Direction Table and Counting Formula

Around a circle (or any closed polygon), **"left"** and **"right"** translate directly into **clockwise (CW)** and **counter-clockwise (CCW)**.

| Facing Direction | Person's **LEFT** | Person's **RIGHT** |
| --- | --- | --- |
| **Toward the Center (`IN`)** | **Clockwise (`+1`)** | **Counter-clockwise (`-1`)** |
| **Away from the Center (`OUT`)** | **Counter-clockwise (`-1`)** | **Clockwise (`+1`)** |

- **Sanity check using a clock face:** Sit at **6 o'clock** facing **inward** (toward the center) — your **left** goes toward **7 o'clock** (**clockwise!**), and your **right** goes toward **5 o'clock** (**counter-clockwise!**).

- **Opposite seat (for even $n$):** Add $\dfrac{n}{2}$ slots around the circle! (For `n = 8`, add `4`; for `n = 6`, add `3`.)
  - For **odd $n$**, NO seat is directly opposite any other!

- **Number of distinct circular seatings of $n$ distinct people:**

  $$(n - 1)!$$

  - **Why?** Rotating everyone by one chair produces the **same** relative arrangement, so fix one person at `slot 0` (leaving $(n-1)!$ ways to arrange the rest!).
  - **Necklace / garland** (where flipping upside down is also identical): $\dfrac{(n - 1)!}{2}$ (for $n \ge 3$).

---

## 2. Square, Rectangular, and Polygonal Tables

- **Topologically identical to a circle** — just tag each seat as either **Corner** or **Middle of a side (Mid-edge)**!

- **Classic 8-seat rectangular/square rule:**
  - `4` seats at **corners** (often facing **IN**).
  - `4` seats at **mid-edges** (often facing **OUT**, or vice versa!).
  - Every corner sits directly **opposite** the diagonally across corner; every mid-edge sits opposite the opposite mid-edge!

- **Clue-anchoring strategy:**
  1. Always **fix the first mentioned person with a known direction** at `slot 0` (bottom or top of clock) — rotations never change answers!
  2. Number seats **`0` to `n - 1` clockwise** (`+1 = CW`, `-1 = CCW`) so mixed IN/OUT puzzles become trivial arithmetic mod $n$!
  3. Mark every person's facing arrow (`IN`/`OUT`) right next to their name.

---

## 3. Four Fully Worked Puzzles (All Verified Unique)

*(Slot convention in ALL four puzzles: **`0` at top, numbered `0, 1, 2, ...` CLOCKWISE**.)*

### Puzzle 1: 8 People Facing the Center (`IN`)

**Setup:** `A, B, C, D, E, F, G, H` sit around a circular table facing the **center (`IN`)**.
- Rule: **LEFT = CW (`+1`)**, **RIGHT = CCW (`-1`)**.

**Clues:**
1. `C` sits **3rd to the right** of `A`.
2. `B` sits **2nd to the left** of `A`.
3. `D` sits **directly opposite** `B`.
4. `E` sits **immediately to the right** of `C`.
5. `G` is **NOT** an immediate neighbor of `A`.
6. `H` sits **directly opposite** `G`.

**Step-by-Step Solution:**

- **Fix `A` at slot `0`.**

- **Clue 1:** `C = (0 - 3) mod 8 =` **`5`**.

- **Clue 2:** `B = (0 + 2) mod 8 =` **`2`**.

- **Clue 3:** `D = (2 + 4) mod 8 =` **`6`**.

- **Clue 4:** `E = (5 - 1) mod 8 =` **`4`**.

- **Remaining empty slots:** `1`, `3`, and `7`.

- **Clue 5:** Neighbors of `A = 0` are `1` and `7`, so **`G = 3`**.

- **Clue 6:** `H = (3 + 4) mod 8 =` **`7`**.

- **Last remaining person (`F`)** takes slot **`1`**.

```text
          [0: A]
     [7: H]    [1: F]
  [6: D]          [2: B]
     [5: C]    [3: G]
          [4: E]

(All facing IN: Left = CW, Right = CCW)
```

- **Full clue check:** `C=5` (3rd CCW from `0`) ✓; `B=2` (2nd CW from `0`) ✓; `D=6` (opp `2`) ✓; `E=4` (1st CCW from `5`) ✓; `G=3` (not adj `0`) ✓; `H=7` (opp `3`) ✓.

- **Sample MCQ:** *Who sits between `A` and `B`?* $\implies$ **`F`**.

---

### Puzzle 2: 6 People Facing Outward (`OUT`)

**Setup:** `P, Q, R, S, T, U` sit around a circle facing **away from the center (`OUT`)**.
- Rule: **LEFT = CCW (`-1`)**, **RIGHT = CW (`+1`)**.

**Clues:**
1. `Q` sits **2nd to the right** of `P`.
2. `R` sits **directly opposite** `Q`.
3. `S` sits **immediately to the left** of `Q`.
4. `T` is **NOT** an immediate neighbor of `R`.

**Step-by-Step Solution:**

- **Fix `P` at slot `0`.**

- **Clue 1:** `Q = (0 + 2) mod 6 =` **`2`** (CW because facing `OUT`!).

- **Clue 2:** `R = (2 + 3) mod 6 =` **`5`**.

- **Clue 3:** `S = (2 - 1) mod 6 =` **`1`** (CCW because facing `OUT`!).

- **Remaining empty slots:** `3` and `4`.

- **Clue 4:** Neighbors of `R = 5` are `4` and `0` (`P`). Thus `T` cannot sit at `4` $\implies$ **`T = 3`**, leaving **`U = 4`**.

```text
          [0: P]
     [5: R]    [1: S]
     [4: U]    [2: Q]
          [3: T]

(All facing OUT: Left = CCW, Right = CW)
```

- **Full clue check:** `Q=2` (2nd CW from `0`) ✓; `R=5` (opp `2`) ✓; `S=1` (1st CCW from `2`) ✓; `T=3` (not adj `5`) ✓.

---

### Puzzle 3: 8 People with Mixed Directions (Alternating `IN` / `OUT`)

**Setup:** `A, B, C, D, E, F, G, H` sit around a circular table. People alternate facing **`IN`** and **`OUT`**, with **`A` facing `IN`** (so even slots `0, 2, 4, 6` face **`IN`**, and odd slots `1, 3, 5, 7` face **`OUT`**).

**Clues:**
1. `B` sits **2nd to the right** of `A`.
2. `C` sits **3rd to the left** of `B`.
3. `D` sits **2nd to the left** of `C`.
4. `E` sits **directly opposite** `C`.
5. `F` sits **immediately to the left** of `E`.
6. `G` faces the **center (`IN`)**.

**Step-by-Step Solution:**

- **Fix `A` at slot `0` (`IN`).**

- **Clue 1 (`A` faces `IN` $\to$ right = CCW):** `B = (0 - 2) mod 8 =` **`6` (`IN`)**.

- **Clue 2 (`B` faces `IN` $\to$ left = CW):** `C = (6 + 3) mod 8 =` **`1` (`OUT`)**.

- **Clue 3 (`C` faces `OUT` $\to$ left = CCW!):** `D = (1 - 2) mod 8 =` **`7` (`OUT`)**.

- **Clue 4:** `E = (1 + 4) mod 8 =` **`5` (`OUT`)**.

- **Clue 5 (`E` faces `OUT` $\to$ left = CCW!):** `F = (5 - 1) mod 8 =` **`4` (`IN`)**.

- **Remaining slots:** `2 (IN)` and `3 (OUT)`.

- **Clue 6:** `G` faces `IN` $\implies$ **`G = 2` (`IN`)**, leaving **`H = 3` (`OUT`)**.

```text
             [0: A (IN)]
     [7: D (OUT)]    [1: C (OUT)]
  [6: B (IN)]            [2: G (IN)]
     [5: E (OUT)]    [3: H (OUT)]
             [4: F (IN)]
```

- **Full clue check:** `B=6` (2nd right of `A IN`) ✓; `C=1` (3rd left of `B IN`) ✓; `D=7` (2nd left of `C OUT`) ✓; `E=5` (opp `C=1`) ✓; `F=4` (imm left of `E OUT`) ✓; `G=2 (IN)` ✓.

---

### Puzzle 4: Rectangular Table (Corners `IN`, Mid-Edges `OUT`)

**Setup:** Eight people `M, N, O, P, Q, R, S, T` sit around a rectangular table: **`4` at corners facing `IN`** (even slots `0, 2, 4, 6`), and **`4` at the middle of sides facing `OUT`** (odd slots `1, 3, 5, 7`).

**Clues:**
1. `M` sits at a **corner**.
2. `N` sits **directly opposite** `M`.
3. `O` sits at a **mid-edge**, immediately to the **left** of `M`.
4. `P` sits **2nd to the left** of `O`.
5. `Q` sits **directly opposite** `P`.
6. `R` sits **2nd to the right** of `N`.
7. `S` sits at a **corner**.

**Step-by-Step Solution:**

- **Fix `M` at top-left corner `0` (`IN`).**

- **Clue 2:** `N = (0 + 4) mod 8 =` **`4` (BR corner, `IN`)**.

- **Clue 3 (`M` faces `IN` $\to$ left = CW):** `O = (0 + 1) mod 8 =` **`1` (Top mid, `OUT`)**.

- **Clue 4 (`O` faces `OUT` $\to$ left = CCW):** `P = (1 - 2) mod 8 =` **`7` (Left mid, `OUT`)**.

- **Clue 5:** `Q = (7 + 4) mod 8 =` **`3` (Right mid, `OUT`)**.

- **Clue 6 (`N` faces `IN` $\to$ right = CCW):** `R = (4 - 2) mod 8 =` **`2` (TR corner, `IN`)**.

- **Remaining seats:** `5 (Bot mid, OUT)` and `6 (BL corner, IN)`.

- **Clue 7:** `S` sits at a corner $\implies$ **`S = 6` (BL corner, `IN`)**, leaving **`T = 5` (Bot mid, `OUT`)**.

```text
  [0: M (IN)] --- [1: O (OUT)] --- [2: R (IN)]
       |                                |
  [7: P (OUT)]                     [3: Q (OUT)]
       |                                |
  [6: S (IN)] --- [5: T (OUT)] --- [4: N (IN)]
```

- **Full clue check:** `M=0` corner ✓; `N=4` opp `M` ✓; `O=1` mid, imm left of `M IN` ✓; `P=7` 2nd left of `O OUT` ✓; `Q=3` opp `P` ✓; `R=2` 2nd right of `N IN` ✓; `S=6` corner ✓.

---

## 4. Common Mistakes and Misconceptions

- **Using CW = Left for people facing *outward*.**
  - *Fix:* Always verify whose direction the clue references! `IN`: Left = CW. `OUT`: Left = CCW.

- **Forgetting to check mod $n$ wrapping** (e.g., `1 - 2` on an 8-seat circle is `7`, NOT `-1`!).
  - *Fix:* Whenever subtracting goes negative, add $n$ (`-1 + 8 = 7`).

- **Assuming opposite seats exist for odd $n$** (like `5` or `7` people around a circle).

- **Using $n!$ instead of $(n - 1)!$ for circular seating counts.**
  - *Fix:* Only when seats are **distinctly labelled** (numbered chairs) is it $n!$; unlabelled circles give $(n - 1)!$.

---

## 5. Exam Notes

### Memorisation Checklist

- [ ] Facing `IN`: **Left = CW (`+1`), Right = CCW (`-1`)**.
- [ ] Facing `OUT`: **Left = CCW (`-1`), Right = CW (`+1`)**.
- [ ] Opposite slot (even $n$): `(slot + n/2) mod n`.
- [ ] Distinct circular permutations: **`(n - 1)!`** (necklace with flips: **`(n - 1)!/2`**).
- [ ] Corners vs mid-edges: model as alternating even/odd slots mod `8`!

### Likely Exam Questions and Crisp Answers

- **Q: In how many ways can `6` people be seated around an unlabelled circular table?**
  - **A:** $(6 - 1)! = 5! = \mathbf{120}$ ways.

- **Q: In an `8`-seat circle facing inward, if `A` is at `12 o'clock`, which clock position is `3rd to A's left`?**
  - **A:** Facing IN, left is CW: `12 → 1:30 → 3:00 → 4:30` (slot **`3`** clockwise!).

- **Q: Why does rotating a circle leave all clues unchanged?**
  - **A:** All circular clues depend only on **relative offsets** around the ring, so fixing the first anchored person at `slot 0` eliminates duplicate rotations without losing generality.
