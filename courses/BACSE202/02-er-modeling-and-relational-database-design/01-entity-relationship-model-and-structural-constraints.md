---
title: "Entity-Relationship Model and Structural Constraints"
summary: "Core ER concepts (entities, keys, all attribute types, relationship degrees, roles, attributes), cardinality ratios, participation constraints, (min, max) notation warnings, weak entities, and a full worked ER schema."
---

# Entity-Relationship Model and Structural Constraints

Before writing a single `CREATE TABLE` statement, designers capture real-world business requirements in a **high-level conceptual diagram** called the **Entity-Relationship (ER) Model** (introduced by **Peter Chen**, 1976).

It turns messy stakeholder interviews into a visual blueprint that non-technical managers can verify and engineers can map mechanically into relational tables.

---

## 1. Entities, Entity Types, Entity Sets, and Keys

- **Entity:** A distinguishable real-world object or concept with independent existence.
  - *Physical example:* a specific employee (`Ananya`), a specific car (`TN09AB1234`).
  - *Conceptual example:* a university course (`BACSE202`), a company project (`CloudMigration`).

- **Entity Type:** The schema-level blueprint defining entities that share the same attributes (e.g., `EMPLOYEE`, `DEPARTMENT`, `COURSE`).

- **Entity Set:** The collection (extension) of all currently existing instances of an entity type in the database at time $t$.
  - *Note:* In ER diagrams, the rectangle represents the **entity type** (and loosely its set), named in singular uppercase nouns.

- **Key Attribute:** An attribute (or minimal attribute set) whose value **uniquely identifies** every entity instance within an entity set.
  - Drawn inside an **underlined oval** in Chen notation.
  - An entity type may have **more than one** candidate key (e.g., `EmpID` and `Email` on `EMPLOYEE`).

- **Value Set (Domain):** The set of permissible values an attribute may hold for an entity (e.g., integers `18..65`, strings up to 50 characters).

### Strong vs. Weak Entity Types

| Feature | Strong (Regular) Entity Type | Weak Entity Type |
| :--- | :--- | :--- |
| **Own Primary Key?** | Yes (independent key attribute) | No (insufficient attributes alone) |
| **Existence** | Independent | Dependent on an **owner** entity |
| **Key Mechanism** | Primary key | Owner PK + **partial key (discriminator)** |
| **Relationship Link** | Standard relationship | **Identifying relationship** |
| **Chen Notation** | Single rectangle | **Double rectangle** |

- **Key distinction:** A weak entity *may* still exist across two different owners with the same partial key (e.g., two employees can both have a dependent named `"Arjun"`), so uniqueness holds only *within one owner*.

---

## 2. Complete Classification of Attributes

Every attribute in an ER model describes a property of an entity type (or relationship type). Learn **all eight** terms cleanly:

| Attribute Type | Meaning | Chen ER Notation | Concrete Example |
| :--- | :--- | :--- | :--- |
| **Simple (Atomic)** | Cannot be split into meaningful subparts | Single oval | `Age`, `Salary`, `BloodGroup` |
| **Composite** | Splits into smaller meaningful sub-attributes (tree) | Oval branching to sub-ovals | `Name` → `(FirstName, MiddleName, LastName)` |
| **Single-Valued** | Holds at most **one** value per entity instance | Single oval | `DateOfBirth`, `RollNo` |
| **Multivalued** | Holds a **set** of values per entity instance | **Double oval** | `PhoneNumbers`, `Degrees`, `Skills` |
| **Stored** | Physically saved on disk in the database | Solid oval | `DateOfBirth`, `JoiningDate` |
| **Derived** | Computed dynamically from stored attributes or clock | **Dashed oval** | `Age` (from `DOB`), `Experience` (from `JoiningDate`) |
| **`NULL`-valued** | Missing, unknown, or not applicable for an instance | Regular oval (nullable rule) | `MiddleName`, `CollegeDegree` |
| **Complex** | Nested mix of composite **and** multivalued attributes | Double oval with branches | `PreviousDegrees` = list of `(Degree, Year, University)` |

### Practical Modeling Notes

