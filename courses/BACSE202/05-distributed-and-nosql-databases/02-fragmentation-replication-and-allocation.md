---
title: "Fragmentation, Replication and Allocation"
summary: "Horizontal, derived, vertical and mixed fragmentation, correctness rules with a runnable check, replication choices, and allocation with a worked cost comparison."
---

# Fragmentation, Replication and Allocation

Distributed design answers three questions: how to **split** relations, how many **copies** to keep, and **where** to put them.

---

## 1. Sample Relation

`EMPLOYEE`

| Eid | Name | Salary | Dno |
| :---: | :--- | :---: | :---: |
| 1 | Asha | 50000 | 1 |
| 2 | Ben | 65000 | 2 |
| 3 | Chitra | 72000 | 1 |
| 4 | Dev | 40000 | 3 |

---

## 2. Horizontal Fragmentation

Split by **rows**, using a selection $\sigma_{C_i}(R)$.

$$E_1 = \sigma_{Dno=1}(E), \quad E_2 = \sigma_{Dno=2}(E), \quad E_3 = \sigma_{Dno=3}(E)$$

**Reconstruction:** union.

$$E = E_1 \cup E_2 \cup E_3$$

### Derived horizontal fragmentation

Fragment a relation according to the fragments of a related relation, using a **semijoin**.

If `DEPARTMENT` is split by location into $D_i$, then

$$E_i = E \ltimes_{E.Dno = D_i.Dnumber} D_i$$

Employees are then stored with their departments, so that join stays local.

---

## 3. Vertical Fragmentation

Split by **columns**, using a projection $\pi_{L_i}(R)$. **Every fragment must keep the primary key** (or a tuple id).

$$V_1 = \pi_{Eid, Name, Dno}(E), \qquad V_2 = \pi_{Eid, Salary}(E)$$

**Reconstruction:** natural join on the key.

$$E = V_1 \bowtie V_2$$

Use it when different sites need different columns, for example payroll needing salaries.

---

## 4. Mixed (Hybrid) Fragmentation

Apply one kind after another:

$$\pi_{Eid, Salary}\left(\sigma_{Dno=1}(E)\right)$$

Reconstruct in reverse order: join the vertical pieces and union the horizontal ones.

---

## 5. Correctness Rules

| Rule | Meaning | Horizontal | Vertical |
| :--- | :--- | :--- | :--- |
| Completeness | Every data value is in some fragment | Conditions cover all rows | Attribute lists cover all columns |
| Reconstruction | The original can be rebuilt | Union | Join on key |
| Disjointness | No data is duplicated | Conditions do not overlap | Only the key repeats |

### Runnable check

```python
import sqlite3

db = sqlite3.connect(":memory:")
db.executescript("""
CREATE TABLE E(Eid INTEGER PRIMARY KEY, Name TEXT, Salary INT, Dno INT);
INSERT INTO E VALUES (1,'Asha',50000,1),(2,'Ben',65000,2),
                     (3,'Chitra',72000,1),(4,'Dev',40000,3);
CREATE VIEW E1 AS SELECT * FROM E WHERE Dno = 1;
CREATE VIEW E2 AS SELECT * FROM E WHERE Dno = 2;
CREATE VIEW E3 AS SELECT * FROM E WHERE Dno = 3;
CREATE VIEW V1 AS SELECT Eid, Name, Dno FROM E;
CREATE VIEW V2 AS SELECT Eid, Salary FROM E;
""")

original = set(db.execute("SELECT * FROM E"))
union = set(db.execute(
    "SELECT * FROM E1 UNION SELECT * FROM E2 UNION SELECT * FROM E3"))
join = set(db.execute(
    "SELECT V1.Eid, Name, Salary, Dno FROM V1 JOIN V2 USING (Eid)"))

print(union == original, join == original)
print([db.execute(f"SELECT COUNT(*) FROM E{i}").fetchone()[0] for i in (1, 2, 3)])
```

