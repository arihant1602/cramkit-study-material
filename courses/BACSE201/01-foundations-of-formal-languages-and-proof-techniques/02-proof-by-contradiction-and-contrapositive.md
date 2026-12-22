---
title: "Proof by Contradiction and Contrapositive"
summary: "Indirect proof methods, how to negate statements correctly, and worked proofs including irrationality, infinitude of primes, the pigeonhole principle and diagonalisation."
---

# Proof by Contradiction and Contrapositive

Sometimes a direct route from premise to conclusion is hard to see. Both methods here work **backwards from the negation** of what you want.

---

## 1. Four Related Statements

For an implication $P \Rightarrow Q$:

| Name | Form | Equivalent to the original? |
| :--- | :--- | :---: |
| Original | $P \Rightarrow Q$ | yes |
| Contrapositive | $\lnot Q \Rightarrow \lnot P$ | **yes** |
| Converse | $Q \Rightarrow P$ | no |
| Inverse | $\lnot P \Rightarrow \lnot Q$ | no |

Truth table (computed):

| $P$ | $Q$ | $P \Rightarrow Q$ | $\lnot Q \Rightarrow \lnot P$ | $Q \Rightarrow P$ |
| :---: | :---: | :---: | :---: | :---: |
| T | T | T | T | T |
| T | F | F | F | T |
| F | T | T | T | F |
| F | F | T | T | T |

The third and fourth columns are identical, so the contrapositive is equivalent.

---

## 2. Negating Correctly

| Statement | Negation |
| :--- | :--- |
| $P$ and $Q$ | not $P$, or not $Q$ |
| $P$ or $Q$ | not $P$, and not $Q$ |
| $P \Rightarrow Q$ | $P$ and not $Q$ |
| for all $x$, $R(x)$ | some $x$ has not $R(x)$ |
| some $x$ has $R(x)$ | every $x$ has not $R(x)$ |

The pumping lemma has four alternating quantifiers, so this table matters later.

---

## 3. Proof by Contrapositive

To prove $P \Rightarrow Q$: **assume $\lnot Q$ and derive $\lnot P$** by a direct argument.

Use it when $\lnot Q$ gives you something concrete to compute with.

### Worked Example 1

**Claim:** if $n^2$ is even then $n$ is even.

**Contrapositive:** if $n$ is odd then $n^2$ is odd.

**Proof:** $n = 2m+1$, so $n^2 = 4m^2 + 4m + 1 = 2(2m^2 + 2m) + 1$, which is odd. $\blacksquare$

### Worked Example 2

**Claim:** for strings, if $xy = \varepsilon$ then $x = \varepsilon$.

**Contrapositive:** if $x \ne \varepsilon$ then $xy \ne \varepsilon$.

**Proof:** $x \ne \varepsilon$ gives $\lvert x \rvert \ge 1$, so $\lvert xy \rvert = \lvert x \rvert + \lvert y \rvert \ge 1$. $\blacksquare$

---

## 4. Proof by Contradiction

To prove $S$: assume $\lnot S$, derive something impossible, conclude $S$.

To prove $P \Rightarrow Q$: assume $P$ **and** $\lnot Q$.

```mermaid
flowchart LR
    A["Assume the statement is false"] --> B["Reason from that assumption"]
    B --> C["Reach an impossibility"]
    C --> D["So the statement is true"]
```

### Worked Example 3: The Square Root of 2 Is Irrational

Suppose $\sqrt{2} = p/q$ with integers $p, q$ having no common factor.

1. $p^2 = 2q^2$, so $p^2$ is even, so $p$ is even (Example 1). Write $p = 2r$.
2. $4r^2 = 2q^2$, so $q^2 = 2r^2$, so $q$ is even.
3. Then $2$ divides both $p$ and $q$. Contradiction. $\blacksquare$

### Worked Example 4: There Are Infinitely Many Primes

Suppose $p_1, \dots, p_k$ are all the primes. Let $N = p_1 p_2 \cdots p_k + 1$.

- $N > 1$, so some prime divides $N$.
- Every $p_i$ leaves remainder 1 on dividing $N$.
- So that prime is not in the list. Contradiction. $\blacksquare$

