---
title: "Version Spaces"
summary: "Concept learning, the general-to-specific ordering, Find-S and the Candidate Elimination algorithm."
---

# Version Spaces

**Concept learning** means learning a yes/no rule from labelled examples. Usually many rules agree with the examples seen so far. The **version space** is the set of all of them. Candidate Elimination keeps track of that whole set using only its two edges.

## 1. Setting and notation

- $X$: the set of possible instances, each a list of attribute values.
- $c : X \to \{0,1\}$: the unknown **target concept**.
- $D$: training examples $\langle x, c(x)\rangle$.
- $H$: hypotheses. Here each is a **conjunction** of constraints, one per attribute: a specific value, `?` (any value) or `∅` (no value).

$h$ is **consistent** with $D$ if $h(x) = c(x)$ for every example. The version space is

$$VS_{H,D} = \{h \in H : h \text{ is consistent with } D\}$$

$h_1$ is **more general than or equal to** $h_2$, written $h_1 \ge_g h_2$, if every instance that $h_2$ labels positive is also labelled positive by $h_1$. This is a partial order.

The **general boundary** $G$ holds the maximally general members of the version space, and the **specific boundary** $S$ the maximally specific ones. The **version space representation theorem** says every member lies between some member of $S$ and some member of $G$.

The method assumes (a) no noise in the labels and (b) the target concept is in $H$.

## 2. Find-S

1. Start with the most specific hypothesis $\langle ∅, ∅, \dots \rangle$.
2. For each **positive** example, generalise each violated constraint as little as possible.
3. Ignore negative examples.
4. Output $h$.

Find-S returns one hypothesis and cannot tell whether it is the only consistent one, or whether the data contradicts itself.

## 3. Candidate Elimination

1. Set $G = \{\langle ?, \dots, ?\rangle\}$ and $S = \{\langle ∅, \dots, ∅\rangle\}$.
2. For a **positive** example $d$:
   - delete from $G$ every hypothesis that does not cover $d$;
   - minimally generalise each member of $S$ that misses $d$, keeping only results that are below some member of $G$;
   - delete from $S$ anything more general than another member of $S$.
3. For a **negative** example $d$:
   - delete from $S$ every hypothesis that covers $d$;
   - minimally specialise each member of $G$ that covers $d$, keeping only results that are above some member of $S$;
   - delete from $G$ anything less general than another member of $G$.

Positives push $S$ upward; negatives push $G$ downward.

## 4. Worked example

Will a cafe customer order dessert? Attributes: Day (Weekend, Weekday), Time (Lunch, Dinner), Group (Family, Friends, Alone), Offer (Yes, No).

| # | Day | Time | Group | Offer | Dessert |
|---|---|---|---|---|---|
| 1 | Weekend | Dinner | Family | Yes | + |
| 2 | Weekend | Dinner | Friends | Yes | + |
| 3 | Weekday | Lunch | Alone | No | − |
| 4 | Weekend | Lunch | Family | Yes | + |
| 5 | Weekend | Lunch | Alone | No | − |

**Start:** $S_0 = \langle ∅,∅,∅,∅\rangle$, $G_0 = \langle ?,?,?,?\rangle$.

**Example 1 (+).** $S_1 = \langle$Weekend, Dinner, Family, Yes$\rangle$. $G_1 = G_0$.

**Example 2 (+).** Only Group differs. $S_2 = \langle$Weekend, Dinner, ?, Yes$\rangle$. $G_2 = G_0$.

**Example 3 (−).** $S_2$ already rejects it. $G_0$ covers it and must be specialised. Candidates must reject example 3 and stay above $S_2$, so we may only fill a `?` with the value $S_2$ uses: Weekend, Dinner or Yes. Group cannot be used because $S_2$ has `?` there.

$G_3 = \{\langle$Weekend,?,?,?$\rangle, \langle$?,Dinner,?,?$\rangle, \langle$?,?,?,Yes$\rangle\}$

