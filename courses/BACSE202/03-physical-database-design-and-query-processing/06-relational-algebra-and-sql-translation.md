---
title: "Relational Algebra and SQL Translation"
summary: "All fundamental and derived relational algebra operators (selection, projection, rename, set ops, joins, outer joins, semijoin, antijoin, division, aggregation), complete operator sets, and 10+ worked SQL-to-RA translations."
---

# Relational Algebra and SQL Translation

**Relational Algebra (RA)** is the **procedural** mathematical language underneath every SQL database. Each operator takes one or two relations as input and outputs a **new relation** (**closure property**) — letting DBMS engines chain operators into **query trees** and optimize them mathematically.

- **Critical Set-Semantics Rule:** Pure RA operates on mathematical **sets** (no duplicate tuples!). Projection ($\pi$) and Union ($\cup$) **automatically deduplicate**—unlike SQL, which uses multisets (bags) unless `DISTINCT` is written.

---

## 1. Complete Operator Reference

### 1.1 Fundamental (Basic) Operators — 6 Operators *(Minimal Complete Set = `{σ, π, ∪, -, ×}`)*

| Operator | Symbol | Type | Formal Effect | SQL Equivalent |
| :--- | :--- | :--- | :--- | :--- |
| **Selection** | $\sigma_p(R)$ | Unary | Keeps **rows** where boolean predicate $p$ is true | `WHERE p` |
| **Projection** | $\pi_L(R)$ | Unary | Keeps **columns** in list $L$; **removes duplicates** | `SELECT DISTINCT L` |
| **Rename** | $\rho_{S(B_1,\dots,B_n)}(R)$ | Unary | Renames relation to $S$ and/or columns to $B_i$ | `AS` aliases |
| **Union** | $R \cup S$ | Binary* | Rows in $R$, $S$, or both (deduplicated) | `UNION` |
| **Set Difference** | $R - S$ | Binary* | Rows in $R$ **not** in $S$ (**not commutative!**) | `EXCEPT` / `MINUS` |
| **Cartesian Product** | $R \times S$ | Binary | Pairs every row of $R$ with every row of $S$ ($|R| \cdot |S|$ rows) | `CROSS JOIN` |

*(\*Requires **Union Compatibility**: identical degree AND matching column domains.)*

- **Why `ρ` is syntactic convenience:** Strict minimal complete set is **`{σ, π, ∪, -, ×}`** (all other operators derive from those 5, with `ρ` added in Elmasri/Korth for naming self-joins!).

### 1.2 Derived Operators

| Operator | Symbol | Derivation Using Basic Operators | Meaning |
| :--- | :--- | :--- | :--- |
| **Intersection** | $R \cap S$ | $R - (R - S)$ | Rows in **both** $R$ and $S$ (*union-compatible*) |
| **Theta Join** | $R \bowtie_\theta S$ | $\sigma_\theta(R \times S)$ | Pairs rows matching general condition $\theta$ (`=`, `<`, `>`, `!=`) |
| **Equijoin** | $R \bowtie_{R.A = S.B} S$ | Special case of $\bowtie_\theta$ with **only `=`** | Keeps **both** duplicate join columns |
| **Natural Join** | $R \bowtie S$ *(or $R * S$)* | Equijoin on **all same-named attrs** + drop duplicate cols | SQL `NATURAL JOIN` |
| **Left Outer Join** | $R \text{ ⟕ } S$ | $(R \bowtie S) \cup ((R - \pi_R(R \bowtie S)) \times \{\text{NULL}\})$ | Keeps **all** rows of $R$; pads unmatched $S$ cols with `NULL` |
| **Right Outer Join** | $R \text{ ⟖ } S$ | Symmetric — keeps **all** rows of $S$ | SQL `RIGHT JOIN` |
| **Full Outer Join** | $R \text{ ⟗ } S$ | $(R \text{ ⟕ } S) \cup (R \text{ ⟖ } S)$ | Keeps **all** rows from both $R$ and $S$ |
| **Left Semijoin** | $R \ltimes_\theta S$ | $\pi_R(R \bowtie_\theta S)$ | Rows of $R$ that have **at least one match** in $S$ |
| **Antijoin** | $R \triangleright_\theta S$ | $R - (R \ltimes_\theta S)$ | Rows of $R$ that have **no match** in $S$ (`NOT EXISTS`) |
| **Division** | $R \div S$ | See exact formula below! | *"For **ALL** tuples in $S$"* queries |
| **Generalized Projection** | $\pi_{F_1, \dots, F_k}(R)$ | Extends $\pi$ with arithmetic expressions | `SELECT salary * 1.1` |
| **Grouping & Aggregation** | ${}_G\mathcal{F}_{\text{agg}}(R)$ *(or ${}_G\gamma_{\text{agg}}(R)$)* | Extended RA operator | `GROUP BY G` + `COUNT/SUM/AVG/MIN/MAX` |

