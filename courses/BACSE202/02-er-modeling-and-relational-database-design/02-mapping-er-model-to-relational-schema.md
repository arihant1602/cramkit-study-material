---
title: "Mapping ER Model to Relational Schema"
summary: "All seven standard Elmasri and Navathe ER-to-Relational mapping steps—including all three 1:1 strategies, weak-entity cascades, and n-ary keys—plus a complete end-to-end SQL DDL translation."
---

# Mapping ER Model to Relational Schema

Relational engines like PostgreSQL, Oracle, and MySQL do not understand "rectangles," "diamonds," or "double ovals." They understand **tables (relations), columns, Primary Keys, and Foreign Keys**.

The **7-step ER-to-Relational Mapping Algorithm** (Elmasri & Navathe) converts any valid ER diagram deterministically into a clean relational schema with zero lost integrity.

---

## 1. Quick Overview of the 7 Steps

```mermaid
flowchart TD
    S1["Step 1: Regular (Strong) Entities -> Table + Simple Attrs + PK"]
    S2["Step 2: Weak Entities -> Table + Owner PK (FK) + Partial Key = Composite PK"]
    S3["Step 3: Binary 1:1 -> FK on Total Side (or Merge, or Cross-Ref)"]
    S4["Step 4: Binary 1:N -> FK of 1-Side Placed on N-Side"]
    S5["Step 5: Binary M:N -> New Junction Table (Both PKs as FKs)"]
    S6["Step 6: Multivalued Attributes -> New Table (Owner PK + Attr)"]
    S7["Step 7: N-ary (n > 2) -> New Table (All N Entity PKs as FKs)"]
    S1 --> S2 --> S3 --> S4 --> S5 --> S6 --> S7
```

- **Global Rule for Derived Attributes:** Derived attributes (e.g., `Age`, `Experience`) are **omitted** from base table columns and computed in queries or views instead.

- **Global Rule for Composite Attributes:** Flatten composite attributes into their **simple leaf components only** (e.g., `Name` → `FirstName, MiddleName, LastName`; never keep a redundant parent `Name` column).

---

## 2. The 7 Mapping Steps in Complete Detail

### Step 1: Mapping Regular (Strong) Entity Types

- For each strong entity type $E$, create one relation $R$.

- Include **all simple attributes** of $E$ (and only the simple component sub-attributes of any composite attributes).

- Skip multivalued attributes (handled in Step 6) and derived attributes.

- Choose one key attribute (single or composite) as the **Primary Key** of $R$; mark other candidate keys as `UNIQUE`.

- **Example:** `EMPLOYEE` with key `EmpID`, composite `Name(First, Last)`, stored `DOB`, derived `Age`:
  - `EMPLOYEE(EmpID [PK], FirstName, LastName, DOB)`

---

### Step 2: Mapping Weak Entity Types

- For each weak entity type $W$ owned by entity type $E$, create one relation $R$.

- Include all simple attributes (and flattened composite components) of $W$.

- Add the **Primary Key of owner $E$** as a **Foreign Key** inside $R$ (recommended: `ON DELETE CASCADE ON UPDATE CASCADE`).

- Form the **Primary Key of $R$** as:

$$\text{PK}(R) = \text{PK}(E) \cup \text{PartialKey}(W)$$

- **Multi-level weak-entity cascade:** If weak entity $W_2$ is owned by weak entity $W_1$ (itself owned by strong entity $E$), map $W_1$ *first*, then inherit the **entire composite PK of $W_1$** into $W_2$!
  - Example: `UNIVERSITY(UnivID)` → `CAMPUS(UnivID, CampusNo)` → `EXAM_HALL(UnivID, CampusNo, HallNo)`.

- **Example:** `DEPENDENT` owned by `EMPLOYEE(EmpID)` with partial key `DepName`:
  - `DEPENDENT(EmpID [PK, FK], DepName [PK], Gender, BirthDate, Relationship)`
  - FK: `EmpID` → `EMPLOYEE(EmpID) ON DELETE CASCADE`

---

### Step 3: Mapping Binary `1:1` Relationship Types

For a `1:1` relationship $R$ between relations $S$ and $T$, **three distinct mapping approaches** exist:

