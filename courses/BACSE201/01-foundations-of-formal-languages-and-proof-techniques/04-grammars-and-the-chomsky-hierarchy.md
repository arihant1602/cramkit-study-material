---
title: "Grammars and the Chomsky Hierarchy"
summary: "Formal grammars, derivations, the four types of grammar, the machines and closure properties that go with each, and worked grammars of every type."
---

# Grammars and the Chomsky Hierarchy

A **grammar** is a finite set of rewriting rules that **generates** a language. A machine accepts strings; a grammar produces them.

---

## 1. Definition

A grammar is $G = (V, T, P, S)$:

| Part | Meaning |
| :--- | :--- |
| $V$ | variables (non-terminals), usually capitals |
| $T$ | terminals, the alphabet of the language |
| $P$ | productions $\alpha \to \beta$, where $\alpha$ contains at least one variable |
| $S$ | start symbol, a member of $V$ |

- $\gamma\alpha\delta \Rightarrow \gamma\beta\delta$ is one **derivation step** using $\alpha \to \beta$.
- $\Rightarrow^*$ means zero or more steps.
- A **sentential form** is any string derivable from $S$. A **sentence** has terminals only.
- $L(G) = \{w \in T^* \mid S \Rightarrow^* w\}$.

---

## 2. The Four Types

| Type | Name | Production form | Recogniser | Example language |
| :---: | :--- | :--- | :--- | :--- |
| 0 | Unrestricted | $\alpha \to \beta$, $\alpha$ has a variable | Turing machine | any recursively enumerable set |
| 1 | Context sensitive | $\alpha A \beta \to \alpha \gamma \beta$, $\gamma \ne \varepsilon$ | Linear bounded automaton | $a^n b^n c^n$ |
| 2 | Context free | $A \to \gamma$ | Pushdown automaton | $a^n b^n$ |
| 3 | Regular | $A \to aB$ or $A \to a$ (right linear) | Finite automaton | $a^* b^*$ |

```mermaid
flowchart LR
    T3["Type 3: regular"] -->|inside| T2["Type 2: context free"]
    T2 -->|inside| T1["Type 1: context sensitive"]
    T1 -->|inside| T0["Type 0: recursively enumerable"]
```

**Each inclusion is proper.** The examples that separate them:

| In this class | Not in the class below |
| :--- | :--- |
| Context free | $a^n b^n$ is not regular |
| Context sensitive | $a^n b^n c^n$ is not context free |
| Recursively enumerable | the halting problem is not context sensitive |

### Notes on the definitions

- **Type 1** is often given as **noncontracting** (monotone): $\lvert \alpha \rvert \le \lvert \beta \rvert$. Both forms generate the same class of languages.
- To allow $\varepsilon$ in a Type 1 language, permit $S \to \varepsilon$ only if $S$ never appears on a right side.
- **Type 3** may be all right linear ($A \to wB$, $A \to w$) **or** all left linear ($A \to Bw$, $A \to w$). Mixing the two can produce non-regular languages: $S \to aA$, $A \to Sb$, $S \to \varepsilon$ generates $a^n b^n$.
- Every regular and every context free language is context sensitive (after removing $\varepsilon$ rules).

---

## 3. Worked Example 1: A Type 3 Grammar

Strings over $\{a,b\}$ with an **even number of a**:

```text
S -> aA | bS | ε
A -> aS | bA
```

$S$ means "even so far", $A$ means "odd so far".

Derivation of `abab`: $S \Rightarrow aA \Rightarrow abA \Rightarrow abaS \Rightarrow ababS \Rightarrow abab$.

This grammar was checked against the definition for all strings up to length 9.

---

## 4. Worked Example 2: A Type 2 Grammar

For $\{a^n b^n \mid n \ge 1\}$:

```text
S -> aSb | ab
```

$S \Rightarrow aSb \Rightarrow aaSbb \Rightarrow aaabbb$.

**Why it is correct.**

