---
title: "Turing Machines as Acceptors"
summary: "The formal Turing machine, instantaneous descriptions, two complete recognisers with traces, programming techniques and the equivalence of multitape and nondeterministic variants."
---

# Turing Machines as Acceptors

A **Turing machine** (TM) is a finite control with a head that **reads, writes and moves both ways** on an unbounded tape. It is the standard mathematical model of an algorithm.

```mermaid
flowchart LR
    C["Finite control: current state"] <-->|"read, write, move"| T["Tape: B B X 0 Y 1 B B"]
```

---

## 1. Definition

$$M = (Q, \Sigma, \Gamma, \delta, q_0, B, F)$$

| Part | Meaning |
| :--- | :--- |
| $Q$ | finite set of states |
| $\Sigma$ | input alphabet, a subset of $\Gamma$, not containing $B$ |
| $\Gamma$ | tape alphabet |
| $\delta : Q \times \Gamma \to Q \times \Gamma \times \{L, R\}$ | **partial** transition function |
| $q_0$, $F$ | start state, accepting states |
| $B$ | the blank symbol |

**Conventions used in these notes:** the blank is `B`; the tape is infinite in both directions; the head starts on the leftmost input symbol; every move goes left or right; the machine **halts** when no move is defined; accepting states have no moves.

### Instantaneous description (ID)

$X_1 \dots X_{i-1}\, q\, X_i \dots X_n$ means: state $q$, head on $X_i$. In traces below the state is written in square brackets, and $\vdash$ is typed `|-`.

### Language

$$L(M) = \{ w \in \Sigma^* \mid q_0 w \vdash^* \alpha\, p\, \beta \text{ with } p \in F \}$$

On an input not in $L(M)$ a TM may **halt and reject** or **run for ever**.

---

## 2. Worked Example 1: 0^n 1^n, n at least 1

**Idea:** mark the leftmost unmarked `0` as `X`, find the leftmost unmarked `1` and mark it `Y`, come back, repeat.

| State | Role |
| :--- | :--- |
| `q0` | at the next `0` to mark, or at the first `Y` when done |
| `q1` | moving right looking for a `1` |
| `q2` | moving left back to the `X` |
| `q3` | checking that only `Y`s remain |
| `q4` | accept |

| State | 0 | 1 | X | Y | B |
| :---: | :---: | :---: | :---: | :---: | :---: |
| q0 | (q1, X, R) | none | none | (q3, Y, R) | none |
| q1 | (q1, 0, R) | (q2, Y, L) | none | (q1, Y, R) | none |
| q2 | (q2, 0, L) | none | (q0, X, R) | (q2, Y, L) | none |
| q3 | none | none | none | (q3, Y, R) | (q4, B, R) |

Accepting run on `0011`:

```text
   [q0]0011
|- X[q1]011
|- X0[q1]11
|- X[q2]0Y1
|- [q2]X0Y1
|- X[q0]0Y1
|- XX[q1]Y1
|- XXY[q1]1
|- XX[q2]YY
|- X[q2]XYY
|- XX[q0]YY
|- XXY[q3]Y
|- XXYY[q3]B
|- XXYYB[q4]B
```

Rejecting run on `0010` (halts in `q1` reading a blank, which has no move):

```text
   [q0]0010
|- X[q1]010
|- X0[q1]10
|- X[q2]0Y0
|- [q2]X0Y0
|- X[q0]0Y0
|- XX[q1]Y0
|- XXY[q1]0
|- XXY0[q1]B
```

Number of moves grows quadratically:

| n | Input length | Moves |
| :---: | :---: | :---: |
| 1 | 2 | 5 |
| 2 | 4 | 13 |
| 3 | 6 | 25 |
| 4 | 8 | 41 |
| 5 | 10 | 61 |
| 6 | 12 | 85 |

---

## 3. Worked Example 2: a^n b^n c^n, n at least 0

This language is not context free, yet a TM recognises it. Each pass marks one `a` as `X`, one `b` as `Y`, one `c` as `Z`.

| State | a | b | c | X | Y | Z | B |
| :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| q0 | (q1, X, R) | none | none | none | (q4, Y, R) | none | (qf, B, R) |
| q1 | (q1, a, R) | (q2, Y, R) | none | none | (q1, Y, R) | none | none |
| q2 | none | (q2, b, R) | (q3, Z, L) | none | none | (q2, Z, R) | none |
| q3 | (q3, a, L) | (q3, b, L) | none | (q0, X, R) | (q3, Y, L) | (q3, Z, L) | none |
| q4 | none | none | none | none | (q4, Y, R) | (q4, Z, R) | (qf, B, R) |