| Approach | How It Works | When to Use | Key Constraint Detail |
| :--- | :--- | :--- | :--- |
| **3A. Foreign Key Approach** *(Most Common)* | Pick one table (say $S$) and add $\text{PK}(T)$ as a FK in $S$, plus any relationship attributes. | One side has **total participation** (make that side $S$ to eliminate `NULL`s!). | Add **`UNIQUE`** on the FK (enforces `1:1`) and **`NOT NULL`** if $S$ is total. |
| **3B. Merged Relation Approach** | Combine $S$, $T$, and all attributes of $R$ into **one single table**. | **Both** sides have **total participation** (every $S$ pairs with exactly one $T$ and vice versa). | Zero joins needed; zero `NULL`s; choose either key as PK and other as `UNIQUE`. |
| **3C. Cross-Reference (Relationship Relation)** | Create a **3rd table** containing $\text{PK}(S)$, $\text{PK}(T)$, and attributes of $R$. | **Both** sides have **very sparse partial participation** (avoids huge columns of `NULL`s in $S$ and $T$). | PK is one FK; the *other* FK must be **`UNIQUE`** to enforce `1:1`. |

- **Example (3A — `HEADS` between `DOCTOR (0,1)` and `DEPARTMENT (1,1)`):**
  - `DEPARTMENT` has **total** participation, so put `HeadDoctorID` inside `DEPARTMENT`:
  - `DEPARTMENT(DeptCode [PK], DeptName, HeadDoctorID, StartDate)`
  - `HeadDoctorID` is `FK -> DOCTOR(DoctorID)`, **`UNIQUE NOT NULL`**.

> [!TIP]
> **Why `UNIQUE` is mandatory on a `1:1` Foreign Key:** Without `UNIQUE`, two departments could accidentally point to the same `HeadDoctorID`, silently turning `1:1` into `1:N`!

---

### Step 4: Mapping Binary `1:N` Relationship Types

- Identify **$S$** = the relation on the **`N`-side** (the *many* side), and **$T$** = the relation on the **`1`-side**.

- Add $\text{PK}(T)$ as a **Foreign Key** inside **$S$**.

- Add any simple relationship attributes of $R$ into **$S$**.

- **Why NOT the `1`-side?** Putting the `N`-side keys inside the `1`-side would cram a list of IDs into one cell, violating **1NF**!

- **Participation rule:** Declare the FK **`NOT NULL`** if the `N`-side has **total participation**; leave nullable if partial.

- **Recursive `1:N` example (`MENTORS` on `DOCTOR`):**
  - The *Mentee* side has at most 1 mentor (the `N`-side!), so add `MentorID` (nullable FK referencing `DOCTOR(DoctorID)`) directly to `DOCTOR`.

- **Alternative (rare):** A separate relationship table `(PK(S), PK(T))` with PK = `PK(S)` works if participation on the `N`-side is extremely sparse (prevents mostly-`NULL` FK columns).

---

### Step 5: Mapping Binary `M:N` Relationship Types

- **Cannot** place a foreign key inside either entity table without creating multivalued columns (violating 1NF) or duplicating rows.

- Create a **new junction / associative / cross-reference relation $S$**.

- Include the **Primary Keys of both** participating entities as **Foreign Keys** in $S$.

- The **Primary Key of $S$** is the **combination of both Foreign Keys**: $\text{PK}(S) = \text{PK}(A) \cup \text{PK}(B)$.
  - *Exception (repeated events):* If the same pair can interact multiple times (e.g., a patient sees the same doctor on different dates), include a distinguishing relationship attribute such as `VisitDateTime` in the composite PK!

- Include all simple relationship attributes inside $S$.

- **Example (`WORKS_ON` with `Hours`):**
  - `WORKS_ON(EmpID [PK, FK], ProjNo [PK, FK], Hours)`
  - FK1: `EmpID` → `EMPLOYEE(EmpID)`; FK2: `ProjNo` → `PROJECT(ProjNo)`.

---

### Step 6: Mapping Multivalued Attributes

- For each multivalued attribute $A$ belonging to entity relation $E$, create a **new relation $R$**.

- Include columns: **attribute $A$** (simple components if composite/complex) **plus $\text{PK}(E)$** as a **Foreign Key** (`ON DELETE CASCADE`).

- The **Primary Key of $R$** is the combination **`(PK(E), A)`**.

- **Example:** `PhoneNumbers` on `DOCTOR(DoctorID)`:
  - `DOCTOR_PHONE(DoctorID [PK, FK], PhoneNo [PK])`
  - FK: `DoctorID` → `DOCTOR(DoctorID) ON DELETE CASCADE`.

