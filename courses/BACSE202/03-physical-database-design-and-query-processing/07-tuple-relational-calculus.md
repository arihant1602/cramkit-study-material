---
title: "Tuple Relational Calculus"
summary: "Procedural RA vs. declarative TRC, formal TRC syntax and quantifiers, free vs. bound variables, implication rules, DRC contrast, safe vs. unsafe expressions, Codd's completeness theorem, and nine worked TRC queries."
---

# Tuple Relational Calculus

While **Relational Algebra (RA)** is **procedural** (*"step 1: filter, step 2: join, step 3: project"*), **Tuple Relational Calculus (TRC)** is **declarative**—grounded in **first-order predicate logic**, it describes *what properties* the answer tuples must satisfy without telling the DBMS *how* to compute them.

TRC serves as the direct mathematical foundation of **SQL**.

---

## 1. Procedural (RA) vs. Declarative (TRC) vs. DRC

| Feature | Relational Algebra (RA) | Tuple Relational Calculus (TRC) | Domain Relational Calculus (DRC) |
| :--- | :--- | :--- | :--- |
| **Paradigm** | **Procedural** (*how* to compute) | **Declarative** (*what* to retrieve) | **Declarative** (*what* to retrieve) |
| **Variables Stand For** | Entire relations / intermediate outputs | Entire **tuples (rows)** | Individual **domain (column) values** |
| **Syntax Style** | Operator chain ($\pi, \sigma, \bowtie, -$) | $\{ t \mid P(t) \}$ | $\{ \langle x_1, \dots, x_n \rangle \mid P(x_1, \dots, x_n) \}$ |
| **Execution Order** | Explicitly specified | Chosen by query optimizer | Chosen by query optimizer |
| **Closest Real Language** | DBMS physical query trees | **SQL** | QBE (Query-By-Example) |
| **Expressive Power** | Baseline | **Identical** (when safe) | **Identical** (when safe) |

---

## 2. Formal Syntax of Tuple Relational Calculus

A TRC query has the form:

$$\{ t \mid P(t) \} \qquad \text{or projected:} \qquad \{ t.A_1, t.A_2, \dots, t.A_k \mid P(t) \}$$

- **`t`:** A **tuple variable** ranging over tuples of a relation (attribute access: `t.Attr` or `t[Attr]`).
- **`|`:** Read as **"such that"**.
- **`P(t)`:** A well-formed **formula (predicate)** evaluating to `TRUE` or `FALSE` for any assignment of `t`.

### 2.1 Atoms (Basic Building Blocks)

1. **Range Atom:** `R(t)` — asserts tuple `t` belongs to relation `R` (also written `t ∈ R`).
2. **Attribute-to-Attribute Comparison:** `t.A op u.B` where `op ∈ {=, ≠, <, ≤, >, ≥}`.
3. **Attribute-to-Constant Comparison:** `t.A op c` (or `c op t.A`).

### 2.2 Formulas & Logical Connectives

Formulas are built recursively from atoms using:
- **Conjunction:** $F_1 \land F_2$ (*AND*)
- **Disjunction:** $F_1 \lor F_2$ (*OR*)
- **Negation:** $\neg F_1$ (*NOT*)
- **Implication:** $F_1 \implies F_2$, **defined identically as** **$\neg F_1 \lor F_2$**!
  - *Truth check:* Implication is **false ONLY when $F_1$ is TRUE and $F_2$ is FALSE**!

### 2.3 Quantifiers: $\exists$ and $\forall$

- **Existential Quantifier ($\exists s \in R \; (F(s))$):**
  - `TRUE` iff **at least one** tuple $s$ in relation $R$ makes $F(s)$ `TRUE`.
  - Used for *"exists"*, *"at least one"*, *"some"*, and **joins** across tables!

