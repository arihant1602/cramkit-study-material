---
title: "Blood Relations"
summary: "Master Indian and exam family-tree terminology, generation levels, Mermaid tree notation, pointing/conversation gender traps, puzzle trees, and forward/backward coded blood relations."
---

# Blood Relations

## 1. Generation Levels and Complete Terminology Table

Always map every person onto a **generation number** relative to the speaker (`0`):

| Generation | Relative to `Self (0)` |
| --- | --- |
| **`+2`** | Grandparents (paternal & maternal), grand-uncles/aunts |
| **`+1`** | Parents, paternal/maternal uncles & aunts, parents-in-law |
| **`0`** | Self, siblings, spouse, cousins, brothers/sisters-in-law |
| **`-1`** | Sons, daughters, nephews, nieces, sons/daughters-in-law |
| **`-2`** | Grandsons, granddaughters |

### Exact Exam / Indian Family-Tree Dictionary

| Term | Exact Definition | Exam Note / Trap |
| --- | --- | --- |
| **Paternal Uncle / Aunt** | Father's brother / Father's sister (and their spouses) | Default meaning of "Uncle"/"Aunt" only if context is paternal |
| **Maternal Uncle / Aunt** | Mother's brother / Mother's sister (and their spouses) | Explicitly specify **maternal** vs **paternal** if options distinguish them! |
| **Sibling** | Full brother or sister (same parents) | Gender not specified by "sibling" alone |
| **Half-sibling** | Shares **one** biological parent | Different from step-sibling! |
| **Step-sibling** | No shared biological parent (parents married) | Mentioned only when explicitly stated |
| **Cousin** | Child of any uncle or aunt (paternal or maternal) | **Gender-neutral!** (No "cousin brother/sister" in standard logic) |
| **Nephew / Niece** | Sibling's **son** / Sibling's **daughter** | Includes spouse's sibling's children in broad usage |
| **Brother-in-law** | Spouse's brother, OR sister's husband | Check **both** meanings in MCQ options! |
| **Sister-in-law** | Spouse's sister, OR brother's wife | Check **both** meanings in MCQ options! |
| **Father/Mother-in-law** | Spouse's father / Spouse's mother | `+1` generation |
| **Son/Daughter-in-law** | Daughter's husband / Son's wife | `-1` generation |
| **Only son / Only daughter** | Only **male** child / Only **female** child | **"Only son" does NOT rule out sisters!** |
| **Only child** | Single child total (no brothers AND no sisters) | Stronger than "only son" or "only daughter" |

---

## 2. Standard Family-Tree Symbol Notation

Use a tiny consistent shorthand on scratch paper so you never lose track of genders or links:

- **Gender:** **`(+)` = Male**, **`(-)` = Female**, **`(?)` = Unknown gender** *(NEVER assume gender from an Indian/English name unless explicitly stated!)*.

- **Relationships:**
  - **Double arrow / `=`:** Married couple (`A(+) = B(-)`).
  - **Single horizontal dash `-`:** Siblings (`C(+) - D(-)`).
  - **Vertical arrow `↓`:** Parent down to child (drops **1 generation**!).

- **Mermaid visual example:** `A` (father) and `B` (mother) have son `C` and daughter `D`; `D` is married to `E`:

```mermaid
flowchart TD
    A["A (+) Father"] --- B["B (-) Mother"]
    A --> C["C (+) Son"]
    A --> D["D (-) Daughter"]
    D --- E["E (+) Son-in-law"]
```

---

## 3. All Three Exam Question Types

- **Type 1 — Pointing / Conversation Puzzles:**
  - *Strategy:* **Break the chain backward from `"my"`!** Replace `"my father's only son"` with `"myself"` (if speaker is male) or `"my brother"` (if speaker is female!).
  - **Trap #1 — Speaker gender ambiguity:** If the speaker's gender is **not stated**, `"my father's only son"` can be **either** the speaker OR the speaker's brother!
  - **Trap #2 — `"only son"` vs `"only child"`:** A woman saying *"He is the only son of my mother"* is pointing to her **brother**, NOT herself!

- **Type 2 — Paragraph / Puzzle Family Trees:**
  - *Strategy:* Draw the tree **generation by generation**; leave unknown genders as **`(?)`**; verify `"how is X related to Y"` points **from `Y` looking at `X`**!

- **Type 3 — Coded Blood Relations:**
  - *Strategy:* Check whether each symbol defines **`A` relative to `B`** (**forward**) or **`B` relative to `A`** (**backward / reversed**!), then decode left-to-right or right-to-left accordingly!

