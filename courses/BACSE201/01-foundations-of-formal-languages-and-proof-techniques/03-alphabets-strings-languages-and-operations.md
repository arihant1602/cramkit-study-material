---
title: "Alphabets, Strings, Languages and Operations"
summary: "The basic objects of formal language theory and the operations on them: concatenation, powers, Kleene closure, reversal, complement, homomorphism and prefixes."
---

# Alphabets, Strings, Languages and Operations

A computer problem with a yes or no answer can be phrased as: **is this string in this set?** That set is a language. The whole course is about which machines and grammars can describe which sets.

---

## 1. Alphabet and String

- **Alphabet** $\Sigma$: a finite, non-empty set of symbols. Examples: $\{0,1\}$, $\{a,b,c\}$, the ASCII characters.
- **String** (word): a finite sequence of symbols from $\Sigma$.
- **Empty string** $\varepsilon$: the string of length 0.
- **Length** $\lvert w \rvert$: number of symbol positions. $\lvert 0110 \rvert = 4$, $\lvert \varepsilon \rvert = 0$.
- $n_a(w)$: number of occurrences of $a$ in $w$.

### Concatenation and powers

- $xy$ is $x$ followed by $y$. It is associative, **not commutative**.
- $\varepsilon w = w \varepsilon = w$.
- $\lvert xy \rvert = \lvert x \rvert + \lvert y \rvert$.
- $w^0 = \varepsilon$, $w^{k+1} = w^k w$. So $(ab)^3 = ababab$.

---

## 2. Prefix, Suffix, Substring

For $w = xyz$: $x$ is a **prefix**, $z$ a **suffix**, $y$ a **substring**. A **proper** one is not equal to $w$.

### Worked Example 1: w = abab

| Kind | Set |
| :--- | :--- |
| Prefixes | {ε, a, ab, aba, abab} |
| Suffixes | {ε, b, ab, bab, abab} |
| Substrings | {ε, a, b, ab, ba, aba, bab, abab} |

There are 8 distinct substrings.

A string of length $n$ has $n+1$ prefixes and $n+1$ suffixes. If all symbols differ, it has $n(n+1)/2 + 1$ substrings.

A **subsequence** may skip symbols: $aa$ is a subsequence of $abab$ but not a substring.

---

## 3. Sets of Strings

| Notation | Meaning |
| :--- | :--- |
| $\Sigma^k$ | all strings of length exactly $k$; there are $\lvert \Sigma \rvert^k$ |
| $\Sigma^0$ | $\{\varepsilon\}$ |
| $\Sigma^*$ | all strings of every length |
| $\Sigma^+$ | $\Sigma^* - \{\varepsilon\}$ |

A **language** $L$ is any subset of $\Sigma^*$.

> [!IMPORTANT]
> $\varnothing$ has no strings. $\{\varepsilon\}$ has one string. $\varepsilon$ is a string, not a language.

---

## 4. Operations on Languages

| Operation | Definition |
| :--- | :--- |
| Union | $L \cup M = \{w \mid w \in L \text{ or } w \in M\}$ |
| Intersection | $L \cap M$ |
| Difference | $L - M$ |
| Complement | $\overline{L} = \Sigma^* - L$ |
| Concatenation | $LM = \{xy \mid x \in L,\; y \in M\}$ |
| Power | $L^0 = \{\varepsilon\}$, $L^{k+1} = L^k L$ |
| Kleene closure | $L^* = \bigcup_{k \ge 0} L^k$ |
| Positive closure | $L^+ = \bigcup_{k \ge 1} L^k$ |
| Reversal | $L^R = \{w^R \mid w \in L\}$ |
| Quotient | $L / M = \{x \mid xy \in L \text{ for some } y \in M\}$ |

### Worked Example 2: A = {a, ab} and B = {ε, b}

| Expression | Result |
| :--- | :--- |
| $A \cup B$ | {ε, a, b, ab} |
| $AB$ | {a, ab, abb} |
| $BA$ | {a, ab, ba, bab} |
| $A^2$ | {aa, aab, aba, abab} |
| $A^R$ | {a, ba} |
| strings of $A^*$ with length at most 4 | {ε, a, aa, ab, aaa, aab, aba, aaab, aaba, abaa, abab} |

- $AB$ has only 3 strings, not $2 \times 2 = 4$: $ab$ arises twice, as $a \cdot b$ and as $ab \cdot \varepsilon$.
- So $\lvert LM \rvert \le \lvert L \rvert \cdot \lvert M \rvert$.
- $AB \ne BA$.

