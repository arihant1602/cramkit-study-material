---
title: "Normalization: 1NF, 2NF, and 3NF"
summary: "Full, partial, and transitive dependencies; 1NF, 2NF, and 3NF definitions and decomposition rules; lossless-join (binary and chase test) and dependency-preservation properties; 3NF synthesis algorithm; and fully worked normalization traces."
---

# Normalization: 1NF, 2NF, and 3NF

**Normalization** (introduced by **E.F. Codd**) is a step-by-step mathematical process that tests relation schemas against **Functional Dependencies** and decomposes "bad" anomaly-prone tables into smaller, clean, lossless tables.

> **Famous Mnemonic (Kent's Rule for 1NF–3NF):** *"Every non-key attribute must provide a fact about **the key** (1NF), **the whole key** (2NF), and **nothing but the key** (3NF) — so help me Codd."*

---

## 1. Key Dependency Types (Before Starting)

Assume $R$ has candidate keys $\text{CK}$ (recall: **prime** = in at least one CK; **non-prime** = in no CK):

- **Full Functional Dependency ($X \to Y$):** Removing **any** attribute $A \in X$ breaks the FD (i.e., $(X \setminus \{A\}) \nrightarrow Y$).
  - *Example:* `{StudentID, CourseID} -> Grade` (neither `StudentID` nor `CourseID` alone determines `Grade`).

- **Partial Functional Dependency ($X \to Y$):** $Y$ depends on a **proper subset** $X' \subsetneq X$ of a **composite candidate key** $X$ (so $X' \to Y$ already holds).
  - *Example:* With CK `{StudentID, CourseID}`, `StudentID -> StudentName` is a **partial dependency**!

- **Transitive Functional Dependency ($X \to Z$):** There exists an attribute set $Y$ that is **neither** a candidate key **nor** a subset of any candidate key, such that **$X \to Y$ and $Y \to Z$** (with $Z \notin XY$).
  - *Example:* `EmpID -> DeptID` and `DeptID -> DeptName` makes `DeptName` **transitively dependent** on `EmpID`!

---

## 2. First Normal Form (1NF)

### Definition & Rules

A relation schema $R$ is in **First Normal Form (1NF)** iff **every attribute domain contains only atomic (indivisible) values**, and every cell holds a **single value** from that domain:

- **Forbidden:**
  - **Multivalued attributes** (e.g., `'9840112233, 044-241100'` stuffed in one `PhoneNo` cell).
  - **Composite attributes** stored unflattened when subparts are queried separately.
  - **Repeating column groups** (`Phone1`, `Phone2`, `Phone3`).
  - **Nested relations** (tables inside cells).

### Three Ways to Fix a Non-1NF Table

1. **Separate Table *(Best Practice)*:** Move the multivalued attribute into a new table `(OwnerPK, AttrValue)` with composite PK **`(OwnerPK, AttrValue)`** — avoids duplicating other columns!
2. **Flatten into Multiple Rows *(Creates Redundancy)*:** Repeat the parent row once per atomic value and expand the PK to include the new attribute (often breaks 2NF next, forcing decomposition anyway!).
3. **Separate Fixed Columns *(Only for Strictly Fixed Small Counts)*:** E.g., `MobileNo` and `LandlineNo` — avoid if counts vary (`Skill1, Skill2, Skill3` invites `NULL`s!).

---

## 3. Second Normal Form (2NF)

### Definition

A relation $R$ is in **Second Normal Form (2NF)** iff:
1. $R$ is already in **1NF**, **AND**
2. **No non-prime attribute is partially dependent** on *any* candidate key of $R$.

*(Every non-prime attribute must be **fully functionally dependent** on **every** candidate key!)*

### Instant Shortcut

- If **every candidate key is a single attribute** (not composite), a 1NF table is **automatically in 2NF**!
- If **every attribute is prime** (no non-prime attributes exist), a 1NF table is **automatically in 2NF**!

### How to Decompose to 2NF