> [!CAUTION]
> **Direction Trap — `"How is A related to B?"` vs `"How is B related to A?"`:**
> - `"How is A related to B?"` asks **what `B` calls `A`**!
> - If `A` is the father of `B`, the answer is **`Father`** (NOT `Son`), and if `A`'s gender is **`(?)`**, the answer is **`Cannot be determined`**!

---

## 4. Eight Fully Worked Problems (All 3 Types + Traps)

### Problem 1 (Type 1 — Standard Pointing)

**Question:** Pointing to a photograph of a boy, **Rohit** says, *"He is the son of the **only daughter** of my father."* How is the boy related to Rohit?

**Solution:**

- Start from `"my"` (`Rohit(+)`).

- `"my father"` $\to$ Rohit's father (`+1`).

- `"only daughter of my father"` $\to$ **Rohit's sister** (`0`, female).

- `"son of Rohit's sister"` $\to$ **Rohit's nephew** (`-1`, male).

- **Answer:** The boy is Rohit's **`Nephew`**.

---

### Problem 2 (Type 1 — Speaker Gender Ambiguity Trap!)

**Question:** Pointing to a man, **Priya** says, *"He is the **only son** of my grandfather's **only child**."* Wait — compare **(a)** Speaker is **Priya** (explicitly female) vs **(b)** Speaker is **unnamed `"a person"`** (unknown gender)!

**Solution:**

- `"my grandfather's only child"` $\to$ Speaker's **father** (or mother — assume paternal grandfather here, so **father**).

- `"only son of speaker's father"`:
  - **(a) If speaker is `Priya(-)` (female):** Her father's only son **cannot** be Priya — it must be **`Priya's brother`**!
  - **(b) If speaker is unnamed `(?)`:** The man could be **either the speaker himself** OR **the speaker's brother** $\implies$ **`Brother or Himself` (`Cannot be determined` uniquely)**!

- *(Always check whether the problem specifies the speaker's gender and whether grandfather is paternal or maternal!)*

---

### Problem 3 (Type 1 — "Only Child" Chain)

**Question:** Introducing a woman, **Arjun** says, *"Her mother is the **only daughter** of my mother-in-law."* How is Arjun related to the woman?

**Solution:**

- `"my mother-in-law"` $\to$ Arjun's wife's mother (`+1`).

- `"only daughter of my mother-in-law"` $\to$ **Arjun's wife** (`0`, female).

- `"Her mother is Arjun's wife"` $\to$ The woman is Arjun's **daughter**!

- Check question direction: *"How is **Arjun** related to the **woman**?"* $\implies$ **`Father`**.

---

### Problem 4 (Type 2 — Puzzle Family Tree with Unknown Gender)

**Question:** `A` is the father of `B`. `C` is the daughter of `B`. `D` is the brother of `B`. `E` is the son of `A`. **How is `C` related to `E`?** *(Note: `B`'s gender is NOT given!)*

**Solution:**

```mermaid
flowchart TD
    A["A (+) Father"] --> B["B (?)"]
    A --> D["D (+)"]
    A --> E["E (+)"]
    B --> C["C (-)"]
