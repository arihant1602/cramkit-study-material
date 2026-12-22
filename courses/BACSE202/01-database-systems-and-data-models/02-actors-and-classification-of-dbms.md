---
title: "Actors and Classification of DBMS"
summary: "Human roles interacting with a database (actors on the scene vs. workers behind the scene) and the six-dimensional classification of DBMS engines."
---

# Actors and Classification of DBMS

A production database system—whether running a national bank, an airline reservation portal, or a university ERP—is far too complex to be built, administered, and used by one person. Database textbooks split the people involved into two clear groups based on whether they care about the **data inside** the database (**Actors on the Scene**) or the **software and hardware engine** that runs it (**Workers Behind the Scene**). Likewise, because no single database engine suits every workload, DBMS products are classified along multiple architectural and operational axes.

---

## 1. The Human Ecosystem of a Database System

Think of a commercial airline: pilots, cabin crew, ticket agents, and passengers actively operate and ride the flight (**actors on the scene**), while the aircraft engineers at Airbus/Boeing, avionics tool makers, and airport hangar mechanics build and maintain the plane itself without caring who sits in seat 14A (**workers behind the scene**).

```mermaid
flowchart TD
    subgraph Scene["Actors on the Scene (Work with Database Content)"]
        DBA["Database Administrators (DBA)"]
        DD["Database Designers (Logical & Physical)"]
        EU["End Users (Casual, Naive/Parametric, Sophisticated, Standalone)"]
        SA["System Analysts & Application Programmers"]
    end

    subgraph Core["Database System Core"]
        DBMS["DBMS Software & System Catalog"]
        DB["Stored Database (Actual Data)"]
        DBMS --- DB
    end

    subgraph Behind["Workers Behind the Scene (Build & Run Engine/Infra)"]
        IMP["DBMS System Designers & Implementers"]
        TD["Tool Developers (CASE, Monitoring, Modeling)"]
        OPS["Operators & Maintenance Personnel"]
    end

    DBA -->|"Security, tuning, backups"| DBMS
    DD -->|"Schemas, constraints, indexes"| DBMS
    SA -->|"Canned transaction apps"| DBMS
    EU -->|"Queries, reports, updates"| DBMS
    IMP -->|"Build core engine code"| DBMS
    TD -->|"Build design & tuning tools"| DBMS
    OPS -->|"Maintain servers, OS, network"| DBMS
```

---

## 2. Actors on the Scene

**Actors on the scene** are individuals whose day-to-day jobs involve managing, designing, programming, or directly querying the **actual database content**.

### 2.1 Database Administrators (DBA)

Data is often an organization's most valuable asset, and the **DBA** (or DBA team) is its chief custodian and governing authority. Key responsibilities include:

- **Authorizing access (Security):** Creating user accounts, assigning role-based privileges (`GRANT`/`REVOKE`), and investigating security breaches.
- **Coordinating and monitoring usage:** Observing active sessions, tracking lock contention, resolving deadlocks, and enforcing organizational data standards.
- **Acquiring software and hardware resources:** Recommending storage arrays, RAM upgrades, licensing, or DBMS patches before capacity bottlenecks hit.
- **Performance tuning and optimization:** Monitoring slow queries, adjusting memory buffer pools, rebuilding fragmented indexes, and tuning execution parameters.
- **Backup and disaster recovery:** Scheduling full/incremental backups, validating recovery drills, and restoring consistent states after hardware or software failures.

### 2.2 Database Designers

Database designers identify **what data must be stored** and choose the **best structures** to represent and store it. They work closely with prospective end users *before* the database is implemented so that every requirement is captured accurately. In large enterprises, this role splits into two sub-roles:

| Sub-Role | Primary Focus | Typical Deliverables |
| :--- | :--- | :--- |
| **Logical (Conceptual) Database Designer** | Captures business rules and user requirements independent of disk hardware. | ER/EER diagrams, normalized relational schemas, integrity constraint specifications, and user views. |
| **Physical Database Designer** | Maps the logical schema onto physical storage for high throughput and low latency. | File organizations, B+-tree/hash indexes, partitioning/clustering layouts, compression and storage sizing. |

### 2.3 End Users

End users access the database for querying, updating, and generating reports—the primary reason the database exists. They are classified into **four** categories based on frequency of access, predictability of queries, and technical depth:

> [!NOTE]
> **Naive** and **Parametric** end users are two names for the *exact same* category—hence textbooks and syllabi sometimes list both terms side by side even though there are **four** distinct end-user groups.

| End-User Category | Access Frequency & Query Pattern | Technical Skill & Interface | Concrete Examples |
| :--- | :--- | :--- | :--- |
| **1. Casual End Users** | Occasional access; need **different information** each time (ad-hoc queries). | Typically middle- or high-level managers; use query languages (SQL) or user-friendly BI/reporting tools. | Regional sales manager pulling an unusual quarterly margin comparison before a board meeting. |
| **2. Naive or Parametric End Users** | Very frequent access (often the **largest** user segment); execute standard, repetitive queries and updates called **canned transactions** that are carefully programmed and tested beforehand. | Minimal DBMS knowledge; interact via simple forms, ATMs, mobile apps, or function-key terminals. | Bank branch tellers, airline reservation clerks, supermarket checkout cashiers, mobile UPI/banking customers. |
| **3. Sophisticated End Users** | Frequent, complex, often custom analytical or engineering tasks. | Thoroughly familiar with DBMS facilities; write complex SQL queries, stored procedures, or custom scripts/apps to solve non-standard problems. | Data scientists, quantitative risk analysts, engineers, scientists, business analysts. |
| **4. Standalone End Users** | Personal, isolated usage. | No programming required; maintain personal databases using ready-to-use, menu- or GUI-driven commercial packages. | Individual tracking personal tax receipts, home inventory, or recipe collections using personal database tools. |

### 2.4 System Analysts and Application Programmers (Software Engineers)

These actors build the software layers that allow **naive/parametric** end users to interact safely with the database without writing SQL:

- **System Analysts:** Interview end users (especially naive/parametric staff), determine requirements, and write formal specifications for **canned transactions** (inputs, validation rules, workflows, outputs).
- **Application Programmers:** Translate those specifications into working code (Java, Python, C++, and TypeScript) embedding database calls (via JDBC, ODBC, or ORMs), then test, debug, document, and maintain the resulting applications.

---

## 3. Workers Behind the Scene

**Workers behind the scene** design, build, and maintain the **DBMS software product, auxiliary tooling, and physical runtime infrastructure**. Crucially, they have **no operational interest in the actual contents** of an organization's database (for example, a PostgreSQL core developer does not care about a specific hospital's patient list).

1. **DBMS System Designers and Implementers**
   - Software architects and systems programmers (employed by vendors such as Oracle or Microsoft, or open-source communities like PostgreSQL) who design and code the DBMS engine itself.
   - Internal modules they build include the system catalog manager, query parser and optimizer, storage/buffer manager, concurrency control subsystem, crash-recovery engine, network protocol handlers, and language interfaces.
2. **Tool Developers**
   - Developers who design independent or bundled software packages that accelerate database modeling, schema design, diagramming (CASE tools), application prototyping, code generation, automated migration, and real-time performance monitoring.
   - Examples: schema modeling tools (MySQL Workbench, pgAdmin, ER/Studio), profiling dashboards, and synthetic test-data generators.
3. **Operators and Maintenance Personnel**
   - System administrators, storage engineers, and data-center operators responsible for physically installing, running, patching, monitoring, backing up, and maintaining the **hardware, operating system, storage arrays, and network environment** hosting the database system.

> [!IMPORTANT]
> Do not confuse a **DBA** with **Operators and Maintenance Personnel**. The DBA governs *database-level* concerns (schemas, SQL privileges, indexes, logical backups, query performance) and is an **actor on the scene**. Operators govern *infrastructure-level* concerns (server power, OS kernel patches, RAID disks, network switches, cooling) and are **workers behind the scene**.

---

## 4. Classification of DBMS

DBMS engines are classified along **six criteria**. The first four (data model, number of users, number of sites, cost/purpose) are standard across introductory lectures, while access path and special-vs-general purpose complete the full textbook taxonomy.

> [!WARNING]
> **Syllabus Scope Note:** In standard VIT lecture slides, DBMS classification emphasizes four main axes: *Data Model*, *Number of Users*, *Number of Sites*, and *Cost & Purpose*. The *Access Path* axis (inverted-file vs. tree/hash structures) comes from Elmasri & Navathe's full classification framework and is included here for completeness.

### 4.1 Classification by Data Model (Most Common Criterion)

The **data model** defines how the DBMS logically organizes data and relationships:

```mermaid
flowchart TD
    Root["DBMS Classification by Data Model"]
    Root --> Legacy["Legacy / Navigational"]
    Root --> Rel["Relational & Object Extensions"]
    Root --> Post["Non-Relational / Post-Relational"]

    Legacy --> H["Hierarchical (Tree, 1 parent) — IBM IMS"]
    Legacy --> N["Network (Graph, multiple parents) — IDMS"]

    Rel --> R["Relational (RDBMS: Tables/SQL) — PostgreSQL, Oracle, MySQL"]
    Rel --> OO["Object-Oriented (OODBMS: Objects) — ObjectDB, db4o"]
    Rel --> OR["Object-Relational (ORDBMS: Hybrid) — PostgreSQL, Oracle"]

    Post --> NS["NoSQL (Document, Key-Value, Column-Family, Graph) — MongoDB, Redis, Cassandra, Neo4j"]
    Post --> XML["Native XML / Semi-Structured — BaseX, eXist-db"]
```

| Data Model Class | Structural Organization | Query / Access Style | Key Strength | Main Limitation | Representative Systems |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Hierarchical** | Strict inverted tree; every child record has **at most one** parent (`1:N`). | Navigational (record-at-a-time pointer traversal). | Very fast for fixed, strictly hierarchical lookups. | Cannot natively represent many-to-many (`M:N`) relationships without duplicating data; rigid queries. | IBM IMS |
| **Network** | Directed graph (CODASYL sets); a child record may have **multiple parents**. | Navigational (manual pointer walking along sets). | Supports `M:N` relationships better than hierarchical trees. | Complex schema maintenance; programmers must know physical navigation paths. | IDMS, IDS |
| **Relational (RDBMS)** | Collection of 2D tables (**relations**) of rows (**tuples**) and columns (**attributes**); links via keys. | Declarative **SQL** (set-at-a-time). | Mathematical rigor, ACID transactions, strong data independence, ad-hoc query flexibility. | Rigid upfront schema; deep recursive joins and horizontal sharding require extra effort. | PostgreSQL, MySQL, Oracle, SQL Server |
| **Object-Oriented (OODBMS)** | Stores complex data directly as persistent **objects** (classes, encapsulation, inheritance, object IDs). | OOP language APIs / OQL. | Eliminates impedance mismatch for CAD/CAM, multimedia, and complex engineering object graphs. | Less mature ad-hoc reporting ecosystem than SQL; smaller talent pool. | ObjectDB, db4o |
| **Object-Relational (ORDBMS)** | Relational tables extended with user-defined types, arrays, JSON, inheritance, and methods. | Extended **SQL**. | Combines SQL maturity/ACID with richer complex types. | Slightly steeper complexity than pure relational schemas. | PostgreSQL, Oracle, IBM Db2 |
| **NoSQL (Non-Relational)** | Schema-flexible models: **Key-Value**, **Document** (JSON/BSON), **Wide-Column**, **Graph**. | APIs, JSON query DSLs, Cypher/Gremlin. | Elastic horizontal scaling, schema flexibility, or ultra-fast relationship traversal. | Many engines relax strict multi-record ACID constraints or lack full relational joins. | Redis, MongoDB, Apache Cassandra, Neo4j |

*(Modern specialized paradigms—vector, time-series, distributed, and unstructured/object stores—are examined thoroughly in Topic 05.)*

### 4.2 Classification by Number of Users

| Class | Concurrent Sessions | Concurrency Overhead | Typical Deployment | Examples |
| :--- | :--- | :--- | :--- | :--- |
| **Single-User DBMS** | At most **1** user session at a time. | Minimal (no heavy lock manager needed). | Desktop/personal tools, embedded mobile/edge apps. | SQLite (single-writer embedded mode), basic MS Access usage. |
| **Multi-User DBMS** | Tens to millions of **concurrent** users simultaneously. | Heavy (locking, MVCC, isolation levels, deadlock detection, connection pooling). | Enterprise backends, banking, web platforms, ERP systems. | Oracle, PostgreSQL, MySQL, Microsoft SQL Server. |

### 4.3 Classification by Number of Sites (Distribution Architecture)

