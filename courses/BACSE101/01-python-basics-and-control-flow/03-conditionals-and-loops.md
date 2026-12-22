---
title: "Conditionals and Loops"
summary: "Decisions with if, elif and else, repetition with while and for, range, break, continue and nested loops."
---

# Conditionals and Loops

Programs need two things beyond straight-line steps: **choosing** (conditionals) and **repeating** (loops). Together they are called **control flow**.

---

## 1. if, elif, else

```python
def band(marks):
    if marks >= 90:
        return "S"
    elif marks >= 80:
        return "A"
    elif marks >= 50:
        return "Pass"
    else:
        return "Fail"

for m in (95, 80, 50, 49):
    print(m, band(m))
```

```text
95 S
80 A
50 Pass
49 Fail
```

- The line with the condition ends in a **colon**.
- The body is **indented** (4 spaces). Indentation is how Python knows what is inside.
- Conditions are tested top to bottom. Only the **first** true branch runs.

```mermaid
flowchart TD
    S["marks"] --> A{"marks >= 90"}
    A -- yes --> R1["S"]
    A -- no --> B{"marks >= 80"}
    B -- yes --> R2["A"]
    B -- no --> C{"marks >= 50"}
    C -- yes --> R3["Pass"]
    C -- no --> R4["Fail"]
```

> [!IMPORTANT]
> Order your thresholds from strict to loose. If `marks >= 50` came first, a mark of 95 would be reported as only "Pass".

### Conditional expression and match

```python
n = 7
parity = "even" if n % 2 == 0 else "odd"
print(parity)

choice = 2
match choice:                 # Python 3.10 or later
    case 1:
        print("Rice")
    case 2:
        print("Wheat")
    case _:
        print("Other")
```

```text
odd
Wheat
```

---

## 2. The while loop

Repeats **as long as** the condition is true. Use it when you do not know the number of repeats in advance.

```python
n = 4096
steps = 0
while n > 1:
    n //= 2
    steps += 1
print(steps)
```

```text
12
```

A `while` loop needs three parts: a starting value, a condition, and a change that eventually makes the condition false.

## 3. The for loop and range

`for` takes items one at a time from a **sequence**.

| Call | Produces |
| :--- | :--- |
| `range(5)` | 0, 1, 2, 3, 4 |
| `range(2, 6)` | 2, 3, 4, 5 |
| `range(1, 10, 3)` | 1, 4, 7 |
| `range(5, 0, -1)` | 5, 4, 3, 2, 1 |

The stop value is **never included**.

```python
print(list(range(5)), list(range(5, 0, -1)))
for letter in "DNA":
    print(letter, end=".")
print()
for index, crop in enumerate(["Rice", "Wheat", "Maize"], start=1):
    print(index, crop)
for name, rate in zip(["Video", "Drone"], [250, 300]):
    print(name, rate)
```

```text
[0, 1, 2, 3, 4] [5, 4, 3, 2, 1]
D.N.A.
1 Rice
2 Wheat
3 Maize
Video 250
Drone 300
```

---

## 4. break, continue, else

| Statement | Effect |
| :--- | :--- |
| `break` | leave the nearest loop now |
| `continue` | skip to the next repeat |
| `pass` | do nothing (placeholder) |
| loop `else` | runs only if the loop finished **without** `break` |

```python
def smallest_factor(n):
    for d in range(2, int(n ** 0.5) + 1):
        if n % d == 0:
            print(n, "has factor", d)
            break
    else:
        print(n, "is prime")

smallest_factor(91)
smallest_factor(97)

for i in range(1, 8):
    if i % 3 == 0:
        continue
    print(i, end=" ")
print()
```

```text
91 has factor 7
97 is prime
1 2 4 5 7 
```

---

## 5. Common loop patterns

```python
data = [12, 7, 25, 3]

total = 0                      # accumulate
for x in data:
    total += x

count = 0                      # count with a condition
for x in data:
    if x > 10:
        count += 1

best = data[0]                 # find the maximum
for x in data[1:]:
    if x > best:
        best = x

print(total, count, best)
print(sum(data), len([x for x in data if x > 10]), max(data))
```

```text
47 2 25
47 2 25
```

## 6. Worked example: sum of digits

```python
def digit_sum(n):
    total = 0
    n = abs(n)
    while n:
        digit = n % 10
        total += digit
        print(f"digit={digit} total={total}")
        n //= 10
    return total

print(digit_sum(4729))
```

```text
digit=9 total=9
digit=2 total=11
digit=7 total=18
digit=4 total=22
22
```

## 7. Worked example: nested loops

The inner loop runs completely for **each** step of the outer loop.

```python
for row in range(1, 5):
    print(" " * (4 - row) + "*" * (2 * row - 1))
```

```text
   *
  ***
 *****
*******
```

A loop over $n$ items inside another loop over $n$ items does $n^2$ steps.

---

## 8. Tracing a loop by hand

A **trace table** lists the variables after every repeat. Exams often ask for the output of a loop, and this is the safe way to get it. Here is Euclid's method for the greatest common divisor:

```python
a, b = 48, 18
print("a  b  remainder")
while b:
    print(f"{a:<3}{b:<3}{a % b}")
    a, b = b, a % b
print("gcd =", a)
```

```text
a  b  remainder
48 18 12
18 12 6
12 6  0
gcd = 6
```

How to read it:

- The condition `while b` is true while `b` is not 0.
- Each repeat replaces the pair $(a, b)$ by $(b, a \bmod b)$.
- The second number gets strictly smaller, so the loop must end.

## 9. Worked example: validating input with a loop

Keep asking until the value is acceptable. The sample answers stand in for typing.

```python
answers = iter(["abc", "-4", "12"])
while True:
    text = next(answers)
    if not text.isdigit():
        print(repr(text), "rejected: not a whole number")
        continue
    value = int(text)
    if value > 0:
        print("accepted", value)
        break
```

```text
'abc' rejected: not a whole number
'-4' rejected: not a whole number
accepted 12
```

| Situation | Loop to choose |
| :--- | :--- |
| Known number of repeats | `for i in range(n)` |
| Every item of a collection | `for item in items` |
| Until something happens | `while condition` |
| At least once, then test | `while True` with `break` |

Python has no `do while` statement. The last row is how you write one.

---

## Common mistakes

- Off by one: `range(1, n)` stops at $n-1$.
- Forgetting to change the loop variable in a `while` loop, which never ends.
- Using several separate `if` statements when you meant one `if / elif` chain.
- Removing items from a list while looping over it. Build a new list instead.

## Exam notes

**Memorise**

- `range(start, stop, step)` excludes `stop`.
- Loop `else` runs when there was no `break`.
- `enumerate` gives index and item. `zip` pairs sequences and stops at the shortest.

**Likely questions**

| Question | Short answer |
| :--- | :--- |
| `for` against `while`? | `for` walks a sequence. `while` repeats while a condition holds. |
| `break` against `continue`? | Exit the loop against skip to the next repeat. |
| How many times does `range(10, 0, -3)` run? | 4: the values 10, 7, 4, 1. |
| What does `pass` do? | Nothing. It fills a place where a statement is required. |
