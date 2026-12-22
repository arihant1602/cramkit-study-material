---
title: "Functional Dependencies and Armstrong's Axioms"
summary: "Formal definition of functional dependencies, trivial/non-trivial classification, Armstrong's three axioms with soundness and completeness proofs of derived rules, attribute closure, and systematic candidate-key finding via L/R/LR/N classification."
---

# Functional Dependencies and Armstrong's Axioms

Informal guidelines tell us *"avoid redundancy"*, yet how do we **prove mathematically** that one table design has anomalies and another does not?

**Functional Dependencies (FDs)** turn real-world business rules (*"each StudentID maps to exactly one Name"*) into crisp algebra that lets us compute **all candidate keys**, prove schema properties, and run **normalization algorithms** with zero guesswork.

---

## 1. Formal Definition of a Functional Dependency

Let $R$ be a relation schema and $X, Y \subseteq R$ be subsets of its attributes. A **functional dependency** $X \to Y$ (*"$X$ functionally determines $Y$"*, or *"$Y$ is functionally dependent on $X$"*) holds on $R$ if, for **every valid relation state $r(R)$** and **any two tuples $t_1, t_2 \in r(R)$**:

$$t_1[X] = t_2[X] \implies t_1[Y] = t_2[Y]$$

- **$X$** is called the **determinant**.
- **$Y$** is called the **dependent**.
- **Schema-level rule, NOT snapshot-level!**
  - Observing one small sample table *cannot prove* $X \to Y$ holds universally (it can only **disprove** $X \to Y$ if two rows share $X$ and differ in $Y$!).
  - *Example:* In 5 employees who happen to have unique first names, `FirstName -> Salary` is still **false** as a domain rule.

### Trivial, Non-Trivial, and Completely Non-Trivial FDs

| Type | Formal Condition | Example | Significance |
| :--- | :--- | :--- | :--- |
| **Trivial FD** | $Y \subseteq X$ | $\{A, B\} \to A$ | Always holds mathematically; carries zero domain constraint. |
| **Non-Trivial FD** | $Y \not\subseteq X$ | $\{A, B\} \to \{B, C\}$ | Contains at least one new attribute on the RHS. |
| **Completely Non-Trivial FD** | $X \cap Y = \emptyset$ | $A \to B$ | Zero overlap between LHS and RHS (purest constraint). |

- **Relation to Keys:** $K$ is a **superkey** of $R$ if and only if $K \to R$ holds (meaning $K$ functionally determines *every* attribute in $R$).

---

## 2. Armstrong's Axioms (Inference Rules)

Given an explicit set of FDs $F$, additional implicit FDs always follow logically. The set of **all** FDs implied by $F$ (including $F$ itself) is the **closure of $F$**, denoted **$F^+$**.

**William W. Armstrong (1974)** proved that just **three primary axioms** (IR1–IR3) are both:
- **Sound:** Every FD deduced using them is guaranteed to be logically valid (no false FDs).
- **Complete:** Every logically valid FD in $F^+$ can be deduced using *only* these three axioms.

### The 3 Primary Axioms (IR1–IR3)

1. **IR1 — Reflexivity:**
   - If $Y \subseteq X$, then $X \to Y$.
   - *Example:* $\{A, B\} \to A$.

2. **IR2 — Augmentation:**
   - If $X \to Y$, then $XZ \to YZ$ for any attribute set $Z$.
   - *(Equivalent weak form: $XZ \to Y$ also follows by Reflexivity + Transitivity.)*
   - *Example:* If `EmpID -> Name`, then `{EmpID, DeptID} -> {Name, DeptID}`.

3. **IR3 — Transitivity:**
   - If $X \to Y$ and $Y \to Z$, then $X \to Z$.
   - *Example:* `EmpID -> DeptID` and `DeptID -> DeptLoc` $\implies$ `EmpID -> DeptLoc`.

### Derived Inference Rules — With Full Proofs

Using only IR1–IR3, we prove **four essential shortcut rules** (often tested as proof questions!):

#### IR4 — Decomposition (Projective) Rule
- **Claim:** If $X \to YZ$, then $X \to Y$ and $X \to Z$.
- **Proof:**
  1. $X \to YZ$ *(Given)*
  2. $YZ \to Y$ *(IR1 Reflexivity, since $Y \subseteq YZ$)*
  3. $X \to Y$ *(IR3 Transitivity on 1, 2)*
  4. $YZ \to Z$ *(IR1 Reflexivity, since $Z \subseteq YZ$)*
  5. $X \to Z$ *(IR3 Transitivity on 1, 4)* $\quad \blacksquare$

