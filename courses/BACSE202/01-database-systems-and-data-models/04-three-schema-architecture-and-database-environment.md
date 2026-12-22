---
title: "Three-Schema Architecture and Database Environment"
summary: "ANSI-SPARC three-schema architecture, logical and physical data independence, DBMS languages (DDL, SDL, VDL, DML, DCL, TCL), interfaces, internal DBMS modules, utilities, and client-server architectures."
---

# Three-Schema Architecture and Database Environment

Why does adding a faster index on disk not break your university portal? And how does a single PostgreSQL server accept SQL queries from web apps, mobile apps, DBA terminals, and Python scripts simultaneously? Two foundational blueprints answer these questions: the **ANSI/SPARC Three-Schema Architecture** (which isolates users from physical storage) and the **Database System Environment** (which organizes compilers, optimizers, managers, utilities, and client-server tiers into a working engine).

---

## 1. ANSI/SPARC Three-Schema Architecture

Standardized in the 1970s by the **ANSI/SPARC** committee, the **Three-Schema Architecture** separates user applications from the physical database by organizing schema descriptions at **three abstraction levels**, connected by **two mapping layers**:

```mermaid
flowchart TD
    U1["End Users / Apps (HR)"] --> E1["External View 1 (Staff Directory)"]
    U2["End Users / Apps (Payroll)"] --> E2["External View 2 (Salary Summary)"]
    U3["End Users / Apps (Registrar)"] --> E3["External View 3 (Student Roster)"]

    E1 <-->|"External / Conceptual Mapping"| C
    E2 <-->|"External / Conceptual Mapping"| C
    E3 <-->|"External / Conceptual Mapping"| C

    C["Conceptual Level — Conceptual Schema (Whole DB Logical Structure, Entities, Relationships, Constraints)"]
    C <-->|"Conceptual / Internal Mapping"| I

    I["Internal Level — Internal Schema (Physical Storage Structure, Record Formats, B+-Trees, Compression, Encryption)"]
    I <--> D["Stored Database (OS Files on SSDs / HDDs)"]
```

### 1.1 The Three Levels

| Level | Data Model Used | What It Describes | Who Interacts With It | Concrete University / HR Example |
| :--- | :--- | :--- | :--- | :--- |
| **External Level** (View Level) | Representational (tailored subset/derived) | **Multiple external schemas (user views)**: each exposes only the portion of the database relevant to one user group and hides the rest. | End users, application programs, view designers. | HR sees `(EmpID, Name, Dept, Phone)`; Payroll sees `(EmpID, Name, GrossPay, Tax)`; students see derived `GPA`. |
| **Conceptual Level** (Logical Level) | High-level or Representational (commonly Relational) | **Single conceptual schema**: integrated logical structure of the *entire* database—all entities, data types, relationships, user operations, and integrity constraints—hiding all physical storage details. | DBA, logical database designers. | Full normalized tables `EMPLOYEE`, `DEPARTMENT`, `SALARY_GRADE`, `ENROLLMENT`, with PK/FK/`CHECK` rules. |
| **Internal Level** (Physical Level) | Low-level (Physical) | **Single internal schema**: exact physical storage structure on disk—record layouts, block/page allocations, file organizations, B+-tree/hash access paths, compression, and encryption. | Physical DB designers, DBMS storage specialists, DBA tuning. | `EMPLOYEE` stored in 8 KB compressed heap pages with clustered B+-tree on `EmpID` and secondary hash index on `DeptID`. |

> [!IMPORTANT]
> The **three schemas are only descriptions (metadata)** stored in the system catalog. The **only** place actual data rows physically exist is the **Stored Database** at the bottom!

### 1.2 Mappings Between Levels

**Mapping** is the runtime process of transforming user requests and returning formatted results across adjacent schema levels:

1. **External / Conceptual Mapping:** Translates a query written against an External View (for example, `PayrollView`) into equivalent operations against the Conceptual Schema tables, then reshapes the conceptual result back into the view format.
2. **Conceptual / Internal Mapping:** Translates conceptual operations (for example, "find employee with `EmpID = 104`") into physical block reads/writes on the Stored Database using indexes and record pointers.

### 1.3 Practical Overhead in Commercial DBMSs

