---
title: "Distributed Database Introduction and Architectures"
summary: "What a distributed database is, its transparencies, advantages and costs, and the parallel, pure distributed, federated and three-tier architectures."
---

# Distributed Database Introduction and Architectures

A **distributed database (DDB)** is a collection of multiple, logically related databases spread over sites connected by a computer network. A **distributed DBMS (DDBMS)** is the software that manages it and hides the distribution from users.

---

## 1. When Is a Database Distributed?

All of these should hold.

- **Connected:** the sites communicate over a network.

- **Logically related:** the data belongs to one logical whole.

- **Independent sites:** each node has its own processor and storage. Nodes need not have identical hardware or software.

A single server with many clients is **not** a distributed database, because the data is at one place.

### Why distribute

| Benefit | Explanation |
| :--- | :--- |
| Reliability | The system keeps running correctly despite faults |
| Availability | The system can be reached when needed, since other sites can serve |
| Performance | Data is kept near its users; queries run in parallel |
| Scalability | Add sites to add capacity |
| Autonomy | Each site controls its own data |
| Organisational fit | Mirrors branches, regions or departments |

**Reliability** and **availability** differ: reliability is the chance of running without failure over an interval, availability is the chance of being usable at a given moment.

### A small availability calculation

If each copy of a data item is available with probability $p$ independently, and any one copy is enough to read it:

$$A = 1 - (1-p)^n$$

With $p = 0.9$ and $n = 3$: $A = 1 - 0.1^3 = 0.999$.

### The costs

- More complex design, concurrency control and recovery.
- Messages between sites add delay.
- **Network partitions** are a new kind of failure.
- Security must cover many sites and the links between them.

---

## 2. Distribution Transparency

**Transparency** means the user need not know how the data is distributed.

| Type | The user does not need to know | Example |
| :--- | :--- | :--- |
| Location | Where data is stored | `SELECT * FROM EMP` works from any site |
| Naming | Any site-specific name | A name is unique across the system |
| Fragmentation | That a table is split | Query `EMP`, not `EMP_CHENNAI` |
| Replication | That copies exist | One update reaches all copies |
| Design | How fragments were chosen and allocated | Redesign without changing queries |
| Execution | Which site runs the query | The optimizer decides |

Full transparency is convenient but costs overhead. Some systems expose some distribution to users on purpose.

---

## 3. Parallel Versus Distributed Architectures

Parallel systems are usually inside one machine room with a fast interconnect.

| Architecture | Shared | Separate | Note |
| :--- | :--- | :--- | :--- |
| Shared memory | Memory and disks | Processors | Tightly coupled, limited scaling |
| Shared disk | Disks | Processors and memory | Needs cache coherence |
| Shared nothing | Nothing | Processor, memory and disk | Communicates by messages, scales best |

A **shared-nothing parallel** database is usually homogeneous and closely managed. A **distributed** database adds geographic spread, heterogeneity and site autonomy.

---

## 4. Classifying DDBMSs

Two questions place any system.

- **Homogeneity:** do all sites run the same DBMS software?

- **Local autonomy:** can a site work on its own, and accept local transactions directly?

| System | Homogeneity | Autonomy | Global schema |
| :--- | :--- | :--- | :--- |
| Homogeneous DDBMS | Same software everywhere | Low | One, fixed |
| Federated DBMS | Often different | High | One integrated or partial view |
| Multidatabase (peer-to-peer) | Often different | Very high | None; built when needed by the application |

### Sources of heterogeneity

- Different data models (relational, document, network).
- Different constraint facilities.
- Different query languages and SQL dialects.
- **Semantic** differences: the same name with another meaning, or different units.

---

## 5. Pure Distributed Database Architecture

```mermaid
flowchart TD
    U["Users and external views"] --> GCS["Global conceptual schema"]
    GCS --> L1["Local conceptual schema, site 1"]
    GCS --> L2["Local conceptual schema, site 2"]
    L1 --> I1["Local internal schema, site 1"]
    L2 --> I2["Local internal schema, site 2"]
```

- The **global conceptual schema** gives one logical view and provides transparency.

- Each **local conceptual schema** describes what is stored at that site.

- The **global query compiler and optimizer** splits a query into local pieces.

- The **global transaction manager** coordinates work across sites.

### Federated schema levels

A federated system commonly uses five levels:

1. Local schema (in the site's own model).
2. Component schema (translated to a common model).
3. Export schema (the part the site agrees to share).
4. Federated (global) schema (integration of export schemas).
5. External schema (views for users).

---

## 6. Three-Tier Client/Server Architecture

```mermaid
flowchart LR
    C["Presentation: browser or app"] --> A["Application server: business logic and query routing"]
    A --> D1["Database server 1"]
    A --> D2["Database server 2"]
```

| Tier | Responsibility |
| :--- | :--- |
| Presentation | User interface and input checks |
| Application (middle) | Business logic, chooses sites, combines results, can coordinate global transactions |
| Database server | Stores data and runs SQL |

Clients do not connect to the database directly, which helps security and scaling.

---

## 7. Worked Example: Choosing an Architecture

Three banks merge. Each keeps its own DBMS and wants to control its own data, but customers need one web portal.

- Different software → **heterogeneous**.
- Local control needed → **high autonomy**.
- Web access → **three-tier** front.

**Choice:** a federated database behind a three-tier web application. A homogeneous DDBMS would require each bank to replace its software and give up control.

---

## 8. Common Mistakes

- **Calling any client/server system distributed.** The data itself must be spread.

- **Treating distributed and parallel as the same.** Parallel systems focus on speed in one place.

- **Confusing fragmentation and replication transparency.** One hides splitting, the other hides copying.

- **Assuming more sites always means more availability.** It depends on replication. If a query needs **all** of $n$ unreplicated fragments, availability is $p^n$ and it falls.

---

## 9. Exam Notes

### Checklist

- [ ] Definition of DDB and DDBMS
- [ ] Transparency types
- [ ] Shared memory, shared disk, shared nothing
- [ ] Homogeneity and autonomy
- [ ] Global, local and federated schemas
- [ ] Three-tier roles

### Likely Questions

1. **What is replication transparency?**
   - Users see one logical item although several copies exist.

2. **Federated database versus multidatabase?**
   - A federation keeps a shared global schema; a multidatabase has none and builds views when needed.

3. **Name two challenges absent from a centralized DBMS.**
   - Communication failures and partitions; keeping replicas consistent.
