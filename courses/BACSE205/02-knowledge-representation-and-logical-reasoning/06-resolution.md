---
title: "Resolution"
summary: "The resolution rule, proof by refutation in propositional and first-order logic, completeness, search strategies and worked proofs."
---

# Resolution

**Resolution** is a single inference rule that, combined with search, is enough to prove anything entailed by a knowledge base in clause form (**refutation complete**).

---

## 1. The Rule

**Propositional:**

$$\frac{\ell \vee A, \qquad \lnot\ell \vee B}{A \vee B}$$

The two clauses must contain **complementary literals**. The result is the **resolvent**.

**First-order:** if atoms $\ell_1$ and $\ell_2$ unify with MGU $\theta$, then

$$\frac{\ell_1 \vee A, \qquad \lnot\ell_2 \vee B}{(A \vee B)\theta}$$

**Factoring:** merge literals in one clause that unify, for example $P(x) \vee P(A)$ becomes $P(A)$.

---

## 2. Proof by Refutation

To show $KB \models \alpha$, show $KB \wedge \lnot\alpha$ is unsatisfiable.

1. Convert KB to CNF.
2. Add the CNF of $\lnot\alpha$.
3. Repeatedly resolve pairs of clauses.
4. **Empty clause** derived: $\alpha$ is entailed.
5. No new clause possible: $\alpha$ is **not** entailed.

---

## 3. Worked Example 1: Propositional

KB:

- Rain implies wet: $\lnot R \vee W$
- Wet implies slippery: $\lnot W \vee L$
- Rain or sprinkler: $R \vee S$
- Sprinkler implies wet: $\lnot S \vee W$

**Query: L.** Add $\lnot L$.

```mermaid
flowchart TD
    c1["~R v W"] --> r1["S v W"]
    c3["R v S"] --> r1
    c2["~W v L"] --> r2["~W"]
    c5["~L (negated query)"] --> r2
    r1 --> r3["W"]
    c4["~S v W"] --> r3
    r2 --> r4["empty clause"]
    r3 --> r4
```

The program performs the same proof, then tries the query R.

```python
def neg(l):
    return l[1:] if l.startswith('~') else '~' + l

def fmt(c):
    return ' v '.join(sorted(c, key=lambda l: l.lstrip('~'))) if c else 'EMPTY'

def resolution(clauses):
    cl = [frozenset(c) for c in clauses]
    parents = {}
    i = 0
    while i < len(cl):                      # saturation in order of creation
        for j in range(i):
            for lit in sorted(cl[i]):
                if neg(lit) in cl[j]:
                    r = (cl[i] - {lit}) | (cl[j] - {neg(lit)})
                    if any(neg(l) in r for l in r) or r in cl:
                        continue
                    parents[len(cl)] = (j, i)
                    cl.append(r)
                    if not r:
                        return cl, parents
        i += 1
    return cl, parents

def proof(clauses):
    cl, par = resolution(clauses)
    if cl[-1]:
        print("  no empty clause: the query is NOT entailed"); return
    used = set()
    def mark(k):
        used.add(k)
        for p in par.get(k, ()):
            mark(p)
    mark(len(cl) - 1)
    num = {k: n + 1 for n, k in enumerate(sorted(used))}
    for k in sorted(used):
        why = f"resolve {num[par[k][0]]}, {num[par[k][1]]}" if k in par else "given"
        print(f"  {num[k]:2d}. {fmt(cl[k]):18s} {why}")

# KB: Rain -> Wet, Wet -> Slippery, Rain v Sprinkler, Sprinkler -> Wet
KB = [['~R', 'W'], ['~W', 'L'], ['R', 'S'], ['~S', 'W']]
print("Query L (slippery): add ~L")
proof(KB + [['~L']])
print("Query R (rain): add ~R")
proof(KB + [['~R']])
```

Output:

```text
Query L (slippery): add ~L
   1. ~R v W             given
   2. L v ~W             given
   3. R v S              given
   4. ~S v W             given
   5. ~L                 given
   6. S v W              resolve 1, 3
   7. ~W                 resolve 2, 5
   8. W                  resolve 4, 6
   9. EMPTY              resolve 7, 8
Query R (rain): add ~R
  no empty clause: the query is NOT entailed
```

- **L is entailed:** wet in either case, hence slippery.
- **R is not:** the sprinkler alone explains everything.

---

## 4. Worked Example 2: First-Order

**Facts and rule:**

- A parent of a parent is a grandparent.
- Asha is a parent of Ravi. Ravi is a parent of Meena.

**Query:** is Asha the grandparent of someone? $\exists w\, Grandparent(Asha, w)$.

Negated: $\forall w\, \lnot Grandparent(Asha, w)$.