- **Complex attribute note:** For `PreviousDegrees = {(Degree, Year, University)}`, put all simple sub-components inside the new table and pick the minimal unique subset as PK (e.g., `(EmpID, Degree, Year)`).

---

### Step 7: Mapping $n$-ary ($n > 2$) Relationship Types

- For each relationship $R$ with degree $n > 2$ connecting entities $E_1, E_2, \dots, E_n$:

- Create a **new relation $S$**.

- Include the **Primary Keys of all $n$ participating entities** as **Foreign Keys** in $S$.

- Include all simple attributes of $R$ inside $S$.

- **Primary Key of $S$:**
  - *Default (no entity has max cardinality `1`):* combination of **all $n$ foreign keys**.
  - *Cardinality-`1` refinement:* If any participating entity $E_k$ has **maximum cardinality `1`** in the relationship (meaning each combination of the other $n-1$ entities picks at most one $E_k$), **exclude $\text{PK}(E_k)$ from the Primary Key** of $S$ (keep it as a regular FK column!).
  - *Example:* In `INVIGILATES(Faculty, ExamSession, ExamHall)` where *one faculty member can invigilate at most one hall per date/slot*, `(EmpID, SessionDate, Slot)` becomes a candidate key!

---

## 3. Complete ER-to-Relational Cheat Sheet

| ER Model Construct | Resulting Relational Structure | Primary Key |
| :--- | :--- | :--- |
| Strong Entity $E$ | New relation $R$ | Key attribute(s) of $E$ |
| Weak Entity $W$ (owner $E$) | New relation $R$ | $\text{PK}(E) \cup \text{PartialKey}(W)$ |
| Simple Attribute | Single column | — |
| Composite Attribute | Flattened simple leaf columns only | — |
| Derived Attribute | Omitted (computed in view/query) | — |
| Multivalued Attribute $A$ | New relation `(PK(E), A)` | $\text{PK}(E) \cup \{A\}$ |
| Binary `1:1` | FK on total side (with `UNIQUE`), merge, or 3rd table | Existing PK (or merged/cross-ref) |
| Binary `1:N` | FK of `1`-side added to `N`-side | Existing PK of `N`-side |
| Binary `M:N` | New junction relation | $\text{PK}(A) \cup \text{PK}(B)$ (+ event timestamp if repeated) |
| $n$-ary ($n > 2$) | New relation with $n$ FKs | All $n$ FKs (omit any entity with max cardinality `1` if applicable) |

---

## 4. Worked End-to-End Mapping: University Examination System

### Given ER Summary

- **Strong entities:**
  - `UNIVERSITY(UnivID [PK], UnivName)`
  - `COURSE(CourseCode [PK], Title, Credits)`
  - `FACULTY(EmpID [PK], Name(FirstName, LastName), {Qualifications})`

- **Weak entity chain + weak entity:**
  - `CAMPUS` (weak, owned by `UNIVERSITY`, partial key `CampusNo`, attr `City`)
  - `EXAM_HALL` (weak, owned by `CAMPUS`, partial key `HallNo`, attr `MaxSeats`)
  - `EXAM_SESSION` (weak, owned by `COURSE`, composite partial key `(SessionDate, Slot)`, attr `Duration`)

- **Relationships:**
  - `MANAGES` (`1:1`): `FACULTY (0, 1)` — `CAMPUS (1, 1)` (total on `CAMPUS`)
  - `INVIGILATES` (ternary): `FACULTY`, `EXAM_SESSION`, `EXAM_HALL`, with relationship attribute `DutyHours`

### Step-by-Step Mapping Result (8 Relations)

1. **Step 1 (Strong Entities):**
   - `UNIVERSITY(UnivID [PK], UnivName)`
   - `COURSE(CourseCode [PK], Title, Credits)`
   - `FACULTY(EmpID [PK], FirstName, LastName)` *(composite `Name` flattened!)*

2. **Step 2 (Weak Entities — honoring chain order):**
   - `CAMPUS(UnivID [PK, FK], CampusNo [PK], City)` — FK: `UnivID` → `UNIVERSITY`
   - `EXAM_HALL(UnivID [PK, FK], CampusNo [PK, FK], HallNo [PK], MaxSeats)` — FK: `(UnivID, CampusNo)` → `CAMPUS`
   - `EXAM_SESSION(CourseCode [PK, FK], SessionDate [PK], Slot [PK], Duration)` — FK: `CourseCode` → `COURSE`