> [!WARNING]
> **Decomposition works ONLY on the RHS!**
> If $XY \to Z$, you **CANNOT** conclude $X \to Z$ or $Y \to Z$! (For instance, `{StudentID, CourseID} -> Grade` does **not** mean `StudentID -> Grade`.)

#### IR5 — Union (Additive) Rule
- **Claim:** If $X \to Y$ and $X \to Z$, then $X \to YZ$.
- **Proof:**
  1. $X \to Y$ *(Given)*
  2. $X \to Z$ *(Given)*
  3. $X \to XY$ *(IR2 Augmentation on 1 with $X$, since $XX = X$)*
  4. $XY \to YZ$ *(IR2 Augmentation on 2 with $Y$)*
  5. $X \to YZ$ *(IR3 Transitivity on 3, 4)* $\quad \blacksquare$

#### IR6 — Pseudotransitivity Rule
- **Claim:** If $X \to Y$ and $WY \to Z$, then $WX \to Z$.
- **Proof:**
  1. $X \to Y$ *(Given)*
  2. $WY \to Z$ *(Given)*
  3. $WX \to WY$ *(IR2 Augmentation on 1 with $W$)*
  4. $WX \to Z$ *(IR3 Transitivity on 3, 2)* $\quad \blacksquare$

#### IR7 — Composition Rule *(Bonus Derived Rule)*
- **Claim:** If $X \to Y$ and $W \to Z$, then $XW \to YZ$.
- **Proof:**
  1. $XW \to YW$ *(IR2 Augmentation on $X \to Y$ with $W$)*
  2. $YW \to YZ$ *(IR2 Augmentation on $W \to Z$ with $Y$)*
  3. $XW \to YZ$ *(IR3 Transitivity on 1, 2)* $\quad \blacksquare$

---

## 3. Attribute Closure ($X^+$) Algorithm

Computing the entire FD closure $F^+$ explodes exponentially ($O(2^{2n})$). In practice, testing keys, membership, and covers uses **Attribute Closure $X^+$**—the set of all attributes functionally determined by $X$ under $F$—in polynomial time!

### Algorithm: Compute $X^+_F$

```text
Input:  Attribute set X, FD set F
Output: Closure X+ under F

1. Initialize result := X
2. Repeat:
     For each FD (A -> B) in F:
       If A is a subset of result:
         result := result ∪ B
   Until result stops changing in a full pass
3. Return result
```

- **Key Membership Theorem:** $X \to Y \in F^+ \iff Y \subseteq X^+_F$.
- **Superkey Test:** $X$ is a superkey of $R \iff X^+_F = R$.
- **Complexity:** Simple loop runs in $O(|F| \cdot |R|)$ time (linear with an optimized queue implementation).

---

## 4. Finding ALL Candidate Keys Systematically (L / R / LR / N Method)

Guessing candidate keys on an 8-attribute schema misses keys easily. Partition every attribute of $R$ into **four disjoint buckets** based on where it appears in **non-trivial FDs** of $F$:

| Bucket | Appears on LHS? | Appears on RHS? | Key Role |
| :--- | :--- | :--- | :--- |
| **`L` (Left only)** | Yes | **No** | **Essential** — MUST be in *every* candidate key! |
| **`N` (Neither)** | **No** | **No** | **Essential** — MUST be in *every* candidate key! |
| **`R` (Right only)** | **No** | Yes | **Never** in any candidate key (always derivable from LHSs)! |
| **`LR` (Both sides)** | Yes | Yes | **Optional** — test combinations with `(L ∪ N)`! |

### Systematic Candidate-Key Algorithm

1. Compute **`Essential = L ∪ N`**.
   - *(Note: Simplify trivial parts first, e.g., ignore `A` on RHS if `AB -> A`.)*

2. Compute **`Essential+`**:
   - If `Essential+ = R`, then **`Essential` is the UNIQUE candidate key** — stop!

3. Otherwise, add attributes from **`LR`** level by level (all size-1 subsets first, then size-2, up to size `|LR|`):
   - Never test any superset of an already-found candidate key!
   - Stop once no minimal untested combination remains.

4. **Classify attributes:**
   - **Prime attribute:** Appears in **at least one** candidate key.
   - **Non-prime attribute:** Appears in **no** candidate key.

> [!IMPORTANT]
> **Watch Out for Cyclic / Empty-Essential Cases!**
> When `L ∪ N = ∅` (every attribute appears on both LHS and RHS, like `A -> B, B -> C, C -> D, D -> A`), **do not panic**—start testing single attributes from `LR` directly!

---

## 5. Worked Examples (All Verified in Python)

### Worked Example 1: Multi-Key 8-Attribute Schema + Armstrong Proofs

**Given:** $R(A, B, C, D, E, F, G, H)$ and $F = \{AB \to C,\; B \to D,\; CD \to E,\; CE \to GH,\; G \to A\}$.

