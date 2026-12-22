---
title: "Number Game: Exhaustive Search over Expressions"
summary: "Generating every operator combination with itertools, evaluating left to right, and picking the single closest expression to a target."
---

# Number Game: Exhaustive Search over Expressions

**Exhaustive search** (brute force) means: list every candidate, test each one, keep the best. It is the right method when the number of candidates is small.

---

## 1. Tools from itertools

```python
from itertools import permutations, product

print(list(product("+-", repeat=2)))
print(list(permutations([1, 2, 3])))
print(len(list(product("+-*/", repeat=3))), len(list(permutations(range(4)))))
```

```text
[('+', '+'), ('+', '-'), ('-', '+'), ('-', '-')]
[(1, 2, 3), (1, 3, 2), (2, 1, 3), (2, 3, 1), (3, 1, 2), (3, 2, 1)]
64 24
```

| Function | Gives | Count |
| :--- | :--- | :--- |
| `product(S, repeat=k)` | every sequence of length k, repeats allowed | $\lvert S\rvert^k$ |
| `permutations(items)` | every ordering | $n!$ |

---

## 2. The experiment

Alchemists build an arithmetic expression from given numbers to match a target.

- Use each number exactly once, with `+`, `-`, `*`, `/`.
- Division must give an integer.
- Evaluate strictly **left to right**, no brackets and no precedence.
- All numbers are positive integers.
- If nothing matches exactly, return the closest expression.
- If several expressions give the same best result, return `No single solution`.

**Input:** `((num1, num2, ..., numN), target)`. **Output:** a string such as `2+3*5`, or `No single solution`, or an error message.

### Left to right evaluation

`2+3*5` here means $(2+3)\times 5 = 25$, **not** $2 + 15 = 17$. So we cannot use Python's `eval`, which follows precedence. We keep a running total and apply one operator at a time.

| Step | Operator | Number | Running total |
| :---: | :---: | :---: | :---: |
| start | | 2 | 2 |
| 1 | `+` | 3 | 5 |
| 2 | `*` | 5 | 25 |

> [!WARNING]
> The syllabus does not say whether the numbers may be **reordered**. If they may, `2+3` and `3+2` are two expressions with the same result, so almost every answer becomes a tie. These notes therefore keep the numbers in the **given order** and choose only the operators. A `reorder` switch below shows the other reading. Confirm which one your lab wants.

---

## 3. Algorithm

1. Validate the input.
2. For each choice of $n-1$ operators ($4^{n-1}$ choices):
   - evaluate left to right,
   - drop the choice if a division is not exact,
   - compute the distance $\lvert \text{value} - \text{target}\rvert$.
3. Keep all expressions with the smallest distance.
4. Exactly one kept: return it. More than one: `No single solution`.

## 4. Solution

```python
from itertools import permutations, product


def evaluate(numbers, operators):
    total = numbers[0]
    for op, x in zip(operators, numbers[1:]):
        if op == "+":
            total += x
        elif op == "-":
            total -= x
        elif op == "*":
            total *= x
        else:
            if total % x != 0:
                return None          # division is not exact
            total //= x
    return total


def valid(data):
    if not (isinstance(data, tuple) and len(data) == 2):
        return False
    numbers, target = data
    return (isinstance(numbers, tuple) and len(numbers) >= 1
            and all(type(x) is int and x > 0 for x in numbers)
            and type(target) is int)


def number_game(data, reorder=False):
    if not valid(data):
        return "Error: invalid input"
    numbers, target = data
    orders = set(permutations(numbers)) if reorder else [numbers]
    best_distance, best = None, set()
    for order in orders:
        for ops in product("+-*/", repeat=len(order) - 1):
            value = evaluate(order, ops)
            if value is None:
                continue
            text = str(order[0]) + "".join(
                op + str(x) for op, x in zip(ops, order[1:]))
            distance = abs(value - target)
            if best_distance is None or distance < best_distance:
                best_distance, best = distance, {text}
            elif distance == best_distance:
                best.add(text)
    return best.pop() if len(best) == 1 else "No single solution"


tests = [((2, 3, 5), 25),   # exact
         ((4, 5), 18),      # closest
         ((2, 2), 4),       # tie
         ((8, 4, 2), 1),    # uses exact division
         ((7,), 10),        # single number
         ((3, -1), 2),      # invalid
         ((), 5)]           # invalid
for t in tests:
    print(t, "->", number_game(t))
print("reorder:", number_game(((2, 3, 5), 25), reorder=True))
```

```text
((2, 3, 5), 25) -> 2+3*5
((4, 5), 18) -> 4*5
((2, 2), 4) -> No single solution
((8, 4, 2), 1) -> 8/4/2
((7,), 10) -> 7
((3, -1), 2) -> Error: invalid input
((), 5) -> Error: invalid input
reorder: No single solution
```

Lab version, reading a line such as `((2,3,5),25)`:

```python
# not runnable: needs number_game() above and a keyboard
import ast

try:
    print(number_game(ast.literal_eval(input())))
except (ValueError, SyntaxError):
    print("Error: invalid input")
```

`ast.literal_eval` safely turns text into a tuple. Never use `eval` on user input.

---

## 5. Line by line idea

| Code | What it does |
| :--- | :--- |
| `total = numbers[0]` | the running value starts at the first number |
| `zip(operators, numbers[1:])` | pairs each operator with the next number |
| `total % x != 0` | rejects a division with a remainder |
| `type(x) is int` | rejects floats and `True` |
| `product("+-*/", repeat=n-1)` | every way to fill the gaps |
| `best` is a set | equal expression strings are counted once |

## 6. Second worked example: see the whole search

For `((8, 4, 2), 1)` there are $4^2 = 16$ operator choices. Here are those within distance 1 of the target.

```python
from itertools import product

def run(nums, ops):
    total = nums[0]
    for op, x in zip(ops, nums[1:]):
        if op == "/" and total % x:
            return None
        total = {"+": lambda: total + x, "-": lambda: total - x,
                 "*": lambda: total * x, "/": lambda: total // x}[op]()
    return total

nums = (8, 4, 2)
for ops in product("+-*/", repeat=2):
    v = run(nums, ops)
    if v is not None and abs(v - 1) <= 1:
        print(f"8{ops[0]}4{ops[1]}2 = {v}")
```

```text
8-4-2 = 2
8-4/2 = 2
8/4-2 = 0
8/4/2 = 1
```

## 7. Cost and edge cases

- Fixed order: $4^{n-1}$ expressions. With reordering: $n! \times 4^{n-1}$. For $n=6$ that is 1024 against 737280.
- Division by zero cannot happen: every number is positive, and `total` is only divided **by** a number.
- `total` itself may become 0 or negative, which is allowed.
- One number: the only expression is that number.

## Common mistakes

- Using `eval`, which applies `*` and `/` first.
- Checking only the final value for being an integer. Each division must be exact.
- Returning the first best expression without checking for ties.

## Exam notes

**Memorise**

- Number of operator choices for $n$ numbers: $4^{n-1}$.
- Keep the best distance and a collection of all expressions that achieve it.

**Likely questions**

| Question | Short answer |
| :--- | :--- |
| What is brute force? | Try every candidate and keep the best. |
| Left to right value of `4+6/2`? | 5 |
| `product` against `permutations`? | Repeats allowed with fixed length, against orderings of the items. |
| Why is this exponential? | Each extra number multiplies the choices by 4. |
