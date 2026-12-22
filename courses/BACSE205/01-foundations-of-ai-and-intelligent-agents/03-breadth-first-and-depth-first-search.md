---
title: "Problem Formulation, BFS and DFS"
summary: "How to state a search problem, how to measure search algorithms, and breadth first and depth first search traced with frontier and explored lists."
---

# Problem Formulation, BFS and DFS

A goal-based agent solves a problem by **searching**: it explores sequences of actions in a model of the world until one reaches a goal.

---

## 1. Stating a Search Problem

| Part | Meaning | Route-finding example |
| :--- | :--- | :--- |
| **Initial state** | Where we start | City S |
| **Actions** | Choices in a state | Roads out of the city |
| **Transition model** | Result of an action | The city you arrive in |
| **Goal test** | Is this a goal | Are we in city G |
| **Path cost** | Sum of step costs | Total distance |

- A **solution** is a path from the initial state to a goal. An **optimal** solution has the lowest path cost.
- A **node** in the search tree holds a state, its parent, the action and the path cost $g(n)$.
- The **frontier** (open list) holds nodes generated but not yet expanded.
- The **explored set** (closed list) holds states already expanded. Keeping it gives **graph search**; without it we have **tree search**, which can repeat work or loop.

**Uninformed (blind) search** knows only the problem definition. It has no idea which state is closer to a goal.

### How we judge an algorithm

| Measure | Question |
| :--- | :--- |
| Completeness | Does it find a solution whenever one exists |
| Optimality | Is the solution found the cheapest |
| Time | How many nodes are generated |
| Space | How many nodes are held in memory |

Symbols: $b$ = branching factor, $d$ = depth of the shallowest goal, $m$ = maximum depth.

---

## 2. The Example Graph

All search topics in this module use this directed graph.

```mermaid
flowchart LR
    S((S)) -->|1| A((A))
    S -->|4| B((B))
    A -->|2| B
    A -->|5| C((C))
    A -->|12| D((D))
    B -->|2| C
    C -->|3| D
    C -->|7| G((G))
    D -->|2| G
```

**Tie-breaking rule used everywhere:** neighbours are taken in **alphabetical order**.

---

## 3. Breadth First Search (BFS)

**Idea:** expand the shallowest node first. The frontier is a **FIFO queue**.

1. Put the start in the queue.
2. Remove the front node and add it to explored.
3. For each neighbour not yet explored or queued: if it is the goal, stop. Otherwise add it to the back.
4. Repeat from step 2. If the queue empties, there is no solution.

**Rule used here:** BFS tests for the goal **when a node is generated**. This saves a whole level of expansion.

### Trace

| Step | Expanded | Frontier after (front on left) | Explored |
| :---: | :---: | :--- | :--- |
| 1 | S | A, B | S |
| 2 | A | B, C, D | S, A |
| 3 | B | C, D | S, A, B |
| 4 | C | goal G generated | S, A, B, C |

Path **S-A-C-G**, cost 13, 3 edges. It has the **fewest edges**, not the lowest cost (cost 10 exists).

---

## 4. Depth First Search (DFS)

**Idea:** go as deep as possible, then back up. The frontier is a **LIFO stack**.

**Rule used here:** DFS tests for the goal **when a node is popped**. Neighbours are pushed in reverse alphabetical order, so the alphabetically first one is popped first. A popped state that is already explored is thrown away.

### Trace (top of stack on the right)

| Step | Popped | Stack after | Explored |
| :---: | :---: | :--- | :--- |
| 1 | S | B, A | S |
| 2 | A | B, D, C, B | S, A |
| 3 | B | B, D, C, C | S, A, B |
| 4 | C | B, D, C, G, D | S, A, B, C |
| 5 | D | B, D, C, G, G | S, A, B, C, D |
| 6 | G | goal | |

Path **S-A-B-C-D-G**, cost 10. It happens to be the cheapest here. That is luck: DFS never looks at costs.

---

## 5. Code for Both Traces

```python
import heapq
from collections import deque

G = {'S': {'A': 1, 'B': 4}, 'A': {'B': 2, 'C': 5, 'D': 12},
     'B': {'C': 2}, 'C': {'D': 3, 'G': 7}, 'D': {'G': 2}, 'G': {}}

def path(par, n):
    p = [n]
    while par[n]:
        n = par[n]; p.append(n)
    return '-'.join(p[::-1])

def cost(p):
    n = p.split('-')
    return sum(G[a][b] for a, b in zip(n, n[1:]))

def bfs():
    fr, par, explored = deque(['S']), {'S': None}, []
    print("BFS (goal test when a node is generated)")
    while fr:
        n = fr.popleft(); explored.append(n)
        for m in sorted(G[n]):
            if m not in par:
                par[m] = n
                if m == 'G':
                    p = path(par, m)
                    print(f"  expand {n}: generates G. path {p}, cost {cost(p)}, expanded {len(explored)}")
                    return
                fr.append(m)
        print(f"  expand {n}: frontier={list(fr)} explored={explored}")

def dfs():
    st, explored = [('S', ['S'])], []
    print("DFS (goal test when a node is popped; top of stack is on the right)")
    while st:
        n, p = st.pop()
        if n in explored:
            continue
        if n == 'G':
            p = '-'.join(p)
            print(f"  pop G: path {p}, cost {cost(p)}, expanded {len(explored)}")
            return
        explored.append(n)
        for m in sorted(G[n], reverse=True):
            if m not in explored:
                st.append((m, p + [m]))
        print(f"  expand {n}: stack={[x for x, _ in st]} explored={explored}")

bfs(); print(); dfs()
```

Output:

