---
title: "Relational Constraints and Constraint Violations"
summary: "Inherent, schema-based, and application-based constraints; domain, key, NULL, entity integrity, and referential integrity rules; foreign keys; superkey counting; SQL DDL; and multi-table violation handling across INSERT, DELETE, and UPDATE."
---

# Relational Constraints and Constraint Violations

A relational schema tells the database *what columns exist*, but without **constraints**, nothing stops a clerk from entering an age of `-5`, creating two students with the same roll number, leaving a student ID blank, or enrolling someone in a nonexistent course `"ZZZ999"`. **Integrity constraints** are the automated guardrails guaranteeing that every committed database state remains accurate, consistent, and meaningful.

---

## 1. The Three Categories of Relational Constraints

Database constraints fall into three distinct tiers based on **where** they come from and **how** they are enforced:

| Category | Also Called | Where Defined / Enforced | Examples |
| :--- | :--- | :--- | :--- |
| **1. Inherent (Model-Based)** | Implicit constraints | Built directly into the **data model itself** — hold automatically without extra DDL. | A pure mathematical relation cannot have duplicate tuples; every attribute value must be atomic (1NF). |
| **2. Schema-Based** | Explicit constraints | Declared directly in the schema via **DDL** (`CREATE TABLE` / `ALTER TABLE`) and enforced automatically by the DBMS. | Domain constraints (`INT`, `CHECK`), `NOT NULL`, Key constraints (`PRIMARY KEY`, `UNIQUE`), **Entity Integrity**, **Referential Integrity** (`FOREIGN KEY`). |
| **3. Application-Based** | Semantic constraints / Business rules | Cannot be expressed easily with basic DDL alone; enforced by **application programs**, **triggers**, or SQL **assertions** (where supported). | "An employee's salary cannot exceed their manager's salary"; "A student may register for at most 27 credits per semester." |

*(Note: Another cross-cutting distinction is **state constraints**—rules every single snapshot must satisfy, like `Age >= 18`—versus **transition constraints**—rules comparing old and new states during updates, like "a salary can only increase, never decrease.")*

---

## 2. Schema-Based Constraints in Detail

### 2.1 Domain Constraints

**Formal rule:** In every tuple $t \in r(R)$, the value of every attribute $A_i$ must be an **atomic** value drawn from its declared domain $\text{dom}(A_i)$ (or `NULL`, if `NULL` is allowed):

$$\forall t \in r(R),\quad t[A_i] \in \text{dom}(A_i) \quad (\text{or } t[A_i] = \text{NULL if nullable})$$

How SQL enforces domain constraints:
- **Data types:** `INT`, `NUMERIC(10,2)`, `VARCHAR(50)`, `DATE`, `BOOLEAN` (rejecting `"hello"` inside an integer column).
- **`CHECK` constraints:** Restrict values to allowed ranges, patterns, or expressions—e.g., `Age INT CHECK (Age >= 18 AND Age <= 65)`.
- **`ENUM` / `CREATE DOMAIN` / Lookup tables:** Restrict values to a fixed discrete set—e.g., `CHECK (Status IN ('Active', 'Suspended', 'Retired'))` (portable standard SQL; MySQL also supports `ENUM('Active', 'Suspended', 'Retired')`, while PostgreSQL supports custom `CREATE TYPE` / `CREATE DOMAIN`).

> [!WARNING]
> **Remember the 3VL `CHECK` Trap:** A `CHECK (Age >= 18)` constraint rejects `Age = 15` (`FALSE`), **but allows `Age = NULL`** (`UNKNOWN`)! Always pair `CHECK` with `NOT NULL` when missing values are illegal.

### 2.2 Constraints on `NULL` Values (`NOT NULL`)

Specifies that a given attribute **must always hold a real domain value**—`NULL` is forbidden.
- Mandatory operational attributes (such as `FullName`, `Email`, `HireDate`) use `NOT NULL`.
- Optional attributes (such as `MiddleName`, `Bonus`, `SecondaryRating`) omit `NOT NULL` so `NULL` remains legal.

### 2.3 Key Constraints: Superkey, Candidate Key, Primary Key, Alternate Key

Because a pure relation is a set of unique tuples, no two tuples can share identical values across all attributes. Often, a **much smaller subset** of attributes already guarantees uniqueness across **all valid relation states** (not just one lucky sample snapshot!).

```mermaid
flowchart TD
    SK["Superkeys (SK): Any subset K uniquely identifying every tuple (may contain extra attributes)"]
    CK["Candidate Keys (CK): Minimal superkeys (removing ANY attribute destroys uniqueness)"]
    PK["Primary Key (PK): Exactly ONE CK chosen by designer (UNIQUE + NOT NULL)"]
    AK["Alternate Keys (AK): Remaining CKs not chosen as PK (enforced via UNIQUE)"]
    SK -->|"Minimal subset"| CK
    CK -->|"Designer picks 1"| PK
    CK -->|"All others"| AK
```