`q4` checks that only `Y`s and `Z`s are left. Run on `abc`:

```text
   [q0]abc
|- X[q1]bc
|- XY[q2]c
|- X[q3]YZ
|- [q3]XYZ
|- X[q0]YZ
|- XY[q4]Z
|- XYZ[q4]B
|- XYZB[qf]B
```

On `aabbcc` it accepts after 23 moves. It was checked on every string over $\{a,b,c\}$ up to length 9.

---

## 4. Programming Techniques

| Technique | How |
| :--- | :--- |
| Store a symbol in the control | state is a pair $[q, a]$ |
| Multiple tracks | tape symbol is a tuple, e.g. a data track and a mark track |
| Marking | replace `0` by `X` to remember it has been used |
| Shifting over | carry symbols in the state while moving right |
| Subroutines | a block of states with one entry and one return state |

All of these keep $Q$ and $\Gamma$ finite, so they add no power.

---

## 5. Variants With the Same Power

### Multitape TM

**Theorem:** a $k$-tape TM can be simulated by a one tape TM.

**Proof idea.** Use $2k$ tracks: track $2i-1$ holds tape $i$, track $2i$ marks head $i$. To simulate one move, sweep right collecting the $k$ scanned symbols into the state, then sweep again updating the symbols and markers. $n$ moves of the multitape machine take $O(n^2)$ moves. $\blacksquare$

### Nondeterministic TM (NTM)

**Theorem:** every NTM has an equivalent deterministic TM.

**Proof idea.** Keep a queue of IDs on a tape. Take the first ID, generate every successor, append them, and accept if an accepting state appears. This is **breadth first** search: if some branch accepts after $n$ moves, it is reached after finitely many IDs. Depth first search would fail, since it could follow an infinite branch. $\blacksquare$

| Variant | Same language class? |
| :--- | :---: |
| one way infinite tape | yes |
| multitape | yes |
| nondeterministic | yes |
| two stack PDA | yes |
| counter machine with two counters | yes |
| linear bounded automaton | **no**, weaker |

---

## 6. Program: A Turing Machine Simulator

```python
def run(delta, finals, w, state="q0", limit=1000):
    tape = dict(enumerate(w))
    head = 0
    for step in range(limit):
        if state in finals:
            return "accept", step
        key = (state, tape.get(head, "B"))
        if key not in delta:
            return "reject", step
        state, tape[head], move = delta[key]
        head += 1 if move == "R" else -1
    return "no answer", limit

rules = """q0 0 q1 X R;q0 Y q3 Y R;q1 0 q1 0 R;q1 Y q1 Y R;q1 1 q2 Y L;
q2 0 q2 0 L;q2 Y q2 Y L;q2 X q0 X R;q3 Y q3 Y R;q3 B q4 B R"""
delta = {}
for rule in rules.split(";"):
    q, s, p, t, m = rule.split()
    delta[(q, s)] = (p, t, m)

for w in ["01", "000111", "001", "10", ""]:
    print(repr(w), *run(delta, {"q4"}, w))
```

```text
'01' accept 5
'000111' accept 25
'001' reject 7
'10' reject 0
'' reject 0
```

---

## 7. Common Mistakes

- Forgetting to move back to the start of the unmarked region.
- Using $B$ as an input symbol.
- Saying a TM must halt. Only **deciders** must.
- Accepting without checking for leftover symbols (`0011 1`).
- Treating acceptance as requiring the whole input to be read. A TM accepts as soon as it enters an accepting state.

---

## Exam notes

**Memorise**

- The seven-tuple and ID notation.
- The marking strategy.
- Multitape and nondeterminism add no power.

**Likely questions**

1. Difference between a TM and a PDA?
   - The TM can read and write anywhere on its tape; the PDA sees only the stack top.
2. What happens when $\delta$ is undefined?
   - The machine halts; it accepts only if the state is accepting.
3. Which is faster, a multitape or a single tape TM?
   - Multitape; single tape simulation costs a quadratic factor.
4. What is a decider?
   - A TM that halts on every input.
