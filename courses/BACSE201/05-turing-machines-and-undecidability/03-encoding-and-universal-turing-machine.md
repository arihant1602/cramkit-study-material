---
title: "Encoding and the Universal Turing Machine"
summary: "Encoding Turing machines as binary strings, enumerating all machines, and how a universal Turing machine simulates any encoded machine."
---

# Encoding and the Universal Turing Machine

A Turing machine has a finite description, so it can be **written as a string** and given as input to another machine. This is the idea of the stored program computer.

---

## 1. Encoding Scheme

Take $\Sigma = \{0,1\}$.

| Object | Numbering |
| :--- | :--- |
| states | $q_1$ start, $q_2$ the only accepting state, then $q_3$ and so on |
| tape symbols | $X_1 = 0$, $X_2 = 1$, $X_3 = B$, then others |
| directions | $D_1 = L$, $D_2 = R$ |

A transition $\delta(q_i, X_j) = (q_k, X_l, D_m)$ is coded as

$$0^i\,1\,0^j\,1\,0^k\,1\,0^l\,1\,0^m$$

- The code of $M$ is the transition codes joined by `11`.
- The pair $\langle M, w \rangle$ is: code of $M$, then `111`, then $w$.

No transition code contains `11`, and the machine code never contains `111`, so decoding is unambiguous. One accepting state is enough, since all can be merged.

---

## 2. Worked Example 1: Encode a Machine

$M$ accepts binary strings with an **even number of 1s**. States $q_1$ (even), $q_3$ (odd), $q_2$ (accept).

| Transition | i, j, k, l, m | Code |
| :---: | :---: | :---: |
| (q1, 0) = (q1, 0, R) | 1,1,1,1,2 | `0101010100` |
| (q1, 1) = (q3, 1, R) | 1,2,3,2,2 | `01001000100100` |
| (q1, B) = (q2, B, R) | 1,3,2,3,2 | `010001001000100` |
| (q3, 0) = (q3, 0, R) | 3,1,3,1,2 | `00010100010100` |
| (q3, 1) = (q1, 1, R) | 3,2,1,2,2 | `00010010100100` |

Complete code (75 bits):

```text
010101010011010010001001001101000100100010011000101000101001100010010100100
```

---

## 3. Enumerating Turing Machines

Order binary strings by length, then by value: $w_1 = \varepsilon$, $w_2 = 0$, $w_3 = 1$, $w_4 = 00$, and so on. Then $w_i$ is the string whose binary value with a `1` in front is $i$: $1w_i = i$.

- $M_i$ is the machine whose code is $w_i$.
- If $w_i$ is not a valid code, let $M_i$ be a machine with no moves, so $L(M_i) = \varnothing$.

So there are **countably many** TMs, while the languages over $\{0,1\}$ are uncountable. Most languages have no TM.

---

## 4. The Universal Turing Machine

$U$ takes $\langle M, w \rangle$ and behaves as $M$ does on $w$:

$$L(U) = L_u = \{ \langle M, w \rangle \mid M \text{ accepts } w \}$$

### Tapes of U

| Tape | Holds |
| :---: | :--- |
| 1 | the input $\langle M, w \rangle$ (the program) |
| 2 | the simulated tape of $M$, symbol $X_i$ written as $0^i$, separated by `1` |
| 3 | the current state of $M$, as $0^i$ |
| 4 | scratch |

```mermaid
flowchart TD
    A["Check that the code of M is valid"] --> B["Copy w to tape 2, write state q1 on tape 3"]
    B --> C{"Is the state q2?"}
    C -->|yes| D["Accept"]
    C -->|no| E["Search tape 1 for a transition matching state and scanned symbol"]
    E -->|none| F["Halt and reject"]
    E -->|found| G["Update state, symbol and head on tapes 2 and 3"]
    G --> C
```

If $M$ loops on $w$, then $U$ loops too. By the multitape theorem, $U$ can be a single tape machine.

---

## 5. Program: A Universal Machine in Python

The program receives only the two strings.

```python
def universal(code, w, limit=1000):
    delta = {}
    for part in code.split("11"):
        i, j, k, l, m = (len(block) for block in part.split("1"))
        delta[(i, j)] = (k, l, m)
    symbol = {"0": 1, "1": 2}
    tape = {pos: symbol[c] for pos, c in enumerate(w)}
    state, head = 1, 0
    for step in range(limit):
        if state == 2:
            return "accept"
        key = (state, tape.get(head, 3))      # 3 is the blank
        if key not in delta:
            return "reject"
        state, tape[head], move = delta[key]
        head += 1 if move == 2 else -1
    return "still running"

M = "010101010011010010001001001101000100100010011000101000101001100010010100100"
for w in ["", "1", "11", "1010", "0111"]:
    print(repr(w), universal(M, w))
```

```text
'' accept
'1' reject
'11' accept
'1010' accept
'0111' reject
```

A program cannot wait for ever, hence the step limit. A real $U$ has none.

---

## 6. Why It Matters

- One fixed machine can run **any** algorithm: a general purpose computer.
- Programs are data: compilers and interpreters rely on this.
- Because machines can receive machine codes, they can be asked questions **about themselves**, which leads to undecidability.

---

## 7. Common Mistakes

- Using $0^0$ for a symbol: all numbers start at 1, so the `1` separators stay meaningful.
- Confusing the separators `11` and `111`.
- Thinking $U$ decides whether $M$ accepts $w$. It only **recognises** it.

---

## Exam notes

**Memorise**

- $0^i10^j10^k10^l10^m$, `11`, `111`.
- Three or four tapes of $U$ and its loop.

**Likely questions**

1. What is a universal Turing machine?
   - A TM that simulates any TM from its encoding.
2. Is $L(U)$ recursive?
   - No. It is recursively enumerable only.
3. Code $\delta(q_1, 1) = (q_3, 0, R)$.
   - $i,j,k,l,m = 1,2,3,1,2$: `0100100010100`.
4. How many TMs exist?
   - Countably infinitely many.