| Key Type | Formal Definition | Can Contain Extra Attributes? | Can Be `NULL`? | How Many Per Table? |
| :--- | :--- | :--- | :--- | :--- |
| **Superkey ($\text{SK}$)** | Subset $K \subseteq \{A_1, \dots, A_n\}$ such that for every valid state $r(R)$ and distinct tuples $t_1 \neq t_2$, $t_1[K] \neq t_2[K]$. | **Yes** (the entire attribute set $U$ is always the trivial superkey). | Conceptually yes (if not PK). | At least 1; up to $2^n - 1$. |
| **Candidate Key ($\text{CK}$)** | A **minimal superkey**: removing *any* single attribute $A \in K$ makes $K \setminus \{A\}$ **no longer** a superkey. | **No** (strictly minimal). | Conceptually yes if not PK (in SQL, `UNIQUE` usually permits `NULL`). | At least 1 (may be multiple). |
| **Primary Key ($\text{PK}$)** | One specific **Candidate Key** selected by the database designer to identify tuples and serve as target for foreign keys. | **No** (strictly minimal). | **NEVER** (Entity Integrity!). | **Exactly 1** (may be **composite**, spanning multiple columns). |
| **Alternate Key ($\text{AK}$)** | Any Candidate Key **not** chosen as the Primary Key ($\text{AK} = \text{CK} \setminus \{\text{PK}\}$). | **No**. | SQL `UNIQUE` permits `NULL` unless `NOT NULL` is added. | $0$ or more. |
| **Composite Key** | Any key (SK, CK, PK, or AK) consisting of **two or more attributes** together, e.g., `(StudentID, CourseID)`. | Depends on whether it is SK or CK. | No *component* of a composite PK may be `NULL`! | Any number. |

> [!NOTE]
> **Natural Keys vs. Surrogate Keys:** A *natural key* carries real-world business meaning (e.g., `PassportNo`, `Email`, `ISBN`), whereas a *surrogate key* is a meaningless, immutable, system-generated identifier (e.g., `EmpID`, auto-increment integer, UUID). Designers favor **surrogate keys** for PKs because natural identifiers can change (passport renewals!) or expose sensitive PII across foreign keys.

**`UNIQUE` Constraint Behavior with `NULL`s:**
In standard SQL, PostgreSQL, Oracle (single-column `UNIQUE`), and SQLite, a `UNIQUE` column rejects duplicate *non-null* values yet **allows multiple `NULL` values** (since `NULL = NULL` is `UNKNOWN`, not `TRUE`!). By contrast, Microsoft SQL Server historically treats two `NULL`s in a `UNIQUE` constraint as duplicates (unless using a filtered unique index). Always state the DBMS dialect if asked about `UNIQUE` + `NULL` edge cases.

#### Exact Superkey Counting Formulas (Principle of Inclusion-Exclusion)

Let a relation have degree **$n$** (total possible attribute subsets $= 2^n$). Every superkey is simply a subset containing **at least one** Candidate Key:

1. **One Candidate Key of size $k$:**
   We must include all $k$ attributes of the CK, and each of the remaining $n - k$ attributes is either included or excluded:
   $$|\text{SK}| = 2^{n - k}$$
2. **$c$ pairwise-disjoint singleton Candidate Keys** (each of size 1):
   Count total subsets minus subsets containing **none** of the $c$ keys:
   $$|\text{SK}| = 2^n - 2^{n - c}$$
3. **Two Candidate Keys $\text{CK}_1, \text{CK}_2$ (possibly overlapping!):**
   By Inclusion-Exclusion:
   $$|\text{SK}| = 2^{n - |\text{CK}_1|} + 2^{n - |\text{CK}_2|} - 2^{n - |\text{CK}_1 \cup \text{CK}_2|}$$
   *(For three CKs, add all singletons, subtract all pairwise unions, and add back the triple union $|\text{CK}_1 \cup \text{CK}_2 \cup \text{CK}_3|$ — demonstrated in Worked Example 2!)*

### 2.4 Entity Integrity Constraint

**Formal rule:** **No Primary Key value can be `NULL`.**

$$\forall t \in r(R),\quad t[\text{PK}] \neq \text{NULL}$$

And crucially, if $\text{PK} = \{A_1, \dots, A_k\}$ is a **composite** Primary Key, then **no individual component attribute $A_i$ of $\text{PK}$ may be `NULL`** ($t[A_i] \neq \text{NULL}$ for all $i = 1, \dots, k$).

**Why?** The Primary Key is how the relational model identifies an individual entity tuple and distinguishes it from every other tuple. If a PK were `NULL`, we could neither guarantee uniqueness (since `NULL = NULL` is `UNKNOWN`) nor reference that tuple reliably from another table.

