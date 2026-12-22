---
title: "Health Risk Analyzer"
summary: "Classifying BMI, blood pressure and heart rate with conditionals, looping over several people and counting risk categories."
---

# Health Risk Analyzer

This experiment practises **several independent classifications** inside a loop, followed by a **summary count**.

---

## 1. Concepts

**Parsing "120/80":**

```python
reading = "120/80"
systolic, diastolic = map(int, reading.split("/"))
print(systolic, diastolic)
print(systolic > 120 or diastolic > 80)
```

```text
120 80
False
```

**Counting categories** with a dictionary:

```python
count = {"High": 0, "Medium": 0, "Low": 0}
for level in ["Low", "High", "Low"]:
    count[level] += 1
print(count)
```

```text
{'High': 1, 'Medium': 0, 'Low': 2}
```

**Counting True values:** `True` counts as 1 in a sum.

```python
print(sum([True, False, True]))
```

```text
2
```

---

## 2. The experiment

$$BMI = \frac{\text{weight (kg)}}{\text{height (m)}^2}$$

| Measure | Low | Medium (normal) | High |
| :--- | :--- | :--- | :--- |
| BMI | below 18.5 | 18.5 to below 25 | 25 and above |
| Blood pressure | below 90/60 | 90/60 to 120/80 | above that |
| Heart rate (bpm) | below 60 | 60 to 100 | above 100 |

**Overall risk:** two or more **high** readings give high risk, exactly one gives medium, none gives low. Finally count the people in each category.

**Input:** `n`, then for each person weight, height, blood pressure as `systolic/diastolic`, and heart rate.

**Output per person:** BMI, its class, blood pressure, its class, heart rate, its class, risk level. Then the summary.

> [!WARNING]
> Three points are not exact in the statement. (1) Its printed input format lists only blood pressure and heart rate for person 1, but weight and height are clearly needed for BMI, so we read all four. (2) BMI between 24.9 and 25 is in no band, so we treat everything below 25 as normal. (3) For blood pressure with one number high and the other low, we call it High.

### Solution

```python
def classify_bmi(bmi):
    if bmi < 18.5:
        return "underweight"
    elif bmi < 25:
        return "normalweight"
    return "overweight"


def classify_bp(systolic, diastolic):
    if systolic > 120 or diastolic > 80:
        return "High"
    if systolic < 90 or diastolic < 60:
        return "Low"
    return "Medium"


def classify_heart(rate):
    if rate < 60:
        return "low"
    elif rate <= 100:
        return "normal"
    return "high"


def analyse(people):
    summary = {"high": 0, "medium": 0, "low": 0}
    for weight, height, bp, rate in people:
        bmi = weight / height ** 2
        systolic, diastolic = map(int, bp.split("/"))
        bmi_class = classify_bmi(bmi)
        bp_class = classify_bp(systolic, diastolic)
        hr_class = classify_heart(rate)

        highs = sum([bmi_class == "overweight",
                     bp_class == "High",
                     hr_class == "high"])
        risk = "high" if highs >= 2 else "medium" if highs == 1 else "low"
        summary[risk] += 1

        print(f"{bmi:.2f} kg/m2")
        print(bmi_class)
        print(f"{bp} mm/hg")
        print(f"{bp_class}BloodPressure")
        print(f"{rate} bpm")
        print(f"{hr_class} heartrate")
        print(f"{risk} risk level")

    print("Summary:")
    print("High risk level :", summary["high"])
    print("Medium risk level:", summary["medium"])
    print("Low risk level:", summary["low"])


analyse([(85, 1.70, "135/90", 105),
         (50, 1.75, "85/55", 55),
         (68, 1.72, "118/78", 110)])
```

```text
29.41 kg/m2
overweight
135/90 mm/hg
HighBloodPressure
105 bpm
high heartrate
high risk level
16.33 kg/m2
underweight
85/55 mm/hg
LowBloodPressure
55 bpm
low heartrate
low risk level
22.99 kg/m2
normalweight
118/78 mm/hg
MediumBloodPressure
110 bpm
high heartrate
medium risk level
Summary:
High risk level : 1
Medium risk level: 1
Low risk level: 1
```

**Check person 1:** $85 / 1.70^2 = 85 / 2.89 = 29.41$. BMI, pressure and heart rate are all high, so the risk is high.

Lab version:

```python
# not runnable: needs analyse() above and a keyboard
n = int(input())
people = []
for _ in range(n):
    weight = float(input())
    height = float(input())
    bp = input().strip()
    rate = int(input())
    people.append((weight, height, bp, rate))
analyse(people)
```

### Line by line idea

| Code | What it does |
| :--- | :--- |
| three `classify_` functions | one rule each, easy to test |
| `for weight, height, bp, rate in people` | unpacks each record |
| `height ** 2` | square of height in metres |
| `bp.split("/")` | separates systolic and diastolic |
| `sum([...])` | how many of the three are high |
| chained conditional expression | maps 2 or 3 to high, 1 to medium, 0 to low |
| `summary[risk] += 1` | tallies categories |

---

## 3. Edge cases: the boundaries

```python
def classify_bmi(b):
    return "underweight" if b < 18.5 else "normalweight" if b < 25 else "overweight"

def classify_bp(s, d):
    if s > 120 or d > 80:
        return "High"
    return "Low" if s < 90 or d < 60 else "Medium"

def classify_heart(r):
    return "low" if r < 60 else "normal" if r <= 100 else "high"

print([classify_bmi(b) for b in (18.49, 18.5, 24.95, 25)])
print([classify_bp(*p) for p in ((90, 60), (120, 80), (121, 80), (89, 70), (130, 50))])
print([classify_heart(r) for r in (59, 60, 100, 101)])
```

```text
['underweight', 'normalweight', 'normalweight', 'overweight']
['Medium', 'Medium', 'High', 'Low', 'High']
['low', 'normal', 'normal', 'high']
```

- Height 0 would raise `ZeroDivisionError`. Reject non-positive height and weight.
- A height typed in centimetres (170) gives a tiny BMI. Check that it is below 3.
- Low readings do not raise the risk, because the rule counts only high ones.
- $n = 0$ prints a summary of zeros.

## 4. Second worked example: grade summary

The same classify and count shape.

```python
def grade(mark):
    return "Distinction" if mark >= 75 else "Pass" if mark >= 40 else "Fail"

tally = {}
for mark in [81, 33, 56, 90, 40]:
    g = grade(mark)
    tally[g] = tally.get(g, 0) + 1
print(tally)
```

```text
{'Distinction': 2, 'Fail': 1, 'Pass': 2}
```

## 5. Full classification table for the sample run

| Person | BMI | Pressure | Heart rate | High count | Risk |
| :---: | :--- | :--- | :--- | :---: | :--- |
| 1 | 29.41 overweight | 135/90 High | 105 high | 3 | high |
| 2 | 16.33 underweight | 85/55 Low | 55 low | 0 | low |
| 3 | 22.99 normalweight | 118/78 Medium | 110 high | 1 | medium |

Person 2 has three abnormal readings and still counts as **low risk** under the stated rule. A real medical tool would not ignore low readings. Write the rule you were given, and mention this in your report.

## 6. Worked example: rejecting bad records

```python
def valid_record(weight, height, bp, rate):
    parts = bp.split("/")
    if len(parts) != 2 or not all(p.isdigit() for p in parts):
        return "bad blood pressure format"
    if weight <= 0 or not 0 < height < 3:
        return "bad weight or height"
    if rate <= 0:
        return "bad heart rate"
    return "ok"

print(valid_record(70, 1.75, "120/80", 72))
print(valid_record(70, 175, "120/80", 72))
print(valid_record(70, 1.75, "120-80", 72))
print(valid_record(70, 1.75, "120/80", 0))
```

```text
ok
bad weight or height
bad blood pressure format
bad heart rate
```

Run the check before computing, and ask for the record again when it fails.

---

## Common mistakes

- Writing `weight / height * 2`.
- Testing blood pressure with `and` for High, which misses 135/75.
- Resetting the counters inside the loop.

## Exam notes

**Memorise**

- BMI bands 18.5 and 25. Heart rate bands 60 and 100. Pressure bands 90/60 and 120/80.
- Two or more high readings: high risk. One: medium. None: low.

**Likely questions**

| Question | Short answer |
| :--- | :--- |
| BMI for 70 kg, 1.75 m? | $70/3.0625 = 22.86$, normal. |
| Why use separate functions? | Each rule can be tested and changed alone. |
| What does `dict.get(k, 0)` do? | Returns the value, or 0 if the key is missing. |