3. **Step 3 (Binary `1:1` — `MANAGES`):**
   - `CAMPUS` is total `(1, 1)`, so add `ManagerEmpID` to `CAMPUS` with **`UNIQUE NOT NULL`**:
   - `CAMPUS(UnivID [PK, FK], CampusNo [PK], City, ManagerEmpID [FK, UNIQUE])` — FK: `ManagerEmpID` → `FACULTY(EmpID)`

4. **Step 4 & 5 (`1:N` / `M:N`):**
   - Identifying `1:N` links were already mapped via FKs in Step 2; no standalone binary `M:N` relationships exist here.

5. **Step 6 (Multivalued Attribute `{Qualifications}`):**
   - `FACULTY_QUALIFICATION(EmpID [PK, FK], Qualification [PK])` — FK: `EmpID` → `FACULTY(EmpID)`

6. **Step 7 (Ternary `INVIGILATES`):**
   - `INVIGILATES(EmpID [PK, FK], CourseCode [PK, FK], SessionDate [PK, FK], Slot [PK, FK], UnivID [PK, FK], CampusNo [PK, FK], HallNo [PK, FK], DutyHours)`
   - Three composite/single FKs referencing `FACULTY`, `EXAM_SESSION`, and `EXAM_HALL`.

### Verified SQLite DDL Implementation

```sql
PRAGMA foreign_keys = ON;

CREATE TABLE UNIVERSITY (
    UnivID   VARCHAR(10) PRIMARY KEY NOT NULL,
    UnivName VARCHAR(80) NOT NULL
);

CREATE TABLE COURSE (
    CourseCode VARCHAR(10) PRIMARY KEY NOT NULL,
    Title      VARCHAR(80) NOT NULL,
    Credits    INT NOT NULL CHECK (Credits > 0)
);

CREATE TABLE FACULTY (
    EmpID     VARCHAR(10) PRIMARY KEY NOT NULL,
    FirstName VARCHAR(40) NOT NULL,
    LastName  VARCHAR(40) NOT NULL
);

CREATE TABLE FACULTY_QUALIFICATION (
    EmpID         VARCHAR(10) NOT NULL,
    Qualification VARCHAR(50) NOT NULL,
    PRIMARY KEY (EmpID, Qualification),
    FOREIGN KEY (EmpID) REFERENCES FACULTY(EmpID)
        ON DELETE CASCADE ON UPDATE CASCADE
);

CREATE TABLE CAMPUS (
    UnivID       VARCHAR(10) NOT NULL,
    CampusNo     VARCHAR(10) NOT NULL,
    City         VARCHAR(50) NOT NULL,
    ManagerEmpID VARCHAR(10) NOT NULL UNIQUE,
    PRIMARY KEY (UnivID, CampusNo),
    FOREIGN KEY (UnivID) REFERENCES UNIVERSITY(UnivID)
        ON DELETE CASCADE ON UPDATE CASCADE,
    FOREIGN KEY (ManagerEmpID) REFERENCES FACULTY(EmpID)
        ON DELETE RESTRICT ON UPDATE CASCADE
);

CREATE TABLE EXAM_HALL (
    UnivID   VARCHAR(10) NOT NULL,
    CampusNo VARCHAR(10) NOT NULL,
    HallNo   VARCHAR(10) NOT NULL,
    MaxSeats INT NOT NULL CHECK (MaxSeats > 0),
    PRIMARY KEY (UnivID, CampusNo, HallNo),
    FOREIGN KEY (UnivID, CampusNo) REFERENCES CAMPUS(UnivID, CampusNo)
        ON DELETE CASCADE ON UPDATE CASCADE
);

CREATE TABLE EXAM_SESSION (
    CourseCode  VARCHAR(10) NOT NULL,
    SessionDate DATE NOT NULL,
    Slot        VARCHAR(10) NOT NULL,
    Duration    INT NOT NULL CHECK (Duration > 0),
    PRIMARY KEY (CourseCode, SessionDate, Slot),
    FOREIGN KEY (CourseCode) REFERENCES COURSE(CourseCode)
        ON DELETE CASCADE ON UPDATE CASCADE
);

CREATE TABLE INVIGILATES (
    EmpID       VARCHAR(10) NOT NULL,
    CourseCode  VARCHAR(10) NOT NULL,
    SessionDate DATE NOT NULL,
    Slot        VARCHAR(10) NOT NULL,
    UnivID      VARCHAR(10) NOT NULL,
    CampusNo    VARCHAR(10) NOT NULL,
    HallNo      VARCHAR(10) NOT NULL,
    DutyHours   INT NOT NULL CHECK (DutyHours > 0),
    PRIMARY KEY (EmpID, CourseCode, SessionDate, Slot, UnivID, CampusNo, HallNo),
    FOREIGN KEY (EmpID) REFERENCES FACULTY(EmpID),
    FOREIGN KEY (CourseCode, SessionDate, Slot)
        REFERENCES EXAM_SESSION(CourseCode, SessionDate, Slot),
    FOREIGN KEY (UnivID, CampusNo, HallNo)
        REFERENCES EXAM_HALL(UnivID, CampusNo, HallNo)
);
```