- **Scope:** Applies within a **single table**.
- **Combined effect:** A Primary Key enforces **both** `UNIQUE` (Key constraint) **and** `NOT NULL` (Entity Integrity).

### 2.5 Referential Integrity Constraint and Foreign Keys

While Entity Integrity protects rows *inside one table*, **Referential Integrity** keeps relationships **consistent across two tables** (or within a single self-referencing table), preventing **"orphan" or dangling references**.

**Formal Definition (Elmasri & Navathe):**
Suppose a set of attributes $\text{FK}$ in relation schema $R_1$ (**the referencing / child relation**) references a relation schema $R_2$ (**the referenced / parent relation**) whose Primary Key (or unique key) is $\text{PK}$:

1. **Same Domain Requirement:** The attributes in $\text{FK}$ must have the **same domains** (compatible data types) as the corresponding attributes in $\text{PK}$ (their attribute *names* do **not** have to match—e.g., `ManagerID` can reference `EmpID`).
2. **Value Constraint:** For every tuple $t_1 \in r_1(R_1)$, its value $t_1[\text{FK}]$ must either:
   - match the Primary Key value $t_2[\text{PK}]$ of some **currently existing** tuple $t_2 \in r_2(R_2)$, **OR**
   - be **`NULL`** (provided the FK column is nullable).

*(Note: $R_1$ and $R_2$ may even be the **same relation**!)*

#### Special Foreign Key Patterns

- **Self-Referencing (Recursive) Foreign Key:** A column in `EMPLOYEE` references the Primary Key of `EMPLOYEE` itself (e.g., `EMPLOYEE.ManagerID` → `EMPLOYEE.EmpID`). The top-level CEO has `ManagerID = NULL`.
- **Composite Foreign Key:** Multiple columns together reference a composite Primary Key (e.g., `ENROLLMENT(CourseCode, SectionNo)` → `SECTION(CourseCode, SectionNo)`).
  - *SQL NULL Matching Nuance:* Under standard SQL **`MATCH SIMPLE`** (the default), a composite FK passes if **any** component is `NULL`; under **`MATCH FULL`**, either **all** components must be `NULL` or **all** must be non-null and match a parent row.
- **Circular Foreign Keys:** Table A references Table B **and** Table B references Table A (e.g., `EMPLOYEE.DeptID` → `DEPARTMENT.DeptID` AND `DEPARTMENT.ManagerID` → `EMPLOYEE.EmpID`).
  - *Creation fix:* Create both tables first, then add at least one FK afterward via `ALTER TABLE <T> ADD CONSTRAINT <name> FOREIGN KEY (<col>) REFERENCES <Parent>(<pk>);`.
  - *Insertion fix:* Insert the first row with a `NULL` FK (or inside a transaction with **deferred constraints**), insert the partner row, then `UPDATE` the first row's FK.

#### Referential Integrity Diagram (Arrows Point From FK → Referenced PK)

```mermaid
flowchart LR
    subgraph EMP["EMPLOYEE (Referencing & Self-Referencing)"]
        E1["EmpID (PK)"]
        E2["EmpName"]
        E3["DeptID (FK)"]
        E4["ManagerID (FK)"]
    end

    subgraph DEPT["DEPARTMENT (Referenced Parent)"]
        D1["DeptID (PK)"]
        D2["DeptName"]
        D3["Location"]
    end

    subgraph PROJ["PROJECT_ASSIGNMENT (Composite/Child)"]
        P1["EmpID (PK, FK)"]
        P2["ProjCode (PK)"]
        P3["Hours"]
    end

    E3 -->|"references"| D1
    E4 -->|"self-references"| E1
    P1 -->|"references"| E1
```

### Comparison: Entity Integrity vs. Referential Integrity

| Feature | Entity Integrity | Referential Integrity |
| :--- | :--- | :--- |
| **Enforced By** | **Primary Key (`PK`)** | **Foreign Key (`FK`)** |
| **Scope** | Single table. | Between two tables (or self-reference within one table). |
| **Core Rule** | Every PK attribute must be `UNIQUE` and `NOT NULL`. | Every non-null FK value must match an existing PK/unique value in parent table. |
| **`NULL` Values Allowed?** | **NO** (never — not even one component of a composite PK). | **YES** (unless the FK column also has `NOT NULL`). |
| **Action on Violation** | **Strictly rejected** (always throws error/rollback). | Rejected by default, **OR** resolved via `CASCADE`, `SET NULL`, `SET DEFAULT` (on parent `DELETE`/`UPDATE`). |

---

## 3. Complete SQL DDL Example

