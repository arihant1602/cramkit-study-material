---
title: "Lists, Exceptions and the Climate Data Analyzer"
summary: "List operations and error handling, applied to parsing, validating and summarising a string of daily temperatures."
---

# Lists, Exceptions and the Climate Data Analyzer

A **list** is an ordered, **mutable** collection of items. It is the most used container in Python.

---

## 1. List basics

```python
temps = [30.5, 32.1, 29.8]
temps.append(31.0)            # add at the end
temps.insert(0, 28.0)         # add at a position
print(temps)
temps[1] = 30.0               # change in place
last = temps.pop()            # remove and return the last
temps.remove(28.0)            # remove by value
print(temps, last)
print(len(temps), min(temps), max(temps), sum(temps))
print(sorted(temps), temps)   # sorted() makes a new list
```

```text
[28.0, 30.5, 32.1, 29.8, 31.0]
[30.0, 32.1, 29.8] 31.0
3 29.8 32.1 91.9
[29.8, 30.0, 32.1] [30.0, 32.1, 29.8]
```

| Operation | Time |
| :--- | :--- |
| `x[i]`, `len(x)`, `append`, `pop()` | constant |
| `insert(0, v)`, `pop(0)`, `remove`, `in` | grows with length |
| `min`, `max`, `sum` | grows with length |
| `sort` | $n \log n$ |

### Aliasing and copying

```python
a = [1, 2]
b = a           # same list, two names
c = a[:]        # a copy
a.append(3)
print(a, b, c)

grid = [[0] * 3] * 2       # one inner list, repeated
grid[0][0] = 1
print(grid)
grid = [[0] * 3 for _ in range(2)]   # separate rows
grid[0][0] = 1
print(grid)
```

```text
[1, 2, 3] [1, 2, 3] [1, 2]
[[1, 0, 0], [1, 0, 0]]
[[1, 0, 0], [0, 0, 0]]
```

### List comprehension

`[expression for item in sequence if condition]` builds a list in one line.

```python
readings = "25.4 27.8 26.5".split()
values = [float(r) for r in readings]
print(values)
print([v for v in values if v > 26])
print([x * x for x in range(6)])
```

```text
[25.4, 27.8, 26.5]
[27.8, 26.5]
[0, 1, 4, 9, 16, 25]
```

---

## 2. Exceptions

An **exception** is an error raised while the program runs. Unhandled, it stops the program. `try` and `except` let you handle it.

```python
def to_float(text):
    try:
        value = float(text)
    except ValueError:
        return "not a number"
    else:
        return value            # runs when there was no error
    finally:
        print("checked", repr(text))   # always runs

print(to_float("2.5"))
print(to_float("two"))
```

```text
checked '2.5'
2.5
checked 'two'
not a number
```

You can raise your own: `raise ValueError("reason")`.

| Exception | Typical cause |
| :--- | :--- |
| `ValueError` | right type, bad value: `float("abc")` |
| `TypeError` | wrong type: `"a" + 1` |
| `IndexError` | list position out of range |
| `KeyError` | dictionary key missing |
| `ZeroDivisionError` | divide by zero |

---

## 3. The experiment: Climate Change Data Analyzer

Scientists record daily temperatures as one string. Find the highest, lowest and average.

**Rules**

- Input is space separated float values, for example `"30.5 31.2"`.
- All values must be valid numbers.
- There must be **at least two** values.
- Each value must be from $-100.0$ to $60.0$ °C.
- Average is rounded to 2 decimals.
- Invalid input (non-numeric, empty, out of range) gives an error message.

**Input format:** one string, such as `25.4 27.8 26.5`.

**Output format:**

```text
Highest:
Lowest:
Average:
```

$$\text{average} = \frac{1}{n}\sum_{i=1}^{n} t_i$$

### Solution

