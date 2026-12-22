---
title: "Files, CSV Cleaning and Restaurant Food Waste"
summary: "Reading and writing files, cleaning missing data with Pandas, and summarising restaurant food waste cost with suggestions."
---

# Files, CSV Cleaning and Restaurant Food Waste

Real data lives in **files**. A **CSV** (comma separated values) file is a text table: one row per line, commas between columns, a header line first.

---

## 1. File basics

```python
with open("items.txt", "w") as f:        # w: create or overwrite
    f.write("rice\n")
    f.write("milk\n")

with open("items.txt", "a") as f:        # a: add at the end
    f.write("bread\n")

with open("items.txt") as f:             # default mode r: read
    for line in f:
        print(line.strip())

try:
    open("missing.txt")
except FileNotFoundError:
    print("file not found")
```

```text
rice
milk
bread
file not found
```

`with` closes the file automatically, even if an error occurs.

| Mode | Meaning |
| :---: | :--- |
| `r` | read, the file must exist |
| `w` | write, erases existing content |
| `a` | append |
| `b` | binary, added to another mode |

## 2. The csv module

```python
import csv

with open("menu.csv", "w", newline="") as f:
    writer = csv.writer(f)
    writer.writerow(["item", "price"])
    writer.writerows([["idli", 30], ["dosa", 50]])

with open("menu.csv", newline="") as f:
    for row in csv.DictReader(f):
        print(row["item"], int(row["price"]))
```

```text
idli 30
dosa 50
```

Everything read by `csv` is a **string**.

## 3. Missing values in Pandas

```python
import io
import pandas as pd

text = "item,qty\nrice,2\nmilk,\nbread,4\n"
df = pd.read_csv(io.StringIO(text))
print(df)
print(df.isna().sum().to_dict())
print(df.dropna())
print(df.fillna({"qty": df["qty"].median()}))
```

```text
    item  qty
0   rice  2.0
1   milk  NaN
2  bread  4.0
{'item': 0, 'qty': 1}
    item  qty
0   rice  2.0
2  bread  4.0
    item  qty
0   rice  2.0
1   milk  3.0
2  bread  4.0
```

`io.StringIO` lets a string act as a file.

---

## 4. The experiment

**Input:** a CSV with `Date (YYYY-MM-DD)`, `Food Item`, `Category`, `Quantity Wasted` (kg or units), `Cost per Item`.

**Tasks**

1. Clean missing values.
2. Waste cost per day and per category.
3. Top 5 most wasted items, with a suggestion for each.
4. Trends and recommendations.

$$\text{waste cost} = \text{quantity wasted} \times \text{cost per item}$$

### Cleaning policy

| Missing column | Action | Reason |
| :--- | :--- | :--- |
| Date or Food Item | drop the row | cannot be guessed |
| Category | copy from the same item, else `Unknown` | an item has one category |
| Quantity Wasted | median of that item, else of all | keeps the row, resists outliers |
| Cost per Item | median of that item, else of all | price is stable per item |

State your policy in the report: filled values are estimates.

### Solution

```python
import io
import pandas as pd

CSV = """Date,Food Item,Category,Quantity Wasted,Cost per Item
2025-03-01,Tomato,Vegetables,5,40
2025-03-01,Milk,Dairy,3,60
2025-03-01,Chicken,Meat,2,220
2025-03-02,Rice,Grains,6,55
2025-03-02,Tomato,,4,40
2025-03-02,Bread,Bakery,8,
2025-03-03,Milk,Dairy,,60
2025-03-03,Chicken,Meat,1,220
2025-03-03,,Vegetables,2,30
2025-03-07,Bread,Bakery,10,35
2025-03-08,Rice,Grains,9,55
2025-03-08,Paneer,Dairy,2,320
2025-03-08,Tomato,Vegetables,7,40
,Onion,Vegetables,3,25
"""

SUGGESTIONS = {
    "Rice": "cook in smaller batches, donate surplus",
    "Tomato": "store cool, use ripe ones in gravies and soups",
    "Bread": "order less, reuse as crumbs or croutons",
    "Milk": "buy smaller lots, first in first out in the fridge",
    "Chicken": "forecast demand, portion and freeze",
    "Paneer": "prepare to order, keep chilled",
}


def clean(df):
    df = df.dropna(subset=["Date", "Food Item"]).copy()
    df["Date"] = pd.to_datetime(df["Date"])
    df["Category"] = (df.groupby("Food Item")["Category"]
                        .transform(lambda s: s.ffill().bfill())
                        .fillna("Unknown"))
    for col in ["Quantity Wasted", "Cost per Item"]:
        per_item = df.groupby("Food Item")[col].transform("median")
        df[col] = df[col].fillna(per_item).fillna(df[col].median())
    df["Waste Cost"] = df["Quantity Wasted"] * df["Cost per Item"]
    return df.reset_index(drop=True)


df = clean(pd.read_csv(io.StringIO(CSV)))
print("Cleaned data:")
print(df.to_string(index=False))

print("\nWaste cost per day:")
per_day = df.groupby("Date")["Waste Cost"].sum()
print(per_day.to_string())

print("\nWaste cost per category:")
print(df.groupby("Category")["Waste Cost"].sum()
        .sort_values(ascending=False).to_string())

print("\nTop 5 wasted items (by quantity):")
top = (df.groupby("Food Item")["Quantity Wasted"].sum()
         .sort_values(ascending=False, kind="stable").head(5))
for rank, (item, qty) in enumerate(top.items(), start=1):
    print(f"{rank}. {item}: {qty:g} -> {SUGGESTIONS.get(item, 'review ordering')}")

print("\nTrends:")
worst = per_day.idxmax()
print(f"Costliest day: {worst.date()} ({worst.day_name()}), {per_day.max():.0f}")
by_weekday = (df.assign(Weekday=df["Date"].dt.day_name())
                .groupby(["Weekday", "Date"])["Waste Cost"].sum()
                .groupby("Weekday").mean().sort_values(ascending=False))
print(by_weekday.to_string())
```