```sql
CREATE TABLE DEPARTMENT (
    DeptID    VARCHAR(10) PRIMARY KEY NOT NULL,
    DeptName  VARCHAR(50) NOT NULL UNIQUE,
    Location  VARCHAR(40) NOT NULL
);

CREATE TABLE EMPLOYEE (
    EmpID     VARCHAR(10) PRIMARY KEY NOT NULL,
    EmpName   VARCHAR(60) NOT NULL,
    DeptID    VARCHAR(10) DEFAULT 'D30',
    ManagerID VARCHAR(10),
    Salary    NUMERIC(10, 2) NOT NULL CHECK (Salary > 0),
    CONSTRAINT fk_emp_dept FOREIGN KEY (DeptID)
        REFERENCES DEPARTMENT(DeptID)
        ON DELETE RESTRICT
        ON UPDATE RESTRICT,
    CONSTRAINT fk_emp_mgr FOREIGN KEY (ManagerID)
        REFERENCES EMPLOYEE(EmpID)
        ON DELETE SET NULL
        ON UPDATE CASCADE
);

CREATE TABLE SECTION (
    CourseCode VARCHAR(10) NOT NULL,
    SectionNo  INT NOT NULL,
    RoomNo     VARCHAR(10) NOT NULL,
    PRIMARY KEY (CourseCode, SectionNo)
);

CREATE TABLE ENROLLMENT (
    StudentID  VARCHAR(10) NOT NULL,
    CourseCode VARCHAR(10) NOT NULL,
    SectionNo  INT NOT NULL,
    PRIMARY KEY (StudentID, CourseCode),
    CONSTRAINT fk_enr_sec FOREIGN KEY (CourseCode, SectionNo)
        REFERENCES SECTION(CourseCode, SectionNo)
        ON DELETE RESTRICT
        ON UPDATE CASCADE
);
```

> [!NOTE]
> **SQLite Dialect Quirk (Verified):** Notice we explicitly wrote `PRIMARY KEY NOT NULL` on `VARCHAR` keys above. In ISO/ANSI SQL, PostgreSQL, Oracle, MySQL, and SQL Server, `PRIMARY KEY` **automatically** implies `NOT NULL` and rejects `NULL`. However, **SQLite** has a well-known legacy quirk where a non-`INTEGER` `PRIMARY KEY` accepts `NULL` unless `NOT NULL` is added explicitly (and `INTEGER PRIMARY KEY` auto-generates a rowid on `NULL`). Always enable `PRAGMA foreign_keys = ON;` in SQLite as well, since foreign keys are off by default there!

---

## 4. Dealing with Constraint Violations (INSERT, DELETE, UPDATE)

Whenever a DML operation attempts to move the database from a valid state into an invalid state, the DBMS intercepts it **immediately**.

### 4.1 Complete Violation Matrix by DML Operation

| DML Operation | Constraints That Can Be Violated | DBMS Default & Resolution Options |
| :--- | :--- | :--- |
| **`INSERT`** into **Parent** (or standalone table) | Domain, `NOT NULL`, Key (`UNIQUE`), Entity Integrity (`PK` dup/`NULL`). | **Strictly reject** (cannot cascade an insert!). App catches exception, corrects value, uses surrogate/sequence PK, or uses Upsert (`INSERT` with `ON CONFLICT`). |
| **`INSERT`** into **Child** (referencing table) | Domain, `NOT NULL`, Key, Entity Integrity, **Referential Integrity** (non-null FK absent in parent). | **Strictly reject** (parent must exist first; alternatively insert parent first or insert `NULL` FK if nullable). |
| **`DELETE`** from **Child** (referencing table) | **None** of domain/key/entity/RI! (Deleting a child row never creates an orphan.) | Succeeds normally (unless another *grandchild* table references this child table, making it a parent too!). |
| **`DELETE`** from **Parent** (referenced table) | **Referential Integrity** (if any child row currently points to this parent PK). | Configurable via **`ON DELETE`**: `NO ACTION` (default), `RESTRICT`, `CASCADE`, `SET NULL`, `SET DEFAULT`. |
| **`UPDATE`** regular non-key attribute | Domain, `NOT NULL` (or `UNIQUE` if alternate key). | **Strictly reject**. |
| **`UPDATE`** **Child FK** | Domain, `NOT NULL`, **Referential Integrity** (new non-null FK absent in parent). | **Strictly reject** (cannot point a child to a nonexistent parent!). |
| **`UPDATE`** **Parent PK** | Domain, `NOT NULL`, Key/Entity (if new PK duplicates/nulls), **AND Referential Integrity** (if child rows reference the *old* PK). | Key/Entity/Domain violations are **strictly rejected**. RI violations are configurable via **`ON UPDATE`**: `NO ACTION` (default), `RESTRICT`, `CASCADE`, `SET NULL`, `SET DEFAULT`. |

