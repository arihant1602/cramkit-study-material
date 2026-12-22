---
title: "Pandas Basics and Student Marks Analysis"
summary: "Series and DataFrame operations, applied to totals, class averages, toppers and students scoring below forty percent."
---

# Pandas Basics and Student Marks Analysis

**Pandas** works with labelled tables.

- A **Series** is one labelled column.
- A **DataFrame** is a table: rows with an index, columns with names.

---

## 1. Creating and selecting

```python
import pandas as pd

df = pd.DataFrame({"name": ["Asha", "Ravi", "Meena"],
                   "quiz": [18, 12, 16],
                   "lab": [27, 20, 29]})
print(df.to_string(index=False))
print(df.shape, list(df.columns))
print(df["quiz"].tolist())
print(df[["name", "lab"]].head(2).to_string(index=False))
print(df.loc[1, "name"], df.iloc[2, 1])
```

```text
 name  quiz  lab
 Asha    18   27
 Ravi    12   20
Meena    16   29
(3, 3) ['name', 'quiz', 'lab']
[18, 12, 16]
name  lab
Asha   27
Ravi   20
Ravi 16
```

| Access | Selects by |
| :--- | :--- |
| `df["col"]` | column name |
| `df.loc[label, col]` | index label and column name |
| `df.iloc[i, j]` | positions |
| `df[df["col"] > 5]` | rows matching a condition |

## 2. New columns, filtering, sorting

```python
import pandas as pd

df = pd.DataFrame({"name": ["Asha", "Ravi", "Meena"],
                   "quiz": [18, 12, 16], "lab": [27, 20, 29]})
df["total"] = df["quiz"] + df["lab"]
print(df[df["total"] >= 40].to_string(index=False))
print(df.sort_values("total", ascending=False).to_string(index=False))
print(df["total"].mean().round(2), df["total"].idxmax())
print(df[["quiz", "lab"]].sum(axis=1).tolist())
```

```text
 name  quiz  lab  total
 Asha    18   27     45
Meena    16   29     45
 name  quiz  lab  total
 Asha    18   27     45
Meena    16   29     45
 Ravi    12   20     32
40.67 0
[45, 32, 45]
```

`axis=1` adds across columns (one result per row), as in NumPy.

---

## 3. The experiment

Each student has six internal component scores and one final score, each 0 to 100.

**Input:** `N`, then for each student: name, six internal scores, final score.

**Output**

- The original DataFrame.
- Class average internal score.
- Total marks for each student.
- Student with the highest total.
- Students scoring below 40%.

> [!WARNING]
> The statement says both "below 40% of the total" and "below 40 out of 100". With seven components the total is out of **700**, so we use the **percentage** $total / 700 \times 100 < 40$, that is a total below 280. Confirm with your lab.

### Solution

```python
import pandas as pd

INTERNALS = [f"I{i}" for i in range(1, 7)]


def analyse(records):
    df = pd.DataFrame(records, columns=["Name"] + INTERNALS + ["Final"])
    scores = df[INTERNALS + ["Final"]]
    if df.empty or not ((scores >= 0) & (scores <= 100)).all().all():
        print("Invalid marks")
        return

    print("Original data:")
    print(df.to_string(index=False))

    print(f"Class average internal score: {df[INTERNALS].to_numpy().mean():.2f}")

    df["Total"] = scores.sum(axis=1)
    df["Percent"] = (df["Total"] / 7).round(2)
    print("Total marks:")
    print(df[["Name", "Total", "Percent"]].to_string(index=False))

    top = df[df["Total"] == df["Total"].max()]
    print("Highest total:", ", ".join(top["Name"]), int(top["Total"].iloc[0]))

    weak = df[df["Percent"] < 40]
    print("Below 40%:")
    print(weak[["Name", "Total", "Percent"]].to_string(index=False)
          if not weak.empty else "None")


analyse([
    ["Asha", 78, 82, 91, 74, 88, 69, 85],
    ["Ravi", 35, 42, 28, 39, 45, 31, 33],
    ["Meena", 92, 95, 89, 97, 90, 94, 96],
    ["John", 55, 61, 47, 52, 66, 58, 40],
])
```

