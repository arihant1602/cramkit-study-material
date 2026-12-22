---
title: "Student Attendance Analysis with NumPy"
summary: "Totals, averages, lowest attendance day and percentage shortfall computed from a students by days matrix."
---

# Student Attendance Analysis with NumPy

The data is a matrix with one row per student and one column per day. A value of **1 means present** and **0 means absent**.

The experiment asks you to work as a team and collect a dataset from professors. Use it only with permission, and replace names with codes before you share it.

---

## 1. The plan

| Required output | NumPy expression |
| :--- | :--- |
| total per student | `a.sum(axis=1)` |
| highest attendance | `totals.max()` and a mask |
| class average per day | `a.sum(axis=0).mean()` |
| day with lowest rate | `a.mean(axis=0).argmin()` |
| percentage per student | `totals / D * 100` |
| below 75% | `percent < 75` |

**Input:** `N`, `D`, then an `N x D` matrix of 0 and 1.

```mermaid
flowchart LR
    M["N by D matrix"] --> R["sum along axis 1: per student"]
    M --> C["mean along axis 0: per day"]
    R --> P["percent and shortage list"]
    C --> L["lowest day"]
```

---

## 2. Solution

```python
import numpy as np


def analyse(matrix):
    a = np.array(matrix)
    if a.ndim != 2 or a.size == 0 or not np.isin(a, (0, 1)).all():
        print("Invalid attendance matrix")
        return
    n, d = a.shape
    totals = a.sum(axis=1)
    day_present = a.sum(axis=0)
    day_rate = day_present / n * 100
    percent = totals / d * 100

    print("Attendance matrix:")
    print(a)
    print("Total per student:", totals)
    best = np.where(totals == totals.max())[0] + 1
    print("Highest attendance: student", ", ".join(map(str, best)),
          f"with {totals.max()} days")
    print("Present per day:", day_present)
    print(f"Class average per day: {day_present.mean():.2f} students")
    low = day_rate.argmin()
    print(f"Lowest attendance: day {low + 1} ({day_rate[low]:.1f}%)")
    for i, p in enumerate(percent, start=1):
        print(f"Student {i}: {p:.1f}%")
    short = np.where(percent < 75)[0] + 1
    print("Below 75%:", short.tolist() if short.size else "None")


analyse([[1, 1, 1, 0, 1],
         [1, 0, 1, 0, 0],
         [1, 1, 1, 1, 1],
         [0, 1, 1, 0, 1]])
```

```text
Attendance matrix:
[[1 1 1 0 1]
 [1 0 1 0 0]
 [1 1 1 1 1]
 [0 1 1 0 1]]
Total per student: [4 2 5 3]
Highest attendance: student 3 with 5 days
Present per day: [3 3 4 1 3]
Class average per day: 2.80 students
Lowest attendance: day 4 (25.0%)
Student 1: 80.0%
Student 2: 40.0%
Student 3: 100.0%
Student 4: 60.0%
Below 75%: [2, 4]
```

**Check:** student 2 attended 2 of 5 days, 40%. Day 4 has 1 of 4 present, 25%.

Lab version:

```python
# not runnable: needs analyse() above and a keyboard
n = int(input())
d = int(input())
matrix = [list(map(int, input().split())) for _ in range(n)]
if any(len(row) != d for row in matrix):
    print("Invalid attendance matrix")
else:
    analyse(matrix)
```

### Line by line idea

| Code | What it does |
| :--- | :--- |
| `np.array(matrix)` | list of lists to 2D array |
| `np.isin(a, (0, 1)).all()` | every entry is 0 or 1 |
| `a.sum(axis=1)` | adds across days, one total per student |
| `a.sum(axis=0)` | adds down students, one count per day |
| `np.where(...)[0] + 1` | positions turned into student numbers from 1 |
| `percent < 75` | boolean mask of shortage |

### Edge cases

```python
import numpy as np

a = np.array([[1, 1, 1, 0], [1, 1, 1, 0]])
percent = a.sum(axis=1) / a.shape[1] * 100
print(percent, percent < 75)
totals = a.sum(axis=1)
print(totals.argmax(), np.where(totals == totals.max())[0])
rate = a.mean(axis=0)
print(np.where(rate == rate.min())[0] + 1)
```

```text
[75. 75.] [False False]
0 [0 1]
[4]
```

- Exactly 75% is **not** short.
- `argmax` returns only the first of tied students. Use a mask to list all.
- Ragged rows (different lengths) are an error. Check before making the array.

---

## 3. Second worked example: consecutive absences

```python
import numpy as np

a = np.array([[1, 0, 0, 0, 1],
              [1, 1, 0, 1, 0]])
for i, row in enumerate(a, start=1):
    best = run = 0
    for present in row:
        run = 0 if present else run + 1
        best = max(best, run)
    print(f"Student {i}: longest absence (days) = {best}")
```

```text
Student 1: longest absence (days) = 3
Student 2: longest absence (days) = 1
```

## 4. Working the sample by hand

| Student | D1 | D2 | D3 | D4 | D5 | Total | Percent |
| :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| 1 | 1 | 1 | 1 | 0 | 1 | 4 | 80% |
| 2 | 1 | 0 | 1 | 0 | 0 | 2 | 40% |
| 3 | 1 | 1 | 1 | 1 | 1 | 5 | 100% |
| 4 | 0 | 1 | 1 | 0 | 1 | 3 | 60% |
| Present | 3 | 3 | 4 | 1 | 3 | 14 | |

The grand total is the same whether you add the row totals or the column totals: 14. The class average per day is $14 / 5 = 2.8$ students.

## 5. Worked example: how many more classes

A student has attended $a$ of $d$ days and will attend all the next $k$ days. To reach 75%:

$$\frac{a+k}{d+k} \ge 0.75 \quad\Rightarrow\quad k \ge 3d - 4a$$

```python
import numpy as np

attended = np.array([4, 2, 5, 3])
held = 5
needed = np.maximum(0, 3 * held - 4 * attended)
print(needed)
print(np.round((attended + needed) / (held + needed) * 100, 1))
```

```text
[0 7 0 3]
[ 80.  75. 100.  75.]
```

---

## Common mistakes

- Summing along the wrong axis.
- Dividing by the number of students when computing a student's percentage. Divide by the number of days.
- Using `<=` for "less than 75%".

## Exam notes

**Memorise**

- Rows are students: `axis=1` for student totals, `axis=0` for day totals.
- Percentage = present days / total days × 100.

**Likely questions**

| Question | Short answer |
| :--- | :--- |
| How to find students below 75%? | `np.where(percent < 75)[0]` |
| How many of 40 days must a student attend for 75%? | 30 |
| What does `a.mean(axis=0)` give for 0/1 data? | The fraction present on each day. |