- **Centralized DBMS:** Both the **DBMS software** and the **entire database** reside at a **single computer/server site** (though many remote users may connect to it over a network). Simple to administer, but introduces latency for distant regions and represents a potential single point of failure without failover hardware.
- **Distributed DBMS (DDBMS):** The actual database and/or DBMS software are **spread across multiple networked sites** (geographically separate servers or data centers) while appearing logically unified to users:
  - **Homogeneous DDBMS:** Every site runs the **exact same DBMS software** (same vendor and compatible version), simplifying distributed query optimization and schema coordination.
  - **Heterogeneous DDBMS:** Different sites run **different DBMS engines** (for example, Oracle at headquarters, PostgreSQL in Europe, MongoDB in a regional catalog), requiring translation **middleware** (often called a **multidatabase** or **federated database system** when participating sites retain local autonomy).

```mermaid
flowchart LR
    subgraph Cent["Centralized DBMS"]
        CU1["Client 1"] --> CS["Single Site: DBMS + Full DB"]
        CU2["Client 2"] --> CS
        CU3["Client 3"] --> CS
    end

    subgraph Dist["Distributed DBMS (DDBMS)"]
        S1["Site 1: DBMS + Fragment A"] <-->|"Network"| S2["Site 2: DBMS + Fragment B"]
        S2 <-->|"Network"| S3["Site 3: DBMS + Fragment C"]
        S1 <-->|"Network"| S3
    end
```

### 4.4 Classification by Cost and Licensing

- **Open-Source DBMS:** Source code is publicly available under an open license (free to use, inspect, and modify; optional paid enterprise support contracts exist). Examples: **PostgreSQL**, **MySQL** (Community Edition), **MariaDB**, **SQLite**, **MongoDB** (note: check current SSPL vs. OSI licenses carefully).
- **Proprietary / Commercial DBMS:** Closed-source vendor software requiring paid per-core, per-user, or subscription licenses, typically bundled with contractual SLAs, vendor patches, and dedicated enterprise support. Examples: **Oracle Database**, **IBM Db2**, **Microsoft SQL Server** (Enterprise editions).

*(Note: Many commercial vendors also provide free, feature-limited "Express" or "Developer" editions, while cloud providers offer managed DBaaS priced by compute/storage consumption.)*

### 4.5 Classification by Access Path / Internal File Organization

An older but foundational textbook dimension classifies systems by their primary internal search mechanism:

- **Inverted-file systems** (classic document/record retrieval engines that maintain inverted lookup lists mapping every attribute value to matching record pointers; still central in full-text search engines like Elasticsearch).
- **Tree-indexed / hash-indexed systems** (modern RDBMSs organizing data via heap files paired with B+-tree or hash access paths—covered in Module 3).

### 4.6 Classification by Purpose

- **General-Purpose DBMS:** Engineered to handle a wide variety of enterprise applications and query styles—payroll, inventory, registrations, reporting—by configuring schemas and indexes flexibly (PostgreSQL, Oracle, MySQL).
- **Special-Purpose DBMS:** Custom-built for one specialized workload where general-purpose engines fall short on performance or domain semantics:
  - *Airline / OLTP reservation engines* tuned for thousands of identical short canned transactions per second with zero latency jitter.
  - *Spatial / GIS databases* (PostGIS extension, specialized vector tile stores) using R-tree indexing for maps and geofencing.
  - *Time-series databases* (InfluxDB, Prometheus) tuned for append-only sensor telemetry compression.
  - *Real-time / Embedded engines* tuned for deterministic millisecond deadlines inside telecom switches or vehicles.

---

## 5. Worked Examples

### Worked Example 1: Mapping Roles in a Core-Banking Platform

Classify each real-world person below as an **Actor on the Scene** or **Worker Behind the Scene**, specifying the exact sub-role and interaction style:

