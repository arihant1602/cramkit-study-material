---
title: "Data Models, Schemas, and Instances"
summary: "Categories of data models (conceptual, representational, physical, self-describing), the schema-vs-instance distinction, valid states, metadata catalogs, and schema evolution."
---

# Data Models, Schemas, and Instances

When architects design a skyscraper, they do not immediately start pouring concrete; they create conceptual sketches for the client, detailed structural blueprints for engineers, and exact bolt-and-rebar fabrication specs for contractors. Database design uses the exact same layered abstraction through **data models**. Equally important is separating the **static blueprint** of a database (**schema / intension**) from the **changing data sitting inside it at one moment** (**instance / extension**).

---

## 1. What Is a Data Model?

A **data model** is a collection of concepts used to describe the **structure** of a database and achieve **data abstraction** (hiding low-level storage details that most users do not need to know).

A complete data model specifies three components:

1. **Structure:**
   - **Data types** (integers, strings, dates, booleans)
   - **Relationships** (how entities connect, such as a student enrolling in courses)
   - **Constraints** (rules data must satisfy, such as unique IDs or non-negative balances)
2. **Dynamic Aspect (Basic Operations):**
   - **Generic operations** built into the model for retrieving and updating data (such as `INSERT`, `UPDATE`, `DELETE`, `SELECT`)
   - **User-defined operations** specific to an application domain (such as `COMPUTE_GPA()` or `TRANSFER_FUNDS(from, to, amt)`)

---

## 2. Categories of Data Models

Data models are grouped by how close their concepts are to **human perception** versus **computer disk hardware**:

```mermaid
flowchart TD
    MW["Real-World Miniworld (University, Bank, Hospital)"]
    MW --> C["1. High-Level / Conceptual Model (Entities, Attributes, Relationships — ER / EER)"]
    C --> R["2. Representational / Implementation Model (Tables, Records, Pointers — Relational, Network, Hierarchical)"]
    R --> P["3. Low-Level / Physical Model (Record Formats, Byte Offsets, B+-Trees, Hash Access Paths)"]
    P --> HW["Physical Storage Hardware (SSDs / HDDs / Blocks)"]

    MW -.->|"Combined data + tags"| SD["4. Self-Describing Models (JSON, XML, Key-Value / Document NoSQL)"]
```

### 2.1 High-Level (Conceptual) Data Models

- Provide concepts close to how **end users and business stakeholders perceive data**.
- Abstract away every computer and DBMS detail.
- Core concepts:
  - **Entity:** A real-world object or concept (`Student`, `Course`, `Department`).
  - **Attribute:** A property describing an entity (`StudentName`, `RollNo`, `Credits`).
  - **Relationship:** An association among two or more entities (`Student` *ENROLLS_IN* `Course`).
- Primary example: **Entity-Relationship (ER) Model** and **Enhanced ER (EER) Model** (studied in Module 2).

### 2.2 Representational (Implementation / Logical) Data Models

- Sit in the **middle**—easy enough for developers and knowledgeable end users to understand, yet structured enough to be **implemented directly inside a commercial DBMS**.
- Hide physical storage layouts (disk blocks, byte alignment, index pointers) while pinning down exact logical structures and constraints.
- Also called **record-based data models** because databases are structured as fixed-format records of several types.
- Primary examples:
  - **Relational Data Model** (tables, rows, columns, primary/foreign keys — PostgreSQL, Oracle, MySQL)
  - **Network Model** (graph of record types and CODASYL sets)
  - **Hierarchical Model** (tree of record types)
  - *(Object data models also bridge representational and conceptual richness.)*

### 2.3 Low-Level (Physical) Data Models