---

## 2. Division ($\div$) — Exact Derivation & Intuition

**Goal:** Given $R(Z) = R(X, Y)$ and $S(Y)$ (where $Y \subseteq Z$, $X = Z \setminus Y$), return all $x$-values in $R$ that appear paired with **every single tuple** $y \in S$:

$$R \div S = \{ t[X] \mid \forall s \in S,\; \langle t[X], s[Y] \rangle \in R \}$$

### Derivation Using Basic Operators (`π`, `×`, `-`)

1. **All candidate $X$ values:** $T_1 = \pi_X(R)$
2. **All pairs $(x, y)$ that *should* exist if $x$ matched every $y \in S$:** $T_1 \times S$
3. **All *missing* pairs $(x, y)$ absent from $R$:** $(T_1 \times S) - R$
4. **Disqualified $X$ values (missed at least one $y \in S$):** $T_2 = \pi_X((T_1 \times S) - R)$
5. **Winners (candidates minus disqualified):**

$$R \div S = T_1 - T_2 = \pi_X(R) - \pi_X\big((\pi_X(R) \times S) - R\big)$$

- **Edge case:** If $S = \emptyset$, division returns all of $\pi_X(R)$ (vacuously true!).

---

## 3. SQL-to-Relational-Algebra Translation Pipeline

DBMS parsers translate SQL blocks in **logical execution order** (NOT written order!):

1. **`FROM` / `JOIN`:** Cartesian product ($\times$), Theta Join ($\bowtie_\theta$), Outer Join, or Rename ($\rho$ for aliases).
2. **`WHERE`:** Selection ($\sigma_p$).
   - `IN` / `EXISTS` → Semijoin ($\ltimes$) or Natural Join.
   - `NOT IN` / `NOT EXISTS` → Set Difference ($-$) or Antijoin ($\triangleright$).
3. **`GROUP BY` + Aggregates:** Grouping/Aggregation (${}_G\gamma_{\text{agg}}$).
4. **`HAVING`:** Post-aggregation Selection ($\sigma$).
5. **`SELECT`:** Projection ($\pi$) *(exact duplicate elimination only if `DISTINCT`!)*.
6. **`UNION` / `INTERSECT` / `EXCEPT`:** Set ops ($\cup, \cap, -$).

---

## 4. Ten Worked SQL → Relational Algebra Translations

**Running Schema** (tested in `sqlite3` with sample rows!):
- `Student(sid [PK], sname, dept, age)`
- `Course(cid [PK], title, dept, credits)`
- `Enrolled(sid [PK, FK], cid [PK, FK], grade)`

### Query 1 — Basic Filter + Projection
```sql
SELECT DISTINCT sname FROM Student WHERE dept = 'CSE' AND age > 20;
```
$$\pi_{\text{sname}}\big(\sigma_{\text{dept}=\text{'CSE'} \land \text{age}>20}(\text{Student})\big)$$

### Query 2 — Multi-Table Equijoin
```sql
SELECT DISTINCT S.sname, E.grade
FROM Student S
JOIN Enrolled E ON S.sid = E.sid
JOIN Course C   ON E.cid = C.cid
WHERE C.title = 'DBMS';
```
$$\pi_{\text{sname}, \text{grade}}\Big(\sigma_{\text{title}=\text{'DBMS'}}\big(\text{Student} \bowtie_{S.\text{sid}=E.\text{sid}} \text{Enrolled} \bowtie_{E.\text{cid}=C.\text{cid}} \text{Course}\big)\Big)$$

