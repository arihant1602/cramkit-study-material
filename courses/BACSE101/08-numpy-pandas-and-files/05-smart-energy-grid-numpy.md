---
title: "Smart Energy Grid Analysis with NumPy"
summary: "Daily and monthly consumption, peak hours above the daily average and a seven day average forecast from a 30 by 24 array."
---

# Smart Energy Grid Analysis with NumPy

A meter records electricity use in kWh for every hour of 30 days. The data is a NumPy array of shape `(30, 24)`: rows are days, columns are hours.

---

## 1. What to compute

| Item | Definition |
| :--- | :--- |
| Daily consumption | $D_i = \sum_{h=0}^{23} E_{i,h}$ |
| Monthly consumption | $M = \sum_{i=0}^{29} D_i$ |
| Peak hours of day $i$ | hours with $E_{i,h} > D_i / 24$ |
| Forecast for day 31 | $\frac{1}{7}\sum_{i=23}^{29} D_i$ |

The last method is a **simple moving average** over the last 7 days.

**Output:** array of 30 daily values, a float for the month, a dictionary `{day_index: [peak hours]}` and a float forecast.

---

## 2. A small case by hand

Take 2 days of 4 hours each.

```python
import numpy as np

e = np.array([[1, 2, 6, 3],
              [4, 4, 4, 4]])
daily = e.sum(axis=1)
average = e.mean(axis=1, keepdims=True)
print(daily, daily.sum())
print(average.ravel())
print(e > average)
print({day: np.where(row)[0].tolist() for day, row in enumerate(e > average)})
```

```text
[12 16] 28
[3. 4.]
[[False False  True False]
 [False False False False]]
{0: [2], 1: []}
```

Day 0 averages 3, so only hour 2 is **above** it (hour 3 equals it). Day 1 is flat, so it has no peak.

---

## 3. Solution

Real data would be loaded from a file. Here we generate sample data with a fixed seed, so the run repeats.

```python
import numpy as np


def analyse(energy):
    energy = np.asarray(energy, dtype=float)
    if energy.shape != (30, 24) or np.isnan(energy).any() or (energy < 0).any():
        raise ValueError("need a 30 x 24 array of non-negative values")
    daily = energy.sum(axis=1)
    monthly = float(daily.sum())
    above = energy > energy.mean(axis=1, keepdims=True)
    peaks = {day: np.where(row)[0].tolist() for day, row in enumerate(above)}
    forecast = float(daily[-7:].mean())
    return daily, monthly, peaks, forecast


rng = np.random.default_rng(seed=1)
shape = np.ones(24)
shape[6:9] = 2.5      # morning rush
shape[18:23] = 3.0    # evening rush
data = np.round(shape * rng.uniform(0.8, 1.2, size=(30, 24)), 2)

daily, monthly, peaks, forecast = analyse(data)
print("Daily consumption:")
print(np.round(daily, 2))
print(f"Monthly consumption: {monthly:.2f} kWh")
print("Peak hours:")
for day in list(peaks)[:3]:
    print(f"  day {day}: {peaks[day]}")
print("  days stored:", len(peaks))
print(f"Predicted next day usage: {forecast:.2f} kWh")
```

```text
Daily consumption:
[38.15 39.02 38.81 38.14 38.68 37.57 39.   39.26 38.52 39.07 36.58 38.2
 38.81 36.45 37.48 39.96 38.11 37.12 37.75 39.96 37.26 37.88 40.07 37.33
 39.86 37.48 37.7  38.85 39.86 37.16]
Monthly consumption: 1150.09 kWh
Peak hours:
  day 0: [6, 7, 8, 18, 19, 20, 21, 22]
  day 1: [6, 7, 8, 18, 19, 20, 21, 22]
  day 2: [6, 7, 8, 18, 19, 20, 21, 22]
  days stored: 30
Predicted next day usage: 38.32 kWh
```

The program returns all 30 entries of `peaks`. We print three to keep the output short. Use `print(peaks)` for the full dictionary.