```python
def parse_temperatures(line):
    parts = line.split()
    if not parts:
        raise ValueError("input is empty")
    values = []
    for part in parts:
        try:
            value = float(part)
        except ValueError:
            raise ValueError(f"'{part}' is not a number")
        if not -100.0 <= value <= 60.0:
            raise ValueError(f"{part} is outside -100.0 to 60.0")
        values.append(value)
    if len(values) < 2:
        raise ValueError("at least two values are required")
    return values


def analyse(line):
    try:
        values = parse_temperatures(line)
    except ValueError as error:
        print("Error:", error)
        return
    average = sum(values) / len(values)
    print(f"Highest: {max(values)}")
    print(f"Lowest: {min(values)}")
    print(f"Average: {average:.2f}")


analyse("25.4 27.8 26.5")
```

```text
Highest: 27.8
Lowest: 25.4
Average: 26.57
```

**Check by hand:** $(25.4 + 27.8 + 26.5) / 3 = 79.7 / 3 = 26.566\ldots$, which rounds to 26.57.

Lab version of the last line:

```python
# not runnable: needs analyse() above and a keyboard
analyse(input())
```

### Line by line idea

| Code | What it does |
| :--- | :--- |
| `line.split()` | breaks on any whitespace, so extra spaces are harmless |
| `if not parts` | empty or blank input |
| `float(part)` inside `try` | converts, and catches bad text |
| `not -100.0 <= value <= 60.0` | range check with a chained comparison |
| `len(values) < 2` | enforces the minimum count |
| `raise ValueError` | one path for every kind of bad input |
| `:.2f` | two decimal places |

### Edge cases

```python
def check(line):
    parts = line.split()
    if not parts:
        return "Error: input is empty"
    try:
        v = [float(p) for p in parts]
    except ValueError:
        return "Error: non-numeric value"
    if not all(-100.0 <= x <= 60.0 for x in v):
        return "Error: out of range"
    if len(v) < 2:
        return "Error: at least two values are required"
    return f"Highest: {max(v)} Lowest: {min(v)} Average: {sum(v) / len(v):.2f}"

for line in ["", "   ", "30.5", "30.5 abc", "30.5 75", "-100 60",
             "20 20 20", "nan 30", "  -5.5   3 "]:
    print(f"{line!r:14} {check(line)}")
```

```text
''             Error: input is empty
'   '          Error: input is empty
'30.5'         Error: at least two values are required
'30.5 abc'     Error: non-numeric value
'30.5 75'      Error: out of range
'-100 60'      Highest: 60.0 Lowest: -100.0 Average: -20.00
'20 20 20'     Highest: 20.0 Lowest: 20.0 Average: 20.00
'nan 30'       Error: out of range
'  -5.5   3 '  Highest: 3.0 Lowest: -5.5 Average: -1.25
```

> [!IMPORTANT]
> `float("nan")` and `float("inf")` convert without error. The chained range test rejects both, because every comparison with `nan` is False. A test written as `if x < -100 or x > 60` would let `nan` through.

This second version is shorter. It uses `all()`, which is True only when every item passes.

---

## 4. Second worked example: days above average

```python
temps = [31.0, 33.5, 29.0, 34.5, 30.0]
average = sum(temps) / len(temps)
hot = [(day, t) for day, t in enumerate(temps, start=1) if t > average]
print(f"Average {average:.2f}")
for day, t in hot:
    print(f"Day {day}: {t}")
```

```text
Average 31.60
Day 2: 33.5
Day 4: 34.5
```

## Common mistakes

- Comparing temperatures as strings: `"9" > "10"` is True.
- Using `split(" ")`, which produces empty strings on double spaces.
- A bare `except:` that hides programming errors. Name the exception.
- Dividing by `len(values)` before checking that the list is not empty.

## Exam notes

**Memorise**

- List: ordered, mutable, allows duplicates.
- `append` adds one item, `extend` adds each item of another sequence.
- `sort()` changes the list and returns `None`. `sorted()` returns a new list.
- `try`, `except`, `else`, `finally`.

**Likely questions**

| Question | Short answer |
| :--- | :--- |
| `b = a` against `b = a[:]`? | Same object against shallow copy. |
| What is an exception? | A run time error object that can be caught. |
| When does `finally` run? | Always, with or without an error. |
| How do you turn `"1 2 3"` into numbers? | `list(map(float, s.split()))` |