```

- `B`, `D`, and `E` are all siblings (children of `A`).

- `C` is the **daughter** of `B`, who is a sibling of `E`.

- Does `B`'s unknown gender affect `C`'s relation to `E`? **NO!** Whether `B` is male or female, a sibling's **daughter** is always a **`Niece`**!

- **Answer:** `C` is **`Niece`** of `E`! *(Contrast: if asked "How is `E` related to `B`?" $\to$ `Brother`; "How is `B` related to `E`?" $\to$ **`Cannot be determined`** — brother or sister!)*

---

### Problem 5 (Type 2 — Married-Couple Generation Puzzle)

**Question:** In a family of `6` members (`P, Q, R, S, T, U`), there are **two married couples**. `Q` is the grandmother of `U` and mother of `R`. `S` is the wife of `R` and mother of `T`. `U` is the granddaughter of `P`. How is **`P` related to `S`**?

**Solution:**

- `Q(-)` is mother of `R`, and `R` is married to `S(-)` $\implies$ **`R` must be male `R(+)`**!

- `Q(-)` is grandmother of `U`, and `P` is grandfather (`U` is granddaughter of `P`, and there are `2` married couples) $\implies$ **`P(+) = Q(-)`**!

- `R(+) = S(-)` are parents of `T(?)` and `U(-)` (2 couples total: `P=Q` and `R=S`!).

- **Relationship from `S` to `P`:** `P(+)` is the father of `S`'s husband `R(+)` $\implies$ **`Father-in-law`**.

---

### Problem 6 (Type 2 — Count-the-Gender Check)

**Question:** `M` is the mother of `N`. `N` is the sister of `O`. `O` is married to `P`. `P` is the only son of `Q`. `Q` is the daughter of `R`. How is **`M` related to `P`**?

**Solution:**

- `P(+)` is male (`only son of Q`), so spouse **`O(-)` is female**!

- `N(-)` is sister of `O(-)`; `M(-)` is mother of `N(-)` (hence mother of `O(-)` too!).

- `M(-)` is the mother of `P`'s wife `O(-)` $\implies$ **`Mother-in-law`**.

---

### Problem 7 (Type 3 — Forward Coded Blood Relations)

**Key:**
- `A + B` means `A` is the **father** of `B`.
- `A - B` means `A` is the **mother** of `B`.
- `A × B` means `A` is the **brother** of `B`.
- `A ÷ B` means `A` is the **sister** of `B`.

**Question:** In **`P + Q × R - S ÷ T`**, how is **`P` related to `T`**?

**Solution (decode left to right, tracking genders & generations!):**

- `P + Q`: `P(+)` is **father** of `Q` (`gen(P) = gen(Q) + 1`).

- `Q × R`: `Q(+)` is **brother** of `R` (same generation).

- `R - S`: `R(-)` is **mother** of `S` (`gen(R) = gen(S) + 1`).

- `S ÷ T`: `S(-)` is **sister** of `T` (same generation).

- **Chain:** `P(+)` is the **father** of `R(-)`, who is the **mother** of `T(?)`.

- **Answer:** **`Maternal Grandfather`**!

---

### Problem 8 (Type 3 — Reversed / Backward Code Trap!)

**Key:**
- **`A # B`** means **`B` is the mother of `A`** *(BACKWARD — second person is the parent!)*.

**Question:** In **`M # N # O`**, how is **`O` related to `M`**?

**Solution (read RIGHT to LEFT carefully!):**

- `N # O` $\implies$ **`O(-)` is the mother of `N`**.

- `M # N` $\implies$ **`N(-)` is the mother of `M`**.

- Combine: `O(-)` is the mother of `M`'s mother `N(-)` $\implies$ **`Maternal Grandmother`**.

- *(Trap check: reading forward would falsely make `O` the granddaughter of `M`!)*

---

## 5. Common Mistakes and Misconceptions

- **Assuming gender from a name** (e.g., assuming "Kiran" or "Sonal" is male/female).
  - *Fix:* Only explicit words (`son, wife, he, mother, brother`) fix gender — otherwise mark **`(?)`**!

- **Equating `"only son"` with `"only child"`.**
  - *Fix:* `"Only son"` allows sisters; `"only child"` allows zero siblings.

- **Answering `"how is B related to A"` when asked `"how is A related to B"`.**
  - *Fix:* Circle the **first** name asked — answer what the **second** person calls the **first**!

- **Ignoring backward-coded operators (`A # B` meaning `B` is parent of `A`).**
  - *Fix:* Write an arrow from **parent to child** for every symbol separately before linking the chain.

---

## 6. Exam Notes

### Memorisation Checklist

- [ ] Track **`(+) / (-) / (?)`** AND **generation level** (`+2` to `-2`).
- [ ] `"only son"` $\ne$ `"only child"`.
- [ ] Cousin = **gender-neutral**; Brother/Sister-in-law has **2 meanings each**.
- [ ] Pointing puzzles: unwrap backward starting from **`"my"`**.
- [ ] Coded puzzles: check **forward (`A → B`)** vs **backward (`B → A`)** BEFORE chaining.
- [ ] `"How is X related to Y?"` = what **`Y` calls `X`**.

### Likely Exam Questions and Crisp Answers

- **Q: If a question says `"A is the father of B"` and asks `"How is B related to A?"`, what is the exact answer?**
  - **A:** **`Cannot be determined`** (or **`Son or Daughter`**), because `B`'s gender is not given!

- **Q: In a coded rule where `A @ B` means `"B is the sister of A"`, does `P @ Q` tell you `P`'s gender?**
  - **A:** **No** — it fixes `Q` as female `(-)`, while `P`'s gender stays **`(?)`**.

- **Q: What is the difference between `Maternal Uncle` and `Paternal Uncle`?**
  - **A:** Maternal uncle = **mother's brother**; paternal uncle = **father's brother**.
