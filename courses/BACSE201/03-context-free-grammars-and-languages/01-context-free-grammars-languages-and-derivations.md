---
title: "Context Free Grammars and Derivations"
summary: "Definition of CFGs and context free languages, leftmost and rightmost derivations, parse trees, grammar design patterns, correctness proofs and closure properties."
---

# Context Free Grammars and Derivations

A **context free grammar** (CFG) describes nested structure: brackets, expressions, blocks of code. A variable can be replaced **wherever it appears**, without looking at its neighbours. That is the meaning of "context free".

---

## 1. Definition

$G = (V, T, P, S)$ where every production has the form

$$A \to \alpha, \qquad A \in V,\; \alpha \in (V \cup T)^*$$

A language is a **context free language** (CFL) if some CFG generates it:

$$L(G) = \{ w \in T^* \mid S \Rightarrow^* w \}$$

---

## 2. Derivations

| Kind | Rule for which variable to expand |
| :--- | :--- |
| Leftmost ($\Rightarrow_{lm}$) | always the leftmost variable |
| Rightmost ($\Rightarrow_{rm}$) | always the rightmost variable |

### Worked Example 1: id + id * id

Grammar:

```text
E -> E + T | T
T -> T * F | F
F -> ( E ) | id
```

**Leftmost derivation**

| Sentential form | Production used |
| :---: | :---: |
| `E` | start |
| `E + T` | E → E + T |
| `T + T` | E → T |
| `F + T` | T → F |
| `id + T` | F → id |
| `id + T * F` | T → T * F |
| `id + F * F` | T → F |
| `id + id * F` | F → id |
| `id + id * id` | F → id |

**Rightmost derivation**

| Sentential form | Production used |
| :---: | :---: |
| `E` | start |
| `E + T` | E → E + T |
| `E + T * F` | T → T * F |
| `E + T * id` | F → id |
| `E + F * id` | T → F |
| `E + id * id` | F → id |
| `T + id * id` | E → T |
| `F + id * id` | T → F |
| `id + id * id` | F → id |

---

## 3. Parse Trees

- Root is the start variable.
- An internal node $A$ with children $X_1 \dots X_k$ uses the production $A \to X_1 \dots X_k$.
- Leaves read left to right give the **yield**.

```mermaid
flowchart TD
    n0["E"]
    n1["E"]
    n2["T"]
    n3["F"]
    n4["id"]
    n3 --> n4
    n2 --> n3
    n1 --> n2
    n0 --> n1
    n5["+"]
    n0 --> n5
    n6["T"]
    n7["T"]
    n8["F"]
    n9["id"]
    n8 --> n9
    n7 --> n8
    n6 --> n7
    n10["*"]
    n6 --> n10
    n11["F"]
    n12["id"]
    n11 --> n12
    n6 --> n11
    n0 --> n6
```

The `*` sits lower than `+`, so multiplication is done first.

**These are equivalent** for $w \in T^*$: $A \Rightarrow^* w$; there is a leftmost derivation; there is a rightmost derivation; there is a parse tree with root $A$ and yield $w$. Each parse tree corresponds to exactly one leftmost and exactly one rightmost derivation.

---

## 4. Design Patterns

| Language | Grammar | Idea |
| :--- | :--- | :--- |
| $a^n b^n$, $n \ge 0$ | $S \to aSb \mid \varepsilon$ | match outside in |
| palindromes over 0, 1 | $S \to 0S0 \mid 1S1 \mid 0 \mid 1 \mid \varepsilon$ | same symbol at both ends |
| balanced brackets | $S \to (S)S \mid \varepsilon$ | first bracket and its partner |
| $a^n b^n c^m$ | $S \to AB$, $A \to aAb \mid \varepsilon$, $B \to cB \mid \varepsilon$ | split into independent parts |
| $a^i b^j$, $i > j$ | $S \to aSb \mid aS \mid a$ | allow extra a |
| union | $S \to S_1 \mid S_2$ | |
| concatenation | $S \to S_1 S_2$ | |
| star | $S \to S_1 S \mid \varepsilon$ | |