- **Composite vs. Simple test:** Ask whether queries ever filter or sort by a subpart.
  - If you search students by `City` or `PinCode`, make `Address` **composite** (`Street`, `City`, `State`, `PinCode`).
  - If you only ever print an address label as one line, keep it **simple**.

- **Derived attribute trade-off:** Computing `Age` from `DateOfBirth` avoids stale data every birthday, at a tiny runtime calculation cost.

- **Complex attribute notation:** Written with parentheses `(<components>)` for composite grouping and braces `{<values>}` for multivalued sets.
  - Example: `AddressPhone = { ( {Phone}, (Street, City, State, Zip) ) }`.

---

## 3. Relationship Types, Sets, Instances, Degree, and Roles

### Core Definitions

- **Relationship:** A meaningful association connecting two or more specific entity instances (e.g., *Meera* enrolls in *BACSE202*).

- **Relationship Type ($R$):** The schema-level definition describing associations among entity types $E_1, E_2, \dots, E_n$.

- **Relationship Set:** A mathematical set of relationship instances (tuples) drawn from the participating entity sets:

$$R \subseteq \{ (e_1, e_2, \dots, e_n) \mid e_1 \in E_1, \; e_2 \in E_2, \; \dots, \; e_n \in E_n \}$$

- **Relationship Instance ($r_i$):** One single tuple $(e_1, e_2, \dots, e_n)$ inside the relationship set at time $t$.

- **Chen Notation:** Drawn as a **diamond** connected by lines to each participating entity rectangle.

### Degree of a Relationship Type

The **degree** is the number of *participating entity-type roles* in the relationship:

- **Unary / Recursive (Degree 1):** One entity type participates **twice** in two different roles.
  - *Example:* `EMPLOYEE` *SUPERVISES* `EMPLOYEE` (`Supervisor` and `Supervisee`).

- **Binary (Degree 2):** Connects **two** distinct entity types (most common in practice).
  - *Example:* `DEPARTMENT` *EMPLOYS* `EMPLOYEE`.

- **Ternary (Degree 3):** Connects **three** entity types simultaneously.
  - *Example:* `SUPPLIER` *SUPPLIES* `PART` *TO* `PROJECT`.
  - *Important:* A ternary relationship generally captures **more information** than three separate binary relationships (knowing *who supplies what*, *what goes to which project*, and *who supplies which project* does not prove *which supplier shipped which part to which project*).

- **$n$-ary (Degree $n \ge 4$):** Connects $n$ entity types simultaneously (rare; inspect carefully for decomposition or aggregation).

### Roles and Role Names

- A **role name** states the exact function a participating entity plays in a relationship.

- **When implicit:** Omitted when all participating entity types are distinct (e.g., `STUDENT` and `COURSE` in `ENROLLS_IN`).

- **When mandatory:** Required in **recursive (unary)** relationships because the same entity rectangle links to the diamond twice.
  - Example: In `MENTORS`, one link carries role **`Mentor`** and the other carries role **`Mentee`**.
  - Example: In `PREREQUISITE`, one `COURSE` plays **`MainCourse`** and the other plays **`RequiresCourse`**.

### Relationship Attributes

- Relationships can hold their own **descriptive attributes** whenever a fact belongs to the *pairing*, not to either entity alone.
  - *Example 1 (`M:N`):* `Hours` on `WORKS_ON` between `EMPLOYEE` and `PROJECT` (belongs to that employee-project pair).
  - *Example 2 (`1:1`):* `StartDate` on `HEADS` between `FACULTY` and `DEPARTMENT` (can migrate onto the entity receiving the foreign key later).
  - *Example 3 (`M:N` repeated events):* `DateTime`, `Diagnosis`, and `Prescription` on `CONSULTS` between `PATIENT` and `DOCTOR`.

---

## 4. Structural Constraints

Structural constraints restrict which relationship combinations are valid in the miniworld. They combine **upper bounds** and **lower bounds**.

### 4.1 Cardinality Ratio (Maximum Bound — Binary Relationships)

Specifies the **maximum** number of relationship instances an entity can participate in:

- **One-to-One (`1:1`):** One entity in $A$ links to at most **1** in $B$, and one in $B$ links to at most **1** in $A$.
  - *Example:* `HEADS` between `DOCTOR` and `DEPARTMENT` (one doctor heads at most one department; one department has at most one head).