---

## 5. Common Mistakes & Misconceptions

- **Mistake 1: Placing a `1:N` Foreign Key on the `1`-side.**
  - *Fix:* The FK **always** goes on the **`N`-side** table (e.g., `DeptID` lives inside `EMPLOYEE`, not a list of `EmpID`s inside `DEPARTMENT`).

- **Mistake 2: Forgetting `UNIQUE` on a `1:1` Foreign Key.**
  - *Fix:* Without `UNIQUE`, the table allows `1:N` duplicates silently.

- **Mistake 3: Putting a composite attribute column AND its leaf columns together.**
  - *Fix:* Store **only** the flattened simple components (`FirstName`, `LastName`), never a redundant `Name` column.

- **Mistake 4: Creating a table for a `1:N` relationship unconditionally.**
  - *Fix:* Only create a separate junction table for **`M:N`**, **`n`-ary**, or **sparse optional** `1:1`/`1:N` relationships.

- **Mistake 5: Forgetting to propagate *all* owner key columns in nested weak entities.**
  - *Fix:* Map strong → level-1 weak → level-2 weak sequentially so every ancestor PK flows downward.

---

## 6. Exam Notes

### Memorisation Checklist

- [ ] All 7 steps in exact order (strong, weak, `1:1`, `1:N`, `M:N`, multivalued, $n$-ary)
- [ ] All **3 approaches** for binary `1:1` (FK on total side + `UNIQUE`, merge when both total, cross-ref when both sparse)
- [ ] Composite flattening & derived-attribute omission
- [ ] Weak entity PK = owner PK $\cup$ partial key (including cascading weak chains)
- [ ] `M:N` junction table & repeated-event timestamp key trick
- [ ] $n$-ary relationship PK refinement when an entity has max cardinality `1`

### Likely Exam Questions & Crisp Answers

1. **Explain the three options for mapping a binary `1:1` relationship to relational tables.**
   - *Foreign Key approach:* Put one table's PK as a `UNIQUE` FK inside the other (pick the **total** participation side to avoid `NULL`s).
   - *Merged relation approach:* Combine both entities into one table when **both** sides have total participation.
   - *Cross-reference approach:* Create a third table holding both PKs (one PK, one `UNIQUE`) when both sides are sparse/partial.

2. **Why is a separate relation created for a multivalued attribute, and what is its Primary Key?**
   - Storing multiple values in one column violates **1NF (atomicity)**. Creating a separate relation `(OwnerPK, AttrValue)` with composite PK **`(OwnerPK, AttrValue)`** and FK `OwnerPK` ensures atomicity and uniqueness.

3. **In a `1:N` relationship `DEPARTMENT (1) — EMPLOYS — (N) EMPLOYEE`, which table receives the Foreign Key and why?**
   - **`EMPLOYEE` (`N`-side)** receives `DeptID` as a FK because each employee links to at most one department (atomic value). Putting `EmpID` inside `DEPARTMENT` would require multiple IDs per row.

4. **How do you map a nested weak entity (weak entity $W_2$ owned by weak entity $W_1$)?**
   - Map $W_1$ first with PK = `PK(Owner) ∪ PartialKey(W1)`. Then map $W_2$ inheriting the **entire composite PK of $W_1$** as a composite FK, giving `PK(W2) = PK(W1) ∪ PartialKey(W2)`.