```text
True True
[2, 1, 1]
```

---

## 6. Replication

**Replication** stores copies of a fragment at more than one site.

| | No replication | Partial replication | Full replication |
| :--- | :--- | :--- | :--- |
| Copies | One per fragment | Some fragments copied | Whole database at every site |
| Read speed and availability | Low | Good | Highest |
| Update cost | Lowest | Moderate | Highest |
| Concurrency control | Simplest | Moderate | Most expensive |

- **Synchronous (eager):** all copies change within the transaction. Consistent, slower.

- **Asynchronous (lazy):** copies change later. Faster, but reads can be stale.

A fragment with no copy is called **nonredundant** allocation.

---

## 7. Allocation

**Allocation** assigns each fragment or copy to a site. The choice depends on:

- which sites **read** and which **update** the data;
- communication cost and storage limits;
- the availability required.

Guideline: replicate data that is **read often and updated rarely**. Keep data with heavy local updates at that one site.

### Worked allocation cost

One fragment, two sites. Each day: site A issues 80 reads and 10 updates; site B issues 20 reads and 30 updates. A remote access costs 1 unit; a local one costs 0. A read uses one copy; an update must reach every copy.

| Placement | Remote reads | Remote updates | Total cost |
| :--- | :---: | :---: | :---: |
| Only at A | 20 (from B) | 30 (from B) | **50** |
| Only at B | 80 (from A) | 10 (from A) | **90** |
| Copies at A and B | 0 | 10 + 30 = 40 | **40** |

Replication wins here (40). If B's updates rose to 100, the costs would be A only: $20 + 100 = 120$; both: $10 + 100 = 110$; B only: $80 + 10 = 90$. Then **B only** wins.

---

### Worked design for three sites

A company has offices for departments 1, 2 and 3. Payroll is processed only at head office (site 1).

1. Split `EMPLOYEE` vertically into `V1(Eid, Name, Dno)` and `V2(Eid, Salary)`.
2. Split `V1` horizontally by `Dno`.
3. Place each piece near its users.

| Fragment | Definition | Site 1 | Site 2 | Site 3 |
| :--- | :--- | :---: | :---: | :---: |
| `P1` | $\sigma_{Dno=1}(V1)$ | Yes | No | No |
| `P2` | $\sigma_{Dno=2}(V1)$ | Copy | Yes | No |
| `P3` | $\sigma_{Dno=3}(V1)$ | Copy | No | Yes |
| `V2` | $\pi_{Eid, Salary}(E)$ | Yes | No | No |

- Each branch reads its own staff locally.

- Head office has all names, so payroll needs no remote read.

- Salaries are stored only at site 1, which also limits who can see them.

- The price: updates to `P2` and `P3` must reach two sites.

**Reconstruction:**

$$EMPLOYEE = (P_1 \cup P_2 \cup P_3) \bowtie V_2$$

---

## 8. Common Mistakes

- **Leaving the key out of a vertical fragment.** The original cannot be rebuilt.

- **Overlapping horizontal conditions.** Rows get duplicated; that is replication by accident.

- **Missing values in conditions.** A row with `Dno = NULL` matches none of `Dno = 1, 2, 3`, breaking completeness.

- **Thinking replication speeds up writes.** It slows them.

---

## 9. Exam Notes

### Checklist

- [ ] Horizontal ($\sigma$, union), vertical ($\pi$, join), derived ($\ltimes$), mixed
- [ ] Completeness, reconstruction, disjointness
- [ ] Full, partial, no replication trade-offs
- [ ] Allocation factors

### Likely Questions

1. **Why does a vertical fragment keep the primary key?**
   - To join the fragments back without loss.

2. **What is derived fragmentation?**
   - Fragmenting a relation by semijoin with the fragments of another relation.

3. **When is full replication a poor choice?**
   - When updates are frequent.
