---
title: "SLR Parse Traces and Conflicts"
summary: "The LR driver algorithm with full traces, a grammar that is not SLR(1), and resolving ambiguity with precedence and associativity."
---

# SLR Parse Traces and Conflicts

---

## 1. Driver Algorithm

The stack holds **states**. With top state $s$ and next token $a$:

| $ACTION[s, a]$ | What to do |
| :--- | :--- |
| shift $j$ | push $j$, advance input |
| reduce $A \to \beta$ | pop $\lvert \beta \rvert$ states; with $t$ now on top push $GOTO[t, A]$ |
| accept | stop with success |
| blank | syntax error |

A reduction by $A \to \varepsilon$ pops nothing.

The expression grammar used here (productions numbered):

```text
1. E → E + T
2. E → T
3. T → T * F
4. T → F
5. F → ( E )
6. F → id
```

Its table is in the previous topic; the traces below follow it.

---

## 2. Worked Example 1: id + id * id

| Step | State stack | Symbols | Input | Action |
| :---: | :---: | :---: | :---: | :---: |
| 1 | 0 |   | id + id * id $ | shift 5 |
| 2 | 0 5 | id | + id * id $ | reduce by F → id |
| 3 | 0 3 | F | + id * id $ | reduce by T → F |
| 4 | 0 2 | T | + id * id $ | reduce by E → T |
| 5 | 0 1 | E | + id * id $ | shift 6 |
| 6 | 0 1 6 | E + | id * id $ | shift 5 |
| 7 | 0 1 6 5 | E + id | * id $ | reduce by F → id |
| 8 | 0 1 6 3 | E + F | * id $ | reduce by T → F |
| 9 | 0 1 6 9 | E + T | * id $ | shift 7 |
| 10 | 0 1 6 9 7 | E + T * | id $ | shift 5 |
| 11 | 0 1 6 9 7 5 | E + T * id | $ | reduce by F → id |
| 12 | 0 1 6 9 7 10 | E + T * F | $ | reduce by T → T * F |
| 13 | 0 1 6 9 | E + T | $ | reduce by E → E + T |
| 14 | 0 1 | E | $ | accept |

Read the reductions from bottom to top: that is the rightmost derivation. `*` is reduced before `+`, giving the correct precedence.

---

## 3. Worked Example 2: ( id + id ) * id

| Step | State stack | Symbols | Input | Action |
| :---: | :---: | :---: | :---: | :---: |
| 1 | 0 |   | ( id + id ) * id $ | shift 4 |
| 2 | 0 4 | ( | id + id ) * id $ | shift 5 |
| 3 | 0 4 5 | ( id | + id ) * id $ | reduce by F → id |
| 4 | 0 4 3 | ( F | + id ) * id $ | reduce by T → F |
| 5 | 0 4 2 | ( T | + id ) * id $ | reduce by E → T |
| 6 | 0 4 8 | ( E | + id ) * id $ | shift 6 |
| 7 | 0 4 8 6 | ( E + | id ) * id $ | shift 5 |
| 8 | 0 4 8 6 5 | ( E + id | ) * id $ | reduce by F → id |
| 9 | 0 4 8 6 3 | ( E + F | ) * id $ | reduce by T → F |
| 10 | 0 4 8 6 9 | ( E + T | ) * id $ | reduce by E → E + T |
| 11 | 0 4 8 | ( E | ) * id $ | shift 11 |
| 12 | 0 4 8 11 | ( E ) | * id $ | reduce by F → ( E ) |
| 13 | 0 3 | F | * id $ | reduce by T → F |
| 14 | 0 2 | T | * id $ | shift 7 |
| 15 | 0 2 7 | T * | id $ | shift 5 |
| 16 | 0 2 7 5 | T * id | $ | reduce by F → id |
| 17 | 0 2 7 10 | T * F | $ | reduce by T → T * F |
| 18 | 0 2 | T | $ | reduce by E → T |
| 19 | 0 1 | E | $ | accept |

---

## 4. Worked Example 3: A Syntax Error

Input `id + )`:

| Step | State stack | Symbols | Input | Action |
| :---: | :---: | :---: | :---: | :---: |
| 1 | 0 |   | id + ) $ | shift 5 |
| 2 | 0 5 | id | + ) $ | reduce by F → id |
| 3 | 0 3 | F | + ) $ | reduce by T → F |
| 4 | 0 2 | T | + ) $ | reduce by E → T |
| 5 | 0 1 | E | + ) $ | shift 6 |
| 6 | 0 1 6 | E + | ) $ | error |

The blank entry is reached as soon as `)` cannot continue any valid prefix.

---