Note: $N$ itself need not be prime. For example $2 \cdot 3 \cdot 5 \cdot 7 \cdot 11 \cdot 13 + 1 = 30031 = 59 \times 509$.

---

## 5. The Pigeonhole Principle

**If more than $n$ objects are placed in $n$ boxes, some box holds at least two.**

**Proof by contradiction:** if every box held at most one, there would be at most $n$ objects. $\blacksquare$

### Worked Example 5: A DFA Must Repeat a State

A DFA with $n$ states reads a string of length $n$. It visits $n+1$ states (including the start). By pigeonhole, two of those visits are to the same state.

So the path contains a **loop**, and repeating or removing the loop gives other strings that end in the same state. This is the whole idea of the **pumping lemma**.

### Worked Example 6: A DFA Cannot Count Without Limit

**Claim:** no DFA accepts exactly $\{a^n b^n \mid n \ge 0\}$.

Suppose DFA $M$ with $k$ states does. Look at the states after reading $a^0, a^1, \dots, a^k$. That is $k+1$ prefixes, so two, $a^i$ and $a^j$ with $i < j$, reach the same state. Then $a^i b^i$ and $a^j b^i$ end in the same state. $M$ accepts the first, so it accepts the second, which is not in the language. Contradiction. $\blacksquare$

---

## 6. Diagonalisation: Contradiction for Infinity

**Claim:** the set of all languages over $\{0,1\}$ is **uncountable**.

The strings can be listed: $w_1 = \varepsilon, w_2 = 0, w_3 = 1, w_4 = 00$ and so on. Suppose the languages could also be listed: $L_1, L_2, L_3$ and so on.

Define

$$D = \{ w_i \mid w_i \notin L_i \}$$

If $D = L_j$ for some $j$, then $w_j \in D \iff w_j \notin L_j = D$. Contradiction. So $D$ is in no position of the list. $\blacksquare$

A small finite picture (1 means the string is in the language):

| | $w_1$ | $w_2$ | $w_3$ | $w_4$ |
| :--- | :---: | :---: | :---: | :---: |
| $L_1$ | **1** | 0 | 0 | 1 |
| $L_2$ | 1 | **1** | 0 | 0 |
| $L_3$ | 0 | 1 | **0** | 1 |
| $L_4$ | 1 | 1 | 1 | **0** |
| $D$ | 0 | 0 | 1 | 1 |

$D$ flips the diagonal, so it differs from row $i$ in column $i$.

**Consequence:** programs are finite strings, so there are countably many. Languages are uncountable. **Some languages have no program that recognises them.** Module 5 finds specific ones.

---

## 7. Which Method?

| Situation | Try |
| :--- | :--- |
| Statement about all $n$ or all strings | induction |
| $P \Rightarrow Q$ where $\lnot Q$ is easier to use | contrapositive |
| "There is no", "is not regular", "is undecidable" | contradiction |
| "There exists" | construct the object |
| "For all" is false | one counterexample |

---

## 8. Common Mistakes

- **Proving the converse** instead of the contrapositive.
- **Negating "for all" as "for none".** The negation is "there is at least one that fails".
- **Stopping without naming the contradiction.** State which two facts clash.
- **A contradiction that came from an algebra slip.** Check every line.
- **In non-regularity proofs, choosing $i$ and $j$ yourself.** Pigeonhole only says some pair exists, so argue for an arbitrary pair.

---

## Exam notes

**Memorise**

- Contrapositive of $P \Rightarrow Q$ is $\lnot Q \Rightarrow \lnot P$.
- Contradiction: assume $P$ and $\lnot Q$.
- Pigeonhole and diagonalisation are the two counting arguments of the course.

**Likely questions**

1. Difference between contrapositive and contradiction?
   - Contrapositive derives exactly $\lnot P$. Contradiction may derive any impossibility.
2. Write the contrapositive of "if $L$ is regular then $L$ can be pumped".
   - If $L$ cannot be pumped then $L$ is not regular.
3. Prove that $3n + 2$ odd implies $n$ odd.
   - Contrapositive: $n = 2m$ gives $3n+2 = 2(3m+1)$, even.
4. Is the converse of the pumping lemma true?
   - No. Some non-regular languages satisfy the pumping condition.