- Describe **exactly how data is physically stored** inside the computer's storage media.
- Intended strictly for **DBMS implementers, physical database designers, and DBAs**—never typical end users.
- Specify:
  - **Record formats** (field lengths, fixed vs. variable-length headers, null bitmaps, byte alignments)
  - **Record ordering** (unsorted heap files vs. sorted sequential files)
  - **Access paths** (auxiliary structures enabling fast lookup without scanning the whole file—such as **B+-trees**, **hash buckets**, and **bitmap indexes**)
  - **Storage details** (page/block sizes, compression, encryption, tablespace placement)

### 2.4 Self-Describing Data Models

Modern semi-structured and NoSQL applications frequently use **self-describing data models**, which **combine data values directly with their schema descriptors (tags/keys)** inside every stored element rather than enforcing one separate global table schema upfront.

- Primary examples: **XML**, **JSON / BSON**, and many **key-value / document NoSQL** databases (such as MongoDB).
- One document in a collection may carry `{"name": "Aarav", "major": "CSE"}` while the next carries `{"name": "Diya", "skills": ["SQL", "Go"], "internship": true}`.

### Complete Comparison of Data Model Categories

| Criterion | High-Level (Conceptual) | Representational (Logical) | Low-Level (Physical) | Self-Describing |
| :--- | :--- | :--- | :--- | :--- |
| **Target Audience** | Business stakeholders, domain experts, designers. | Application developers, DBAs, technical end users. | Physical DB designers, DBMS engine internals specialists. | Web/API developers, flexible-schema NoSQL engineers. |
| **Abstraction Level** | Highest (hides DBMS & hardware). | Medium (hides disk layout, shows logical tables/keys). | Lowest (exposes disk layout, bytes, indexes). | Flexible (data embeds its own labels/tags). |
| **Core Constructs** | Entities, Attributes, Relationships, Subclasses. | Relations/Tables, Tuples, Keys, Constraints (or records/links). | Record formats, pages/blocks, B+-trees, hashes, pointers. | Key-value pairs, nested arrays, tags/elements. |
| **Directly Implemented in DBMS?** | No (must be mapped to representational model). | Yes (core interface of RDBMS/legacy DBMS). | Yes (inside DBMS storage engine). | Yes (native in Document/XML stores). |
| **Examples** | ER Model, EER Model, UML Class Model. | Relational, Network, Hierarchical models. | Unordered heap + B+-tree, ISAM, clustered index files. | JSON, BSON, XML, MongoDB documents. |
| **Lifecycle Phase** | Requirements & conceptual design. | Logical design & application querying. | Physical design & performance tuning. | Agile/semi-structured ingestion & API exchange. |

---

## 3. Database Schema (Intension) vs. Database State / Instance (Extension)

This distinction is one of the most heavily tested fundamentals in database systems.

### 3.1 Database Schema (Intension)

- **Plain-language intuition:** The empty column headers and rules of a spreadsheet, or the variable/struct declarations in a C program (`struct Student { int id; char name[50]; };`).
- **Formal definition:** The overall logical description of a database—its table names, attribute names, data types, relationships, and integrity constraints. Also called the **intension** (note the spelling with **s**, not *intention*).
- **Schema Diagram:** A graphical or compact textual display of the schema, usually showing relation names, attributes, and primary/foreign key constraints (often omitting detailed data types or constraints unless needed). Each object in the schema (such as `STUDENT` or `COURSE`) is called a **schema construct**.
- **Notation example:**
  $$\text{STUDENT}(\underline{\text{StudentID}}: \text{INT}, \text{Name}: \text{VARCHAR}(50), \text{Major}: \text{VARCHAR}(30), \text{GPA}: \text{DECIMAL}(3,2))$$
- **Key properties:** Specified during database design; **rarely changes**; a single database normally has **one** active conceptual schema.

### 3.2 Database State / Instance / Snapshot (Extension)

- **Plain-language intuition:** The actual rows typed into the spreadsheet at 2:00 PM today, or the runtime values held inside RAM by a program's struct instances at line 42.
- **Formal definition:** The actual collection of data stored in a database **at a particular moment in time $t$**. Also called a **database state**, **snapshot**, or **extension** (the current set of tuples that *populate* the schema).
- **Key properties:** Changes constantly during daily operations on every `INSERT`, `UPDATE`, or `DELETE`; a single database passes through **thousands or millions of distinct instances** over its lifetime.