---

## 5. Identities

| Identity | Note |
| :--- | :--- |
| $L \varnothing = \varnothing L = \varnothing$ | $\varnothing$ is the zero of concatenation |
| $L\{\varepsilon\} = L$ | $\{\varepsilon\}$ is the one |
| $\varnothing^* = \{\varepsilon\}$ | because $L^0 = \{\varepsilon\}$ |
| $\{\varepsilon\}^* = \{\varepsilon\}$ | |
| $(L^*)^* = L^*$ | |
| $L^+ = L L^*$ | |
| $L(M \cup N) = LM \cup LN$ | distributes over union |
| $L(M \cap N) \subseteq LM \cap LN$ | equality can fail |

**Why the last one can fail:** take $L = \{a, ab\}$, $M = \{b\}$, $N = \{\varepsilon\}$. Then $M \cap N = \varnothing$, so the left side is empty. But $ab \in LM$ (as $a \cdot b$) and $ab \in LN$ (as $ab \cdot \varepsilon$).

$L^+$ contains $\varepsilon$ exactly when $L$ does.

---

## 6. Homomorphism

A **homomorphism** $h$ replaces each symbol by a fixed string, and extends by $h(xy) = h(x)h(y)$.

- With $h(0) = ab$, $h(1) = \varepsilon$: $h(0110) = ab \cdot \varepsilon \cdot \varepsilon \cdot ab = abab$.
- **Inverse homomorphism:** $h^{-1}(L) = \{w \mid h(w) \in L\}$.
- Here $h^{-1}(\{abab\})$ is the set of strings with exactly two 0s and any number of 1s.

---

## 7. Languages as Decision Problems

| Problem | Language |
| :--- | :--- |
| Is this binary number even? | strings ending in 0 |
| Are the brackets balanced? | balanced bracket strings |
| Is this number prime? | $\{10, 11, 101, 111, 1011, \dots\}$ (binary primes) |
| Is this C program syntactically valid? | all valid C programs |

---

## 8. Program: The Operations in Python

```python
def concat(A, B):
    return {x + y for x in A for y in B}

def star(A, max_len):
    result, frontier = {""}, {""}
    while frontier:
        frontier = {w for w in concat(frontier, A) if len(w) <= max_len} - result
        result |= frontier
    return result

def show(S):
    return [w or "eps" for w in sorted(S, key=lambda w: (len(w), w))]

A, B = {"a", "ab"}, {"", "b"}
print("AB =", show(concat(A, B)))
print("BA =", show(concat(B, A)))
print("A* up to 4 =", show(star(A, 4)))
print("empty* =", show(star(set(), 4)))
```

```text
AB = ['a', 'ab', 'abb']
BA = ['a', 'ab', 'ba', 'bab']
A* up to 4 = ['eps', 'a', 'aa', 'ab', 'aaa', 'aab', 'aba', 'aaaa', 'aaab', 'aaba', 'abaa', 'abab']
empty* = ['eps']
```

---

## 9. Common Mistakes

- Treating $\varnothing$ and $\{\varepsilon\}$ as the same.
- Thinking $L^*$ can be empty. It always contains $\varepsilon$.
- Writing $(LM)^R = L^R M^R$. The correct rule is $(LM)^R = M^R L^R$.
- Confusing $L^2 = \{xy\}$ with $\{xx\}$. The two pieces are chosen independently.
- Thinking a language must be infinite. $\{a, bb\}$ is a language.

---

## Exam notes

**Memorise**

- Definitions of alphabet, string, language, $\Sigma^*$, $L^*$, $L^+$.
- $\lvert \Sigma^k \rvert = \lvert \Sigma \rvert^k$.
- $\varnothing^* = \{\varepsilon\}$ and $L\varnothing = \varnothing$.

**Likely questions**

1. How many strings of length at most 3 over $\{0,1\}$?
   - $1 + 2 + 4 + 8 = 15$.
2. When is $L^+ = L^*$?
   - When $\varepsilon \in L$.
3. Is $(L \cup M)^* = L^* \cup M^*$?
   - No. With $L = \{a\}$, $M = \{b\}$, the string $ab$ is only on the left.
4. Complement of "starts with 0" over $\{0,1\}$?
   - $\varepsilon$ together with all strings starting with 1.