- **One-to-Many (`1:N`) / Many-to-One (`N:1`):** One entity in $A$ links to **any number** of entities in $B$, while each entity in $B$ links to at most **1** entity in $A$.
  - *Example:* `BELONGS_TO` — one `DEPARTMENT` has many `DOCTOR`s (`1`), each `DOCTOR` belongs to at most one `DEPARTMENT` (`N`).

- **Many-to-Many (`M:N`):** One entity in $A$ links to many in $B$, and one in $B$ links to many in $A$.
  - *Example:* `CONSULTS` between `PATIENT` and `DOCTOR` (a patient visits many doctors; a doctor treats many patients).

### 4.2 Participation Constraint (Minimum Bound / Existence Dependency)

Specifies the **minimum** number of relationship instances each entity **must** participate in:

- **Total Participation ($\text{min} \ge 1$):** *Every* entity instance in the set **must** participate in at least one relationship instance (**existence dependency**).
  - Drawn with a **double line (`===`)** between the entity and diamond.
  - *Example:* Every `DOCTOR` must belong to a `DEPARTMENT`.

- **Partial Participation ($\text{min} = 0$):** *Some* entity instances may not participate at all.
  - Drawn with a **single line (`---`)** between the entity and diamond.
  - *Example:* Not every `DOCTOR` heads a `DEPARTMENT`.

### 4.3 `(min, max)` Structural Constraint Notation

Instead of separate `1/N` labels and single/double lines, `(min, max)` attaches a pair of integers **directly beside each entity** participating in relationship $R$:

- **`min`:** Lower bound ($\text{min} = 0 \implies$ **partial**; $\text{min} \ge 1 \implies$ **total**).
- **`max`:** Upper bound ($\text{max} = 1$, a positive integer $k$, or `*` / `N` for unlimited).

> [!WARNING]
> **CLASSIC EXAM TRAP — Chen `1:N` vs. `(min, max)` Side Reversal!**
>
> In **Chen notation**, you write the **`1`** beside `DEPARTMENT` and the **`N`** beside `DOCTOR` (meaning: 1 department has *N* doctors).
>
> In **Elmasri & Navathe `(min, max)` notation**, the pair answers: *"Each entity **on THIS side** appears in between `min` and `max` relationship rows!"*
>
> So for **`DEPARTMENT` (1) — `BELONGS_TO` — (N) `DOCTOR`**:
>
> - Beside **`DEPARTMENT`**: **`(1, N)`** — *one department appears with 1 to N doctors!*
> - Beside **`DOCTOR`**: **`(1, 1)`** — *one doctor belongs to exactly 1 department!*
>
> Notice the **`1` and `N` appear on OPPOSITE sides** compared to Chen! Always read `(min, max)` aloud as *"each [entity here] participates in min to max instances of [relationship]"*.

### Quick Translation Table: Binary Relationship Constraints

| Relationship Semantics | Chen Ratio | Participation | `(min, max)` on Left Entity | `(min, max)` on Right Entity |
| :--- | :--- | :--- | :--- | :--- |
| Every Dept has 1 Head; Doctor heads 0 or 1 Dept | `1:1` (`DOCTOR`–`DEPT`) | Partial / Total | `(0, 1)` | `(1, 1)` |
| Dept has 1+ Doctors; Doctor has exactly 1 Dept | `1:N` (`DEPT`–`DOCTOR`) | Total / Total | `(1, N)` | `(1, 1)` |
| Dept has 0+ Projects; Project belongs to 1 Dept | `1:N` (`DEPT`–`PROJECT`) | Partial / Total | `(0, N)` | `(1, 1)` |
| Patient books 0+ Visits; Doctor sees 0+ Visits | `M:N` (`PATIENT`–`DOCTOR`) | Partial / Partial | `(0, N)` | `(0, N)` |
| Senior mentors 0+ Juniors; Junior has 0 or 1 Mentor | `1:N` recursive | Partial / Partial | Mentor: `(0, N)` | Mentee: `(0, 1)` |

---

## 5. Weak Entity Types in Detail

A **weak entity type** represents objects whose identity only makes sense **relative to an owning entity**:

- **Identifying (Owner) Entity Type:** The parent entity providing the missing key context (usually a strong entity, though multi-level chains exist—a weak entity can own another weak entity!).

- **Identifying Relationship:** The relationship tying the weak entity to its owner.
  - Drawn as a **double diamond**.
  - Cardinality is typically **`1:N`** (or `1:1`) from owner to weak entity.

- **Mandatory Total Participation:** A weak entity **always** has **total participation** (`===`, `(1, 1)`) in its identifying relationship—it cannot exist without its owner.

- **Partial Key (Discriminator):** The attribute(s) distinguishing multiple weak entities belonging to the **same** owner.
  - Drawn with a **dashed underline** inside an oval.
  - *Example 1:* `DEPENDENT` owned by `EMPLOYEE` via `HAS_DEPENDENT`; discriminator = `DepName` (two employees can both have a child named `"Riya"`).
  - *Example 2:* `EXAM_HALL` owned by `CAMPUS` (itself weak under `UNIVERSITY`!); full key = `(UnivID, CampusNo, HallNo)`.

- **Full Identification Formula:**

$$\text{Primary Key of Weak Entity} = \text{PK}(\text{Owner Entity}) \cup \text{Partial Key}(\text{Weak Entity})$$

> [!NOTE]
> Even if a weak entity *could* be given a surrogate ID (`DependentID`), domain modeling treats it as weak whenever it lacks a *natural* independent key and has zero reason to exist after its owner is deleted.

---

## 6. Worked Example: Complete Telemedicine Hospital ER Schema

### Requirements & Explicit Assumptions

- **Departments (`DEPARTMENT`):** Identified by `DeptCode`, plus `DeptName`, `Floor`.
  - Every department has at least **1** doctor `(1, N)` and **exactly 1** head doctor `(1, 1)`.

- **Doctors (`DOCTOR`):** Identified by `DoctorID`, composite `Name` (`FirstName`, `LastName`), multivalued `PhoneNo` and `Specialization`, stored `JoiningDate`, derived `Experience`.
  - Each doctor belongs to **exactly 1** department `(1, 1)`.
  - Each doctor heads **at most 1** department `(0, 1)`.
  - **Recursive `MENTORS`:** A senior doctor (`Mentor`) mentors `(0, N)` juniors; each junior (`Mentee`) has `(0, 1)` mentor.

- **Patients (`PATIENT`):** Identified by `PatientID`, plus `PatientName`, `DOB`, `BloodGroup`.

- **Consultations (`CONSULTS`, `M:N`):** Connects `PATIENT` `(0, N)` and `DOCTOR` `(0, N)` with relationship attributes `DateTime`, `Diagnosis`, `Prescription`.

- **Emergency Contacts (`NEXT_OF_KIN`, Weak Entity):** Owned by `PATIENT` via identifying relationship `HAS_CONTACT` (`1:N`).
  - Partial key: `ContactName`; attributes: `Relation`, `ContactPhone`.
  - Participation of `NEXT_OF_KIN` is **total** `(1, 1)`.

### Diagram Representation (Flowchart Mapping of ER Structure)

*(Using CramKit-supported `flowchart` notation; double-border concepts and dashed/derived flags are explicitly labeled inside quotes.)*

```mermaid
flowchart TD
    DEPT["ENTITY: DEPARTMENT | PK: DeptCode | DeptName, Floor"]
    DOC["ENTITY: DOCTOR | PK: DoctorID | Composite: Name(First, Last) | Multi: PhoneNo, Specialization | Stored: JoiningDate | Derived: Experience"]
    PAT["ENTITY: PATIENT | PK: PatientID | PatientName, DOB, BloodGroup"]
    NOK["WEAK ENTITY: NEXT_OF_KIN | Partial Key: ContactName | Relation, ContactPhone"]

    R1["REL: BELONGS_TO (1:N)"]
    R2["REL: HEADS (1:1)"]
    R3["REL: MENTORS (1:N Recursive)"]
    R4["REL: CONSULTS (M:N) | Attrs: DateTime, Diagnosis, Prescription"]
    R5["IDENTIFYING REL: HAS_CONTACT (1:N)"]

    DEPT ---|"Total (1, N)"| R1
    R1 ---|"Total (1, 1)"| DOC

    DEPT ---|"Total (1, 1)"| R2
    R2 ---|"Partial (0, 1)"| DOC

    DOC ---|"Role: Mentor (0, N)"| R3
    R3 ---|"Role: Mentee (0, 1)"| DOC

    PAT ---|"Partial (0, N)"| R4
    R4 ---|"Partial (0, N)"| DOC

    PAT ---|"Partial (0, N)"| R5
    R5 ---|"Total (1, 1)"| NOK
```

