---
title: "Distributed Query Processing and Optimization"
summary: "Layers of distributed query processing, data localization, data transfer cost, semijoin strategy with a worked cost example, and when a semijoin does not pay."
---

# Distributed Query Processing and Optimization

In a centralized DBMS the main cost is disk access. Across a network, **data transfer** often dominates, so the optimizer tries to move as little data as possible.

---

## 1. Stages

```mermaid
flowchart LR
    Q["SQL query"] --> M["Query mapping on the global schema"]
    M --> L["Localization: replace relations by fragments"]
    L --> G["Global optimization: choose order and sites"]
    G --> O["Local optimization at each site"]
```

| Stage | What happens |
| :--- | :--- |
| Mapping | Parse and translate to relational algebra |
| Localization | Rewrite in terms of fragments and drop useless ones |
| Global optimization | Choose join order, transfers and execution sites |
| Local optimization | Each site picks indexes and join methods |

### Localization example

`EMP` is horizontally fragmented by `Dno`. A query with `Dno = 2` needs only fragment $E_2$; the other fragments are eliminated.

### Cost model

$$\text{Total cost} = \text{CPU} + \text{I/O} + \text{communication}$$

A simple transfer model is $C = C_0 + C_1 \times \text{bytes}$, where $C_0$ is a fixed set-up cost. Exam problems usually count **bytes transferred** only.

---

## 2. The Semijoin

The **semijoin** $R \ltimes S$ returns the tuples of $R$ that have a match in $S$. It keeps only the columns of $R$.

$$R \ltimes_{A=B} S = \pi_{\text{attrs}(R)}\left(R \bowtie_{A=B} S\right)$$

Distributed use, with $R$ at site 1 and $S$ at site 2, joining on $R.A = S.B$:

1. At site 2, project the join column $\pi_B(S)$ and send it to site 1.
2. At site 1, join it with $R$, keeping only matching tuples and needed columns.
3. Send that reduced result to site 2 and complete the join.

A semijoin is **not symmetric**: $R \ltimes S \ne S \ltimes R$.

---

## 3. Worked Cost Example

| Relation | Site | Tuples | Tuple size | Total size |
| :--- | :---: | :---: | :---: | :---: |
| `EMPLOYEE` | 1 | 10,000 | 100 B | 1,000,000 B |
| `DEPARTMENT` | 2 | 100 | 35 B | 3,500 B |

Field sizes: `Ssn` and `Mgr_ssn` 9 B, `Dno` and `Dnumber` 4 B, employee `Name` 30 B, `Dname` 10 B.

**Query, issued at site 2:** for each department, list `Dname` and the manager's `Name`. The result has 100 tuples of $10 + 30 = 40$ B.

### Strategy 1: ship `EMPLOYEE` to site 2

Transfer $= 1{,}000{,}000$ B.

### Strategy 2: ship `DEPARTMENT` to site 1, join, return the result

Transfer $= 3{,}500 + 100 \times 40 = 7{,}500$ B.

### Strategy 3: semijoin

1. Send $\pi_{Mgr\_ssn}(DEPARTMENT)$ to site 1: $100 \times 9 = 900$ B.
2. At site 1, find the 100 managers. Send back `Ssn` and `Name`: $100 \times (9 + 30) = 3{,}900$ B.
3. Join at site 2.

Transfer $= 900 + 3{,}900 = 4{,}800$ B.

| Strategy | Bytes moved |
| :--- | :---: |
| Ship `EMPLOYEE` | 1,000,000 |
| Ship `DEPARTMENT` and return result | 7,500 |
| **Semijoin** | **4,800** |

The semijoin wins because only **100 of 10,000** employees are needed.

---

## 4. When a Semijoin Does Not Help

A semijoin pays off only if the data it removes is larger than the data it costs to send the join column.

$$\text{Benefit} = \text{size removed}, \qquad \text{Cost} = \text{size}(\pi_B(S))$$

$$\text{Use the semijoin if Benefit} > \text{Cost}$$

**Example.** Reduce `DEPARTMENT` by the departments that appear in `EMPLOYEE`. Suppose every department has employees.

- Cost: send the 100 distinct `Dno` values, $100 \times 4 = 400$ B.
- Benefit: **0 B**, since no department is removed.

The extra step only adds traffic.

The **join selectivity factor** is the fraction of tuples of $R$ that survive. Small values favour a semijoin; values near 1 do not. Column projection can still save bytes even when no rows are removed.

---

## 5. Other Techniques

- **Ship query or ship data:** run the operation where the large relation already is.

- **Bloom join:** send a compact bit filter of the join values instead of the values. False positives are possible, so the final join still checks each match.

- **Parallel execution:** process fragments at their own sites, then union.

- **Fragment-wise join:** if two relations are fragmented on the join key in the same way, join matching fragments locally.

- **Use of replicas:** choose the copy nearest to the data it will join.

- **Update decomposition:** an update on a global table must be turned into updates on every affected fragment and replica.

---

## 6. Second Worked Example: Result at a Third Site

Use the same relations. **Query, issued at site 3:** every employee's `Name` with their `Dname`. The result has 10,000 tuples of 40 B, which is 400,000 B.

| Strategy | Calculation | Bytes moved |
| :--- | :--- | :---: |
| Ship both relations to site 3 | $1{,}000{,}000 + 3{,}500$ | 1,003,500 |
| Ship `EMPLOYEE` to site 2, send result to 3 | $1{,}000{,}000 + 400{,}000$ | 1,400,000 |
| Ship `DEPARTMENT` to site 1, send result to 3 | $3{,}500 + 400{,}000$ | 403,500 |
| Ship only needed columns to site 3 | $10{,}000 \times 34 + 100 \times 14$ | **341,400** |

- The last strategy sends `(Name, Dno)` from site 1, which is $30 + 4 = 34$ B per tuple.

- It sends `(Dnumber, Dname)` from site 2, which is $4 + 10 = 14$ B per tuple.

- **Projecting early** helps even though no row is removed, so a semijoin reducer would gain nothing here.

---

## 7. Common Mistakes

- **Counting only the first transfer.** Include returning results to the query site.

- **Forgetting that the result site matters.** If the query were at site 1, strategy 2 would move only 3,500 B.

- **Assuming semijoin is always best.** See Section 4.

- **Reversing the semijoin.** Project the join column of the relation that does the **reducing**.

---

## 8. Exam Notes

### Checklist

- [ ] Four processing stages
- [ ] Semijoin definition and three steps
- [ ] Compute bytes for all strategies
- [ ] Benefit versus cost condition

### Likely Questions

1. **What is the main optimization goal in a distributed query?**
   - Reducing data transfer between sites, along with local costs.

2. **In the example, what would strategy 2 cost if the query were at site 1?**
   - 3,500 B, since only `DEPARTMENT` moves.

3. **Why is $R \ltimes S$ not equal to $S \ltimes R$?**
   - Each keeps the tuples and columns of its left operand.
