---
title: "Proof by Induction"
summary: "Sets, statements and the three forms of induction (weak, strong and structural) with complete proofs about numbers, strings and recursively defined objects."
---

# Proof by Induction

A **proof** is a chain of steps, each justified by a definition, an earlier step or a known result, that ends at the statement you want. In automata theory the objects are strings, grammars and machines. They are built one step at a time, so **induction** is the main tool.

---

## 1. Background You Need

### Sets

| Notation | Meaning |
| :--- | :--- |
| $x \in A$ | $x$ is a member of $A$ |
| $A \subseteq B$ | every member of $A$ is in $B$ |
| $A = B$ | $A \subseteq B$ and $B \subseteq A$ |
| $A \cup B$, $A \cap B$, $A - B$ | union, intersection, difference |
| $A \times B$ | all ordered pairs $(a, b)$ |
| $2^A$ | power set: all subsets of $A$ |

- A finite set with $n$ members has $2^n$ subsets.
- To prove two sets equal, prove **both inclusions**.

### Statements

- An implication $P \Rightarrow Q$ is false only when $P$ is true and $Q$ is false.
- "$P$ if and only if $Q$" needs both $P \Rightarrow Q$ and $Q \Rightarrow P$.
- One counterexample disproves a "for all" statement. Examples never prove it.

---

## 2. Weak (Ordinary) Induction

To prove $P(n)$ for all integers $n \ge n_0$:

1. **Basis:** prove $P(n_0)$.
2. **Inductive hypothesis (IH):** assume $P(k)$ for one arbitrary $k \ge n_0$.
3. **Inductive step:** using the IH, prove $P(k+1)$.

```mermaid
flowchart LR
    B["Basis: P(n0) is true"] --> S["Step: P(k) gives P(k+1)"]
    S --> C["So P(n0), P(n0+1), P(n0+2), and every later case"]
```

---

## 3. Worked Example 1: Sum of the First n Integers

**Claim:** for all $n \ge 1$, $\displaystyle \sum_{i=1}^{n} i = \frac{n(n+1)}{2}$.

A quick check of small cases (not a proof):

| $n$ | $1+2+\dots+n$ | $n(n+1)/2$ |
| :---: | :---: | :---: |
| 1 | 1 | 1 |
| 2 | 3 | 3 |
| 3 | 6 | 6 |
| 4 | 10 | 10 |
| 5 | 15 | 15 |
| 6 | 21 | 21 |

**Basis** $n = 1$: left side is $1$, right side is $1 \cdot 2 / 2 = 1$.

**IH:** $\sum_{i=1}^{k} i = k(k+1)/2$.

**Step:**

$$\sum_{i=1}^{k+1} i = \frac{k(k+1)}{2} + (k+1) = \frac{(k+1)(k+2)}{2}$$

This is the formula with $n = k+1$. By induction the claim holds for all $n \ge 1$. $\blacksquare$

---

## 4. Worked Example 2: A Basis Above 1

**Claim:** $2^n > n^2$ for all $n \ge 5$.

| $n$ | $2^n$ | $n^2$ | $2^n > n^2$ |
| :---: | :---: | :---: | :---: |
| 1 | 2 | 1 | yes |
| 2 | 4 | 4 | no |
| 3 | 8 | 9 | no |
| 4 | 16 | 16 | no |
| 5 | 32 | 25 | yes |
| 6 | 64 | 36 | yes |
| 7 | 128 | 49 | yes |

The claim fails for $n = 2, 3, 4$, so the basis must be $n = 5$.

**Basis:** $32 > 25$.

**IH:** $2^k > k^2$ with $k \ge 5$.

**Step:**

$$2^{k+1} = 2 \cdot 2^k > 2k^2 = k^2 + k^2$$

Since $k \ge 5$, $k^2 \ge 5k = 2k + 3k > 2k + 1$. So $k^2 + k^2 > k^2 + 2k + 1 = (k+1)^2$. $\blacksquare$

---

## 5. Strong (Complete) Induction

The hypothesis is stronger: assume $P(j)$ for **every** $j$ with $n_0 \le j \le k$, then prove $P(k+1)$. Use it when case $k+1$ depends on cases much smaller than $k$, as when a string is split into two shorter pieces.

### Worked Example 3: Every Integer Above 1 Has a Prime Factorisation

**Basis:** $2$ is prime.

**IH:** every integer from $2$ to $k$ is a product of primes.

**Step:** look at $k+1$.