```text
BFS (goal test when a node is generated)
  expand S: frontier=['A', 'B'] explored=['S']
  expand A: frontier=['B', 'C', 'D'] explored=['S', 'A']
  expand B: frontier=['C', 'D'] explored=['S', 'A', 'B']
  expand C: generates G. path S-A-C-G, cost 13, expanded 4

DFS (goal test when a node is popped; top of stack is on the right)
  expand S: stack=['B', 'A'] explored=['S']
  expand A: stack=['B', 'D', 'C', 'B'] explored=['S', 'A']
  expand B: stack=['B', 'D', 'C', 'C'] explored=['S', 'A', 'B']
  expand C: stack=['B', 'D', 'C', 'G', 'D'] explored=['S', 'A', 'B', 'C']
  expand D: stack=['B', 'D', 'C', 'G', 'G'] explored=['S', 'A', 'B', 'C', 'D']
  pop G: path S-A-B-C-D-G, cost 10, expanded 5
```

---

## 6. Properties

| Property | BFS | DFS (graph search) |
| :--- | :--- | :--- |
| Complete | Yes, if $b$ is finite | Yes on a finite graph; no on infinite paths |
| Optimal | Only if all step costs are equal | No |
| Time | $O(b^d)$ | $O(b^m)$ tree search; bounded by graph size |
| Space | $O(b^d)$ | $O(bm)$ for tree search |
| Frontier | Queue | Stack |

With goal testing on expansion, BFS costs $O(b^{d+1})$.

### Why BFS memory hurts

For $b = 10$, nodes up to depth $d$ number $1 + 10 + \dots + 10^d$. At $d = 6$ that is **1,111,111** nodes, all of which BFS may keep. DFS tree search keeps only about $b \times m = 60$.

---

## 7. Worked Example: Robot in a Maze

`S` start, `G` goal, `#` obstacle. Moves are up, right, down, left (tried in that order), each costing 1. The program also runs A* (Topic 05) for comparison; `*` marks the path.

```python
import heapq
from collections import deque

MAZE = ["S.......",
        ".####...",
        "....#.#.",
        ".##.#.#.",
        ".#....#.",
        ".#.####.",
        ".......G"]
R, C = len(MAZE), len(MAZE[0])
start, goal = (0, 0), (R - 1, C - 1)

def nbrs(p):
    for dr, dc in ((-1, 0), (0, 1), (1, 0), (0, -1)):   # up, right, down, left
        r, c = p[0] + dr, p[1] + dc
        if 0 <= r < R and 0 <= c < C and MAZE[r][c] != '#':
            yield (r, c)

def solve(kind):
    par, g, expanded, tick = {start: None}, {start: 0}, set(), 0
    h = lambda p: abs(p[0] - goal[0]) + abs(p[1] - goal[1])   # Manhattan
    fr = deque([start]) if kind != 'A*' else [(h(start), h(start), 0, start)]
    while fr:
        if kind == 'BFS':
            n = fr.popleft()
        elif kind == 'DFS':
            n = fr.pop()
        else:
            n = heapq.heappop(fr)[3]
        if n in expanded:
            continue
        if n == goal:
            break
        expanded.add(n)
        for m in nbrs(n):
            if m in expanded:
                continue
            if kind == 'DFS':
                par[m] = n; fr.append(m)
            elif g[n] + 1 < g.get(m, 1e9):
                g[m] = g[n] + 1; par[m] = n; tick += 1
                if kind == 'BFS':
                    fr.append(m)
                else:
                    heapq.heappush(fr, (g[m] + h(m), h(m), tick, m))
    path, n = [], goal
    while n:
        path.append(n); n = par[n]
    return path, len(expanded)

for k in ('BFS', 'DFS', 'A*'):
    path, e = solve(k)
    print(f"{k:4s} path length {len(path) - 1:2d}, nodes expanded {e}")
    for r in range(R):
        print("   " + ''.join('*' if (r, c) in path[1:-1] else MAZE[r][c] for c in range(C)))
```

Output:

```text
BFS  path length 13, nodes expanded 38
   S*******
   .####..*
   ....#.#*
   .##.#.#*
   .#....#*
   .#.####*
   .......G
DFS  path length 13, nodes expanded 13
   S.......
   *####...
   *...#.#.
   *##.#.#.
   *#....#.
   *#.####.
   *******G
A*   path length 13, nodes expanded 13
   S*******
   .####..*
   ....#.#*
   .##.#.#*
   .#....#*
   .#.####*
   .......G
```

| Algorithm | Path length | Nodes expanded |
| :--- | :---: | :---: |
| BFS | 13 | 38 |
| DFS | 13 | 13 |
| A* | 13 | 13 |

- BFS floods the whole maze before reaching the far corner.
- DFS was lucky: its first direction led straight to the goal. In other mazes its path can be far longer than the shortest.
- A* is guided by distance to the goal **and** is guaranteed to be shortest.

---

## 8. Common Mistakes

- Forgetting to state the goal-test rule and tie rule. The trace changes with them.
- Adding a state to the BFS queue twice.
- Claiming BFS is optimal with unequal costs.
- Writing $O(bm)$ space for DFS that also keeps a full explored set. The set can grow to all states.
- Pushing neighbours alphabetically onto a stack and then expecting alphabetical expansion. It comes out reversed.

## Exam notes

**Memorise**

- Five parts of a problem.
- BFS: queue, complete, optimal for unit costs, $O(b^d)$ time and space.
- DFS: stack, not optimal, $O(bm)$ space for tree search.

**Likely questions**

1. **Trace BFS from S on the example graph.** Expansion S, A, B, C; path S-A-C-G.
2. **Why does DFS use less memory?** It keeps only the current path and the unexpanded siblings.
3. **When is BFS optimal?** When path cost never decreases with depth, such as equal step costs.
4. **Difference between a state and a node?** A state is a situation in the world; a node is a record in the search tree, with parent and cost.
