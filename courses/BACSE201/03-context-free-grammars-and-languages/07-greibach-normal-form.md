---
title: "Greibach Normal Form"
summary: "The GNF conversion using substitution and left recursion removal, with a complete three variable conversion and its use in building pushdown automata."
---

# Greibach Normal Form

A grammar is in **Greibach Normal Form** (GNF) if every production is

$$A \to a\,\alpha, \qquad a \in T,\; \alpha \in V^*$$

Each body starts with **one terminal**, followed only by variables. ($S \to \varepsilon$ is allowed if $\varepsilon$ is in the language.)

**Why it is useful:**

- every derivation step produces exactly one input symbol, so a string of length $n$ takes $n$ steps;
- there is no left recursion;
- it gives a PDA that reads one symbol at every move.

---

## 1. Conversion Algorithm

1. Put the grammar in CNF.
2. Rename the variables $A_1, A_2, \dots, A_n$ with $S = A_1$.
3. For $i = 1$ to $n$: while $A_i \to A_j\gamma$ with $j < i$, substitute the productions of $A_j$. Then remove left recursion on $A_i$ with a new variable $Z_i$.
4. Now $A_n$ starts with a terminal. Substitute **backwards** into $A_{n-1}, \dots, A_1$.
5. Substitute into the $Z$ productions.

### The two tools

| Tool | Rule |
| :--- | :--- |
| Substitution | replace $A \to B\gamma$ by $A \to \beta\gamma$ for every $B \to \beta$ |
| Left recursion | $A \to A\alpha \mid \beta$ becomes $A \to \beta \mid \beta Z$ and $Z \to \alpha \mid \alpha Z$ |

This form of left recursion removal creates no ε productions.

---

## 2. Worked Example 1: Full Conversion

Original grammar $S \to AB$, $A \to BS \mid b$, $B \to SA \mid a$, renamed with $S = A_1$, $A = A_2$, $B = A_3$:

```text
A1 -> A2 A3
A2 -> A3 A1 | b
A3 -> A1 A2 | a
```

$A_1$ and $A_2$ already start with higher numbered variables or terminals. Only $A_3 \to A_1A_2$ needs work.

**Substitute $A_1$:**

```text
A3 -> A2 A3 A2 | a
```

**Substitute $A_2$** in the first alternative:

```text
A3 -> A3 A1 A3 A2 | b A3 A2 | a
```

**Remove left recursion** on $A_3$, with $\alpha = A_1A_3A_2$ and $\beta = \{bA_3A_2, a\}$:

```text
A3 -> b A3 A2 | a | b A3 A2 Z | a Z
Z -> A1 A3 A2 | A1 A3 A2 Z
```

**Back substitute $A_3$ into $A_2$:**

```text
A2 -> b A3 A2 A1 | a A1 | b A3 A2 Z A1 | a Z A1 | b
```

**$A_2$ into $A_1$:**

```text
A1 -> b A3 A2 A1 A3 | a A1 A3 | b A3 A2 Z A1 A3 | a Z A1 A3 | b A3
```

**$A_1$ into $Z$:**

```text
Z -> b A3 A2 A1 A3 A3 A2 | a A1 A3 A3 A2 | b A3 A2 Z A1 A3 A3 A2 | a Z A1 A3 A3 A2 | b A3 A3 A2 | b A3 A2 A1 A3 A3 A2 Z | a A1 A3 A3 A2 Z | b A3 A2 Z A1 A3 A3 A2 Z | a Z A1 A3 A3 A2 Z | b A3 A3 A2 Z
```

**Final GNF** (24 productions):

```text
A1 -> b A3 A2 A1 A3 | a A1 A3 | b A3 A2 Z A1 A3 | a Z A1 A3 | b A3
A2 -> b A3 A2 A1 | a A1 | b A3 A2 Z A1 | a Z A1 | b
A3 -> b A3 A2 | a | b A3 A2 Z | a Z
Z -> b A3 A2 A1 A3 A3 A2 | a A1 A3 A3 A2 | b A3 A2 Z A1 A3 A3 A2 | a Z A1 A3 A3 A2 | b A3 A3 A2 | b A3 A2 A1 A3 A3 A2 Z | a A1 A3 A3 A2 Z | b A3 A2 Z A1 A3 A3 A2 Z | a Z A1 A3 A3 A2 Z | b A3 A3 A2 Z
```

A program confirmed that every body starts with a terminal and that the language matches the original up to length 10.

---

## 3. Worked Example 2: Left Recursive Grammar

$S \to Sa \mid b$ (language $ba^*$).

Remove left recursion: $S \to b \mid bZ$, $Z \to a \mid aZ$. It is already in GNF.

## 4. Worked Example 3: Short Cut

$S \to aSb \mid ab$. Introduce $B \to b$:

$$S \to aSB \mid aB, \qquad B \to b$$

---

## 5. CNF and GNF

| Point | CNF | GNF |
| :--- | :--- | :--- |
| Body shape | $BC$ or $a$ | $a$ followed by variables |
| Steps for length $n$ | $2n - 1$ | $n$ |
| Main use | CYK, pumping lemma | PDA construction |
| Size after conversion | moderate | can grow fast |

### GNF to PDA

For each $A \to a\alpha$ add the move: in state $q$, reading $a$ with $A$ on top, replace $A$ by $\alpha$. Start with $S$ on the stack and accept by empty stack.

---

## 6. Common Mistakes

- Ordering the steps wrongly: forward substitution for $j < i$ first, back substitution after.
- Using the version with $Z \to \varepsilon$, which breaks GNF.
- Forgetting to substitute into the new $Z$ rules.
- Leaving a terminal in the tail of a body, such as $A \to aBb$.

---

## Exam notes

**Memorise**

- Form $A \to a\alpha$ with $\alpha \in V^*$.
- Substitution and left recursion rules.

**Likely questions**

1. Is $A \to aBC$ in GNF? Is $A \to BCa$?
   - Yes. No.
2. Convert $S \to AA \mid a$, $A \to SS \mid b$: what is the first step?
   - Set $S = A_1$, $A = A_2$, and substitute $A_1$ into $A_2 \to A_1A_1$.
3. How many steps derive a string of length 5 in GNF?
   - 5.