### 4.2 The Five Referential Triggered Actions

Defined on the Foreign Key constraint via `ON DELETE <action>` and `ON UPDATE <action>`:

| Action | Behavior on Parent `DELETE` | Behavior on Parent PK `UPDATE` (old → new) | Prerequisite | Key Trade-Off / Best Use Case |
| :--- | :--- | :--- | :--- | :--- |
| **`RESTRICT`** | Rejects deletion **immediately** if any child row references the parent PK. | Rejects PK update **immediately** if any child row references the old PK. | None. | Safest default against accidental loss; **cannot be deferred** to transaction end in standard SQL / PostgreSQL. |
| **`NO ACTION`** *(SQL Default)* | Rejects deletion if referencing child rows still exist when checked. | Rejects PK update if referencing child rows still exist when checked. | None. | In standard SQL / PostgreSQL, **can be deferred** to end of statement/transaction (allows swapping keys or deleting both parent & child inside one transaction!). MySQL InnoDB treats it identically to `RESTRICT`. |
| **`CASCADE`** | Deletes parent row **AND automatically deletes all** referencing child rows (recursively to grandchildren!). | Updates parent PK **AND automatically updates** matching child FK columns to the new PK value. | None. | `ON DELETE CASCADE` fits tightly owned children (`ORDER` → `ORDER_ITEM`), **dangerous** on `DEPARTMENT` → `EMPLOYEE`! `ON UPDATE CASCADE` is great for propagating code renames. |
| **`SET NULL`** | Deletes parent row; sets matching child FK columns to `NULL` (children survive unassigned). | Updates parent PK; sets matching child FK columns to `NULL`. | Child FK column **must allow `NULL`** (cannot be `NOT NULL` or part of a composite PK!). | Safe when children have an independent life (dissolving a department keeps employees on the bench). |
| **`SET DEFAULT`** | Deletes parent row; resets matching child FK columns to the column's `DEFAULT` value. | Updates parent PK; resets matching child FK columns to the `DEFAULT` value. | Column must have a `DEFAULT` **AND that default value must already exist** as a valid PK in parent (else secondary RI error!). | Useful for routing orphaned rows to a fallback pool (e.g., `'D30' General Bench`). **Vendor caveat:** Supported in PostgreSQL & SQLite; **NOT supported** in MySQL InnoDB (rejected/errors) or Oracle! |

> [!TIP]
> **`RESTRICT` vs. `NO ACTION` Exam Distinction:** In simple single-statement operations, both block the violation and return an error. The *technical* difference is **timing**: `RESTRICT` checks **immediately** (non-deferrable), whereas `NO ACTION` allows the check to be **deferred** until the end of the statement or transaction (so a transaction that updates/deletes child rows *after* the parent row—or swaps PKs—succeeds under `NO ACTION` with `DEFERRABLE`, whereas `RESTRICT` fails instantly).

---

## 5. Worked Examples

### Worked Example 1: Domain, `NULL`, and Key Audit (`FLIGHT_CREW`)

Consider `FLIGHT_CREW` (degree $n = 8$) with rules: `Age >= 21`, `FlightHours >= 0`, `LicenseStatus IN ('Active', 'Suspended', 'Retired')`, and `CrewID`, `PassportNo`, `NationalTaxID` each individually unique and mandatory:

| CrewID | PassportNo | NationalTaxID | FullName | Age | LicenseStatus | FlightHours | SecondaryRating |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| `C-501` | `P882190` | `TX-991` | Aarav Sharma | `34` | `Active` | `4200` | `Instructor` |
| `C-502` | `P774120` | `TX-442` | Elena Rostova | `29` | `Active` | `1850` | `NULL` *(trainee, not yet earned)* |
| `C-503` | `P991045` | `TX-118` | Marcus Vance | `17` | `Suspended` | `-150` | `NULL` *(lost in migration)* |
| `C-504` | `P663210` | `TX-809` | Priya Nair | `41` | `Retired` | `9100` | `NULL` *(retired, inapplicable)* |

1. **Constraint Violations Found:** Both occur in row **`C-503`**:
   - `Age = 17` violates domain rule `CHECK (Age >= 21)`.
   - `FlightHours = -150` violates domain rule `CHECK (FlightHours >= 0)`.
