---
title: "Leader Selection: The Josephus Problem"
summary: "Simulating elimination in a circle with a list, a queue, recursion and a closed formula."
---

# Leader Selection: The Josephus Problem

$n$ people stand in a circle and every second one is removed until one remains. This is the classic **Josephus problem** with step 2.

---

## 1. Concept: circular indexing

The remainder operator wraps a position around a circle.

```python
people = ["A", "B", "C", "D", "E"]
i = 3
print(people[(i + 1) % len(people)])
print(people[(i + 2) % len(people)])
```

```text
E
A
```

`list.pop(i)` removes and returns the item at position `i`. Later items shift left by one.

---

## 2. The experiment

$n$ scholars sit in a circle, numbered 1 to $n$.

- Scholar 1 tells scholar 2 to leave.
- The next remaining scholar tells the one next to them to leave.
- This continues until one is left.

**Input:** a number $n$. **Output:** the number of the last scholar.

### Trace for n = 6

| Speaker | Removes | Circle after |
| :---: | :---: | :--- |
| 1 | 2 | 1 3 4 5 6 |
| 3 | 4 | 1 3 5 6 |
| 5 | 6 | 1 3 5 |
| 1 | 3 | 1 5 |
| 5 | 1 | 5 |

Scholar **5** survives.

---

## 3. Solution 1: simulate with a list

```python
def leader(n):
    if n < 1:
        raise ValueError("n must be at least 1")
    circle = list(range(1, n + 1))
    speaker = 0
    while len(circle) > 1:
        victim = (speaker + 1) % len(circle)
        print(f"{circle[speaker]} removes {circle[victim]}")
        circle.pop(victim)
        speaker = victim % len(circle)
    return circle[0]


print("Leader:", leader(6))
```

```text
1 removes 2
3 removes 4
5 removes 6
1 removes 3
5 removes 1
Leader: 5
```

### Line by line idea

| Code | What it does |
| :--- | :--- |
| `list(range(1, n + 1))` | the circle of numbers |
| `speaker = 0` | index of the person whose turn it is |
| `(speaker + 1) % len(circle)` | index of the neighbour, wrapping at the end |
| `circle.pop(victim)` | neighbour leaves |
| `victim % len(circle)` | after the removal, the next person has slid into `victim` |

Lab version, printing only the survivor as the output format asks. Remove the trace `print` inside `leader` first:

```python
# not runnable: needs leader() above and a keyboard
print(leader(int(input())))
```

## 4. Solution 2: a queue

The speaker goes to the back of the line, and the next person leaves.

```python
from collections import deque

def leader(n):
    q = deque(range(1, n + 1))
    while len(q) > 1:
        q.append(q.popleft())    # speaker goes to the back
        q.popleft()              # neighbour leaves
    return q[0]

print([leader(n) for n in range(1, 13)])
```

```text
[1, 1, 3, 1, 3, 5, 7, 1, 3, 5, 7, 9]
```

`deque` removes from the left in constant time, so this is $O(n)$. The list version is $O(n^2)$ in the worst case because `pop` shifts items.

## 5. Solution 3: formula

Write $n = 2^m + l$ with $2^m$ the largest power of two not above $n$. Then

$$J(n) = 2l + 1$$

**Why it works**

- If $n = 2^m$, one round removes all even numbers, leaving half as many with person 1 starting again. So person 1 survives.
- Otherwise, after $l$ removals exactly $2^m$ people remain. The one about to speak is number $2l+1$, and by the previous point the starter survives.

The same facts as a recurrence:

$$J(1)=1,\quad J(2k) = 2J(k) - 1,\quad J(2k+1) = 2J(k) + 1$$

```python
from collections import deque

def formula(n):
    power = 1 << (n.bit_length() - 1)
    return 2 * (n - power) + 1

def recursive(n):
    if n == 1:
        return 1
    return 2 * recursive(n // 2) + (1 if n % 2 else -1)

def simulate(n):
    q = deque(range(1, n + 1))
    while len(q) > 1:
        q.rotate(-1)
        q.popleft()
    return q[0]

for n in (1, 6, 10, 41, 100):
    print(n, simulate(n), recursive(n), formula(n))
print(all(simulate(n) == formula(n) == recursive(n) for n in range(1, 2001)))
```

```text
1 1 1 1
6 5 5 5
10 5 5 5
41 19 19 19
100 73 73 73
True
```

**Worked case, n = 41:** $41 = 32 + 9$, so $J = 2 \times 9 + 1 = 19$.

`n.bit_length()` is the number of binary digits of `n`, so `1 << (bit_length - 1)` is the largest power of two not above `n`.

## 6. Edge cases

- $n = 1$: that scholar wins with no removals.
- $n$ a power of two: scholar 1 wins.
- $n \le 0$ or non-integer: invalid.
- Very large $n$: use the formula, which needs no loop.

## 7. Trace of the queue method for n = 6

```python
from collections import deque

q = deque(range(1, 7))
while len(q) > 1:
    speaker = q[0]
    q.append(q.popleft())
    out = q.popleft()
    print(f"{speaker} removes {out}, order now {list(q)}")
print("leader", q[0])
```

```text
1 removes 2, order now [3, 4, 5, 6, 1]
3 removes 4, order now [5, 6, 1, 3]
5 removes 6, order now [1, 3, 5]
1 removes 3, order now [5, 1]
5 removes 1, order now [5]
leader 5
```

The front of the queue is always the **next speaker**. This gives the same removals as the list trace: 2, 4, 6, 3, 1.

## 8. Worked example: every k-th person

The general Josephus problem removes every $k$-th person. The experiment is $k = 2$.

```python
def josephus(n, k):
    circle = list(range(1, n + 1))
    i = 0
    while len(circle) > 1:
        i = (i + k - 1) % len(circle)
        circle.pop(i)
    return circle[0]

print(josephus(6, 2), josephus(7, 3), josephus(5, 1))
```

```text
5 4 5
```

- `i + k - 1` counts $k$ people including the one at position `i`.
- With $k = 1$ people leave in order, so the last one, $n$, survives.
- The recurrence for any $k$, counting from 0, is $J(1) = 0$ and $J(n) = (J(n-1) + k) \bmod n$. Add 1 for the person's number.

---

## Common mistakes

- Advancing the speaker by 2 after a `pop`. The list has already shifted.
- Forgetting the `%`, which gives `IndexError`.
- Starting the answer from 0 instead of 1.

## Exam notes

**Memorise**

- $J(n) = 2(n - 2^{\lfloor \log_2 n \rfloor}) + 1$.
- Queue simulation: move one to the back, remove the next.

**Likely questions**

| Question | Short answer |
| :--- | :--- |
| Survivor for n = 10? | $10 = 8 + 2$, so 5. |
| Survivor for n = 16? | 1 |
| Which structure suits the simulation? | A queue (`deque`). |
| Can the answer ever be even? | No, $2l+1$ is odd. |