#### Part A — Classify Attributes & Find All Candidate Keys

- **LHS attributes:** $\{A, B, C, D, E, G\}$
- **RHS attributes:** $\{A, C, D, E, G, H\}$
- **Buckets:**
  - `L` (LHS only): $\{B\}$
  - `N` (neither): $\{F\}$
  - `R` (RHS only): $\{H\}$ *(never in any CK)*
  - `LR` (both): $\{A, C, D, E, G\}$

- **Step 1:** `Essential` = $\{B, F\}$.
  - $\{B, F\}^+ = \{B, F\} \xrightarrow{B \to D} \{B, D, F\} \neq R$.
  - *Notice:* Because $B$ *already* determines $D$, adding $D$ can **never** help reach new attributes—skip $D$!

- **Step 2:** Test 1-attribute additions from remaining `LR` = $\{A, C, E, G\}$:
  - **$\{A, B, F\}^+$:** $\{A, B, F\} \xrightarrow{AB \to C} \{A, B, C, F\} \xrightarrow{B \to D} \{A, B, C, D, F\} \xrightarrow{CD \to E} \{A, B, C, D, E, F\} \xrightarrow{CE \to GH} R$. → **CK₁ = `ABF`**!
  - **$\{B, C, F\}^+$:** $\{B, C, F\} \xrightarrow{B \to D} \{B, C, D, F\} \xrightarrow{CD \to E} \{B, C, D, E, F\} \xrightarrow{CE \to GH} \{B, C, D, E, F, G, H\} \xrightarrow{G \to A} R$. → **CK₂ = `BCF`**!
  - **$\{B, F, G\}^+$:** $\{B, F, G\} \xrightarrow{G \to A} \{A, B, F, G\} \xrightarrow{AB \to C} \{A, B, C, F, G\} \xrightarrow{B \to D} \{A, B, C, D, F, G\} \xrightarrow{CD \to E} \{A, B, C, D, E, F, G\} \xrightarrow{CE \to GH} R$. → **CK₃ = `BFG`**!
  - **$\{B, E, F\}^+$:** $\{B, D, E, F\} \neq R$.

- **Step 3:** Can any size-2 addition avoid `A`, `C`, and `G`? Only $\{B, D, E, F\}$, whose closure is still $\{B, D, E, F\} \neq R$. **Done!**

- **Final Results:**
  - **Candidate Keys:** **`{ABF, BCF, BFG}`**
  - **Prime Attributes:** **`{A, B, C, F, G}`**
  - **Non-Prime Attributes:** **`{D, E, H}`**
  - **Total Superkeys:** Must contain `{B, F}` (1 way), at least one of `{A, C, G}` ($2^3 - 1 = 7$ ways), and any subset of `{D, E, H}` ($2^3 = 8$ ways) $\implies 7 \times 8 = \mathbf{56}$.

#### Part B — Formal Armstrong Proof: Derive $AB \to EH$ from $F$

1. $AB \to C$ *(Given)*
2. $B \to D$ *(Given)*
3. $AB \to AD$ *(IR2 Augmentation on 2 with $A$)*
4. $AD \to D$ *(IR1 Reflexivity)*
5. $AB \to D$ *(IR3 Transitivity on 3, 4)*
6. $AB \to CD$ *(IR5 Union on 1, 5)*
7. $CD \to E$ *(Given)*
8. $AB \to E$ *(IR3 Transitivity on 6, 7)*
9. $AB \to CE$ *(IR5 Union on 1, 8)*
10. $CE \to GH$ *(Given)*
11. $AB \to GH$ *(IR3 Transitivity on 9, 10)*
12. $AB \to H$ *(IR4 Decomposition on 11)*
13. **$AB \to EH$** *(IR5 Union on 8, 12)* $\quad \blacksquare$

### Worked Example 2: Subtle Cycle (`R(A, B, C, D, E)`)

**Given:** $F = \{A \to B,\; BC \to D,\; D \to A,\; C \to E\}$.

- **Buckets:** `L` = $\{C\}$, `N` = $\emptyset$, `R` = $\{E\}$, `LR` = $\{A, B, D\}$.
- **Essential:** $\{C\}^+ = \{C, E\} \neq R$.
- **Add 1 from `LR`:**
  - $\{A, C\}^+ = \{A, C\} \xrightarrow{A \to B} \{A, B, C\} \xrightarrow{BC \to D} \{A, B, C, D\} \xrightarrow{C \to E} R$ → **CK₁ = `AC`**
  - $\{B, C\}^+ = \{B, C\} \xrightarrow{BC \to D} \{B, C, D\} \xrightarrow{D \to A} \{A, B, C, D\} \xrightarrow{C \to E} R$ → **CK₂ = `BC`**
  - $\{C, D\}^+ = \{C, D\} \xrightarrow{D \to A} \{A, C, D\} \xrightarrow{A \to B} \{A, B, C, D\} \xrightarrow{C \to E} R$ → **CK₃ = `CD`**
