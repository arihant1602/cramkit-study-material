---
title: "SLR Parsing Items and Tables"
summary: "LR(0) items, the augmented grammar, closure and goto, the canonical collection and construction of the SLR parsing table."
---

# SLR Parsing Items and Tables

**SLR(1)** is the simplest practical LR method. It is a **shift reduce** parser driven by a table built from **LR(0) items** and **FOLLOW** sets.

---

## 1. LR(0) Items

An item is a production with a dot: $A \to \alpha \bullet \beta$. The part before the dot has been seen; the part after is expected.

$A \to XY$ gives $A \to \bullet XY$, $A \to X \bullet Y$, $A \to XY \bullet$. The rule $A \to \varepsilon$ gives only $A \to \bullet$.

### Augmented grammar

Add $S' \to S$. Reducing by it means **accept**.

---

## 2. Closure and Goto

**CLOSURE(I):** if $A \to \alpha \bullet B \beta$ is in $I$, add $B \to \bullet\gamma$ for every production of $B$. Repeat until nothing changes.

**GOTO(I, X):** take items of $I$ with the dot before $X$, move the dot over $X$, and take the closure.

**Canonical collection:** start with $I_0 = CLOSURE(\{S' \to \bullet S\})$ and apply GOTO for every symbol until no new set appears. This is a DFA that recognises **viable prefixes**.

---

## 3. Table Construction

For state $I_i$:

| Item in $I_i$ | Entry |
| :--- | :--- |
| $A \to \alpha \bullet a \beta$ with $GOTO(I_i, a) = I_j$ | $ACTION[i, a]$ = shift $j$ (`sj`) |
| $A \to \alpha \bullet$, $A \ne S'$ | $ACTION[i, a]$ = reduce $A \to \alpha$ for **all $a \in FOLLOW(A)$** (`rk`) |
| $S' \to S \bullet$ | accept, on the end marker |
| $GOTO(I_i, A) = I_j$ | $GOTO[i, A] = j$ |

Any multiply defined entry means the grammar is **not SLR(1)**.

---

## 4. Worked Example 1: S -> CC

```text
1. S → C C
2. C → c C
3. C → d
```

FIRST and FOLLOW:

| Non-terminal | FIRST | FOLLOW |
| :---: | :---: | :---: |
| S | { c, d } | { $ } |
| C | { c, d } | { c, d, $ } |

Canonical collection:

| State | Items | GOTO |
| :---: | :---: | :---: |
| I0 | S' → • S; S → • C C; C → • c C; C → • d | S → I1, C → I2, c → I3, d → I4 |
| I1 | S' → S • | none |
| I2 | S → C • C; C → • c C; C → • d | C → I5, c → I3, d → I4 |
| I3 | C → c • C; C → • c C; C → • d | C → I6, c → I3, d → I4 |
| I4 | C → d • | none |
| I5 | S → C C • | none |
| I6 | C → c C • | none |

The DFA of item sets:

```mermaid
flowchart LR
    I0["I0"]
    I1["I1"]
    I2["I2"]
    I3["I3"]
    I4["I4"]
    I5["I5"]
    I6["I6"]
    I0 -->|"S"| I1
    I0 -->|"C"| I2
    I0 -->|"c"| I3
    I0 -->|"d"| I4
    I2 -->|"C"| I5
    I2 -->|"c"| I3
    I2 -->|"d"| I4
    I3 -->|"C"| I6
    I3 -->|"c"| I3
    I3 -->|"d"| I4
```

Parsing table:

| State | c | d | $ | S | C |
| :---: | :---: | :---: | :---: | :---: | :---: |
| 0 | s3 | s4 |  | 1 | 2 |
| 1 |  |  | acc |  |  |
| 2 | s3 | s4 |  |  | 5 |
| 3 | s3 | s4 |  |  | 6 |
| 4 | r3 | r3 | r3 |  |  |
| 5 |  |  | r1 |  |  |
| 6 | r2 | r2 | r2 |  |  |

---

## 5. Worked Example 2: The Expression Grammar

```text
1. E → E + T
2. E → T
3. T → T * F
4. T → F
5. F → ( E )
6. F → id
```

| Non-terminal | FIRST | FOLLOW |
| :---: | :---: | :---: |
| E | { (, id } | { +, ), $ } |
| T | { (, id } | { +, *, ), $ } |
| F | { (, id } | { +, *, ), $ } |

There are 12 states:

| State | Items | GOTO |
| :---: | :---: | :---: |
| I0 | E' → • E; E → • E + T; E → • T; T → • T * F; T → • F; F → • ( E ); F → • id | E → I1, T → I2, F → I3, ( → I4, id → I5 |
| I1 | E' → E •; E → E • + T | + → I6 |
| I2 | E → T •; T → T • * F | * → I7 |
| I3 | T → F • | none |
| I4 | F → ( • E ); E → • E + T; E → • T; T → • T * F; T → • F; F → • ( E ); F → • id | E → I8, T → I2, F → I3, ( → I4, id → I5 |
| I5 | F → id • | none |
| I6 | E → E + • T; T → • T * F; T → • F; F → • ( E ); F → • id | T → I9, F → I3, ( → I4, id → I5 |
| I7 | T → T * • F; F → • ( E ); F → • id | F → I10, ( → I4, id → I5 |
| I8 | F → ( E • ); E → E • + T | ) → I11, + → I6 |
| I9 | E → E + T •; T → T • * F | * → I7 |
| I10 | T → T * F • | none |
| I11 | F → ( E ) • | none |

Parsing table (`sj` = shift and go to $j$, `rk` = reduce by production $k$):

| State | + | * | ( | ) | id | $ | E | T | F |
| :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| 0 |  |  | s4 |  | s5 |  | 1 | 2 | 3 |
| 1 | s6 |  |  |  |  | acc |  |  |  |
| 2 | r2 | s7 |  | r2 |  | r2 |  |  |  |
| 3 | r4 | r4 |  | r4 |  | r4 |  |  |  |
| 4 |  |  | s4 |  | s5 |  | 8 | 2 | 3 |
| 5 | r6 | r6 |  | r6 |  | r6 |  |  |  |
| 6 |  |  | s4 |  | s5 |  |  | 9 | 3 |
| 7 |  |  | s4 |  | s5 |  |  |  | 10 |
| 8 | s6 |  |  | s11 |  |  |  |  |  |
| 9 | r1 | s7 |  | r1 |  | r1 |  |  |  |
| 10 | r3 | r3 |  | r3 |  | r3 |  |  |  |
| 11 | r5 | r5 |  | r5 |  | r5 |  |  |  |

No conflicts, so the grammar is **SLR(1)**.

### Two entries explained

- State 2 contains $E \to T\bullet$ and $T \to T \bullet * F$. On `*` it shifts. On `+`, `)`, `$` (that is $FOLLOW(E)$) it reduces. FOLLOW removes the conflict.
- State 1 contains $E' \to E\bullet$ and $E \to E \bullet + T$: accept on `$`, shift on `+`.

---

## 6. Program: Closure and Goto

```python
g = {"S'": [["S"]], "S": [["C", "C"]], "C": [["c", "C"], ["d"]]}

def closure(items):
    items = list(items)
    for head, body, dot in items:          # list grows while we walk it
        if dot < len(body) and body[dot] in g:
            for p in g[body[dot]]:
                item = (body[dot], tuple(p), 0)
                if item not in items:
                    items.append(item)
    return frozenset(items)

states = [closure([("S'", ("S",), 0)])]
for i, I in enumerate(states):
    for X in ["S", "C", "c", "d"]:
        moved = [(h, b, d + 1) for h, b, d in I if d < len(b) and b[d] == X]
        if moved:
            J = closure(moved)
            if J not in states:
                states.append(J)
            print(f"goto(I{i}, {X}) = I{states.index(J)}")
print("states:", len(states))
```

```text
goto(I0, S) = I1
goto(I0, C) = I2
goto(I0, c) = I3
goto(I0, d) = I4
goto(I2, C) = I5
goto(I2, c) = I3
goto(I2, d) = I4
goto(I3, C) = I6
goto(I3, c) = I3
goto(I3, d) = I4
states: 7
```

---

## 7. Common Mistakes

- Forgetting to augment the grammar.
- Incomplete closure: a newly added item may itself need closure.
- Putting a reduce entry under every terminal (that is LR(0), not SLR).
- Using FIRST instead of FOLLOW for reductions.
- Numbering productions inconsistently with the `rk` entries.

---

## Exam notes

**Memorise**

- Item, closure, goto, the four table rules.

**Likely questions**

1. Difference between LR(0) and SLR(1)?
   - LR(0) reduces on every terminal; SLR reduces only on FOLLOW.
2. Why augment?
   - To give a single, clear accept condition.
3. What is a viable prefix?
   - A prefix of a right sentential form that does not extend past the handle.