### 3.3 Empty State, Initial State, Valid State, and Invalid State

```mermaid
stateDiagram-v2
    [*] --> SchemaOnly: "DDL executed (CREATE TABLE)"
    SchemaOnly --> EmptyState: "0 rows stored (t0)"
    EmptyState --> InitialState: "First bulk data load (t1)"
    InitialState --> ValidState_t2: "Valid DML (INSERT / UPDATE / DELETE)"
    ValidState_t2 --> ValidState_t3: "Valid DML (t3)"
    ValidState_t2 --> Rejected: "Invalid DML (violates constraint)"
    Rejected --> ValidState_t2: "DBMS rolls back / rejects"
    ValidState_t3 --> ValidState_t2: "Subsequent valid DML"
```

- **Empty State:** Immediately after defining the schema via DDL (`CREATE TABLE`), before any rows are loaded. The schema **exists**, even though the instance contains zero tuples.
- **Initial State:** The database state right after the first batch of data is populated/loaded.
- **Current State:** The live snapshot at the present instant; every valid DML update transitions the database from one current state to a new current state.
- **Valid State:** A database state that obeys **both** the declared schema structure **and every integrity constraint** (data types, `NOT NULL`, unique keys, foreign keys, `CHECK` rules). Guaranteeing that every committed state is a valid state is the DBMS's core integrity job.
- **Invalid State:** A state in which at least one record violates the schema structure or an integrity constraint (for example, a duplicate `StudentID`, a negative `Age`, or an enrollment referencing a nonexistent course). A correctly configured DBMS rejects transitions into invalid states.

### 3.4 Role of the DBMS Metadata Catalog

Where does the schema actually live once created? Inside the **DBMS Catalog (System Catalog / Data Dictionary)**—a special set of internal system tables holding the **metadata**:

- Names and structures of every relation (table), column, and view
- Data types, lengths, default values, and nullability of every column
- Definitions of primary keys, unique keys, foreign keys, and `CHECK` constraints
- Storage details: file locations, page sizes, index definitions (B+-trees/hashes)
- Security metadata: user accounts, roles, and access privileges

Notice a subtle distinction:
- The **schema** is the *logical description/design* of the database.
- The **catalog** is the *physical metadata repository* inside the DBMS that stores the schema description (plus storage, indexing, and security metadata) so the engine can read it at runtime.

### Complete Comparison: Schema vs. Instance

| Dimension | Database Schema (**Intension**) | Database Instance (**Extension**) |
| :--- | :--- | :--- |
| **Definition** | Overall structural blueprint/description of the database. | Actual data rows present in the database at time $t$. |
| **Synonyms** | Intension, database description, blueprint. | Extension, database state, snapshot, occurrence. |
| **Contents** | Relation names, attribute names, data types, relationships, constraints. | Actual tuples (rows) containing atomic values. |
| **When Created** | Database design / DDL phase (before data entry). | Operational / DML phase (starting with initial load). |
| **Change Frequency** | Relatively static; modified rarely (schema evolution). | Highly dynamic; changes on every `INSERT`, `UPDATE`, `DELETE`. |
| **Multiplicity** | Exactly **one** active conceptual schema per database. | **Many** states/snapshots over the database's lifetime. |
| **Programming Analogy** | Variable/struct *type declaration* (`struct Student { int id; char name[50]; };`). | Runtime *value* stored in that struct at a specific step. |
| **Changed By** | **DDL** (`CREATE`, `ALTER`, `DROP`). | **DML** (`INSERT`, `UPDATE`, `DELETE`). |

---

## 4. Schema Evolution

