---
title: "Unification"
summary: "Substitutions, the most general unifier, the unification algorithm with the occurs check, and hand worked and coded examples."
---

# Unification

**Unification** finds a substitution that makes two logical expressions **identical**. It is what lets a rule about "any x" apply to a particular object.

$$\text{UNIFY}(p, q) = \theta \quad \text{such that} \quad p\theta = q\theta$$

---

## 1. Substitutions

A substitution $\theta = \{x/A,\; y/f(B)\}$ replaces each variable by a term. Read `x/A` as "x is replaced by A".

- A substitution that makes the two expressions equal is a **unifier**.
- The **most general unifier (MGU)** commits to as little as possible. Every other unifier is obtained from it by substituting further. The MGU is unique up to renaming of variables.

**Example:** `P(x)` and `P(y)`. `{x/A, y/A}` unifies them, but `{x/y}` is more general.

---

## 2. Rules of the Algorithm

Compare the two expressions from left to right.

| Case | Action |
| :--- | :--- |
| Identical | Nothing to do |
| One is a variable $x$, other a term $t$ | Bind $x/t$, unless $x$ occurs in $t$ |
| Both compound, same symbol and arity | Unify arguments one by one, applying bindings as you go |
| Different constants, symbols or arity | **Fail** |

- A **constant** never unifies with a different constant.
- **Occurs check:** `x` cannot unify with `f(x)`; the substitution would be infinitely long.
- **Standardise apart** first: rename variables so two clauses do not share names by accident.

---

## 3. Worked Example 1: Step by Step

Unify $P(x, f(y), y)$ with $P(a, z, g(x))$.

| Step | Pair compared | Action | $\theta$ so far |
| :---: | :--- | :--- | :--- |
| 1 | $x$ and $a$ | bind | {x/a} |
| 2 | $f(y)$ and $z$ | bind z | {x/a, z/f(y)} |
| 3 | $y$ and $g(x)$, which is $g(a)$ | bind y | {x/a, z/f(y), y/g(a)} |
| 4 | compose | replace y inside z | {x/a, z/f(g(a)), y/g(a)} |

Check: both become $P(a, f(g(a)), g(a))$.

## 4. Worked Example 2: Failures

| Pair | Why it fails |
| :--- | :--- |
| `Knows(John, x)`, `Knows(x, Eve)` | x must be both John and Eve. Renaming the second x fixes it |
| `Q(x)`, `Q(f(x))` | occurs check |
| `R(a, x)`, `R(b, x)` | constants a and b differ |

With standardising apart, `Knows(John, x)` and `Knows(x17, Eve)` unify with `{x17/John, x/Eve}`.

---

## 5. Code

Variables start with `?`; compound terms are tuples. The output shows names without the `?`.

```python
# variables are strings starting with '?', compound terms are tuples (functor, args...)
def is_var(t):
    return isinstance(t, str) and t.startswith('?')

def walk(t, s):
    while is_var(t) and t in s:
        t = s[t]
    return t

def occurs(v, t, s):
    t = walk(t, s)
    return t == v or (isinstance(t, tuple) and any(occurs(v, a, s) for a in t[1:]))

def unify(x, y, s):
    if s is None:
        return None
    x, y = walk(x, s), walk(y, s)
    if x == y:
        return s
    if is_var(x):
        return None if occurs(x, y, s) else {**s, x: y}
    if is_var(y):
        return unify(y, x, s)
    if isinstance(x, tuple) and isinstance(y, tuple) and x[0] == y[0] and len(x) == len(y):
        for a, b in zip(x[1:], y[1:]):
            s = unify(a, b, s)
        return s
    return None

def show(t, s):
    t = walk(t, s)
    if isinstance(t, tuple):
        return f"{t[0]}({', '.join(show(a, s) for a in t[1:])})"
    return t.lstrip('?')

pairs = [
    (('Knows', 'John', '?x'), ('Knows', 'John', 'Jane')),
    (('Knows', 'John', '?x'), ('Knows', '?y', 'Bill')),
    (('Knows', 'John', '?x'), ('Knows', '?y', ('Mother', '?y'))),
    (('Knows', 'John', '?x'), ('Knows', '?x', 'Eve')),
    (('P', '?x', ('f', '?y'), '?y'), ('P', 'a', '?z', ('g', '?x'))),
    (('Q', '?x'), ('Q', ('f', '?x'))),
    (('R', 'a', '?x'), ('R', 'b', '?x')),
]
for a, b in pairs:
    s = unify(a, b, {})
    mgu = "FAIL" if s is None else "{" + ", ".join(f"{v[1:]}/{show(v, s)}" for v in s) + "}"
    print(f"{show(a, {}):22s} {show(b, {}):28s} {mgu}")
```

Output:

```text
Knows(John, x)         Knows(John, Jane)            {x/Jane}
Knows(John, x)         Knows(y, Bill)               {y/John, x/Bill}
Knows(John, x)         Knows(y, Mother(y))          {y/John, x/Mother(John)}
Knows(John, x)         Knows(x, Eve)                FAIL
P(x, f(y), y)          P(a, z, g(x))                {x/a, z/f(g(a)), y/g(a)}
Q(x)                   Q(f(x))                      FAIL
R(a, x)                R(b, x)                      FAIL
```

---

## 6. Where Unification Is Used

- Generalised modus ponens (forward and backward chaining).
- Resolution: finding complementary literals.
- Logic programming (Prolog).
- Type inference in compilers.

**Worked use:** rule $King(x) \wedge Greedy(x) \Rightarrow Evil(x)$ with facts $King(John)$ and $Greedy(y)$ for all y.

1. Unify $King(x)$ with $King(John)$: {x/John}.
2. Unify $Greedy(John)$ with $Greedy(y)$: {y/John}.
3. Conclude $Evil(John)$.

## 7. Common Mistakes

- Binding a constant: `John/x` is written the wrong way round; the **variable** is replaced.
- Forgetting to apply earlier bindings before comparing the next pair.
- Skipping the occurs check.
- Unifying a positive with a negative literal directly. Unify their atoms; the sign is handled by resolution.
- Giving a unifier that is not most general.

## Exam notes

**Memorise**

- Definition of unifier and MGU.
- Occurs check.
- Fail on different function symbols, arity or constants.

**Likely questions**

1. **Find the MGU of `P(x, B)` and `P(A, y)`.** {x/A, y/B}.
2. **Can `f(x, x)` unify with `f(A, B)`?** No: x cannot be both.
3. **What is the occurs check for?** To reject bindings like x/f(x).
4. **MGU of `Parent(x, Mother(x))` and `Parent(Ravi, y)`?** {x/Ravi, y/Mother(Ravi)}.