- Identify each partial dependency $X' \to Y$ where $X' \subsetneq \text{CK}$ and $Y$ is non-prime.
- Place $X'$ plus all attributes dependent on $X'$ (specifically its closure minus unrelated columns) into a **new relation with PK $X'$**.
- Remove the moved dependent attributes $Y$ from the original table, **keeping $X'$** inside the original table as a Foreign Key.

---

## 4. Third Normal Form (3NF)

### Informal & Formal Definitions

- **Textbook (2NF-based) view:** $R$ is in 3NF iff it is in 2NF and **no non-prime attribute is transitively dependent** on any candidate key.

- **General Formal Definition (Directly Tested — Covers 2NF Too!):**
  - A 1NF relation $R$ is in **3NF** iff for **every non-trivial FD $X \to Y$** in $F^+$, **at least one** of these **two conditions** holds:
    1. **$X$ is a superkey** of $R$, **OR**
    2. **Every attribute $A \in Y \setminus X$ is a prime attribute** (belongs to at least one candidate key of $R$).

- *Why the formal rule automatically enforces 2NF:* A partial dependency $X' \to A$ (with $X' \subsetneq \text{CK}$ and $A$ non-prime) has non-superkey LHS **and** non-prime RHS—failing **both** conditions!

> [!NOTE]
> **Watch Condition 2:** Remember that a **classic transitive dependency** $X \to Y \to Z$ violates 3NF **only when $Z$ is non-prime**! If $Z$ happens to be a **prime** attribute (part of an alternate candidate key), 3NF **allows** it (which is the exact gap **BCNF** closes in Topic 08!).

---

## 5. Two Crucial Properties of Any Decomposition

Before decomposing a schema $R$ into $D = \{R_1, R_2, \dots, R_k\}$, two mathematical properties determine whether the split is **good**:

### 5.1 Lossless-Join (Nonadditive-Join) Property — MANDATORY

- **Definition:** Rejoining the decomposed tables via natural join yields the **exact original relation**—zero spurious tuples:

$$\Pi_{R_1}(r) \bowtie \Pi_{R_2}(r) \bowtie \dots \bowtie \Pi_{R_k}(r) = r$$

- **Binary Test (Fast Shortcut for $D = \{R_1, R_2\}$):**
  - A binary decomposition of $R$ into $(R_1, R_2)$ is **lossless** iff **at least one** of the following lies in $F^+$:

$$(R_1 \cap R_2) \to (R_1 \setminus R_2) \qquad \text{OR} \qquad (R_1 \cap R_2) \to (R_2 \setminus R_1)$$

  - *(Equivalently: the common intersection $R_1 \cap R_2$ must be a **superkey of $R_1$ OR a superkey of $R_2$**!)*

- **General $k$-Way Chase Test (Tableau Algorithm — Works for ANY $k \ge 2$!):**
  1. Build a table with **columns** = all attributes $A_1, \dots, A_n$ of $R$, and **rows** = each decomposed relation $R_1, \dots, R_k$.
  2. In row $i$, column $j$: write **`a_j`** if $A_j \in R_i$; otherwise write **`b_{i,j}`**.
  3. Repeatedly pick any FD $X \to Y \in F$: whenever **two or more rows agree on all columns of $X$**, equate their values on all columns of $Y$!
     - If any matching row holds **`a_j`**, overwrite the others with **`a_j`**!
     - Otherwise, overwrite them with the **same chosen `b_{m,j}`** symbol.
  4. Repeat until no cell changes:
     - If **at least one row becomes ALL `a` symbols** ($a_1, a_2, \dots, a_n$), the decomposition is **LOSSLESS**!
     - Otherwise, it is **LOSSY** (with respect to $F$).

### 5.2 Dependency-Preserving Property — DESIRABLE

- **Intuition:** Every FD in $F$ can be checked locally inside **one single decomposed table**—without expensive cross-table `JOIN`s on every `INSERT` or `UPDATE`!

- **Formal Definition:** Let $\pi_{R_i}(F)$ be the subset of FDs in $F^+$ whose attributes all lie inside $R_i$. Decomposition $D$ is **dependency-preserving** iff:

$$\left( \bigcup_{i=1}^{k} \pi_{R_i}(F) \right)^+ = F^+$$