Although schemas are designed to be relatively static, real organizations change: new laws demand Aadhaar/tax IDs, universities switch grading scales, or hospitals add telemedicine URLs. **Schema evolution** is the controlled process of modifying a live database's schema to accommodate new requirements (for example, `ALTER TABLE STUDENT ADD DateOfBirth DATE;`).

### Mechanics of Executing Schema Evolution

1. **Catalog Update:** The DBMS modifies the relation's metadata entry in the system catalog.
2. **Physical Storage Adjustment:**
   - *Metadata-only (fast) change:* In modern engines (such as PostgreSQL 11+, MySQL 8 Instant DDL, or Oracle), appending a nullable column or a column with a constant default can often be recorded strictly in the catalog; existing disk rows are returned with `NULL`/default lazily when read.
   - *Table-rewrite (expensive) change:* Changing a column's data type (e.g., `INT` → `VARCHAR`), adding a strict `NOT NULL` constraint with backfilled computed values, or splitting/reordering physical record layouts may require **rewriting every disk page** of millions of historical rows and **rebuilding dependent indexes**.

### Operational Costs and Challenges

- **Storage I/O & CPU Overhead:** Full-table rewrites and index rebuilds consume massive disk bandwidth and temporary storage (often needing free disk space equal to the table size during online copy).
- **Concurrency Locks & Downtime:** Classic `ALTER TABLE` takes an exclusive **metadata/schema lock**, temporarily blocking live `SELECT`, `INSERT`, and `UPDATE` traffic until finished unless **online DDL** algorithms (shadow-table copy + delta replay) are used.
- **Downstream Invalidation:** Dropping, renaming, or splitting columns can break **dependent external views**, stored procedures, triggers, ETL pipelines, and compiled application queries. Engineering teams often use the **expand-and-contract pattern** (add new column → dual-write → backfill → switch reads → drop old column later) to achieve zero-downtime evolution.
- **Historical Compatibility:** Old backups restored alongside new application code may mismatch schemas unless schema versions are tracked via migration tools (such as Flyway or Liquibase).

---

## 5. Worked Examples

### Worked Example 1: One Miniworld Requirement Across All Four Data-Model Categories

Suppose a university tracks **"students enrolling in courses with a grade."**

1. **Conceptual (ER Model):**
   - Two entities `STUDENT` and `COURSE`, linked by a many-to-many relationship `ENROLLS_IN` carrying attribute `Grade`.
   - Zero mention of data types, foreign keys, disk pages, or JSON braces.
2. **Representational (Relational Model):**
   - `STUDENT(RegNo: VARCHAR(10) PK, Name: VARCHAR(50))`
   - `COURSE(CourseCode: VARCHAR(10) PK, Title: VARCHAR(60), Credits: INT)`
   - `ENROLLMENT(RegNo: VARCHAR(10) FK, CourseCode: VARCHAR(10) FK, Grade: CHAR(1), PK(RegNo, CourseCode))`
3. **Physical (Storage Engine Model):**
   - `ENROLLMENT` stored in 8 KB slotted heap pages on `/var/lib/pgdata/base/16384`.
   - Fixed 10-byte prefix for `RegNo`, 10-byte `CourseCode`, 1-byte ASCII `Grade`, 1-byte null bitmap, 24-byte tuple header.
   - Composite **B+-tree index** on `(RegNo, CourseCode)` for $O(\log N)$ point lookups, plus secondary index on `CourseCode`.
4. **Self-Describing (JSON Document Model):**
   ```json
   {
     "regNo": "24BCE1042",
     "name": "Meera",
     "enrollments": [
       { "courseCode": "BACSE202", "grade": "S" },
       { "courseCode": "BAMAT201", "grade": "A", "audit": false }
     ]
   }
   ```
   Notice the field names sit *inside* every record, and the second enrollment object even carries an optional `"audit"` tag absent from the first.

### Worked Example 2: Tracing Empty, Initial, Valid, and Invalid States

