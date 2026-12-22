---
title: "Experiment: Menu Driven Subsidy Computation"
summary: "Functions, dictionaries for lookup and the menu loop pattern, applied to computing crop subsidies for Rice, Wheat and Maize."
---

# Experiment: Menu Driven Subsidy Computation

This is the first experiment in the syllabus. It combines input, a choice, a formula and a loop that repeats until the user says No.

---

## 1. Concept: functions

A **function** is a named block of code. You define it once with `def` and call it many times.

```python
def area(length, width=1):
    return length * width

print(area(4, 3))
print(area(4))          # width takes its default
```

```text
12
4
```

- `length`, `width` are **parameters**. The values passed are **arguments**.
- `return` sends a value back and ends the function. Without it the function returns `None`.

## 2. Concept: the menu driven program

A menu program repeats four steps.

```mermaid
flowchart TD
    A["Show the menu"] --> B["Read the choice"]
    B --> C{"Choice valid?"}
    C -- no --> A
    C -- yes --> D["Read data, compute, display"]
    D --> E{"Continue? (Yes/No)"}
    E -- Yes --> A
    E -- No --> F["Print Thank you"]
```

The usual skeleton is `while True:` with a `break`.

---

## 3. The problem

Farmers grow Rice, Wheat or Maize. The subsidy depends on the crop:

| Choice | Crop | Formula |
| :---: | :--- | :--- |
| 1 | Rice | yield × market rate + 100 |
| 2 | Wheat | yield × market rate + 200 |
| 3 | Maize | yield × market rate + 300 |

**Input format**, repeated while the user answers Yes:

```text
1 or 2 or 3
market rate
yield
Yes or No
```

**Output format**

1. Display `Press 1/2/3 to compute the Subsidy of Rice/Wheat/Maize`.
2. Display the type of crop, subsidy, yield and market rate.
3. Ask `Do you want to continue (Yes/No)`. On No, display `Thank you`.

> [!NOTE]
> The market rate comes **before** the yield in the input, even though the formula is written yield first.

---

## 4. Solution

The three formulas differ only in the bonus, so store the bonus in a **dictionary** (a key to value table) instead of writing three branches.

To run without a keyboard, `menu` takes a `read` function. We pass it prepared lines.

```python
CROPS = {"1": ("Rice", 100), "2": ("Wheat", 200), "3": ("Maize", 300)}
PROMPT = "Press 1/2/3 to compute the Subsidy of Rice/Wheat/Maize"


def subsidy(choice, market_rate, crop_yield):
    name, bonus = CROPS[choice]
    return name, crop_yield * market_rate + bonus


def menu(read):
    while True:
        print(PROMPT)
        choice = read().strip()
        if choice not in CROPS:
            print("Invalid choice")
            continue
        try:
            market_rate = float(read())
            crop_yield = float(read())
        except ValueError:
            print("Invalid number")
            continue
        if market_rate < 0 or crop_yield < 0:
            print("Values cannot be negative")
            continue

        name, amount = subsidy(choice, market_rate, crop_yield)
        print(f"Type of Crop: {name}")
        print(f"Subsidy: {amount:.2f}")
        print(f"Yield: {crop_yield:.10g}")
        print(f"Market Rate: {market_rate:.10g}")

        print("Do you want to continue (Yes/No)")
        if read().strip().lower() != "yes":
            print("Thank you")
            break


sample = ["1", "20", "50", "Yes", "3", "18.5", "40", "No"]
lines = iter(sample)
menu(lambda: next(lines))
```

```text
Press 1/2/3 to compute the Subsidy of Rice/Wheat/Maize
Type of Crop: Rice
Subsidy: 1100.00
Yield: 50
Market Rate: 20
Do you want to continue (Yes/No)
Press 1/2/3 to compute the Subsidy of Rice/Wheat/Maize
Type of Crop: Maize
Subsidy: 1040.00
Yield: 40
Market Rate: 18.5
Do you want to continue (Yes/No)
Thank you
```

**Check by hand:** Rice: $50 \times 20 + 100 = 1100$. Maize: $40 \times 18.5 + 300 = 1040$.

In the lab, the last three lines become:

```python
# not runnable: needs the menu function above and a keyboard
menu(input)
```

---

## 5. Line by line idea

| Code | What it does |
| :--- | :--- |
| `CROPS = {...}` | maps the menu key to a (name, bonus) pair |
| `name, bonus = CROPS[choice]` | unpacks the pair into two names |
| `while True` | keep showing the menu |
| `read().strip()` | read a line and drop spaces at both ends |
| `choice not in CROPS` | rejects 4, 0 or letters |
| `try / except ValueError` | catches text where a number is expected |
| `continue` | go back to the menu |
| `{amount:.2f}` | money with two decimals |
| `{crop_yield:.10g}` | prints 50.0 as `50` and 18.5 as `18.5` |
| `lower() != "yes"` | accepts Yes, yes, YES. Anything else ends the program. |

## 6. Edge cases

```python
CROPS = {"1": ("Rice", 100), "2": ("Wheat", 200), "3": ("Maize", 300)}

def subsidy(choice, market_rate, crop_yield):
    name, bonus = CROPS[choice]
    return name, crop_yield * market_rate + bonus

print(subsidy("2", 0, 50))        # zero rate: only the bonus
print(subsidy("2", 25, 0))        # zero yield
print(subsidy("3", 22.75, 1000))  # decimals
print("4" in CROPS, "rice" in CROPS)
```

```text
('Wheat', 200)
('Wheat', 200)
('Maize', 23050.0)
False False
```

| Case | Behaviour |
| :--- | :--- |
| Choice `4` | `Invalid choice`, menu shown again |
| Market rate `abc` | `Invalid number`, menu shown again |
| Negative value | rejected |
| Zero yield | subsidy equals the bonus, as the formula says |
| Answer `no`, `n` or blank | program ends with `Thank you` |

> [!TIP]
> If your lab grader expects whole numbers such as `1100` instead of `1100.00`, change the format to `{amount:.0f}`. The syllabus does not fix the number of decimals.

## 7. Second worked example: a calculator menu

The same pattern works for any menu.

```python
def calculator(commands):
    operations = {"1": ("Add", lambda a, b: a + b),
                  "2": ("Multiply", lambda a, b: a * b)}
    for choice, a, b in commands:
        if choice == "0":
            print("Thank you")
            break
        if choice not in operations:
            print("Invalid choice")
            continue
        name, func = operations[choice]
        print(name, func(a, b))

calculator([("1", 4, 5), ("9", 0, 0), ("2", 4, 5), ("0", 0, 0)])
```

```text
Add 9
Invalid choice
Multiply 20
Thank you
```

A `lambda` is a small unnamed function: `lambda a, b: a + b`.

## Common mistakes

- Comparing the choice to the number `1` when `input()` gave the string `"1"`.
- Forgetting the exit condition, so the menu never ends.
- Reading yield before rate.
- Printing `Thank you` inside the loop on every repeat.

## Exam notes

**Memorise**

- Menu skeleton: `while True`, read choice, branch or look up, ask to continue, `break`.
- A dictionary lookup replaces a long `if / elif` chain.

**Likely questions**

| Question | Short answer |
| :--- | :--- |
| What is a menu driven program? | One that repeatedly offers numbered choices and acts on the selected one until the user exits. |
| `return` against `print`? | `return` hands a value to the caller. `print` only shows text. |
| How do you handle a non-numeric entry? | Wrap the conversion in `try` and `except ValueError`. |
| Subsidy for Wheat, rate 10, yield 30? | $30 \times 10 + 200 = 500$ |
