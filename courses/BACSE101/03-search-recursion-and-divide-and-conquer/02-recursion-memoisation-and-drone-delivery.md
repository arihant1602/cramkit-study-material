---
title: "Recursion, Memoisation and the Drone Delivery Path"
summary: "How recursion works and how to store results, applied top down to find the shortest path on a grid with obstacles."
---

# Recursion, Memoisation and the Drone Delivery Path

**Recursion** means a function calls itself on a smaller version of the problem.

---

## 1. Recursion from zero

Every recursive function needs:

1. A **base case** that returns without calling itself.
2. A **recursive case** that moves toward the base case.

```python
def factorial(n):
    if n <= 1:                      # base case
        return 1
    return n * factorial(n - 1)     # recursive case

print(factorial(5))
```

```text
120
```

```text
factorial(4)
  4 * factorial(3)
        3 * factorial(2)
              2 * factorial(1)
                    1            <- base case, then results return upward
```

Each unfinished call waits on the **call stack**. Python stops at about 1000 nested calls with `RecursionError`.

## 2. Memoisation

**Memoisation** stores the answer for each input, so it is computed once.

```python
calls = 0

def fib(n, memo):
    global calls
    calls += 1
    if n < 2:
        return n
    if n not in memo:
        memo[n] = fib(n - 1, memo) + fib(n - 2, memo)
    return memo[n]

print(fib(30, {}), "with", calls, "calls")
```

```text
832040 with 59 calls
```

Without the memo, `fib(30)` needs more than a million calls.

**Top down** means: start from the full problem, recurse to smaller ones, and memoise on the way. **Bottom up** fills a table from the smallest case.

---

## 3. The experiment: Drone Delivery

A drone flies from a warehouse to a delivery location on an $N \times N$ grid. `0` is open, `1` is an obstacle. It moves up, down, left or right. Find the **minimum number of steps**, or say that delivery is not possible. The syllabus asks for the algorithm with a **top down** design.

**Required design**

- Destination reached: return the path length.
- Obstacle or out of bounds: return an invalid value.
- Try all four directions.
- Use memoisation to remember visited results.

**Input:** grid, start position, destination position. **Output:** the shortest length, or "not possible".

### What to memoise

We remember, for each cell, the **fewest steps with which we have reached it**. If we arrive again with the same or more steps, nothing better can come from there, so we stop.

$$f(cell, d) = \begin{cases} d & cell = destination \\ \infty & \text{blocked, outside, or } d \ge best[cell] \\ \min\limits_{next} f(next, d+1) & \text{otherwise} \end{cases}$$

### Solution

```python
import math


def shortest_path(grid, start, goal):
    n = len(grid)
    best = {}                                   # cell -> fewest steps so far

    def explore(r, c, steps):
        if not (0 <= r < n and 0 <= c < n) or grid[r][c] == 1:
            return math.inf                     # invalid path
        if steps >= best.get((r, c), math.inf):
            return math.inf                     # reached here as cheaply before
        best[(r, c)] = steps
        if (r, c) == goal:
            return steps
        return min(explore(r + 1, c, steps + 1),
                   explore(r - 1, c, steps + 1),
                   explore(r, c + 1, steps + 1),
                   explore(r, c - 1, steps + 1))

    answer = explore(start[0], start[1], 0)
    return "Delivery not possible" if answer == math.inf else answer


city = [[0, 0, 0, 0],
        [1, 1, 0, 1],
        [0, 0, 0, 0],
        [0, 1, 1, 0]]
print(shortest_path(city, (0, 0), (3, 0)))
print(shortest_path(city, (0, 0), (3, 3)))
print(shortest_path(city, (0, 0), (0, 0)))
print(shortest_path(city, (0, 0), (1, 0)))       # goal is an obstacle
print(shortest_path([[0, 1], [1, 0]], (0, 0), (1, 1)))
```

```text
7
6
0
Delivery not possible
Delivery not possible
```

**Trace of the first answer:** (0,0), (0,1), (0,2), (1,2), (2,2), (2,1), (2,0), (3,0). That is 7 moves. The wall in row 1 has one gap, at column 2.

### Line by line idea