*(Exam drawing tip: When drawing on paper in VIT exams, always use standard **Chen notation** — single/double rectangles, single/double diamonds, single/double/dashed ovals, solid underline for PK, dashed underline for partial key, double lines for total participation!)*

---

## 7. Common Mistakes & Misconceptions

- **Mistake 1: Flipping `1` and `N` when converting Chen notation to `(min, max)` notation.**
  - *Fix:* Read `(min, max)` **starting from the entity it touches**: *"each `DOCTOR` participates in `(1, 1)` `BELONGS_TO` links."*

- **Mistake 2: Treating a weak entity's partial key as a standalone Primary Key.**
  - *Fix:* A partial key (`DepName`) only distinguishes rows *per owner* — always combine it with the owner's PK (`EmpID, DepName`).

- **Mistake 3: Putting `Hours` on `EMPLOYEE` or `PROJECT` instead of `WORKS_ON`.**
  - *Fix:* An attribute belongs on an **`M:N` relationship diamond** whenever its value depends on *both* participating entities together.

- **Mistake 4: Splitting a ternary relationship into three binary relationships blindly.**
  - *Fix:* Check whether you can recover *exact triples* $(s, p, j)$; usually you cannot—keep it ternary (or check 5NF in Topic 08).

- **Mistake 5: Forgetting role labels on recursive relationships.**
  - *Fix:* Whenever an entity connects twice to the same diamond, label both edges (e.g., `Supervisor` vs. `Supervisee`).

---

## 8. Exam Notes

### Memorisation Checklist

- [ ] Entity, entity type, entity set, key attribute, value set (domain)
- [ ] All 8 attribute types + Chen symbols (double oval = multivalued; dashed oval = derived; branching ovals = composite)
- [ ] Relationship degree (unary/recursive, binary, ternary, $n$-ary) + mandatory role names for recursive links
- [ ] Cardinality ratios (`1:1`, `1:N`, `M:N`) + participation (total = double line, partial = single line)
- [ ] `(min, max)` notation **reversal rule** vs. Chen `1:N`
- [ ] Weak entity requirements: double rectangle, double diamond identifying relationship, total participation, dashed-underline partial key, full PK = owner PK $\cup$ partial key

### Likely Exam Questions & Crisp Answers

1. **Differentiate between a composite attribute, a multivalued attribute, and a derived attribute.**
   - *Composite* splits into meaningful sub-parts (e.g., `Address` → `Street, City, Pin`).
   - *Multivalued* holds multiple values for one entity (e.g., `PhoneNumbers`, double oval).
   - *Derived* is computed from stored values (e.g., `Age` from `DOB`, dashed oval).

2. **Why is a weak entity always in total participation with its identifying relationship?**
   - Because a weak entity lacks its own primary key and has no independent existence; every instance *must* be tied to an owner entity to be uniquely identified.

3. **Translate "Each department employs at least 1 employee; each employee belongs to exactly 1 department" into both Chen and `(min, max)` notations.**
   - *Chen:* `DEPARTMENT` `1` === `EMPLOYS` === `N` `EMPLOYEE` (both total).
   - *`(min, max)`:* `DEPARTMENT` `(1, N)` — `EMPLOYS` — `(1, 1)` `EMPLOYEE`.

4. **When are role names strictly necessary in an ER diagram?**
   - In **recursive (unary)** relationships where the same entity type participates more than once in different roles (e.g., `Supervisor` vs. `Supervisee` in `SUPERVISES`).

5. **Distinguish between a Relationship Type, a Relationship Set, and a Relationship Instance.**
   - *Type* is the schema definition; *Set* is the current collection of associations at time $t$; *Instance* is one single association tuple $(e_1, \dots, e_n)$ inside that set.
