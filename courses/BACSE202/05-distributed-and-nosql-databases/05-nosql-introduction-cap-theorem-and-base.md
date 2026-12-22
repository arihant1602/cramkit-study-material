---
title: "NoSQL Introduction, CAP Theorem and BASE"
summary: "Why NoSQL systems arose, their characteristics, the CAP theorem, tunable quorum consistency, and ACID compared with BASE."
---

# NoSQL Introduction, CAP Theorem and BASE

**NoSQL** ("not only SQL") is a broad family of databases that do not use the relational model as their main one. They were built for very large data, high request rates and data that changes shape often.

---

## 1. Why NoSQL

| Pressure | Relational difficulty | NoSQL response |
| :--- | :--- | :--- |
| Huge volume and traffic | One server has limits; distributed joins are costly | **Horizontal scaling** |
| Varying structure | Fixed schema needs migrations | **Flexible schema** |
| Always-on service | A single primary can be a weak point | **Replication** and failover |
| Object-like data | Data split over many tables | Store it together |

**Vertical scaling** means a bigger machine. **Horizontal scaling** means more machines.

---

## 2. Characteristics

- Distributed, with automatic **sharding** (partitioning) and replication.
- Schema-free or schema-flexible: the application often carries the schema.
- Simple access by key; query power varies by product.
- Often relaxed consistency, in exchange for availability and speed.
- Frequently open source.
- Versioning of values in some systems.

> [!NOTE]
> These are tendencies, not rules. Several NoSQL products offer ACID transactions and rich queries.

---

## 3. The CAP Theorem

A distributed data system cannot guarantee all three of these at once:

| Letter | Property | Meaning |
| :---: | :--- | :--- |
| **C** | Consistency | Every read returns the latest write or an error (as if there were one copy) |
| **A** | Availability | Every request to a working node gets a non-error response |
| **P** | Partition tolerance | The system keeps operating when the network splits |

### What it really says

Network partitions **can happen**, so a distributed system must tolerate them. The real choice is what to do **during a partition**: favour **C** or favour **A**.

```mermaid
flowchart TD
    P["Network partition occurs"] --> Q{"What to protect?"}
    Q -->|"Consistency"| CP["CP: some requests are refused"]
    Q -->|"Availability"| AP["AP: all nodes answer, data may be stale"]
```

### Intuition for the proof

Nodes $N_1$ and $N_2$ both hold `x = 0` and cannot communicate.

1. A client writes `x = 1` on $N_1$.
2. Another client reads `x` from $N_2$.
3. $N_2$ either answers `0` (available but not consistent) or refuses or waits (consistent but not available).

| Kind | Behaviour in a partition | Commonly cited examples |
| :--- | :--- | :--- |
| CP | Rejects some requests | HBase, ZooKeeper, MongoDB with majority settings |
| AP | Keeps answering, reconciles later | Cassandra and DynamoDB with weak consistency settings |

> [!WARNING]
> Labelling a product CP or AP is a simplification. Behaviour depends on its configuration and version.

**PACELC** extends the idea: if there is a **P**artition, choose **A** or **C**; **E**lse, choose between **L**atency and **C**onsistency.

The **C in CAP** (copies agree) is not the **C in ACID** (integrity rules hold).

---

## 4. Tunable Consistency With Quorums

With $N$ replicas, a write waits for $W$ of them and a read asks $R$.

$$R + W > N \implies \text{the read set overlaps the latest write set}$$

| $N = 3$ setting | $R + W$ | Effect |
| :--- | :---: | :--- |
| $W = 2, R = 2$ | 4 | Reads see the latest completed write; one node may be down |
| $W = 3, R = 1$ | 4 | Fast reads, writes fail if any node is down |
| $W = 1, R = 1$ | 2 | Fast, but reads may be stale |

> [!NOTE]
> Overlap alone does not give full linearizability in every system; concurrent writes and failed writes need extra handling.

---

### Checking the quorum rule by brute force

This tries every possible write set and read set, and asks whether they always share a replica.

```python
from itertools import combinations

def always_overlap(n, w, r):
    nodes = range(n)
    return all(set(a) & set(b)
               for a in combinations(nodes, w)
               for b in combinations(nodes, r))

for w, r in [(2, 2), (3, 1), (1, 1), (1, 3)]:
    print(w, r, always_overlap(3, w, r))
```

```text
2 2 True
3 1 True
1 1 False
1 3 True
```

---

## 5. ACID Versus BASE

**BASE** stands for **Basically Available, Soft state, Eventual consistency**.

- **Basically available:** the system answers most requests, perhaps with partial or old data.

- **Soft state:** data may change without new input, as replicas catch up.

- **Eventual consistency:** if updates stop, all replicas converge to the same value.

| Aspect | ACID | BASE |
| :--- | :--- | :--- |
| Focus | Correctness | Availability and scale |
| Consistency | Immediately after commit | Eventually |
| Approach to conflicts | Prevent them (locking and similar) | Detect and resolve later |
| Typical use | Banking, orders, bookings | Feeds, carts, logs, analytics |

### Resolving conflicting replicas

- **Last write wins:** keep the newest timestamp; earlier concurrent writes are lost.
- **Vector clocks:** detect whether two versions are concurrent.
- **Read repair and anti-entropy:** fix stale replicas during reads or in the background.

### Vector clock example

Version `[A:2, B:1]` is **newer** than `[A:1, B:1]`, since every entry is at least as large. `[A:2, B:1]` and `[A:1, B:2]` are **concurrent**: neither dominates, so the conflict must be resolved.

---

## 6. When to Use Which

| Choose relational | Choose NoSQL |
| :--- | :--- |
| Complex joins and ad hoc queries | Known access patterns by key |
| Multi-row transactions | Very high write or read volume |
| Strong integrity constraints | Flexible or nested data |

Many applications use both (**polyglot persistence**).

---

## 7. Common Mistakes

- **"Pick any two of CAP."** You cannot opt out of partitions; the choice is C or A while one lasts.

- **"NoSQL has no schema."** The schema moves into the application.

- **"Eventual consistency means data is lost."** It means replicas may lag, then converge.

- **"NoSQL is always faster."** It depends on the access pattern.

---

## 8. Exam Notes

### Checklist

- [ ] NoSQL characteristics
- [ ] CAP definitions and the partition choice
- [ ] `R + W > N`
- [ ] BASE letters and comparison with ACID

### Likely Questions

1. **State the CAP theorem.**
   - A distributed system cannot guarantee consistency, availability and partition tolerance all together.

2. **What is eventual consistency?**
   - Without new updates, all replicas eventually hold the same value.

3. **`N = 3, W = 1, R = 3`: can a read miss the latest write?**
   - No. `R + W = 4 > 3`, though reads fail if a replica is unreachable.
