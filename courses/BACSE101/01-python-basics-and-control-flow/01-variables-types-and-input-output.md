---
title: "Variables, Data Types and Input Output"
summary: "How a Python program runs, what variables and types are, how to convert them, and how to read input and print formatted output."
---

# Variables, Data Types and Input Output

> [!NOTE]
> The BACSE101 syllabus is lab only: it lists experiments and no theory modules. The grouping of these notes into eight modules is **ours**. The experiments stay in syllabus order, and each module teaches the Python you need before solving them.

A **program** is a list of instructions that the computer carries out one after another, top to bottom. Python reads your file and executes it line by line.

---

## 1. Your first program

```python
print("Hello, lab")
print(2 + 3)
print("2 + 3")
```

```text
Hello, lab
5
2 + 3
```

- `print(...)` is a **function**: a named action. The brackets hold what you give it.
- Text inside quotes is a **string** and is printed as written.
- Without quotes, `2 + 3` is **calculated** first.

A `#` starts a **comment**. Python ignores the rest of that line.

---

## 2. Variables

A **variable** is a name that refers to a value. The `=` sign means "assign", not "is equal to".

```python
rate = 50          # the name rate now refers to 50
rate = rate + 5    # right side first (55), then rebind rate
crop = "Rice"
print(rate, crop)
a, b = 3, 8        # assign two names at once
a, b = b, a        # swap without a temporary variable
print(a, b)
```

```text
55 Rice
8 3
```

### Naming rules

| Rule | Valid | Invalid |
| :--- | :--- | :--- |
| Letters, digits, underscore only | `total_1` | `total-1` |
| Cannot start with a digit | `x2` | `2x` |
| Cannot be a keyword | `for_each` | `for` |
| Case matters | `Rate` and `rate` differ | |

---

## 3. Basic data types

| Type | Meaning | Example |
| :--- | :--- | :--- |
| `int` | whole number, any size | `42`, `-7` |
| `float` | decimal number (binary approximation) | `3.14`, `2.0` |
| `str` | text | `"wheat"` |
| `bool` | truth value | `True`, `False` |
| `NoneType` | no value | `None` |

Python is **dynamically typed**: the value carries the type, not the name. `type()` tells you what you have.

```python
for value in (42, 3.0, "42", True, None):
    print(repr(value), type(value).__name__)

print(0.1 + 0.2)
print(0.1 + 0.2 == 0.3)
print(abs((0.1 + 0.2) - 0.3) < 1e-9)
```

```text
42 int
3.0 float
'42' str
True bool
None NoneType
0.30000000000000004
False
True
```

> [!IMPORTANT]
> Floats are stored in binary, so most decimals are not exact. Never compare floats with `==` when they come from arithmetic. Compare the difference with a small tolerance, or use `math.isclose`.

---

## 4. Type conversion

```python
print(int("25") + 1)
print(float("30.5") * 2)
print(str(7) + " days")
print(int(9.9), int(-9.9))       # int() cuts toward zero
print(round(9.9), round(2.5), round(3.5))
print(bool(0), bool(""), bool("No"), bool([]))

try:
    int("3.5")
except ValueError as error:
    print("ValueError:", error)
```

```text
26
61.0
7 days
9 -9
10 2 4
False False True False
ValueError: invalid literal for int() with base 10: '3.5'
```

- `int("3.5")` fails: the text is not a whole number. Use `int(float("3.5"))`.
- `round(2.5)` gives `2`. Python rounds exact halves to the **even** neighbour.
- Zero, empty string, empty list and `None` are **falsy**. Everything else is truthy, including the string `"No"`.

---

## 5. Input

`input()` waits for the user to type a line and **always returns a string**.

```python
# not runnable: waits for keyboard input
name = input("Crop name: ")
rate = float(input("Market rate: "))
count = int(input())
heights = list(map(float, input().split()))   # "1.5 1.7" -> [1.5, 1.7]
systolic, diastolic = map(int, input().split("/"))   # "120/80"
```