Given schema:
$$\text{COURSE}(\underline{\text{Code}}: \text{VARCHAR}(10), \text{Title}: \text{VARCHAR}(40) \text{ NOT NULL}, \text{Credits}: \text{INT CHECK } (1 \le \text{Credits} \le 5))$$

Trace five sequential moments in time:

| Time | Action Executed | Resulting State | Valid? | Explanation |
| :--- | :--- | :--- | :--- | :--- |
| $t_0$ | `CREATE TABLE COURSE (<columns>);` | $\emptyset$ (0 tuples) | **Valid** (Empty State) | Schema exists in catalog; no constraint violated by zero tuples. |
| $t_1$ | Insert `('BACSE202', 'Database Systems', 4)` and `('BACSE204', 'Operating Systems', 4)` | 2 tuples | **Valid** (Initial State) | Unique PKs, non-null titles, credits in `[1, 5]`. |
| $t_2$ | Insert `('BAENG101', 'Technical Writing', 2)` | 3 tuples | **Valid** (Current State) | Transitions cleanly from $t_1$ state to new valid state $t_2$. |
| $t_3$ | Insert `('BACSE202', 'Duplicate DB', 3)` | **Rejected** — remains at $t_2$ (3 tuples) | **Would be Invalid** | Violates primary key uniqueness (`'BACSE202'` already present). |
| $t_4$ | Insert `('BAHUM105', 'Seminar', 0)` | **Rejected** — remains at $t_2$ (3 tuples) | **Would be Invalid** | Violates `CHECK (1 <= Credits <= 5)` domain constraint. |

*Notice:* Across all five steps, the **schema (intension)** never changed once; only the **instance (extension)** changed (at $t_1$ and $t_2$) or stayed protected (at $t_3$ and $t_4$).

### Worked Example 3: Step-by-Step Schema Evolution Walkthrough

Starting schema (`STUDENT`, 2 million rows) and dependent view:

```sql
-- Initial Schema (Version 1)
CREATE TABLE STUDENT (
    RegNo    VARCHAR(10) PRIMARY KEY,
    FullName VARCHAR(80) NOT NULL,
    Major    VARCHAR(30) NOT NULL
);

CREATE VIEW CSE_ROSTER AS
SELECT RegNo, FullName FROM STUDENT WHERE Major = 'CSE';
```

**Evolution Requirement:** Add optional `DateOfBirth`, and split `FullName` into `FirstName` and `LastName`.

1. **Step 1 (Low-cost additive DDL):**
   ```sql
   ALTER TABLE STUDENT ADD DateOfBirth DATE;
   ```
   - Updates system catalog; existing 2 million rows conceptually receive `NULL` for `DateOfBirth` (*value unknown*).
   - `CSE_ROSTER` continues functioning with **zero** changes!
2. **Step 2 (Breaking structural evolution using safe expand-and-contract):**
   - Add `FirstName VARCHAR(40)` and `LastName VARCHAR(40)` (nullable initially).
   - Backfill values from `FullName` in small batches (avoiding long exclusive locks).
   - Update `CSE_ROSTER` so legacy callers still receive `FullName` dynamically:
     ```sql
     CREATE OR REPLACE VIEW CSE_ROSTER AS
     SELECT RegNo, FirstName || ' ' || LastName AS FullName
     FROM STUDENT
     WHERE Major = 'CSE';
     ```
   - After every application stops reading the physical `FullName` column, drop `FullName` and apply `NOT NULL` to `FirstName` and `LastName`.

*(Notice how views cushion schema evolution—a direct preview of **logical data independence** in Topic 04!)*

---

## 6. Common Mistakes & Misconceptions

- **Mistake 1: Spelling "Intension" as "Intention."**
  - *Why it happens:* English auto-correct and phonetic similarity.
  - *Correction:* In logic and database theory, **intension** (with an **s**) means the defining specification/schema, paired with **extension** (the actual set of instances/tuples).