- **Universal Quantifier ($\forall s \in R \; (F(s))$):**
  - `TRUE` iff **every single** tuple $s$ in relation $R$ makes $F(s)$ `TRUE`.
  - Used for *"all"*, *"every"*, and **division** queries!

- **Equivalence Between $\forall$ and $\exists$ (De Morgan's Law for Quantifiers):**

$$\forall x \; P(x) \;\equiv\; \neg \exists x \; (\neg P(x))$$

$$\forall x \; (A(x) \implies B(x)) \;\equiv\; \neg \exists x \; (A(x) \land \neg B(x))$$

*(Read aloud: **"Every CSE course is taken by `t`"** = **"There does NOT exist a CSE course that `t` has NOT taken."** — matches SQL's double `NOT EXISTS` identically!)*

### 2.4 Free vs. Bound Tuple Variables

- **Bound Variable:** Governed by a quantifier ($\exists u$ or $\forall u$) — strictly local to that quantified sub-formula.
- **Free Variable:** Not governed by any quantifier.
- **Validity Rule:** In $\{ t \mid P(t) \}$, the output tuple variable **`t` MUST be the ONLY free variable** inside $P(t)$! *(All helper variables linking other tables must be bound by $\exists$ or $\forall$.)*

---

## 3. Safe vs. Unsafe Expressions & Codd's Theorem

### Why Unrestricted Negation Breaks Queries

Consider this seemingly innocent TRC expression:

$$\{ t \mid \neg \text{Student}(t) \}$$

- **Disaster:** It returns **every possible tuple in the infinite universe** that is *not* in `Student` (infinite strings, numbers, planets!) — impossible to evaluate or store! This is an **unsafe expression**.

### Formal Definition of Safety (Domain Independence)

Let **$\text{DOM}(P)$** be the **finite set** containing every constant explicitly appearing in formula $P$ **plus** every constant present in any relation referenced in $P$.

- A TRC expression $\{ t \mid P(t) \}$ is **safe** iff **every component of every tuple $t$ satisfying $P(t)$ is guaranteed to belong to $\text{DOM}(P)$**.
- **Practical safety check:** Anchor the free output variable `t` via a **positive range atom** `R(t)` combined with `∧` (e.g., `Student(t) ∧ <predicate>`) and restrict every `∃` / `∀` variable to a finite relation (`∃ c ∈ Course`).
- *Warning:* `{ t | Student(t) ∨ t.age > 20 }` is **unsafe** because `∨` lets arbitrary tuples outside `Student` satisfy `t.age > 20`!

### Codd's Theorem (Relational Completeness)

- **E.F. Codd proved:** **Relational Algebra**, **Safe TRC**, and **Safe DRC** all possess **identical expressive power**!
- Any query language at least as expressive as basic RA (or safe TRC) is called **relationally complete**. *(Practical SQL exceeds basic completeness by adding aggregates, sorting, and recursion.)*

---

## 4. Nine Worked TRC Queries (All Anchored & Safe!)

**Running Schema** (same verified schema as Topic 06):
- `Student(sid [PK], sname, dept, age)`
- `Course(cid [PK], title, dept, credits)`
- `Enrolled(sid [PK, FK], cid [PK, FK], grade)`

### Query 1 — Selection (All details of students older than 20)
$$\{ t \mid \text{Student}(t) \land t.\text{age} > 20 \}$$
- *Free:* `t` (sole free variable) | *Safe:* anchored by `Student(t)`.

### Query 2 — Projection + Filter (Names & IDs of `'CSE'` students)
$$\{ t.\text{sid}, t.\text{sname} \mid \text{Student}(t) \land t.\text{dept} = \text{'CSE'} \}$$

### Query 3 — Disjunction / Union (`'CSE'` OR `'ECE'` student names)
$$\{ t.\text{sname} \mid \text{Student}(t) \land (t.\text{dept} = \text{'CSE'} \lor t.\text{dept} = \text{'ECE'}) \}$$

### Query 4 — Two-Table Join (Names of students enrolled in `'C1'`)
$$\{ t.\text{sname} \mid \text{Student}(t) \land \exists e \in \text{Enrolled}\,(e.\text{sid} = t.\text{sid} \land e.\text{cid} = \text{'C1'}) \}$$
- *Variables:* `t` free; `e` bound by `∃`.

### Query 5 — Three-Table Join (`'CSE'` students taking at least one `'Math'` course)
$$\{ t.\text{sname} \mid \text{Student}(t) \land t.\text{dept} = \text{'CSE'} \land \exists e \in \text{Enrolled}\;\exists c \in \text{Course}\,(e.\text{sid} = t.\text{sid} \land e.\text{cid} = c.\text{cid} \land c.\text{dept} = \text{'Math'}) \}$$

### Query 6 — Intersection (Students enrolled in BOTH `'C1'` AND `'C2'`)
$$\{ t.\text{sid} \mid \text{Student}(t) \land \exists e_1 \in \text{Enrolled}\,(e_1.\text{sid} = t.\text{sid} \land e_1.\text{cid} = \text{'C1'}) \land \exists e_2 \in \text{Enrolled}\,(e_2.\text{sid} = t.\text{sid} \land e_2.\text{cid} = \text{'C2'}) \}$$
- *Why two variables $e_1, e_2$?* One single enrollment row cannot have both `cid = 'C1'` and `cid = 'C2'`!

### Query 7 — Negation / Set Difference (Students enrolled in ZERO courses)
$$\{ t.\text{sid}, t.\text{sname} \mid \text{Student}(t) \land \neg \exists e \in \text{Enrolled}\,(e.\text{sid} = t.\text{sid}) \}$$
- *Verified on Topic 06 sample data:* returns **`(S4, Karthik)`**!

### Query 8 — Universal Quantifier (`∀`): Students Enrolled in **EVERY** `'CSE'` Course
- **Form A (using Implication `⟹`):**
$$\{ t.\text{sid}, t.\text{sname} \mid \text{Student}(t) \land \forall c \in \text{Course}\,\big(c.\text{dept} = \text{'CSE'} \implies \exists e \in \text{Enrolled}\,(e.\text{sid} = t.\text{sid} \land e.\text{cid} = c.\text{cid})\big) \}$$

- **Form B (equivalent `¬∃` form — matches SQL's double `NOT EXISTS`):**
$$\{ t.\text{sid}, t.\text{sname} \mid \text{Student}(t) \land \neg \exists c \in \text{Course}\,\big(c.\text{dept} = \text{'CSE'} \land \neg \exists e \in \text{Enrolled}\,(e.\text{sid} = t.\text{sid} \land e.\text{cid} = c.\text{cid})\big) \}$$

- *Verified step-by-step on Topic 06 sample data (`CSE` courses = `{C1, C2}`):*
  - `S1` (Ananya): enrolled in `C1`, `C2`, `C3` → matches both `C1` & `C2` → **INCLUDE**!
  - `S2` (Rohan): enrolled in `C1`, `C2` → matches both `C1` & `C2` → **INCLUDE**!
  - `S3` (Meera): enrolled in `C3` only → fails on `c = C1` → **EXCLUDE**.
  - `S4` (Karthik): no enrollments → fails on `c = C1` → **EXCLUDE**.
  - *Note on `C3` (Math):* For `c = C3`, `c.dept = 'CSE'` is `FALSE`, so **`FALSE ⟹ anything` is `TRUE`** (does NOT disqualify anyone!).

### Query 9 — Self-Comparison / Maximum Finding (Oldest Student(s), No Aggregates!)
$$\{ t.\text{sname}, t.\text{age} \mid \text{Student}(t) \land \neg \exists s \in \text{Student}\,(s.\text{age} > t.\text{age}) \}$$
- *Intuition:* "No student exists who is strictly older than `t`!" (Returns **`(Karthik, 22)`**.)

---

## 5. Quick DRC Contrast Example

Same Query 2 (*IDs & names of `'CSE'` students*) in **Domain Relational Calculus (DRC)**:

$$\{ \langle s, n \rangle \mid \exists d\,\exists a\,\big(\text{Student}(s, n, d, a) \land d = \text{'CSE'}\big) \}$$

Notice every variable (`s, n, d, a`) holds a **single column value**, not an entire tuple!

---

## 6. Common Mistakes & Misconceptions

- **Mistake 1: Using `∧` instead of `⟹` inside `∀` queries!**
  - *Why it breaks catastrophically:* `∀ c ∈ Course (c.dept = 'CSE' ∧ ∃ e ∈ Enrolled <match>)` demands that **every course in the entire university** be a `'CSE'` course! As soon as one `'Math'` course exists, the query returns **EMPTY**!
  - *Fix:* **Always pair `∀` with `⟹` (`A ⟹ B`)**, and **always pair `∃` with `∧` (`A ∧ B`)**!

- **Mistake 2: Leaving helper variables unbound (free).**
  - *Fix:* Every variable *except* the output variable `t` must be explicitly bound by `∃` or `∀`.

- **Mistake 3: Writing `{ t | ¬R(t) }` or `{ t | R(t) ∨ t.x > 5 }`.**
  - *Fix:* Both are **unsafe** (infinite domains). Always conjoin with a positive range atom `R(t) ∧ <predicate>`.

- **Mistake 4: Reusing a single `∃ e` variable for two different rows (`e.cid = 'C1' ∧ e.cid = 'C2'`).**
  - *Fix:* Introduce distinct tuple variables `e₁` and `e₂` for distinct rows.

---

## 7. Exam Notes

### Memorisation Checklist

- [ ] Procedural (RA) vs. declarative (TRC) + tuple variables (TRC) vs. domain variables (DRC)
- [ ] Atoms, logical connectives (`∧, ∨, ¬, ⟹`), quantifiers (`∃, ∀`), free vs. bound variables
- [ ] Golden quantifier pairing rule: **`∀` goes with `⟹`**; **`∃` goes with `∧`**
- [ ] Implication equivalence: $(A \implies B) \equiv (\neg A \lor B)$ and $\forall x (A \implies B) \equiv \neg\exists x (A \land \neg B)$
- [ ] Formal **safety** definition ($\text{DOM}(P)$) + unsafe counterexample `{t | ¬Student(t)}`
- [ ] **Codd's Theorem** (relational completeness: RA $\equiv$ safe TRC $\equiv$ safe DRC)

### Likely Exam Questions & Crisp Answers

1. **Explain the difference between Free and Bound variables in TRC, and state the rule for valid queries.**
   - A *bound* variable is quantified by $\exists$ or $\forall$; a *free* variable is not. In `{t | P(t)}`, **`t` must be the sole free variable** inside $P(t)$.

2. **Why is `{t | ¬Student(t)}` unsafe? Define TRC safety formally.**
   - It matches infinitely many non-`Student` tuples from the domain universe. A query `{t | P(t)}` is **safe** iff every component of every result tuple is guaranteed to lie inside $\text{DOM}(P)$, the finite set of constants in $P$ and in relations referenced by $P$.

3. **Why must `∀` normally be paired with `⟹` rather than `∧` in TRC?**
   - `∀c (c.dept = 'CSE' ∧ P(c))` forces *every* tuple in `Course` to be in `'CSE'` (returning empty if any non-CSE course exists). Implication `c.dept = 'CSE' ⟹ P(c)` skips non-CSE rows cleanly because `FALSE ⟹ anything` is `TRUE`.

4. **State Codd's Theorem on Relational Completeness.**
   - E.F. Codd proved that **Relational Algebra**, **safe TRC**, and **safe DRC** have identical expressive power; any query language matching or exceeding them is called **relationally complete**.
