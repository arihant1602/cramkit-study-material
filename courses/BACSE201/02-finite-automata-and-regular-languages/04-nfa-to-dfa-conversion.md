---
title: "NFA to DFA Conversion"
summary: "The subset construction for NFAs with and without epsilon moves, fully worked tables, the equivalence proof and the exponential state bound."
---

# NFA to DFA Conversion

The **subset construction** builds a DFA whose single state stands for **the set of states the NFA could be in**.

---

## 1. The Construction

Given NFA $N = (Q_N, \Sigma, \delta_N, q_0, F_N)$:

| DFA part | Value |
| :--- | :--- |
| start | $\{q_0\}$, or $ECLOSE(q_0)$ with ε-moves |
| transition | $\delta_D(S, a) = \bigcup_{p \in S} \delta_N(p, a)$, then ECLOSE |
| accepting | every $S$ with $S \cap F_N \ne \varnothing$ |

### Lazy method (use this in exams)

1. Write the start set.
2. For each new set, compute the move on every symbol.
3. Add any set not seen before.
4. Stop when no new set appears.
5. $\varnothing$ is a real DFA state (the dead state) if it occurs.

---

## 2. Worked Example 1: Ends in 01

NFA:

| State | 0 | 1 |
| :---: | :---: | :---: |
| → q0 | {q0, q1} | {q0} |
| q1 | ∅ | {q2} |
| * q2 | ∅ | ∅ |

Construction:

| DFA state | NFA set | 0 | 1 |
| :---: | :---: | :---: | :---: |
| → A | {q0} | B = {q0, q1} | A = {q0} |
| B | {q0, q1} | B = {q0, q1} | C = {q0, q2} |
| * C | {q0, q2} | B = {q0, q1} | A = {q0} |

DFA:

```mermaid
stateDiagram-v2
    direction LR
    [*] --> A
    A --> B : 0
    A --> A : 1
    B --> B : 0
    B --> C : 1
    C --> B : 0
    C --> A : 1
    C --> [*]
```

Only 3 of the $2^3 = 8$ subsets are reachable.

---

## 3. Worked Example 2: Third From the End Is 1

NFA:

| State | 0 | 1 |
| :---: | :---: | :---: |
| → s0 | {s0} | {s0, s1} |
| s1 | {s2} | {s2} |
| s2 | {s3} | {s3} |
| * s3 | ∅ | ∅ |

| DFA state | NFA set | 0 | 1 |
| :---: | :---: | :---: | :---: |
| → A | {s0} | A = {s0} | B = {s0, s1} |
| B | {s0, s1} | C = {s0, s2} | D = {s0, s1, s2} |
| C | {s0, s2} | E = {s0, s3} | F = {s0, s1, s3} |
| D | {s0, s1, s2} | G = {s0, s2, s3} | H = {s0, s1, s2, s3} |
| * E | {s0, s3} | A = {s0} | B = {s0, s1} |
| * F | {s0, s1, s3} | C = {s0, s2} | D = {s0, s1, s2} |
| * G | {s0, s2, s3} | E = {s0, s3} | F = {s0, s1, s3} |
| * H | {s0, s1, s2, s3} | G = {s0, s2, s3} | H = {s0, s1, s2, s3} |

```mermaid
stateDiagram-v2
    direction LR
    [*] --> A
    A --> A : 0
    A --> B : 1
    B --> C : 0
    B --> D : 1
    C --> E : 0
    C --> F : 1
    D --> G : 0
    D --> H : 1
    E --> A : 0
    E --> B : 1
    F --> C : 0
    F --> D : 1
    G --> E : 0
    G --> F : 1
    H --> G : 0
    H --> H : 1
    E --> [*]
    F --> [*]
    G --> [*]
    H --> [*]
```

8 states. Every set contains `s0`, and the other three members record the last three bits.

---

## 4. Worked Example 3: With Epsilon Moves (a*b*c*)

NFA:

| State | a | b | c | ε |
| :---: | :---: | :---: | :---: | :---: |
| → q0 | {q0} | ∅ | ∅ | {q1} |
| q1 | ∅ | {q1} | ∅ | {q2} |
| * q2 | ∅ | ∅ | {q2} | ∅ |