### Query 3 — Self-Join (Same-Department Student Pairs, No Self/Duplicates)
```sql
SELECT S1.sname, S2.sname
FROM Student S1 JOIN Student S2
  ON S1.dept = S2.dept AND S1.sid < S2.sid;
```
$$\pi_{S_1.\text{sname}, S_2.\text{sname}}\Big(\rho_{S_1}(\text{Student}) \bowtie_{S_1.\text{dept}=S_2.\text{dept} \land S_1.\text{sid}<S_2.\text{sid}} \rho_{S_2}(\text{Student})\Big)$$

### Query 4 — Union (`OR` Across Branches)
```sql
SELECT sid FROM Student WHERE dept = 'CSE'
UNION
SELECT sid FROM Enrolled WHERE grade = 'A';
```
$$\pi_{\text{sid}}\big(\sigma_{\text{dept}=\text{'CSE'}}(\text{Student})\big) \;\cup\; \pi_{\text{sid}}\big(\sigma_{\text{grade}=\text{'A'}}(\text{Enrolled})\big)$$

### Query 5 — Intersection (`AND` Both Courses)
```sql
SELECT sid FROM Enrolled WHERE cid = 'C1'
INTERSECT
SELECT sid FROM Enrolled WHERE cid = 'C2';
```
$$\pi_{\text{sid}}\big(\sigma_{\text{cid}=\text{'C1'}}(\text{Enrolled})\big) \;\cap\; \pi_{\text{sid}}\big(\sigma_{\text{cid}=\text{'C2'}}(\text{Enrolled})\big)$$

### Query 6 — `NOT IN` / Set Difference (Students Enrolled in Zero Courses)
```sql
SELECT sid, sname FROM Student
WHERE sid NOT IN (SELECT sid FROM Enrolled);
```
$$\pi_{\text{sid}, \text{sname}}\Big(\text{Student} \bowtie \big(\pi_{\text{sid}}(\text{Student}) - \pi_{\text{sid}}(\text{Enrolled})\big)\Big)$$

*(Verified in SQLite on sample data `{S1, S2, S3, S4}` where `S4` has zero enrollments → returns **`(S4, Karthik)`**!)*

### Query 7 — Join + Anti-Join (CSE Students Earning `'A'` With NO `'F'` Ever)
```sql
SELECT DISTINCT S.sname, C.title
FROM Student S
JOIN Enrolled E ON S.sid = E.sid
JOIN Course C   ON E.cid = C.cid
WHERE S.dept = 'CSE' AND E.grade = 'A'
  AND S.sid NOT IN (SELECT sid FROM Enrolled WHERE grade = 'F');
```
$$R_{\text{ok}} = \pi_{\text{sid}}(\sigma_{\text{dept}=\text{'CSE'}}(\text{Student})) - \pi_{\text{sid}}(\sigma_{\text{grade}=\text{'F'}}(\text{Enrolled}))$$
$$\pi_{\text{sname}, \text{title}}\Big((\text{Student} \bowtie R_{\text{ok}}) \bowtie \sigma_{\text{grade}=\text{'A'}}(\text{Enrolled}) \bowtie \text{Course}\Big)$$

*(Verified in SQLite: `S1` Ananya has A in DBMS & OS, B in Linear Alg → returned! `S2` Rohan has F in OS → excluded! Output: `(Ananya, DBMS), (Ananya, OS)`.)*

### Query 8 — Double `NOT EXISTS` → **Division ($\div$)** (Students Taking ALL `'CSE'` Courses)
```sql
SELECT S.sid, S.sname
FROM Student S
WHERE NOT EXISTS (
    SELECT C.cid FROM Course C
    WHERE C.dept = 'CSE'
      AND NOT EXISTS (
          SELECT 1 FROM Enrolled E
          WHERE E.sid = S.sid AND E.cid = C.cid
      )
);
```
$$C_{\text{cse}} = \pi_{\text{cid}}\big(\sigma_{\text{dept}=\text{'CSE'}}(\text{Course})\big)$$
$$\pi_{\text{sid}, \text{sname}}\Big(\text{Student} \bowtie \big(\pi_{\text{sid}, \text{cid}}(\text{Enrolled}) \div C_{\text{cse}}\big)\Big)$$

