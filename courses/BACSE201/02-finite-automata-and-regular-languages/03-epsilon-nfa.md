---
title: "NFA With Epsilon Moves"
summary: "Epsilon transitions, epsilon closure, the extended transition function, removal of epsilon moves and worked machines for concatenated patterns and signed decimals."
---

# NFA With Epsilon Moves

An **ε-NFA** may change state **without reading input**. This makes it easy to glue smaller machines together.

---

## 1. Definition

As an NFA, but

$$\delta : Q \times (\Sigma \cup \{\varepsilon\}) \to 2^Q$$

### Epsilon closure

$ECLOSE(q)$ = all states reachable from $q$ using **only** ε-arrows, including $q$ itself.

- Basis: $q \in ECLOSE(q)$.
- Step: if $p \in ECLOSE(q)$ and $r \in \delta(p, \varepsilon)$ then $r \in ECLOSE(q)$.

For a set, take the union of the closures.

### Extended transition function

$$\hat\delta(q, \varepsilon) = ECLOSE(q)$$

$$\hat\delta(q, wa) = ECLOSE\Big( \bigcup_{p \in \hat\delta(q, w)} \delta(p, a) \Big)$$

---

## 2. Worked Example 1: a*b*c*

```mermaid
stateDiagram-v2
    direction LR
    [*] --> q0
    q0 --> q0 : a
    q0 --> q1 : ε
    q1 --> q1 : b
    q1 --> q2 : ε
    q2 --> q2 : c
    q2 --> [*]
```

| State | a | b | c | ε |
| :---: | :---: | :---: | :---: | :---: |
| → q0 | {q0} | ∅ | ∅ | {q1} |
| q1 | ∅ | {q1} | ∅ | {q2} |
| * q2 | ∅ | ∅ | {q2} | ∅ |

Closures:

| State | ECLOSE |
| :---: | :---: |
| q0 | {q0, q1, q2} |
| q1 | {q1, q2} |
| q2 | {q2} |

Simulation on `aacc`:

| Symbol | Read so far | Set of current states |
| :---: | :---: | :---: |
| start | ε | {q0, q1, q2} |
| a | a | {q0, q1, q2} |
| a | aa | {q0, q1, q2} |
| c | aac | {q2} |
| c | aacc | {q2} |

The last set contains `q2`: **accepted**.

---

## 3. Removing Epsilon Moves

Build an ordinary NFA on the same states:

$$\delta'(q, a) = ECLOSE\big( \delta(ECLOSE(q), a) \big)$$

$$F' = \{ q \mid ECLOSE(q) \cap F \ne \varnothing \}$$

1. Compute every closure.
2. For each state and symbol: close, move on the symbol, close again.
3. A state is accepting if its closure contains an accepting state.

### Worked Example 2: Apply It to a*b*c*

| State | a | b | c |
| :---: | :---: | :---: | :---: |
| → * q0 | {q0, q1, q2} | {q1, q2} | {q2} |
| * q1 | ∅ | {q1, q2} | {q2} |
| * q2 | ∅ | ∅ | {q2} |

All three states become accepting, since each closure contains `q2`. The result was checked to accept the same strings up to length 8.

---

## 4. Worked Example 3: Signed Decimal Numbers

Accept strings like `+3.14`, `-.5`, `7.`: an optional sign, then digits with exactly one point and at least one digit. `d` stands for any digit.

```mermaid
stateDiagram-v2
    direction LR
    [*] --> s
    s --> i : ε, +, -
    i --> g : d
    i --> i : d
    i --> f : .
    f --> h : d
    g --> h : .
    h --> h : d
    h --> k : ε
    k --> [*]
```

| State | + | - | . | d | ε |
| :---: | :---: | :---: | :---: | :---: | :---: |
| → s | {i} | {i} | ∅ | ∅ | {i} |
| i | ∅ | ∅ | {f} | {g, i} | ∅ |
| f | ∅ | ∅ | ∅ | {h} | ∅ |
| g | ∅ | ∅ | {h} | ∅ | ∅ |
| h | ∅ | ∅ | ∅ | {h} | {k} |
| * k | ∅ | ∅ | ∅ | ∅ | ∅ |

- `s` to `i`: the sign is optional (the ε choice).
- Path `i → g → h`: digits then the point.
- Path `i → f → h`: point then at least one digit.
- `h` may loop on more digits, then `ε` to the accepting state `k`.

Checked against the pattern `[+-]?(d+\.d*|d*\.d+)` for all strings up to length 7.

---

## 5. Why Epsilon Moves Add No Power

**Theorem:** every ε-NFA has an equivalent DFA.

Do the subset construction with closures: the start state is $ECLOSE(q_0)$, and

$$\delta_D(S, a) = ECLOSE\Big(\bigcup_{p \in S} \delta_E(p, a)\Big)$$

**Proof** that $\hat\delta_D(q_D, w) = \hat\delta_E(q_0, w)$, by induction on $\lvert w \rvert$. For $\varepsilon$ both are $ECLOSE(q_0)$. For $wa$, both sides apply the same formula to the sets that are equal by the hypothesis. $\blacksquare$

---

## 6. Common Mistakes

- Leaving $q$ out of its own closure.
- Following ε only one step. The closure is **transitive**.
- Closing before the symbol but not after.
- Forgetting to update the accepting states when removing ε-moves.
- Following ε backwards. Arrows have a direction.

---

## Exam notes

**Memorise**

- Definition of ECLOSE and $\delta'(q, a) = ECLOSE(\delta(ECLOSE(q), a))$.
- ε-NFA, NFA and DFA accept the same class.

**Likely questions**

1. When does an ε-NFA accept $\varepsilon$?
   - When $ECLOSE(q_0) \cap F \ne \varnothing$.
2. Why use ε-moves?
   - Easy union, concatenation and star of machines (used to build machines from regular expressions).
3. Find ECLOSE when $p \to q \to r$ are ε-arrows.
   - $ECLOSE(p) = \{p, q, r\}$, $ECLOSE(q) = \{q, r\}$, $ECLOSE(r) = \{r\}$.
