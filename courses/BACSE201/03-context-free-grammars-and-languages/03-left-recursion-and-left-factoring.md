---
title: "Left Recursion and Left Factoring"
summary: "Removing immediate and indirect left recursion and factoring common prefixes so that a grammar is suitable for top down parsing."
---

# Left Recursion and Left Factoring

Top down parsers expand the leftmost variable first. Two features of a grammar defeat them: **left recursion** (the parser loops) and **common prefixes** (it cannot choose).

---

## 1. Left Recursion

A grammar is left recursive if $A \Rightarrow^+ A\alpha$ for some variable $A$.

| Kind | Example |
| :--- | :--- |
| Immediate (direct) | $A \to A\alpha \mid \beta$ |
| Indirect | $A \to B\alpha$, $B \to A\beta$ |

A procedure for $A \to A\alpha$ calls itself before reading any input, so it never returns.

---

## 2. Removing Immediate Left Recursion

$$A \to A\alpha_1 \mid \dots \mid A\alpha_m \mid \beta_1 \mid \dots \mid \beta_n \quad (\beta_i \text{ does not start with } A)$$

becomes

$$A \to \beta_1 A' \mid \dots \mid \beta_n A', \qquad A' \to \alpha_1 A' \mid \dots \mid \alpha_m A' \mid \varepsilon$$

**Why it works:** both generate $\beta_i$ followed by any sequence of $\alpha$s, that is $(\beta)(\alpha)^*$. The first builds it from the right end, the second from the left.

### Worked Example 1: Expression Grammar

| Before | After |
| :--- | :--- |
| $E \to E + T \mid T$ | $E \to TE'$; $E' \to +TE' \mid \varepsilon$ |
| $T \to T * F \mid F$ | $T \to FT'$; $T' \to *FT' \mid \varepsilon$ |
| $F \to (E) \mid id$ | unchanged |

Both grammars were enumerated: the same 81 strings up to 11 symbols.

---

## 3. Removing All Left Recursion

Requires no cycles ($A \Rightarrow^+ A$) and no ε-productions.

1. Order the variables $A_1, \dots, A_n$.
2. For $i = 1$ to $n$:
   - for $j = 1$ to $i-1$: replace each $A_i \to A_j\gamma$ by $A_i \to \delta_1\gamma \mid \dots \mid \delta_k\gamma$ using all current $A_j \to \delta$.
   - remove immediate left recursion from $A_i$.

After step $i$, every $A_i$ production starts with a terminal or a higher numbered variable.

### Worked Example 2: Indirect Recursion

```text
S -> Aa | b
A -> Ac | Sd | ε
```

Order: $S$, $A$. $S$ has no immediate left recursion. In $A \to Sd$ substitute the $S$ alternatives:

```text
S -> A a | b
A -> A c | A a d | b d | ε
```

Now remove immediate recursion from $A$, with $\alpha = \{c, ad\}$ and $\beta = \{bd, \varepsilon\}$:

```text
S -> A a | b
A -> b d A' | A'
A' -> c A' | a d A' | ε
```

All three grammars generate the same strings up to length 9.

> [!NOTE]
> This grammar has an ε-production, which the general algorithm does not promise to handle. Here it is harmless, and the result was checked.

---

## 4. Left Factoring

If two alternatives begin alike,

$$A \to \alpha\beta_1 \mid \alpha\beta_2 \mid \gamma$$

delay the choice:

$$A \to \alpha A' \mid \gamma, \qquad A' \to \beta_1 \mid \beta_2$$

Take the **longest** common prefix and repeat until no two alternatives share a prefix.

### Worked Example 3: Dangling Else

| Before | After |
| :--- | :--- |
| $S \to iEtS \mid iEtSeS \mid a$ | $S \to iEtSS' \mid a$ |
| $E \to b$ | $S' \to eS \mid \varepsilon$, $E \to b$ |

The language is the same, but the grammar is **still ambiguous**. Factoring does not remove ambiguity.

### Worked Example 4: Nested Factoring

$$A \to abcD \mid abe \mid af \mid g$$

| Step | Result |
| :--- | :--- |
| factor `a` | $A \to aA_1 \mid g$; $A_1 \to bcD \mid be \mid f$ |
| factor `b` | $A_1 \to bA_2 \mid f$; $A_2 \to cD \mid e$ |

---

## 5. Effect on Parse Trees

The language is unchanged but the **tree shape** changes. After removing left recursion, `a + b + c` hangs to the right, so a translator must pass the left operand down to keep left associativity.

---

## 6. Common Mistakes

- Dropping the $\varepsilon$ alternative of $A'$.
- Writing $A' \to A\alpha$: the new variable must recurse on itself, on the **right**.
- Missing indirect recursion because no single rule shows it.
- Factoring only part of a longer common prefix.
- Believing either transformation guarantees LL(1).

---

## Exam notes

**Memorise**

- $A \to A\alpha \mid \beta$ becomes $A \to \beta A'$, $A' \to \alpha A' \mid \varepsilon$.
- Factoring: $A \to \alpha A'$, $A' \to \beta_1 \mid \beta_2$.

**Likely questions**

1. Remove left recursion from $S \to S a \mid b$.
   - $S \to bS'$, $S' \to aS' \mid \varepsilon$.
2. Left factor $S \to aSb \mid aSc \mid d$.
   - $S \to aSS' \mid d$, $S' \to b \mid c$.
3. Is right recursion a problem for top down parsing?
   - No.
4. Is left recursion a problem for LR parsers?
   - No, they handle it well.