```text
Original data:
 Name  I1  I2  I3  I4  I5  I6  Final
 Asha  78  82  91  74  88  69     85
 Ravi  35  42  28  39  45  31     33
Meena  92  95  89  97  90  94     96
 John  55  61  47  52  66  58     40
Class average internal score: 66.58
Total marks:
 Name  Total  Percent
 Asha    567    81.00
 Ravi    253    36.14
Meena    653    93.29
 John    379    54.14
Highest total: Meena 653
Below 40%:
Name  Total  Percent
Ravi    253    36.14
```

Lab version, with each student on one line such as `Asha 78 82 91 74 88 69 85`:

```python
# not runnable: needs analyse() above and a keyboard
records = []
for _ in range(int(input())):
    parts = input().split()
    records.append([parts[0]] + list(map(int, parts[1:])))
analyse(records)
```

### Line by line idea

| Code | What it does |
| :--- | :--- |
| `INTERNALS` | builds the names I1 to I6 |
| `pd.DataFrame(records, columns=...)` | a row per student |
| `.all().all()` | every cell passes the range test |
| `to_numpy().mean()` | one average over all internal cells |
| `scores.sum(axis=1)` | total per row |
| `df["Total"] == max` | keeps ties, unlike `idxmax` |
| `weak.empty` | prints `None` when nobody is weak |

### Edge cases

- Two toppers: both names are printed.
- A percentage of exactly 40 (total 280) is **not** listed.
- A missing score makes the row length wrong or gives `NaN`. Validate input.
- Names with spaces break `split()`. Read the name on its own line in that case.

---

## 4. Second worked example: grouping

```python
import pandas as pd

df = pd.DataFrame({"section": ["A", "B", "A", "B"],
                   "total": [410, 385, 520, 291]})
print(df.groupby("section")["total"].mean())
print(df.groupby("section")["total"].agg(["count", "max"]))
df["grade"] = pd.cut(df["total"], bins=[0, 300, 450, 700],
                     labels=["low", "mid", "high"])
print(df.to_string(index=False))
```

```text
section
A    465.0
B    338.0
Name: total, dtype: float64
         count  max
section            
A            2  520
B            2  385
section  total grade
      A    410   mid
      B    385   mid
      A    520  high
      B    291   low
```

`groupby` splits rows by key, applies a calculation to each group and combines the results.

## 5. Inspecting a table

These calls help you check data before computing.

```python
import pandas as pd

df = pd.DataFrame({"name": ["A", "B", "C", "D"], "score": [78, None, 91, 35]})
print(df.head(2).to_string(index=False))
print(df.isna().sum().to_dict())
print(df["score"].describe().round(2))
df = df.dropna()
print(df.nlargest(2, "score").to_string(index=False))
print(df.set_index("name").loc["C", "score"])
```

```text
name  score
   A   78.0
   B    NaN
{'name': 0, 'score': 1}
count     3.00
mean     68.00
std      29.31
min      35.00
25%      56.50
50%      78.00
75%      84.50
max      91.00
Name: score, dtype: float64
name  score
   C   91.0
   A   78.0
91.0
```

- `describe` gives count, mean, standard deviation, minimum, quartiles and maximum. Missing values are left out.
- A column with a missing number becomes `float`, so 78 prints as 78.0.
- `set_index` makes a column the row label, so `loc` can use names.

---

## Common mistakes

- Using `df[cond1 and cond2]`. Write `df[(cond1) & (cond2)]`.
- Including the Final or the Name column in the internal average.
- Treating a total out of 700 as a mark out of 100.

## Exam notes

**Memorise**

- `loc` labels, `iloc` positions.
- `sum(axis=1)` totals each row.
- `idxmax` gives the index label of the first maximum.

**Likely questions**

| Question | Short answer |
| :--- | :--- |
| Series against DataFrame? | One column against a table. |
| How to filter rows? | `df[df["col"] < 40]` |
| What does `head(n)` return? | The first n rows. |
