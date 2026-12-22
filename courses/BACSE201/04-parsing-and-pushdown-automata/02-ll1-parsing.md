---
title: "LL(1) Parsing"
summary: "The LL(1) condition, construction of the predictive parsing table from FIRST and FOLLOW, and table driven parse traces including errors and conflicts."
---

# LL(1) Parsing

A **predictive** parser chooses a production by looking at the variable on top of the stack and **one** input token. It never backtracks.

---

## 1. LL(1) Condition

For every pair of alternatives $A \to \alpha \mid \beta$:

1. $FIRST(\alpha) \cap FIRST(\beta) = \varnothing$.
2. At most one of $\alpha$, $\beta$ can derive $\varepsilon$.
3. If $\beta \Rightarrow^* \varepsilon$ then $FIRST(\alpha) \cap FOLLOW(A) = \varnothing$.

A left recursive or ambiguous grammar is never LL(1).

---

## 2. Table Construction

For each production $A \to \alpha$:

- for each terminal $a$ in $FIRST(\alpha)$, add $A \to \alpha$ to $M[A, a]$;
- if $\varepsilon \in FIRST(\alpha)$, add $A \to \alpha$ to $M[A, b]$ for each $b$ in $FOLLOW(A)$ (including `$`).

Empty cells are errors. A cell with two entries means the grammar is **not** LL(1).

---

## 3. Parsing Algorithm

```mermaid
flowchart TD
    A["Push end marker then start symbol"] --> B{"Top of stack X"}
    B -->|"X is end marker and input is end marker"| C["Accept"]
    B -->|"X is a terminal"| D["Match input and pop, else error"]
    B -->|"X is a variable"| E["Look up M of X and token: pop X, push body in reverse"]
    D --> B
    E --> B
```

---

## 4. Worked Example 1: Expression Grammar

```text
E  -> T E'
E' -> + T E' | ε
T  -> F T'
T' -> * F T' | ε
F  -> ( E ) | id
```

| Non-terminal | FIRST | FOLLOW |
| :---: | :---: | :---: |
| E | { (, id } | { ), $ } |
| E' | { +, ε } | { ), $ } |
| T | { (, id } | { +, ), $ } |
| T' | { *, ε } | { +, ), $ } |
| F | { (, id } | { +, *, ), $ } |

**Parsing table**

|  | + | * | ( | ) | id | $ |
| :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| **E** |  |  | E → T E' |  | E → T E' |  |
| **E'** | E' → + T E' |  |  | E' → ε |  | E' → ε |
| **T** |  |  | T → F T' |  | T → F T' |  |
| **T'** | T' → ε | T' → * F T' |  | T' → ε |  | T' → ε |
| **F** |  |  | F → ( E ) |  | F → id |  |

No cell has two entries, so the grammar **is LL(1)**.

### Trace for id + id * id

| Step | Stack (top on left) | Input | Action |
| :---: | :---: | :---: | :---: |
| 1 | E $ | id + id * id $ | E → T E' |
| 2 | T E' $ | id + id * id $ | T → F T' |
| 3 | F T' E' $ | id + id * id $ | F → id |
| 4 | id T' E' $ | id + id * id $ | match id |
| 5 | T' E' $ | + id * id $ | T' → ε |
| 6 | E' $ | + id * id $ | E' → + T E' |
| 7 | + T E' $ | + id * id $ | match + |
| 8 | T E' $ | id * id $ | T → F T' |
| 9 | F T' E' $ | id * id $ | F → id |
| 10 | id T' E' $ | id * id $ | match id |
| 11 | T' E' $ | * id $ | T' → * F T' |
| 12 | * F T' E' $ | * id $ | match * |
| 13 | F T' E' $ | id $ | F → id |
| 14 | id T' E' $ | id $ | match id |
| 15 | T' E' $ | $ | T' → ε |
| 16 | E' $ | $ | E' → ε |
| 17 | $ | $ | accept |

The productions applied, in order, form the leftmost derivation.

### Trace for a wrong input id + * id

| Step | Stack (top on left) | Input | Action |
| :---: | :---: | :---: | :---: |
| 1 | E $ | id + * id $ | E → T E' |
| 2 | T E' $ | id + * id $ | T → F T' |
| 3 | F T' E' $ | id + * id $ | F → id |
| 4 | id T' E' $ | id + * id $ | match id |
| 5 | T' E' $ | + * id $ | T' → ε |
| 6 | E' $ | + * id $ | E' → + T E' |
| 7 | + T E' $ | + * id $ | match + |
| 8 | T E' $ | * id $ | error: M[T, *] is empty |

---

## 5. Worked Example 2: Nested Lists

```text
S -> ( L ) | a
L -> S R
R -> , S R | ε
```

| Non-terminal | FIRST | FOLLOW |
| :---: | :---: | :---: |
| S | { (, a } | { ), ,, $ } |
| L | { (, a } | { ) } |
| R | { ,, ε } | { ) } |

