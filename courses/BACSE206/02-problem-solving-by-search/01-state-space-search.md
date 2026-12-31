---
title: "State Space Search"
summary: "Formulating problems as states and actions, tree and graph search, and how strategies are judged."
---

# State Space Search

## The idea in plain language

Many problems ask for a **sequence of actions** that takes you from where you are to where you want to be. Picture every possible situation as a dot and every action as an arrow between dots. Solving the problem means finding a path.

## Problem formulation

| Component | Meaning | 8-puzzle |
|---|---|---|
| State space | All reachable situations | Arrangements of 8 tiles and a blank |
| Initial state | Where we start | A given scrambled board |
| Actions | What can be done in a state | Move blank Left, Right, Up, Down |
| Transition model | State that results from an action | Swap blank with the neighbour |
| Goal test | Is this a goal? | Tiles in order |
| Path cost | Sum of step costs | 1 per move |

A **solution** is a path from the initial state to a goal. An **optimal solution** has the lowest path cost.

The 8-puzzle has $9!/2 = 181{,}440$ reachable states; the 15-puzzle has $16!/2 \approx 1.05\times10^{13}$. That growth is why the search strategy matters.

## Abstraction

A good formulation drops irrelevant detail. In route finding between cities, keep the city you are in and the road distances; drop the radio station and the colour of the car.

## Nodes and frontier

A **node** in the search tree holds: state, parent, action, path cost $g(n)$ and depth. **Expanding** a node generates its children. The **frontier** (open list) holds generated but not expanded nodes. The **reached** (closed or explored) set records states already seen.

```text
frontier = queue containing the start node
reached = {start state}
while frontier is not empty:
    node = remove a node from frontier        (the strategy chooses which)
    if node is a goal: return its path
    for each child of node:
        if child state is new, or reached by a cheaper path:
            record it in reached and add it to frontier
return failure
```

- **Tree search** does not remember visited states, so it can repeat work or loop.
- **Graph search** remembers them, at the price of memory.

The only difference between most strategies is **which node leaves the frontier next**: FIFO queue (breadth first), LIFO stack (depth first), priority queue (uniform cost, greedy, A*).

## How strategies are judged

| Measure | Question |
|---|---|
| Completeness | Is a solution found whenever one exists? |
| Optimality | Is the cheapest solution found? |
| Time complexity | How many nodes are generated? |
| Space complexity | How many are held in memory? |

Symbols: $b$ branching factor, $d$ depth of the shallowest solution, $m$ maximum depth, $C^*$ optimal cost, $\epsilon$ smallest step cost.

## Worked example: water jug problem

You have a 4 litre jug and a 3 litre jug, no markings. Get exactly **2 litres in the 4 litre jug**. State $(x, y)$ = litres in the 4 and 3 litre jugs. Start $(0,0)$; goal $x = 2$. Actions: fill a jug, empty a jug, pour one into the other until it is empty or the other is full.

| Step | Action | State |
|---|---|---|
| 0 | start | (0, 0) |
| 1 | fill 3 | (0, 3) |
| 2 | pour 3 into 4 | (3, 0) |
| 3 | fill 3 | (3, 3) |
| 4 | pour 3 into 4 (only 1 L fits) | (4, 2) |
| 5 | empty 4 | (0, 2) |
| 6 | pour 3 into 4 | (2, 0) |

Six steps, and breadth first search confirms no shorter solution exists.

```python
from collections import deque

def successors(x, y):
    t1, t2 = min(x, 3 - y), min(y, 4 - x)
    return [(4, y), (x, 3), (0, y), (x, 0), (x - t1, y + t1), (x + t2, y - t2)]

q, parent = deque([(0, 0)]), {(0, 0): None}
while q:
    s = q.popleft()
    if s[0] == 2:
        break
    for n in successors(*s):
        if n not in parent:
            parent[n] = s
            q.append(n)

path = []
while s:
    path.append(s)
    s = parent[s]
print(path[::-1])
```

Output: `[(0, 0), (4, 0), (1, 3), (1, 0), (0, 1), (4, 1), (2, 3)]`. It is a different six step solution that ends with 2 litres in the 4 litre jug and 3 in the other, which also meets the goal test.

## Common mistakes

- Giving states without the actions and goal test.
- Confusing a **state** (situation of the world) with a **node** (a record in the search tree).
- Putting details into the state that never affect the solution.

## Exam notes

**Memorise**

- [ ] Initial state, actions, transition model, goal test, path cost
- [ ] Completeness, optimality, time, space

**Likely questions**

1. **Formulate the missionaries and cannibals problem.**
   State: missionaries, cannibals and boat on the left bank. Start (3,3,1), goal (0,0,0). Actions: ferry 1 or 2 people. Constraint: cannibals never outnumber missionaries on a bank that has missionaries. Cost 1 per crossing.
2. **Tree search versus graph search?**
   Graph search remembers reached states and avoids repeats.
3. **What is the frontier?**
   Generated nodes waiting to be expanded.
4. **Why abstract?**
   To shrink the state space while keeping the solution valid in the real world.
