---
title: "FIRST and FOLLOW"
summary: "Rules for computing FIRST and FOLLOW sets, the fixed point method and three fully worked grammars."
---

# FIRST and FOLLOW

These two sets tell a parser **which production to choose** from one symbol of lookahead.

- $FIRST(\alpha)$: terminals that can **begin** a string derived from $\alpha$, plus $\varepsilon$ if $\alpha$ can vanish.
- $FOLLOW(A)$: terminals that can appear **immediately after** $A$ in some sentential form, plus the end marker `$`.

`$` marks the end of input.

---

## 1. Rules for FIRST

1. If $a$ is a terminal, $FIRST(a) = \{a\}$.
2. If $X \to \varepsilon$, add $\varepsilon$ to $FIRST(X)$.
3. For $X \to Y_1 Y_2 \dots Y_k$:
   - add $FIRST(Y_1) - \{\varepsilon\}$;
   - if $\varepsilon \in FIRST(Y_1)$, add $FIRST(Y_2) - \{\varepsilon\}$, and continue;
   - add $\varepsilon$ only if **all** $Y_i$ can derive $\varepsilon$.

## 2. Rules for FOLLOW

1. Put `$` in $FOLLOW(S)$.
2. For $A \to \alpha B \beta$, add $FIRST(\beta) - \{\varepsilon\}$ to $FOLLOW(B)$.
3. For $A \to \alpha B$, or $A \to \alpha B \beta$ with $\varepsilon \in FIRST(\beta)$, add $FOLLOW(A)$ to $FOLLOW(B)$.

**Never** put $\varepsilon$ in a FOLLOW set.

Repeat all rules until no set changes (a **fixed point**).

---

## 3. Worked Example 1: Expression Grammar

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

**How to get them**

- $FIRST(F) = \{(, id\}$ directly. $T$ begins with $F$, and $E$ with $T$.
- $FOLLOW(E)$: `$` as start symbol, and `)` from $F \to (E)$.
- $FOLLOW(E') = FOLLOW(E)$, since $E'$ ends an $E$ production.
- $FOLLOW(T)$: `+` from $FIRST(E')$; and because $E'$ can vanish, all of $FOLLOW(E)$.
- $FOLLOW(F)$: `*` from $FIRST(T')$, plus $FOLLOW(T)$ since $T'$ can vanish.

---

## 4. Worked Example 2: Nullable Variables in a Row

```text
S -> A B C
A -> a | ε
B -> b | ε
C -> c | d
```

| Non-terminal | FIRST | FOLLOW |
| :---: | :---: | :---: |
| S | { a, b, c, d } | { $ } |
| A | { a, ε } | { b, c, d } |
| B | { b, ε } | { c, d } |
| C | { c, d } | { $ } |

- $FIRST(S)$ includes `b` because $A$ can vanish, and `c`, `d` because $A$ and $B$ both can.
- $FIRST(S)$ has no $\varepsilon$ because $C$ cannot vanish.

---

## 5. Worked Example 3: Longer Chain

```text
S -> a B D h
B -> c C
C -> b C | ε
D -> E F
E -> g | ε
F -> f | ε
```

| Non-terminal | FIRST | FOLLOW |
| :---: | :---: | :---: |
| S | { a } | { $ } |
| B | { c } | { h, g, f } |
| C | { b, ε } | { h, g, f } |
| D | { g, f, ε } | { h } |
| E | { g, ε } | { h, f } |
| F | { f, ε } | { h } |

- $FOLLOW(B) = FIRST(Dh)$, which is `g`, `f` (if $E$ vanishes) and `h` (if $D$ vanishes).
- $FOLLOW(E) = FIRST(F) - \{\varepsilon\}$ plus $FOLLOW(D)$.

---

## 6. Program

```python
g = {"E": [["T", "X"]], "X": [["+", "T", "X"], []],
     "T": [["F", "Y"]], "Y": [["*", "F", "Y"], []],
     "F": [["(", "E", ")"], ["id"]]}
first = {A: set() for A in g}
follow = {A: set() for A in g}
follow["E"].add("$")

def first_of(seq):
    out = set()
    for s in seq:
        f = first[s] if s in g else {s}
        out |= f - {""}
        if "" not in f:
            return out
    return out | {""}

changed = True
while changed:
    before = str(first) + str(follow)
    for A, prods in g.items():
        for p in prods:
            first[A] |= first_of(p)
            for i, B in enumerate(p):
                if B in g:
                    rest = first_of(p[i + 1:])
                    follow[B] |= rest - {""}
                    if "" in rest:
                        follow[B] |= follow[A]
    changed = before != str(first) + str(follow)

for A in g:
    print(A, sorted(x or "eps" for x in first[A]), sorted(follow[A]))
```

Here `X` stands for $E'$ and `Y` for $T'$.

```text
E ['(', 'id'] ['$', ')']
X ['+', 'eps'] ['$', ')']
T ['(', 'id'] ['$', ')', '+']
Y ['*', 'eps'] ['$', ')', '+']
F ['(', 'id'] ['$', ')', '*', '+']
```

---

## 7. Common Mistakes

- Putting $\varepsilon$ into FOLLOW.
- Stopping at the first symbol even though it is nullable.
- Forgetting `$` in the FOLLOW of the start symbol.
- Adding $FOLLOW(B)$ to $FOLLOW(A)$ for $A \to \alpha B$: the direction is **from the left side to $B$**.
- Missing occurrences of a variable: scan **every right side**.

---

## Exam notes

**Memorise**

- The three FIRST rules and three FOLLOW rules.

**Likely questions**

1. $FIRST$ of $AB$ where $A \to a \mid \varepsilon$, $B \to b$?
   - $\{a, b\}$.
2. Where are FIRST and FOLLOW used?
   - LL(1) tables (both) and SLR reduce entries (FOLLOW).
3. Can FOLLOW of a reachable variable be empty?
   - Not if the variable can take part in a derivation of a terminal string: something follows it, at least `$`.