|  | ( | ) | a | , | $ |
| :---: | :---: | :---: | :---: | :---: | :---: |
| **S** | S → ( L ) |  | S → a |  |  |
| **L** | L → S R |  | L → S R |  |  |
| **R** |  | R → ε |  | R → , S R |  |

Parse of `(a,(a,a))`:

| Step | Stack (top on left) | Input | Action |
| :---: | :---: | :---: | :---: |
| 1 | S $ | ( a , ( a , a ) ) $ | S → ( L ) |
| 2 | ( L ) $ | ( a , ( a , a ) ) $ | match ( |
| 3 | L ) $ | a , ( a , a ) ) $ | L → S R |
| 4 | S R ) $ | a , ( a , a ) ) $ | S → a |
| 5 | a R ) $ | a , ( a , a ) ) $ | match a |
| 6 | R ) $ | , ( a , a ) ) $ | R → , S R |
| 7 | , S R ) $ | , ( a , a ) ) $ | match , |
| 8 | S R ) $ | ( a , a ) ) $ | S → ( L ) |
| 9 | ( L ) R ) $ | ( a , a ) ) $ | match ( |
| 10 | L ) R ) $ | a , a ) ) $ | L → S R |
| 11 | S R ) R ) $ | a , a ) ) $ | S → a |
| 12 | a R ) R ) $ | a , a ) ) $ | match a |
| 13 | R ) R ) $ | , a ) ) $ | R → , S R |
| 14 | , S R ) R ) $ | , a ) ) $ | match , |
| 15 | S R ) R ) $ | a ) ) $ | S → a |
| 16 | a R ) R ) $ | a ) ) $ | match a |
| 17 | R ) R ) $ | ) ) $ | R → ε |
| 18 | ) R ) $ | ) ) $ | match ) |
| 19 | R ) $ | ) $ | R → ε |
| 20 | ) $ | ) $ | match ) |
| 21 | $ | $ | accept |

---

## 6. Worked Example 3: A Grammar That Is Not LL(1)

Left factored dangling else:

```text
S  -> i E t S S' | a
S' -> e S | ε
E  -> b
```

| Non-terminal | FIRST | FOLLOW |
| :---: | :---: | :---: |
| S | { i, a } | { e, $ } |
| S' | { e, ε } | { e, $ } |
| E | { b } | { t } |

|  | i | t | a | e | b | $ |
| :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| **S** | S → i E t S S' |  | S → a |  |  |  |
| **S'** |  |  |  | S' → e S ; S' → ε |  | S' → ε |
| **E** |  |  |  |  | E → b |  |

$M[S', e]$ has two entries because $e \in FIRST(eS)$ and $e \in FOLLOW(S')$. Choosing $S' \to eS$ resolves it in favour of the nearest `if`, but the grammar itself is not LL(1).

---

## 7. Program: Table Driven Parser

```python
M = {("E", "id"): "T X", ("E", "("): "T X",
     ("X", "+"): "+ T X", ("X", ")"): "", ("X", "$"): "",
     ("T", "id"): "F Y", ("T", "("): "F Y",
     ("Y", "+"): "", ("Y", "*"): "* F Y", ("Y", ")"): "", ("Y", "$"): "",
     ("F", "id"): "id", ("F", "("): "( E )"}

def parse(tokens):
    tokens = tokens + ["$"]
    stack, i, used = ["$", "E"], 0, []
    while stack:
        top = stack.pop()
        look = tokens[i]
        if top in "EXTYF" and top != "":
            if (top, look) not in M:
                return False, used
            body = M[(top, look)].split()
            used.append(f"{top}->{' '.join(body) or 'eps'}")
            stack.extend(reversed(body))
        elif top == look:
            i += 1
        else:
            return False, used
    return i == len(tokens), used

ok, steps = parse("id * id".split())
print(ok)
print("; ".join(steps))
print(parse("id id".split())[0])
```

Here `X` is $E'$ and `Y` is $T'$.

```text
True
E->T X; T->F Y; F->id; Y->* F Y; F->id; Y->eps; X->eps
False
```

---

## 8. Error Recovery

Panic mode: put `synch` in $M[A, a]$ for $a \in FOLLOW(A)$. On an empty cell skip the token; on `synch` pop $A$.

---

## 9. Common Mistakes

- Pushing the body in the written order. Push it **reversed**, so the first symbol ends on top.
- Putting $\varepsilon$ as a table column.
- Filling ε productions by FIRST instead of FOLLOW.
- Not left factoring or removing left recursion first.
- Claiming LL(1) without checking for multiple entries.

---

## Exam notes

**Memorise**

- Table construction rules and the three conditions.

**Likely questions**

1. Is a left recursive grammar LL(1)?
   - No.
2. Time to parse $n$ tokens?
   - $O(n)$.
3. What does the stack hold?
   - The part of the leftmost sentential form not yet matched.
4. Is $S \to aS \mid a$ LL(1)?
   - No; both begin with `a`. Factor to $S \to aS'$, $S' \to S \mid \varepsilon$.