- **Mistake 2: Saying an empty table has "no schema."**
  - *Correction:* Running `CREATE TABLE` defines the schema immediately inside the catalog; the table simply has an **empty database state** (`0` rows).
- **Mistake 3: Thinking "schema" means the same thing as "database state."**
  - *Correction:* A schema defines **column names and rules** (`STUDENT(RegNo, Name)`); a state/instance holds the **actual values** (`('24BCE1042', 'Meera')`).
- **Mistake 4: Claiming schemas are strictly immutable.**
  - *Correction:* Schemas change *infrequently* compared to instances—not *never*. **Schema evolution** modifies schemas via DDL (`ALTER TABLE`), though it requires careful planning due to locking, rewriting, and downstream invalidation costs.
- **Mistake 5: Confusing the ER Model with a Representational/Relational Model.**
  - *Correction:* ER is **high-level/conceptual** (entities, relationships; not directly executed by SQL engines); the Relational Model is **representational/logical** (tables, primary/foreign keys; directly implemented by RDBMSs).

---

## 7. Exam Notes

### Memorisation Checklist

- [ ] Definition of **Data Model** (structure: data types, relationships, constraints + operations: generic & user-defined)
- [ ] Four data model categories: **Conceptual/High-level** (ER/EER), **Representational/Logical** (Relational, Network, Hierarchical), **Physical/Low-level** (record formats, ordering, B+-trees, hashes), **Self-describing** (JSON, XML, NoSQL)
- [ ] **Schema = Intension** (static blueprint, created in design, changed via DDL, 1 active schema) vs. **Instance/State/Snapshot = Extension** (dynamic rows at time $t$, changed via DML, many states)
- [ ] States: Empty, Initial, Current, Valid (satisfies schema + all constraints) vs. Invalid
- [ ] **DBMS Catalog / Data Dictionary**: stores metadata (schema + physical + security descriptions)
- [ ] **Schema Evolution**: `ALTER TABLE`, metadata-only vs. table-rewrite cost, locking/downtime, downstream view/app invalidation, expand-and-contract mitigation

### Likely Exam Questions & Crisp Answers

1. **Define a data model and distinguish between its three classical categories.**
   A *data model* is a collection of concepts describing database structure (data types, relationships, constraints) and basic operations to achieve data abstraction. *High-level (conceptual)* models (e.g., ER) match human perception using entities, attributes, and relationships. *Representational (logical)* models (e.g., Relational, Network, Hierarchical) hide disk details yet map directly to DBMS implementations. *Low-level (physical)* models describe exact record formats, orderings, and access paths (e.g., B+-trees) for specialists.
2. **What is a self-describing data model? Give two examples.**
   A self-describing data model embeds structural tags or field names directly inside each stored data item instead of separating schema and data globally. Examples include **JSON/BSON** document databases (e.g., MongoDB) and **XML**.
3. **Compare Database Schema (Intension) and Database Instance (Extension) on four points.**
   *Schema (Intension)* is the structural blueprint, specified during design, changed rarely via DDL, with one active definition. *Instance (Extension)* is the data stored at time $t$, populated during operation, changed constantly via DML, passing through many snapshots over the database's lifetime.
4. **Distinguish between a Valid State and an Invalid State, and explain how the DBMS maintains validity.**
   A *valid state* satisfies both the schema structure and every integrity constraint defined on the database; an *invalid state* violates at least one constraint. On every DML operation, the DBMS validates proposed changes against the catalog metadata and rejects/rolls back any operation that would produce an invalid state.
5. **What is Schema Evolution, and why is it operationally expensive in a live system?**
   *Schema evolution* is modifying an existing database schema (e.g., adding, renaming, or altering columns via `ALTER TABLE`) to meet changing requirements. It can be expensive because structural changes may require rewriting millions of physical rows, rebuilding indexes, holding schema locks that block concurrent traffic, and updating broken dependent views or applications.