In a *strict* theoretical implementation, every single SQL query passes through **two** translation layers on the way down and **two** reformatting layers on the way up—adding parsing, CPU, and latency overhead during high-throughput OLTP workloads. Because of this overhead:

- Most commercial RDBMSs (PostgreSQL, Oracle, MySQL, SQL Server) **do not strictly enforce three completely isolated schema files**.
- Instead, physical hints (tablespaces, index definitions, compression flags) live alongside logical table definitions in the **system catalog**, and view definitions are **inlined/compiled directly** into the query execution plan (query rewriting/view merging) before hitting the storage engine.

---

## 2. Data Independence

The primary architectural payoff of the three-schema architecture is **Data Independence**—the capacity to change the schema at **one level** without having to modify the schema (or application programs) at the **next higher level**.

### 2.1 Physical Data Independence

- **Definition:** The capacity to modify the **Internal Schema** without modifying the **Conceptual Schema** (and therefore without changing External Schemas or application programs).
- **What absorbs the change:** Only the **Conceptual / Internal Mapping** is updated.
- **Concrete examples:**
  - Creating or dropping a secondary **B+-tree** or **hash index** on `EMPLOYEE(DeptID)` to speed up queries.
  - Reorganizing a file from an unsorted heap to a sorted/clustered structure.
  - Enabling page-level compression or transparent data encryption (TDE) on disk files.
  - Migrating data files from spinning HDDs to NVMe SSDs or changing tablespace partitions.
- **Note on performance:** Existing application queries produce the exact same *results* without rewriting—though they may run much faster (or slower).

### 2.2 Logical Data Independence

- **Definition:** The capacity to modify the **Conceptual Schema** without modifying **External Schemas** or existing application programs.
- **What absorbs the change:** Only the **External / Conceptual Mapping** (view definitions) is updated.
- **Concrete examples:**
  - **Adding** a brand-new table (e.g., `SUPPLIER_AUDIT`) or adding a new optional column (e.g., `EmergencyContact`) — existing views simply ignore the new item.
  - **Splitting** one column `FullName` into `FirstName` and `LastName` — existing views concatenate `FirstName || ' ' || LastName AS FullName` dynamically.
  - **Combining** two tables or decomposing a table during normalization — a legacy view performs a `JOIN` behind the scenes so old reports keep seeing the original layout.
  - **Removing** a record type or attribute *only* if no external view or application depends on it (otherwise those external schemas must adapt).

### 2.3 Comparison: Logical vs. Physical Data Independence

| Dimension | Physical Data Independence | Logical Data Independence |
| :--- | :--- | :--- |
| **Schema Modified** | Internal Schema (physical storage). | Conceptual Schema (logical structure). |
| **Schema Protected** | Conceptual Schema, External Schemas, and Applications. | External Schemas and Applications. |
| **Mapping Updated** | Conceptual / Internal Mapping. | External / Conceptual Mapping. |
| **Typical Triggers** | Adding indexes, changing file organization, compression, SSD migration, partitioning. | Adding/dropping columns or entities, splitting/merging tables, altering relationships. |
| **Difficulty to Achieve** | **Easier** — applications do not reference disk offsets or indexes directly. | **Harder** — applications depend heavily on the logical meaning and structure of the data they consume. |
| **DBMS Support Today** | Strongly supported in almost all modern RDBMSs. | Partially supported via views (limited when updating complex multi-table views or removing referenced fields). |

> [!TIP]
> **Why is Logical Data Independence strictly harder?** Physical changes only touch *how bytes sit on disk*; logical changes alter the *meaning and relationships of facts* that apps read and update. Simple subset views are easy to preserve, but once you split tables or drop columns used in writes (`INSERT`/`UPDATE`), updating through a view can become ambiguous or impossible.

---

## 3. DBMS Languages

Users, DBAs, and applications communicate with a DBMS through specialized languages (in SQL systems, most of these are **sublanguages unified inside SQL**).

> [!NOTE]
> Introductory slides focus primarily on the three-schema architecture and environment overview. The full taxonomy of **SDL, VDL, procedural vs. non-procedural DML, DCL, and TCL** below aligns with Elmasri & Navathe and the BACSE202 laboratory syllabus (which explicitly tests DDL, DML, DCL, and TCL).