*(Verified in SQLite: CSE courses = `{C1, C2}`; both `S1` Ananya and `S2` Rohan took `C1` & `C2` → returns **`(S1, Ananya), (S2, Rohan)`**!)*

### Query 9 — `GROUP BY` + `HAVING`
```sql
SELECT dept, AVG(age) AS avg_age
FROM Student
GROUP BY dept
HAVING COUNT(sid) > 2;
```
$$\pi_{\text{dept}, \text{avg\_age}}\Big(\sigma_{\text{cnt}>2}\big({}_{\text{dept}}\gamma_{\text{COUNT}(\text{sid}) \to \text{cnt},\; \text{AVG}(\text{age}) \to \text{avg\_age}}(\text{Student})\big)\Big)$$

### Query 10 — Left Outer Join (All Students + Their Course IDs, `NULL` If None)
```sql
SELECT S.sname, E.cid FROM Student S LEFT JOIN Enrolled E ON S.sid = E.sid;
```
$$\pi_{\text{sname}, \text{cid}}\big(\text{Student} \text{ ⟕}_{\text{Student.sid}=\text{Enrolled.sid}} \text{Enrolled}\big)$$

### Query 11 — Generalized Projection (Arithmetic Expression)
```sql
SELECT title, credits * 15 AS total_hours FROM Course;
```
$$\pi_{\text{title},\; (\text{credits} \times 15) \to \text{total\_hours}}(\text{Course})$$

---

## 5. Common Mistakes & Misconceptions

- **Mistake 1: Using $\cup$, $\cap$, or $-$ on non-union-compatible tables.**
  - *Fix:* Always **project** both inputs to the exact same column count and compatible domains *before* applying set ops (e.g., $\pi_{\text{sid}}(R) - \pi_{\text{sid}}(S)$).

- **Mistake 2: Treating `R - S` as commutative.**
  - *Fix:* `A - B` $\neq$ `B - A`! Order matters.

- **Mistake 3: Forgetting duplicate `sid` columns in Theta Join vs. Natural Join.**
  - *Fix:* Equijoin keeps both `R.sid` and `S.sid` (requiring qualified names); Natural Join merges them into one `sid`.

- **Mistake 4: Using $\sigma_{\text{dept}='A' \land \text{dept}='B'}$ instead of Intersection/Join for *"both courses"*.**
  - *Fix:* One single tuple cannot hold two different `cid` values at once! Use **`INTERSECT`** ($\cap$) or a **self-join** on `sid`.

---

## 6. Exam Notes

### Memorisation Checklist

- [ ] Closure property + set semantics (auto-deduplication)
- [ ] **6 basic operators** ($\sigma, \pi, \rho, \cup, -, \times$) & minimal complete set `{σ, π, ∪, -, ×}`
- [ ] All derived ops: $\cap$, $\bowtie_\theta$, equijoin, natural join, outer joins (`⟕, ⟖, ⟗`), semijoin ($\ltimes$), antijoin ($\triangleright$), division ($\div$), $\gamma$
- [ ] Division identity: $\pi_X(R) - \pi_X((\pi_X(R) \times S) - R)$
- [ ] SQL evaluation order: `FROM` → `WHERE` → `GROUP BY` → `HAVING` → `SELECT`

### Likely Exam Questions & Crisp Answers

1. **What is the minimal complete set of Relational Algebra operators, and how is Intersection derived from it?**
   - Minimal complete set: **`{σ, π, ∪, -, ×}`** (plus $\rho$ for naming). Intersection derives as **$R \cap S = R - (R - S)$**.

2. **Why does "students taking C1 AND C2" NOT translate to $\sigma_{\text{cid}='C1' \land \text{cid}='C2'}(\text{Enrolled})$?**
   - No single row can simultaneously have `cid = 'C1'` and `cid = 'C2'`. Use **`π_sid(σ_cid='C1'(Enrolled)) ∩ π_sid(σ_cid='C2'(Enrolled))`**.

3. **Distinguish between Equijoin, Natural Join, and Left Outer Join.**
   - *Equijoin* matches rows on `=` and retains duplicate join columns. *Natural Join* automatically equates all same-named columns and removes duplicate copies. *Left Outer Join* additionally keeps unmatched left-table rows, padding right-side attributes with `NULL`.
