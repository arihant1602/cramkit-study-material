---
title: "Functions in Depth and the Reforestation Model"
summary: "Parameters, defaults, variable arguments, scope and lambdas, applied to a tree growth model solved by loop, recursion and formula."
---

# Functions in Depth and the Reforestation Model

A **function** packages steps under a name. It takes **parameters**, does work and **returns** a result.

---

## 1. Kinds of arguments

```python
def order(item, qty=1, *extras, urgent=False, **details):
    print(item, qty, extras, urgent, details)

order("pipe")
order("pipe", 5)
order(qty=2, item="bolt")
order("nut", 3, "zinc", "M6", urgent=True, bay=4)
```

```text
pipe 1 () False {}
pipe 5 () False {}
bolt 2 () False {}
nut 3 ('zinc', 'M6') True {'bay': 4}
```

| Kind | Meaning |
| :--- | :--- |
| positional | matched by position |
| keyword | matched by name |
| default | used when the argument is absent |
| `*args` | extra positional arguments, as a tuple |
| `**kwargs` | extra keyword arguments, as a dict |

Parameters without defaults must come before those with defaults.

## 2. Scope

A name assigned inside a function is **local** to it.

```python
count = 10

def local_change():
    count = 99          # a new local name
    return count

def global_change():
    global count
    count += 1

print(local_change(), count)
global_change()
print(count)
```

```text
99 10
11
```

Python looks up names in the order **L**ocal, **E**nclosing, **G**lobal, **B**uilt in (LEGB).

## 3. Arguments and mutability

The function receives a reference to the **same object**.

```python
def extend(items):
    items.append(4)        # the caller sees this

def rebind(items):
    items = [0]            # only the local name changes

nums = [1, 2, 3]
extend(nums)
rebind(nums)
print(nums)

def bad(x, box=[]):        # one list shared by all calls
    box.append(x)
    return box

print(bad(1), bad(2))

def good(x, box=None):
    box = [] if box is None else box
    box.append(x)
    return box

print(good(1), good(2))
```

```text
[1, 2, 3, 4]
[1, 2] [1, 2]
[1] [2]
```

## 4. Functions as values

```python
def square(x):
    """Return x squared."""
    return x * x

print(list(map(square, [1, 2, 3])))
print(list(filter(lambda x: x % 2, range(8))))
print(square.__doc__)
```

```text
[1, 4, 9]
[1, 3, 5, 7]
Return x squared.
```

---

## 5. The experiment: Reforestation

Each tree grows a fixed number of saplings every year. Saplings become mature from the next year and also start producing.

**Input:** a tuple `(initial_trees, saplings_per_tree, years)`. **Output:** the number of mature trees after that many years.

### The model

Let $T(y)$ be mature trees after $y$ years, $s$ saplings per tree.

- Each of the $T(y-1)$ trees gives $s$ saplings, which are mature one year later.
- Old trees remain.

$$T(y) = T(y-1) + s\,T(y-1) = (1+s)\,T(y-1),\qquad T(0) = T_0$$

$$T(y) = T_0\,(1+s)^y$$

For $T_0=10$, $s=2$:

| Year | Mature at start | New saplings | Mature after the year |
| :---: | :---: | :---: | :---: |
| 1 | 10 | 20 | 30 |
| 2 | 30 | 60 | 90 |
| 3 | 90 | 180 | 270 |

> [!NOTE]
> The statement assumes no tree dies and counts saplings as mature once a full year has passed. So after `years` years the saplings of the last simulated year have matured.

### Solution

```python
def mature_trees(data):
    initial, saplings, years = data
    if min(initial, saplings, years) < 0:
        return "Error: values must be non-negative"
    total = initial
    for _ in range(years):
        total += total * saplings
    return total


print(mature_trees((10, 2, 3)))
print(mature_trees((5, 3, 0)))
print(mature_trees((0, 4, 5)))
print(mature_trees((7, 0, 9)))
print(mature_trees((1, 1, 10)))
print(mature_trees((3, -1, 2)))
```

```text
270
5
0
7
1024
Error: values must be non-negative
```

Lab version, reading `10 2 3`:

```python
# not runnable: needs mature_trees() above and a keyboard
print(mature_trees(tuple(map(int, input().split()))))
```

### Line by line idea

| Code | What it does |
| :--- | :--- |
| `initial, saplings, years = data` | unpacks the tuple |
| `min(...) < 0` | rejects negative values |
| `for _ in range(years)` | one repeat per year. `_` means the value is unused |
| `total += total * saplings` | old trees plus newly matured ones |

### Recursive and formula versions

```python
def recursive(t0, s, y):
    if y == 0:
        return t0
    return (1 + s) * recursive(t0, s, y - 1)

def formula(t0, s, y):
    return t0 * (1 + s) ** y

print(recursive(10, 2, 3), formula(10, 2, 3))
print(all(recursive(4, s, y) == formula(4, s, y) for s in range(5) for y in range(20)))
```

```text
270 270
True
```

| Version | Time | Extra memory |
| :--- | :--- | :--- |
| loop | $O(y)$ | $O(1)$ |
| recursion | $O(y)$ | $O(y)$ stack |
| formula | $O(\log y)$ multiplications | $O(1)$ |

Edge cases: zero years returns the initial number, zero saplings means no growth, and Python integers never overflow.

## 6. Second worked example: a delayed model

Suppose a sapling needs **two** years before it produces. Then keep two counts.

```python
def delayed(t0, s, years):
    mature, young = t0, 0
    for year in range(1, years + 1):
        new = mature * s
        mature, young = mature + young, new
        print(year, "mature", mature, "young", young)
    return mature

delayed(10, 2, 4)
```

```text
1 mature 10 young 20
2 mature 30 young 20
3 mature 50 young 60
4 mature 110 young 100
```

## 7. Tracing the recursive version

```python
def mature(t0, s, y, depth=0):
    pad = "  " * depth
    print(f"{pad}mature(years={y})")
    if y == 0:
        return t0
    result = (1 + s) * mature(t0, s, y - 1, depth + 1)
    print(f"{pad}returns {result}")
    return result

mature(10, 2, 3)
```

```text
mature(years=3)
  mature(years=2)
    mature(years=1)
      mature(years=0)
    returns 30
  returns 90
returns 270
```

The calls go down to year 0, then the multiplications happen on the way back up.

---

## Common mistakes

- Using $s$ instead of $1+s$ as the growth factor, which forgets the old trees.
- Looping `years + 1` times.
- Mutable default arguments.

## Exam notes

**Memorise**

- $T(y) = T_0(1+s)^y$.
- LEGB scope rule.
- A function without `return` gives `None`.

**Likely questions**

| Question | Short answer |
| :--- | :--- |
| `*args` against `**kwargs`? | Tuple of positional extras against dict of keyword extras. |
| (5, 1, 4)? | $5 \times 2^4 = 80$ |
| What does `global` do? | Lets a function rebind a module level name. |
| What is a lambda? | A small anonymous function with one expression. |