- **Candidate Keys:** **`{AC, BC, CD}`** | **Prime:** `{A, B, C, D}` | **Non-prime:** `{E}` | **Total Superkeys:** $(2^3 - 1) \times 2^1 = \mathbf{14}$.

### Worked Example 3: Pure Cycle (Empty Essential Set)

**Given:** $R(A, B, C, D)$, $F = \{A \to B,\; B \to C,\; C \to D,\; D \to A\}$.

- **Buckets:** `L` = $\emptyset$, `N` = $\emptyset$, `R` = $\emptyset$, `LR` = $\{A, B, C, D\}$.
- Every single attribute reaches all 4: $A^+ = B^+ = C^+ = D^+ = R$.
- **Candidate Keys:** **`{A, B, C, D}`** (4 singleton CKs!) | **Total Superkeys:** $2^4 - 1 = \mathbf{15}$.

### Worked Example 4: Isolated Attribute (`N` Bucket)

**Given:** $R(A, B, C, D, E)$, $F = \{AB \to C,\; C \to D,\; D \to B\}$.

- Notice $E$ appears in **zero** FDs!
- **Buckets:** `L` = $\{A\}$, `N` = $\{E\}$, `R` = $\emptyset$, `LR` = $\{B, C, D\}$.
- **Essential:** $\{A, E\}^+ = \{A, E\} \neq R$.
- **Candidate Keys:** **`{ABE, ACE, ADE}`** | **Total Superkeys:** $2^3 - 1 = \mathbf{7}$.

---

## 6. Common Mistakes & Misconceptions

- **Mistake 1: Splitting the LHS of an FD.**
  - *Fix:* `AB -> C` does **NOT** imply `A -> C` or `B -> C`. Only the **RHS** decomposes!

- **Mistake 2: Forgetting isolated (`N`) attributes when finding candidate keys.**
  - *Fix:* An attribute missing from every FD is **not** "optional"—it can never be derived, so it **must** appear in *every* candidate key!

- **Mistake 3: Assuming $X \to Y$ is valid just because a 5-row sample table satisfies it.**
  - *Fix:* FDs come from **domain semantics**. Sample rows can only *refute* an FD, never *prove* it.

- **Mistake 4: Treating Armstrong's Augmentation as requiring *both* sides to drop attributes.**
  - *Fix:* If $X \to Y$, then $XZ \to YZ$ (and $XZ \to Y$). Never drop an attribute from $X$!

---

## 7. Exam Notes

### Memorisation Checklist

- [ ] Formal FD definition: $t_1[X] = t_2[X] \implies t_1[Y] = t_2[Y]$ across all valid states
- [ ] Trivial ($Y \subseteq X$), non-trivial ($Y \not\subseteq X$), completely non-trivial ($X \cap Y = \emptyset$)
- [ ] **Armstrong's 3 Primary Axioms**: Reflexivity, Augmentation, Transitivity (sound & complete)
- [ ] **4 Derived Rules + Proofs**: Decomposition, Union, Pseudotransitivity, Composition
- [ ] **Attribute closure $X^+$** algorithm & superkey test ($X^+ = R$)
- [ ] **L / R / LR / N** candidate-key method (`Essential = L ∪ N`, never drop `N`!) + prime vs. non-prime

### Likely Exam Questions & Crisp Answers

1. **What does it mean to say Armstrong's Axioms are *sound* and *complete*?**
   - *Sound:* Every FD inferred by the axioms is genuinely valid in all relations satisfying $F$.
   - *Complete:* Every valid FD logically implied by $F$ (all of $F^+$) can be derived solely by repeated application of those three axioms.

2. **Prove the Pseudotransitivity Rule using only Armstrong's three primary axioms.**
   - Given $X \to Y$ and $WY \to Z$. By Augmentation (IR2) with $W$ on $X \to Y$, get $WX \to WY$. By Transitivity (IR3) on $WX \to WY$ and $WY \to Z$, get $WX \to Z$.

3. **Why can a sample table disprove an FD but never prove one?**
   - Finding two tuples with $t_1[X] = t_2[X]$ and $t_1[Y] \neq t_2[Y]$ immediately violates the FD. Absence of violations in one snapshot only shows coincidence—future valid rows might still break it.

4. **In `R(A, B, C, D, E)`, if attribute `E` does not appear in any FD, can `E` be omitted from a candidate key?**
   - **No.** Because `E` never appears on the RHS of any non-trivial FD, nothing else determines `E`; therefore `E` must appear in **every** candidate key.
