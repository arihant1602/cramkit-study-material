---
title: "Church Turing Thesis"
summary: "The statement of the thesis, why it cannot be proved, the evidence for it, equivalent models and what it does and does not claim."
---

# Church Turing Thesis

---

## 1. Statement

> **Every function that can be computed by an effective procedure (an algorithm) can be computed by a Turing machine.**

An **effective procedure**:

- is given by a finite set of exact instructions;
- proceeds in discrete mechanical steps;
- needs no insight or guesswork;
- when it has an answer, gives it after finitely many steps.

---

## 2. Thesis, Not Theorem

It links an **informal** idea (algorithm) with a **formal** one (Turing machine). An informal idea has no definition to reason from, so the thesis **cannot be proved**. It could be refuted by exhibiting an intuitively mechanical method that no TM can carry out. None has been found.

---

## 3. History

| Year | Event |
| :---: | :--- |
| 1936 | Church proposes $\lambda$-definability as the meaning of effective computability and shows an unsolvable problem |
| 1936 | Turing independently defines his machines and shows the halting style problem unsolvable |
| 1936 to 1937 | Turing proves his machines and $\lambda$-calculus compute the same functions |

---

## 4. Evidence

### Independent models agree

| Model | Computes the same functions as a TM |
| :--- | :---: |
| $\lambda$-calculus (Church) | yes |
| general recursive functions (Gödel, Herbrand, Kleene) | yes |
| Post production systems | yes |
| unrestricted (Type 0) grammars | yes |
| register machines (RAM) | yes |
| two stack PDA | yes |
| two counter machines | yes |
| ordinary programming languages with unbounded memory | yes |

### Extensions add nothing

More tapes, more heads, two dimensional tapes and nondeterminism change speed or convenience, not what is computable.

---

## 5. Worked Example 1: A RAM on a Turing Machine

A random access machine has registers and instructions such as load, add, store and jump. A multitape TM simulates it:

| TM tape | Holds |
| :---: | :--- |
| 1 | memory as pairs (address, contents) |
| 2 | registers and program counter |
| 3 | address being looked up |

To execute `load R1, [100]`: write 100 on tape 3, scan tape 1 for the pair with that address, copy its contents to R1 on tape 2. Each instruction is a finite scan and copy, so the whole program is simulated with a polynomial slowdown.

---

## 6. Worked Example 2: Two Counters From a Stack

A stack over two symbols can be stored as a number: push symbol $b \in \{1,2\}$ is $N \to 3N + b$, and pop is $N \to (N - b)/3$ with $b = N \bmod 3$.

| Operation | N | Stack (top first) |
| :--- | :---: | :--- |
| start | 0 | empty |
| push 1 | 1 | 1 |
| push 2 | 5 | 2 1 |
| push 1 | 16 | 1 2 1 |
| pop (gives 1) | 5 | 2 1 |

The multiplications and divisions use a second counter as scratch. This is how very weak looking machines turn out to be universal.

---

## 7. What the Thesis Does and Does Not Say

| It says | It does not say |
| :--- | :--- |
| TM computability captures algorithms | a TM is **efficient** |
| Unsolvable by TM means unsolvable by any algorithm | physics can never allow other devices (that is the *physical* version, a separate claim) |
| | every mathematical function is computable |
| | anything about human minds |

### How it is used

1. **Informal proofs:** describe an algorithm in words and conclude a TM exists.
2. **Negative results:** prove no TM solves a problem and conclude no algorithm does.

> [!NOTE]
> Quantum computers can be simulated by a TM (possibly exponentially slower), so they do not break the thesis.

---

## 8. Common Mistakes

- Calling it a theorem.
- Saying it is about speed. The **extended** thesis about polynomial efficiency is a different, contested claim.
- Saying a supercomputer can solve undecidable problems.

---

## Exam notes

**Memorise**

- The statement, and why it is unprovable.
- Three pieces of evidence: many equivalent models, robustness under extensions, no counterexample.

**Likely questions**

1. State the Church Turing thesis.
   - Every effectively computable function is Turing computable.
2. Can it be disproved?
   - In principle, by a mechanical method beyond TMs.
3. Name two models equivalent to the TM.
   - $\lambda$-calculus and recursive functions.
4. What does "Turing complete" mean?
   - Able to simulate any Turing machine.
