---
title: "Problems in Planning: Blocks World"
summary: "PDDL encoding, the Sussman anomaly, goal stack planning and a breadth first planner."
---

# Problems in Planning: Blocks World

## The idea in plain language

Blocks sit on a table or on each other. A hand moves **one clear block** at a time. Turn one arrangement into another.

## Encoding

Fluents: $On(x,y)$, $Clear(x)$. The table is always clear.

```text
Action(Move(b, x, y),
  PRECOND: On(b,x) ∧ Clear(b) ∧ Clear(y) ∧ b≠x ∧ b≠y ∧ x≠y
  EFFECT:  On(b,y) ∧ Clear(x) ∧ ¬On(b,x) ∧ ¬Clear(y))

Action(MoveToTable(b, x),
  PRECOND: On(b,x) ∧ Clear(b)
  EFFECT:  On(b,Table) ∧ Clear(x) ∧ ¬On(b,x))
```

## Sussman anomaly

```text
Start:            Goal:
                    A
  C                 B
  A    B            C
 ---------        -----
```

Initial: On(C,A), On(A,Table), On(B,Table), Clear(C), Clear(B). Goal: On(A,B) ∧ On(B,C).

### Why goal by goal fails

- Do On(A,B) first: move C to table, move A onto B. Now On(B,C) requires moving B, which means taking A off again.
- Do On(B,C) first: move B onto C. Now A is buried under C and B; both must be removed.

Either way one goal undoes the other: the subgoals are **not serialisable** in that simple sense.

### Optimal plan (3 moves)

| Step | Action | State after |
|---|---|---|
| 1 | MoveToTable(C, A) | C, A, B on the table; all clear |
| 2 | Move(B, Table, C) | On(B,C); A, B clear |
| 3 | Move(A, Table, B) | On(A,B), On(B,C) |

A **partial order planner** finds this by interleaving the steps for the two goals.

## Goal stack planning

Push the goal onto a stack. While the stack is not empty: if the top is a satisfied condition, pop it; if it is an unsatisfied condition, push an action that achieves it and then its preconditions; if it is an action, apply it. It handles goals one at a time, so on this problem it produces a longer plan than 3 moves.

## Code: breadth first planner

```python
from collections import deque

def moves(s):
    on = dict(s)                      # block -> what it rests on
    clear = [b for b in on if b not in on.values()]
    for b in clear:
        for y in clear + ["T"]:
            if y != b and on[b] != y:
                yield f"Move({b},{on[b]},{y})", tuple(sorted({**on, b: y}.items()))

start = tuple(sorted({"C": "A", "A": "T", "B": "T"}.items()))
q, seen = deque([(start, [])]), {start}
while q:
    s, plan = q.popleft()
    d = dict(s)
    if d["A"] == "B" and d["B"] == "C":
        print(plan)
        break
    for name, t in moves(s):
        if t not in seen:
            seen.add(t)
            q.append((t, plan + [name]))
```

Output: `['Move(C,A,T)', 'Move(B,T,C)', 'Move(A,T,B)']`.

## Number of states

For 3 blocks there are **13** arrangements (stacks on a table). For 4 there are 73 and for 5 there are 501.

## Second instance: four blocks

Start: B on A, D on C, with A and C on the table. Goal: a single tower A on B on C on D.

| Step | Move | Why |
|---|---|---|
| 1 | D from C to table | D must be the bottom of the tower |
| 2 | C from table to D | build from the bottom up |
| 3 | B from A to C | |
| 4 | A from table to B | |

Four moves, and breadth first search confirms it is the minimum. A useful rule: build the goal tower from the bottom, clearing blocks only when needed.

## Common mistakes

- Forgetting that the table is always clear.
- Omitting the ¬Clear effect on the destination.
- Moving a block that has something on top.

## Exam notes

**Memorise**

- [ ] Move schema; Sussman anomaly and its 3 step plan

**Likely questions**

1. **What does the Sussman anomaly show?** Subgoals can interact, so solving them independently fails.
2. **Precondition of moving a block?** It is clear and so is the destination.
3. **Minimum moves in the anomaly?** 3.
4. **Why a separate MoveToTable?** The table never becomes unclear.