## 5. A Grammar That Is Not SLR(1)

```text
1. S → L = R
2. S → R
3. L → * R
4. L → id
5. R → L
```

This describes assignments through pointers. It is **unambiguous**.

| Non-terminal | FIRST | FOLLOW |
| :---: | :---: | :---: |
| S | { *, id } | { $ } |
| L | { *, id } | { =, $ } |
| R | { *, id } | { =, $ } |

| State | Items | GOTO |
| :---: | :---: | :---: |
| I0 | S' → • S; S → • L = R; S → • R; L → • * R; L → • id; R → • L | S → I1, L → I2, R → I3, * → I4, id → I5 |
| I1 | S' → S • | none |
| I2 | S → L • = R; R → L • | = → I6 |
| I3 | S → R • | none |
| I4 | L → * • R; R → • L; L → • * R; L → • id | R → I7, L → I8, * → I4, id → I5 |
| I5 | L → id • | none |
| I6 | S → L = • R; R → • L; L → • * R; L → • id | R → I9, L → I8, * → I4, id → I5 |
| I7 | L → * R • | none |
| I8 | R → L • | none |
| I9 | S → L = R • | none |

In state 2 on symbol `=` there are two actions: **s6 and r5** (shift/reduce).

- $S \to L \bullet = R$ wants to shift `=`.
- $R \to L \bullet$ reduces on $FOLLOW(R)$, which contains `=`.

`=` follows $R$ only in forms starting with `*R`, never here. SLR's FOLLOW is too coarse. **Canonical LR(1)** and **LALR(1)** carry precise lookaheads and have no conflict.

```mermaid
flowchart LR
    A["LR(0)"] --> B["SLR(1)"] --> C["LALR(1)"] --> D["LR(1)"]
```

Each class is properly contained in the next.

---

## 6. Ambiguous Grammar With Precedence

```text
1. E → E + E
2. E → E * E
3. E → id
```

The SLR construction gives these conflicts:

| State | Symbol | Actions |
| :---: | :---: | :---: |
| 5 | * | r1, s4 |
| 5 | + | r1, s3 |
| 6 | * | r2, s4 |
| 6 | + | r2, s3 |

Resolve each using the usual rules: `*` binds tighter than `+`, both left associative.

- After `E + E`, on `+` reduce (left associativity); on `*` shift.
- After `E * E`, on `+` or `*` reduce.

Resolved table:

| State | + | * | id | $ | E |
| :---: | :---: | :---: | :---: | :---: | :---: |
| 0 |  |  | s2 |  | 1 |
| 1 | s3 | s4 |  | acc |  |
| 2 | r3 | r3 |  | r3 |  |
| 3 |  |  | s2 |  | 5 |
| 4 |  |  | s2 |  | 6 |
| 5 | r1 | s4 |  | r1 |  |
| 6 | r2 | r2 |  | r2 |  |

| Step | State stack | Symbols | Input | Action |
| :---: | :---: | :---: | :---: | :---: |
| 1 | 0 |   | id + id * id $ | shift 2 |
| 2 | 0 2 | id | + id * id $ | reduce by E → id |
| 3 | 0 1 | E | + id * id $ | shift 3 |
| 4 | 0 1 3 | E + | id * id $ | shift 2 |
| 5 | 0 1 3 2 | E + id | * id $ | reduce by E → id |
| 6 | 0 1 3 5 | E + E | * id $ | shift 4 |
| 7 | 0 1 3 5 4 | E + E * | id $ | shift 2 |
| 8 | 0 1 3 5 4 2 | E + E * id | $ | reduce by E → id |
| 9 | 0 1 3 5 4 6 | E + E * E | $ | reduce by E → E * E |
| 10 | 0 1 3 5 | E + E | $ | reduce by E → E + E |
| 11 | 0 1 | E | $ | accept |

The table is smaller than for the unambiguous grammar, and there are no chain reductions such as $E \to T \to F$. YACC does exactly this with `%left`.

---

## 7. Common Mistakes

- Popping as many states as there are **characters** instead of symbols in the body.
- Forgetting the GOTO after a reduction.
- Saying a conflict proves the grammar is ambiguous. Section 5 is a counterexample.
- Reading `r2` as "go to state 2". It means reduce by production 2.

---

## Exam notes

**Memorise**

- Shift, reduce, accept, error behaviour.
- Two conflict types.

**Likely questions**

1. Can an ambiguous grammar be SLR(1)?
   - No. It must have a conflict.
2. What is a reduce/reduce conflict?
   - Two different complete items apply on the same lookahead.
3. How does YACC resolve conflicts by default?
   - Shift over reduce; for reduce/reduce, the production listed first.
