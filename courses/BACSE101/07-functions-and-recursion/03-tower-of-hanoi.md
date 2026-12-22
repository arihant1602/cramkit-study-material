---
title: "Tower of Hanoi with Robotic Arms"
summary: "The recursive Tower of Hanoi for stacked containers, with step display, the rack states and a call trace."
---

# Tower of Hanoi with Robotic Arms

Robotic arms move $N$ stacked containers from a **Source** rack to a **Destination** rack using an **Intermediate** rack. A larger container is never placed on a smaller one.

The same puzzle appears as the renewable energy grid experiment with station numbers. Here we name racks, show every step and follow the **stack** behaviour.

---

## 1. FILO

Each rack is a stack: the last container put on top is the first one taken off. **First in, last out** (FILO) is the same rule as LIFO.

```python
rack = []
rack.append(3)
rack.append(2)
rack.append(1)
print(rack, "top is", rack[-1])
print(rack.pop(), rack.pop(), rack)
```

```text
[3, 2, 1] top is 1
1 2 [3]
```

## 2. The recursive plan

To move disks 1 to $n$ from A to C using B:

1. Move disks 1 to $n-1$ from A to **B**.
2. Move disk $n$ from A to C.
3. Move disks 1 to $n-1$ from B to **C**.

Disk 1 is the smallest. Base case: with 1 disk, move it directly.

$$M(n) = 2M(n-1)+1 = 2^n - 1$$

## 3. The experiment

**Input:** `N`. **Output:** the sequence of moves from Source to Destination.

```python
def hanoi(n, source, destination, intermediate, steps):
    if n == 1:
        steps.append((1, source, destination))
        return
    hanoi(n - 1, source, intermediate, destination, steps)
    steps.append((n, source, destination))
    hanoi(n - 1, intermediate, destination, source, steps)


def run(n):
    if n < 1:
        print("N must be a positive integer")
        return
    steps = []
    hanoi(n, "Source", "Destination", "Intermediate", steps)
    for k, (disk, a, b) in enumerate(steps, start=1):
        print(f"Step {k}: Move container {disk} from {a} to {b}")
    print("Total moves:", len(steps))


run(3)
```

```text
Step 1: Move container 1 from Source to Destination
Step 2: Move container 2 from Source to Intermediate
Step 3: Move container 1 from Destination to Intermediate
Step 4: Move container 3 from Source to Destination
Step 5: Move container 1 from Intermediate to Source
Step 6: Move container 2 from Intermediate to Destination
Step 7: Move container 1 from Source to Destination
Total moves: 7
```

Lab version:

```python
# not runnable: needs run() above and a keyboard
run(int(input()))
```

### Line by line idea

| Code | What it does |
| :--- | :--- |
| parameter order | source, destination, intermediate. Keep it consistent |
| `if n == 1` | base case: one container moves directly |
| first recursive call | clear the way: n-1 go to the intermediate rack |
| `steps.append((n, ...))` | move the largest |
| second recursive call | bring the n-1 back on top |
| `enumerate(..., start=1)` | numbers the steps |

---

## 4. The call tree for 3 containers

```mermaid
flowchart TD
    A["hanoi 3 S to D"] --> B["hanoi 2 S to I"]
    A --> C["move 3 S to D"]
    A --> D["hanoi 2 I to D"]
    B --> E["1 S to D"]
    B --> F["2 S to I"]
    B --> G["1 D to I"]
    D --> H["1 I to S"]
    D --> J["2 I to D"]
    D --> K["1 S to D"]
```

Read the leaves and the middle node from left to right to get the seven steps.

## 5. Second worked example: show the racks after each move

```python
def moves(n, a, c, b):
    if n:
        yield from moves(n - 1, a, b, c)
        yield a, c
        yield from moves(n - 1, b, c, a)

racks = {"S": [3, 2, 1], "I": [], "D": []}
print("start", racks)
for a, c in moves(3, "S", "D", "I"):
    disk = racks[a].pop()
    assert not racks[c] or racks[c][-1] > disk
    racks[c].append(disk)
    print(f"{a}->{c} ", racks)
```

```text
start {'S': [3, 2, 1], 'I': [], 'D': []}
S->D  {'S': [3, 2], 'I': [], 'D': [1]}
S->I  {'S': [3], 'I': [2], 'D': [1]}
D->I  {'S': [3], 'I': [2, 1], 'D': []}
S->D  {'S': [], 'I': [2, 1], 'D': [3]}
I->S  {'S': [1], 'I': [2], 'D': [3]}
I->D  {'S': [1], 'I': [], 'D': [3, 2]}
S->D  {'S': [], 'I': [], 'D': [3, 2, 1]}
```

## 6. Facts and edge cases

| N | 1 | 2 | 3 | 4 | 10 | 20 |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| Moves | 1 | 3 | 7 | 15 | 1023 | 1048575 |

- The smallest disk moves on every odd numbered step.
- $N \le 0$ is invalid. Without the check, the base case `n == 1` is never reached.
- At one move per second, 64 disks would take $2^{64}-1$ seconds, far longer than the age of the universe.

## 6. Why the plan is optimal

- The largest container must move from Source to Destination at least once.
- At that moment it must be alone on its rack and the destination must be empty.
- So all the other $n-1$ containers must be stacked on the intermediate rack, which takes at least $M(n-1)$ moves.
- After the move they must be brought back on top, again at least $M(n-1)$ moves.

So $M(n) \ge 2M(n-1) + 1$, and the recursive plan achieves exactly this.

## 7. Worked example: without recursion

A list used as your own stack of tasks gives the same moves. This shows what recursion does for you behind the scenes.

```python
def hanoi_stack(n):
    todo = [(n, "S", "D", "I")]
    moves = []
    while todo:
        k, a, c, b = todo.pop()
        if k == 1:
            moves.append(a + c)
        else:
            todo.append((k - 1, b, c, a))   # done last
            todo.append((1, a, c, b))
            todo.append((k - 1, a, b, c))   # done first
    return moves

print(hanoi_stack(3))
```

```text
['SD', 'SI', 'DI', 'SD', 'IS', 'ID', 'SD']
```

Tasks are pushed in **reverse order**, because the last one pushed is the first one done.

---

## Common mistakes

- Swapping destination and intermediate in the recursive calls.
- Base case `n == 0` mixed with code written for `n == 1`.
- Placing a larger disk on a smaller one in a hand trace.

## Exam notes

**Memorise**

- The three step plan and $2^n - 1$.
- Time $O(2^n)$, recursion depth $O(n)$.

**Likely questions**

| Question | Short answer |
| :--- | :--- |
| Recurrence? | $M(n) = 2M(n-1) + 1$, $M(1) = 1$ |
| Moves for 5 containers? | 31 |
| Where does the largest go? | Straight to the destination, exactly once. |
| Why is a rack a stack? | Only the top container can be moved. |
