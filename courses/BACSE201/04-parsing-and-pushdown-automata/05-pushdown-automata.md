---
title: "Pushdown Automata"
summary: "The formal definition of a PDA, instantaneous descriptions, both acceptance modes and their equivalence, design examples and the equivalence with context free grammars."
---

# Pushdown Automata

A **pushdown automaton** is a finite automaton with a **stack**. The stack gives unbounded memory, but only the top is visible. PDAs accept exactly the **context free languages**.

---

## 1. Definition

$P = (Q, \Sigma, \Gamma, \delta, q_0, Z_0, F)$

| Part | Meaning |
| :--- | :--- |
| $Q$, $\Sigma$ | states and input alphabet |
| $\Gamma$ | stack alphabet |
| $\delta : Q \times (\Sigma \cup \{\varepsilon\}) \times \Gamma \to$ finite subsets of $Q \times \Gamma^*$ | moves |
| $q_0$, $Z_0$, $F$ | start state, bottom stack symbol, accepting states |

$(p, \gamma) \in \delta(q, a, X)$: in state $q$, reading $a$ (or nothing), with $X$ on top, go to $p$ and replace $X$ by $\gamma$.

**Conventions:** the **leftmost** symbol of $\gamma$ is the new top. $\gamma = \varepsilon$ pops; $\gamma = X$ leaves the stack; $\gamma = YX$ pushes $Y$. Acceptance is by **final state** unless "empty stack" is stated.

### Instantaneous description

$(q, w, \alpha)$: state, unread input, stack. One move is written $\vdash$.

### Acceptance

$$L(P) = \{ w \mid (q_0, w, Z_0) \vdash^* (f, \varepsilon, \alpha),\; f \in F \}$$

$$N(P) = \{ w \mid (q_0, w, Z_0) \vdash^* (q, \varepsilon, \varepsilon) \}$$

---

## 2. Worked Example 1: a^n b^n (n at least 0)

Push an `A` per `a`, pop one per `b`. `q0` is accepting, which covers $\varepsilon$.

| State | Input | Stack top | New state | Replace top with |
| :---: | :---: | :---: | :---: | :---: |
| q0 | a | Z0 | q1 | A Z0 |
| q1 | a | A | q1 | A A |
| q1 | b | A | q2 | ε (pop) |
| q2 | b | A | q2 | ε (pop) |
| q2 | ε | Z0 | qf | Z0 |

```mermaid
stateDiagram-v2
    direction LR
    [*] --> q0
    q0 --> q1 : a, Z0 / AZ0
    q1 --> q1 : a, A / AA
    q1 --> q2 : b, A / ε
    q2 --> q2 : b, A / ε
    q2 --> qf : ε, Z0 / Z0
    q0 --> [*]
    qf --> [*]
```

Run on `aaabbb`:

| Step | State | Unread input | Stack (top on left) |
| :---: | :---: | :---: | :---: |
| 0 | q0 | aaabbb | Z0 |
| 1 | q1 | aabbb | A Z0 |
| 2 | q1 | abbb | A A Z0 |
| 3 | q1 | bbb | A A A Z0 |
| 4 | q2 | bb | A A Z0 |
| 5 | q2 | b | A Z0 |
| 6 | q2 | ε | Z0 |
| 7 | qf | ε | Z0 |

Checked on every string over $\{a,b\}$ up to length 10.

---

## 3. Worked Example 2: Balanced Parentheses

`P` stands for an open parenthesis on the stack.