| Language | Full Name | Purpose / Schema Level | Representative SQL Commands |
| :--- | :--- | :--- | :--- |
| **DDL** | Data Definition Language | Defines and modifies the **Conceptual Schema** (and when SDL/VDL are merged, internal hints & views too). | `CREATE TABLE`, `ALTER TABLE`, `DROP TABLE`, `TRUNCATE` |
| **SDL** | Storage Definition Language | Specifies the **Internal Schema** (storage structures, page allocation, clustering, indexes). In modern RDBMSs, handled via storage clauses and `CREATE INDEX` rather than a separate pure language. | `CREATE INDEX`, `CREATE TABLESPACE`, `ALTER TABLE <name> ENGINE=InnoDB` |
| **VDL** | View Definition Language | Specifies **External Schemas (User Views)** and External/Conceptual mappings. In SQL, integrated inside DDL. | `CREATE VIEW`, `DROP VIEW` |
| **DML** | Data Manipulation Language | Retrieves, inserts, deletes, and modifies actual **instance data** inside tables. | `SELECT`, `INSERT`, `UPDATE`, `DELETE` |
| **DCL** | Data Control Language | Controls **security, user access rights, and privileges** on database objects. | `GRANT`, `REVOKE` |
| **TCL** | Transaction Control Language | Manages **transaction boundaries**, durability, and partial undo points. | `COMMIT`, `ROLLBACK`, `SAVEPOINT`, `SET TRANSACTION` |

### High-Level (Non-Procedural) vs. Low-Level (Procedural) DML

| Criterion | High-Level / Non-Procedural (Declarative) DML | Low-Level / Procedural DML |
| :--- | :--- | :--- |
| **Core Principle** | Specifies **WHAT** data to retrieve or change—*not* how to locate it. | Specifies **WHAT** data to retrieve **AND HOW** to loop/navigate record by record. |
| **Processing Unit** | **Set-at-a-time** (operates on entire tables/sets of tuples at once). | **Record-at-a-time** (fetches one tuple per loop step via a cursor/pointer). |
| **Standalone Usage?** | Can be typed interactively at a terminal OR embedded inside a host language (Java/Python/C). | Usually embedded inside a general-purpose host programming language (PL/SQL, C, Java) with loop constructs. |
| **Optimization** | DBMS query optimizer picks the fastest execution plan (indexes, join order). | Programmer manually controls iteration order and lookup logic. |
| **Example** | `SELECT Name FROM STUDENT WHERE CGPA > 8.5;` | Opening a PL/SQL `CURSOR`, looping `FETCH c INTO v_name; EXIT WHEN c%NOTFOUND;`, checking `IF v_cgpa > 8.5`. |

---

## 4. DBMS Interfaces

Because different actors have vastly different technical skills, DBMSs provide user-friendly interfaces on top of raw query languages:

1. **Menu-Based Interfaces (Web Clients / Browsing):** Present lists of options (menus) guiding users step by step—ideal for web shopping portals and library catalogs where users do not memorize query syntax.
2. **Apps for Mobile Devices:** Touch-driven smartphone apps presenting concise forms, buttons, and API calls tailored to small screens (banking, ride-hailing, food delivery).
3. **Forms-Based Interfaces:** Display fillable screen forms per user—ideal for **naive/parametric end users** inserting or looking up individual records (hospital admissions, HR onboarding) with built-in input validation.
4. **Graphical User Interfaces (GUIs):** Show a visual schema diagram where users click tables, drag join links, and pick filters graphically (query-by-example tools, pgAdmin visual query builder).
5. **Natural Language Interfaces:** Accept typed English/human questions (e.g., "Show top 5 CSE students by CGPA"), consult a semantic schema dictionary to interpret intent, and translate them into executable SQL queries (often enhanced by LLMs today).
6. **Keyword-Based Database Search:** Accept Google-style free-text keywords and rank matching database records or web pages (e-commerce search bars).
7. **Speech Input and Output:** Spoken queries and synthesized voice responses for hands-free or accessibility workflows (automated phone banking, railway inquiry hotlines).
8. **Interfaces for Parametric Users:** Ultra-fast, shortcut/function-key terminals crafted for repetitive high-speed workflows (bank teller desks, airline check-in counters).
9. **Interfaces for the DBA:** Privileged command-line and dashboard interfaces enabling account/role creation, tablespace configuration, query profiling, backup scheduling, and disaster recovery.

