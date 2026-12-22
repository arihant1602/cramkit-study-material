---
title: "Rainfall Prediction Using Sorting"
summary: "Computing relative humidity from air temperature and dew point, sorting the readings and stating a rainfall prediction."
---

# Rainfall Prediction Using Sorting

Meteorologists judge rain from **relative humidity** and the temperature trend. The program computes humidity for several readings, sorts them and predicts.

---

## 1. The science

- **Dew point**: the temperature at which the air would become saturated.
- The formula below gives **vapour pressure** in hPa at a temperature. At the dew point it is the moisture actually present. At the air temperature it is the maximum possible.

$$e(T) = 6.11 \times 10^{\frac{7.5\,T}{237.3 + T}}$$

$$RH = \frac{e(T_{dew})}{e(T_{air})} \times 100$$

The statement calls $e(T_{dew})$ "specific humidity" and $e(T_{air})$ "saturation point". We keep those names in comments only.

> [!WARNING]
> The printed formula in the syllabus is laid out ambiguously. It is the standard Tetens formula, where the whole fraction $7.5T/(237.3+T)$ is the **exponent** of 10. Use this form.

### Worked calculation

For $T_{air}=25$ and $T_{dew}=16$:

```python
air, dew = 25, 16
x_air = 7.5 * air / (237.3 + air)
x_dew = 7.5 * dew / (237.3 + dew)
es, e = 6.11 * 10 ** x_air, 6.11 * 10 ** x_dew
print(f"exponents {x_dew:.4f} {x_air:.4f}")
print(f"e = {e:.3f} hPa, es = {es:.3f} hPa")
print(f"RH = {e / es * 100:.2f}%")
```

```text
exponents 0.4737 0.7148
e = 18.188 hPa, es = 31.686 hPa
RH = 57.40%
```

## 2. The experiment

**Input:** `N`, then `N` readings, each with air temperature (integer, 23 to 28) and dew point (integer, 7 to 16).

**Output**

- Readings sorted by relative humidity, increasing.
- The highest humidity with its temperature and dew point.
- A prediction: High or Low chance of rain.

**Rule:** the chance is high when humidity is **high** and temperature is **dropping**.

> [!NOTE]
> The statement gives no number for "high". In the allowed ranges, humidity can only lie between about 26% and 65% (shown below), so a threshold such as 70% would never trigger. We use **60%**. "Dropping" is taken to mean that the last reading entered is cooler than the first. Change either if your lab says otherwise.

```python
def rh(air, dew):
    e = lambda t: 6.11 * 10 ** (7.5 * t / (237.3 + t))
    return e(dew) / e(air) * 100

values = [rh(a, d) for a in range(23, 29) for d in range(7, 17)]
print(f"lowest {min(values):.2f}  highest {max(values):.2f}")
```

```text
lowest 26.51  highest 64.72
```

## 3. Solution

```python
HIGH_HUMIDITY = 60.0


def vapour_pressure(t):
    return 6.11 * 10 ** (7.5 * t / (237.3 + t))


def relative_humidity(air, dew):
    return vapour_pressure(dew) / vapour_pressure(air) * 100


def predict(readings):
    for air, dew in readings:
        if not (23 <= air <= 28 and 7 <= dew <= 16):
            print(f"Invalid reading: air={air}, dew={dew}")
            return
    if not readings:
        print("No readings")
        return

    rows = [(relative_humidity(a, d), a, d) for a, d in readings]
    rows.sort(key=lambda row: row[0])

    print("Sorted relative humidity (increasing):")
    for h, a, d in rows:
        print(f"RH={h:.2f}%  Air={a}  Dew={d}")

    h, a, d = rows[-1]
    print(f"Highest: RH={h:.2f}%  Air={a}  Dew={d}")

    dropping = readings[-1][0] < readings[0][0]
    chance = "High" if h >= HIGH_HUMIDITY and dropping else "Low"
    print(f"Chance of rainfall: {chance}")


predict([(28, 10), (26, 14), (25, 12), (23, 16)])
print("---")
predict([(23, 16), (27, 9)])
print("---")
predict([(30, 10)])
```

