---
title: "Branching and Repetitive Problems"
summary: "Decisions, loops, nested loops, recursion and dry runs with flowcharts and runnable examples."
---

# Branching and Repetitive Problems

## The three building blocks

| Block | Meaning | Example |
| --- | --- | --- |
| Sequence | steps one after another | read, add, print |
| **Branching** (selection) | choose a path | if marks at least 40 then pass |
| **Repetition** (iteration or recursion) | do again | add 100 numbers |

## Branching

Order the conditions from most specific to most general. Exactly one branch of an if, else if, else chain runs.

```mermaid
flowchart TD
  A["Read year"] --> B{"Divisible by 400?"}
  B -->|"yes"| L["Leap"]
  B -->|"no"| C{"Divisible by 100?"}
  C -->|"yes"| N["Not leap"]
  C -->|"no"| D{"Divisible by 4?"}
  D -->|"yes"| L
  D -->|"no"| N
```

```python
def is_leap(y):
    if y % 400 == 0:
        return True
    if y % 100 == 0:
        return False
    return y % 4 == 0

for y in (1900, 2000, 2024, 2026):
    print(y, is_leap(y))
```

```text
1900 False
2000 True
2024 True
2026 False
```

## Repetition

| Loop | Use when |
| --- | --- |
| Counted (for) | you know the number of turns |
| Conditional (while) | stop on a condition |
| Recursion | a problem contains a smaller copy of itself |

Every loop needs a **start value**, a **condition** and a **change** that moves towards stopping.

## Solved problems

### 1. Dry run of a loop (easy)

Sum the digits of 4725.

```python
n, total = 4725, 0
while n > 0:
    d = n % 10
    total += d
    n //= 10
    print(d, total, n)
```

```text
5 5 472
2 7 47
7 14 4
4 18 0
```

### 2. FizzBuzz

Check the combined case first, or it never runs.

```python
for i in range(1, 16):
    if i % 15 == 0:
        word = "FizzBuzz"
    elif i % 3 == 0:
        word = "Fizz"
    elif i % 5 == 0:
        word = "Buzz"
    else:
        word = str(i)
    print(word, end=" ")
```

```text
1 2 Fizz 4 Buzz Fizz 7 8 Fizz Buzz 11 Fizz 13 14 FizzBuzz 
```

### 3. Collatz steps

If even, halve; if odd, triple and add 1. From 6: 6, 3, 10, 5, 16, 8, 4, 2, 1, which is 8 steps.

### 4. Nested loops

The inner loop runs completely for each outer turn. For $i$ from 1 to $n$ and $j$ from 1 to $i$, the body runs $n(n+1)/2$ times: 5050 for $n = 100$.

### 5. Pattern printing

```python
for i in range(1, 5):
    print(" " * (4 - i) + "*" * (2 * i - 1))
```

```text
   *
  ***
 *****
*******
```

Row $i$ needs $4 - i$ spaces and $2i - 1$ stars.

### 6. Recursion: factorial

$f(0) = 1$ (**base case**), $f(n) = n f(n-1)$ (**recursive case**). $f(4) = 4 \times 3 \times 2 \times 1 \times f(0) = 24$.

### 7. Tower of Hanoi (placement level)

Move $n$ discs from A to C: move $n-1$ to B, move the largest to C, move $n-1$ onto it. So $T(n) = 2T(n-1) + 1 = 2^n - 1$.

```python
def hanoi(n, src, aux, dst, moves):
    if n == 0:
        return
    hanoi(n - 1, src, dst, aux, moves)
    moves.append(src + ">" + dst)
    hanoi(n - 1, aux, src, dst, moves)

m = []
hanoi(3, "A", "B", "C", m)
print(len(m), m)
```

```text
7 ['A>C', 'A>B', 'C>B', 'A>C', 'B>A', 'B>C', 'A>C']
```

### 8. Loop with a condition

How many times must 1 be doubled to exceed 1000? $2^{10} = 1024$: **10** times.

### 9. Trace the output

```python
x = 0
for i in range(1, 6):
    if i % 2 == 0:
        x -= i
    else:
        x += i
print(x)
```

```text
3
```

Working: $+1 - 2 + 3 - 4 + 5 = 3$.

## Practice set

1. Value after `s = 1; repeat 4 times: s = 2*s + 1`.
2. Moves for 6 discs.
3. Times the body runs for `i` in 1 to 4 and `j` in 1 to 3.

**Answers:** 1) 31. 2) 63. 3) 12.

## Common mistakes

- Off by one errors: `range(1, n)` stops at $n-1$.
- Forgetting the base case in recursion.
- Testing `% 3` before `% 15`.
- Not updating the loop variable.

## Exam notes

**Memorise:** three blocks; loop needs start, condition, change; $2^n - 1$; $n(n+1)/2$.

**Likely questions**

- *Iteration against recursion?* A loop repeats in place; recursion calls itself and uses stack memory.
- *What is a base case?* The input solved directly, which stops the recursion.
- *How do you dry run?* Make a table of variables and update it line by line.