2. **Three `NULL` meanings illustrated:** `C-502` (unearned/not yet applicable), `C-503` (missing/unknown due to lost migration data), `C-504` (not applicable due to retirement).
3. **Key Hierarchy & Exact Superkey Count:**
   - **Candidate Keys (3):** $\{\text{CrewID}\}$, $\{\text{PassportNo}\}$, $\{\text{NationalTaxID}\}$ (each singleton is unique; removing it yields $\emptyset$).
   - **Primary Key:** $\{\text{CrewID}\}$ (immutable internal surrogate key; avoids `PassportNo` renewals and `NationalTaxID` PII exposure).
   - **Alternate Keys (2):** $\{\text{PassportNo}\}$, $\{\text{NationalTaxID}\}$.
   - **Exact Superkey Count:** Total subsets of $8$ attributes $= 2^8 = 256$. Subsets containing **none** of the 3 singleton CKs come solely from the remaining $8 - 3 = 5$ attributes ($2^5 = 32$ subsets). Therefore:
     $$|\text{SK}| = 2^8 - 2^5 = 256 - 32 = \mathbf{224 \text{ superkeys}}$$

### Worked Example 2: Counting Superkeys with Composite & Overlapping Candidate Keys

*(Both counts verified by brute-force enumeration in Python.)*

- **Case A (Disjoint Composite CKs):** `SCHEDULE(CourseID, SectionNo, RoomNo, TimeSlot, Instructor)` ($n = 5$) with $\text{CK}_1 = \{\text{CourseID}, \text{SectionNo}\}$ and $\text{CK}_2 = \{\text{RoomNo}, \text{TimeSlot}\}$.
  - $|\text{CK}_1| = 2$, $|\text{CK}_2| = 2$, $|\text{CK}_1 \cup \text{CK}_2| = 4$.
  - $|\text{SK}| = 2^{5-2} + 2^{5-2} - 2^{5-4} = 2^3 + 2^3 - 2^1 = 8 + 8 - 2 = \mathbf{14 \text{ superkeys}}$.

- **Case B (Overlapping Composite CKs):** `R(A, B, C, D, E)` ($n = 5$) with $\text{CK}_1 = \{A, B\}$, $\text{CK}_2 = \{B, C\}$, $\text{CK}_3 = \{A, C\}$.
  - Pairwise unions: $\{A,B\}\cup\{B,C\} = \{A,B,C\}$ (size 3); same for all 3 pairs! Triple union: $\{A,B,C\}$ (size 3).
  - By Inclusion-Exclusion:
    $$|\text{SK}| = (2^{5-2} + 2^{5-2} + 2^{5-2}) - (2^{5-3} + 2^{5-3} + 2^{5-3}) + 2^{5-3}$$
    $$|\text{SK}| = (8 + 8 + 8) - (4 + 4 + 4) + 4 = 24 - 12 + 4 = \mathbf{16 \text{ superkeys}}$$

### Worked Example 3: Verified Multi-Table Trace (`DEPARTMENT` + `EMPLOYEE`)

Using the schema from Section 3 (verified directly in `sqlite3` with `PRAGMA foreign_keys = ON;`):

**Initial `DEPARTMENT`:**

| DeptID (PK) | DeptName | Location |
| :--- | :--- | :--- |
| `D10` | Platform Engineering | Bengaluru |
| `D20` | Security Operations | Chennai |
| `D30` | General Bench | Hyderabad |

**Initial `EMPLOYEE`** (`DeptID` is nullable FK with `DEFAULT 'D30'`; `ManagerID` is self-referencing nullable FK with `ON DELETE SET NULL ON UPDATE CASCADE`):

| EmpID (PK) | EmpName | DeptID (FK) | ManagerID (FK) | Salary |
| :--- | :--- | :--- | :--- | :--- |
| `E1` | Ananya | `D10` | `NULL` | `95000` |
| `E2` | Karthik | `D20` | `E1` | `88000` |
| `E3` | Divya | `D10` | `E1` | `92000` |
| `E4` | Rohan | `NULL` | `E2` | `75000` |

#### Part A — Independent Single-Operation Checks (Starting From Initial State Each Time)

| # | DML Operation | Violated Rule | Verified DBMS Outcome |
| :--- | :--- | :--- | :--- |
| 1 | `INSERT INTO EMPLOYEE VALUES ('E1', 'Vikram', 'D30', 'E1', 80000);` | **Entity Integrity** (Duplicate PK) | **REJECTED** — `UNIQUE constraint failed: EMPLOYEE.EmpID` (`'E1'` exists). |
| 2 | `INSERT INTO EMPLOYEE VALUES (NULL, 'Sneha', 'D20', 'E1', 82000);` | **Entity Integrity** (`NULL` PK) | **REJECTED** in standard SQL (and in SQLite when `NOT NULL` is declared). |
| 3 | `INSERT INTO EMPLOYEE VALUES ('E5', 'Megha', 'D99', 'E1', 90000);` | **Referential Integrity** (Child `INSERT`) | **REJECTED** — `FOREIGN KEY constraint failed` (`'D99'` absent in `DEPARTMENT`). |
| 4 | `UPDATE EMPLOYEE SET DeptID = 'D40' WHERE EmpID = 'E2';` | **Referential Integrity** (Child `UPDATE`) | **REJECTED** — `FOREIGN KEY constraint failed` (`'D40'` absent in `DEPARTMENT`). |
| 5 | `INSERT INTO EMPLOYEE VALUES ('E6', 'Nikhil', NULL, 'E1', 70000);` | **None** | **ACCEPTED** — `DeptID` is nullable, so `NULL` satisfies Referential Integrity. |
| 6 | `INSERT INTO EMPLOYEE VALUES ('E7', 'Tara', 'D20', 'E1', -5000);` | **Domain Constraint** (`CHECK`) | **REJECTED** — `CHECK constraint failed: Salary > 0`. |

