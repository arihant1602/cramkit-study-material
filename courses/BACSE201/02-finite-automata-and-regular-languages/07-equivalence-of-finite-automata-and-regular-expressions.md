---
title: "Equivalence of Finite Automata and Regular Expressions"
summary: "Kleene's theorem in both directions: Thompson construction from expression to automaton, and path labelling, state elimination and Arden's lemma from automaton to expression."
---

# Equivalence of Finite Automata and Regular Expressions

**Kleene's theorem:** a language is accepted by a finite automaton **iff** it is denoted by a regular expression.

```mermaid
flowchart LR
    RE["Regular expression"] -->|"Thompson"| EN["ε-NFA"]
    EN -->|"subset construction"| D["DFA"]
    D -->|"minimise"| M["Minimal DFA"]
    D -->|"elimination or Arden"| RE
```

---

## 1. Expression to Automaton (Thompson Construction)

Each sub-expression gets a machine with **one start and one accepting state**.

| Expression | Construction |
| :--- | :--- |
| symbol $a$ | start to accept on $a$ |
| $r + s$ | new start with ε to both; both accepts ε to new accept |
| $rs$ | ε from accept of $r$ to start of $s$ |
| $r^*$ | new start and accept; ε: start to $r$, start to accept, $r$ accept back to $r$ start, $r$ accept to new accept |

The proof is by structural induction on the expression: each rule accepts exactly the union, concatenation or star of the languages of its parts.

### Worked Example 1: (a+b)*abb

States are numbered in the order built. Start is 6, accepting state is 13 (thick border).

```mermaid
flowchart LR
    s0(("0"))
    s1(("1"))
    s2(("2"))
    s3(("3"))
    s4(("4"))
    s5(("5"))
    s6(("6"))
    s7(("7"))
    s8(("8"))
    s9(("9"))
    s10(("10"))
    s11(("11"))
    s12(("12"))
    s13(("13"))
    s0 -->|"a"| s1
    s2 -->|"b"| s3
    s4 -->|"ε"| s0
    s4 -->|"ε"| s2
    s1 -->|"ε"| s5
    s3 -->|"ε"| s5
    s6 -->|"ε"| s4
    s6 -->|"ε"| s7
    s5 -->|"ε"| s4
    s5 -->|"ε"| s7
    s8 -->|"a"| s9
    s10 -->|"b"| s11
    s12 -->|"b"| s13
    s7 -->|"ε"| s8
    s9 -->|"ε"| s10
    s11 -->|"ε"| s12
    style s13 stroke-width:4px
```

| From | Label | To |
| :---: | :---: | :---: |
| 0 | a | 1 |
| 1 | ε | 5 |
| 2 | b | 3 |
| 3 | ε | 5 |
| 4 | ε | 0, 2 |
| 5 | ε | 4, 7 |
| 6 | ε | 4, 7 |
| 7 | ε | 8 |
| 8 | a | 9 |
| 9 | ε | 10 |
| 10 | b | 11 |
| 11 | ε | 12 |
| 12 | b | 13 |

It has 14 states. Subset construction gives:

| DFA state | ε-NFA states | a | b |
| :---: | :---: | :---: | :---: |
| → A | {0, 2, 4, 6, 7, 8} | B | C |
| B | {0, 1, 2, 4, 5, 7, 8, 9, 10} | B | D |
| C | {0, 2, 3, 4, 5, 7, 8} | B | C |
| D | {0, 2, 3, 4, 5, 7, 8, 11, 12} | B | E |
| * E | {0, 2, 3, 4, 5, 7, 8, 13} | B | C |

Minimising merges the classes {A, C}, {B}, {D}, {E}, giving 4 states from 5.

---

## 2. Automaton to Expression: State Elimination

1. Add a new start and a new accepting state joined by ε, if needed.
2. Remove the other states one at a time.
3. When removing $s$, for every pair $p \to s \to q$ add the label

$$R_{pq} \leftarrow R_{pq} + R_{ps}\,(R_{ss})^*\,R_{sq}$$

4. The label left between new start and new accept is the answer.

### Worked Example 2: Divisible by 3

States `p` (start and accepting), `q`, `r`: `p` on 0 loops, on 1 goes to `q`; `q` on 0 goes to `r`, on 1 to `p`; `r` on 0 goes to `q`, on 1 loops.

**Remove r.** The only path through `r` is $q \xrightarrow{0} r \xrightarrow{1^*} r \xrightarrow{0} q$. So `q` gets the loop $01^*0$.

**Remove q.** The path $p \xrightarrow{1} q \xrightarrow{(01^*0)^*} q \xrightarrow{1} p$ gives the loop $1(01^*0)^*1$ on `p`, added to the loop $0$.

