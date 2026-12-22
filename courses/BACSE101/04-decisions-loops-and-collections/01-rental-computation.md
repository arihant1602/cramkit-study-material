---
title: "Rental Computation with Threshold Discounts"
summary: "Threshold based discounts with functions and conditionals, applied to video and drone camera rental costs."
---

# Rental Computation with Threshold Discounts

A **threshold discount** applies only when an amount crosses a limit. It is the classic use of `if`.

---

## 1. Concept: percentage discount

For cost $C$ and discount rate $p$ percent:

$$D = \begin{cases} C \times p / 100 & C > threshold \\ 0 & C \le threshold \end{cases} \qquad \text{payable} = C - D$$

```python
for cost in (1499, 1500, 1501):
    discount = cost * 12 / 100 if cost > 1500 else 0
    print(cost, discount, cost - discount)
```

```text
1499 0 1499
1500 0 1500
1501 180.12 1320.88
```

"**Exceeds** 1500" means strictly greater. At exactly 1500 there is no discount.

## 2. Concept: returning several values

```python
def stats(a, b):
    return a + b, a * b

total, prod = stats(3, 4)
print(total, prod)
print(stats(3, 4))
```

```text
7 12
(7, 12)
```

---

## 3. The experiment

A photography studio rents cameras.

| Camera | Rate per hour | Discount |
| :--- | :--- | :--- |
| Video | ₹250 | 12% if total exceeds ₹1500 |
| Drone | ₹300 | 15% if total exceeds ₹2000 |

**Input format**

1. Duration of Video Camera use
2. Video Camera rate per hour
3. Duration of Drone Camera use
4. Drone Camera rate per hour

**Output format:** total, discount and discounted total for the Video Camera, then the same three for the Drone Camera: six lines.

### Solution

```python
def rental(hours, rate, threshold, percent):
    total = hours * rate
    discount = total * percent / 100 if total > threshold else 0
    return total, discount, total - discount


def report(video_hours, video_rate, drone_hours, drone_rate):
    for value in rental(video_hours, video_rate, 1500, 12):
        print(f"{value:.2f}")
    for value in rental(drone_hours, drone_rate, 2000, 15):
        print(f"{value:.2f}")


report(8, 250, 7, 300)
```

```text
2000.00
240.00
1760.00
2100.00
315.00
1785.00
```

**Check by hand**

- Video: $8 \times 250 = 2000 > 1500$, discount $2000 \times 0.12 = 240$, payable 1760.
- Drone: $7 \times 300 = 2100 > 2000$, discount $2100 \times 0.15 = 315$, payable 1785.

Lab version:

```python
# not runnable: needs report() above and a keyboard
video_hours = float(input())
video_rate = float(input())
drone_hours = float(input())
drone_rate = float(input())
report(video_hours, video_rate, drone_hours, drone_rate)
```

### Line by line idea

| Code | What it does |
| :--- | :--- |
| `rental(...)` | one function serves both cameras. Only the threshold and percent differ |
| `total = hours * rate` | cost before discount |
| conditional expression | discount only above the threshold |
| returns a tuple of three | in the order the output needs |
| `for value in ...` | prints the three lines |

> [!NOTE]
> The problem statement fixes the rates at 250 and 300, but the input format also reads the rates. Read them, and test with 250 and 300.

### Edge cases

```python
def rental(hours, rate, threshold, percent):
    total = hours * rate
    discount = total * percent / 100 if total > threshold else 0
    return total, discount, total - discount

print(rental(6, 250, 1500, 12))     # exactly 1500
print(rental(6.5, 250, 1500, 12))   # part hour, just above
print(rental(0, 300, 2000, 15))     # not used
```

```text
(1500, 0, 1500)
(1625.0, 195.0, 1430.0)
(0, 0, 0)
```

| Case | Behaviour |
| :--- | :--- |
| Total exactly at the threshold | no discount |
| Zero hours | all three values are 0 |
| Negative hours or rate | meaningless. Reject with a check before computing |
| Part hours | allowed because we read with `float` |

---

## 4. Second worked example: slab discount

Several thresholds are tested from the highest down.

```python
def slab(amount):
    if amount > 5000:
        rate = 20
    elif amount > 2000:
        rate = 10
    else:
        rate = 0
    return rate, amount - amount * rate / 100

for a in (1800, 3500, 8000):
    print(a, slab(a))
```

```text
1800 (0, 1800.0)
3500 (10, 3150.0)
8000 (20, 6400.0)
```

A table driven version keeps the slabs as data.

```python
SLABS = [(5000, 20), (2000, 10), (0, 0)]

def slab(amount):
    for limit, rate in SLABS:
        if amount > limit:
            return amount - amount * rate / 100
    return amount

print([slab(a) for a in (1800, 3500, 8000)])
```

```text
[1800.0, 3150.0, 6400.0]
```

## 5. Tracing the program

For the input 8, 250, 7, 300 the calls are:

| Call | total | above threshold | discount | payable |
| :--- | :---: | :---: | :---: | :---: |
| `rental(8, 250, 1500, 12)` | 2000 | yes | 240 | 1760 |
| `rental(7, 300, 2000, 15)` | 2100 | yes | 315 | 1785 |

## 6. Break even: more hours can cost less

A threshold discount applied to the **whole** bill creates a jump. Just above the limit, the customer pays less than just below it.

```python
for hours in (5, 6, 6.5, 7, 8):
    total = hours * 250
    pay = total * 0.88 if total > 1500 else total
    print(f"{hours:>4} h  total {total:>7.1f}  pay {pay:>7.1f}")
```

```text
   5 h  total  1250.0  pay  1250.0
   6 h  total  1500.0  pay  1500.0
 6.5 h  total  1625.0  pay  1430.0
   7 h  total  1750.0  pay  1540.0
   8 h  total  2000.0  pay  1760.0
```

Six hours cost 1500, but six and a half cost 1430. This follows from the rule as stated. A business that wants to avoid it would discount only the part above the threshold:

$$\text{payable} = threshold + (C - threshold)(1 - p/100)$$

Do **not** use that formula in the experiment unless asked. It is here to show the difference.

## 7. Worked example: validating before computing

```python
def safe_rental(hours, rate, threshold, percent):
    if hours < 0 or rate <= 0:
        return "Invalid input"
    total = hours * rate
    discount = total * percent / 100 if total > threshold else 0
    return round(total - discount, 2)

print(safe_rental(10, 250, 1500, 12))
print(safe_rental(-2, 250, 1500, 12))
print(safe_rental(10, 0, 1500, 12))
```

```text
2200.0
Invalid input
Invalid input
```

---

## Common mistakes

- Using `>=` where the statement says "exceeds".
- Applying the video threshold to the drone camera.
- Printing the discount percentage instead of the discount amount.
- Forgetting `float()`, so `"8" * 250` repeats the text 250 times.

## Exam notes

**Memorise**

- discount = total × percent / 100, only above the threshold.
- Write one parameterised function instead of two copies.

**Likely questions**

| Question | Short answer |
| :--- | :--- |
| Video camera, 10 hours at 250? | Total 2500, discount 300, payable 2200. |
| Drone camera, 6 hours at 300? | Total 1800, no discount. |
| Why pass threshold and percent as parameters? | To reuse the same logic and avoid duplicate code. |