| State | Input | Stack top | New state | Replace top with |
| :---: | :---: | :---: | :---: | :---: |
| q0 | ( | Z0 | q0 | P Z0 |
| q0 | ( | P | q0 | P P |
| q0 | ) | P | q0 | ε (pop) |
| q0 | ε | Z0 | qf | Z0 |

This PDA is **not deterministic** as written: in `q0` with $Z_0$ on top it may take the ε-move or read `(`.

---

## 4. Worked Example 3: Equal Numbers of a and b

The stack holds the **surplus**: `A`s if more `a`s so far, `B`s if more `b`s.

| State | Input | Stack top | New state | Replace top with |
| :---: | :---: | :---: | :---: | :---: |
| q | a | Z0 | q | A Z0 |
| q | b | Z0 | q | B Z0 |
| q | a | A | q | A A |
| q | b | B | q | B B |
| q | a | B | q | ε (pop) |
| q | b | A | q | ε (pop) |
| q | ε | Z0 | f | Z0 |

On `abbbaa`:

| Step | State | Unread input | Stack (top on left) |
| :---: | :---: | :---: | :---: |
| 0 | q | abbbaa | Z0 |
| 1 | q | bbbaa | A Z0 |
| 2 | q | bbaa | Z0 |
| 3 | q | baa | B Z0 |
| 4 | q | aa | B B Z0 |
| 5 | q | a | B Z0 |
| 6 | q | ε | Z0 |
| 7 | f | ε | Z0 |

---

## 5. Final State and Empty Stack Are Equivalent

**Empty stack to final state.** Add a new bottom symbol $X_0$ under $Z_0$ and a new start state. When $X_0$ appears on top, the old stack has emptied: move to a new accepting state.

**Final state to empty stack.** From each accepting state add ε-moves to a "drain" state that pops everything. Keep a new bottom symbol so that the old machine cannot empty the stack by accident and accept wrongly.

An empty stack PDA for $a^nb^n$, $n \ge 1$:

| State | Input | Stack top | New state | Replace top with |
| :---: | :---: | :---: | :---: | :---: |
| q0 | a | Z0 | q0 | A |
| q0 | a | A | q0 | A A |
| q0 | b | A | q1 | ε (pop) |
| q1 | b | A | q1 | ε (pop) |

---

## 6. CFG to PDA

One state $q$, stack symbols $V \cup T$, start stack symbol $S$, accept by **empty stack**:

- for $A \to \beta$: $\delta(q, \varepsilon, A)$ contains $(q, \beta)$ (**expand**);
- for each terminal $a$: $\delta(q, a, a) = \{(q, \varepsilon)\}$ (**match**).

The PDA simulates a **leftmost derivation**.

### Worked Example 4: S -> aSb | ab

| State | Input | Stack top | New state | Replace top with |
| :---: | :---: | :---: | :---: | :---: |
| q | ε | S | q | a S b |
| q | ε | S | q | a b |
| q | a | a | q | ε (pop) |
| q | b | b | q | ε (pop) |

Accepting run on `aaabbb`:

| Step | State | Unread input | Stack (top on left) |
| :---: | :---: | :---: | :---: |
| 0 | q | aaabbb | S |
| 1 | q | aaabbb | a S b |
| 2 | q | aabbb | S b |
| 3 | q | aabbb | a S b b |
| 4 | q | abbb | S b b |
| 5 | q | abbb | a b b b |
| 6 | q | bbb | b b b |
| 7 | q | bb | b b |
| 8 | q | b | b |
| 9 | q | ε | ε |

**Why correct:** $(q, xy, S) \vdash^* (q, y, \alpha)$ exactly when $S \Rightarrow_{lm}^* x\alpha$ (induction on moves one way, on derivation steps the other). With $y = \alpha = \varepsilon$ this gives $N(P) = L(G)$.

---

## 7. PDA to CFG

For an empty stack PDA, variable $[qXp]$ generates the input that takes the PDA from $q$ to $p$ while **popping X**.

- $S \to [q_0 Z_0 p]$ for every state $p$.
- For $(r, Y_1 \dots Y_k) \in \delta(q, a, X)$: $[qXr_k] \to a\,[rY_1r_1][r_1Y_2r_2] \dots [r_{k-1}Y_kr_k]$ for all choices of $r_1, \dots, r_k$.
- If $k = 0$: $[qXr] \to a$.

### Worked Example 5

Applied to the empty stack PDA above:

```text
S -> [q0Z0q0] | [q0Z0q1]
[q0Z0q0] -> a [q0Aq0]
[q0Z0q1] -> a [q0Aq1]
[q0Aq0] -> a [q0Aq0] [q0Aq0] | a [q0Aq1] [q1Aq0]
[q0Aq1] -> a [q0Aq0] [q0Aq1] | a [q0Aq1] [q1Aq1] | b
[q1Aq1] -> b
```

Removing useless variables:

```text
S -> [q0Z0q1]
[q0Z0q1] -> a [q0Aq1]
[q0Aq1] -> a [q0Aq1] [q1Aq1] | b
[q1Aq1] -> b
```

This generates exactly $a^nb^n$, $n \ge 1$.

---

## 8. Common Mistakes

- Not saying which acceptance mode is used.
- Accepting before the input is finished.
- Writing the pushed string bottom first.
- No move when the stack is empty: a PDA with empty stack is **stuck**.
- Mixing up stack symbols and input symbols.

---

## Exam notes

**Memorise**

- The seven-tuple, ID, two acceptance modes.
- CFG to PDA expand and match rules.

**Likely questions**

1. Which languages do PDAs accept?
   - Exactly the context free languages.
2. Can a PDA with two stacks do more?
   - Yes: it is as powerful as a Turing machine.
3. PDA with a finite stack limit?
   - Only regular languages.
4. How many states does the CFG to PDA construction need?
   - One.
