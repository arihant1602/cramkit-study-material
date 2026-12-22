---
title: "Deadlock Characterization and Resource Allocation Graphs"
summary: "The system model, the four necessary conditions for deadlock, resource allocation graphs and wait-for graphs, and how to read them."
---

# Deadlock Characterization and Resource Allocation Graphs

A set of processes is **deadlocked** when each one is waiting for an event that only another member of the set can cause. None of them can ever continue.

Each process uses a resource in the order: **request, use, release**.

---

## 1. Simple Example

| Step | P1 | P2 |
| :---: | :--- | :--- |
| 1 | lock A | |
| 2 | | lock B |
| 3 | wait for B | |
| 4 | | wait for A |

P1 waits for P2 and P2 waits for P1, for ever.

---

## 2. Four Necessary Conditions

All four must hold **at the same time**.

| Condition | Meaning |
| :--- | :--- |
| Mutual exclusion | a resource can be held by only one process at a time |
| Hold and wait | a process holds at least one and waits for more |
| No preemption | a resource is released only voluntarily |
| Circular wait | P0 waits for P1, P1 for P2, and so on, back to P0 |

---

## 3. Resource Allocation Graph (RAG)

- Process: circle. Resource type: rectangle, with one dot per instance.
- **Request edge** $P_i \to R_j$: waiting for one instance.
- **Assignment edge** $R_j \to P_i$: an instance is held.

### Reading rule

| Graph | Conclusion |
| :--- | :--- |
| No cycle | no deadlock |
| Cycle, one instance per type | **deadlock** |
| Cycle, several instances | deadlock **possible**, not certain |

### Example 1: cycle and deadlock (one instance each)

```mermaid
flowchart LR
    P1(("P1")) -->|"request"| R2["R2: 1 instance"]
    R2 -->|"assigned"| P2(("P2"))
    P2 -->|"request"| R1["R1: 1 instance"]
    R1 -->|"assigned"| P1
```

Cycle: P1, R2, P2, R1, P1. Each resource has one instance, so P1 and P2 are deadlocked.

### Example 2: cycle but no deadlock

```mermaid
flowchart LR
    P1(("P1")) -->|"request"| R1["R1: 2 instances"]
    R1 -->|"assigned"| P2(("P2"))
    R1 -->|"assigned"| P3(("P3"))
    P3 -->|"request"| R2["R2: 2 instances"]
    R2 -->|"assigned"| P1
    R2 -->|"assigned"| P4(("P4"))
```

There is a cycle P1, R1, P3, R2, P1. But P2 and P4 hold instances and are waiting for nothing.

1. P4 finishes and releases one R2.
2. P3 gets it, finishes and releases R1 and R2.
3. P1 gets an R1 and finishes.

So there is **no deadlock**.

---

## 4. Wait-for Graph

For single instance resources, remove the resource nodes. Draw $P_i \to P_j$ when $P_i$ waits for a resource held by $P_j$.

A cycle in the wait-for graph means deadlock. Cycle detection takes $O(n^2)$ operations for $n$ vertices.

### Worked example

Holds: P1 has R1, P2 has R2, P3 has R3. Requests: P1 wants R2, P2 wants R3, P3 wants R1.

Wait-for edges: P1 to P2, P2 to P3, P3 to P1. It is a cycle, so all three are deadlocked.

---

## 5. Deadlock, Starvation and Livelock

| Term | Processes | Progress |
| :--- | :--- | :--- |
| Deadlock | blocked | none, permanent |
| Starvation | one waits indefinitely | others progress |
| Livelock | running and changing state | no useful work |

---

## Common Mistakes

- **"A cycle always means deadlock."** Only with single instance resources.
- **Drawing edges the wrong way.** Request goes process to resource. Assignment goes resource to process.
- **"Removing any condition is useless unless all are removed."** Breaking just one prevents deadlock.
- **Treating the conditions as sufficient.** They are necessary. With several instances they may hold without deadlock.

---

## Exam notes

**Memorise**

- Mutual exclusion, hold and wait, no preemption, circular wait.
- No cycle means no deadlock.

**Likely questions**

1. **State the four conditions.**
   - As in section 2.

2. **When is a cycle enough to prove deadlock?**
   - When every resource type in it has one instance.

3. **What is a wait-for graph?**
   - A RAG collapsed to processes only.

4. **Difference between deadlock and starvation?**
   - In deadlock nobody in the set can proceed. In starvation the system proceeds but one process is ignored.
