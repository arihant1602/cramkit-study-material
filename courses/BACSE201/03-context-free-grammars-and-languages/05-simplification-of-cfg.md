---
title: "Simplification of Context Free Grammars"
summary: "Eliminating useless symbols, epsilon productions and unit productions in the correct order, with proofs of the key ideas and complete worked examples."
---

# Simplification of Context Free Grammars

Simplification removes parts that are useless or awkward without changing the language (except possibly the string $\varepsilon$). It is the preparation for normal forms.

---

## 1. Useless Symbols

A symbol $X$ is **useful** if $S \Rightarrow^* \alpha X \beta \Rightarrow^* w$ for some terminal string $w$. It needs to be:

- **generating:** $X$ derives some terminal string;
- **reachable:** $X$ appears in some sentential form from $S$.

**Order matters: remove non-generating symbols first, then unreachable ones.**

### Worked Example 1

```text
S -> A B | a
A -> b
B -> B c
C -> d
```

- Generating variables: {A, C, S}. $B$ never terminates. Remove $B$ and every production containing it:

```text
S -> a
A -> b
C -> d
```

- Reachable variables: {S}. Remove the rest:

```text
S -> a
```

In the other order, $A$ and $B$ look reachable first (through $S \to AB$), and after deleting $B$ the now unreachable $A \to b$ would be left behind.

---

## 2. Epsilon Productions

A variable $A$ is **nullable** if $A \Rightarrow^* \varepsilon$.

1. Find nullable variables: $A \to \varepsilon$, then any $A$ with a right side made of nullable variables only.
2. For each production, add every version obtained by **deleting** any subset of its nullable occurrences.
3. Delete all $\varepsilon$ productions. Never add an empty right side.
4. If $S$ is nullable and $\varepsilon$ must stay, add $S_0 \to S \mid \varepsilon$.

### Worked Example 2

```text
S -> A B C
A -> a A | ε
B -> b B | ε
C -> c
```

Nullable: {A, B}. $S$ is not nullable because $C$ is not.

```text
S -> A B C | A C | B C | C
A -> a A | a
B -> b B | b
C -> c
```

---

## 3. Unit Productions

A **unit production** is $A \to B$ with $B$ a variable.

1. Find all **unit pairs** $(A, B)$: $A \Rightarrow^* B$ using unit productions only, including $(A, A)$.
2. For each pair, give $A$ every **non-unit** production of $B$.

### Worked Example 3

```text
S -> A | S + A
A -> B | A * B
B -> ( S ) | id
```

| Variable | Variables reachable by unit steps |
| :---: | :---: |
| S | S, A, B |
| A | A, B |
| B | B |

Result:

```text
S -> S + A | A * B | ( S ) | id
A -> A * B | ( S ) | id
B -> ( S ) | id
```

---

## 4. The Safe Order

```mermaid
flowchart LR
    A["1. Remove ε productions"] --> B["2. Remove unit productions"]
    B --> C["3. Remove non generating symbols"]
    C --> D["4. Remove unreachable symbols"]
```

- Removing ε can **create** unit productions ($A \to BC$ with $C$ nullable gives $A \to B$), so ε goes first.
- Removing unit productions can make symbols unreachable, so useless symbols go last.

---

## 5. Worked Example 4: All Steps

```text
S -> a A | a B B
A -> a A A | ε
B -> b B | b b C
C -> B
```

**ε productions.** Nullable: {A}.

```text
S -> a A | a | a B B
A -> a A A | a A | a
B -> b B | b b C
C -> B
```

**Unit productions.** The only one is $C \to B$; $C$ receives the productions of $B$.

```text
S -> a A | a | a B B
A -> a A A | a A | a
B -> b B | b b C
C -> b B | b b C
```

**Useless symbols.** Generating: {A, S}. $B$ and $C$ only produce each other and themselves, so they are removed.

```text
S -> a A | a
A -> a A A | a A | a
```

The result generates the same strings as the original (checked up to length 9).

---

## 6. Why the ε Step Is Correct

**Claim:** for $w \ne \varepsilon$, $A \Rightarrow^* w$ in the new grammar iff it does in the old.

- Each new production $A \to \alpha'$ is simulated in the old grammar by $A \to \alpha$ followed by deriving $\varepsilon$ from the dropped variables.
- Conversely, take an old parse tree for $w$ and delete every subtree that yields $\varepsilon$. Each remaining node uses one of the added productions. $\blacksquare$

---

## 7. Common Mistakes

- Removing unreachable symbols before non-generating ones.
- With two nullable occurrences, forgetting one of the combinations. $A \to BaB$ gives $BaB$, $aB$, $Ba$, $a$.
- Keeping the production that contained a deleted variable.
- Missing chains of unit productions $A \to B \to C$.
- Losing $\varepsilon$ from the language without saying so.

---

## Exam notes

**Memorise**

- Order: ε, unit, non-generating, unreachable.
- Definitions of nullable, generating, reachable, unit pair.

**Likely questions**

1. Is $L(G)$ empty?
   - Yes iff $S$ is not generating.
2. Simplify $S \to Aa$, $A \to \varepsilon$.
   - $S \to a$.
3. How many versions arise from a right side with $k$ nullable occurrences?
   - Up to $2^k$ (excluding the empty one if it occurs).
