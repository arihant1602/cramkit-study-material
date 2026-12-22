---
title: "BCNF, 4NF, and 5NF (Higher Normal Forms)"
summary: "Boyce-Codd Normal Form and its dependency-preservation trade-off, Multi-Valued Dependencies and 4NF, Join Dependencies and 5NF/PJNF with a verified 3-way SPJ example, and the complete 1NF-to-5NF comparison table."
---

# BCNF, 4NF, and 5NF (Higher Normal Forms)

Even a table in **3NF** can still hold hidden redundancy—first when overlapping candidate keys leave a prime attribute determined by a non-superkey (**solved by BCNF**), then when independent multivalued facts multiply into Cartesian products (**solved by 4NF**), and finally when cyclic 3-way business rules defy binary splits (**solved by 5NF**).

```mermaid
flowchart TD
    N1["1NF: Atomic Values"] --> N2["2NF: No Partial Dependencies"]
    N2 --> N3["3NF: Superkey LHS OR Prime RHS"]
    N3 --> NB["BCNF: Superkey LHS ONLY (All FDs)"]
    NB --> N4["4NF: Superkey LHS for Every Non-Trivial MVD"]
    N4 --> N5["5NF (PJNF): Every Non-Trivial JD Implied by CKs"]
```

*(Every higher normal form strictly implies all lower ones: $5\text{NF} \implies 4\text{NF} \implies \text{BCNF} \implies 3\text{NF} \implies 2\text{NF} \implies 1\text{NF}$.)*

---

## 1. Boyce-Codd Normal Form (BCNF)

### Formal Definition

A 1NF relation schema $R$ is in **Boyce-Codd Normal Form (BCNF)** iff for **every non-trivial FD $X \to Y$ in $F^+$**:

$$X \text{ is a superkey of } R$$

- **Exact difference from 3NF:** BCNF **deletes** 3NF's loophole (*"or $Y$ is a prime attribute"*).
- **When can a 3NF table fail BCNF?** Almost exclusively when $R$ has **multiple overlapping composite candidate keys** (where one non-key determinant implies part of another candidate key).
- **Eliminates:** **100%** of redundancy caused by Functional Dependencies!

### Classic Counterexample: 3NF Yet *NOT* BCNF (Loses Dependency Preservation!)

Consider `ENROLL(Student, Subject, Instructor)` where:
- A student takes multiple subjects; each instructor teaches **exactly one subject**; multiple instructors may teach the same subject.
- **FDs:** `{Student, Subject} -> Instructor` and `Instructor -> Subject`.
- **Candidate Keys:** **`{Student, Subject}`** and **`{Student, Instructor}`** (all 3 attributes are **prime**!).
- **Normal Form Check:**
  - **In 3NF?** **YES** — for violating-looking `Instructor -> Subject`, `Subject` is **prime**.
  - **In BCNF?** **NO** — `Instructor` is **NOT a superkey**!
- **Hidden Anomaly:** Repeating `(Instructor, Subject)` for every student enrolled (e.g., 200 rows all repeating *"Dr. Rao teaches DBMS"*).
- **BCNF Decomposition (on `Instructor -> Subject`):**
  - **`TEACHES(Instructor [PK], Subject)`** *(BCNF: CK = `Instructor`)*
  - **`STUDENT_INST(Student [PK], Instructor [PK])`** *(BCNF: CK = `{Student, Instructor}`, no non-trivial FDs)*
- **Critical Trade-Off Check:**
  - **Lossless?** **YES** — `TEACHES ∩ STUDENT_INST = {Instructor}`, and `Instructor -> Subject` determines `TEACHES`!
  - **Dependency-preserving?** **NO** — `{Student, Subject} -> Instructor` spans *both* tables! Checking that a student does not enroll with two different instructors for the *same* subject now requires **joining** `TEACHES` and `STUDENT_INST` on every insert!

### BCNF Decomposition Algorithm (Always Lossless, Not Always Dependency-Preserving)

```text
Input:  Relation R, FD set F
Output: Set of BCNF relations D (guaranteed LOSSLESS)

1. Start with D := { R }.
2. While some relation Q in D violates BCNF:
     Find a non-trivial FD (X -> Y) holding in Q
     such that X is NOT a superkey of Q.
     Replace Q in D with two relations:
       Q1 := X ∪ Y
       Q2 := Q \ (Y \ X)      // keep X as common join key!
3. Return D.
```

> [!TIP]
> **Binary tables are ALWAYS in BCNF!** Any 2-attribute relation $R(A, B)$ automatically satisfies BCNF (and 4NF and 5NF), because any non-trivial FD has 1 attribute on the LHS determining the other—making the LHS a candidate key!