```text
Sorted relative humidity (increasing):
RH=32.49%  Air=28  Dew=10
RH=44.28%  Air=25  Dew=12
RH=47.56%  Air=26  Dew=14
RH=64.72%  Air=23  Dew=16
Highest: RH=64.72%  Air=23  Dew=16
Chance of rainfall: High
---
Sorted relative humidity (increasing):
RH=32.20%  Air=27  Dew=9
RH=64.72%  Air=23  Dew=16
Highest: RH=64.72%  Air=23  Dew=16
Chance of rainfall: Low
---
Invalid reading: air=30, dew=10
```

Lab version:

```python
# not runnable: needs predict() above and a keyboard
n = int(input())
readings = []
for _ in range(n):
    air = int(input())
    dew = int(input())
    readings.append((air, dew))
predict(readings)
```

### Line by line idea

| Code | What it does |
| :--- | :--- |
| `vapour_pressure(t)` | the shared formula, written once |
| validation loop | rejects readings outside the stated ranges |
| `rows` | list of (humidity, air, dew) tuples |
| `sort(key=...)` | increasing humidity, stable for ties |
| `rows[-1]` | the last row is the highest |
| `dropping` | compares first and last readings **in input order**, not sorted order |

### Edge cases

- $N = 0$: there is no highest value, so we print a message.
- $N = 1$: temperature cannot be dropping, so the chance is Low.
- Two equal highest values: the one entered later is last in the stable sort and is shown.
- Input on one line: use `air, dew = map(int, input().split())`.

---

## 4. Second worked example: sorting with your own algorithm

If the lab asks you to write the sort, use selection sort.

```python
def selection_sort(rows):
    rows = rows[:]
    for i in range(len(rows)):
        smallest = i
        for j in range(i + 1, len(rows)):
            if rows[j][0] < rows[smallest][0]:
                smallest = j
        rows[i], rows[smallest] = rows[smallest], rows[i]
    return rows

print(selection_sort([(64.7, "c"), (26.6, "a"), (44.2, "b")]))
```

```text
[(26.6, 'a'), (44.2, 'b'), (64.7, 'c')]
```

## 5. Table for the first sample

The program below prints both vapour pressures for each reading, so you can follow each division.

```python
def e(t):
    return 6.11 * 10 ** (7.5 * t / (237.3 + t))

for air, dew in [(28, 10), (26, 14), (25, 12), (23, 16)]:
    print(f"air {air}  dew {dew}  e_dew {e(dew):6.2f}  e_air {e(air):6.2f}  RH {e(dew) / e(air) * 100:5.2f}")
```

```text
air 28  dew 10  e_dew  12.28  e_air  37.81  RH 32.49
air 26  dew 14  e_dew  15.99  e_air  33.62  RH 47.56
air 25  dew 12  e_dew  14.03  e_air  31.69  RH 44.28
air 23  dew 16  e_dew  18.19  e_air  28.10  RH 64.72
```

Reading the output:

- The smallest gap between air temperature and dew point (23 and 16) gives the highest humidity.
- The largest gap (28 and 10) gives the lowest.

---

## Common mistakes

- Using `^` for power. Write `10 ** x`.
- Writing $10^{7.5T}/(237.3+T)$, which gives enormous numbers.
- Checking the temperature trend after sorting.

## Exam notes

**Memorise**

- $e(T) = 6.11 \times 10^{7.5T/(237.3+T)}$ and $RH = e(T_d)/e(T) \times 100$.
- RH is 100% when dew point equals air temperature.

**Likely questions**

| Question | Short answer |
| :--- | :--- |
| Effect of a higher dew point at fixed air temperature? | Higher humidity. |
| Effect of higher air temperature at fixed dew point? | Lower humidity. |
| How do you sort tuples by humidity? | `sort(key=lambda r: r[0])` |
