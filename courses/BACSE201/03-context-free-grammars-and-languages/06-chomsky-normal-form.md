---
title: "Chomsky Normal Form"
summary: "The CNF conversion algorithm step by step with three complete conversions, and the properties of CNF derivations."
---

# Chomsky Normal Form

A grammar is in **Chomsky Normal Form** (CNF) if every production is

$$A \to BC \quad \text{or} \quad A \to a$$

with $B$, $C$ variables and $a$ a terminal. Only the start symbol may have $S_0 \to \varepsilon$, and then $S_0$ appears on no right side.

**Why:** parse trees become binary, which gives the CYK algorithm and the pumping lemma.

---

## 1. Algorithm

| Step | Name | Action |
| :---: | :--- | :--- |
| 1 | START | add $S_0 \to S$ |
| 2 | DEL | remove ε productions |
| 3 | UNIT | remove unit productions |
| 4 | USELESS | remove useless symbols |
| 5 | TERM | in bodies of length 2 or more, replace terminal $a$ by $X_a$, with $X_a \to a$ |
| 6 | BIN | split long bodies: $A \to BCD$ becomes $A \to BY$, $Y \to CD$ |

Every grammar below was checked: the CNF result generates exactly the same strings as the original up to length 8.

---

## 2. Worked Example 1

```text
S -> A S B | ε
A -> a A S | a
B -> S b S | A | b b
```

**After START and DEL** ($S$ is nullable):

```text
S0 -> S | ε
S -> A S B | A B
A -> a A S | a A | a
B -> S b S | S b | b S | b | A | b b
```

**After UNIT** ($S_0 \to S$, $B \to A$):

```text
S0 -> ε | A S B | A B
S -> A S B | A B
A -> a A S | a A | a
B -> S b S | S b | b S | b | b b | a A S | a A | a
```

**After TERM** and **BIN** (final CNF):

```text
S0 -> ε | A Y1 | A B
S -> A Y1 | A B
A -> Xa Y2 | Xa A | a
B -> S Y3 | S Xb | Xb S | b | Xb Xb | Xa Y2 | Xa A | a
Xa -> a
Xb -> b
Y1 -> S B
Y2 -> A S
Y3 -> Xb S
```

---

## 3. Worked Example 2: a^n b^n

```text
S -> a S b | a b
```

```text
S0 -> Xa Y1 | Xa Xb
S -> Xa Y1 | Xa Xb
Xa -> a
Xb -> b
Y1 -> S Xb
```

Derivation of `aabb`: $S_0 \Rightarrow X_aY_1 \Rightarrow aY_1 \Rightarrow aSX_b \Rightarrow aX_aX_bX_b \Rightarrow^* aabb$. That is $7 = 2 \cdot 4 - 1$ steps.

---

## 4. Worked Example 3

```text
S -> A S A | a B
A -> B | S
B -> b | ε
```

**After START and DEL** ($B$ and then $A$ are nullable):

```text
S0 -> S
S -> A S A | A S | S A | S | a B | a
A -> B | S
B -> b
```

**After UNIT:**

```text
S0 -> A S A | A S | S A | a B | a
S -> A S A | A S | S A | a B | a
A -> b | A S A | A S | S A | a B | a
B -> b
```

**Final CNF:**

```text
S0 -> A Y1 | A S | S A | Xa B | a
S -> A Y1 | A S | S A | Xa B | a
A -> b | A Y1 | A S | S A | Xa B | a
B -> b
Xa -> a
Y1 -> S A
```

---

## 5. Properties

- A CNF derivation of a string of length $n \ge 1$ has exactly $2n - 1$ steps: $n - 1$ uses of $A \to BC$ and $n$ uses of $A \to a$.
- A parse tree of height $h$ (in edges) yields at most $2^{h-1}$ symbols.
- CNF is not unique: different variable names and splits are fine.
- BIN after TERM can grow the grammar only linearly, but DEL done on long bodies can grow it exponentially. Doing BIN **before** DEL avoids that.

---

## 6. Common Mistakes

- Leaving $A \to aB$. The terminal must be replaced.
- Replacing a terminal in a body of length 1: $A \to a$ is already correct.
- Using one new variable for two different tails.
- Skipping START when $S$ appears on a right side and is nullable.
- Doing UNIT before DEL.

---

## Exam notes

**Memorise**

- Allowed forms $A \to BC$, $A \to a$, $S_0 \to \varepsilon$.
- Order: START, DEL, UNIT, USELESS, TERM, BIN.
- Length of derivation $2n - 1$.

**Likely questions**

1. Convert $S \to abSb \mid aa$.
   - $S \to X_aY_1 \mid X_aX_a$, $Y_1 \to X_bY_2$, $Y_2 \to SX_b$, $X_a \to a$, $X_b \to b$.
2. Can every CFL be written in CNF?
   - Yes.
3. How many steps to derive a string of length 6?
   - 11.
