---
title: "Relational Model Concepts and Characteristics"
summary: "E.F. Codd's set-theoretic relational model, formal notation (domains, Cartesian products, schemas, states, tuples, degree, cardinality), all six characteristics of relations, NULL semantics with three-valued logic, and terminology mappings."
---

# Relational Model Concepts and Characteristics

In 1970, **Edgar F. Codd** (at IBM Research) published a landmark paper proposing the **Relational Model**. Before Codd, programmers had to memorize physical pointer chains inside Hierarchical and Network databases just to answer a simple question. Codd replaced those fragile pointers with a single, clean mathematical idea from **set theory and first-order predicate logic**: represent every database as a collection of **relations** (visualized as 2D tables of rows and columns) and completely separate logical meaning from physical disk storage.

---

## 1. Plain-Language Intuition vs. Terminology Mapping

Think of a table holding student records. Informally, it has a *table name*, *column headers*, *data types*, and *rows*. Formal relational theory gives every single piece a precise mathematical name so definitions and proofs never become ambiguous.

| Formal Relational Term | SQL / RDBMS Term | Traditional File Term | Plain-Language Meaning |
| :--- | :--- | :--- | :--- |
| **Relation** | Table | File | The complete 2D table of facts (both structure and rows, usually referring to a relation state). |
| **Tuple** ($t$) | Row | Record | A single entry representing one entity or relationship instance. |
| **Attribute** ($A_i$) | Column | Field | A named property describing entities in the relation. |
| **Domain** ($D$) | Data type (+ valid value set) | Data type / Field format | The pool of legal **atomic** values an attribute may take. |
| **Relation Schema** ($R$) | Table definition (`CREATE TABLE`) | Record format | The blueprint specifying relation name, attributes, and domains. |
| **Relation State** ($r(R)$) | Populated table snapshot | File contents at time $t$ | The actual set of tuples currently inside the relation. |
| **Degree / Arity** ($n$) | Number of columns | Number of fields | Count of attributes in the relation schema $R$. |
| **Cardinality** ($m$) | Number of rows | Number of records | Count of tuples currently present in relation state $r(R)$. |

---

## 2. Formal Mathematical Definitions & Notation

### 2.1 Domain ($D$)

A **domain** $D$ is a set of **atomic (indivisible)** values. Each domain is specified by:
- A **logical definition** describing what the values mean in the miniworld (e.g., `IndiaMobileNo`: valid 10-digit Indian mobile phone numbers).
- A **data type or format** (e.g., `VARCHAR(10)` matching digits, or `DECIMAL(3,2)` in `[0.00, 10.00]`).

Examples:
- `CGPA`: real numbers $x$ such that $0.00 \le x \le 10.00$
- `LetterGrade`: `{'S', 'A', 'B', 'C', 'D', 'E', 'F'}`
- `EmployeeAge`: integers $a$ such that $18 \le a \le 70$

### 2.2 Attribute ($A_i$)

An **attribute** $A_i$ is the **name of a role** played by some domain $D$ inside a relation schema. We denote the domain of attribute $A_i$ as $\text{dom}(A_i)$.

- Crucially, **multiple distinct attributes can share the exact same domain**.
  - Example: Inside `EMPLOYEE`, both `HomePhone` and `WorkPhone` play different roles yet both draw from $\text{dom}(\text{HomePhone}) = \text{dom}(\text{WorkPhone}) = \text{PhoneNumber}$.

### 2.3 Relation Schema ($R$) and Degree (Arity)

A **relation schema** $R$ consists of a relation name $R$ and a list of $n$ distinct attributes:

$$R(A_1, A_2, \dots, A_n)$$

- The integer **$n$** is the **degree** (or **arity**) of relation $R$.
- Example:
  $$\text{STUDENT}(\underline{\text{StudentID}}, \text{Name}, \text{Major}, \text{CGPA})$$
  Here, `STUDENT` has **degree $n = 4$**. (Conventionally, Primary Key attributes are **underlined**.)

### 2.4 Cartesian Product and Relation State ($r(R)$)

