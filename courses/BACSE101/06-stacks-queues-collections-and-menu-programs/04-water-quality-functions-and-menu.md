---
title: "Water Quality Analyzer"
summary: "A menu driven program built from functions that classifies water at several locations as safe or unsafe and gives recommendations."
---

# Water Quality Analyzer

This experiment joins **functions**, **conditionals**, a **menu loop** and a **summary** over several records.

---

## 1. Concept: break a program into functions

| Function | One job |
| :--- | :--- |
| check | decide which readings are out of limits |
| advise | turn problems into recommendations |
| report | print the summary |
| main loop | read input and repeat |

A function that only computes and returns is easy to test.

```python
def within(value, low, high):
    return low <= value <= high

print(within(7, 6.5, 8.5), within(9, 6.5, 8.5))
```

```text
True False
```

---

## 2. The experiment

Water is **safe** only if all three hold.

| Parameter | Safe range |
| :--- | :--- |
| pH | 6.5 to 8.5 |
| Turbidity | less than 3 NTU |
| Dissolved oxygen (DO) | 6.5 to 8 mg/L |

**Input:** location name, pH, turbidity, DO, then `Yes` or `No` to continue.

**Output:** Safe or unsafe for each location, recommendations, a `Thank you` on No, and a summary of safe and unsafe sources.

> [!NOTE]
> These limits come from the experiment statement. They are exercise values, not a full drinking water standard.

### Solution

```python
def find_problems(ph, turbidity, oxygen):
    problems = []
    if ph < 6.5:
        problems.append("pH too low (acidic): add lime or neutralise")
    elif ph > 8.5:
        problems.append("pH too high (alkaline): correct with mild acid")
    if turbidity >= 3:
        problems.append("Turbidity high: filter and allow settling")
    if oxygen < 6.5:
        problems.append("Low oxygen: aerate, reduce organic waste")
    elif oxygen > 8:
        problems.append("Oxygen above range: check for algal growth, retest")
    return problems


def summary(results):
    safe = [name for name, ok in results.items() if ok]
    unsafe = [name for name, ok in results.items() if not ok]
    print("Summary")
    print("Safe sources:", ", ".join(safe) or "None")
    print("Unsafe sources:", ", ".join(unsafe) or "None")


def menu(read):
    results = {}
    while True:
        name = read().strip()
        try:
            ph, turbidity, oxygen = float(read()), float(read()), float(read())
        except ValueError:
            print("Invalid reading")
            continue
        if not (0 <= ph <= 14 and turbidity >= 0 and oxygen >= 0):
            print("Reading out of physical range")
            continue

        problems = find_problems(ph, turbidity, oxygen)
        results[name] = not problems
        print(f"{name}: {'Safe' if not problems else 'Unsafe'}")
        for p in problems:
            print("  -", p)

        print("Do you want to continue (Yes/No)")
        if read().strip().lower() != "yes":
            print("Thank you")
            break
    summary(results)


sample = iter([
    "Clean River", "7.2", "1.5", "7.4", "Yes",
    "Farm Lake", "8.9", "4.0", "5.1", "Yes",
    "Storm Drain", "6.0", "12", "3.0", "Yes",
    "Deep Ground Water", "7.0", "0.5", "6.5", "No",
])
menu(lambda: next(sample))
```

```text
Clean River: Safe
Do you want to continue (Yes/No)
Farm Lake: Unsafe
  - pH too high (alkaline): correct with mild acid
  - Turbidity high: filter and allow settling
  - Low oxygen: aerate, reduce organic waste
Do you want to continue (Yes/No)
Storm Drain: Unsafe
  - pH too low (acidic): add lime or neutralise
  - Turbidity high: filter and allow settling
  - Low oxygen: aerate, reduce organic waste
Do you want to continue (Yes/No)
Deep Ground Water: Safe
Do you want to continue (Yes/No)
Thank you
Summary
Safe sources: Clean River, Deep Ground Water
Unsafe sources: Farm Lake, Storm Drain
```

Lab version:

```python
# not runnable: needs menu() above and a keyboard
menu(input)
```

### Line by line idea

| Code | What it does |
| :--- | :--- |
| `problems = []` | collects every failed check, not only the first |
| `if / elif` per parameter | too low and too high cannot both be true |
| `not problems` | an empty list means safe |
| `results[name] = ...` | stores one result per location. A repeated name is overwritten |
| `", ".join(safe) or "None"` | an empty string is falsy, so `None` is printed |
| `menu(read)` | the reading function is passed in, so it can be tested |

### Edge cases at the limits

| Reading | Safe |
| :--- | :--- |
| pH 6.5 or 8.5 | yes |
| Turbidity exactly 3 | **no**, the rule says less than 3 |
| DO 6.5 or 8 | yes |
| DO 8.1 | no |

```python
def safe(ph, t, do):
    return 6.5 <= ph <= 8.5 and t < 3 and 6.5 <= do <= 8

print(safe(6.5, 2.99, 8), safe(7, 3, 7), safe(8.5, 0, 6.5), safe(7, 1, 8.1))
```

```text
True False True False
```

---

## 3. Second worked example: a numbered menu

```python
def add_reading(store, name, value):
    store.setdefault(name, []).append(value)

def average(store, name):
    values = store.get(name)
    return sum(values) / len(values) if values else None

store = {}
for command in [("1", "Lake", 7.0), ("1", "Lake", 8.0), ("2", "Lake"), ("2", "Well"), ("3",)]:
    if command[0] == "1":
        add_reading(store, command[1], command[2])
    elif command[0] == "2":
        print(command[1], average(store, command[1]))
    else:
        print("Exit")
```

```text
Lake 7.5
Well None
Exit
```

## 4. Classification of the sample locations

| Location | pH | Turbidity | DO | Failed checks | Result |
| :--- | :---: | :---: | :---: | :---: | :--- |
| Clean River | 7.2 | 1.5 | 7.4 | 0 | Safe |
| Farm Lake | 8.9 | 4.0 | 5.1 | 3 | Unsafe |
| Storm Drain | 6.0 | 12 | 3.0 | 3 | Unsafe |
| Deep Ground Water | 7.0 | 0.5 | 6.5 | 0 | Safe |

## 5. Worked example: limits as data

Keeping the limits in one dictionary makes them easy to change.

```python
LIMITS = {"ph": lambda v: 6.5 <= v <= 8.5,
          "turbidity": lambda v: v < 3,
          "oxygen": lambda v: 6.5 <= v <= 8}

def failed(sample):
    return [name for name, ok in LIMITS.items() if not ok(sample[name])]

print(failed({"ph": 7.0, "turbidity": 2.0, "oxygen": 7.0}))
print(failed({"ph": 9.0, "turbidity": 3.0, "oxygen": 7.0}))
```

```text
[]
['ph', 'turbidity']
```

An empty list means safe. Adding a new parameter needs one new line, with no change to the function.

---

## Common mistakes

- Joining the three conditions with `or`.
- Using `<=` for turbidity.
- Creating the results dictionary inside the loop, which loses earlier locations.

## Exam notes

**Memorise**

- Safe: pH 6.5 to 8.5, turbidity below 3, DO 6.5 to 8.
- All three must hold, so use `and`.

**Likely questions**

| Question | Short answer |
| :--- | :--- |
| pH 7, turbidity 2, DO 6? | Unsafe: low oxygen. |
| Why use functions? | Reuse, testing and readability. |
| What is a parameter against an argument? | Name in the definition against value in the call. |
