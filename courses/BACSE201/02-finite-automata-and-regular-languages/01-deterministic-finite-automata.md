---
title: "Deterministic Finite Automata"
summary: "The formal definition of a DFA, the extended transition function, design by deciding what each state remembers, the product construction and correctness proofs."
---

# Deterministic Finite Automata

A **DFA** reads its input once, left to right, and keeps only a **state** from a fixed finite set. At the end, the state says yes or no.

---

## 1. Definition

$A = (Q, \Sigma, \delta, q_0, F)$

| Part | Meaning |
| :--- | :--- |
| $Q$ | finite set of states |
| $\Sigma$ | input alphabet |
| $\delta : Q \times \Sigma \to Q$ | transition function, **total** and single valued |
| $q_0 \in Q$ | start state |
| $F \subseteq Q$ | accepting (final) states |

### Extended transition function

$$\hat\delta(q, \varepsilon) = q, \qquad \hat\delta(q, wa) = \delta(\hat\delta(q, w), a)$$

$$L(A) = \{ w \in \Sigma^* \mid \hat\delta(q_0, w) \in F \}$$

A language is **regular** if some DFA accepts it.

**Conventions in these notes:** `→` marks the start state, `*` an accepting state. In diagrams an arrow to the end marker means the state is accepting.

---

## 2. Design Method

1. Ask: **what must I remember** about the input read so far?
2. Make one state for each possible answer. There must be finitely many.
3. For each state and symbol, decide the new answer.
4. Mark the start (the answer for $\varepsilon$) and the accepting answers.
5. Test short strings, including $\varepsilon$.

---

## 3. Worked Example 1: Strings Ending in 01

Remember the longest suffix read that is a prefix of `01`: nothing (`q0`), `0` (`q1`), `01` (`q2`).

```mermaid
stateDiagram-v2
    direction LR
    [*] --> q0
    q0 --> q1 : 0
    q0 --> q0 : 1
    q1 --> q1 : 0
    q1 --> q2 : 1
    q2 --> q1 : 0
    q2 --> q0 : 1
    q2 --> [*]
```

| State | 0 | 1 |
| :---: | :---: | :---: |
| → q0 | q1 | q0 |
| q1 | q1 | q2 |
| * q2 | q1 | q0 |

Runs:

| Input | State path | Result |
| :---: | :---: | :---: |
| 1101 | q0 → q0 → q0 → q1 → q2 | accept |
| 0110 | q0 → q1 → q2 → q0 → q1 | reject |
| 01 | q0 → q1 → q2 | accept |
| 10100 | q0 → q0 → q1 → q2 → q1 → q1 | reject |

---

## 4. Worked Example 2: Binary Numbers Divisible by 3

Read the number most significant bit first. Appending bit $b$ to value $v$ gives $2v + b$. So only $v \bmod 3$ matters:

$$r' = (2r + b) \bmod 3$$

```mermaid
stateDiagram-v2
    direction LR
    [*] --> r0
    r0 --> r0 : 0
    r0 --> r1 : 1
    r1 --> r2 : 0
    r1 --> r0 : 1
    r2 --> r1 : 0
    r2 --> r2 : 1
    r0 --> [*]
```

| State | 0 | 1 |
| :---: | :---: | :---: |
| → * r0 | r0 | r1 |
| r1 | r2 | r0 |
| r2 | r1 | r2 |

Reading `1101` (thirteen):

| Prefix read | Value | State |
| :---: | :---: | :---: |
| ε | 0 | r0 |
| 1 | 1 | r1 |
| 11 | 3 | r0 |
| 110 | 6 | r0 |
| 1101 | 13 | r1 |

Thirteen leaves remainder 1, so it is rejected. This machine accepts $\varepsilon$ (value taken as 0); add a fresh start state if the empty string must be rejected.

The same method gives divisibility by $m$: $m$ states and $\delta(r, b) = (2r + b) \bmod m$.

---

## 5. Worked Example 3: No Two Consecutive 1s

States: `A` (safe, last symbol not 1), `B` (safe, last symbol 1), `D` (seen `11`).

```mermaid
stateDiagram-v2
    direction LR
    [*] --> A
    A --> A : 0
    A --> B : 1
    B --> A : 0
    B --> D : 1
    D --> D : 0, 1
    A --> [*]
    B --> [*]
```