> [!TIP]
> In these notes, code must run without a keyboard. So the work goes inside **functions** and we call them with sample data. In the lab, you replace the sample data with `input()` calls. This is also better design: the logic can be tested on its own.

You can also feed a program fake keyboard lines while testing:

```python
lines = iter(["Rice", "20", "30.5 32.1 29.8"])
read = lambda: next(lines)      # stands in for input()

crop = read()
rate = float(read())
temps = list(map(float, read().split()))
print(crop, rate, temps)
```

```text
Rice 20.0 [30.5, 32.1, 29.8]
```

---

## 6. Output formatting

Lab evaluators compare output **character by character**, so format matters.

```python
name, total, share = "Asha", 1800, 0.12345
print(name, total)                    # space between items
print(name, total, sep=" | ")         # custom separator
print("Total:", end=" ")              # stay on the same line
print(total)
print(f"Total is {total} rupees")     # f-string
print(f"{share:.2f}")                 # 2 decimal places
print(f"{share:.1%}")                 # as a percentage
print(f"{total:,}")                   # thousands separator
print(f"[{name:<8}][{total:>8}][{total:08.2f}]")
print(f"{total=}")                    # quick debugging
```

```text
Asha 1800
Asha | 1800
Total: 1800
Total is 1800 rupees
0.12
12.3%
1,800
[Asha    ][    1800][01800.00]
total=1800
```

| Format | Meaning |
| :--- | :--- |
| `{x:.2f}` | fixed, 2 decimals |
| `{x:>8}` / `{x:<8}` / `{x:^8}` | right, left, centre in width 8 |
| `{x:03d}` | integer padded with zeros |
| `{x:.1%}` | multiply by 100 and add % |

---

## 7. Worked example: simple interest

Given principal 5000, rate 8% and time 3 years, interest is $5000 \times 8 \times 3 / 100 = 1200$.

```python
def interest(principal, rate, years):
    return principal * rate * years / 100

si = interest(5000, 8, 3)
print(f"Interest: {si:.2f}")
print(f"Amount: {5000 + si:.2f}")
```

```text
Interest: 1200.00
Amount: 6200.00
```

## 8. Worked example: split a duration

Convert 7384 seconds into hours, minutes and seconds using whole division `//` and remainder `%`.

```python
total = 7384
hours, rest = divmod(total, 3600)
minutes, seconds = divmod(rest, 60)
print(f"{hours:02d}:{minutes:02d}:{seconds:02d}")
```

```text
02:03:04
```

Check: $2 \times 3600 + 3 \times 60 + 4 = 7384$.

---

## Common mistakes

- Doing arithmetic on `input()` without converting: `"2" + "3"` is `"23"`.
- Writing `=` when you mean `==` in a condition.
- Indenting a line for no reason. Indentation has meaning in Python.
- Naming a variable `list`, `str`, `sum` or `input`, which hides the built-in.
- Printing extra words or prompts when the expected output does not have them.

## Exam notes

**Memorise**

- `input()` returns `str`. Convert with `int()` or `float()`.
- `print(a, b, sep=" ", end="\n")` are the defaults.
- Falsy values: `0`, `0.0`, `""`, `[]`, `{}`, `set()`, `()`, `None`, `False`.
- `f"{x:.2f}"` for two decimals.

**Likely questions**

| Question | Short answer |
| :--- | :--- |
| Is Python compiled or interpreted? | Source is compiled to bytecode, which an interpreter runs. It is usually called interpreted. |
| What is dynamic typing? | Types belong to values and are checked while running. A name can be rebound to any type. |
| Difference between `int()` and `round()`? | `int` truncates toward zero. `round` goes to the nearest, halves to even. |
| How do you read two integers on one line? | `a, b = map(int, input().split())` |
| Why is `0.1 + 0.2 == 0.3` False? | Binary floating point cannot store these decimals exactly. |
