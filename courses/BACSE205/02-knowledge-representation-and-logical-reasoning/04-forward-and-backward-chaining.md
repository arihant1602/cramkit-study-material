---
title: "Forward and Backward Chaining"
summary: "Data driven and goal driven inference over definite clauses, with AND-OR graph, traces, FOL example and comparison."
---

# Forward and Backward Chaining

Both methods work on **definite clauses** (rules with one conclusion):

$$P_1 \wedge P_2 \wedge \dots \wedge P_n \Rightarrow Q$$

A **fact** is a rule with no premises. A clause with at most one positive literal is a **Horn clause**.

| | Forward chaining | Backward chaining |
| :--- | :--- | :--- |
| Starts from | Known facts | The goal (query) |
| Direction | Data driven | Goal driven |
| Method | Fire every rule whose premises are known | Find rules that conclude the goal and prove their premises |

---

## 1. Forward Chaining Algorithm

1. Put the known facts in the set.
2. Find a rule whose premises are all in the set and whose conclusion is not.
3. Add the conclusion.
4. Repeat until the goal appears or nothing new can be added (**fixed point**).

It is **sound and complete** for definite clauses. With a counter of unmet premises per rule it runs in time **linear** in the KB size (propositional case).

## 2. Backward Chaining Algorithm

1. If the goal is a known fact, succeed.
2. Otherwise, for each rule that concludes the goal, try to prove **all** its premises recursively.
3. If one rule succeeds, the goal is proved. If all fail, the goal fails.
4. Keep the stack of goals being proved, to stop loops.

This is depth-first AND-OR search: **OR** over rules, **AND** over premises.

---

## 3. Worked Example 1: One Knowledge Base, Both Methods

| Rule | Statement |
| :--- | :--- |
| R1 | $P \Rightarrow Q$ |
| R2 | $L \wedge M \Rightarrow P$ |
| R3 | $B \wedge L \Rightarrow M$ |
| R4 | $A \wedge P \Rightarrow L$ |
| R5 | $A \wedge B \Rightarrow L$ |
| Facts | $A$, $B$ |

```mermaid
flowchart BT
    A --> R5{"AND R5"}
    B --> R5
    R5 --> L
    B --> R3{"AND R3"}
    L --> R3
    R3 --> M
    L --> R2{"AND R2"}
    M --> R2
    R2 --> P
    P --> Q
    A --> R4{"AND R4"}
    P --> R4
    R4 --> L
```

**Query: Q.** Rules are tried in order R1 to R5.

```python
RULES = [("R1", ["P"], "Q"),
         ("R2", ["L", "M"], "P"),
         ("R3", ["B", "L"], "M"),
         ("R4", ["A", "P"], "L"),
         ("R5", ["A", "B"], "L")]
FACTS = ["A", "B"]

def forward(goal):
    known, changed, rnd = list(FACTS), True, 0
    while changed:
        changed, rnd = False, rnd + 1
        for name, body, head in RULES:
            if head not in known and all(p in known for p in body):
                known.append(head); changed = True
                print(f"  pass {rnd}: {name} fires, {' & '.join(body)} => {head}; known = {known}")
                if head == goal:
                    return True
    return False

def backward(goal, stack=(), d=0):
    pad = "  " * (d + 1)
    if goal in FACTS:
        print(f"{pad}{goal} is a fact"); return True
    if goal in stack:
        print(f"{pad}{goal} is already being proved: loop, fail"); return False
    for name, body, head in RULES:
        if head == goal:
            print(f"{pad}prove {goal} with {name}: need {body}")
            if all(backward(p, stack + (goal,), d + 1) for p in body):
                print(f"{pad}{goal} proved by {name}"); return True
            print(f"{pad}{name} fails")
    return False

print("Forward chaining, goal Q"); print("result:", forward("Q"))
print("\nBackward chaining, goal Q"); print("result:", backward("Q"))
```

Output:

```text
Forward chaining, goal Q
  pass 1: R5 fires, A & B => L; known = ['A', 'B', 'L']
  pass 2: R3 fires, B & L => M; known = ['A', 'B', 'L', 'M']
  pass 3: R2 fires, L & M => P; known = ['A', 'B', 'L', 'M', 'P']
  pass 4: R1 fires, P => Q; known = ['A', 'B', 'L', 'M', 'P', 'Q']
result: True

Backward chaining, goal Q
  prove Q with R1: need ['P']
    prove P with R2: need ['L', 'M']
      prove L with R4: need ['A', 'P']
        A is a fact
        P is already being proved: loop, fail
      R4 fails
      prove L with R5: need ['A', 'B']
        A is a fact
        B is a fact
      L proved by R5
      prove M with R3: need ['B', 'L']
        B is a fact
        prove L with R4: need ['A', 'P']
          A is a fact
          P is already being proved: loop, fail
        R4 fails
        prove L with R5: need ['A', 'B']
          A is a fact
          B is a fact
        L proved by R5
      M proved by R3
    P proved by R2
  Q proved by R1
result: True
```

- Forward chaining adds L, M, P, Q in that order.
- Backward chaining meets the loop "P needs L needs P" through R4, rejects it, and uses R5.
- Backward chaining proves L twice. **Memoising** proved goals avoids that.

---

## 4. Worked Example 2: First-Order Case

Rules and facts:

1. $American(x) \wedge Weapon(y) \wedge Sells(x,y,z) \wedge Hostile(z) \Rightarrow Criminal(x)$
2. $Owns(Nono, M1)$, $Missile(M1)$
3. $Missile(x) \wedge Owns(Nono, x) \Rightarrow Sells(West, x, Nono)$
4. $Missile(x) \Rightarrow Weapon(x)$
5. $Enemy(x, America) \Rightarrow Hostile(x)$
6. $American(West)$, $Enemy(Nono, America)$

(This is the well-known textbook example from Russell and Norvig.)

**Forward:**

| Round | New fact | Rule | Substitution |
| :---: | :--- | :---: | :--- |
| 1 | $Sells(West, M1, Nono)$ | 3 | x = M1 |
| 1 | $Weapon(M1)$ | 4 | x = M1 |
| 1 | $Hostile(Nono)$ | 5 | x = Nono |
| 2 | $Criminal(West)$ | 1 | x = West, y = M1, z = Nono |

**Backward** from $Criminal(West)$:

1. Rule 1 with x = West: need American(West), Weapon(y), Sells(West,y,z), Hostile(z).
2. American(West): fact.
3. Weapon(y): rule 4 needs Missile(y): fact with y = M1.
4. Sells(West,M1,z): rule 3 gives z = Nono; Missile(M1) and Owns(Nono,M1) are facts.
5. Hostile(Nono): rule 5 needs Enemy(Nono,America): fact.
6. Proved.

---

## 5. Comparison

| Property | Forward | Backward |
| :--- | :--- | :--- |
| Good when | Many conclusions wanted, data arrives over time | One specific query |
| Irrelevant work | May derive much that is not needed | Only goal-related |
| Loops | Stops at fixed point (no function symbols) | Can loop without checks |
| Repeated work | No | Yes, unless memoised |
| Used in | Production systems, monitoring | Prolog, diagnosis |

## 6. Common Mistakes

- Firing a rule when only some premises are known.
- In backward chaining, treating rules for the same goal as AND. They are alternatives (OR).
- Forgetting to carry the substitution from one premise to the next.
- Saying these methods work on any clause. They need definite (Horn) clauses.

## Exam notes

**Memorise**

- Forward: data driven, breadth style. Backward: goal driven, depth first.
- Both sound and complete for definite clauses (backward chaining as depth-first search can loop).

**Likely questions**

1. **Trace forward chaining to Q.** L, M, P, Q.
2. **When is backward chaining preferable?** A single goal with a large KB of mostly irrelevant facts.
3. **What is a Horn clause?** At most one positive literal.
4. **What does Prolog use?** Backward chaining with depth-first search.