| State | 0 | 1 |
| :---: | :---: | :---: |
| → * A | A | B |
| * B | A | D |
| D | D | D |

`D` is a **dead state** (trap): once entered it is never left. A DFA must still define its transitions.

**Complement:** swapping accepting and non-accepting states of a **complete** DFA gives the complement. Here that accepts strings that contain `11`.

---

## 6. Worked Example 4: Product Construction

Language: even number of `a` **and** odd number of `b`.

Run two parity machines side by side. A state is a pair: first letter = parity of `a`, second = parity of `b` (E even, O odd).

```mermaid
stateDiagram-v2
    direction LR
    [*] --> EE
    EE --> OE : a
    EE --> EO : b
    EO --> OO : a
    EO --> EE : b
    OE --> EE : a
    OE --> OO : b
    OO --> EO : a
    OO --> OE : b
    EO --> [*]
```

| State | a | b |
| :---: | :---: | :---: |
| → EE | OE | EO |
| * EO | OO | EE |
| OE | EE | OO |
| OO | EO | OE |

In general $\delta((p, q), a) = (\delta_1(p, a), \delta_2(q, a))$. Choose the accepting pairs:

| Operation | Accept $(p, q)$ when |
| :--- | :--- |
| intersection | $p \in F_1$ and $q \in F_2$ |
| union | $p \in F_1$ or $q \in F_2$ |
| difference | $p \in F_1$ and $q \notin F_2$ |

---

## 7. Proving a DFA Correct

**Claim** for Example 3, by induction on $\lvert w \rvert$:

- (A) $\hat\delta(A, w) = A$ iff $w$ has no `11` and does not end in `1`.
- (B) $\hat\delta(A, w) = B$ iff $w$ has no `11` and ends in `1`.
- (D) $\hat\delta(A, w) = D$ iff $w$ has `11`.

**Basis:** $w = \varepsilon$ is in state A, has no `11`, does not end in 1. True.

**Step:** $w = xa$. All three hold for $x$.

- $a = 0$: from A or B we go to A; D stays D. $x0$ has `11` exactly when $x$ does, and never ends in 1.
- $a = 1$: from A we go to B ($x$ had no `11` and did not end in 1, so $x1$ is safe and ends in 1). From B we go to D ($x$ ended in 1, so $x1$ has `11`). D stays D.

The three cases are exclusive and cover all strings, so the "iff" holds. $\blacksquare$

---

## 8. Program: Simulate Any DFA

```python
def run(delta, start, finals, w):
    q = start
    for c in w:
        q = delta[q][c]
    return q in finals

div3 = {r: {b: (2 * r + int(b)) % 3 for b in "01"} for r in range(3)}

for n in [0, 6, 13, 21, 100]:
    w = bin(n)[2:]
    print(n, w, "accept" if run(div3, 0, {0}, w) else "reject")

wrong = sum(run(div3, 0, {0}, bin(n)[2:]) != (n % 3 == 0) for n in range(10000))
print("mismatches in 10000 tests:", wrong)
```

```text
0 0 accept
6 110 accept
13 1101 reject
21 10101 accept
100 1100100 reject
mismatches in 10000 tests: 0
```

Time $O(\lvert w \rvert)$, memory constant.

---

## 9. Common Mistakes

- Missing transitions. Add a dead state.
- Two arrows with the same symbol from one state (that is an NFA).
- Forgetting whether $\varepsilon$ should be accepted: it is accepted iff $q_0 \in F$.
- Complementing an **NFA** by swapping states. That is wrong; convert to DFA first.

---

## Exam notes

**Memorise**

- The five-tuple and $\hat\delta$.
- Remainder machine: $r' = (2r + b) \bmod m$.
- Product construction for union and intersection; swap finals for complement.

**Likely questions**

1. How many states does the minimal DFA for "divisible by 3" in binary need?
   - 3.
2. DFA for strings of length at least 2?
   - States counting 0, 1, 2 or more; the last is accepting and loops.
3. Can a DFA have several accepting states? Several start states?
   - Yes. No.
4. What does $\delta$ total mean?
   - Defined for every state and symbol.