---

## 5. The Database System Environment & Internal DBMS Component Modules

A modern DBMS is not a monolith; it is layered into specialized cooperating modules. The diagram below shows the classic component architecture from user inputs down to stored disk files:

```mermaid
flowchart TD
    subgraph Users["Users & Developers"]
        DBA["DBA Staff"]
        CU["Casual Users"]
        AP["Application Programmers"]
        PU["Parametric / Naive Users"]
    end

    subgraph Compilers["Translation & Compilation Layer"]
        DDLC["DDL Compiler"]
        QCC["Query Compiler & Optimizer"]
        PRE["Precompiler & Host-Language Compiler"]
        DMLC["DML Compiler"]
    end

    subgraph Runtime["Runtime & Transaction Engine"]
        RDP["Runtime Database Processor"]
        CCR["Concurrency Control / Backup & Recovery"]
        SDM["Stored Data Manager & Buffer Manager"]
    end

    subgraph Storage["Disk Storage"]
        CAT["System Catalog (Data Dictionary / Metadata)"]
        DBF["Stored Database, Indexes & Transaction Logs"]
    end

    DBA -->|"Privileged DDL/DCL"| DDLC
    CU -->|"Interactive SQL"| QCC
    AP -->|"Host code + embedded SQL"| PRE
    PRE -->|"Host obj code"| CT["Compiled Canned Transactions"]
    PRE -->|"Extracted DML"| DMLC
    DMLC --> CT
    PU -->|"Parameters / forms"| CT

    DDLC -->|"Writes metadata"| CAT
    QCC -->|"Reads stats & schema"| CAT
    QCC -->|"Execution plan"| RDP
    CT -->|"Optimized commands"| RDP
    RDP -->|"Reads/writes catalog"| CAT
    RDP <--> CCR
    RDP <--> SDM
    SDM <--> DBF
```

### Responsibilities of Each Internal Module

- **DDL Compiler:** Parses DDL definitions (`CREATE TABLE`, constraints, views) and writes the compiled metadata descriptions directly into the **System Catalog**.
- **Interactive Query Compiler & Optimizer:** Parses ad-hoc SQL from casual/sophisticated users, validates names and privileges against the catalog, translates the query into an internal tree, **optimizes** the execution plan (choosing indexes and join algorithms), and hands the plan to the runtime processor.
- **Precompiler & Host-Language Compiler:** Scans application programs (Java, C, Python) containing embedded SQL; sends non-SQL code to the host compiler and extracts DML statements to the **DML Compiler** so both link together into pre-optimized **canned transactions**.
- **Runtime Database Processor:** Executes compiled query plans and canned transactions at runtime—invoking privilege checks, reading metadata, fetching tuples, performing updates, and handling errors.
- **Concurrency Control, Backup & Recovery Subsystems:** Coordinate simultaneous multiuser transactions (locking/MVCC/timestamps) and write **transaction logs (write-ahead logs)** to recover atomically after crashes.
- **Stored Data Manager & Buffer Manager:** Control low-level OS disk I/O, moving fixed-size pages/blocks between disk files and an in-memory **buffer pool (cache)** so frequently accessed index nodes and rows stay fast in RAM.
- **System Catalog (Data Dictionary):** Stores schema definitions, statistics (row counts, histograms for the optimizer), index definitions, and user privileges.

### Database System Utilities & Auxiliary Tools

Beyond the core engine, real DBMS deployments include:

- **Loading Utilities:** Bulk-import massive existing flat files (CSV, JSON, mainframe dumps) into freshly created database tables rapidly.
- **Backup Utilities:** Create full or incremental consistent copies of the database (often online without shutting down users) onto secondary storage/tape/cloud buckets.
- **Database Storage Reorganization Utilities:** Compact fragmented free space, rebuild bloated indexes, and cluster/reorder table files to restore peak read speed.
- **Performance Monitoring Utilities:** Track query execution latency, buffer cache hit ratios, lock waits, disk I/O saturation, and slow queries so DBAs can tune indexes and parameters.
- **Additional Utilities:** Sorting, data compression, integrity-checking tools, and automated report generators.
- **CASE & Application Tools:** Visual ER/schema design suites, automated data dictionary browsers, code generators, and communication middleware (e.g., JDBC/ODBC drivers) linking front ends to the DBMS.