#### Part B — Tracing Parent `DELETE` (`DELETE FROM DEPARTMENT WHERE DeptID = 'D10';`) Under Every Action

- **`RESTRICT` / `NO ACTION`:** **REJECTED** (`FOREIGN KEY constraint failed`) — `E1` and `E3` still reference `'D10'`. Both tables stay completely unchanged.
- **`CASCADE`:** `'D10'` is deleted from `DEPARTMENT`, **AND `E1` (Ananya) and `E3` (Divya) are automatically deleted** from `EMPLOYEE`! *(Even further: because `ManagerID` has `ON DELETE SET NULL`, deleting `E1` cascades to set `E2`'s `ManagerID` to `NULL`!)* Remaining `EMPLOYEE` rows: `E2` (Karthik, `D20`, `ManagerID=NULL`) and `E4` (Rohan, `NULL`, `ManagerID=E2`). Notice the domino danger!
- **`SET NULL`:** `'D10'` is deleted from `DEPARTMENT`. Resulting `EMPLOYEE`:

| EmpID | EmpName | DeptID |
| :--- | :--- | :--- |
| `E1` | Ananya | **`NULL`** |
| `E2` | Karthik | `D20` |
| `E3` | Divya | **`NULL`** |
| `E4` | Rohan | `NULL` |

- **`SET DEFAULT`:** `'D10'` is deleted from `DEPARTMENT` (succeeds because default `'D30'` **exists** in `DEPARTMENT`!). Resulting `EMPLOYEE`:

| EmpID | EmpName | DeptID |
| :--- | :--- | :--- |
| `E1` | Ananya | **`D30`** |
| `E2` | Karthik | `D20` |
| `E3` | Divya | **`D30`** |
| `E4` | Rohan | `NULL` |

#### Part C — Tracing Parent PK `UPDATE` (`UPDATE DEPARTMENT SET DeptID = 'D100' WHERE DeptID = 'D10';`)

- **`RESTRICT` / `NO ACTION`:** **REJECTED** — `E1` and `E3` still reference `'D10'`.
- **`CASCADE`:** `'D10'` becomes `'D100'` in `DEPARTMENT`, AND `E1.DeptID`, `E3.DeptID` automatically become **`'D100'`** (`E2` stays `'D20'`, `E4` stays `NULL`).
- **`SET NULL`:** `'D10'` becomes `'D100'` in `DEPARTMENT`; `E1.DeptID` and `E3.DeptID` become **`NULL`**.
- **`SET DEFAULT`:** `'D10'` becomes `'D100'` in `DEPARTMENT`; `E1.DeptID` and `E3.DeptID` reset to **`'D30'`**.

---

## 6. Best Practices for Integrity Design

1. **Always define a Primary Key** on every table to guarantee Entity Integrity and prevent duplicate records.
2. **Prefer immutable surrogate keys** for Primary Keys so business changes (name, email, passport renewal) never trigger massive PK/FK update cascades.
3. **Enforce Foreign Keys inside the DBMS** — never rely solely on application-layer checks, which race conditions or bulk scripts can bypass.
4. **Create indexes on Foreign Key columns** — DBMSs rarely index FKs automatically (unlike PKs), yet FKs are hit constantly by `JOIN`s and parent-row `DELETE` checks.
5. **Apply `ON DELETE CASCADE` sparingly** — prefer `RESTRICT` or `SET NULL` unless the child truly cannot exist without the parent (e.g., `ORDER_ITEM` inside an `ORDER`).

---

## 7. Common Mistakes & Misconceptions

- **Mistake 1: Believing a Foreign Key cannot be `NULL` or cannot share its own table.**
  - *Correction:* FKs **may** be `NULL` (unless marked `NOT NULL`), and **self-referencing FKs** (e.g., `EMPLOYEE.ManagerID → EMPLOYEE.EmpID`) are completely valid and standard.
- **Mistake 2: Saying a Foreign Key must have the exact same column name as the referenced Primary Key.**
  - *Correction:* Only compatible **domains/data types** are required; `ManagerID` referencing `EmpID` is perfectly valid.
- **Mistake 3: Thinking deleting a *child* row triggers Referential Integrity errors.**
  - *Correction:* Deleting a referencing child row never leaves a dangling pointer in that relationship (it can only fail if *another* table references the child row).
- **Mistake 4: Using `SET NULL` on a `NOT NULL` Foreign Key column or `SET DEFAULT` without ensuring the default exists in parent.**
  - *Correction:* Both cause DDL/runtime failures—verify column nullability for `SET NULL` and parent existence for `SET DEFAULT`.
- **Mistake 5: Computing superkeys from *one sample table snapshot* instead of business rules.**
  - *Correction:* Just because no two *current* employees happen to share `EmpName = 'Ananya'` does **not** make `EmpName` a candidate key! Keys are schema-level rules holding over **all possible valid states**.

---

## 8. Exam Notes

### Memorisation Checklist

- [ ] 3 Constraint categories: **Inherent** (model-based), **Schema-based** (DDL), **Application-based** (semantic/triggers/app code)
- [ ] **Domain constraint**: atomic values in $\text{dom}(A_i)$ (`CHECK`, data types, `ENUM`, `NULL` trap!)
- [ ] **Key hierarchy**: Superkey $\supseteq$ Candidate Key (minimal) $\supseteq$ Primary Key (1 chosen, `UNIQUE + NOT NULL`) & Alternate Keys (`UNIQUE`)
- [ ] **Superkey counting**: 1 CK of size $k \implies 2^{n-k}$; $c$ disjoint singleton CKs $\implies 2^n - 2^{n-c}$; general Inclusion-Exclusion for overlapping/composite CKs
- [ ] **Entity Integrity**: No PK attribute (nor any component of a composite PK) may be `NULL`; strictly rejected
- [ ] **Referential Integrity**: FK domain = PK domain; FK value matches existing parent PK (or unique key) OR is `NULL`
- [ ] **Self-referencing FKs**, **composite FKs** (`MATCH SIMPLE` vs `MATCH FULL`), and **circular references**
- [ ] Violation handling: `INSERT` (always reject) vs. parent `DELETE`/`UPDATE` (`RESTRICT`, `NO ACTION`, `CASCADE`, `SET NULL`, `SET DEFAULT`) + subtle timing difference (`RESTRICT` immediate vs. `NO ACTION` deferrable)

### Likely Exam Questions & Crisp Answers

1. **Differentiate between Inherent, Schema-Based, and Application-Based constraints with one example each.**
   *Inherent* constraints arise from the data model itself (e.g., no duplicate tuples in a pure relation). *Schema-based* constraints are declared explicitly in DDL and enforced automatically by the DBMS (e.g., `PRIMARY KEY`, `FOREIGN KEY`, `CHECK`). *Application-based* constraints are complex business rules enforced via triggers, assertions, or app code (e.g., "employee salary cannot exceed manager's salary").
2. **State the formal definitions of Superkey, Candidate Key, Primary Key, and Alternate Key.**
   A *superkey* is any attribute set uniquely identifying every tuple across all valid states. A *candidate key* is a minimal superkey (removing any attribute breaks uniqueness). The *primary key* is the one candidate key selected by the designer (unique and `NOT NULL`). Every remaining candidate key is an *alternate key*.
3. **Why is Entity Integrity strictly reject-only, whereas Referential Integrity offers triggered actions?**
   Entity Integrity violations (`NULL` or duplicate PK) destroy the fundamental identity of a tuple itself; there is no safe automatic repair. Referential Integrity violations on a parent `DELETE`/`UPDATE` affect *pointers* from dependent rows, which the DBMS can safely keep consistent by rejecting (`RESTRICT`/`NO ACTION`), propagating (`CASCADE`), clearing (`SET NULL`), or reassigning (`SET DEFAULT`).
4. **Compare `RESTRICT` and `NO ACTION` in SQL.**
   In single-statement failures, both abort the operation when dependent child rows exist. Technically, `RESTRICT` enforces the check *immediately* (non-deferrable), while `NO ACTION` (the SQL default) permits deferring the check to the end of the statement or transaction—allowing multi-step swaps inside one transaction (note: MySQL InnoDB treats both identically).
5. **What prerequisite must hold for `ON DELETE SET NULL` and `ON DELETE SET DEFAULT` to succeed?**
   For `SET NULL`, the child FK column **must allow `NULL`** (cannot be `NOT NULL` or part of a composite PK). For `SET DEFAULT`, a `DEFAULT` value must be declared on the FK column **and** that exact value must already exist as a valid PK in the referenced parent table.
6. **A degree-6 relation has two disjoint singleton candidate keys and no other CKs. How many superkeys exist?**
   Total subsets $= 2^6 = 64$. Subsets containing neither singleton CK come from the remaining $6 - 2 = 4$ attributes ($2^4 = 16$). Therefore there are $64 - 16 = \mathbf{48}$ superkeys.
