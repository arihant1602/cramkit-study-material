---
title: "Regular Languages and the Pumping Lemma"
summary: "Closure and decision properties of regular languages, a rigorous proof of the pumping lemma and fully worked non-regularity proofs."
---

# Regular Languages and the Pumping Lemma

A language is **regular** if it has a DFA, equivalently an NFA, ε-NFA or regular expression.

---

## 1. Closure Properties

| Operation | Construction |
| :--- | :--- |
| Union, concatenation, star | regular expression operators |
| Complement | swap accepting states of a complete DFA |
| Intersection | product automaton, or $\overline{\overline{L} \cup \overline{M}}$ |
| Difference | $L \cap \overline{M}$ |
| Reversal | reverse all arrows; old start accepts; new start with ε to old finals |
| Homomorphism | replace each symbol $a$ in the RE by $h(a)$ |
| Inverse homomorphism | DFA with $\delta'(q, a) = \hat\delta(q, h(a))$ |

---

## 2. Decision Properties

| Question | Method |
| :--- | :--- |
| Is $w \in L$? | run the DFA |
| Is $L$ empty? | is any accepting state reachable from the start |
| Is $L$ infinite? | is there a cycle on some path from start to an accepting state |
| Is $L = M$? | minimise both, or table filling on the start states |

---

## 3. The Pumping Lemma

**Statement.** If $L$ is regular then there is a constant $p \ge 1$ such that every $w \in L$ with $\lvert w \rvert \ge p$ can be written $w = xyz$ where

1. $y \ne \varepsilon$,
2. $\lvert xy \rvert \le p$,
3. $x y^k z \in L$ for **all** $k \ge 0$.

**Proof.** Let $A$ be a DFA for $L$ with $p$ states. Take $w = a_1 a_2 \cdots a_m \in L$ with $m \ge p$. Let $r_i = \hat\delta(q_0, a_1 \cdots a_i)$ for $i = 0, \dots, p$. These are $p+1$ states from a set of size $p$, so by the pigeonhole principle $r_i = r_j$ for some $0 \le i < j \le p$.

Put $x = a_1 \cdots a_i$, $y = a_{i+1} \cdots a_j$, $z = a_{j+1} \cdots a_m$.

- $\lvert y \rvert = j - i \ge 1$ and $\lvert xy \rvert = j \le p$.
- $\hat\delta(q_0, x) = r_i$, and $\hat\delta(r_i, y) = r_j = r_i$. By induction on $k$, $\hat\delta(r_i, y^k) = r_i$.
- So $\hat\delta(q_0, x y^k z) = \hat\delta(r_i, z) = \hat\delta(q_0, w) \in F$. $\blacksquare$

```mermaid
flowchart LR
    q0(("start")) -->|x| r(("repeated state"))
    r -->|y| r
    r -->|z| f(("accept"))
```

---

## 4. Using It: The Adversary Game

The lemma is used only to show a language is **not** regular, by contradiction.

| Turn | Who | Chooses |
| :---: | :--- | :--- |
| 1 | opponent | $p$ (you do not get to fix it) |
| 2 | you | $w \in L$ with $\lvert w \rvert \ge p$ |
| 3 | opponent | any split $xyz$ obeying rules 1 and 2 |
| 4 | you | $k$ such that $xy^kz \notin L$ |

You win if you can answer **every** split.

---

## 5. Worked Proof 1: $L = \{0^n 1^n \mid n \ge 0\}$

Suppose $L$ is regular with constant $p$. Take $w = 0^p 1^p$.

Since $\lvert xy \rvert \le p$, both $x$ and $y$ consist of 0s only, so $y = 0^m$ with $m \ge 1$.

With $k = 0$: $xz = 0^{p-m} 1^p$. As $m \ge 1$ the counts differ, so $xz \notin L$. Contradiction. $L$ is not regular. $\blacksquare$

## 6. Worked Proof 2: Perfect Squares $\{1^{n^2}\}$

Take $w = 1^{p^2}$. Then $y = 1^m$ with $1 \le m \le p$.

$\lvert xy^2z \rvert = p^2 + m$, and

$$p^2 < p^2 + m \le p^2 + p < (p+1)^2$$

No square lies strictly between consecutive squares, so $xy^2z \notin L$. $\blacksquare$

## 7. Worked Proof 3: Copy Language $\{ww \mid w \in \{0,1\}^*\}$

Take $s = 0^p 1 0^p 1$. Then $y = 0^m$, $m \ge 1$, inside the first block of 0s.

$xz = 0^{p-m} 1 0^p 1$. It has length $2p + 2 - m$. If $m$ is odd the length is odd, so it is not of the form $ww$. If $m$ is even, the first half has length $p + 1 - m/2$, which is at most $p$. The first 1 is at position $p - m + 1$, so it lies in the first half, and the only other 1 is last. So the first half contains exactly one 1 followed by $m/2 \ge 1$ zeros, so it ends in 0, while the second half ends in 1. The halves differ. $\blacksquare$

## 8. Worked Proof 4: Primes $\{1^n \mid n \text{ prime}\}$

Take $w = 1^n$ with $n$ a prime, $n \ge p+2$ (there are infinitely many primes). Let $y = 1^m$, $1 \le m \le p$.

Choose $k = n - m$, which is at least 2. Then

$$\lvert xy^kz \rvert = (n - m) + km = (n-m) + (n-m)m = (n-m)(1+m)$$

Both factors are at least 2, so the length is composite. $\blacksquare$

## 9. Worked Proof 5: Using Closure Instead

$M = \{w \in \{0,1\}^* \mid n_0(w) = n_1(w)\}$.

If $M$ were regular, then $M \cap 0^*1^*$ would be regular. But that is $\{0^n1^n\}$, shown not regular above. So $M$ is not regular. $\blacksquare$

---

## 10. The Converse Is False

A language can satisfy the pumping condition and still be non-regular. Example:

$$L = \{ a\,b^n c^n \mid n \ge 0 \} \cup \{ a^i w \mid i \ne 1,\; w \in \{b,c\}^* \}$$

Every long string can be pumped (pump the first letter or the first block of `a`s suitably), yet $L \cap ab^*c^* = \{ab^nc^n\}$ is not regular.

Why the pumping works with $p = 2$: if $w$ starts with exactly one `a`, pump that `a` ($k = 0$ or $k \ge 2$ lands in the second part). If it starts with exactly two `a`s, take $y = aa$. If it starts with three or more, take $y = a$. If it has no `a`, take $y$ as the first letter.

---

## 11. Common Mistakes

- Choosing $p$ or the split yourself.
- Choosing a $w$ that depends on nothing, such as $0011$. It must have length at least $p$.
- Ignoring $\lvert xy \rvert \le p$, which is what pins down $y$.
- "It satisfies the lemma, so it is regular." Wrong direction.
- Claiming any language with a count is non-regular. "Even number of 0s" is regular.

---

## Exam notes

**Memorise**

- The three conditions and the pigeonhole proof.
- Standard choices: $0^p1^p$, $1^{p^2}$, $0^p10^p1$.

**Likely questions**

1. Is $\{0^n1^m \mid n, m \ge 0\}$ regular?
   - Yes: $0^*1^*$.
2. Is every finite language regular?
   - Yes: union of its strings. The lemma holds with $p$ longer than every string.
3. Is every subset of a regular language regular?
   - No: $\{0^n1^n\} \subset 0^*1^*$.
4. Show palindromes over $\{0,1\}$ are not regular.
   - Take $0^p10^p$; pumping changes only the left block, so it is no longer a palindrome.