### Worked 5-Attribute BCNF Example (Verified in Python)

**Schema:** $R(S, C, I, M, T)$ representing *(Student, Course, Instructor, Room, TimeSlot)*.
**FDs:** $F = \{SC \to I,\; I \to C,\; IT \to M,\; MT \to I\}$.

1. **Candidate Keys** (`L` = $\{S, T\}$; test adding 1 attribute):
   - **`{S, C, T}`**, **`{S, I, T}`**, **`{S, M, T}`** — all 5 attributes are **prime**!
   - Current highest NF = **3NF** (not BCNF, since none of `SC`, `I`, `IT`, `MT` contains `{S, T}`).

2. **Split 1 (violating FD `I -> C`):**
   - **$R_1(I, C)$** with $F_1 = \{I \to C\}$ → **BCNF** (binary!).
   - **$R_2(S, I, M, T)$** with $F_2 = \{IT \to M,\; MT \to I\}$ (CKs: `SIT`, `SMT` — still violates BCNF!).

3. **Split 2 (violating FD `IT -> M` on $R_2$):**
   - **$R_{2a}(I, M, T)$** with $F_{2a} = \{IT \to M,\; MT \to I\}$ → CKs are `IT` and `MT`; **both** determinants are superkeys → **BCNF!**
   - **$R_{2b}(S, I, T)$** with $F_{2b} = \emptyset$ → CK is `SIT` → **BCNF!**

4. **Property Checks:**
   - **Lossless?** **YES** — Split 1 intersection `{I} -> R₁`; Split 2 intersection `{I, T} -> R₂ₐ`. (Confirmed by Chase test!)
   - **Dependency-preserving?** **NO** — `F' = {I -> C, IT -> M, MT -> I}`. Computing `{S, C}+_{F'} = {S, C}` misses **`I`** — so **`SC -> I` is LOST**!

---

## 2. Multi-Valued Dependencies (MVDs) and 4NF

### Why BCNF Is Still Not Enough

An entity can possess **two or more independent multivalued attributes** inside one table—forcing a **Cartesian product** of rows even when **ZERO non-trivial FDs exist**!

**Example:** `COURSE_INFO(Course, Instructor, Book)` where a course has 2 instructors and 2 independent recommended books:

| Course | Instructor | Book |
| :--- | :--- | :--- |
| `DBMS` | Dr. Rao | Korth |
| `DBMS` | Dr. Rao | Navathe |
| `DBMS` | Dr. Sen | Korth |
| `DBMS` | Dr. Sen | Navathe |

- **No non-trivial FDs exist** → sole CK is the **all-key** `{Course, Instructor, Book}` → **BCNF holds vacuously!**
- **Yet redundancy explodes:** If a consultant has **5 skills, 4 cities, and 6 languages** independently, storing them in one table takes $5 \times 4 \times 6 = \mathbf{120\text{ rows}}$ instead of $5 + 4 + 6 = \mathbf{15\text{ rows}}$!

### Formal Definition of MVD ($X \twoheadrightarrow Y$)

Let $R$ be a schema with $X, Y \subseteq R$, and let $Z = R \setminus (X \cup Y)$ be the remaining attributes.

The **Multi-Valued Dependency** **$X \twoheadrightarrow Y$** (*"$X$ multidetermines $Y$"*) holds on $R$ iff for **every pair of tuples $t_1, t_2 \in r(R)$ with $t_1[X] = t_2[X]$**, there **must also exist** swapped tuples $t_3, t_4 \in r(R)$ such that:

- $t_3[X] = t_4[X] = t_1[X] = t_2[X]$
- $t_3[Y] = t_1[Y]$ and $t_3[Z] = t_2[Z]$
- $t_4[Y] = t_2[Y]$ and $t_4[Z] = t_1[Z]$

- **Intuition:** For a fixed $X$, the set of $Y$ values is **completely independent** of the set of $Z$ values—every $Y$ must pair with every $Z$!

### Trivial vs. Non-Trivial MVDs

- **Trivial MVD:** $Y \subseteq X$ **OR** $X \cup Y = R$ (no independent $Z$ remains!).
- **Non-Trivial MVD:** $Y \not\subseteq X$ **AND** $X \cup Y \subsetneq R$ (requires **at least 3 attributes**!).

### Key MVD Inference Rules