Lab version, reading 30 lines of 24 numbers:

```python
# not runnable: needs analyse() above and a keyboard
data = np.array([input().split() for _ in range(30)], dtype=float)
daily, monthly, peaks, forecast = analyse(data)
print(daily, monthly, peaks, forecast, sep="\n")
```

### Line by line idea

| Code | What it does |
| :--- | :--- |
| `np.asarray(..., dtype=float)` | accepts lists or arrays |
| the `if` | checks shape, missing and negative values |
| `sum(axis=1)` | adds the 24 hours of each day |
| `mean(axis=1, keepdims=True)` | shape (30, 1), so it broadcasts across hours |
| `above` | boolean (30, 24) array |
| dictionary comprehension | hour numbers of the True cells per day |
| `daily[-7:]` | the last seven days |

`.tolist()` turns NumPy integers into plain ones, so the dictionary prints cleanly.

### Edge cases

- A completely flat day has **no** peak hours: nothing is strictly above the average.
- Missing readings (`NaN`) would spoil the sums. We reject them. `np.nansum` ignores them instead.
- Hours are indices 0 to 23, and days 0 to 29.

---

## 4. Second worked example: moving average and weekly totals

```python
import numpy as np

daily = np.array([30, 32, 31, 35, 40, 42, 38, 33, 36], dtype=float)
window = 7
moving = np.convolve(daily, np.ones(window) / window, mode="valid")
print(np.round(moving, 2))
print(round(float(daily[-window:].mean()), 2))

month = np.arange(28).reshape(4, 7)
print(month.sum(axis=1))
```

```text
[35.43 35.86 36.43]
36.43
[ 21  70 119 168]
```

The last value of the moving average equals the forecast.

## 5. Checking the forecast

A forecast should be tested on days you already know. Predict each of days 8 to 30 from the seven days before it and measure the **mean absolute error**:

$$MAE = \frac{1}{n}\sum \lvert actual - predicted \rvert$$

```python
import numpy as np

rng = np.random.default_rng(seed=1)
shape = np.ones(24)
shape[6:9], shape[18:23] = 2.5, 3.0
daily = np.round(shape * rng.uniform(0.8, 1.2, size=(30, 24)), 2).sum(axis=1)

predicted = np.array([daily[i - 7:i].mean() for i in range(7, 30)])
errors = np.abs(daily[7:] - predicted)
print(len(predicted), "forecasts")
print(f"mean absolute error: {errors.mean():.2f} kWh")
print(f"largest error: {errors.max():.2f} kWh")
```

```text
23 forecasts
mean absolute error: 1.01 kWh
largest error: 2.09 kWh
```

The data here is random around a fixed daily shape, so a plain average does well. Real usage changes with weather and weekends, where this method does worse.

## 6. Worked example: hourly profile

`axis=0` averages over days and shows the typical day.

```python
import numpy as np

e = np.array([[1.0, 2.0, 5.0, 1.0],
              [1.0, 4.0, 7.0, 1.0],
              [1.0, 3.0, 6.0, 1.0]])
profile = e.mean(axis=0)
print(profile)
print("busiest hour:", profile.argmax())
print("total by hour:", e.sum(axis=0))
```

```text
[1. 3. 6. 1.]
busiest hour: 2
total by hour: [ 3.  9. 18.  3.]
```

---

## Common mistakes

- Using the month average instead of **each day's** average for peaks.
- Using `>=`, which marks every hour of a flat day.
- Slicing `daily[:7]`, which is the **first** week.

## Exam notes

**Memorise**

- `axis=1` daily totals, `keepdims=True` for broadcasting.
- `daily[-7:].mean()` forecast.

**Likely questions**

| Question | Short answer |
| :--- | :--- |
| Shape of daily totals? | `(30,)` |
| Limit of this forecast? | It ignores trend, weekday and season. |
| How to get the single busiest hour of each day? | `energy.argmax(axis=1)` |
