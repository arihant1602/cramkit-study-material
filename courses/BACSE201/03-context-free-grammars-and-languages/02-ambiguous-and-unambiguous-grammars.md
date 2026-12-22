---
title: "Ambiguous and Unambiguous Grammars"
summary: "What ambiguity is, how to demonstrate it with two parse trees, removing it with precedence and associativity, the dangling else and inherently ambiguous languages."
---

# Ambiguous and Unambiguous Grammars

A CFG is **ambiguous** if **some** terminal string has **two or more parse trees** (equivalently, two or more leftmost derivations). One such string is enough.

Ambiguity matters because a compiler takes the meaning from the tree.

---

## 1. Worked Example 1: Arithmetic

```text
E -> E + E | E * E | id
```

The string `id + id * id` has two trees.

**Tree A: multiplication first** (the intended meaning)

```mermaid
flowchart TD
    n0["E"]
    n1["E"]
    n2["id"]
    n1 --> n2
    n0 --> n1
    n3["+"]
    n0 --> n3
    n4["E"]
    n5["E"]
    n6["id"]
    n5 --> n6
    n4 --> n5
    n7["*"]
    n4 --> n7
    n8["E"]
    n9["id"]
    n8 --> n9
    n4 --> n8
    n0 --> n4
```

**Tree B: addition first**

```mermaid
flowchart TD
    n0["E"]
    n1["E"]
    n2["E"]
    n3["id"]
    n2 --> n3
    n1 --> n2
    n4["+"]
    n1 --> n4
    n5["E"]
    n6["id"]
    n5 --> n6
    n1 --> n5
    n0 --> n1
    n7["*"]
    n0 --> n7
    n8["E"]
    n9["id"]
    n8 --> n9
    n0 --> n8
```

With the values 2, 3 and 4, tree A gives $2 + (3 \times 4) = 14$ and tree B gives $(2+3) \times 4 = 20$.

Number of parse trees, counted by program:

| String | Number of parse trees |
| :---: | :---: |
| id | 1 |
| id+id | 1 |
| id+id*id | 2 |
| id+id+id+id | 5 |
| id+id+id+id+id | 14 |

---

## 2. Removing Ambiguity: Precedence and Associativity

1. One variable per precedence level. Lowest precedence at the top.
2. **Left associative** operator: left recursion, $E \to E + T$.
3. **Right associative** operator (such as power): right recursion, $F \to P \hat{\ } F \mid P$.
4. Brackets return to the top level.

```text
E -> E + T | T
T -> T * F | F
F -> ( E ) | id
```

Every test string above has exactly **one** tree in this grammar, and both grammars generate the same language.

### Worked Example 2: Which Way Does id - id - id Group?

| Grammar | Grouping | Value for 9, 4, 2 |
| :--- | :--- | :---: |
| $E \to E - T \mid T$ | $(9-4)-2$ | 3 |
| $E \to T - E \mid T$ | $9-(4-2)$ | 7 |

---

## 3. Worked Example 3: Dangling Else

`i` = if with condition, `e` = else, `a` = other statement.

```text
S -> iS | iSeS | a
```

The string `iiaea` has 2 parse trees: the `else` may belong to either `if`.

**Rule used by languages like C:** `else` pairs with the nearest unmatched `if`.

Unambiguous grammar with **matched** (M) and **unmatched** (U) statements:

```text
S -> M | U
M -> iMeM | a
U -> iS | iMeU
```

Only a matched statement may appear before `else`. This was checked to generate the same strings as the ambiguous grammar up to length 9, each with exactly one tree.

---

## 4. Worked Example 4: S -> SS | a

The number of parse trees for $a^n$, $n = 1$ to $6$: 1, 1, 2, 5, 14, 42. These are the **Catalan numbers**: the number of ways to bracket $n$ items. The fix is $S \to aS \mid a$.

---

## 5. Inherent Ambiguity

A CFL is **inherently ambiguous** if **every** grammar for it is ambiguous.

Standard example:

$$L = \{a^nb^nc^md^m\} \cup \{a^nb^mc^md^n\}, \quad n, m \ge 1$$

Strings with all four counts equal belong to both halves and get two essentially different structures, one from each half. (The full proof is long and is not usually asked.)

---

## 6. Facts About Ambiguity

| Statement | True? |
| :--- | :---: |
| There is an algorithm that decides whether any CFG is ambiguous | **No** (undecidable) |
| Every ambiguous grammar can be made unambiguous | No |
| Every regular language has an unambiguous grammar | Yes (from a DFA) |
| Every deterministic CFL has an unambiguous grammar | Yes |
| Every LL(1) or SLR(1) grammar is unambiguous | Yes |

---

## 7. How to Show Ambiguity in an Exam

1. Find a short string that uses a recursive rule twice.
2. Draw two **different trees** (or two leftmost derivations).
3. State that the yields are identical.

Typical warning signs: $A \to AA$; $A \to A \alpha A$; a rule that is both left and right recursive; two alternatives that overlap, such as $S \to aS \mid Sa \mid a$.

---

## 8. Common Mistakes

- Showing a leftmost and a rightmost derivation of the **same tree**. That is not ambiguity.
- Saying a language is ambiguous when only the grammar is.
- Trying to prove unambiguity with examples.
- Fixing precedence but leaving both sides of an operator recursive.

---

## Exam notes

**Memorise**

- Definition in terms of two parse trees or two leftmost derivations.
- Precedence levels and associativity by recursion side.
- The matched and unmatched grammar.

**Likely questions**

1. Is $S \to aSb \mid ab$ ambiguous?
   - No. Each step is forced by the string.
2. Show $S \to aS \mid Sa \mid a$ is ambiguous.
   - `aa` comes from $S \Rightarrow aS \Rightarrow aa$ and $S \Rightarrow Sa \Rightarrow aa$.
3. What is inherent ambiguity?
   - No unambiguous grammar exists for the language.
4. Is ambiguity decidable?
   - No.