*(Notice: You must compute the closure of the **union** of projected FDs—even a transitive FD spanning two tables is preserved as long as both stepping-stone FDs live inside individual tables!)*

---

## 6. The 3NF Synthesis Algorithm (Guaranteed Lossless + Dependency-Preserving!)

**Bernstein's 3NF Synthesis Algorithm** is one of the crown jewels of database theory: given *any* relation $R$ and FD set $F$, it **always** constructs a schema in **3NF** that is **BOTH lossless-join AND dependency-preserving**!

```text
Input:  Relation schema R, FD set F
Output: Set of 3NF relation schemas D (lossless + dependency-preserving)

Step 1: Compute a minimal (canonical) cover Fc of F.

Step 2: Group FDs in Fc that share the EXACT same LHS X:
        For each group  X -> A1, X -> A2, up to X -> Am,
        create one relation schema:  Ri = (X ∪ {A1, A2, up to Am})
        with candidate key X.

Step 3: Check if ANY created relation Ri already contains a
        candidate key of the ORIGINAL relation R.
        If NOT, create one extra relation schema consisting
        strictly of one candidate key K of R.

Step 4: Eliminate redundant schemas: if any relation Rj is a
        subset of (contained inside) another relation Rk,
        remove Rj from D.

Return D.
```

- **Why Step 3 matters:** Without a table containing a candidate key of $R$, the Chase test fails when unrelated attributes exist—adding $K$ guarantees the **lossless-join property**!
- **Why Step 2 preserves dependencies:** Every FD in $F_c$ sits completely inside its own $R_i$, so $(\cup F_i)^+ = F_c^+ = F^+$.

---

## 7. Worked Examples (All Verified in Python)

### Worked Example 1: Step-by-Step Normalization (`EVENT_RESERVATION` → 1NF → 2NF → 3NF)

**Given raw table** (composite PK = `(BookingID, VenueCode)`):

| BookingID | ClientID | ClientName | ClientPhones | VenueCode | VenueName | CityCode | CityName | Fee |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| `B101` | `C01` | Aarav | `98401, 044-245` | `V01` | Grand Atrium | `CT1` | Chennai | `45000` |
| `B101` | `C01` | Aarav | `98401, 044-245` | `V02` | Emerald Hall | `CT2` | Bengaluru | `60000` |
| `B102` | `C02` | Diya | `91234` | `V01` | Grand Atrium | `CT1` | Chennai | `45000` |
| `B103` | `C03` | Rohan | `99887, 022-289` | `V03` | Royal Pavilion | `CT3` | Mumbai | `75000` |
| `B104` | `C01` | Aarav | `98401, 044-245` | `V03` | Royal Pavilion | `CT3` | Mumbai | `75000` |

**Given FDs:**
- `(BookingID, VenueCode) -> Fee` *(full dependency on PK)*
- `BookingID -> ClientID, ClientName` *(partial dependency on PK)*
- `ClientID -> ClientName` *(transitive dependency via `ClientID`)*
- `VenueCode -> VenueName, CityCode, CityName` *(partial dependency on PK)*
- `CityCode -> CityName` *(transitive dependency via `CityCode`)*
- Multivalued: `ClientID` has multiple `PhoneNo` values.

#### Step 1 → **1NF** (Eliminate Multivalued `ClientPhones`)

- Pull `ClientPhones` into a separate table:
  - **`CLIENT_PHONE(ClientID [PK, FK], PhoneNo [PK])`**
- Remaining table **`EVENT_RES_1NF`** has only atomic cells (PK: `BookingID, VenueCode`).

#### Step 2 → **2NF** (Eliminate Partial Dependencies)

- `BookingID` determines `ClientID, ClientName` (part of PK) → extract **`BOOKING_2NF`**.
- `VenueCode` determines `VenueName, CityCode, CityName` (part of PK) → extract **`VENUE_2NF`**.
- Keep full-key dependency in **`BOOKING_VENUE`**:

- **`BOOKING_2NF(BookingID [PK], ClientID, ClientName)`**
- **`VENUE_2NF(VenueCode [PK], VenueName, CityCode, CityName)`**
- **`BOOKING_VENUE(BookingID [PK], VenueCode [PK], Fee)`**
- **`CLIENT_PHONE(ClientID [PK], PhoneNo [PK])`**

#### Step 3 → **3NF** (Eliminate Transitive Dependencies)

- In `BOOKING_2NF`: `BookingID -> ClientID -> ClientName` (`ClientID` not SK, `ClientName` non-prime) → split into `CLIENT` + `BOOKING`.
- In `VENUE_2NF`: `VenueCode -> CityCode -> CityName` (`CityCode` not SK, `CityName` non-prime) → split into `CITY` + `VENUE`.

**Final Anomaly-Free 3NF Schema (6 tables, verified lossless in Python):**

- `CLIENT(ClientID [PK], ClientName)`
- `CLIENT_PHONE(ClientID [PK, FK], PhoneNo [PK])`
- `BOOKING(BookingID [PK], ClientID [FK])`
- `CITY(CityCode [PK], CityName)`
- `VENUE(VenueCode [PK], VenueName, CityCode [FK])`
- `BOOKING_VENUE(BookingID [PK, FK], VenueCode [PK, FK], Fee)`

---

### Worked Example 2: 3NF Synthesis Algorithm (`R(A, B, C, D, E, F)`)

**Given:** $F = \{A \to B,\; AB \to C,\; D \to AC,\; D \to E\}$ on $R(A, B, C, D, E, F)$.

- **Step 1 (Minimal Cover $F_c$):**
  - Split $D \to AC$ into $D \to A$ and $D \to C$.
  - Drop $B$ from $AB \to C$ (since $A \to B$ gives $C \in A^+$) → **`A -> C`**.
  - Drop $D \to C$ (implied by $D \to A$ and $A \to C$).
  - **$F_c = \{A \to B,\; A \to C,\; D \to A,\; D \to E\}$**.

- **Step 2 (Group by identical LHS):**
  - Group `A`: **`R₁(A [PK], B, C)`**
  - Group `D`: **`R₂(D [PK], A, E)`**

- **Step 3 (Check Candidate Key of $R$):**
  - `L ∪ N` = $\{D, F\}$; $\{D, F\}^+ = \{A, B, C, D, E, F\} = R$ → unique CK is **`{D, F}`**.
  - Does $R_1$ or $R_2$ contain `{D, F}`? **NO!** (Neither contains `F`!)
  - Add extra relation: **`R₃(D [PK], F [PK])`**.

- **Step 4 (Drop subset schemas):**
  - None of `ABC`, `ADE`, `DF` is a subset of another.

- **Final 3NF Synthesis Output:** **`D = { R₁(A, B, C), R₂(D, A, E), R₃(D, F) }`**.

---

### Worked Example 3: Step-by-Step Chase Test (Proving Lossless vs. Lossy!)

Verify `D = { R₁(A, B, C), R₂(A, D, E), R₃(D, F) }` on $R(A, B, C, D, E, F)$ with $F_c = \{A \to B, A \to C, D \to A, D \to E\}$:

#### Initial Tableau

| Relation | $A$ | $B$ | $C$ | $D$ | $E$ | $F$ |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| $R_1(ABC)$ | $a_1$ | $a_2$ | $a_3$ | $b_{1,4}$ | $b_{1,5}$ | $b_{1,6}$ |
| $R_2(ADE)$ | $a_1$ | $b_{2,2}$ | $b_{2,3}$ | $a_4$ | $a_5$ | $b_{2,6}$ |
| $R_3(DF)$ | $b_{3,1}$ | $b_{3,2}$ | $b_{3,3}$ | $a_4$ | $b_{3,5}$ | $a_6$ |

#### Chase Iterations

1. **Apply $A \to B$ and $A \to C$:** Rows $R_1$ and $R_2$ both have **$a_1$** in column $A$!
   - Copy $a_2$ to $(R_2, B)$ and $a_3$ to $(R_2, C)$:
   - Row $R_2$ becomes: **`(a₁, a₂, a₃, a₄, a₅, b₂,₆)`**.