```text
Cleaned data:
      Date Food Item   Category  Quantity Wasted  Cost per Item  Waste Cost
2025-03-01    Tomato Vegetables              5.0           40.0       200.0
2025-03-01      Milk      Dairy              3.0           60.0       180.0
2025-03-01   Chicken       Meat              2.0          220.0       440.0
2025-03-02      Rice     Grains              6.0           55.0       330.0
2025-03-02    Tomato Vegetables              4.0           40.0       160.0
2025-03-02     Bread     Bakery              8.0           35.0       280.0
2025-03-03      Milk      Dairy              3.0           60.0       180.0
2025-03-03   Chicken       Meat              1.0          220.0       220.0
2025-03-07     Bread     Bakery             10.0           35.0       350.0
2025-03-08      Rice     Grains              9.0           55.0       495.0
2025-03-08    Paneer      Dairy              2.0          320.0       640.0
2025-03-08    Tomato Vegetables              7.0           40.0       280.0

Waste cost per day:
Date
2025-03-01     820.0
2025-03-02     770.0
2025-03-03     400.0
2025-03-07     350.0
2025-03-08    1415.0

Waste cost per category:
Category
Dairy         1000.0
Grains         825.0
Meat           660.0
Vegetables     640.0
Bakery         630.0

Top 5 wasted items (by quantity):
1. Bread: 18 -> order less, reuse as crumbs or croutons
2. Tomato: 16 -> store cool, use ripe ones in gravies and soups
3. Rice: 15 -> cook in smaller batches, donate surplus
4. Milk: 6 -> buy smaller lots, first in first out in the fridge
5. Chicken: 3 -> forecast demand, portion and freeze

Trends:
Costliest day: 2025-03-08 (Saturday), 1415
Weekday
Saturday    1117.5
Sunday       770.0
Monday       400.0
Friday       350.0
```

For a real file, replace the `StringIO` argument with its name:

```python
# not runnable: needs clean() above and a file food_waste.csv
df = clean(pd.read_csv("food_waste.csv"))
df.to_csv("food_waste_clean.csv", index=False)
```

### Line by line idea

| Code | What it does |
| :--- | :--- |
| `dropna(subset=...)` | removes rows missing date or item |
| `.copy()` | a real new table, so later edits are safe |
| `to_datetime` | dates become real dates with weekday names |
| `transform(...)` | returns a value for **every row** of each group |
| `ffill().bfill()` | copies the category from neighbouring rows of the item |
| `groupby(...).sum()` | totals per day or category |
| `head(5)` | five largest after sorting |
| `idxmax` | date with the highest cost |

### Recommendations to write

- Act on the **costliest** category as well as the heaviest item.
- Plan purchases for the busiest waste days.
- Offer smaller portions, track leftovers daily, donate safe surplus.

> [!NOTE]
> Quantities in kg and in units cannot be compared fairly. If your data mixes them, rank within each unit or rank by cost. A few days of data also cannot prove a weekly pattern.

---

## 5. Second worked example: count lines and words

```python
with open("note.txt", "w") as f:
    f.write("plan purchases\nstore well\nreuse safely\n")

with open("note.txt") as f:
    lines = f.read().splitlines()
print(len(lines), sum(len(line.split()) for line in lines))
```

```text
3 6
```

## Common mistakes

- Opening with `w` and losing the old file.
- Filling missing quantities with 0 without saying so, which hides waste.
- Ranking top items by number of rows instead of total quantity.

## Exam notes

**Memorise**

- `read_csv`, `to_csv`, `isna`, `dropna`, `fillna`, `groupby`.
- `with open(path, mode) as f:`

**Likely questions**

| Question | Short answer |
| :--- | :--- |
| `dropna` against `fillna`? | Remove rows against substitute values. |
| Why the median? | It is less affected by extreme values than the mean. |
| Why use `with`? | The file is closed automatically. |
| What is `NaN`? | The marker for a missing number. |