- **Complementation:** If $X \twoheadrightarrow Y$, then **$X \twoheadrightarrow R \setminus (X \cup Y)$** (MVDs always occur in symmetric pairs—e.g., `Course ->> Instructor` implies `Course ->> Book`!).
- **Replication (FD → MVD):** If $X \to Y$, then **$X \twoheadrightarrow Y$** (every FD is a special case of an MVD!).
- **Augmentation:** If $X \twoheadrightarrow Y$ and $W \subseteq Z$, then $XZ \twoheadrightarrow YW$.
- **Transitivity:** If $X \twoheadrightarrow Y$ and $Y \twoheadrightarrow Z$, then $X \twoheadrightarrow (Z \setminus Y)$.

### Fourth Normal Form (4NF — Ronald Fagin, 1977)

**Formal Definition:** A relation schema $R$ is in **4NF** iff for **every non-trivial MVD $X \twoheadrightarrow Y$** holding on $R$:

$$X \text{ is a superkey of } R$$

- **Lossless 4NF Decomposition Rule:** Whenever non-trivial $X \twoheadrightarrow Y$ violates 4NF, decompose $R$ into:
  - **$R_1 = X \cup Y$**
  - **$R_2 = R \setminus (Y \setminus X)$** *(i.e., $X \cup Z$)*
- *(Theorem: $(R_1, R_2)$ is lossless **if and only if** $R_1 \cap R_2 \twoheadrightarrow (R_1 \setminus R_2)$ holds in $R$!)*

### Worked 4NF Decomposition (Verified in Python)

- `COURSE_INFO(Course, Instructor, Book)` has non-trivial `Course ->> Instructor` (`Course` is NOT a superkey).
- Decompose into:
  - **`COURSE_INST(Course [PK], Instructor [PK])`** = `{(DBMS, Dr. Rao), (DBMS, Dr. Sen)}` *(binary → 4NF!)*
  - **`COURSE_BOOK(Course [PK], Book [PK])`** = `{(DBMS, Korth), (DBMS, Navathe)}` *(binary → 4NF!)*
- Rejoining on `Course` reconstructs the **exact 4 original rows**!
- **3-MVD example:** For `CONSULTANT(EmpID, Skill, City, Lang)` with `EmpID ->> Skill`, `EmpID ->> City`, `EmpID ->> Lang`:
  - Split once on `EmpID ->> Skill` → `EMP_SKILL(EmpID, Skill)` + `(EmpID, City, Lang)`.
  - Split again on `EmpID ->> City` → `EMP_CITY(EmpID, City)` + `EMP_LANG(EmpID, Lang)`.
  - Cuts 120 rows (for $5 \times 4 \times 6$) down to just **15 rows**!

---

## 3. Join Dependencies (JDs) and 5NF (PJNF)

### Hierarchy of Dependencies

- **Every FD is an MVD** (special case: set size = 1).
- **Every MVD is a JD** (special case: $n = 2$ decomposition, $X \twoheadrightarrow Y \iff *(XY, XZ)$).
- **The reverse is false!** Some schemas cannot be split losslessly into **2** tables, yet **can** be split losslessly into **3 or more** tables!

### Join Dependency (JD)

Let $R_1, R_2, \dots, R_n$ be subsets of $R$ whose union is $R$. A **Join Dependency** denoted **$*(R_1, R_2, \dots, R_n)$** (or $\bowtie(R_1, \dots, R_n)$) holds on $R$ iff **every valid instance $r(R)$** satisfies:

$$r = \Pi_{R_1}(r) \bowtie \Pi_{R_2}(r) \bowtie \dots \bowtie \Pi_{R_n}(r)$$

- **Trivial JD:** Some projection $R_i$ equals the **entire** relation $R$ ($R_i = R$).
- **Non-Trivial JD:** Every $R_i$ is a **proper subset** of $R$.

### Fifth Normal Form / Project-Join Normal Form (5NF / PJNF — Ronald Fagin, 1979)

**Formal Definition:** A relation schema $R$ is in **5NF (PJNF)** iff **every non-trivial Join Dependency $*(R_1, R_2, \dots, R_n)$** holding on $R$ is **implied by the candidate keys** of $R$—meaning every component projection $R_i$ is a **superkey of $R$**.

- A 5NF relation **cannot** be decomposed further without losing data or creating spurious tuples (ultimate projection-join normal form).

### Worked 5NF Example: Cyclic `SUPPLIER_PART_PROJECT` (Verified in Python!)

Consider `SPJ(S, P, J)` governed by the **symmetric cyclic rule**:
- *"If Supplier $s$ supplies Part $p$, AND Part $p$ is used in Project $j$, AND Supplier $s$ supplies to Project $j$, THEN $(s, p, j)$ **must** appear in `SPJ`."*
- This rule is **precisely** the 3-way Join Dependency **$*((S, P),\; (P, J),\; (S, J))$**.

