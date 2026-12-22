---
title: "Queues and Customer Order Processing"
summary: "The first in first out queue using collections deque, applied to processing factory orders and computing time taken."
---

# Queues and Customer Order Processing

A **queue** removes items in the order they arrived: **FIFO**, first in, first out, like a line at a counter.

---

## 1. deque

`collections.deque` adds and removes at **both ends** in constant time. A list's `pop(0)` must shift every item.

| Operation | Code |
| :--- | :--- |
| enqueue | `q.append(x)` |
| dequeue | `q.popleft()` |
| front | `q[0]` |
| empty | `not q` |

```python
from collections import deque

q = deque()
for job in ["print", "scan", "mail"]:
    q.append(job)
print(list(q), "front:", q[0])
while q:
    print("serving", q.popleft(), "left:", list(q))
```

```text
['print', 'scan', 'mail'] front: print
serving print left: ['scan', 'mail']
serving scan left: ['mail']
serving mail left: []
```

## 2. Working with clock times

Convert `HH:MM` to minutes after midnight, then subtract.

$$\text{minutes} = 60 \times HH + MM$$

```python
def to_minutes(text):
    hours, minutes = map(int, text.split(":"))
    if not (0 <= hours <= 23 and 0 <= minutes <= 59):
        raise ValueError(f"bad time {text}")
    return hours * 60 + minutes

print(to_minutes("09:45"), to_minutes("11:05") - to_minutes("09:45"))
print((to_minutes("00:20") - to_minutes("23:50")) % (24 * 60))
```

```text
585 80
30
```

The `% 1440` handles an order completed after midnight.

---

## 3. The experiment

Machines process orders FIFO. Each order has an ID, product name, placed time and completion time.

**Input:** `N`, then for each order: ID, product, placed time, completion time (24 hour `HH:MM`).

**Output**

- Queue before processing.
- For each: ID, product, placed time, completion time, minutes taken.
- Queue after processing.

### Solution

```python
from collections import deque


def to_minutes(text):
    hours, minutes = map(int, text.split(":"))
    if not (0 <= hours <= 23 and 0 <= minutes <= 59):
        raise ValueError(f"bad time {text}")
    return hours * 60 + minutes


def process_orders(orders):
    queue = deque(orders)

    print("Order queue before processing:")
    for order_id, product, placed, _ in queue:
        print(f"  {order_id} - {product} - {placed}")

    print("Processing details:")
    while queue:
        order_id, product, placed, done = queue.popleft()
        taken = (to_minutes(done) - to_minutes(placed)) % 1440
        print(f"  {order_id} - {product} - {placed} - {done} - {taken} minutes")

    print("Order queue after processing:", list(queue) if queue else "Empty")


process_orders([
    ("O1", "Raw Materials", "09:00", "09:45"),
    ("O2", "Electronic Components", "09:10", "11:05"),
    ("O3", "Machinery Parts", "23:50", "00:20"),
])
```

```text
Order queue before processing:
  O1 - Raw Materials - 09:00
  O2 - Electronic Components - 09:10
  O3 - Machinery Parts - 23:50
Processing details:
  O1 - Raw Materials - 09:00 - 09:45 - 45 minutes
  O2 - Electronic Components - 09:10 - 11:05 - 115 minutes
  O3 - Machinery Parts - 23:50 - 00:20 - 30 minutes
Order queue after processing: Empty
```

Lab version:

```python
# not runnable: needs process_orders() above and a keyboard
orders = []
for _ in range(int(input())):
    orders.append(tuple(input().strip() for _ in range(4)))
process_orders(orders)
```

### Line by line idea

| Code | What it does |
| :--- | :--- |
| `deque(orders)` | the first order in the list is at the front |
| first loop | only reads the queue, nothing is removed |
| `while queue` | runs until the queue is empty |
| `popleft()` | takes the oldest order |
| `% 1440` | 1440 minutes in a day, keeps the result non-negative |

### Edge cases

- `N = 0`: both queues are empty.
- A time such as `25:00` raises `ValueError`. Catch it to print a message.
- Completion earlier than placed is read as **next day**. If your lab says times are within one day, report it as an error instead.
- Same placed time for two orders: queue order, not time, decides.

---

## 4. Second worked example: round robin

Each job gets a fixed time slice, then rejoins the back of the queue.

```python
from collections import deque

def round_robin(jobs, slice_):
    q, clock = deque(jobs), 0
    while q:
        name, left = q.popleft()
        run = min(slice_, left)
        clock += run
        if left > run:
            q.append((name, left - run))
        else:
            print(f"{name} finishes at {clock}")

round_robin([("P1", 5), ("P2", 3), ("P3", 1)], 2)
```

```text
P3 finishes at 5
P2 finishes at 8
P1 finishes at 9
```

## 5. Stack against queue

| | Stack | Queue |
| :--- | :--- | :--- |
| Order | LIFO | FIFO |
| Remove with | `list.pop()` | `deque.popleft()` |
| Uses | undo, recursion | scheduling, BFS, orders |

## 6. Trace of the sample orders

| Step | Removed | Time taken | Left in queue |
| :---: | :--- | :--- | :--- |
| start | | | O1, O2, O3 |
| 1 | O1 | 09:00 to 09:45 = 45 | O2, O3 |
| 2 | O2 | 09:10 to 11:05 = 115 | O3 |
| 3 | O3 | 23:50 to 00:20 = 30 | empty |

For O3: $20 - 1430 = -1410$, and $-1410 \bmod 1440 = 30$.

## 7. Worked example: the datetime module

The standard library can parse the times and report a bad format for you.

```python
from datetime import datetime

def minutes_between(start, end):
    fmt = "%H:%M"
    gap = datetime.strptime(end, fmt) - datetime.strptime(start, fmt)
    return (gap.seconds // 60)

print(minutes_between("09:10", "11:05"), minutes_between("23:50", "00:20"))
try:
    minutes_between("25:00", "01:00")
except ValueError:
    print("bad time")
```

```text
115 30
bad time
```

`gap.seconds` is never negative: a gap over midnight is stored as minus one day plus the remaining seconds.

---

## Common mistakes

- Subtracting the strings or treating `09:45` as the number 9.45.
- Removing from the queue while looping over it with `for`.
- Using `pop()` on a queue, which serves the newest order first.

## Exam notes

**Memorise**

- FIFO. `append` and `popleft`.
- Minutes = 60 × hours + minutes.

**Likely questions**

| Question | Short answer |
| :--- | :--- |
| Why `deque` and not a list? | `popleft` is constant time, `pop(0)` grows with length. |
| Time from 10:40 to 12:05? | 85 minutes. |
| Give two uses of queues. | Print spooling, CPU scheduling. |
