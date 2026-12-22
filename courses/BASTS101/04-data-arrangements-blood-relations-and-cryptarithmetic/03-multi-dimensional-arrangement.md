---
title: "Multi-Dimensional Arrangement"
summary: "Master 2D/3D elimination matrices, floor-building and scheduling puzzles, cross-linking deductions, and 3 complete Python-verified unique puzzles."
---

# Multi-Dimensional Arrangement

## 1. Core Concept and Elimination-Grid Notation

Multi-dimensional puzzles assign **two or more attributes** to every entity (e.g., `Person × City × Profession`, `Floor × Person`, or `Day × Color × Subject`).

- **Standard grid notation:**
  - **`✓`** = Confirmed match — immediately fill **`✗`** in the **rest of that row AND column** inside that attribute block!
  - **`✗`** = Eliminated pair (from a negative clue like *"Dev does NOT live in Pune"*).
  - **`?`** or blank = Still open.

- **Cross-linking deduction (the killer move!):**
  - If **Entity A $\leftrightarrow$ Attribute X** (`✓`) AND **Attribute X $\leftrightarrow$ Attribute Y** (`✓`), immediately link **Entity A $\leftrightarrow$ Attribute Y** (`✓`)!
  - Conversely, if **Entity A $\leftrightarrow$ Attribute X** (`✓`) AND **Attribute X $\not\leftrightarrow$ Attribute Y** (`✗`), mark **Entity A $\not\leftrightarrow$ Attribute Y** (`✗`)!

- **Two fastest table layouts:**
  - **Pure matching (`Person × Attr1 × Attr2`):** Draw a single master **summary table** with one row per fixed primary key (Person, Floor, or Day), plus a tiny elimination grid on the side for negative clues.
  - **Floors / Days (ordered axis!):** Always make the **ordered axis (Floors `7→1` top-to-bottom, or Days `Mon→Fri`)** the fixed row spine — positional clues (*"immediately below"*, *"2 days between"*) snap right onto it!

---

## 2. Three Fully Worked Puzzles (All Verified Unique)

### Puzzle 1: `5 × 3` Matching Matrix (`Person × City × Profession`)

**Entities:**
- **People:** `Ananya, Bharat, Chitra, Dev, Esha`
- **Cities:** `Delhi, Mumbai, Pune, Chennai, Kolkata`
- **Professions:** `Doctor, Engineer, Lawyer, Teacher, Architect`

**Clues:**
1. `Ananya` lives in `Mumbai`.
2. The `Teacher` lives in `Mumbai`.
3. `Bharat` is the `Architect` and does **NOT** live in `Kolkata`.
4. `Chitra` is the `Lawyer`.
5. The `Lawyer` lives in `Kolkata`.
6. `Esha` lives in `Chennai`.
7. The `Doctor` lives in `Delhi`.

**Step-by-Step Solution:**

- **Clues 1 & 2 (cross-link!):** `Ananya → Mumbai` and `Teacher → Mumbai` $\implies$ **`Ananya = Mumbai, Teacher`**.

- **Clues 4 & 5 (cross-link!):** `Chitra → Lawyer` and `Lawyer → Kolkata` $\implies$ **`Chitra = Kolkata, Lawyer`**.

- **Clue 3:** `Bharat = Architect` (not Kolkata — already taken by Chitra!).

- **Clue 6:** `Esha = Chennai`.

- **Remaining cities:** `Delhi` and `Pune` (for `Bharat` and `Dev`).
- **Remaining professions:** `Doctor` and `Engineer` (for `Dev` and `Esha`).

- **Clue 7:** `Doctor → Delhi`.
  - Can `Esha` be the `Doctor`? **NO** (`Esha` is in `Chennai`, not `Delhi`!).
  - Can `Bharat` be the `Doctor`? **NO** (`Bharat` is the `Architect`!).
  - Therefore **`Dev = Delhi, Doctor`**!

- **Fill final blanks:**
  - Remaining city **`Pune`** $\to$ **`Bharat`**.
  - Remaining profession **`Engineer`** $\to$ **`Esha`**.