| Job / Person | Tier | Exact Category | Interaction with Database / Engine |
| :--- | :--- | :--- | :--- |
| Customer withdrawing cash at an ATM | Actor on the Scene | Naive / Parametric End User | Runs pre-tested **canned transaction** via keypad/touchscreen; zero SQL knowledge. |
| Bank branch teller posting deposits | Actor on the Scene | Naive / Parametric End User | Executes repetitive GUI form updates thousands of times daily. |
| Regional manager checking branch delinquency once a quarter | Actor on the Scene | Casual End User | Runs occasional, varying ad-hoc reports via BI tool or SQL. |
| Quantitative risk engineer modeling loan-default correlations | Actor on the Scene | Sophisticated End User | Writes complex SQL window queries and statistical scripts directly against replica DBs. |
| Freelance consultant tracking personal taxes in local software | Actor on the Scene | Standalone End User | Uses menu-driven personal DB software on a laptop. |
| Architect normalizing `Accounts`, `Loans`, and `Ledger` tables | Actor on the Scene | Logical Database Designer | Captures business rules into ER diagrams and 3NF relational schemas. |
| Engineer choosing B+-tree vs. partitioned tablespaces on NVMe SSDs | Actor on the Scene | Physical Database Designer | Maps logical schema to fast disk layouts and indexes. |
| Specialist setting `GRANT`/`REVOKE`, tuning slow queries, testing restores | Actor on the Scene | Database Administrator (DBA) | Governs security, availability, backups, and performance of live banking data. |
| Lead who specifies UPI transfer workflow rules before coding | Actor on the Scene | System Analyst | Gathers requirements and designs specifications for canned transactions. |
| Java engineer writing Spring Boot + JDBC transfer endpoints | Actor on the Scene | Application Programmer | Implements, tests, and maintains client-facing banking applications. |
| C programmer inside the PostgreSQL community fixing the MVCC vacuum engine | Worker Behind the Scene | DBMS System Designer / Implementer | Writes core DBMS engine source code; never touches the bank's actual customer data. |
| Engineer building an automated visual ER-diagramming IDE plugin | Worker Behind the Scene | Tool Developer | Builds peripheral design/monitoring software used by designers and DBAs. |
| Data-center technician replacing failed RAID drives and patching Linux kernels | Worker Behind the Scene | Operator / Maintenance Personnel | Keeps physical hardware, OS, and network fabric online 24×7. |

### Worked Example 2: Selecting DBMS Classifications for a Global Logistics Firm

A global courier enterprise has four distinct operational units. Recommend a DBMS classification tuple across all axes and justify rejecting alternatives:

| Division | Recommended Classification | Justification & Why Alternatives Fail |
| :--- | :--- | :--- |
| **Corporate Finance & Payroll HQ** | Multi-user, Centralized (with HA standby), General-purpose, Relational (RDBMS), Commercial or Enterprise Open-Source (e.g., Oracle / PostgreSQL) | Needs strict schema integrity, complex multi-table `JOIN`s, and full ACID transactions for ledger accounting. Hierarchical/Network models restrict ad-hoc SQL; single-user DBs cannot handle concurrent staff. |
| **50 Regional Sorting Warehouses** | Multi-user, **Distributed** (Homogeneous if greenfield; Heterogeneous if integrating acquired regional depots with legacy systems), Relational/NoSQL mix | Local barcode scans must stay fast even when WAN links drop temporarily. Purely centralized DBs add cross-continent latency and a single point of failure. |
| **Handheld Courier Delivery Scanners** | **Single-user**, Embedded, Open-source, Lightweight RDBMS (e.g., SQLite) | One courier operates each scanner, often inside elevator shafts or basements with no signal. Full multi-user servers waste RAM/battery and fail offline. |
| **Fleet GPS Telemetry & Route Analytics** | Multi-user, Distributed, **Special-purpose** Spatial + Time-Series DBMS (e.g., PostGIS + TimescaleDB / InfluxDB) | Billions of timestamped latitude/longitude pings need delta compression and R-tree spatial indexing. Naive unindexed general-purpose tables degrade severely on radius and time-window queries. |

### Worked Example 3: Tracing One ATM Withdrawal Across Actors & Workers

1. **Before launch (Workers Behind the Scene):** *DBMS implementers* built the lock manager and write-ahead log inside Oracle/PostgreSQL; *tool developers* built the ER modeling and monitoring console; *operators* racked the servers, configured RAID storage, and started the OS.
2. **Design & build (Actors on the Scene):** *Logical/physical designers* created `ACCOUNTS` and indexed `AccountNo`; *system analysts* specified the exact withdrawal/insufficient-funds workflow; *application programmers* coded the ATM software calling the database; the *DBA* granted the ATM service account minimal privileges and scheduled nightly backups.
3. **Runtime (Actors on the Scene):** A *naive/parametric end user* (the customer) inserts a card and withdraws `₹2,000`, triggering a pre-tested canned transaction. Meanwhile, a *casual end user* (branch manager) checks daily ATM cash totals in the evening.

---

## 6. Common Mistakes & Misconceptions

- **Mistake 1: Classifying DBMS implementers or server operators as DBAs.**
  - *Correction:* Implementers write the DBMS product itself (e.g., at Oracle); operators run the physical machines/OS. Only the **DBA** governs an organization's actual database schema, security, and tuning.
