---
title: "Equivalence and Minimal Cover of Functional Dependencies"
summary: "FD set coverage and equivalence testing, extraneous attributes, the three-step minimal (canonical) cover algorithm with order warnings, and three fully worked examples including non-unique canonical covers."
---

# Equivalence and Minimal Cover of Functional Dependencies

Two different database engineers reading the same requirements often write down two different-looking sets of Functional Dependencies—one bloated with shortcuts and duplicates, the other lean and crisp.

**Equivalence testing** proves whether two FD sets express the *exact same constraints*. **Minimal (canonical) cover** strips every redundant attribute and rule down to the leanest equivalent core—the direct input needed for the **3NF Synthesis Algorithm** (Topic 07).

---

## 1. Covers and Equivalence of FD Sets

Let $E$ and $F$ be two sets of functional dependencies over the same relation schema $R$:

- **"$E$ covers $F$"** (written $E \supseteq F$ or $F \subseteq E^+$):
  - Every FD in $F$ can be logically inferred from $E$.
  - **Practical test:** For *every* FD $X \to Y \in F$, compute **$X^+_E$** (closure of $X$ using **$E$**).
  - If **$Y \subseteq X^+_E$** for every FD in $F$, then $E$ covers $F$.

- **"$E$ and $F$ are equivalent"** (written $E \equiv F$):
  - They imply the **exact same closure**: **$E^+ = F^+$**.
  - **Practical test:** **$E \equiv F \iff$ ($E$ covers $F$) AND ($F$ covers $E$)**!

### Pitfall Check: Coverage Is One-Way

- Showing $E$ covers $F$ ($F \subseteq E^+$) does **NOT** prove $E \equiv F$!
- $E$ might contain extra stronger constraints that $F$ cannot derive. Always test **both directions**.

---

## 2. Extraneous Attributes & Minimal (Canonical) Cover

A **minimal cover** (also called a **canonical cover**, denoted $F_c$ or $F_{\min}$) is an FD set equivalent to $F$ ($F_c \equiv F$) satisfying **three strict properties**:

1. **Singleton RHS:** Every FD has **exactly one attribute** on its right-hand side ($X \to A$).

2. **No Extraneous (Redundant) LHS Attributes:** For every FD $X \to A \in F_c$, removing *any* attribute $B \in X$ changes the closure (i.e., $F_c$ is **not** equivalent to $(F_c \setminus \{X \to A\}) \cup \{(X \setminus \{B\}) \to A\}$).

3. **No Redundant FDs:** Removing *any* entire FD $X \to A$ from $F_c$ destroys equivalence ($F_c \not\equiv F_c \setminus \{X \to A\}$).

### How to Test Whether LHS Attribute $B$ Is Extraneous in $XB \to A$

- **Question:** Does the remaining set $F'$ (with current rules) already imply **$X \to A$**?
- **Fast test:** Compute **$X^+_{F}$** using the **current** FD set $F$:
  - If **$A \in X^+_F$**, then **$B$ IS extraneous**! Replace $XB \to A$ with $X \to A$ (dropping duplicates).
  - *(Why is using the current set $F$ sound? If $X \to A$ already follows from $F$, then replacing $XB \to A$ by $X \to A$ loses nothing—and by Augmentation, $X \to A$ implies $XB \to A$ back!)*
  - **Critical update rule:** Check and drop **one attribute at a time**, updating $F$ immediately after each drop (never test two drops in parallel against the old set!).

---

## 3. The 3-Step Minimal Cover Algorithm

```text
Input:  FD set F
Output: Minimal (Canonical) Cover Fc

Step 1 — Singleton RHS (Decomposition Rule IR4):
  Split every FD  X -> A1 A2 (all k RHS attributes) into k separate FDs:
    X -> A1, X -> A2, up to X -> Ak.
  Remove any exact duplicate FDs and trivial FDs (A -> A).

Step 2 — Eliminate Extraneous Attributes from LHS:
  For each FD (X -> A) in the CURRENT set where |X| > 1:
    For each attribute B in X:
      Compute (X \ {B})+ under the CURRENT set.
      If A is in (X \ {B})+:
        Replace (X -> A) with ((X \ {B}) -> A) immediately
        (removing duplicate FDs if created).

Step 3 — Eliminate Redundant FDs:
  For each FD (X -> A) in the CURRENT set:
    Compute X+ under (CURRENT set minus {X -> A}).
    If A is in X+:
      Delete (X -> A) immediately from the CURRENT set.

Return the remaining set as Fc.
```