Given $n$ domains $D_1 = \text{dom}(A_1), D_2 = \text{dom}(A_2), \dots, D_n = \text{dom}(A_n)$, their **Cartesian product** $D_1 \times D_2 \times \dots \times D_n$ is the set of **all possible ordered $n$-tuples** formed by picking one value from each domain:

$$D_1 \times D_2 \times \dots \times D_n = \left\{ \langle v_1, v_2, \dots, v_n \rangle \;\middle|\; v_i \in D_i \text{ for every } i = 1, 2, \dots, n \right\}$$

If each domain is finite with size $|D_i|$, the Cartesian product contains:

$$\left| D_1 \times D_2 \times \dots \times D_n \right| = |D_1| \times |D_2| \times \dots \times |D_n| \text{ possible tuples}$$

A **relation state (or instance)** $r(R)$ of schema $R$ is a **finite subset** of the Cartesian product (extended to permit `NULL` markers where allowed):

$$r(R) = \{ t_1, t_2, \dots, t_m \} \subseteq \left( (\text{dom}(A_1) \cup \{\text{NULL}\}) \times \dots \times (\text{dom}(A_n) \cup \{\text{NULL}\}) \right)$$

*(When `NULL` is disallowed on all attributes, textbooks write simply $r(R) \subseteq \text{dom}(A_1) \times \text{dom}(A_2) \times \dots \times \text{dom}(A_n)$.)*

- Each **$n$-tuple** $t$ is an ordered list of $n$ values: $t = \langle v_1, v_2, \dots, v_n \rangle$.
- **$m = |r(R)|$** is the **cardinality** of relation state $r(R)$.
- **Value-access notation:**
  - $t[A_i]$ (or $t.A_i$) denotes the single value of attribute $A_i$ in tuple $t$.
  - $t[A_i, A_j, A_k]$ denotes the subtuple consisting only of attributes $A_i, A_j, A_k$ from tuple $t$.

### 2.5 Relation as a Predicate (Interpretation)

Every relation schema $R(A_1, \dots, A_n)$ defines a **fact type (predicate)**, and every tuple $t \in r(R)$ asserts a **true fact** about the miniworld.

- Example: Schema `ENROLLS(StudentID, CourseCode, Grade)` corresponds to the assertion: *"Student `StudentID` is enrolled in course `CourseCode` and earned `Grade`."*
- Tuple $\langle \text{101}, \text{'BACSE202'}, \text{'S'} \rangle \in r(\text{ENROLLS})$ asserts that this statement is **TRUE** in the miniworld.
- Under the **Closed-World Assumption** commonly used in relational databases, any valid tuple *absent* from $r(\text{ENROLLS})$ is treated as **FALSE** (no such enrollment exists).

### Standard Textbook Notation Conventions

| Symbol Convention | Meaning |
| :--- | :--- |
| $R, S, Q$ (uppercase) | Relation schemas / names (e.g., `STUDENT`, `EMPLOYEE`). |
| $r, s, q$ (lowercase) | Relation states / instances (e.g., $r(\text{STUDENT})$). |
| $A, B, C$ (uppercase early letters) | Individual attributes. |
| $t, u, v$ (lowercase late letters) | Individual tuples; $v_i$ denotes component values. |
| $D$ or $\text{dom}(A_i)$ | Domain of values for an attribute. |
| $\underline{\text{Attr}}$ (underlined) | Attribute belonging to the Primary Key. |

---

## 3. The Six Characteristics of Relations

Because a relation is grounded in **mathematical set theory**, it behaves very differently from a flat OS file or an Excel spreadsheet. Every textbook (grouping these into four categories in Elmasri & Navathe or six explicit bullets in lecture courses) enforces the following **six properties**:

### 3.1 Ordering of Tuples in a Relation Is Irrelevant

- A relation state $r(R)$ is a **mathematical set** of tuples, and elements of a set have **no inherent order**.
- Rearranging the rows produces the **exact same relation**:
  $$\{ t_1, t_2, t_3 \} = \{ t_3, t_1, t_2 \}$$
- **Practical distinction:** A disk file stores records in some physical order (insertion order or sorted by key), and SQL offers `ORDER BY` purely as a **presentation-layer** sorting option for query output—never as a permanent logical property of the base table.

### 3.2 Ordering of Values Within a Tuple (and Attributes Within a Schema)