- If it is prime, it is its own factorisation.
- Otherwise $k+1 = ab$ with $2 \le a, b \le k$. By the IH both $a$ and $b$ are products of primes, so $ab$ is too. $\blacksquare$

---

## 6. Structural Induction

Many objects are defined **recursively**: some basic objects, plus rules that build larger ones. To prove a property for all of them:

- **Basis:** prove it for each basic object.
- **Step:** for each building rule, assume it for the parts and prove it for the whole.

### Strings

Over an alphabet $\Sigma$: $\varepsilon$ is a string, and if $w$ is a string and $a \in \Sigma$ then $wa$ is a string.

Define reversal by $\varepsilon^R = \varepsilon$ and $(wa)^R = a\,w^R$.

### Worked Example 4: Reversal of a Concatenation

**Claim:** $(xy)^R = y^R x^R$.

Induct on the structure of $y$.

**Basis** $y = \varepsilon$: $(x\varepsilon)^R = x^R = \varepsilon^R x^R$.

**Step** $y = wa$, assuming $(xw)^R = w^R x^R$:

$$(x(wa))^R = ((xw)a)^R = a\,(xw)^R = a\,w^R x^R = (wa)^R x^R$$

$\blacksquare$

Check: with $x = ab$ and $y = cd$, $(abcd)^R = dcba = y^R x^R$.

### Worked Example 5: Balanced Parentheses

Define set $B$: $\varepsilon \in B$; if $x, y \in B$ then $(x)y \in B$.

**Claim:** every string in $B$ has as many `(` as `)`.

**Basis:** $\varepsilon$ has zero of each.

**Step:** let $w = (x)y$. By the IH, $x$ has $p$ of each and $y$ has $q$ of each. So $w$ has $p + q + 1$ opening and $p + q + 1$ closing brackets. $\blacksquare$

The number of strings of length $0, 2, 4, 6, 8, 10$ in $B$ (found by enumeration) is 1, 1, 2, 5, 14, 42.

---

## 7. Induction in Automata Theory

| What you prove | Induct on |
| :--- | :--- |
| A DFA state records some property of the input | length of the input |
| A grammar generates only strings of some form | number of derivation steps |
| A grammar generates all strings of that form | length of the string |
| A property of all regular expressions | structure of the expression |

For a machine with several states, prove **one statement per state at the same time** (mutual induction). For the even number of `a`s machine: "state E after $w$ iff $w$ has an even number of `a`s, state O iff odd". Proving only the E part fails, because the step into E comes from O.

---

## 8. Checking a Claim by Program

A program can find a counterexample quickly. It cannot replace the proof.

```python
def reverse(w):
    return w[::-1]

words = ["", "a", "ab", "abc", "xyzz"]
bad = [(x, y) for x in words for y in words
       if reverse(x + y) != reverse(y) + reverse(x)]
print("pairs checked:", len(words) ** 2)
print("counterexamples:", bad)
```

```text
pairs checked: 25
counterexamples: []
```

---

## 9. Common Mistakes

- **Skipping the basis.** The step alone proves nothing. "$n = n + 1$" passes the step (if $k = k+1$ then $k+1 = k+2$) but has no true basis.
- **Assuming what you must prove.** The IH is about $k$, never about $k+1$.
- **Never using the IH.** Then either the proof is wrong or induction was not needed.
- **Basis too small.** If the step needs both $k$ and $k-1$, prove two base cases.
- **Starting the step from the smaller object and only growing it one way.** In structural proofs, start with an arbitrary large object and break it down, so no object is missed.

---

## Exam notes

**Memorise**

- The three parts: basis, inductive hypothesis, inductive step. Label each.
- Weak induction assumes $P(k)$. Strong induction assumes all of $P(n_0)$ to $P(k)$.
- Structural induction: one case per rule of the recursive definition.

**Likely questions**

1. Prove $1 + 3 + 5 + \dots + (2n-1) = n^2$.
   - Basis $1 = 1^2$. Step: $k^2 + (2k+1) = (k+1)^2$.
2. Prove $n^3 - n$ is divisible by 3.
   - $(k+1)^3 - (k+1) = (k^3 - k) + 3(k^2 + k)$; both terms are divisible by 3.
3. When is strong induction needed?
   - When the step uses a case other than the immediately previous one.
4. Prove $\lvert xy \rvert = \lvert x \rvert + \lvert y \rvert$.
   - Induct on $y$: true for $\varepsilon$; $\lvert x(wa) \rvert = \lvert xw \rvert + 1 = \lvert x \rvert + \lvert w \rvert + 1$.