> [!WARNING]
> **Why Step Order Matters!**
>
> - **Step 1 before Step 2:** You cannot cleanly test if `B` is extraneous in `AB -> CD` when `B` might be extraneous for `C` (`A -> C`) yet *needed* for `D` (`AB -> D`)! Splitting into `AB -> C` and `AB -> D` first exposes the extraneous `B`.
> - **Step 2 before Step 3:** Removing redundant FDs too early or keeping bloated LHSs can leave behind an FD that becomes trivially redundant once its LHS shrinks (e.g., shrinking `AB -> C` to `A -> C` makes `A -> C` match or expose redundancy with `A -> B, B -> C`).
> - **Update immediately inside Step 2 & Step 3:** Suppose `F = {A -> B, B -> A, AB -> C}`. Testing `A` and `B` separately without updating would wrongly say *"both `A` and `B` are extraneous"* and leave `∅ -> C`! Once you drop `A` first (leaving `B -> C`), `B` is *no longer* extraneous.
> - **Note on textbooks:** Some editions (Elmasri & Navathe) keep Step 1 → Step 2 → Step 3 strictly as above; **minimal cover is NOT always unique**—processing order inside Steps 2 and 3 can produce **different, equally valid** minimal covers!

---

## 4. Worked Examples (All Verified in Python)

### Worked Example 1: Full Minimal Cover + Equivalence Proof

**Given:** $R(A, B, C, D, E)$
- $F_1 = \{A \to BC,\; B \to C,\; A \to B,\; AB \to C,\; AC \to D,\; D \to E,\; BD \to E\}$
- $F_2 = \{A \to BD,\; B \to C,\; D \to E\}$

#### Part A — Compute Minimal Cover $F_c$ of $F_1$

- **Step 1 (Singleton RHS + drop duplicates):**
  - Split $A \to BC$ into $A \to B$ and $A \to C$; drop duplicate $A \to B$:
  - $G_1 = \{A \to B,\; A \to C,\; B \to C,\; AB \to C,\; AC \to D,\; D \to E,\; BD \to E\}$

- **Step 2 (Remove extraneous LHS attributes):**
  - Check **$AB \to C$:** Drop $B$? $\{A\}^+_{G_1} = \{A, B, C, D, E\} \ni C$ → **$B$ is extraneous!** Replace with $A \to C$ (duplicate — dropped).
  - Check **$AC \to D$:** Drop $C$? $\{A\}^+ = \{A, B, C, D, E\} \ni D$ → **$C$ is extraneous!** Replace with **`A -> D`**.
  - Check **$BD \to E$:** Drop $B$? $\{D\}^+ = \{D, E\} \ni E$ → **$B$ is extraneous!** Replace with $D \to E$ (duplicate — dropped).
  - $G_2 = \{A \to B,\; A \to C,\; B \to C,\; A \to D,\; D \to E\}$

- **Step 3 (Remove redundant FDs one by one):**
  - Test $A \to B$ without it: $\{A\}^+ = \{A, C, D, E\} \not\ni B$ → **keep**.
  - Test $A \to C$ without it: $\{A\}^+ = \{A, B, C, D, E\} \ni C$ (via $A \to B, B \to C$) → **DROP!**
  - Test $B \to C$ without it: $\{B\}^+ = \{B\} \not\ni C$ → **keep**.
  - Test $A \to D$ without it: $\{A\}^+ = \{A, B, C\} \not\ni D$ → **keep**.
  - Test $D \to E$ without it: $\{D\}^+ = \{D\} \not\ni E$ → **keep**.

- **Final Minimal Cover:**

