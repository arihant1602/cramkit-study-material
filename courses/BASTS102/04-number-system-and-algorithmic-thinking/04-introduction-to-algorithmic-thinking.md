---
title: "Introduction to Algorithmic Thinking and Problem Solving"
summary: "What an algorithm is, a problem solving routine, decomposition, pattern finding, tracing and growth of work."
---

# Introduction to Algorithmic Thinking and Problem Solving

## The idea

**Algorithmic thinking** is solving a problem as a clear sequence of steps that anyone (or a machine) can follow and get the right answer.

An **algorithm** is a finite list of unambiguous steps that takes input, produces output and always **terminates**.

| Property | Meaning |
| --- | --- |
| Input and output | stated clearly |
| Definiteness | no vague step |
| Finiteness | stops |
| Effectiveness | each step can be done |
| Correctness | right answer for every valid input |

## A four step routine (after Polya)

```mermaid
flowchart LR
  A["Understand"] --> B["Plan"] --> C["Carry out"] --> D["Check"]
  D -->|"wrong or slow"| B
```

1. **Understand:** what is given, what is asked, what are the limits? Try a tiny example.
2. **Plan:** pick a tool below.
3. **Carry out:** write steps or code.
4. **Check:** test edge cases (0, 1, repeated values, very large).

## Thinking tools

| Tool | Meaning | Example |
| --- | --- | --- |
| Decomposition | split into smaller parts | report = read, compute, print |
| Pattern recognition | spot the repetition | sum of odd numbers is a square |
| Abstraction | keep only what matters | a city map as points and roads |
| Work backwards | start from the goal | game of taking sticks |
| Brute force | try all cases | small search spaces |
| Divide and conquer | halve the problem | binary search |

## How work grows

| Growth | Name | For $n = 1000$, about |
| --- | --- | --- |
| $\log_2 n$ | logarithmic | 10 |
| $n$ | linear | 1000 |
| $n \log_2 n$ | | 10000 |
| $n^2$ | quadratic | 1000000 |
| $2^n$ | exponential | too large to run |

## Worked examples

### 1. Largest of a list

Keep a "best so far"; compare each element once: $n-1$ comparisons.

```python
def largest(values):
    best = values[0]
    for v in values[1:]:
        if v > best:
            best = v
    return best

print(largest([12, 45, 7, 45, 30]))
```

```text
45
```

### 2. Guessing a number with halving

A number from 1 to 100 is found in at most 7 guesses, because $2^7 = 128 \ge 100$.

```python
def guess(secret, lo=1, hi=100):
    steps = 0
    while lo <= hi:
        mid = (lo + hi) // 2
        steps += 1
        if mid == secret:
            return steps
        if mid < secret:
            lo = mid + 1
        else:
            hi = mid - 1

print(guess(73), max(guess(s) for s in range(1, 101)))
```

```text
6 7
```

For 73 the guesses are 50, 75, 62, 68, 71, 73: six steps.

### 3. Work backwards

21 sticks; players take 1 to 3 in turn; whoever takes the last stick wins. Winning idea: leave your opponent a **multiple of 4**. From 21 take 1, leaving 20. Then whatever they take ($k$), you take $4-k$.

### 4. Find the pattern

$1 + 3 + 5 + \cdots + 99$: there are 50 odd numbers and the sum is $50^2 = 2500$. One formula replaces 49 additions.

### 5. Count with decomposition

How many digits are used to number pages 1 to 500? Split by length: $9 \times 1 + 90 \times 2 + 401 \times 3 = 9 + 180 + 1203 = 1392$.

## Practice set

1. Most guesses needed for 1 to 1000 by halving?
2. With 1 to 3 sticks and 16 sticks, should you move first?
3. Digits used to number pages 1 to 100.

**Answers:** 1) 10. 2) No, 16 is a multiple of 4, so the second player wins. 3) 192.

## Greedy can fail

Make 6 using coins 1, 3 and 4. Taking the biggest coin first gives $4 + 1 + 1$ (3 coins), but $3 + 3$ uses only **2**. Always test a shortcut rule on small cases.

```python
def fewest(amount, coins):
    best = [0] + [None] * amount
    for a in range(1, amount + 1):
        best[a] = min(best[a - c] for c in coins if c <= a) + 1
    return best[amount]

print(fewest(6, [1, 3, 4]))
```

```text
2
```

This builds the answer for each amount from smaller amounts, an idea called dynamic programming.

## Common mistakes

- Coding before understanding the input limits.
- No stopping condition.
- Testing only one friendly example.
- Using binary search on unsorted data.

## Exam notes

**Memorise:** properties of an algorithm, the four steps, growth order $\log n < n < n\log n < n^2 < 2^n$.

**Likely questions**

- *Define algorithm.* A finite, unambiguous procedure that turns input into output.
- *Why is binary search fast?* Each comparison halves the remaining range.
- *Flowchart symbols?* Oval start or end, rectangle process, diamond decision, parallelogram input or output.
