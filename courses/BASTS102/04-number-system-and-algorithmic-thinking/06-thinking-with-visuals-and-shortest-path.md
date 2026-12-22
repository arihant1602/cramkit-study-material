---
title: "Thinking with Visuals and Finding the Shortest Path"
summary: "Drawing models, grid path counting, breadth first search, Dijkstra, and state graph puzzles."
---

# Thinking with Visuals and Finding the Shortest Path

## The idea

A picture turns a word problem into something you can walk through: a table, a tree, a grid or a **graph** (points called nodes joined by edges).

| Picture | Good for |
| --- | --- |
| Venn diagram | overlapping groups |
| Tree | sequences of choices |
| Table | matching people to facts |
| Grid | movement and counting paths |
| Graph | routes, networks, puzzle states |

## Counting grid paths

Moving only right or up from one corner to the opposite corner of an $m \times n$ grid needs $m$ rights and $n$ ups:

$$\text{paths} = \binom{m+n}{m}$$

Each corner's count is the sum of the two corners leading into it.

```text
1   4  10  20
1   3   6  10
1   2   3   4
1   1   1   1     (start bottom left, 3 x 3 squares: 20 paths)
```

## Shortest path: two cases

| Edges | Algorithm | Idea |
| --- | --- | --- |
| all equal | **BFS** | explore in rings: distance 1, then 2 |
| different non-negative lengths | **Dijkstra** | repeatedly fix the closest unfixed node |

### Example network

```mermaid
flowchart LR
  A ---|"4"| B
  A ---|"1"| C
  C ---|"2"| B
  B ---|"5"| D
  C ---|"8"| D
  D ---|"3"| E
  B ---|"10"| E
```

### Dijkstra by hand, from A

| Fixed node | A | B | C | D | E |
| --- | --- | --- | --- | --- | --- |
| start | 0 | ∞ | ∞ | ∞ | ∞ |
| A | 0 | 4 | 1 | ∞ | ∞ |
| C (1) | 0 | 3 | 1 | 9 | ∞ |
| B (3) | 0 | 3 | 1 | 8 | 13 |
| D (8) | 0 | 3 | 1 | 8 | 11 |

Shortest A to E is **11** via A, C, B, D, E.

**Why greedy is safe:** the closest unfixed node cannot be reached more cheaply through a farther one, because edge lengths are not negative.

```python
import heapq

edges = [("A","B",4),("A","C",1),("C","B",2),("B","D",5),
         ("C","D",8),("D","E",3),("B","E",10)]
g = {}
for u, v, w in edges:
    g.setdefault(u, []).append((v, w))
    g.setdefault(v, []).append((u, w))

best = {"A": (0, "A")}
heap = [(0, "A", "A")]
while heap:
    d, node, path = heapq.heappop(heap)
    if d > best[node][0]:
        continue
    for nxt, w in g[node]:
        if nxt not in best or d + w < best[nxt][0]:
            best[nxt] = (d + w, path + nxt)
            heapq.heappush(heap, (d + w, nxt, path + nxt))

for node in "ABCDE":
    print(node, best[node][0], best[node][1])
```

```text
A 0 A
B 3 ACB
C 1 AC
D 8 ACBD
E 11 ACBDE
```

## Solved problems

### 1. Grid paths (easy)

3 x 3 squares: $\binom63 = 20$. 4 x 3 squares: $\binom73 = 35$.

### 2. Through a point

In a 4 x 4 grid, paths through the centre $(2,2)$: $\binom42 \times \binom42 = 36$ out of $\binom84 = 70$.

### 3. Avoiding a point

Same grid, avoiding the centre: $70 - 36 = 34$.

### 4. Venn diagram

In a class of 60, 35 play cricket, 30 football, 12 both. Only cricket 23, only football 18, neither $60 - (23 + 12 + 18) = 7$.

### 5. BFS on a maze

`S` start, `G` goal, `#` wall, moves in four directions.

```python
from collections import deque

maze = ["S..#.",
        ".#...",
        ".#.#.",
        "...#G"]
rows, cols = len(maze), len(maze[0])
queue = deque([((0, 0), 0)])
seen = {(0, 0)}
while queue:
    (r, c), d = queue.popleft()
    if maze[r][c] == "G":
        print("shortest steps:", d)
        break
    for dr, dc in ((1,0), (-1,0), (0,1), (0,-1)):
        x, y = r + dr, c + dc
        if 0 <= x < rows and 0 <= y < cols and maze[x][y] != "#" and (x, y) not in seen:
            seen.add((x, y))
            queue.append(((x, y), d + 1))
```

```text
shortest steps: 7
```

### 6. River crossing (state graph)

Farmer, wolf, goat, cabbage. The boat takes the farmer and at most one item. The wolf cannot be alone with the goat, nor the goat with the cabbage.

1. Take the goat across.
2. Return alone.
3. Take the wolf across.
4. Bring the goat back.
5. Take the cabbage across.
6. Return alone.
7. Take the goat across.

**7 crossings.** Each safe arrangement is a node, each crossing an edge, and BFS finds the fewest moves.

### 7. Bridge and torch (placement level)

Four people take 1, 2, 5, 10 minutes; at most two cross with one torch, at the slower pace. Fastest: 1 and 2 cross (2), 1 returns (1), 5 and 10 cross (10), 2 returns (2), 1 and 2 cross (2). Total **17** min. Send the two slow people **together**.

## Practice set

1. Paths in a 5 x 2 grid.
2. 40 students: 25 like tea, 20 coffee, 10 both. Neither?
3. In the network above, shortest A to D?

**Answers:** 1) $\binom72 = 21$. 2) 5. 3) 8, via A, C, B, D.

## Common mistakes

- Taking the locally shortest edge each time (B directly from A costs 4, but via C costs 3).
- Using BFS when edges have different lengths.
- Using Dijkstra with negative edges.
- Counting grid squares instead of moves.

## Exam notes

**Memorise:** $\binom{m+n}{m}$; BFS vs Dijkstra; river crossing 7; bridge 17.

**Likely questions**

- *Why does BFS give the shortest path in an unweighted graph?* It visits nodes in order of distance.
- *Which data structures?* BFS uses a queue, Dijkstra a priority queue.
- *What is a state graph?* Nodes are situations, edges are legal moves.