$$F_c = \{ A \to B,\; B \to C,\; A \to D,\; D \to E \}$$

#### Part B — Prove $F_1 \equiv F_2$

- **Direction 1 ($F_1$ covers $F_2$, using $F_c \equiv F_1$):**
  - $A \to BD$: $\{A\}^+_{F_c} = \{A, B, C, D, E\} \supseteq \{B, D\}$ ✓
  - $B \to C$: $\{B\}^+_{F_c} = \{B, C\} \supseteq \{C\}$ ✓
  - $D \to E$: $\{D\}^+_{F_c} = \{D, E\} \supseteq \{E\}$ ✓
  - Hence **$F_2 \subseteq F_1^+$**.

- **Direction 2 ($F_2$ covers $F_1$):**
  - $A \to BC$: $\{A\}^+_{F_2} = \{A, B, D, C, E\} \supseteq \{B, C\}$ ✓
  - $B \to C$: $\{B\}^+_{F_2} = \{B, C\} \supseteq \{C\}$ ✓
  - $A \to B$: $\{A\}^+_{F_2} = \{A, B, D, C, E\} \supseteq \{B\}$ ✓
  - $AB \to C$: $\{AB\}^+_{F_2} = \{A, B, C, D, E\} \supseteq \{C\}$ ✓
  - $AC \to D$: $\{AC\}^+_{F_2} = \{A, B, C, D, E\} \supseteq \{D\}$ ✓
  - $D \to E$: $\{D\}^+_{F_2} = \{D, E\} \supseteq \{E\}$ ✓
  - $BD \to E$: $\{BD\}^+_{F_2} = \{B, C, D, E\} \supseteq \{E\}$ ✓
  - Hence **$F_1 \subseteq F_2^+$**.

- **Conclusion:** Since both directions hold, **$F_1 \equiv F_2$**.

---

### Worked Example 2: Non-Unique Minimal Covers!

**Given:** $F = \{A \to BC,\; B \to AC,\; C \to AB\}$ on $R(A, B, C)$.

- **Step 1 (Singleton RHS):**
  - $G_1 = \{A \to B,\; A \to C,\; B \to A,\; B \to C,\; C \to A,\; C \to B\}$

- **Step 2:** All LHSs already have size 1 — nothing to shrink!

- **Step 3 — Order A** (test $A \to C$, then $B \to A$, then $C \to B$ first):
  - Drop $A \to C$ (since $A \to B \to C$ holds).
  - Drop $B \to A$ (since $B \to C \to A$ holds).
  - Drop $C \to B$ (since $C \to A \to B$ holds).
  - Remaining 3 FDs are all essential:
    $$F_{c1} = \{ A \to B,\; B \to C,\; C \to A \}$$

- **Step 3 — Order B** (test $A \to B$, then $B \to C$, then $C \to A$ first):
  - Drop $A \to B$ (since $A \to C \to B$ holds).
  - Drop $B \to C$ (since $B \to A \to C$ holds).
  - Drop $C \to A$ (since $C \to B \to A$ holds).
  - Remaining 3 FDs are all essential:
    $$F_{c2} = \{ A \to C,\; C \to B,\; B \to A \}$$

- **Verification:** Both $F_{c1}$ and $F_{c2}$ have singleton RHS, minimal LHS, zero redundant FDs, and satisfy **$F_{c1} \equiv F_{c2} \equiv F$**!

---

### Worked Example 3: Subtle Chain + Non-Equivalent Pair Check

#### Part A — Minimal Cover of $F = \{A \to B,\; B \to C,\; AB \to D,\; AC \to E,\; D \to E\}$

- **Step 1:** Already all singleton RHS!
- **Step 2:**
  - $AB \to D$: $\{A\}^+ = \{A, B, C, D, E\} \ni D \implies$ drop $B$, giving **`A -> D`**.
  - $AC \to E$: $\{A\}^+ = \{A, B, C, D, E\} \ni E \implies$ drop $C$, giving **`A -> E`**.
  - Current set: $\{A \to B,\; B \to C,\; A \to D,\; A \to E,\; D \to E\}$.
