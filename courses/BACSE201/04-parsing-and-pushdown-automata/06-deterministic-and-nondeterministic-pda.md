---
title: "Deterministic and Non-deterministic PDA"
summary: "The determinism condition, DPDA and NPDA examples, why nondeterminism adds power and the place of deterministic context free languages."
---

# Deterministic and Non-deterministic PDA

---

## 1. Definition of Determinism

A PDA is **deterministic** (DPDA) if for every state $q$ and stack symbol $X$:

1. $\delta(q, a, X)$ has at most one element for each $a \in \Sigma \cup \{\varepsilon\}$;
2. if $\delta(q, \varepsilon, X)$ is non-empty, then $\delta(q, a, X)$ is empty for every $a \in \Sigma$.

Acceptance here is by **final state**; bottom symbol $Z_0$; leftmost stack symbol is the top.

---

## 2. Worked Example 1: A DPDA for w c w^R

The centre marker `c` tells the machine when to stop pushing.

| State | Input | Stack top | New state | Replace top with |
| :---: | :---: | :---: | :---: | :---: |
| q0 | a | Z0 | q0 | A Z0 |
| q0 | b | Z0 | q0 | B Z0 |
| q0 | c | Z0 | q1 | Z0 |
| q0 | a | A | q0 | A A |
| q0 | b | A | q0 | B A |
| q0 | c | A | q1 | A |
| q0 | a | B | q0 | A B |
| q0 | b | B | q0 | B B |
| q0 | c | B | q1 | B |
| q1 | a | A | q1 | ε (pop) |
| q1 | b | B | q1 | ε (pop) |
| q1 | ε | Z0 | q2 | Z0 |

On `abbcbba`:

| Step | State | Unread input | Stack (top on left) |
| :---: | :---: | :---: | :---: |
| 0 | q0 | abbcbba | Z0 |
| 1 | q0 | bbcbba | A Z0 |
| 2 | q0 | bcbba | B A Z0 |
| 3 | q0 | cbba | B B A Z0 |
| 4 | q1 | bba | B B A Z0 |
| 5 | q1 | ba | B A Z0 |
| 6 | q1 | a | A Z0 |
| 7 | q1 | ε | Z0 |
| 8 | q2 | ε | Z0 |

At most one row applies in any situation, so this is a DPDA.

---

## 3. Worked Example 2: An NPDA for w w^R

No marker, so the PDA must **guess** the middle with an ε-move.

| State | Input | Stack top | New state | Replace top with |
| :---: | :---: | :---: | :---: | :---: |
| q0 | a | Z0 | q0 | A Z0 |
| q0 | b | Z0 | q0 | B Z0 |
| q0 | ε | Z0 | q1 | Z0 |
| q0 | a | A | q0 | A A |
| q0 | b | A | q0 | B A |
| q0 | ε | A | q1 | A |
| q0 | a | B | q0 | A B |
| q0 | b | B | q0 | B B |
| q0 | ε | B | q1 | B |
| q1 | a | A | q1 | ε (pop) |
| q1 | b | B | q1 | ε (pop) |
| q1 | ε | Z0 | q2 | Z0 |

In `q0` both the ε-move and a push are possible: **not deterministic**.

Accepting branch on `abba`:

| Step | State | Unread input | Stack (top on left) |
| :---: | :---: | :---: | :---: |
| 0 | q0 | abba | Z0 |
| 1 | q0 | bba | A Z0 |
| 2 | q0 | ba | B A Z0 |
| 3 | q1 | ba | B A Z0 |
| 4 | q1 | a | A Z0 |
| 5 | q1 | ε | Z0 |
| 6 | q2 | ε | Z0 |

The branches that guess the middle at the wrong place get stuck and do no harm. `abab` has no accepting branch.

---

## 4. Worked Example 3: A Union That Forces a Guess

$L = \{a^ib^jc^k \mid i = j \text{ or } j = k\}$. The machine guesses at the start which equality to check.

| State | Input | Stack top | New state | Replace top with |
| :---: | :---: | :---: | :---: | :---: |
| s | ε | Z0 | p0 | Z0 |
| s | ε | Z0 | r0 | Z0 |
| p0 | a | Z0 | p0 | A Z0 |
| p0 | a | A | p0 | A A |
| p0 | b | A | p1 | ε (pop) |
| p1 | b | A | p1 | ε (pop) |
| p1 | ε | Z0 | f | Z0 |
| p0 | ε | Z0 | f | Z0 |
| f | c | Z0 | f | Z0 |
| r0 | a | Z0 | r0 | Z0 |
| r0 | b | Z0 | r1 | B Z0 |
| r1 | b | B | r1 | B B |
| r1 | c | B | r2 | ε (pop) |
| r2 | c | B | r2 | ε (pop) |
| r2 | ε | Z0 | g | Z0 |
| r0 | ε | Z0 | g | Z0 |

Accepting states are `f` and `g`. Checked on every string over $\{a,b,c\}$ up to length 8. The language is inherently ambiguous and not accepted by any DPDA.

---

## 5. Worked Example 4: A DPDA for a^n b^2n (n at least 1)

Push **two** `A`s for every `a`, pop one per `b`.

| State | Input | Stack top | New state | Replace top with |
| :---: | :---: | :---: | :---: | :---: |
| q0 | a | Z0 | q0 | A A Z0 |
| q0 | a | A | q0 | A A A |
| q0 | b | A | q1 | ε (pop) |
| q1 | b | A | q1 | ε (pop) |
| q1 | ε | Z0 | qf | Z0 |

---

## 6. Power Comparison

```mermaid
flowchart LR
    R["Regular"] --> D["DCFL (DPDA, final state)"] --> C["CFL (NPDA)"]
```

| Class | Separating example |
| :--- | :--- |
| DCFL but not regular | $\{wcw^R\}$ |
| CFL but not DCFL | $\{ww^R\}$ |

### Facts

- Every regular language has a DPDA (ignore the stack).
- DPDAs by **empty stack** accept only DCFLs with the **prefix property** (no accepted string is a proper prefix of another).
- DCFLs are closed under complement but not union or intersection.
- Every DCFL has an unambiguous grammar (so no DCFL is inherently ambiguous).
- LR(1) grammars generate exactly the DCFLs.

### Why w w^R needs nondeterminism (idea)

Whether a given position is the middle depends on input not yet read: after `0110`, the input may end (middle was position 2) or continue so that the middle lies later. A rigorous proof compares the stacks left by different inputs; the result is standard and is quoted in exams.

---

## 7. Comparison Table

| Point | DPDA | NPDA |
| :--- | :--- | :--- |
| Choices per configuration | at most one | several |
| Languages | DCFL | all CFL |
| Final state and empty stack equivalent | **no** | yes |
| Parsing time | linear | exponential if simulated by backtracking |
| Use | LL and LR parsers | general grammars |

---

## 8. Common Mistakes

- Having both an ε-move and an input move for the same state and top, and calling it deterministic.
- Claiming every NPDA can be converted to a DPDA. It cannot.
- Forgetting that an ε-move can exist in a DPDA if no input move competes.

---

## Exam notes

**Memorise**

- Two determinism conditions.
- $ww^R$ versus $wcw^R$.

**Likely questions**

1. Are DPDA and NPDA equivalent?
   - No.
2. Is $\{a^nb^n\}$ a DCFL?
   - Yes.
3. Is the complement of a DCFL a DCFL?
   - Yes.