The palindrome, $a^nb^nc^m$ and $a^ib^j$ grammars were each checked by enumerating every string up to a fixed length.

---

## 5. Worked Example 2: Equal Numbers of a and b

```text
S -> aSbS | bSaS | ε
```

**Every generated string is balanced:** each production adds one `a` and one `b`, or nothing.

**Every balanced string is generated.** Induct on length. $\varepsilon$ is generated. Let $w$ be non-empty and balanced, starting with `a`. Let $d(u) = n_a(u) - n_b(u)$. After the first symbol $d = 1$ and at the end $d = 0$, and $d$ changes by 1 per symbol. So there is a first point where $d$ returns to 0, and the symbol there is `b`. So $w = a\,x\,b\,y$ with $d(x) = 0$ and $d(y) = 0$. Both are shorter, so $S \Rightarrow^* x$ and $S \Rightarrow^* y$, giving $S \Rightarrow aSbS \Rightarrow^* axby$. A string starting with `b` is symmetric, using $S \to bSaS$ with the roles of `a` and `b` swapped. $\blacksquare$

---

## 6. Closure Properties of CFLs

| Closed under | Not closed under |
| :--- | :--- |
| union, concatenation, star | intersection |
| reversal, homomorphism, inverse homomorphism | complement |
| intersection **with a regular language** | difference |

**Intersection counterexample:** $\{a^nb^nc^m\}$ and $\{a^mb^nc^n\}$ are both context free. Their intersection is $\{a^nb^nc^n\}$, which is not.

**Complement:** if CFLs were closed under complement, then with union they would be closed under intersection (De Morgan).

---

## 7. Pumping Lemma for CFLs

If $L$ is context free there is $p$ such that every $z \in L$ with $\lvert z \rvert \ge p$ splits as $z = uvwxy$ with $\lvert vwx \rvert \le p$, $\lvert vx \rvert \ge 1$, and $uv^kwx^ky \in L$ for all $k \ge 0$.

**Proof.** Put the grammar in Chomsky normal form with $m$ variables and let $p = 2^m$. A parse tree for $\lvert z \rvert \ge 2^m$ is binary above its last level, so it has a path with at least $m+1$ variables. Among the lowest $m+1$ variables on a longest path, one, say $A$, repeats (pigeonhole). The upper $A$ yields $vwx$ and the lower $A$ yields $w$. The subtree between can be removed ($k=0$) or repeated. The upper $A$ has height at most $m+1$, so $\lvert vwx \rvert \le 2^m$. In CNF the child of the upper $A$ not containing the lower $A$ yields a non-empty string, so $\lvert vx \rvert \ge 1$. $\blacksquare$

**Use:** for $z = a^pb^pc^p$, the window $vwx$ cannot contain all three letters, so $k = 2$ unbalances the counts. Hence $\{a^nb^nc^n\}$ is not context free.

---

## 8. Common Mistakes

- Mixing leftmost and rightmost steps in one derivation and calling it either.
- Writing two variables on the left side: that is not context free.
- Forgetting the $\varepsilon$ rule when the empty string belongs.
- Thinking $S \to SS$ alone generates anything. It needs a terminating rule.

---

## Exam notes

**Memorise**

- Four-tuple, leftmost and rightmost derivation, yield of a parse tree.
- CFL closure table and the pumping lemma conditions.

**Likely questions**

1. Grammar for $\{a^n b^{2n}\}$?
   - $S \to aSbb \mid \varepsilon$.
2. Grammar for $\{w c w^R\}$ over $\{a,b\}$?
   - $S \to aSa \mid bSb \mid c$.
3. Is every regular language context free?
   - Yes. A DFA gives a right linear grammar.
4. How many steps does a CNF derivation of a string of length $n$ take?
   - $2n - 1$.
