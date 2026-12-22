---
title: "Renewable Energy Grid Transfer"
summary: "A three station transfer protocol solved recursively, with proof of the move count and checks for every constraint."
---

# Renewable Energy Grid Transfer

Energy units of different sizes must move from Station 1 to Station 3, using Station 2 as a buffer. It is the **Tower of Hanoi** puzzle in another form. Recursion was introduced in the drone delivery notes.

---

## 1. The experiment

**Rules**

- Move one unit at a time.
- A larger unit is never placed on a smaller one.
- $n$ is an integer from 1 to 20.
- Output each move as a pair $(a, b)$ with stations in {1, 2, 3}.
- Two consecutive moves must not use the same pair of stations in opposite directions, such as (1,3) then (3,1).

**Input:** `n`. **Output:** a list of ordered pairs.

## 2. The idea

To move $n$ units from `source` to `target`:

1. Move the top $n-1$ units to the `buffer`.
2. Move the largest unit to the `target`.
3. Move the $n-1$ units from the `buffer` onto it.

Steps 1 and 3 are the same problem with one unit fewer. The base case is $n = 0$: nothing to do.

```mermaid
flowchart TD
    A["move(3, 1 to 3)"] --> B["move(2, 1 to 2)"]
    A --> C["unit 3: 1 to 3"]
    A --> D["move(2, 2 to 3)"]
    B --> E["(1,3) (1,2) (3,2)"]
    D --> F["(2,1) (2,3) (1,3)"]
```

## 3. Number of moves

Let $M(n)$ be the number of moves.

$$M(n) = 2M(n-1) + 1,\qquad M(0) = 0$$

Add 1 to both sides: $M(n)+1 = 2\,(M(n-1)+1)$. So $M(n)+1$ doubles each step, starting at 1. Therefore

$$M(n) = 2^n - 1$$

This is the minimum: the largest unit must move at least once, and before and after that the other $n-1$ must be moved as a whole.

## 4. Solution

```python
def transfer(n, source=1, buffer=2, target=3, moves=None):
    if moves is None:
        moves = []
    if n == 0:
        return moves
    transfer(n - 1, source, target, buffer, moves)
    moves.append((source, target))
    transfer(n - 1, buffer, source, target, moves)
    return moves


def energy_grid(n):
    if not isinstance(n, int) or not 1 <= n <= 20:
        return "Error: n must be an integer from 1 to 20"
    return transfer(n)


for n in (1, 2, 3):
    print(n, energy_grid(n))
print(energy_grid(0))
print(energy_grid(21))
print(len(energy_grid(20)))
```

```text
1 [(1, 3)]
2 [(1, 2), (1, 3), (2, 3)]
3 [(1, 3), (1, 2), (3, 2), (1, 3), (2, 1), (2, 3), (1, 3)]
Error: n must be an integer from 1 to 20
Error: n must be an integer from 1 to 20
1048575
```

Lab version:

```python
# not runnable: needs energy_grid() above and a keyboard
print(energy_grid(int(input())))
```

### Line by line idea

| Code | What it does |
| :--- | :--- |
| `moves=None` | a fresh list for each new call. A default `[]` would be shared between calls |
| `if n == 0` | base case |
| first call | `buffer` and `target` swap roles |
| `append((source, target))` | move the largest unit of this level |
| second call | `source` and `buffer` swap roles |
| `isinstance(n, int)` | rejects 2.5 and `"3"` |

---

## 5. Checking every rule with a simulator

A good program is checked, not trusted. Each station is a **stack**: the end of the list is the top.

```python
def transfer(n, s=1, b=2, t=3):
    if n == 0:
        return []
    return transfer(n - 1, s, t, b) + [(s, t)] + transfer(n - 1, b, s, t)

def check(n):
    moves = transfer(n)
    stations = {1: list(range(n, 0, -1)), 2: [], 3: []}
    for i, (a, b) in enumerate(moves):
        unit = stations[a].pop()
        assert not stations[b] or stations[b][-1] > unit, "large on small"
        stations[b].append(unit)
        assert i == 0 or moves[i - 1] != (b, a), "immediate reversal"
    assert stations[3] == list(range(n, 0, -1))
    return len(moves)

for n in range(1, 16):
    check(n)
print("all rules hold for n = 1 to 15")
print([check(n) for n in (1, 4, 10)])
```

```text
all rules hold for n = 1 to 15
[1, 15, 1023]
```

### Why the no-reversal rule holds automatically

The optimal solution never moves a unit and then straight back: doing so would return to an earlier state, and a shortest sequence never repeats a state. So the protocol satisfies the rule without extra code.

---

## 6. Second worked example: watch the stations for n = 2

| Move | Station 1 | Station 2 | Station 3 |
| :--- | :--- | :--- | :--- |
| start | 2, 1 | empty | empty |
| (1,2) | 2 | 1 | empty |
| (1,3) | empty | 1 | 2 |
| (2,3) | empty | empty | 2, 1 |

Lists are written bottom first.

## 7. Edge cases and cost

| Case | Result |
| :--- | :--- |
| $n=1$ | one move (1,3) |
| $n = 20$ | 1048575 moves |
| $n$ outside 1 to 20 | error message |

- Time $O(2^n)$. Recursion depth only $n$.
- Printing a million pairs is slow. A generator can produce moves one at a time.

```python
def moves(n, s=1, b=2, t=3):
    if n:
        yield from moves(n - 1, s, t, b)
        yield (s, t)
        yield from moves(n - 1, b, s, t)

gen = moves(20)
print(next(gen), next(gen), next(gen))
```

```text
(1, 2) (1, 3) (2, 3)
```

`yield` hands out one value and pauses the function until the next one is asked for.

## 8. Tracing the recursion for n = 3

Indentation shows the depth of each call.

```python
def transfer(n, s, b, t, depth=0):
    if n == 0:
        return
    print("  " * depth + f"move {n} units from {s} to {t}")
    transfer(n - 1, s, t, b, depth + 1)
    print("  " * depth + f"-> unit {n}: ({s},{t})")
    transfer(n - 1, b, s, t, depth + 1)

transfer(3, 1, 2, 3)
```

```text
move 3 units from 1 to 3
  move 2 units from 1 to 2
    move 1 units from 1 to 3
    -> unit 1: (1,3)
  -> unit 2: (1,2)
    move 1 units from 3 to 2
    -> unit 1: (3,2)
-> unit 3: (1,3)
  move 2 units from 2 to 3
    move 1 units from 2 to 1
    -> unit 1: (2,1)
  -> unit 2: (2,3)
    move 1 units from 1 to 3
    -> unit 1: (1,3)
```

The lines with `->` read top to bottom give the seven moves of the output.

---

## Common mistakes

- Wrong order of the helper stations in the two recursive calls.
- Printing move counts of $2^n$ instead of $2^n - 1$.
- A mutable default argument `moves=[]`, which keeps old moves.

## Exam notes

**Memorise**

- Move $n-1$ aside, move the largest, move $n-1$ back on top.
- $M(n) = 2^n - 1$.

**Likely questions**

| Question | Short answer |
| :--- | :--- |
| Moves for n = 5? | 31 |
| First move when n is odd? | (1,3) |
| First move when n is even? | (1,2) |
| Base case? | No units to move. |