- **At the theoretical level**, a tuple is an unordered **set of $\langle \text{Attribute}, \text{Value} \rangle$ mappings**, so column position does not logically matter:
  $$\{ \langle \text{Name}, \text{'Alice'} \rangle, \langle \text{Age}, 22 \rangle, \langle \text{Major}, \text{'CS'} \rangle \} = \{ \langle \text{Major}, \text{'CS'} \rangle, \langle \text{Name}, \text{'Alice'} \rangle, \langle \text{Age}, 22 \rangle \}$$
- **At the practical level (SQL & positional notation):** Writing $t = \langle \text{'Alice'}, 22, \text{'CS'} \rangle$ relies on fixing one agreed attribute order in the schema header $R(\text{Name}, \text{Age}, \text{Major})$ purely for shorthand convenience—just as `INSERT INTO T VALUES (101, 'Alice')` assumes positional order unless column names are explicitly listed.

### 3.3 No Duplicate Tuples

- Because $r(R)$ is a **set** (not a **multiset / bag**), **no two tuples may be identical across all attribute values**:
  $$\forall i \neq j,\quad t_i \neq t_j$$
- **Profound consequence:** Every relation is mathematically guaranteed to have **at least one superkey**—in the worst case, the set of *all* attributes $\{A_1, \dots, A_n\}$ uniquely distinguishes every tuple!
- **Critical SQL Deviation:** Real SQL tables act as **multisets (bags)** by default! If a designer forgets `PRIMARY KEY` or `UNIQUE`, SQL happily accepts duplicate rows; similarly, `SELECT Major FROM STUDENT;` returns duplicate `'CS'` entries unless you explicitly write `SELECT DISTINCT Major FROM STUDENT;`.

### 3.4 Atomic Values (Flat Relational Model / First Normal Form)

- Every value $v_i = t[A_i]$ inside every tuple must be **atomic (indivisible)** with respect to the relational model:
  - **No composite values** (such as embedding a structured `{Street, City, Zip}` blob as one column if queried by component).
  - **No multivalued attributes, arrays, sets, or lists** (such as `'DBMS, OS, CN'` stuffed into one `Subjects` cell).
  - **No nested relations** (a table cell cannot hold another mini-table).
- This rule is called the **Flat Relational Model** assumption, and a relation obeying it is in **First Normal Form (1NF)** (revisited formally in Module 2).
- **Fix for multivalued lists:** Either split each value into its **own atomic tuple** (updating the primary key to keep rows unique) or decompose the repeating group into a **separate child relation** linked by a foreign key.

### 3.5 Distinct Attribute Names Within a Relation

- Within a single relation schema $R(A_1, A_2, \dots, A_n)$, all attribute names must be **pairwise distinct**: $A_i \neq A_j$ for all $i \neq j$.
  - Invalid: `FACULTY(ID, Dept, Dept, Name)` — referencing `Dept` is ambiguous!
- **Across different relations**, reusing the same attribute name is **completely valid and common** (for example, `STUDENT(ID, Name)` and `DEPARTMENT(ID, Name)`). Queries disambiguate them using **dot notation**: `STUDENT.ID` vs. `DEPARTMENT.ID`.

### 3.6 Special Meaning of `NULL` Values

In relational databases, **`NULL` is NOT numeric zero (`0`), NOT an empty string (`""`), NOT a single blank space (`" "`), and NOT the text `"NULL"`.** It is a special marker signaling the absence of a normal domain value.

`NULL` captures **three distinct real-world meanings**:

1. **Value Unknown:** A real-world value *exists*, but we do not currently know it (e.g., a newly hired employee's `DateOfBirth` has not been submitted yet).
2. **Value Not Applicable:** The attribute simply does *not apply* to this specific tuple (e.g., `CollegeDegree` for a high-school intern, or `CommissionPct` for a salaried accountant).
3. **Value Exists but Unavailable / Withheld:** The value is known in reality, but intentionally hidden or lost (e.g., a user declined to disclose `PhoneNumber`, or a legacy record's value was lost during migration).

*(Note: Because one single `NULL` marker conflates all three states, relational theorists recommend avoiding unnecessary `NULL`s whenever clean decomposition into optional child tables is possible.)*

---

## 4. `NULL` Semantics and Three-Valued Logic (3VL)

Because `NULL` represents an unknown/absent value, comparing **anything** to `NULL` with ordinary `=`, `<>`, `<`, or `>` cannot sensibly return `TRUE` or `FALSE`. Comparing `x = NULL` asks *"is `x` equal to something I don't know?"*—the answer is **`UNKNOWN`**!

SQL therefore uses **Three-Valued Logic (3VL)** with truth values **`TRUE` (T)**, **`FALSE` (F)**, and **`UNKNOWN` (U)**.

### Complete 3VL Truth Tables

**`NOT` Operator:**

| $P$ | `NOT` $P$ |
| :--- | :--- |
| **T** | **F** |
| **F** | **T** |
| **U** | **U** |

**`AND` Operator** (think of `F = 0`, `U = 0.5`, `T = 1`, taking $\min$):

| $P$ \ $Q$ | **T** | **F** | **U** |
| :--- | :--- | :--- | :--- |
| **T** | T | F | U |
| **F** | F | F | F |
| **U** | U | F | U |

**`OR` Operator** (think of taking $\max$):

| $P$ \ $Q$ | **T** | **F** | **U** |
| :--- | :--- | :--- | :--- |
| **T** | T | T | T |
| **F** | T | F | U |
| **U** | T | U | U |

*(Look at the famous asymmetry: `FALSE AND UNKNOWN = FALSE`, and `TRUE OR UNKNOWN = TRUE`, while `TRUE AND UNKNOWN = UNKNOWN` and `FALSE OR UNKNOWN = UNKNOWN`!)*

### Critical SQL Behavior Rules for `NULL`

| SQL Construct | How It Handles `NULL` / `UNKNOWN` | Practical Consequence |
| :--- | :--- | :--- |
| `WHERE <cond>` | Keeps **only** rows where `<cond>` evaluates to **`TRUE`** (discards both `FALSE` and `UNKNOWN`). | `WHERE Score = NULL` returns **0 rows**! Must write `WHERE Score IS NULL` (or `IS NOT NULL`). |
| `CHECK (<cond>)` | Rejects **only** rows where `<cond>` evaluates to **`FALSE`** (**allows `TRUE` AND `UNKNOWN`**!). | `CHECK (Score >= 0 AND Score <= 100)` **permits** `Score = NULL`! Add `NOT NULL` if required. |
| `GROUP BY` / `DISTINCT` | Treats multiple `NULL`s as **belonging to the same group** (one `NULL` bucket). | All rows with `Dept = NULL` group into a single row in `GROUP BY Dept`. |
| Aggregates (`SUM`, `AVG`, `MIN`, `MAX`, `COUNT(col)`) | **Ignore `NULL` values** completely. | `AVG(Score)` over `{85, NULL, 95, 85}` divides by **3**, giving `88.33`, **NOT** dividing by 4! |
| `COUNT(*)` | Counts **every row**, including rows containing `NULL`s. | Over `{85, NULL, 95, 85}`, `COUNT(*) = 4` while `COUNT(Score) = 3`. |

---

## 5. Why the Relational Model Remains Dominant

Despite NoSQL and AI-native engines (Topic 05), relational databases stay the backbone of enterprise computing because of four strengths:
1. **Simplicity:** Two-dimensional tables are immediately intuitive to both technical and business users.
2. **Data Independence:** Logical schemas stay decoupled from B+-trees, heap pages, and hardware upgrades.
3. **Mathematical Foundation:** Set theory and predicate logic give **Relational Algebra** and **Relational Calculus** (Module 3) provably sound optimization rules.
4. **Standardization:** ANSI/ISO **SQL** provides one portable declarative language across PostgreSQL, Oracle, MySQL, and SQL Server.

---

## 6. Worked Examples

### Worked Example 1: Constructing a Cartesian Product and Extracting a Relation State

Define tiny domains for an exam-seating preview:
- $D_1 = \text{dom}(\text{Room}) = \{\text{'R1'}, \text{'R2'}, \text{'R3'}\}$ so $|D_1| = 3$
- $D_2 = \text{dom}(\text{Slot}) = \{\text{'AM'}, \text{'PM'}\}$ so $|D_2| = 2$
- $D_3 = \text{dom}(\text{Capacity}) = \{30, 60\}$ so $|D_3| = 2$

Schema: $\text{ROOM\_SLOT}(\underline{\text{Room}}, \underline{\text{Slot}}, \text{Capacity})$ — **Degree $n = 3$**.

1. **Exact size of full Cartesian product:**
   $$|D_1 \times D_2 \times D_3| = 3 \times 2 \times 2 = \mathbf{12 \text{ possible tuples}}$$
2. **All 12 tuples in $D_1 \times D_2 \times D_3$:**
   - $\langle \text{'R1'}, \text{'AM'}, 30 \rangle$, $\langle \text{'R1'}, \text{'AM'}, 60 \rangle$, $\langle \text{'R1'}, \text{'PM'}, 30 \rangle$, $\langle \text{'R1'}, \text{'PM'}, 60 \rangle$
   - $\langle \text{'R2'}, \text{'AM'}, 30 \rangle$, $\langle \text{'R2'}, \text{'AM'}, 60 \rangle$, $\langle \text{'R2'}, \text{'PM'}, 30 \rangle$, $\langle \text{'R2'}, \text{'PM'}, 60 \rangle$
   - $\langle \text{'R3'}, \text{'AM'}, 30 \rangle$, $\langle \text{'R3'}, \text{'AM'}, 60 \rangle$, $\langle \text{'R3'}, \text{'PM'}, 30 \rangle$, $\langle \text{'R3'}, \text{'PM'}, 60 \rangle$
3. **One valid relation state $r(\text{ROOM\_SLOT}) \subseteq D_1 \times D_2 \times D_3$:**
   - $t_1 = \langle \text{'R1'}, \text{'AM'}, 30 \rangle$
   - $t_2 = \langle \text{'R2'}, \text{'AM'}, 60 \rangle$
   - $t_3 = \langle \text{'R3'}, \text{'PM'}, 30 \rangle$
   - **Cardinality** $m = |r(\text{ROOM\_SLOT})| = \mathbf{3}$.
   - **Tuple projections:** $t_2[\text{Room}] = \text{'R2'}$, and $t_3[\text{Slot}, \text{Capacity}] = \langle \text{'PM'}, 30 \rangle$.
   - *Note:* Notice why both $\langle \text{'R1'}, \text{'AM'}, 30 \rangle$ and $\langle \text{'R1'}, \text{'AM'}, 60 \rangle$ cannot coexist in the same valid state—one room in one slot cannot simultaneously have two conflicting capacities!

### Worked Example 2: Auditing a Messy Spreadsheet Against All 6 Characteristics

Consider this raw departmental table `FACULTY_LOAD`:

| FacultyID | Dept | Dept | Name | Subjects | Credits |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `F101` | CSE | AI | Dr. Rao | `DBMS, OS` | `4` |
| `F102` | ECE | VLSI | Dr. Meera | `Digital Logic` | `3` |
| `F101` | CSE | AI | Dr. Rao | `DBMS, OS` | `4` |
| `F103` | MECH | Thermal | Dr. Kabir | `NULL` | `0` |

**Audit against all 6 characteristics:**

1. **Ordering of tuples:** *Observation* — Row position carries no logical meaning (even if sorted by ID in Excel, relations treat row order as immaterial).
2. **Ordering of values within a tuple:** *Observation* — Logically each row is a mapping of attribute name to value; column order is only positional shorthand.
3. **No duplicate tuples:** **VIOLATED** — Row 1 and Row 3 are completely identical (`F101, CSE, AI, Dr. Rao, 'DBMS, OS', 4`). A set cannot contain duplicates.
4. **Atomic values (1NF):** **VIOLATED** — `Subjects` contains `'DBMS, OS'`, a multivalued comma-separated list.
5. **Distinct attribute names:** **VIOLATED** — Columns 2 and 3 are both named `Dept`!
6. **Meaning of `NULL` values:** **Ambiguity** — Row 4 (`F103`) mixes `Subjects = NULL` with `Credits = 0`. If Dr. Kabir is on sabbatical (not teaching), `NULL` means *not applicable*; if his course is undecided, `NULL` means *value unknown*.

**Clean Relational Redesign (decomposed into two valid 1NF relations):**

$$\text{FACULTY}(\underline{\text{FacultyID}}, \text{Department}, \text{Specialization}, \text{Name})$$
$$\text{TEACHING}(\underline{\text{FacultyID}}, \underline{\text{Subject}}, \text{Credits})$$

- `FACULTY` (Degree 4, Cardinality 3):
  `('F101', 'CSE', 'AI', 'Dr. Rao')`, `('F102', 'ECE', 'VLSI', 'Dr. Meera')`, `('F103', 'MECH', 'Thermal', 'Dr. Kabir')`
- `TEACHING` (Degree 3, Cardinality 3):
  `('F101', 'DBMS', 4)`, `('F101', 'OS', 4)`, `('F102', 'Digital Logic', 3)`

*Why decomposition beats forcing `Dr. Kabir` into a single table:* Since `Subject` would be part of a composite PK in a single table, Entity Integrity forbids `NULL` in `Subject`. Separating `FACULTY` and `TEACHING` stores Dr. Kabir cleanly with **zero fake placeholder strings** and **zero `NULL`s**!

### Worked Example 3: Verified SQLite Walkthrough of `NULL` & 3VL Behavior

The following script was executed and verified directly in `sqlite3`:

```sql
CREATE TABLE MARKS (
    StudentID INTEGER,
    Score     INTEGER CHECK (Score >= 0 AND Score <= 100)
);

INSERT INTO MARKS VALUES (1, 85), (2, NULL), (3, 95), (4, 85);

-- 1. Check aggregate behavior
SELECT 'COUNT(*)'     AS metric, COUNT(*)     AS val FROM MARKS
UNION ALL SELECT 'COUNT(Score)', COUNT(Score) FROM MARKS
UNION ALL SELECT 'AVG(Score)',   AVG(Score)   FROM MARKS
UNION ALL SELECT 'SUM(Score)',   SUM(Score)   FROM MARKS;

-- 2. Compare = NULL vs IS NULL
SELECT StudentID FROM MARKS WHERE Score = NULL;
SELECT StudentID FROM MARKS WHERE Score IS NULL;

-- 3. Check GROUP BY with NULL
SELECT Score, COUNT(*) AS cnt FROM MARKS GROUP BY Score;
```

**Observed Output:**

```text
+--------------+--------------------+
|    metric    |        val         |
+--------------+--------------------+
| COUNT(*)     |                  4 |
| COUNT(Score) |                  3 |
| AVG(Score)   | 88.333333333333329 |
| SUM(Score)   |                265 |
+--------------+--------------------+

-- Query "WHERE Score = NULL": (0 rows returned!)

-- Query "WHERE Score IS NULL":
+-----------+
| StudentID |
+-----------+
|         2 |
+-----------+

-- Query "GROUP BY Score":
+-------+-----+
| Score | cnt |
+-------+-----+
|       |   1 |   -- NULL group
|    85 |   2 |
|    95 |   1 |
+-------+-----+
```

Notice two crucial checks:
- Row `(2, NULL)` **passed** `CHECK (Score >= 0 AND Score <= 100)` because `NULL >= 0` evaluates to `UNKNOWN`, and `CHECK` rejects only `FALSE`!
- `AVG(Score)` computed $(85 + 95 + 85)/3 = 265/3 = 88.333\dots$, **ignoring** row 2's `NULL`.

---

## 7. Common Mistakes & Misconceptions

- **Mistake 1: Confusing Degree (Arity) with Cardinality.**
  - *Memory hook:* **Degree** = number of *columns* (attributes, fixed by schema). **Cardinality** = number of *rows* (tuples, changes constantly with DML).
- **Mistake 2: Treating `NULL` as equal to `0` or `""`.**
  - *Correction:* `0` is a known numeric value; `""` is a known zero-length string. `NULL` means *no value present* (unknown, not applicable, or withheld).
- **Mistake 3: Writing `WHERE col = NULL` in SQL.**
  - *Why it fails:* `col = NULL` evaluates to `UNKNOWN` for *every* row (even when `col` is `NULL`!), so `WHERE` returns 0 rows. Always use `IS NULL` / `IS NOT NULL`.
- **Mistake 4: Thinking a SQL `CHECK` constraint blocks `NULL`.**
  - *Correction:* `CHECK` only blocks `FALSE`—it **passes `UNKNOWN`**! Add an explicit `NOT NULL` whenever missing values must be rejected.
- **Mistake 5: Assuming SQL tables automatically forbid duplicate rows.**
  - *Correction:* Pure mathematical relations are **sets** (no duplicates), whereas SQL implements **multisets/bags** by default. You must enforce `PRIMARY KEY` or `UNIQUE` (and use `DISTINCT` in queries) to eliminate duplicates.

---

## 8. Exam Notes

### Memorisation Checklist

- [ ] Formal definitions: Domain $D$, Attribute $A_i$, Relation Schema $R(A_1, \dots, A_n)$, Cartesian Product, Relation State $r(R) \subseteq \text{dom}(A_1) \times \dots \times \text{dom}(A_n)$
- [ ] **Degree / Arity** = #attributes ($n$); **Cardinality** = #tuples ($m$); $t[A_i]$ value notation
- [ ] Complete **terminology mapping** (Relation/Table/File, Tuple/Row/Record, Attribute/Column/Field, Domain/Data Type)
- [ ] **All 6 Characteristics of Relations**: unordered tuples, unordered attributes conceptually (positional shorthand practically), no duplicate tuples (set vs SQL bag), atomic values (1NF), distinct attribute names (dot notation across tables), 3 meanings of `NULL`
- [ ] **3VL truth tables** (`TRUE`, `FALSE`, `UNKNOWN`) + `WHERE` vs `CHECK` vs `COUNT(*)` vs `AVG` rules
- [ ] Relation-as-a-predicate + Closed-World Assumption intuition

### Likely Exam Questions & Crisp Answers

1. **Give the formal set-theoretic definition of a relation schema, a relation state, degree, and cardinality.**
   A *relation schema* $R(A_1, \dots, A_n)$ pairs a relation name $R$ with $n$ distinct attributes, where $n$ is its **degree (arity)**. Letting $\text{dom}(A_i)$ be the domain of atomic values for $A_i$, a *relation state* $r(R) = \{t_1, \dots, t_m\}$ is a finite subset of the Cartesian product $\text{dom}(A_1) \times \dots \times \text{dom}(A_n)$ (allowing `NULL` markers where permitted). Each $t_i = \langle v_1, \dots, v_n \rangle$ is an $n$-tuple, and $m$ is the relation's **cardinality**.
2. **State any four ways an Excel spreadsheet differs from a formal mathematical relation.**
   Unlike a spreadsheet, a formal relation (1) has no inherent row ordering, (2) forbids duplicate rows (it is a set), (3) requires every cell value to be atomic/indivisible (1NF — no comma-separated lists), and (4) requires every column header inside the same table to have a distinct name.
3. **Why does SQL deviate from the mathematical "no duplicate tuples" rule, and how do you enforce set semantics?**
   Duplicate elimination during every `INSERT` or query projection is computationally expensive (requiring sorting or hashing). Therefore SQL uses multisets (bags) by default. You enforce set semantics on tables using `PRIMARY KEY` or `UNIQUE` constraints and on query results using `SELECT DISTINCT`.
4. **Explain the three semantic interpretations of `NULL` values.**
   (1) *Value unknown* (exists in reality, not yet recorded—e.g., missing DOB); (2) *Value not applicable* (attribute makes no sense for that tuple—e.g., `CollegeDegree` for a high-school student); (3) *Value unavailable/withheld* (intentionally hidden or lost during migration).
5. **Evaluate `(TRUE AND UNKNOWN)`, `(FALSE AND UNKNOWN)`, `(FALSE OR UNKNOWN)`, and explain why `WHERE x = NULL` returns no rows.**
   `TRUE AND UNKNOWN = UNKNOWN`; `FALSE AND UNKNOWN = FALSE`; `FALSE OR UNKNOWN = UNKNOWN`. In SQL, `x = NULL` always evaluates to `UNKNOWN` (never `TRUE`), and `WHERE` retains only rows evaluating to `TRUE`, so zero rows are returned.