- **Mistake 2: Treating "Naive" and "Parametric" as two different end-user types.**
  - *Correction:* They are synonyms for the single largest group of end users who invoke **canned transactions**.
- **Mistake 3: Calling a database "Distributed" just because 500 users connect over the Internet.**
  - *Correction:* Five hundred remote clients hitting one server in Mumbai is still a **Centralized DBMS**. A **Distributed DBMS** spreads the actual *stored data and/or DBMS processing* across multiple networked sites.
- **Mistake 4: Confusing "Homogeneous" with "Centralized."**
  - *Correction:* Both homogeneous and heterogeneous apply **only** to *distributed* DBMSs—homogeneous means multiple sites all run the **same** DBMS software (e.g., PostgreSQL everywhere), whereas centralized has only **one** site.
- **Mistake 5: Saying "open-source" means "no enterprise support exists."**
  - *Correction:* Open-source refers to source-code availability and licensing; enterprises regularly buy commercial support subscriptions for PostgreSQL, MySQL, and MariaDB.

---

## 7. Exam Notes

### Memorisation Checklist

- [ ] Distinction: **Actors on the Scene** (care about database *content*) vs. **Workers Behind the Scene** (build/run DBMS *software and hardware*)
- [ ] All 4 Actor groups: DBA, Database Designers (Logical + Physical), End Users (4 types), System Analysts & Application Programmers
- [ ] All 3 Worker groups: DBMS System Designers & Implementers, Tool Developers, Operators & Maintenance Personnel
- [ ] Exact 4 End-User types: Casual (ad-hoc, occasional), Naive/Parametric (canned transactions, largest group), Sophisticated (engineers/analysts, custom queries), Standalone (personal GUI DBs)
- [ ] 6 DBMS classification axes: Data Model, Number of Users, Number of Sites (Centralized vs. Homogeneous/Heterogeneous DDBMS), Cost/Licensing, Access Path, Purpose (General vs. Special)
- [ ] Key legacy distinction: Hierarchical = tree (1 parent) vs. Network = graph (multiple parents)

### Likely Exam Questions & Crisp Answers

1. **Distinguish between Naive/Parametric, Casual, and Sophisticated end users with one example each.**
   *Naive/parametric* users execute repetitive, pre-programmed *canned transactions* via simple interfaces (e.g., bank tellers). *Casual* users access the database occasionally for different ad-hoc queries each time (e.g., mid-level managers). *Sophisticated* users know DBMS capabilities well and build complex custom queries or analytical tools directly (e.g., scientists, risk analysts).
2. **Differentiate between the responsibilities of a Database Administrator (DBA) and a Database Designer.**
   A *Database Designer* works mainly before deployment to identify what data to store and construct the logical (ER/relational) and physical (indexes/storage) schema. The *DBA* manages the operational database continuously—authorizing access, monitoring usage, acquiring resources, tuning performance, and handling backups and recovery.
3. **Who are "workers behind the scene"? List all three categories.**
   They are technical staff who build and maintain the DBMS software, tooling, and runtime infrastructure without working on user data content: (1) DBMS system designers and implementers, (2) tool developers, and (3) operators and maintenance personnel.
4. **Compare Hierarchical, Network, and Relational DBMS models.**
   *Hierarchical* stores records in a strict tree where each child has one parent (`1:N` only, e.g., IBM IMS). *Network* stores records in a directed graph permitting multiple parents (`M:N`, e.g., IDMS). *Relational* represents data in mathematical 2D tables linked by key values and queried declaratively with SQL (e.g., PostgreSQL, Oracle).
5. **Contrast a Homogeneous DDBMS with a Heterogeneous DDBMS.**
   In a *Homogeneous DDBMS*, every networked site runs the same DBMS software (e.g., all sites use Oracle), simplifying coordination. In a *Heterogeneous DDBMS*, different sites run different DBMS engines (e.g., PostgreSQL at one site, SQL Server at another), requiring middleware to translate schemas and queries across sites.
6. **What is a "canned transaction" and who designs, codes, and runs it?**
   A *canned transaction* is a standard, pre-programmed, thoroughly tested query or update executed repeatedly (e.g., an ATM withdrawal). *System analysts* specify it, *application programmers* implement and test it, and *naive/parametric end users* run it.