| DFA state | NFA set | a | b | c |
| :---: | :---: | :---: | :---: | :---: |
| → * A | {q0, q1, q2} | A = {q0, q1, q2} | B = {q1, q2} | C = {q2} |
| * B | {q1, q2} | D = ∅ | B = {q1, q2} | C = {q2} |
| * C | {q2} | D = ∅ | D = ∅ | C = {q2} |
| D | ∅ | D = ∅ | D = ∅ | D = ∅ |

```mermaid
stateDiagram-v2
    direction LR
    [*] --> A
    A --> A : a
    A --> B : b
    A --> C : c
    B --> D : a
    B --> B : b
    B --> C : c
    C --> D : a, b
    C --> C : c
    D --> D : a, b, c
    A --> [*]
    B --> [*]
    C --> [*]
```

Note that $\varnothing$ appears as a state, and the start state is accepting.

---

## 5. Worked Example 4: Contains aba or bb

| DFA state | NFA set | a | b |
| :---: | :---: | :---: | :---: |
| → A | {p0} | B = {p0, p1} | C = {p0, p3} |
| B | {p0, p1} | B = {p0, p1} | D = {p0, p2, p3} |
| C | {p0, p3} | B = {p0, p1} | E = {p0, p3, p4} |
| D | {p0, p2, p3} | F = {p0, p1, p4} | E = {p0, p3, p4} |
| * E | {p0, p3, p4} | F = {p0, p1, p4} | E = {p0, p3, p4} |
| * F | {p0, p1, p4} | F = {p0, p1, p4} | G = {p0, p2, p3, p4} |
| * G | {p0, p2, p3, p4} | F = {p0, p1, p4} | E = {p0, p3, p4} |

This DFA has 7 states. All accepting ones can be merged by minimisation, since once a pattern is seen the answer stays yes.

---

## 6. Proof of Equivalence

**Claim:** $\hat\delta_D(\{q_0\}, w) = \hat\delta_N(q_0, w)$ for every $w$.

**Basis** $w = \varepsilon$: both are $\{q_0\}$.

**Step** $w = xa$: let $S = \hat\delta_N(q_0, x)$, which by the hypothesis also equals $\hat\delta_D(\{q_0\}, x)$. Then

$$\hat\delta_D(\{q_0\}, xa) = \delta_D(S, a) = \bigcup_{p \in S} \delta_N(p, a) = \hat\delta_N(q_0, xa)$$

Both machines accept exactly when this set meets $F_N$. $\blacksquare$

---

## 7. How Big Can the DFA Be?

- At most $2^n$ states for an $n$-state NFA.
- The bound is essentially reached: "$n$-th symbol from the end is 1" needs $2^n$.

**Why 8 states are necessary for n = 3:** take two different 3-bit strings. They differ at some position $i$ (from 1 to 3). Append $i - 1$ zeros. Now exactly one of them has a 1 third from the end. So the two must lead to different states. $\blacksquare$

---

## 8. Program: Subset Construction

```python
nfa = {("q0", "0"): {"q0", "q1"}, ("q0", "1"): {"q0"}, ("q1", "1"): {"q2"}}
start = frozenset({"q0"})
seen, table = [start], []
for S in seen:                      # the list grows while we walk it
    row = []
    for a in "01":
        T = frozenset(p for q in S for p in nfa.get((q, a), ()))
        row.append(sorted(T))
        if T not in seen:
            seen.append(T)
    table.append((sorted(S), row, "q2" in S))

for S, row, final in table:
    print(S, "0->", row[0], "1->", row[1], "final" if final else "")
```

```text
['q0'] 0-> ['q0', 'q1'] 1-> ['q0'] 
['q0', 'q1'] 0-> ['q0', 'q1'] 1-> ['q0', 'q2'] 
['q0', 'q2'] 0-> ['q0', 'q1'] 1-> ['q0'] final
```

---

## 9. Common Mistakes

- Listing all $2^n$ subsets when only a few are reachable (allowed, but wasteful).
- Omitting $\varnothing$, leaving the DFA incomplete.
- Forgetting closure on the **start** state.
- Marking a set accepting only if **all** members are accepting. One is enough.

---

## Exam notes

**Memorise**

- $\delta_D(S, a) = ECLOSE(\bigcup_{p \in S} \delta_N(p, a))$.
- Accepting sets: those meeting $F_N$.

**Likely questions**

1. Maximum number of DFA states from a 5-state NFA?
   - $2^5 = 32$, including $\varnothing$.
2. Is the DFA from subset construction minimal?
   - Not necessarily.
3. Why is the construction finite?
   - $Q_N$ has only finitely many subsets.