---

## 6. Centralized and Client-Server Architectures

As networking evolved from mainframes to cloud web apps, database deployment architectures progressed through three main patterns:

```mermaid
flowchart LR
    subgraph Cent["Centralized Architecture"]
        T1["Dumb Terminal 1"] --> MF["Mainframe (UI + App + DBMS + DB)"]
        T2["Dumb Terminal 2"] --> MF
    end

    subgraph TwoTier["2-Tier Client-Server"]
        C1["Thick Client (UI + App Logic)"] -->|"SQL via ODBC / JDBC"| DB2["DBMS Server (Query + Storage)"]
        C2["Thick Client (UI + App Logic)"] -->|"SQL via ODBC / JDBC"| DB2
    end

    subgraph ThreeTier["3-Tier Client-Server"]
        W1["Client (Browser / Mobile UI)"] -->|"HTTPS / REST API"| APP["Application / Web Server (Business Logic)"]
        APP -->|"Pooled SQL (JDBC/Driver)"| DB3["Database Server (DBMS + Data)"]
    end
```

### Detailed Comparison

| Dimension | Centralized (Mainframe) | 2-Tier Client-Server | 3-Tier (or n-Tier) Client-Server |
| :--- | :--- | :--- | :--- |
| **Where Processing Runs** | 100% on one central mainframe; terminals only display characters. | **Tier 1 (Client):** UI + business logic. **Tier 2 (Server):** DBMS query/storage engine. | **Tier 1 (Client):** Thin UI. **Tier 2 (App Server):** Business logic, validation, auth. **Tier 3 (DB Server):** DBMS engine. |
| **Communication Interface** | Direct terminal links / VT100 protocols. | Open database APIs (**ODBC**, **JDBC**, native SQL drivers). | HTTPS/REST/gRPC between Tier 1–2; pooled SQL/ODBC/JDBC between Tier 2–3. |
| **Security** | Strong physical isolation, outdated UX. | Weak for public web (clients hold DB credentials/network access to port 5432/3306). | **Strongest** — database hidden in private subnet; only App Server talks to DB. |
| **Scalability** | Limited to vertical scaling (bigger mainframe). | Limited by max open DB connections from thousands of clients. | **High** — App servers scale horizontally with load balancers and connection pooling. |
| **Maintainability** | Single central update point. | Hard — business-rule changes force redeploying desktop client software on every PC. | **Easy** — update business logic once on the App Server; browsers/apps pick it up instantly. |
| **Typical Use Case** | Legacy core banking/airline mainframes. | Internal LAN desktop tools (ERP admin console, SQL Workbench, small office apps). | Modern web platforms, mobile banking, e-commerce, SaaS cloud apps. |

*(Note: **2-tier** clients run heavy application logic and are called **thick/fat clients**; **3-tier** browsers/apps run mostly UI and are called **thin clients**.)*

---

## 7. Worked Examples

### Worked Example 1: Tracing a Query Through the Three-Schema Architecture

Suppose a Payroll clerk runs:
```sql
SELECT EmpName, NetPay FROM PAYROLL_VIEW WHERE EmpID = 104;
```
Assume the underlying Conceptual table is `EMPLOYEE(EmpID, FirstName, LastName, BaseSalary, TaxRate)` and `PAYROLL_VIEW` computes `FirstName || ' ' || LastName AS EmpName` and `BaseSalary * (1 - TaxRate) AS NetPay`.

1. **External Level:** Clerk submits the query against `PAYROLL_VIEW` (cannot see `Phone`, `Address`, or raw `TaxRate` formula).
2. **External / Conceptual Mapping:** Rewrites the query into conceptual terms:
   `SELECT FirstName || ' ' || LastName, BaseSalary * (1 - TaxRate) FROM EMPLOYEE WHERE EmpID = 104;`