| Code | What it does |
| :--- | :--- |
| `best = {}` | the memo: a dictionary keyed by cell |
| first `if` | bounds are checked **before** indexing the grid |
| `steps >= best.get(...)` | prunes repeats and also stops cycles |
| `best[(r, c)] = steps` | records the improvement |
| `min(...)` | the best of the four directions |
| `math.inf` | a value larger than any path, so `min` ignores it |

---

Lab version, reading N, then N rows of the grid, then the start and destination as `row column` (counted from 0):

```python
# not runnable: needs shortest_path() above and a keyboard
n = int(input())
grid = [list(map(int, input().split())) for _ in range(n)]
start = tuple(map(int, input().split()))
goal = tuple(map(int, input().split()))
print(shortest_path(grid, start, goal))
```

---

## 4. A trap: the naive memo is wrong

The tempting version caches "distance from this cell to the goal", while blocking cells on the current path. The cached value then depends on **which path was being walked**, so it can be too long.

```python
import math

def naive(grid, start, goal):
    n, memo, path = len(grid), {}, set()

    def f(r, c):
        if not (0 <= r < n and 0 <= c < n) or grid[r][c] or (r, c) in path:
            return math.inf
        if (r, c) == goal:
            return 0
        if (r, c) in memo:
            return memo[(r, c)]
        path.add((r, c))
        memo[(r, c)] = 1 + min(f(r + 1, c), f(r - 1, c),
                               f(r, c + 1), f(r, c - 1))
        path.discard((r, c))
        return memo[(r, c)]

    return f(*start)

grid = [[0, 0, 0, 0],
        [0, 0, 0, 0],
        [0, 0, 0, 0],
        [1, 0, 0, 0]]
print("naive answer:", naive(grid, (0, 0), (0, 3)), " true answer: 3")
```

```text
naive answer: 7  true answer: 3
```

The goal is three steps to the right, yet the naive version reports a longer route.

> [!IMPORTANT]
> Plain "return distance and cache it" memoisation is safe only when the subproblems have **no cycles**. A grid with four directions has cycles.

---

## 5. Second worked example: breadth first search

**BFS** visits cells in order of distance, so the first arrival is the shortest. It is the standard method, needs no recursion, and is a good check of the answer above.

```python
from collections import deque

def bfs(grid, start, goal):
    n = len(grid)
    queue = deque([(start, 0)])
    seen = {start}
    while queue:
        (r, c), d = queue.popleft()
        if (r, c) == goal:
            return d
        for a, b in ((r + 1, c), (r - 1, c), (r, c + 1), (r, c - 1)):
            if 0 <= a < n and 0 <= b < n and not grid[a][b] and (a, b) not in seen:
                seen.add((a, b))
                queue.append(((a, b), d + 1))
    return "Delivery not possible"

city = [[0, 0, 0, 0], [1, 1, 0, 1], [0, 0, 0, 0], [0, 1, 1, 0]]
print(bfs(city, (0, 0), (3, 0)), bfs(city, (0, 0), (3, 3)))
```

```text
7 6
```

| | Top down with best steps | BFS |
| :--- | :--- | :--- |
| Order | depth first | level by level |
| A cell can be processed | several times | once |
| Time | can be much more than $N^2$ | $O(N^2)$ |
| Recursion limit | a problem on large grids | none |

## 6. Edge cases

- Start or goal is an obstacle: not possible.
- Start equals goal: 0 steps.
- Goal walled in: not possible.
- Large grids: the recursion may exceed Python's limit. Use BFS.

## Common mistakes

- Missing base case, giving `RecursionError`.
- Testing `grid[r][c]` before the bounds test. A negative index silently wraps to the other side.
- Counting cells instead of moves. A path of 8 cells has 7 moves.

## Exam notes

**Memorise**

- Recursion = base case + smaller recursive case.
- Memoisation = cache by argument.
- Shortest path in an unweighted grid: BFS, $O(N^2)$.

**Likely questions**

| Question | Short answer |
| :--- | :--- |
| Top down against bottom up? | Recursion with a cache against filling a table from small cases. |
| What happens without a base case? | Endless calls until `RecursionError`. |
| Why does BFS give the shortest path? | It reaches cells in increasing order of distance. |
| Why return infinity for a blocked cell? | So that `min` never selects it. |