2. **Apply $D \to A$ and $D \to E$:** Rows $R_2$ and $R_3$ both have **$a_4$** in column $D$!
   - Copy $a_1$ to $(R_3, A)$ and $a_5$ to $(R_3, E)$:
   - Row $R_3$ becomes: **`(a₁, b₃,₂, b₃,₃, a₄, a₅, a₆)`**.

3. **Apply $A \to B$ and $A \to C$ again:** Now rows $R_1, R_2, R_3$ ALL share **$a_1$** in column $A$!
   - Copy $a_2$ to $(R_3, B)$ and $a_3$ to $(R_3, C)$:
   - Row $R_3$ becomes: **`(a₁, a₂, a₃, a₄, a₅, a₆)` — ALL `a` SYMBOLS!**

- **Conclusion:** **LOSSLESS-JOIN**! *(Notice how dropping $R_3(DF)$ would lose column $F$ completely and fail immediately!)*

---

## 8. Common Mistakes & Misconceptions

- **Mistake 1: Checking partial dependencies against *only one* PK instead of *ALL candidate keys*.**
  - *Fix:* Formal 2NF and 3NF apply to **every candidate key** in $R$, not just the chosen primary key!

- **Mistake 2: Applying Step 2 (2NF) carelessly and creating a lossy split.**
  - *Fix:* Always verify every binary split satisfies $(R_1 \cap R_2) \to R_1$ or $(R_1 \cap R_2) \to R_2$ (or run the Chase test for $k \ge 3$).

- **Mistake 3: Forgetting Step 3 of the 3NF Synthesis Algorithm.**
  - *Fix:* As Worked Example 2 showed, if no FD mentions an isolated attribute `F`, omitting `R₃(D, F)` produces a **lossy / disconnected** schema missing `F`!

- **Mistake 4: Claiming $X \to Y \to Z$ always violates 3NF.**
  - *Fix:* If $Z$ is a **prime attribute** (part of a candidate key), 3NF **permits** the dependency!

---

## 9. Exam Notes

### Memorisation Checklist

- [ ] Definitions: **Full**, **Partial**, and **Transitive** functional dependencies
- [ ] **1NF** (atomic domains, 3 fixes), **2NF** (no partial dependency on any CK), **3NF** (superkey LHS **OR** prime RHS)
- [ ] **Binary lossless-join test**: $(R_1 \cap R_2) \to (R_1 \setminus R_2)$ OR $(R_1 \cap R_2) \to (R_2 \setminus R_1)$
- [ ] **General Chase test** (`a_j` vs `b_{i,j}` tableau, winning condition = one all-`a` row)
- [ ] **Dependency-preservation test**: $(\cup \pi_{R_i}(F))^+ = F^+$
- [ ] **4-step 3NF Synthesis Algorithm** (always lossless AND dependency-preserving!)

### Likely Exam Questions & Crisp Answers

1. **State the formal two-condition definition of Third Normal Form (3NF).**
   - A 1NF relation $R$ is in 3NF iff for every non-trivial FD $X \to Y \in F^+$, either **(1) $X$ is a superkey of $R$**, OR **(2) every attribute in $Y \setminus X$ is a prime attribute**.

2. **When is a 1NF relation automatically guaranteed to be in 2NF?**
   - Whenever every candidate key consists of a **single attribute** (no composite CKs), OR whenever **all attributes are prime** (no non-prime attributes exist).

3. **Give the necessary and sufficient condition for a binary decomposition $(R_1, R_2)$ of $R$ to be lossless.**
   - $(R_1 \cap R_2) \to (R_1 \setminus R_2) \in F^+$ **OR** $(R_1 \cap R_2) \to (R_2 \setminus R_1) \in F^+$ (meaning the shared attributes form a superkey of $R_1$ or of $R_2$).

4. **What two properties does Bernstein's 3NF Synthesis Algorithm guarantee?**
   - It **always** guarantees **(1) Lossless-Join** (via Step 3 adding a CK table if missing) AND **(2) Dependency Preservation** (via Step 2 keeping every FD of $F_c$ inside one table).