```python
# Resolution for first-order clauses. Variables start with '?'.
def is_var(t): return t.startswith('?')

def sub(lit, s):
    sign, pred, args = lit
    out = []
    for a in args:
        while a in s:
            a = s[a]
        out.append(a)
    return (sign, pred, tuple(out))

def unify(a, b, s):                          # flat terms: constants and variables only
    for x, y in zip(a, b):
        while x in s: x = s[x]
        while y in s: y = s[y]
        if x == y: continue
        if is_var(x): s = {**s, x: y}
        elif is_var(y): s = {**s, y: x}
        else: return None
    return s

def show(c):
    return ' v '.join(('' if s else '~') + f"{p}({', '.join(a.lstrip('?') for a in args)})"
                      for s, p, args in c) or 'EMPTY'

def resolve(c1, c2):
    for l1 in c1:
        for l2 in c2:
            if l1[0] != l2[0] and l1[1] == l2[1]:
                s = unify(l1[2], l2[2], {})
                if s is not None:
                    rest = [sub(l, s) for l in c1 if l != l1] + [sub(l, s) for l in c2 if l != l2]
                    return list(dict.fromkeys(rest)), s

P = lambda p, *a: (True, p, a)
N = lambda p, *a: (False, p, a)
clauses = {
    1: [N('Parent', '?x', '?y'), N('Parent', '?y', '?z'), P('Grandparent', '?x', '?z')],
    2: [P('Parent', 'Asha', 'Ravi')],
    3: [P('Parent', 'Ravi', 'Meena')],
    4: [N('Grandparent', 'Asha', '?w')],       # negated goal: exists w
}
for k, c in clauses.items():
    print(f"{k}. {show(c)}")
for new, (a, b) in enumerate([(4, 1), (5, 2), (6, 3)], start=5):
    res, s = resolve(clauses[a], clauses[b])
    clauses[new] = res
    mgu = ', '.join(f"{v[1:]}/{t.lstrip('?')}" for v, t in s.items())
    print(f"{new}. {show(res):40s} from {a},{b}  {{{mgu}}}")
```

Output:

```text
1. ~Parent(x, y) v ~Parent(y, z) v Grandparent(x, z)
2. Parent(Asha, Ravi)
3. Parent(Ravi, Meena)
4. ~Grandparent(Asha, w)
5. ~Parent(Asha, y) v ~Parent(y, z)         from 4,1  {x/Asha, w/z}
6. ~Parent(Ravi, z)                         from 5,2  {y/Ravi}
7. EMPTY                                    from 6,3  {z/Meena}
```

The substitution for `w` through the chain is **Meena**: the proof also answers **who**.

---

## 5. Worked Example 3: A Proof by Hand

**Statements:**

1. All humans are mortal: $\lnot Human(x) \vee Mortal(x)$
2. All Greeks are human: $\lnot Greek(y) \vee Human(y)$
3. Socrates is Greek: $Greek(Socrates)$

**Prove** $Mortal(Socrates)$. Add clause 4: $\lnot Mortal(Socrates)$.

| No. | Clause | From | $\theta$ |
| :---: | :--- | :---: | :--- |
| 5 | $\lnot Human(Socrates)$ | 4, 1 | {x/Socrates} |
| 6 | $\lnot Greek(Socrates)$ | 5, 2 | {y/Socrates} |
| 7 | empty | 6, 3 | {} |

Therefore Socrates is mortal.

---

## 6. Completeness and Strategies

- **Ground resolution theorem:** if a set of clauses is unsatisfiable, resolution closure contains the empty clause. With lifting, this holds in FOL.
- If the query is **not** entailed in FOL, the procedure may never stop.

| Strategy | Rule | Complete |
| :--- | :--- | :---: |
| Unit preference | Prefer resolving with single-literal clauses | As a preference, yes |
| Set of support | One parent comes from the negated query or its descendants | Yes, if the rest is satisfiable |
| Input resolution | One parent is an original clause | For Horn clauses |
| Subsumption | Delete clauses implied by a more general one | Yes |

## 7. Common Mistakes

- Forgetting to **negate** the query.
- Cancelling two literal pairs in one step. From $P \vee Q$ and $\lnot P \vee \lnot Q$ you may get $Q \vee \lnot Q$ (useless), never the empty clause in one step.
- Negating an existential query without switching to universal.
- Not renaming variables between clauses.
- Stopping when no empty clause appears after a few tries and declaring it false too early.

## Exam notes

**Memorise**

- Rule, refutation procedure, CNF first.
- Refutation complete, sound.

**Likely questions**

1. **Why negate the goal?** Resolution finds contradictions; a contradiction shows the goal must hold.
2. **Resolve $P \vee Q$ and $\lnot Q \vee R$.** $P \vee R$.
3. **Prove Socrates is mortal.** The table in Example 3.
4. **Is resolution complete?** Refutation complete: it can always derive the empty clause from an unsatisfiable set.
