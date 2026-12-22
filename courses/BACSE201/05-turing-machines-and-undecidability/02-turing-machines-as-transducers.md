---
title: "Turing Machines as Transducers"
summary: "Using Turing machines to compute functions, with complete and tested machines for unary addition, binary increment, proper subtraction and string copying."
---

# Turing Machines as Transducers

A **transducer** computes a function: the input is on the tape at the start, and the **tape contents when it halts** are the output.

$$q_0\, w \vdash^* \alpha\, q_f\, \beta, \qquad f(w) = \text{the non blank contents } \alpha\beta$$

A function is **Turing computable** if some TM halts with $f(w)$ for every $w$ in its domain. It is **total** if defined everywhere and **partial** otherwise (the machine may loop).

---

## 1. Acceptor and Transducer

| Point | Acceptor | Transducer |
| :--- | :--- | :--- |
| Result | accept or not | a string on the tape |
| Final tape | ignored | is the answer |
| Defines | a language | a function |

**Unary notation:** the number $n$ is written as $n$ copies of one symbol.

All machines below were run by a simulator over many inputs.

---

## 2. Worked Example 1: Unary Addition

Input $1^m + 1^n$, output $1^{m+n}$.

**Idea:** turn `+` into `1`, then erase the last `1`.

| State | 1 | + | B |
| :---: | :---: | :---: | :---: |
| q0 | (q0, 1, R) | (q1, 1, R) | none |
| q1 | (q1, 1, R) | none | (q2, B, L) |
| q2 | (qf, B, L) | none | none |

Run on `11+111`:

```text
   [q0]11+111
|- 1[q0]1+111
|- 11[q0]+111
|- 111[q1]111
|- 1111[q1]11
|- 11111[q1]1
|- 111111[q1]B
|- 11111[q2]1
|- 1111[qf]1
```

Output: `11111`. Checked for all $0 \le m, n \le 5$.

---

## 3. Worked Example 2: Binary Increment

**Idea:** go to the right end; turn trailing `1`s into `0`s until a `0` or blank, which becomes `1`.

| State | 0 | 1 | B |
| :---: | :---: | :---: | :---: |
| q0 | (q0, 0, R) | (q0, 1, R) | (q1, B, L) |
| q1 | (qf, 1, L) | (q1, 0, L) | (qf, 1, L) |

Run on `1011` (eleven):

```text
   [q0]1011
|- 1[q0]011
|- 10[q0]11
|- 101[q0]1
|- 1011[q0]B
|- 101[q1]1
|- 10[q1]10
|- 1[q1]000
|- [qf]1100
```

Output `1100` (twelve). Checked for every $n$ from 0 to 199.

---

## 4. Worked Example 3: Proper Subtraction

$$m \mathbin{\dot{-}} n = \max(m - n, 0)$$

Input $0^m 1 0^n$, output $0^{m \mathbin{\dot{-}} n}$.

**Idea:** repeatedly erase a leading `0` of the first number and turn one `0` after the `1` into `1`.

- If the second number runs out, repair: erase the `1`s and give back one `0`.
- If the first number runs out, erase everything.

| State | 0 | 1 | B |
| :---: | :---: | :---: | :---: |
| q0 | (q1, B, R) | (q5, B, R) | none |
| q1 | (q1, 0, R) | (q2, 1, R) | none |
| q2 | (q3, 1, L) | (q2, 1, R) | (q4, B, L) |
| q3 | (q3, 0, L) | (q3, 1, L) | (q0, B, R) |
| q4 | (q4, 0, L) | (q4, B, L) | (q6, 0, R) |
| q5 | (q5, B, R) | (q5, B, R) | (q6, B, R) |

Results:

| Input | Output tape | Meaning |
| :---: | :---: | :---: |
| `0000100` | `00` | 4 monus 2 = 2 |
| `0001000` | `ε` | 3 monus 3 = 0 |
| `00100000` | `ε` | 2 monus 5 = 0 |
| `0000010` | `0000` | 5 monus 1 = 4 |

Checked for all $0 \le m, n \le 5$. The accepting state here is `q6`.

---

## 5. Worked Example 4: Copying a Unary String

Input $1^n$ ($n \ge 1$), output $1^n 0 1^n$.

1. Mark the first unread `1` as `X`.
2. Go right past the data and the separator `0` (write it if missing).
3. Append a `1`.
4. Return to the `X` and move on.
5. Finally restore all `X`s to `1`.

| State | 1 | 0 | X | B |
| :---: | :---: | :---: | :---: | :---: |
| q0 | (q1, X, R) | (q5, 0, L) | none | (qf, B, R) |
| q1 | (q1, 1, R) | (q2, 0, R) | none | (q2, 0, R) |
| q2 | (q2, 1, R) | none | none | (q3, 1, L) |
| q3 | (q3, 1, L) | (q4, 0, L) | none | none |
| q4 | (q4, 1, L) | none | (q0, X, R) | none |
| q5 | none | none | (q5, 1, L) | (qf, B, R) |

| Input | Output | Moves |
| :---: | :---: | :---: |
| `1` | `101` | 8 |
| `11` | `11011` | 18 |
| `111` | `1110111` | 32 |
| `1111` | `111101111` | 50 |

---

## 6. Composing Machines

Machines can be chained: run $M_1$, return the head to the left end, start $M_2$. So computable functions are closed under composition.

```mermaid
flowchart LR
    I["input"] --> C["copy"] --> A["add"] --> O["output: 2n"]
```

Multiplication $0^m 1 0^n \to 0^{mn}$ is built the same way: for each symbol of the first number, call the copy routine on the second.

---

## 7. Common Mistakes

- Leaving markers or separators on the output tape.
- Forgetting the cases $m = 0$ or $n = 0$.
- Not checking what happens on the blank at both ends.
- Assuming every function is computable. The halting function is not.

---

## Exam notes

**Memorise**

- A transducer's output is the final tape.
- The addition and increment machines.

**Likely questions**

1. Design a TM for $f(n) = n + 1$ in unary.
   - Move right over the `1`s, write `1` on the first blank, halt.
2. Design a TM for the 1's complement.
   - Swap `0` and `1` moving right; halt on blank.
3. What is a partial function in this context?
   - One where the machine may not halt on some inputs.
4. Proper subtraction of 3 and 5?
   - 0.