3. **Conceptual Level:** Checks permissions (`DCL`), verifies types, confirms `EmpID = 104` uses the primary key definition.
4. **Conceptual / Internal Mapping:** Consults catalog access paths—discovers a **B+-tree index** `idx_emp_pk` on `EMPLOYEE(EmpID)`.
5. **Internal Level:** Traverses the B+-tree down to the leaf pointer `(Page 42, Slot 7)` in compressed file `/pgdata/employee.dat`.
6. **Stored Database → Upward Return:** Buffer manager loads Page 42, extracts row `104`, passes values up through Internal → Conceptual (computes concatenated name and net pay) → External (`PAYROLL_VIEW` row `('Aarav Rao', 78000.00)`) to the clerk's screen.

### Worked Example 2: Classifying 6 Schema Modifications for Data Independence

| Modification Scenario | Level Changed | Type of Data Independence Illustrated | Requires Rewriting Unrelated Apps? |
| :--- | :--- | :--- | :--- |
| 1. Adding a B+-tree index on `STUDENT(Major)` | Internal | **Physical Data Independence** | **No** — only Conceptual/Internal mapping updates. |
| 2. Moving `ORDERS` files from HDD to encrypted NVMe SSD | Internal | **Physical Data Independence** | **No** — hidden beneath Conceptual level. |
| 3. Switching `LOG` table to Zstandard page compression | Internal | **Physical Data Independence** | **No** — storage engine decompresses transparently. |
| 4. Adding a brand-new `SCHOLARSHIP` table | Conceptual | **Logical Data Independence** | **No** — existing `StudentView` apps unaffected. |
| 5. Splitting `Address` into `Street`, `City`, `PinCode` while updating `CustomerView` to concatenate them | Conceptual | **Logical Data Independence** | **No** (for read apps using `CustomerView`); **hard** if apps insert raw `Address` text directly. |
| 6. Deleting `CGPA` column from `STUDENT` while `TranscriptApp` explicitly queries `CGPA` | Conceptual | **Breaks Logical Data Independence** | **Yes** — `TranscriptApp` cannot derive deleted data from nowhere. |

### Worked Example 3: Categorizing 8 Database Statements by DBMS Language

| Statement | Primary Language | Reason |
| :--- | :--- | :--- |
| `CREATE TABLE ACCOUNT (AccNo INT PRIMARY KEY, Balance DECIMAL(12,2));` | **DDL** | Defines a conceptual table structure in the catalog. |
| `CREATE INDEX idx_acc_bal ON ACCOUNT(Balance);` | **SDL** (embedded in SQL DDL) | Configures a physical internal access path for speed. |
| `CREATE VIEW LOW_BAL AS SELECT AccNo FROM ACCOUNT WHERE Balance < 1000;` | **VDL** (embedded in SQL DDL) | Defines an external user view (External/Conceptual mapping). |
| `SELECT AccNo, Balance FROM ACCOUNT WHERE Balance >= 50000;` | **Non-Procedural DML** | Declaratively specifies *what* set of rows to retrieve. |
| PL/SQL `CURSOR` loop fetching rows one by one to apply tiered interest | **Procedural DML** | Specifies *how* to iterate record by record. |
| `GRANT SELECT ON LOW_BAL TO auditor_role;` | **DCL** | Controls authorization/privileges. |
| `REVOKE DELETE ON ACCOUNT FROM clerk_role;` | **DCL** | Removes a privilege from a role. |
| `COMMIT;` / `ROLLBACK TO SAVEPOINT sp1;` | **TCL** | Manages transaction atomicity and durability boundaries. |

---

## 8. Common Mistakes & Misconceptions

- **Mistake 1: Swapping Physical and Logical Data Independence.**
  - *Easy mnemonic:* **Physical** independence protects the *Conceptual* level from *Internal* (physical disk) changes. **Logical** independence protects *External/Apps* from *Conceptual* (logical table) changes. Always name the change by **the layer being modified**!
- **Mistake 2: Thinking data physically lives in three separate copies (one per schema level).**
  - *Correction:* Only **one** physical Stored Database exists. The three schemas are purely metadata blueprints.