**Valid 4-Tuple Instance $r$** (obeys the cyclic rule):

| S | P | J |
| :--- | :--- | :--- |
| `S1` | `P1` | `J1` |
| `S1` | `P2` | `J2` |
| `S2` | `P1` | `J2` |
| `S1` | `P1` | `J2` |

*(Check why `(S1, P1, J2)` is required: `S1` supplies `P1` [Row 1], `P1` used in `J2` [Row 3], and `S1` supplies `J2` [Row 2]!)*

#### Step 1 — Confirm `SPJ` Is Already in 4NF

- **No FDs:** No 1- or 2-attribute set determines the third → all-key CK `(S, P, J)` → **BCNF satisfied**.
- **No non-trivial MVDs:** Test $S \twoheadrightarrow P$: for `S1`, parts = `{P1, P2}` and projects = `{J1, J2}`. If true, `(S1, P2, J1)` would have to exist — **FALSE!** By symmetry, no non-trivial MVD holds → **4NF satisfied**!

#### Step 2 — Prove 2-Way Decomposition FAILS (Spurious Tuple!)

- **`SP`** = `{(S1, P1), (S1, P2), (S2, P1)}`
- **`PJ`** = `{(P1, J1), (P1, J2), (P2, J2)}`
- Compute **`SP ⋈ PJ`** (5 tuples):
  - `(S1, P1, J1)` ✓
  - `(S1, P1, J2)` ✓
  - `(S1, P2, J2)` ✓
  - `(S2, P1, J2)` ✓
  - **`(S2, P1, J1)` ← SPURIOUS (NOT in $r$)!**

#### Step 3 — Decompose Into 3 Binary 5NF Tables & Verify Exact Join!

- **`SP(S [PK], P [PK])`** = `{(S1, P1), (S1, P2), (S2, P1)}` *(binary → 5NF)*
- **`PJ(P [PK], J [PK])`** = `{(P1, J1), (P1, J2), (P2, J2)}` *(binary → 5NF)*
- **`SJ(S [PK], J [PK])`** = `{(S1, J1), (S1, J2), (S2, J2)}` *(binary → 5NF)*

Join `T = (SP ⋈ PJ)` with **`SJ`** on `(S, J)`:
- `(S1, P1, J1)`: `(S1, J1) ∈ SJ` → **KEEP**
- `(S1, P1, J2)`: `(S1, J2) ∈ SJ` → **KEEP**
- `(S1, P2, J2)`: `(S1, J2) ∈ SJ` → **KEEP**
- `(S2, P1, J2)`: `(S2, J2) ∈ SJ` → **KEEP**
- **`(S2, P1, J1)`: `(S2, J1) ∉ SJ` → ELIMINATED!**

Result = **`{(S1, P1, J1), (S1, P2, J2), (S2, P1, J2), (S1, P1, J2)} = r` (100% LOSSLESS!)**

> [!WARNING]
> **Careful With Textbook / Slide 3-Row SPJ Examples!**
> Some slide decks print a 3-row table like `{(Smith, Nut, A), (Smith, Bolt, B), (Jones, Nut, A)}` and claim `SP ⋈ PJ` creates a spurious `(Smith, Nut, B)`. Running the actual join shows `(Nut, B)` is not even in `PJ`, so `SP ⋈ PJ` produces **zero** spurious tuples on those 3 rows! Always verify the **4-row cyclic instance above** (like Elmasri & Navathe / Python check) when demonstrating a genuine 2-way failure vs. 3-way lossless join.

### Practical Note on 5NF in Industry

- Most production OLTP databases stop at **3NF or BCNF** (rarely hitting genuine non-trivial cyclic 3-way JDs).
- Clean ER modeling naturally separates independent `M:N` binary associations—preventing 4NF and 5NF violations upfront.

---

## 4. Complete Normal Forms Comparison Table (1NF → 5NF)

