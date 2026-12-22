---
title: "Nondeterministic Finite Automata"
summary: "NFAs, their extended transition function, acceptance by some path, set-of-states simulation and design of compact machines for pattern languages."
---

# Nondeterministic Finite Automata

An **NFA** may have **zero, one or many** moves for the same state and symbol. It accepts a string if **at least one** sequence of choices ends in an accepting state.

Think of it as guessing correctly, or as following all choices in parallel.

---

## 1. Definition

$A = (Q, \Sigma, \delta, q_0, F)$ exactly as for a DFA except

$$\delta : Q \times \Sigma \to 2^Q$$

### Extended transition function

$$\hat\delta(q, \varepsilon) = \{q\}, \qquad \hat\delta(q, wa) = \bigcup_{p \in \hat\delta(q, w)} \delta(p, a)$$

$$L(A) = \{ w \mid \hat\delta(q_0, w) \cap F \ne \varnothing \}$$

---

## 2. DFA and NFA Compared

| Point | DFA | NFA |
| :--- | :--- | :--- |
| Moves per state and symbol | exactly one | any number, including none |
| $\delta$ returns | a state | a set of states |
| Dead state | must be shown | may be omitted |
| Design effort | more | less |
| Size for the same language | can be exponentially larger | compact |
| Simulation time | $O(\lvert w \rvert)$ | $O(\lvert w \rvert \cdot \lvert Q \rvert^2)$ |
| Languages | regular | regular |

---

## 3. Worked Example 1: Strings Ending in 01

`q0` waits, and **guesses** when the final `01` starts.

```mermaid
stateDiagram-v2
    direction LR
    [*] --> q0
    q0 --> q0 : 0, 1
    q0 --> q1 : 0
    q1 --> q2 : 1
    q2 --> [*]
```

| State | 0 | 1 |
| :---: | :---: | :---: |
| → q0 | {q0, q1} | {q0} |
| q1 | ∅ | {q2} |
| * q2 | ∅ | ∅ |

### Set simulation on 00101

| Symbol | Read so far | Set of current states |
| :---: | :---: | :---: |
| start | ε | {q0} |
| 0 | 0 | {q0, q1} |
| 0 | 00 | {q0, q1} |
| 1 | 001 | {q0, q2} |
| 0 | 0010 | {q0, q1} |
| 1 | 00101 | {q0, q2} |

The final set contains `q2`, so the string is **accepted**. A branch with no move simply dies.

---

## 4. Worked Example 2: Third Symbol From the End Is 1

```mermaid
stateDiagram-v2
    direction LR
    [*] --> s0
    s0 --> s0 : 0, 1
    s0 --> s1 : 1
    s1 --> s2 : 0, 1
    s2 --> s3 : 0, 1
    s3 --> [*]
```

| State | 0 | 1 |
| :---: | :---: | :---: |
| → s0 | {s0} | {s0, s1} |
| s1 | {s2} | {s2} |
| s2 | {s3} | {s3} |
| * s3 | ∅ | ∅ |

`s0` guesses "this 1 is third from the end"; `s1` to `s3` check that exactly two symbols follow.

The NFA has 4 states. The smallest DFA needs **8**: it must remember the last three bits. For "$n$-th from the end" the NFA has $n+1$ states and the DFA $2^n$.

---

## 5. Worked Example 3: Contains aba or bb

One branch for each pattern, both starting from the waiting state `p0`, and a final state that loops.

```mermaid
stateDiagram-v2
    direction LR
    [*] --> p0
    p0 --> p0 : a, b
    p0 --> p1 : a
    p0 --> p3 : b
    p1 --> p2 : b
    p2 --> p4 : a
    p3 --> p4 : b
    p4 --> p4 : a, b
    p4 --> [*]
```

| State | a | b |
| :---: | :---: | :---: |
| → p0 | {p0, p1} | {p0, p3} |
| p1 | ∅ | {p2} |
| p2 | {p4} | ∅ |
| p3 | ∅ | {p4} |
| * p4 | {p4} | {p4} |

This machine was checked against the definition on every string over $\{a,b\}$ up to length 11.

---

## 6. Design Recipes

| Language | NFA shape |
| :--- | :--- |
| ends with $u$ | loop on all symbols, then a chain spelling $u$ |
| starts with $u$ | chain spelling $u$, then a loop |
| contains $u$ | loop, chain, loop |
| $L_1 \cup L_2$ | branch into both machines |

---

## 7. Program: Simulate an NFA

```python
delta = {("q0", "0"): {"q0", "q1"}, ("q0", "1"): {"q0"}, ("q1", "1"): {"q2"}}

def accepts(w):
    current = {"q0"}
    for c in w:
        current = {p for q in current for p in delta.get((q, c), set())}
    return "q2" in current

for w in ["01", "00101", "0110", ""]:
    print(repr(w), accepts(w))
```

```text
'01' True
'00101' True
'0110' False
'' False
```

---

## 8. Common Mistakes

- Saying a string is rejected because **one** path fails. All paths must fail.
- Treating a missing transition as an error. It only kills that branch.
- Believing NFAs accept more languages than DFAs. They do not (see NFA to DFA conversion).
- Forgetting that a path must consume the **whole** input before acceptance counts.

---

## Exam notes

**Memorise**

- $\delta : Q \times \Sigma \to 2^Q$.
- Acceptance: $\hat\delta(q_0, w) \cap F \ne \varnothing$.
- NFA with $n$ states gives a DFA with at most $2^n$ states.

**Likely questions**

1. Is every DFA an NFA?
   - Yes, with singleton sets.
2. NFA for strings ending in `abb`?
   - States 0 to 3, loop on $a, b$ at 0, then edges $a$, $b$, $b$.
3. Why can swapping finals fail to complement an NFA?
   - A string with one accepting and one rejecting path would be accepted both before and after.
4. What is the advantage of nondeterminism here?
   - Smaller and simpler machines, not more languages.