#### Solved Master Matrix

| Person | City | Profession |
| --- | --- | --- |
| **Ananya** | Mumbai | Teacher |
| **Bharat** | Pune | Architect |
| **Chitra** | Kolkata | Lawyer |
| **Dev** | Delhi | Doctor |
| **Esha** | Chennai | Engineer |

- **Clue check:** `Ananya/Mumbai/Teacher` ✓; `Bharat/Architect/not Kolkata` ✓; `Chitra/Lawyer/Kolkata` ✓; `Esha/Chennai` ✓; `Doctor/Delhi (Dev)` ✓.

---

### Puzzle 2: 7-Floor Building Puzzle

**Setup:** Seven people `J, K, L, M, N, O, P` live on Floors **`1` (ground) to `7` (top)**, one per floor.

**Clues:**
1. `L` lives on an **even-numbered floor above Floor `3`**.
2. **Exactly `2` people** live between `L` and `M`, with `M` above `L`.
3. `K` lives **immediately below** `L`.
4. **Exactly `1` person** lives between `N` and `K`.
5. `O` lives **immediately above** `N`.
6. `P` lives on an **odd-numbered floor**, and is **NOT adjacent to `M`**.
7. `J` lives **above `N`**.

**Step-by-Step Solution:**

- **Clue 1:** Even floors above `3` are **`4`** and **`6`** $\implies$ test `L = 4` vs `L = 6`.

- **Clue 2:** `M = L + 3`.
  - **Kill `L = 6`:** `M = 9` (no Floor `9`!).
  - **Only valid:** **`L = 4`**, **`M = 7`**.

- **Clue 3:** `K = L - 1` $\implies$ **`K = 3`**.

- **Clue 4:** `|N - 3| = 2` $\implies$ `N = 1` or `N = 5`.

- **Clue 5:** `O = N + 1`.
  - **Case A (`N = 5`):** `O = 6`, leaving Floors `1` and `2` for `J` and `P`. Since `P` is **odd** (Clue 6), `P = 1`, `J = 2`. Check Clue 7 (`J > N`): `2 > 5` is **FALSE** — **Case A eliminated!**
  - **Case B (`N = 1`):** `O = 2`, leaving Floors `5` and `6` for `J` and `P`.

- **Clue 6 (in Case B):** `P` is odd and not adjacent to `M = 7` (not `6`) $\implies$ **`P = 5`**, leaving **`J = 6`** (`J = 6 > N = 1` ✓!).

#### Solved Floor Stack (Top to Bottom)

| Floor | Person |
| --- | --- |
| **7** | **M** |
| **6** | **J** |
| **5** | **P** |
| **4** | **L** |
| **3** | **K** |
| **2** | **O** |
| **1** | **N** |

- **Clue check:** `L=4` (even, `>3`) ✓; `2` (`P,J`) between `L=4` & `M=7` ✓; `K=3` below `L=4` ✓; `1` (`O`) between `N=1` & `K=3` ✓; `O=2` above `N=1` ✓; `P=5` (odd, not adj `7`) ✓; `J=6 > N=1` ✓.

---

### Puzzle 3: 5-Day Schedule (`Day × Color × Subject`)

**Setup:** Five subjects (`Math, Physics, Chem, Bio, Hist`) and five theme colors (`Red, Blue, Green, Yellow, White`) are assigned one per day from **Monday to Friday**.

**Clues:**
1. `Math` is scheduled on **Wednesday**.
2. The **`Red`** day is **immediately before `Physics`**.
3. **`White`** is on **Tuesday**.
4. **Exactly `2` days** lie between `Bio` and `Chem`, with `Bio` earlier.
5. **`Green`** is on the same day as **`Chem`**.
6. **`Yellow`** is scheduled earlier than **`Blue`**.
7. `Hist` is **NOT** paired with `White`.
8. `Physics` is **NOT** on **Tuesday**.

**Step-by-Step Solution:**

- **Place direct anchors:** `Wed = Math` (Clue 1), `Tue = White` (Clue 3).