| Normal Form | Prerequisite | Dependency Eliminated | Formal Condition | Lossless? | Dependency Preserving? | Typical Use |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **1NF** | Relation | Repeating groups / multivalued / composite | Every attribute holds atomic single values | Yes | Yes | Minimum requirement for all RDBMS tables |
| **2NF** | 1NF | **Partial** FD | No non-prime attr depends on proper subset of any CK | Yes | Yes | Intermediate cleanup for composite keys |
| **3NF** | 2NF (or 1NF) | **Transitive** FD (to non-prime) | For every non-trivial $X \to Y$: $X$ is SK **OR** $Y \setminus X$ all prime | **Always** | **Always** (3NF Synthesis) | Standard industry target for OLTP |
| **BCNF** | 3NF | **All** non-SK FDs | For every non-trivial $X \to Y$: **$X$ is SK** | **Always** | **Not always** | Strict FD-redundancy elimination |
| **4NF** | BCNF | Non-trivial **MVD** ($X \twoheadrightarrow Y$) | For every non-trivial $X \twoheadrightarrow Y$: **$X$ is SK** | **Always** | N/A (MVDs preserved) | Eliminating independent Cartesian products |
| **5NF (PJNF)** | 4NF | Non-trivial **JD** ($*(R_1, \dots, R_n)$) | Every non-trivial JD is implied by CKs | **Always** | N/A (JDs) | Rare cyclic $n$-way constraints |

*(Note: Between 3NF and BCNF, 3NF is chosen when preserving a critical FD without cross-table joins outweighs minor prime-attribute redundancy; BCNF is chosen when eliminating every FD anomaly matters most.)*

---

## 5. Common Mistakes & Misconceptions

- **Mistake 1: Assuming BCNF always preserves all functional dependencies.**
  - *Fix:* BCNF **always** achieves lossless join, **NOT** always dependency preservation (`ENROLL(Student, Subject, Instructor)` loses `{Student, Subject} -> Instructor`).

- **Mistake 2: Assuming "all-key table = automatically in 4NF and 5NF."**
  - *Fix:* An all-key table is automatically in **BCNF** (no non-trivial FDs), **NOT** necessarily in 4NF (`COURSE_INFO`) or 5NF (`SPJ`)!

- **Mistake 3: Forgetting the second condition of a *trivial* MVD.**
  - *Fix:* $X \twoheadrightarrow Y$ is trivial when $Y \subseteq X$ **OR** $X \cup Y = R$ (remember binary relations have zero non-trivial MVDs!).

- **Mistake 4: Decomposing a 5NF violation into only 2 binary tables.**
  - *Fix:* A genuine cyclic 3-way JD requires splitting into **all 3** projections `(SP, PJ, SJ)` simultaneously.

---

## 6. Exam Notes

### Memorisation Checklist

- [ ] **BCNF rule**: every non-trivial $X \to Y \implies X$ is a superkey (+ BCNF decomposition algorithm)
- [ ] **3NF vs BCNF** classic counterexample (`Student, Subject, Instructor`) + lost FD trade-off
- [ ] **MVD** formal 4-tuple swap definition ($t_1, t_2 \implies t_3, t_4$) + trivial condition ($Y \subseteq X$ or $X \cup Y = R$) + complementation
- [ ] **4NF** rule ($X \twoheadrightarrow Y$ non-trivial $\implies X$ is SK) + Cartesian-product reduction
- [ ] **JD** definition ($*(R_1, \dots, R_n)$) + **5NF/PJNF** rule + hierarchy ($\text{FD} \subset \text{MVD} \subset \text{JD}$)
- [ ] Verified 4-row `SPJ` table proving 2-way spurious tuple `(S2, P1, J1)` eliminated by 3-way join with `SJ`
- [ ] Complete **1NF → 2NF → 3NF → BCNF → 4NF → 5NF** table

### Likely Exam Questions & Crisp Answers

1. **Distinguish between 3NF and BCNF. Why might a designer deliberately stop at 3NF?**
   - In 3NF, $X \to Y$ is legal if $X$ is a superkey **or** $Y \setminus X$ consists of prime attributes. BCNF removes the prime-attribute exception ($X$ *must* be a superkey). Designers sometimes stop at 3NF because 3NF guarantees **dependency preservation**, avoiding costly joins to validate constraints that BCNF splits across tables.

2. **Give an example of a relation that is in BCNF yet violates 4NF.**
   - `COURSE_INFO(Course, Instructor, Book)` where a course has independent sets of instructors and recommended books. No non-trivial FDs exist (all-key → BCNF holds), yet non-trivial MVDs `Course ->> Instructor` and `Course ->> Book` violate 4NF.

3. **When is a Multi-Valued Dependency $X \twoheadrightarrow Y$ considered trivial?**
   - When $Y \subseteq X$, **OR** when $X \cup Y = R$ (no remaining independent attribute exists).

4. **How is a Join Dependency (JD) related to an MVD, and what does 5NF guarantee?**
   - An MVD $X \twoheadrightarrow Y$ is a special case of a 2-way JD $*(XY, XZ)$. **5NF (PJNF)** requires that every non-trivial JD holding on $R$ be implied by its candidate keys, eliminating cyclic multi-way redundancies that even 4NF leaves behind.
