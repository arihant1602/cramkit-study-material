---
title: "Minimisation of DFA"
summary: "Removing unreachable states, distinguishability, the table filling and partition refinement algorithms, and the Myhill-Nerode theorem that guarantees a unique minimal DFA."
---

# Minimisation of DFA

Every regular language has **exactly one smallest DFA** (up to renaming states). We find it by deleting unreachable states and merging states that behave identically.

---

## 1. Equivalent and Distinguishable States

- $p$ and $q$ are **equivalent** if for **every** string $w$: $\hat\delta(p, w) \in F \iff \hat\delta(q, w) \in F$.
- Otherwise they are **distinguishable**, and such a $w$ is a witness.

---

## 2. Table Filling Algorithm

1. Remove states unreachable from the start.
2. Mark every pair with one accepting and one non-accepting state (**X0**).
3. In each round $k$, mark $\{p, q\}$ if for some symbol $a$ the pair $\{\delta(p,a), \delta(q,a)\}$ is already marked (**Xk**).
4. Stop when a round marks nothing.
5. Unmarked pairs are equivalent. Merge each class into one state.

---

## 3. Worked Example 1

| State | a | b |
| :---: | :---: | :---: |
| → A | B | C |
| B | D | E |
| C | F | G |
| * D | D | E |
| * E | F | G |
| F | D | E |
| G | F | G |
| H | A | G |

**Step 1.** Reachable states: A, B, C, D, E, F, G. Unreachable: H, which is deleted.

**Steps 2 to 4.** `X0`, `X1` show the round in which a pair was marked, `=` means never marked.

|  | A | B | C | D | E | F |
| :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| **B** | X1 |  |  |  |  |  |
| **C** | = | X1 |  |  |  |  |
| **D** | X0 | X0 | X0 |  |  |  |
| **E** | X0 | X0 | X0 | X1 |  |  |
| **F** | X1 | = | X1 | X0 | X0 |  |
| **G** | = | X1 | = | X0 | X0 | X1 |

Reasons:

| Pair | Round | Symbol | Goes to |
| :---: | :---: | :---: | :---: |
| AD | 0 | none | one final, one not |
| AE | 0 | none | one final, one not |
| BD | 0 | none | one final, one not |
| BE | 0 | none | one final, one not |
| CD | 0 | none | one final, one not |
| CE | 0 | none | one final, one not |
| DF | 0 | none | one final, one not |
| DG | 0 | none | one final, one not |
| EF | 0 | none | one final, one not |
| EG | 0 | none | one final, one not |
| AB | 1 | a | BD |
| AF | 1 | a | BD |
| BC | 1 | a | DF |
| BG | 1 | a | DF |
| CF | 1 | a | DF |
| DE | 1 | a | DF |
| FG | 1 | a | DF |

**Step 5.** Classes: {A, C, G}, {B, F}, {D}, {E}.

| State | a | b |
| :---: | :---: | :---: |
| → ACG | BF | ACG |
| BF | D | E |
| * D | D | E |
| * E | BF | ACG |

```mermaid
stateDiagram-v2
    direction LR
    [*] --> ACG
    ACG --> BF : a
    ACG --> ACG : b
    BF --> D : a
    BF --> E : b
    D --> D : a
    D --> E : b
    E --> BF : a
    E --> ACG : b
    D --> [*]
    E --> [*]
```

The minimal DFA has 4 states. It accepts $(a+b)^*a(a+b)$: the second symbol from the end is `a`. This was checked on all strings up to length 12.

---

## 4. Partition Refinement

The same idea, block by block.

1. $P_0$ = non-accepting and accepting states.
2. Split a block if two of its states go to **different blocks** on some symbol.
3. Repeat until nothing changes.

### Worked Example 2

| State | 0 | 1 |
| :---: | :---: | :---: |
| → q1 | q2 | q3 |
| q2 | q1 | q4 |
| * q3 | q5 | q6 |
| * q4 | q5 | q6 |
| * q5 | q5 | q6 |
| q6 | q6 | q6 |

| Stage | Blocks |
| :---: | :---: |
| P0 | {q1, q2, q6} {q3, q4, q5} |
| P1 | {q1, q2} {q6} {q3, q4, q5} |

In $P_0$, `q6` separates from `q1` and `q2` because on input 1, `q1` and `q2` reach accepting states and `q6` does not.

Minimal DFA:

| State | 0 | 1 |
| :---: | :---: | :---: |
| → q1q2 | q1q2 | q3q4q5 |
| * q3q4q5 | q3q4q5 | q6 |
| q6 | q6 | q6 |

It accepts $0^*10^*$: exactly one 1.

---

## 5. Myhill-Nerode Theorem

For a language $L$ define $x \equiv_L y$ iff for all $z$: $xz \in L \iff yz \in L$.

**Theorem.** $L$ is regular iff $\equiv_L$ has finitely many classes, and that number is the size of the minimal DFA.

**Proof.**

- (If $L$ is regular.) Let a DFA accept $L$. If $x$ and $y$ reach the same state then $xz$ and $yz$ reach the same state, so $x \equiv_L y$. Hence there are at most $\lvert Q \rvert$ classes, and **every** DFA needs at least one state per class.
- (If there are finitely many classes.) Make the classes $[x]$ the states, start $[\varepsilon]$, $\delta([x], a) = [xa]$, accept $[x]$ when $x \in L$. This is well defined: $x \equiv_L y$ implies $xa \equiv_L ya$, and taking $z = \varepsilon$ shows acceptance does not depend on the representative. Then $\hat\delta([\varepsilon], w) = [w]$, so it accepts $L$. $\blacksquare$

**Use for non-regularity:** for $\{a^n b^n\}$ the strings $a^i$ are pairwise inequivalent ($z = b^i$ separates $a^i$ from $a^j$), so there are infinitely many classes.

---

## 6. Why the Algorithm Is Right

- Every marked pair is distinguishable: by induction on the round, the witness for $\{p,q\}$ is $a$ followed by the witness of the successor pair.
- Every distinguishable pair gets marked: suppose not, and pick an unmarked distinguishable pair with the **shortest** witness $w$. $w \ne \varepsilon$ (round 0 catches that). Write $w = au$. The successor pair has the shorter witness $u$, so it is marked, so $\{p,q\}$ would be marked too. Contradiction. $\blacksquare$

---

## 7. Testing Equivalence of Two DFAs

Put both machines in one table (disjoint state names) and run table filling. They are equivalent iff their **start states are not marked**.

---

## 8. Common Mistakes

- Skipping the removal of unreachable states.
- Checking only one symbol.
- Stopping after round 0 or 1.
- Merging by "same row" only. States with different rows can still be equivalent.
- Applying the method to an NFA. It needs a complete DFA.

---

## Exam notes

**Memorise**

- Base case: accepting against non-accepting.
- Induction: successors marked means pair marked.
- Myhill-Nerode: number of classes = states of minimal DFA.

**Likely questions**

1. Is the minimal DFA unique?
   - Yes, up to renaming.
2. Minimal DFA for $\Sigma^*$?
   - One accepting state with loops.
3. Can an accepting and a non-accepting state be merged?
   - Never; $\varepsilon$ distinguishes them.
4. What is the minimum number of states for "length divisible by 4"?
   - 4.