- **Step 3:**
  - Test $A \to E$ without it: $\{A\}^+ = \{A, B, C, D, E\} \ni E$ (via $A \to D, D \to E$) $\implies$ **DROP $A \to E$!**
  - All remaining 4 FDs fail deletion tests.
- **Minimal Cover:** $F_c = \{A \to B,\; B \to C,\; A \to D,\; D \to E\}$.

#### Part B — Proving Two Sets Are *NOT* Equivalent

- $E_1 = \{A \to B,\; B \to C,\; C \to D\}$
- $E_2 = \{A \to BC,\; C \to D\}$
- **Check $E_1$ covers $E_2$:** $\{A\}^+_{E_1} = \{A, B, C, D\} \supseteq \{B, C\}$ and $\{C\}^+_{E_1} = \{C, D\} \ni D$ → **TRUE**.
- **Check $E_2$ covers $E_1$:** Test $B \to C$: $\{B\}^+_{E_2} = \{B\} \not\ni C$ → **FALSE!**
- **Conclusion:** **$E_1 \not\equiv E_2$** ($E_1$ is strictly stronger than $E_2$!).

---

## 5. Common Mistakes & Misconceptions

- **Mistake 1: Checking only ONE direction to claim $E \equiv F$.**
  - *Fix:* As Part B above proved, $E_1$ covered $E_2$ yet $E_2$ failed to cover $E_1$. **Always verify both directions.**

- **Mistake 2: Dropping FDs *against the original set $F$* instead of the *current reduced set*.**
  - *Fix:* Once you delete one FD in Step 3, **never use it again** when testing subsequent FDs! (Otherwise you could delete *both* $A \to B$ and $A \to C$ in a cycle!)

- **Mistake 3: Thinking every FD set has exactly one unique minimal cover.**
  - *Fix:* Minimal covers can vary depending on elimination order (see Worked Example 2). Any valid $F_c$ obeying all 3 properties and $F_c \equiv F$ earns full marks!

- **Mistake 4: Removing two extraneous LHS attributes simultaneously without updating.**
  - *Fix:* Always update the set **one attribute removal at a time**, recomputing closure immediately before testing the next attribute.

---

## 6. Exam Notes

### Memorisation Checklist

- [ ] Coverage definition: $E$ covers $F \iff \forall (X \to Y) \in F,\; Y \subseteq X^+_E$
- [ ] Equivalence: $E \equiv F \iff$ $E$ covers $F$ **AND** $F$ covers $E$
- [ ] 3 properties of minimal cover $F_c$: singleton RHS, no extraneous LHS, no redundant FD
- [ ] Exact 3-step algorithm order + why **Step 1 → Step 2 → Step 3** and **immediate in-place updates** matter
- [ ] Non-uniqueness of minimal cover ($A \to BC, B \to AC, C \to AB$)

### Likely Exam Questions & Crisp Answers

1. **Define Equivalence of two FD sets $E$ and $F$, and give the procedure to test it.**
   - $E \equiv F$ iff $E^+ = F^+$. Practically, compute $X^+_E$ for every $X \to Y \in F$ (verifying $Y \subseteq X^+_E$), AND compute $X^+_F$ for every $X \to Y \in E$ (verifying $Y \subseteq X^+_F$). Both must hold.

2. **List the three properties required of a Minimal (Canonical) Cover $F_c$.**
   - (1) Every FD has a single attribute on its RHS; (2) no FD has an extraneous attribute on its LHS; (3) no entire FD in $F_c$ is redundant.

3. **Why can a single set of FDs possess more than one valid Minimal Cover?**
   - In Step 3 (and Step 2), when cyclic redundancies exist (e.g., $A \to BC, B \to AC, C \to AB$), the first FD tested and dropped prevents its symmetric partner from being dropped later—yielding different, equally minimal equivalent sets.

4. **How do you test whether attribute $B$ is extraneous in $XB \to A$ inside current set $F$?**
   - Compute $X^+_F$ under the current set $F$. If $A \in X^+_F$, then $B$ is extraneous and $XB \to A$ can safely be replaced by $X \to A$.
