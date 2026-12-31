---
title: "Horn Clauses, Forward Chaining and Backward Chaining"
summary: "Definite clauses and the data driven and goal driven chaining algorithms with traces."
---

# Horn Clauses, Forward Chaining and Backward Chaining

## The idea in plain language

If knowledge is written as "IF these THEN that", inference becomes simple and fast. **Forward chaining** starts from the facts and keeps adding conclusions. **Backward chaining** starts from the question and looks for rules that could prove it.

## Horn clauses

| Kind | Positive literals | Example |
|---|---|---|
| **Horn clause** | At most one | $\lnot A\lor\lnot B\lor C$ |
| **Definite clause** | Exactly one | $A \land B \Rightarrow C$ |
| **Fact** | A single positive literal | $A$ |
| **Goal clause** | None | $\lnot A \lor \lnot B$ |

Entailment with Horn KBs can be decided in time **linear** in the size of the KB.

## The knowledge base used below

| Rule | Sentence |
|---|---|
| R1 | $A \land B \Rightarrow C$ |
| R2 | $C \land D \Rightarrow E$ |
| R3 | $E \Rightarrow F$ |
| R4 | $A \land E \Rightarrow G$ |
| R5 | $B \Rightarrow D$ |
| Facts | $A$, $B$ |

Query: $G$.

```mermaid
flowchart BT
  A --> R1
  B --> R1
  R1 --> C
  B --> R5
  R5 --> D
  C --> R2
  D --> R2
  R2 --> E
  A --> R4
  E --> R4
  R4 --> G
  E --> R3
  R3 --> F
```

## Forward chaining (data driven)

```text
count[rule] = number of premises
agenda = known facts
while agenda not empty:
    p = pop agenda
    if p == query: return true
    if p not yet processed:
        mark p processed
        for each rule with p in its premises:
            count[rule] -= 1
            if count[rule] == 0: add its conclusion to agenda
return false
```

### Trace (first in, first out agenda)

| Popped | Premise counts changed | Added |
|---|---|---|
| A | R1: 1, R4: 1 | |
| B | R1: 0, R5: 0 | C, D |
| C | R2: 1 | |
| D | R2: 0 | E |
| E | R3: 0, R4: 0 | F, G |
| F | | |
| G | query found | |

**G is entailed.**

## Backward chaining (goal driven)

To prove goal $q$: if $q$ is a fact, done. Otherwise find a rule concluding $q$ and prove **all** its premises. Avoid loops by not re-pursuing a goal already on the stack, and remember proved goals.

```text
prove G           via R4: need A, E
  prove A         fact
  prove E         via R2: need C, D
    prove C       via R1: need A, B    (both facts)
    prove D       via R5: need B       (fact)
  E proved
G proved
```

This is an **AND-OR tree**: alternative rules are OR branches, premises are AND branches. F is never examined.

## Code

```python
rules = [({"A", "B"}, "C"), ({"C", "D"}, "E"), ({"E"}, "F"), ({"A", "E"}, "G"), ({"B"}, "D")]
facts = {"A", "B"}

def forward(query):
    known = set(facts)
    changed = True
    while changed:
        changed = False
        for premises, head in rules:
            if premises <= known and head not in known:
                known.add(head)
                changed = True
    return query in known

def backward(goal, stack=()):
    if goal in facts:
        return True
    if goal in stack:
        return False
    return any(all(backward(p, stack + (goal,)) for p in premises)
               for premises, head in rules if head == goal)

print(forward("G"), backward("G"))
```

Output: `True True`.

## Comparison

| | Forward chaining | Backward chaining |
|---|---|---|
| Direction | Facts to conclusions | Goal to facts |
| Style | Data driven | Goal driven |
| Good for | Monitoring, configuration, planning, when data arrives | Diagnosis, answering a specific query |
| Waste | May derive irrelevant facts | May repeat subgoals or loop |
| Complete for definite clauses | Yes | Yes with loop checks and finite propositional KB |

## Common mistakes

- Firing a rule when only some premises are known.
- In backward chaining, treating premises as alternatives.
- Writing a clause with two positive literals and calling it Horn.

## Exam notes

**Memorise**

- [ ] Horn versus definite clause
- [ ] FC is data driven, BC is goal driven

**Likely questions**

1. **Is $P \lor Q$ a Horn clause?** No, it has two positive literals.
2. **Why use Horn clauses?** Linear time inference.
3. **Which method suits medical diagnosis?** Backward chaining from each hypothesis.
4. **Is forward chaining sound and complete?** Yes for definite clause KBs.