- **Mistake 3: Calling `CREATE TABLE` a DML command.**
  - *Correction:* `CREATE`, `ALTER`, `DROP`, and `TRUNCATE` modify table *structure/schema* → **DDL**. `SELECT`, `INSERT`, `UPDATE`, and `DELETE` operate on table *rows/data* → **DML**.
- **Mistake 4: Calling SQL a procedural language.**
  - *Correction:* Standard SQL queries are **non-procedural (declarative)** and set-at-a-time. Only procedural extensions like **PL/SQL** or **T-SQL** with cursors and loops introduce procedural control flow.
- **Mistake 5: Saying "3-tier" means "three databases."**
  - *Correction:* The three tiers are **Presentation (Client)**, **Application/Business Logic (Web/App Server)**, and **Data (Database Server)**—there is still typically one DBMS tier.

---

## 9. Exam Notes

### Memorisation Checklist

- [ ] ANSI/SPARC **3 levels**: External (many user views), Conceptual (1 logical whole-DB schema), Internal (1 physical storage schema) + Stored Database
- [ ] **2 mappings**: External/Conceptual & Conceptual/Internal (+ runtime overhead reason commercial DBMSs relax strict isolation)
- [ ] **Physical Data Independence** (change Internal → Conceptual safe) vs. **Logical Data Independence** (change Conceptual → External/Apps safe; harder to achieve)
- [ ] **6 DBMS languages**: DDL, SDL, VDL, DML (non-procedural set-at-a-time vs. procedural record-at-a-time), DCL (`GRANT`/`REVOKE`), TCL (`COMMIT`/`ROLLBACK`/`SAVEPOINT`)
- [ ] **DBMS interfaces**: Menu, Mobile apps, Forms, GUI, Natural language, Keyword search, Speech, Parametric/function-key, DBA interface
- [ ] **Internal modules**: DDL compiler, Query compiler/optimizer, Precompiler + DML compiler, Runtime processor, Concurrency/Recovery, Stored data/Buffer manager, System catalog
- [ ] **Utilities**: Loading, Backup, Storage reorganization, Performance monitoring (+ sort/compress/report)
- [ ] **Architectures**: Centralized vs. 2-Tier (thick client, ODBC/JDBC) vs. 3-Tier (thin client → App Server → DB Server)

### Likely Exam Questions & Crisp Answers

1. **Draw and explain the three levels of the ANSI/SPARC architecture and its two mappings.**
   The *Internal Level* describes physical disk storage (indexes, compression, record formats). The *Conceptual Level* describes the integrated logical structure of the whole database (entities, relationships, constraints). The *External Level* provides multiple tailored user views hiding irrelevant/sensitive data. The *External/Conceptual Mapping* translates view requests to conceptual operations, while the *Conceptual/Internal Mapping* translates conceptual operations to physical file/index accesses.
2. **Distinguish between Physical and Logical Data Independence. Which is harder to achieve and why?**
   *Physical data independence* is modifying the internal schema (e.g., adding an index, compressing files) without changing the conceptual schema. *Logical data independence* is modifying the conceptual schema (e.g., adding a table or splitting attributes) without altering external schemas/applications. *Logical* data independence is harder because applications depend directly on the logical meaning of the fields they read and update.
3. **Why do few commercial DBMSs implement the strict three-schema architecture completely?**
   Translating every query and result sequentially through two independent mapping layers introduces significant parsing and execution overhead, hurting OLTP throughput. Commercial DBMSs therefore blend physical options into catalog metadata and compile view definitions directly into query plans.
4. **Compare procedural (low-level) DML and non-procedural (high-level) DML.**
   *Non-procedural DML* (e.g., standard SQL) is declarative and set-at-a-time: users specify *what* data they want and the query optimizer decides *how* to fetch it. *Procedural DML* (e.g., embedded cursor loops in PL/SQL) is record-at-a-time: programmers specify both *what* data to access and *how* to iterate over it.
5. **Explain the advantages of a 3-tier client-server architecture over a 2-tier architecture for web applications.**
   Adding an intermediate *Application Server* tier hides the database inside a private network (better security), centralizes business rules so updates require no client reinstallations (maintainability), and enables horizontal scaling via stateless app servers and DB connection pooling (scalability).