- *Only such strings:* by induction on derivation length, every sentential form is $a^k S b^k$ or $a^k b^k$.
- *All such strings:* apply $S \to aSb$ exactly $n-1$ times, then $S \to ab$.

---

## 5. Worked Example 3: A Type 1 Grammar

For $\{a^n b^n c^n \mid n \ge 1\}$:

```text
S  -> aSBC | aBC
CB -> BC
aB -> ab
bB -> bb
bC -> bc
cC -> cc
```

No rule shrinks the string, so the grammar is noncontracting.

**How it works:** the first rules create equal numbers of `a`, `B`, `C`. `CB -> BC` sorts the `B`s before the `C`s. The last four turn variables into terminals from left to right.

Derivation of `aabbcc`:

| Step | Rule used | Sentential form |
| :---: | :---: | :---: |
| 0 | start | `S` |
| 1 | `S → aSBC` | `aSBC` |
| 2 | `S → aBC` | `aaBCBC` |
| 3 | `CB → BC` | `aaBBCC` |
| 4 | `aB → ab` | `aabBCC` |
| 5 | `bB → bb` | `aabbCC` |
| 6 | `bC → bc` | `aabbcC` |
| 7 | `cC → cc` | `aabbcc` |

A breadth search of all derivations up to length 12 produces exactly `abc`, `aabbcc`, `aaabbbccc`, `aaaabbbbcccc`.

> [!TIP]
> A wrong choice can reach a dead end. For example, applying `bC -> bc` before all `B`s are sorted leaves a form that can never become terminal. That is allowed: a string is generated if **some** derivation reaches it.

---

## 6. Worked Example 4: Classify a Production

| Production set | Highest type number | Reason |
| :--- | :---: | :--- |
| $S \to aS \mid b$ | 3 | right linear |
| $S \to SS \mid (S) \mid \varepsilon$ | 2 | one variable on the left, not linear |
| $AB \to BA$ | 1 | two symbols on the left, length kept |
| $aAb \to ab$ | 0 | the right side is shorter |

Always report the **most restricted** type that fits all productions.

---

## 7. Closure and Decision Properties

| Property | Regular | DCFL | CFL | CSL | Recursive | RE |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| Union | yes | no | yes | yes | yes | yes |
| Intersection | yes | no | no | yes | yes | yes |
| Complement | yes | yes | no | yes | yes | no |
| Concatenation | yes | no | yes | yes | yes | yes |
| Kleene star | yes | no | yes | yes | yes | yes |
| Membership decidable | yes | yes | yes | yes | yes | no |
| Emptiness decidable | yes | yes | yes | no | no | no |
| Equivalence decidable | yes | yes | no | no | no | no |

DCFL means deterministic context free language. Recursive and RE are studied in Module 5.

---

## 8. Common Mistakes

- Saying "a language is Type 2, so it is not Type 3". $a^*$ can be given by a Type 2 grammar and is still regular.
- The type of a **language** is the most restricted type of **any** grammar for it, not of the grammar in front of you.
- Mixing left linear and right linear rules and calling the grammar regular.
- Forgetting that Type numbers run opposite to power: Type 0 is the most powerful.

---

## Exam notes

**Memorise**

- $G = (V, T, P, S)$.
- The table of types, rule forms and machines.
- Separating examples: $a^n b^n$, then $a^n b^n c^n$, then the halting problem.

**Likely questions**

1. State the Chomsky hierarchy.
   - Regular, context free, context sensitive, recursively enumerable, each properly inside the next.
2. Give a grammar for $\{a^m b^n \mid m, n \ge 0\}$.
   - $S \to aS \mid B$, $B \to bB \mid \varepsilon$ (regular).
3. Which machine recognises Type 1 languages?
   - A linear bounded automaton: a Turing machine that stays on the input portion of its tape.
4. Why is $a^n b^n c^n$ not Type 2?
   - The context free pumping lemma fails: a pumped window can touch at most two of the three letter blocks.