- **Clue 4 (`Chem - Bio = 3` in `Mon(1)..Fri(5)`):**
  - Only two possible `(Bio, Chem)` pairs:
    - **Case I:** `Bio = Mon (1)`, `Chem = Thu (4)` $\implies$ `Green = Thu (4)` (Clue 5).
    - **Case II:** `Bio = Tue (2)`, `Chem = Fri (5)` $\implies$ `Green = Fri (5)` (Clue 5).

- **Test Case I (`Bio=Mon, White=Tue, Math=Wed, Green/Chem=Thu`):**
  - Remaining colors for `Mon, Wed, Fri`: `Red, Yellow, Blue`.
  - Remaining subjects for `Tue, Fri`: `Physics, Hist`.
  - By Clue 7 (`Tue ≠ Hist`), `Tue = Physics` — **violates Clue 8!** **Case I eliminated!**

- **Solve Case II (`White/Bio=Tue, Math=Wed, Green/Chem=Fri`):**
  - Remaining subjects for `Mon, Thu`: `Physics, Hist`.
  - By Clue 2 (`Red` immediately before `Physics`), `Physics` **cannot** be on `Mon` $\implies$ **`Thu = Physics`**, **`Mon = Hist`**, and **`Wed = Red`**!
  - Remaining colors for `Mon, Thu`: `Yellow, Blue`.
  - By Clue 6 (`Yellow` earlier than `Blue`) $\implies$ **`Mon = Yellow`**, **`Thu = Blue`**!

#### Solved Weekly Schedule

| Day | Color | Subject |
| --- | --- | --- |
| **Mon** | Yellow | Hist |
| **Tue** | White | Bio |
| **Wed** | Red | Math |
| **Thu** | Blue | Physics |
| **Fri** | Green | Chem |

- **Clue check:** `Wed/Math` ✓; `Red(Wed)` before `Physics(Thu)` ✓; `Tue/White` ✓; `2` days (`Wed,Thu`) between `Bio(Tue)` & `Chem(Fri)` ✓; `Green=Chem(Fri)` ✓; `Yellow(Mon)` before `Blue(Thu)` ✓; `Tue≠Hist` ✓; `Tue≠Physics` ✓.

---

## 3. Common Mistakes and Misconceptions

- **Forgetting to fill `✗` across the row and column after placing a `✓`.**
  - *Fix:* Every confirmed match immediately kills all other options for that person AND that attribute!

- **Treating "2 days between `Bio` and `Chem`" as `day gap = 2` instead of `3`.**
  - *Fix:* `Tue` and `Fri` have `2` days (`Wed, Thu`) in between: `5 - 2 = 3`.

- **Dropping negative clues prematurely.**
  - *Fix:* Negative clues (`not Tue`, `not Kolkata`) are what kill invalid cases in the final step!

- **Mixing up floor numbering** (bottom-to-top `1→7` vs top-to-bottom `7→1`).
  - *Fix:* Draw Floor **`7` at the top** and Floor **`1` at the bottom** so "above" literally points UP!

---

## 4. Exam Notes

### Memorisation Checklist

- [ ] Ordered spine (`7→1` floors, `Mon→Fri` days) goes on the **rows**.
- [ ] Cross-link rule: `(A = X)` and `(X = Y)` $\implies$ **`(A = Y)`** immediately.
- [ ] Fork into max 2 cases from the tightest positional block (`Chem - Bio = 3`).
- [ ] Re-verify all clues against the final table before answering the 4–5 linked MCQs.

### Likely Exam Questions and Crisp Answers

- **Q: Why should floor puzzles always be drawn top-to-bottom (`7` down to `1`)?**
  - **A:** It aligns "above" with **up** and "below" with **down** visually, eliminating inverted index errors under time pressure.

- **Q: In a `5 × 3` matching puzzle, if `3` clues are fixed and you have `1` leftover negative clue, what is your next step?**
  - **A:** List the remaining `2` valid cases explicitly and apply the negative clue to eliminate the impossible one — never guess!