$$R = \big(0 + 1(01^*0)^*1\big)^*$$

Checked against "value divisible by 3" for all strings up to length 13.

### Worked Example 3: Two Accepting States

| State | 0 | 1 |
| :---: | :---: | :---: |
| → A | A | B |
| * B | B | C |
| * C | C | C |

Treat one accepting state at a time and take the union.

- Accept only `B`: $0^*10^*$.
- Accept only `C`: $0^*10^*1(0+1)^*$.
- Total: $0^*10^* + 0^*10^*1(0+1)^*$, which simplifies to $0^*1(0+1)^*$.

---

## 3. Path Labelling Method (Proof of the Theorem)

Number the states $1$ to $n$. Let $R^{(k)}_{ij}$ describe the strings that go from $i$ to $j$ using no **intermediate** state numbered above $k$.

**Basis** $k = 0$: the symbols on direct arrows, plus $\varepsilon$ if $i = j$.

**Step:**

$$R^{(k)}_{ij} = R^{(k-1)}_{ij} + R^{(k-1)}_{ik}\,\big(R^{(k-1)}_{kk}\big)^*\,R^{(k-1)}_{kj}$$

A path either avoids state $k$, or goes to $k$ the first time, loops through $k$ some times, then goes to $j$. $\blacksquare$

The answer is the union of $R^{(n)}_{1f}$ over accepting $f$.

### Worked Example 4: Strings Containing 0

`q1` loops on 1 and goes to `q2` on 0; `q2` loops on 0 and 1.

| | $k=0$ | $k=1$ | $k=2$ |
| :--- | :--- | :--- | :--- |
| $R_{11}$ | $\varepsilon + 1$ | $1^*$ | $1^*$ |
| $R_{12}$ | $0$ | $1^*0$ | $1^*0(0+1)^*$ |
| $R_{21}$ | $\varnothing$ | $\varnothing$ | $\varnothing$ |
| $R_{22}$ | $\varepsilon+0+1$ | $\varepsilon+0+1$ | $(0+1)^*$ |

Answer: $R^{(2)}_{12} = 1^*0(0+1)^*$.

---

## 4. Arden's Lemma

**Lemma.** If $\varepsilon \notin L(P)$, then $R = Q + RP$ has the unique solution $R = QP^*$.

**Proof.**

- It is a solution: $Q + QP^*P = Q(\varepsilon + P^*P) = QP^*$.
- Unique: substitute repeatedly to get $R = Q(\varepsilon + P + \dots + P^n) + RP^{n+1}$. Take a string $w \in R$ of length $n$. Every string of $RP^{n+1}$ has length at least $n+1$, so $w$ is in $Q(\varepsilon + \dots + P^n)$, hence in $QP^*$. Conversely each $QP^i$ is contained in $R$ by the same identity. $\blacksquare$

### Worked Example 5

| State | a | b |
| :---: | :---: | :---: |
| → A | B | A |
| B | B | C |
| * C | B | A |

Write one equation per state from its **incoming** arrows ($\varepsilon$ added at the start):

$$A = \varepsilon + Ab + Cb, \quad B = Aa + Ba + Ca, \quad C = Bb$$

1. Put $C = Bb$ into $B$: $B = Aa + B(a + ba)$.
2. Arden: $B = Aa(a+ba)^*$.
3. So $C = Aa(a+ba)^*b$.
4. Put into $A$: $A = \varepsilon + A\big(b + a(a+ba)^*bb\big)$.
5. Arden: $A = \big(b + a(a+ba)^*bb\big)^*$.

Accepting state is C:

$$R = \big(b + a(a+ba)^*bb\big)^* \; a(a+ba)^*b$$

This was checked to equal "ends in `ab`", that is $(a+b)^*ab$, on all strings up to length 11.

---

## 5. Common Mistakes

- Using outgoing arrows with the form $R = Q + RP$. Outgoing equations have the form $R = Q + PR$, solved by $P^*Q$.
- Forgetting the $\varepsilon$ in the start equation.
- Dropping the self loop $(R_{ss})^*$ during elimination.
- Applying Arden when $\varepsilon \in L(P)$.

Different elimination orders give different looking expressions for the same language.

---

## Exam notes

**Memorise**

- Thompson rules, elimination formula, the $R^{(k)}_{ij}$ recurrence, Arden's lemma.

**Likely questions**

1. State Kleene's theorem.
   - Regular expressions and finite automata define the same languages.
2. How many states does Thompson give for $a^*$?
   - 4.
3. Solve $X = a + Xb$.
   - $X = ab^*$.
4. Solve $X = bX + a$.
   - $X = b^*a$.
