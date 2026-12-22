---
title: "Tuples, the collections Module and Building Overlap"
summary: "Named tuples and other collections tools, applied to computing the overlapping area of two rectangular buildings."
---

# Tuples, the collections Module and Building Overlap

The `collections` module adds specialised containers to the built in ones. This experiment asks you to use it.

---

## 1. Tuples and named tuples

A **tuple** is an immutable sequence. A **namedtuple** is a tuple whose positions also have names.

```python
from collections import namedtuple

Point = namedtuple("Point", "x y")
p = Point(3, 4)
print(p, p.x, p[1])
x, y = p
print(x + y)
try:
    p.x = 9
except AttributeError as error:
    print("AttributeError:", error)
```

```text
Point(x=3, y=4) 3 4
7
AttributeError: can't set attribute
```

## 2. Other tools in collections

| Tool | Use |
| :--- | :--- |
| `namedtuple` | readable fixed records |
| `deque` | queue and stack with fast ends |
| `Counter` | counting items |
| `defaultdict` | a dict that creates missing values |
| `OrderedDict` | a dict with reordering methods |

```python
from collections import defaultdict, Counter

groups = defaultdict(list)
for zone, building in [("N", "B1"), ("S", "B2"), ("N", "B3")]:
    groups[zone].append(building)
print(dict(groups))
print(Counter(["N", "S", "N"]))
```

```text
{'N': ['B1', 'B3'], 'S': ['B2']}
Counter({'N': 2, 'S': 1})
```

---

## 3. The experiment: Smart Building

Each building is a rectangle `[x, y, width, height]`: bottom left corner, then size. Return the **overlap area** of two buildings, or 0.

**Constraints:** integers, width and height positive, exactly 4 values, coordinates may be negative.

### The geometry

A rectangle covers $[x, x+w]$ horizontally and $[y, y+h]$ vertically. The overlap of two intervals is

$$\text{length} = \min(right_1, right_2) - \max(left_1, left_2)$$

If the result is zero or negative, they do not overlap. So

$$area = \max(0, \text{width overlap}) \times \max(0, \text{height overlap})$$

```text
 6 |             +---------------+
 5 |             |       B       |
 4 | +-----------+---+           |
 3 | |           |###|           |
 2 | |           +---+-----------+
 1 | |      A        |
 0 | +---------------+
   +------------------------------
     0   1   2   3   4   5   6   7
```

For A = `[0, 0, 4, 4]` and B = `[3, 2, 4, 4]` the marked part spans x from 3 to 4 and y from 2 to 4: 1 wide, 2 high, area 2.

### Solution

```python
from collections import namedtuple

Rect = namedtuple("Rect", "x y width height")


def make_rect(values):
    if len(values) != 4 or not all(type(v) is int for v in values):
        raise ValueError("a rectangle needs exactly 4 integers")
    rect = Rect(*values)
    if rect.width <= 0 or rect.height <= 0:
        raise ValueError("width and height must be positive")
    return rect


def overlap_area(first, second):
    a, b = make_rect(first), make_rect(second)
    width = min(a.x + a.width, b.x + b.width) - max(a.x, b.x)
    height = min(a.y + a.height, b.y + b.height) - max(a.y, b.y)
    return max(0, width) * max(0, height)


print(overlap_area([0, 0, 4, 4], [3, 2, 4, 4]))        # partial
print(overlap_area([0, 0, 10, 10], [2, 3, 4, 5]))      # one inside
print(overlap_area([0, 0, 4, 4], [4, 0, 2, 2]))        # touching edge
print(overlap_area([0, 0, 2, 2], [5, 5, 2, 2]))        # apart
print(overlap_area([-5, -5, 6, 6], [-1, -2, 4, 4]))    # negatives
try:
    overlap_area([0, 0, 0, 4], [0, 0, 1, 1])
except ValueError as error:
    print("Error:", error)
```

```text
2
20
0
0
6
Error: width and height must be positive
```

**Check the fifth case:** A spans x from -5 to 1 and B from -1 to 3, so width is 2. A spans y from -5 to 1 and B from -2 to 2, so height is 3. Area 6.

Lab version:

```python
# not runnable: needs overlap_area() above and a keyboard
first = list(map(int, input().split()))
second = list(map(int, input().split()))
print(overlap_area(first, second))
```

### Line by line idea

| Code | What it does |
| :--- | :--- |
| `Rect = namedtuple(...)` | a record type with named fields |
| `Rect(*values)` | `*` spreads the list into four arguments |
| `min(...) - max(...)` | overlap length along one axis |
| `max(0, ...)` | turns a gap into 0, not a negative |
| `type(v) is int` | rejects floats such as 2.5 |

> [!CAUTION]
> Without `max(0, ...)`, two buildings apart in both directions give negative × negative, which looks like a real positive area.

## 4. Second worked example: total area covered

$$\text{covered} = A + B - \text{overlap}$$

```python
def overlap(a, b):
    w = min(a[0] + a[2], b[0] + b[2]) - max(a[0], b[0])
    h = min(a[1] + a[3], b[1] + b[3]) - max(a[1], b[1])
    return max(0, w) * max(0, h)

a, b = (0, 0, 4, 4), (3, 2, 4, 4)
print(a[2] * a[3] + b[2] * b[3] - overlap(a, b))
```

```text
30
```

## 5. Tracing the overlap formula

| Case | x: max of lefts, min of rights | y: max of bottoms, min of tops | Area |
| :--- | :--- | :--- | :---: |
| partial | 3, 4 gives 1 | 2, 4 gives 2 | 2 |
| inside | 2, 6 gives 4 | 3, 8 gives 5 | 20 |
| touching | 4, 4 gives 0 | 0, 2 gives 2 | 0 |
| apart | 5, 2 gives -3 | 5, 2 gives -3 | 0 |

The "apart" row shows why both lengths are clipped to 0: $(-3) \times (-3) = 9$ would be wrong.

## 6. Worked example: check many buildings

`itertools.combinations` lists every pair once.

```python
from itertools import combinations
from collections import namedtuple

Rect = namedtuple("Rect", "x y w h")

def overlap(a, b):
    w = min(a.x + a.w, b.x + b.w) - max(a.x, b.x)
    h = min(a.y + a.h, b.y + b.h) - max(a.y, b.y)
    return max(0, w) * max(0, h)

plan = {"Lab": Rect(0, 0, 5, 5), "Hostel": Rect(4, 4, 3, 3), "Library": Rect(8, 0, 2, 2)}
for (n1, a), (n2, b) in combinations(plan.items(), 2):
    print(n1, n2, overlap(a, b))
```

```text
Lab Hostel 1
Lab Library 0
Hostel Library 0
```

For $n$ buildings there are $n(n-1)/2$ pairs.

---

## Common mistakes

- Treating width as the right edge. The right edge is `x + width`.
- Counting a shared edge as overlap. Its area is 0.
- Assuming the first rectangle is on the left.

## Exam notes

**Memorise**

- Overlap length $= \max(0, \min(\text{ends}) - \max(\text{starts}))$.
- `namedtuple` gives immutable records with named fields.

**Likely questions**

| Question | Short answer |
| :--- | :--- |
| Tuple against list? | Immutable against mutable. |
| What does `defaultdict(int)` give for a new key? | 0 |
| Overlap of `[0,0,2,2]` and `[1,1,2,2]`? | 1 |
