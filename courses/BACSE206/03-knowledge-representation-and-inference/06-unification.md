---
title: "Unification and Generalised Modus Ponens"
summary: "Finding substitutions that make expressions identical, the occurs check and lifted modus ponens."
---

# Unification and Generalised Modus Ponens

## The idea in plain language

A rule says something about $x$; a fact talks about Ravi. To use the rule we must find what $x$ should be. **Unification** finds a **substitution** that makes two expressions identical.

## Definitions

- A **substitution** $\theta = \{x/Ravi\}$ replaces variables by terms.
- $\text{UNIFY}(p,q) = \theta$ such that $p\theta = q\theta$.
- The **most general unifier (MGU)** commits to as little as possible; it is unique up to renaming.

## Algorithm

Compare the two expressions left to right.

1. Identical: nothing to do.
2. A variable $v$ and a term $t$: if $v$ is already bound, unify its value with $t$; if $v$ occurs inside $t$, **fail** (occurs check); otherwise bind $v/t$.
3. Two compound terms: same functor and same number of arguments, then unify argument by argument.
4. Otherwise fail.

## Worked examples

Lower case letters $x, y, z$ are variables.

| $p$ | $q$ | MGU or failure |
|---|---|---|
| Knows(Ravi, x) | Knows(Ravi, Meena) | {x/Meena} |
| Knows(Ravi, x) | Knows(y, Sara) | {y/Ravi, x/Sara} |
| Knows(Ravi, x) | Knows(y, Mother(y)) | {y/Ravi, x/Mother(Ravi)} |
| Knows(Ravi, x) | Knows(x, Sara) | fail: x cannot be both Ravi and Sara |
| Knows(Ravi, x) | Knows(x1, Sara) | {x1/Ravi, x/Sara} |
| Q(x, x) | Q(y, F(y)) | fail: occurs check, y inside F(y) |
| P(A, x) | P(B, y) | fail: different constants |

The fourth and fifth rows show **standardising apart**: rename variables in different sentences so that they do not clash.

### A longer case

Unify $P(x, F(y), y)$ with $P(G(z), F(A), z)$.

| Step | Pair | Substitution |
|---|---|---|
| 1 | $x$, $G(z)$ | {x/G(z)} |
| 2 | $F(y)$, $F(A)$ gives $y$, $A$ | {x/G(z), y/A} |
| 3 | $y$, $z$; $y$ is $A$, so $z$ with $A$ | {x/G(A), y/A, z/A} |

Both become $P(G(A), F(A), A)$.

## Code

```python
def is_var(t):
    return isinstance(t, str) and t[0] in "xyz"

def occurs(v, t, s):
    if is_var(t) and t in s:
        return occurs(v, s[t], s)
    if v == t:
        return True
    return isinstance(t, tuple) and any(occurs(v, a, s) for a in t[1:])

def unify(a, b, s):
    if s is None:
        return None
    if is_var(a) and a in s:
        return unify(s[a], b, s)
    if is_var(b) and b in s:
        return unify(a, s[b], s)
    if a == b:
        return s
    if is_var(a):
        return None if occurs(a, b, s) else {**s, a: b}
    if is_var(b):
        return unify(b, a, s)
    if isinstance(a, tuple) and isinstance(b, tuple) and a[0] == b[0] and len(a) == len(b):
        for p, q in zip(a[1:], b[1:]):
            s = unify(p, q, s)
        return s
    return None

p = ("P", "x", ("F", "y"), "y")
q = ("P", ("G", "z"), ("F", "A"), "z")
print(unify(p, q, {}))
```

Output: `{'x': ('G', 'z'), 'y': 'A', 'z': 'A'}`. Applying it repeatedly gives x = G(A).

## Generalised modus ponens (GMP)

For atomic $p_i'$, $p_i$, $q$ with $p_i'\theta = p_i\theta$ for all $i$:

$$\frac{p_1', \dots, p_n', \quad (p_1 \land \dots \land p_n \Rightarrow q)}{q\theta}$$

Example: facts $Student(Asha)$, $\forall y\, Likes(y, AI)$; rule $Student(x) \land Likes(x, AI) \Rightarrow Enrolls(x, AI)$. With $\theta = \{x/Asha, y/Asha\}$ we infer $Enrolls(Asha, AI)$.

GMP is a **lifted** form of modus ponens: it works directly with variables, without listing all ground instances. It is sound.

## Worked example: chaining two unifications

Rules and facts: $Parent(x,y) \land Parent(y,z) \Rightarrow Grandparent(x,z)$, $Parent(Sam, Mira)$, $Parent(Mira, Dev)$.

1. Unify $Parent(x,y)$ with $Parent(Sam,Mira)$: {x/Sam, y/Mira}.
2. Apply it to the second premise: $Parent(Mira, z)$.
3. Unify with $Parent(Mira,Dev)$: {z/Dev}.
4. Apply everything to the head: $Grandparent(Sam, Dev)$.

If step 1 had picked $Parent(Mira,Dev)$, the second premise would be $Parent(Dev,z)$, which matches no fact, so the engine backs up and tries another fact.

## Common mistakes

- Binding a constant to a constant.
- Forgetting to apply earlier bindings to later terms.
- Skipping the occurs check.
- Treating the same variable name in two sentences as the same variable.

## Exam notes

**Memorise**

- [ ] MGU, occurs check, standardising apart
- [ ] GMP schema

**Likely questions**

1. **Unify P(x, B) and P(A, y).** {x/A, y/B}.
2. **Can x unify with F(x)?** No, occurs check.
3. **Why the MGU?** It keeps the conclusion as general as possible.
4. **What is lifting?** Raising propositional rules to FOL using unification.