**Example 4 (+).** $\langle$?,Dinner,?,?$\rangle$ rejects a Lunch positive, so it is removed. $S$ generalises Time: $S_4 = \langle$Weekend, ?, ?, Yes$\rangle$.

$G_4 = \{\langle$Weekend,?,?,?$\rangle, \langle$?,?,?,Yes$\rangle\}$

The version space now has **three** members:

```mermaid
flowchart BT
  S["S: Weekend and Offer=Yes"] --> G1["G: Weekend"]
  S --> G2["G: Offer=Yes"]
```

**Classifying a new instance by vote.** $\langle$Weekday, Dinner, Family, Yes$\rangle$ is rejected by $S$ and by "Weekend" but accepted by "Offer=Yes": one vote yes, two no, so the version space does not agree. An instance is certainly positive only if every member of $S$ accepts it, and certainly negative if every member of $G$ rejects it.

**Example 5 (−).** $S_4$ rejects it (Offer is No). $\langle$Weekend,?,?,?$\rangle$ covers it, so specialise it. The only option above $S_4$ is $\langle$Weekend,?,?,Yes$\rangle$, but that is less general than $\langle$?,?,?,Yes$\rangle$ already in $G$, so it is dropped.

**Result:** $S = \{\langle$Weekend,?,?,Yes$\rangle\}$, $G = \{\langle$?,?,?,Yes$\rangle\}$. Two hypotheses remain. One more example, a weekday with an offer, would settle the concept.

**Best query to ask next:** an instance on which the members disagree as evenly as possible, such as a weekday with an offer. Either answer removes one hypothesis.

```python
from itertools import product

vals = [["Weekend", "Weekday"], ["Lunch", "Dinner"],
        ["Family", "Friends", "Alone"], ["Yes", "No"]]
data = [(("Weekend", "Dinner", "Family", "Yes"), 1),
        (("Weekend", "Dinner", "Friends", "Yes"), 1),
        (("Weekday", "Lunch", "Alone", "No"), 0),
        (("Weekend", "Lunch", "Family", "Yes"), 1),
        (("Weekend", "Lunch", "Alone", "No"), 0)]
H = list(product(*[v + ["?"] for v in vals]))
covers = lambda h, x: all(a in ("?", b) for a, b in zip(h, x))

for k in (4, 5):
    vs = [h for h in H if all(covers(h, x) == bool(y) for x, y in data[:k])]
    print(f"after {k} examples:", len(vs))
    for h in vs:
        print("  ", h)
```

Output:

```text
after 4 examples: 3
   ('Weekend', '?', '?', 'Yes')
   ('Weekend', '?', '?', '?')
   ('?', '?', '?', 'Yes')
after 5 examples: 2
   ('Weekend', '?', '?', 'Yes')
   ('?', '?', '?', 'Yes')
```

This brute force is the **List-Then-Eliminate** algorithm. It only works for small finite $H$.

## 5. Behaviour and limits

| Situation | What happens |
|---|---|
| Enough correct examples | $S$ and $G$ become the same single hypothesis |
| A mislabelled example | the true concept is eliminated; the space may become empty |
| Concept not expressible (for example Weekend **or** Offer) | the space collapses to empty |
| $H$ = all subsets of $X$ | no generalisation: unseen instances get a tied vote |

The last row shows why a learner needs **inductive bias**. The boundary sets can also grow exponentially large.

## Common mistakes

- Updating $S$ with negative examples or using negatives in Find-S.
- Keeping specialisations of $G$ that are not above $S$.
- Forgetting to drop a member of $G$ that is less general than another.
- Reporting only $S$ and $G$ when asked to list the whole version space.

## Exam notes

**Memorise:** the definition of version space and both update rules.

**Likely questions**

1. **Find-S vs Candidate Elimination?** One maximally specific hypothesis from positives only, against all consistent hypotheses from both classes.
2. **What does an empty version space mean?** Noisy data or a concept outside $H$.
3. **How should an active learner choose a query?** One that splits the version space nearly in half.
4. **Why is the conjunctive bias needed?** Without it nothing can be said about unseen instances.
