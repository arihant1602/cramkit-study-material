---
title: "Regular Expressions"
summary: "Syntax, meaning and precedence of regular expressions, algebraic laws, a library of worked patterns and the practical regex notation used by tools."
---

# Regular Expressions

A **regular expression** (RE) describes a language by an algebraic formula instead of a machine.

---

## 1. Definition

| Expression | Language |
| :--- | :--- |
| $\varnothing$ | the empty set |
| $\varepsilon$ | $\{\varepsilon\}$ |
| $a$, for $a \in \Sigma$ | $\{a\}$ |
| $r + s$ | $L(r) \cup L(s)$ |
| $rs$ | $L(r)L(s)$ |
| $r^*$ | $L(r)^*$ |
| $(r)$ | $L(r)$ |

**Precedence:** star first, then concatenation, then union. So $a + bc^*$ means $a + (b(c^*))$.

**Notation:** these notes use $+$ for union, as in the textbook. Tools write `|` and use `+` for "one or more".

---

## 2. Worked Examples

Each row was checked against its description on every binary string up to length 11.

| Expression | Language over {0, 1} |
| :---: | :---: |
| `(0+1)*01` | ends in 01 |
| `0(0+1)*0+0` | starts and ends with 0 |
| `((0+1)(0+1))*` | even length |
| `1*(01*01*)*` | even number of 0s |
| `(0+10)*(1+ε)` | no two consecutive 1s |
| `(0+1)*1(0+1)(0+1)` | third symbol from the end is 1 |
| `0*10*10*` | exactly two 1s |
| `(0+1)*00(0+1)*` | contains 00 |
| `(1+01)*(0+ε)` | no substring 00 |

### How to build one

1. List the shapes a member can take.
2. Write one term per shape.
3. Join alternatives with $+$, pieces with concatenation, repetition with $*$.
4. Test $\varepsilon$, a short member and a short non-member.

**Example A: even number of 0s.** Ones may appear freely. Zeros come in pairs: $1^*(01^*01^*)^*$.

**Example B: no two consecutive 1s.** Every 1 is followed by 0, except possibly the last: $(0+10)^*(1+\varepsilon)$.

**Example C: at least one a and at least one b** over $\{a,b,c\}$:

$$\Sigma^* a \Sigma^* b \Sigma^* + \Sigma^* b \Sigma^* a \Sigma^*, \quad \Sigma = a+b+c$$

---

## 3. Algebraic Laws

| Law | Identity |
| :--- | :--- |
| Commutative (union) | $r + s = s + r$ |
| Associative | $(r+s)+t = r+(s+t)$, $(rs)t = r(st)$ |
| Identity | $r + \varnothing = r$, $\varepsilon r = r \varepsilon = r$ |
| Annihilator | $\varnothing r = r \varnothing = \varnothing$ |
| Idempotent | $r + r = r$ |
| Distributive | $r(s+t) = rs + rt$, $(r+s)t = rt + st$ |
| Closure | $(r^*)^* = r^*$, $\varnothing^* = \varepsilon$, $\varepsilon^* = \varepsilon$ |
| Unrolling | $r^* = \varepsilon + rr^*$ |
| Sum star | $(r+s)^* = (r^* s^*)^* = r^*(sr^*)^*$ |
| Shifting | $r(sr)^* = (rs)^* r$ |

> [!WARNING]
> Concatenation is **not** commutative, and $(r+s)^* \ne r^* + s^*$. The string $ab$ is in the first and not the second.

### Worked simplification

$$\varepsilon + 1^*(011)^*\,\big(1^*(011)^*\big)^* = \big(1^*(011)^*\big)^* = (1 + 011)^*$$

Step 1 uses $\varepsilon + rr^* = r^*$ with $r = 1^*(011)^*$. Step 2 uses $(r^*s^*)^* = (r+s)^*$ with $r = 1$, $s = 011$.

---

## 4. Practical Regex Notation

| Tool syntax | Meaning | Textbook form |
| :--- | :--- | :--- |
| `a\|b` | a or b | $a+b$ |
| `a*` | zero or more | $a^*$ |
| `a+` | one or more | $aa^*$ |
| `a?` | optional | $\varepsilon + a$ |
| `[a-z]` | character class | $a+b+\dots+z$ |
| `[^0-9]` | any character except a digit | union of the rest |
| `.` | any character but newline | union of all |
| `a{3}` | exactly three | $aaa$ |
| `^ $` | start and end of line | anchors |

```python
import re
tests = {
    "identifier": (r"[A-Za-z_]\w*", ["x1", "_tmp", "9lives"]),
    "integer":    (r"[+-]?\d+",     ["42", "-7", "4.5"]),
    "date":       (r"\d{2}-\d{2}-\d{4}", ["05-01-2026", "5-1-2026"]),
}
for name, (pattern, words) in tests.items():
    for w in words:
        print(f"{name:10} {w:12} {bool(re.fullmatch(pattern, w))}")
```

```text
identifier x1           True
identifier _tmp         True
identifier 9lives       False
integer    42           True
integer    -7           True
integer    4.5          False
date       05-01-2026   True
date       5-1-2026     False
```

> [!NOTE]
> Features such as backreferences `\1` in real tools go **beyond** regular languages.

---

## 5. Common Mistakes

- Reading $01^*$ as $(01)^*$.
- Forgetting $\varepsilon$ when the language contains it.
- Writing an expression that accepts all members but also non-members.
- Using counting such as $a^n b^n$; an RE cannot express it.

---

## Exam notes

**Memorise**

- Precedence: star, concatenation, union.
- $\varnothing^* = \varepsilon$, $\varnothing r = \varnothing$, $(r+s)^* = (r^*s^*)^*$.
- Arden: $R = Q + RP$ with $\varepsilon \notin L(P)$ has the unique solution $R = QP^*$.

**Likely questions**

1. RE for binary strings with at least two 0s?
   - $(0+1)^*0(0+1)^*0(0+1)^*$.
2. RE for strings of length at most 2?
   - $(\varepsilon+0+1)(\varepsilon+0+1)$.
3. Is $(a^*b^*)^* = (a+b)^*$?
   - Yes.
4. RE for strings that begin and end with the same symbol?
   - $0(0+1)^*0 + 1(0+1)^*1 + 0 + 1$.
