---
title: "Post Correspondence Problem"
summary: "PCP and its modified form, solved and unsolvable instances, the full undecidability proof and the consequence for grammar ambiguity."
---

# Post Correspondence Problem

---

## 1. Definition

An instance is a finite list of **dominoes** $(x_i, y_i)$ of strings (top, bottom). A **solution** is a non empty index sequence $i_1, \dots, i_m$, with repetition allowed, such that

$$x_{i_1} x_{i_2} \cdots x_{i_m} = y_{i_1} y_{i_2} \cdots y_{i_m}$$

**PCP:** does a given instance have a solution?

**MPCP** (modified PCP): the solution must **start with the first domino**.

---

## 2. Worked Example 1

| Domino | Top | Bottom |
| :---: | :---: | :---: |
| 1 | 1 | 111 |
| 2 | 10111 | 10 |
| 3 | 10 | 0 |

Solution 2, 1, 1, 3:

| Domino | Top piece | Bottom piece | Top string so far | Bottom string so far |
| :---: | :---: | :---: | :---: | :---: |
| 2 | 10111 | 10 | `10111` | `10` |
| 1 | 1 | 111 | `101111` | `10111` |
| 1 | 1 | 111 | `1011111` | `10111111` |
| 3 | 10 | 0 | `101111110` | `101111110` |

## 3. Worked Example 2

| Domino | Top | Bottom |
| :---: | :---: | :---: |
| 1 | a | baa |
| 2 | ab | aa |
| 3 | bba | bb |

Solution 3, 2, 3, 1:

| Domino | Top piece | Bottom piece | Top string so far | Bottom string so far |
| :---: | :---: | :---: | :---: | :---: |
| 3 | bba | bb | `bba` | `bb` |
| 2 | ab | aa | `bbaab` | `bbaa` |
| 3 | bba | bb | `bbaabbba` | `bbaabb` |
| 1 | a | baa | `bbaabbbaa` | `bbaabbbaa` |

## 4. Worked Example 3: No Solution

| Domino | Top | Bottom |
| :---: | :---: | :---: |
| 1 | 10 | 101 |
| 2 | 011 | 11 |
| 3 | 101 | 011 |

**Proof.**

1. A solution must start with a domino whose top and bottom agree at the first symbol. Only domino 1 does.
2. After it: top `10`, bottom `101`. The bottom is ahead by `1`.
3. The next top must start with `1`: domino 1 or 3.
4. Domino 1 gives `1010` and `101101`, which differ at position 4.
5. Domino 3 gives `10101` and `101011`: the bottom is **again ahead by** `1`.
6. So only domino 3 can ever be added, and the overhang stays `1` for ever. The strings are never equal. $\blacksquare$

### Method

Track the **overhang** (the unmatched part and which side has it). A repeated overhang shows a cycle; a mismatch ends a branch.

---

## 5. Why PCP Is RE

Try all index sequences of length 1, 2, 3 and so on. If a solution exists it is found. If none exists the search never ends.

---

## 6. Undecidability Proof

Plan:

```mermaid
flowchart LR
    U["Lu: does M accept w"] --> M["MPCP"] --> P["PCP"]
```

Since $L_u$ is undecidable, showing $L_u \le_m MPCP \le_m PCP$ proves both undecidable.

### Step A: MPCP reduces to PCP

Let `*` and `$` be new symbols. For a top string put `*` **after** every symbol; for a bottom string put `*` **before** every symbol.

- Domino 0: top `*` followed by starred $x_1$; bottom starred $y_1$.
- For every original domino $i$ (including 1): (starred $x_i$, starred $y_i$).
- Final domino: (`$`, `*$`).

Only domino 0 has top and bottom starting with the same symbol (`*`), so every PCP solution starts with it. The final domino is the only way to balance the extra `*`. Removing the `*`s and `$` from a PCP solution gives an MPCP solution, and conversely. $\blacksquare$

**Example.** MPCP instance:

| Domino | Top | Bottom |
| :---: | :---: | :---: |
| 1 | a | ab |
| 2 | ba | a |

Its solution is 1, 2. The PCP instance produced:

| Domino | Top | Bottom |
| :---: | :---: | :---: |
| 0 | `*a*` | `*a*b` |
| 1 | `a*` | `*a*b` |
| 2 | `b*a*` | `*a` |
| 3 | `$` | `*$` |

PCP solution 0, 2, 3, spelling `*a*b*a*$`.

### Step B: L_u reduces to MPCP

Assume (without loss of generality) that $M$ never writes a blank and never moves left of the starting position. The dominoes make the only possible match spell the **computation** $\#ID_0\#ID_1\#ID_2\#\dots$, with the top string one ID behind the bottom.

| Group | Domino (top, bottom) | For |
| :--- | :--- | :--- |
| 1. Start (first) | ($\#$, $\#q_0w\#$) | writes $ID_0$ on the bottom |
| 2. Copy | ($X$, $X$) for each tape symbol; ($\#$, $\#$) | unchanged parts |
| 3. Right move $\delta(q,X) = (p,Y,R)$ | ($qX$, $Yp$) | |
| 3. Left move $\delta(q,X) = (p,Y,L)$ | ($ZqX$, $pZY$) for every $Z$ | |
| 3. Blank right | ($q\#$, $Yp\#$) from $\delta(q,B) = (p,Y,R)$ | |
| 3. Blank left | ($Zq\#$, $pZY\#$) from $\delta(q,B) = (p,Y,L)$ | |
| 4. Erase, $q$ accepting | ($XqY$, $q$), ($Xq$, $q$), ($qY$, $q$) | eat the tape |
| 5. Finish, $q$ accepting | ($q\#\#$, $\#$) | close the match |

**Correctness.**

- *Invariant:* while no accepting state has appeared, any partial solution has top $\#ID_0\#\dots\#ID_{k-1}\#$ and bottom the same followed by $ID_k\#$. To make the top catch up, the chosen dominoes must spell $ID_k$, and their bottoms spell exactly its successor $ID_{k+1}$, because only one group 3 domino applies to the state symbol.
- *If $M$ accepts $w$:* an accepting state appears in the bottom. Group 4 dominoes then shorten the ID one symbol per round, and group 5 makes the strings equal. So there is a solution.
- *If $M$ does not accept $w$:* no accepting state ever appears, so groups 4 and 5 are never usable, and the bottom is always longer than the top. So there is no solution. $\blacksquare$

**Conclusion:** MPCP and PCP are undecidable.

---

## 7. Worked Example 4: The Construction on a Real Machine

$M$: $\delta(q, 0) = (r, 1, R)$, $\delta(r, 1) = (f, 0, L)$, with $f$ accepting. Input `01`.

Computation:

```text
   [q]01
|- 1[r]1
|- [f]10
```

Dominoes:

| Group | Dominoes (top / bottom) |
| :---: | :---: |
| start | `#` / `#q01#` |
| copy | `0` / `0`, `1` / `1`, `#` / `#` |
| move right | `q0` / `1r` |
| move left | `0r1` / `f00`, `1r1` / `f10` |
| erase | `0f0` / `f`, `0f1` / `f`, `1f0` / `f`, `1f1` / `f`, `0f` / `f`, `f0` / `f`, `1f` / `f`, `f1` / `f` |
| finish | `f##` / `#` |

A solution found by program search:

| Order | Top | Bottom |
| :---: | :---: | :---: |
| 1 | `#` | `#q01#` |
| 2 | `q0` | `1r` |
| 3 | `1` | `1` |
| 4 | `#` | `#` |
| 5 | `1r1` | `f10` |
| 6 | `#` | `#` |
| 7 | `f1` | `f` |
| 8 | `0` | `0` |
| 9 | `#` | `#` |
| 10 | `f0` | `f` |
| 11 | `#` | `#` |
| 12 | `f##` | `#` |

Both rows spell:

```text
#q01#1r1#f10#f0#f##
```

---

## 8. Application: CFG Ambiguity Is Undecidable

Given a PCP instance, take new symbols $a_1, \dots, a_n$ (one per domino) and the grammar

$$S \to A \mid B, \quad A \to x_i A a_i \mid x_i a_i, \quad B \to y_i B a_i \mid y_i a_i$$

- $A$ alone and $B$ alone are unambiguous: the trailing $a_i$s fix the choices.
- A string has two trees iff it comes from both $A$ and $B$, that is, the same index sequence gives equal top and bottom: a PCP solution.

So the grammar is ambiguous iff PCP has a solution. Hence **ambiguity is undecidable**. $\blacksquare$

---

## 9. Common Mistakes

- Thinking each domino can be used only once.
- Permuting top and bottom independently. The **same** index sequence is used.
- Believing PCP is undecidable for every alphabet: over a **one letter** alphabet it is decidable.
- Forgetting that MPCP fixes only the first domino.

---

## Exam notes

**Memorise**

- Definitions of PCP and MPCP, the two step reduction, and the domino groups.

**Likely questions**

1. Is PCP decidable? Is it RE?
   - No. Yes.
2. When do lengths alone show there is no solution?
   - If every top is strictly longer than its bottom, the strings can never be equal, so there is no solution.
3. Solve $(a, ab), (b, a)$.
   - No solution. It must start with $(a, ab)$, where the bottom is longer, and no domino has a top longer than its bottom, so the bottom stays longer for ever.
4. Name a problem proved undecidable using PCP.
   - CFG ambiguity.
