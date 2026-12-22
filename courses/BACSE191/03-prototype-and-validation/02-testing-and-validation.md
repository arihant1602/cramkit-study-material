---
title: "Testing and Validating Performance"
summary: "Test plans, calibration and error measures, a paired comparison trial with a confidence interval, and a requirement verification table."
---

# Testing and Validating Performance

The syllabus says to **validate performance**. "It worked in the demo" is not validation.

| Word | Question | Example |
| :--- | :--- | :--- |
| Verification | Did we build it to the requirements? | Error at most 5 points |
| Validation | Does it solve the user's problem? | Plants stay healthy with less water in real use |

---

## 1. Test plan

Write it **before** testing: requirement tested, set-up, what is varied, what is held fixed, number of trials, instrument, pass rule.

- **Accuracy:** closeness to the true value. **Precision:** closeness of repeated readings to each other.
- Include a **control** or baseline, here the timer.
- Keep raw data with date and time. Never overwrite it.

---

## 2. Calibration

A capacitive soil probe gives a raw number, not moisture. **Calibration** finds the relation between them by measuring samples both ways.

The reference is the oven method: weigh moist soil, dry it, weigh again.

$$\theta_g = \frac{m_{wet} - m_{dry}}{m_{dry} - m_{can}}, \qquad \theta_v = \theta_g \times \frac{\rho_b}{\rho_w}$$

Example sample: can 35 g, wet 162 g, dry 135 g, so $\theta_g = 27/100 = 27\%$. With bulk density $\rho_b = 1.1\ \text{g/cm}^3$, $\theta_v = 29.7\%$.

### Worked example 1: fit, then check on new points

A straight line $\theta = m r + c$ is fitted by least squares. Error measures on $n$ **new** points:

$$MAE = \frac1n\sum \vert e_i \vert, \qquad RMSE = \sqrt{\frac1n \sum e_i^2}$$

```python
# Calibrate one probe, then validate on points NOT used for the fit.
# Data are made-up sample values for the example project.
import numpy as np
raw_cal = np.array([2800, 2610, 2450, 2240, 2080, 1900, 1720, 1560])
vol_cal = np.array([ 5.0,  9.6, 14.1, 19.0, 24.2, 29.1, 33.8, 38.9])
raw_val = np.array([2700, 2350, 2000, 1800, 1640])
vol_val = np.array([ 8.1, 15.2, 27.9, 30.2, 37.6])

m, c = np.polyfit(raw_cal, vol_cal, 1)
fit = m*raw_cal + c
r2 = 1 - np.sum((vol_cal - fit)**2) / np.sum((vol_cal - vol_cal.mean())**2)
print(f"moisture = {m:.5f} * raw + {c:.2f}   R^2 = {r2:.4f}")

pred = m*raw_val + c
err = pred - vol_val
for r, p, v, e in zip(raw_val, pred, vol_val, err):
    print(f"raw {r}: predicted {p:5.1f}  measured {v:5.1f}  error {e:+5.1f}")
mae, rmse, worst = np.abs(err).mean(), np.sqrt((err**2).mean()), np.abs(err).max()
print(f"MAE={mae:.2f}  RMSE={rmse:.2f}  max={worst:.2f} points")
print("R1 (max error <= 5 points):", "PASS" if worst <= 5 else "FAIL")
```

Output:

```text
moisture = -0.02732 * raw + 81.00   R^2 = 0.9988
raw 2700: predicted   7.2  measured   8.1  error  -0.9
raw 2350: predicted  16.8  measured  15.2  error  +1.6
raw 2000: predicted  26.4  measured  27.9  error  -1.5
raw 1800: predicted  31.8  measured  30.2  error  +1.6
raw 1640: predicted  36.2  measured  37.6  error  -1.4
MAE=1.41  RMSE=1.43  max=1.62 points
R1 (max error <= 5 points): PASS
```

- R1 passes: worst error 1.62 points.
- A high $R^2$ on the fitting points alone proves little, so the check uses five points that were not used in the fit.
- Valid only for this soil and this probe, within the calibrated range.

---

## 3. Comparing against a baseline

Two identical beds run side by side for 14 days, one on a timer, one on DripMate. Each day gives a **pair**, so weather affects both.

$$d_i = x_i - y_i, \qquad \bar d \pm t_{0.975,\,n-1} \frac{s_d}{\sqrt n}, \qquad t = \frac{\bar d}{s_d/\sqrt n}$$

### Worked example 2: water saving

```python
# 14 day side-by-side trial: litres used per day by two identical beds.
# Made-up sample data for the example project.
import numpy as np
from scipy import stats
timer = np.array([56,56,55,57,56,55,56,56,57,55,56,56,55,56])
drip  = np.array([43,45,40,44,41,38,39,46,44,37,40,43,42,42])

d = timer - drip
n = len(d)
mean, sd = d.mean(), d.std(ddof=1)
half = stats.t.ppf(0.975, n - 1) * sd / np.sqrt(n)
t, p = stats.ttest_rel(timer, drip)
print(f"mean timer {timer.mean():.1f} L, mean DripMate {drip.mean():.1f} L")
print(f"mean daily saving {mean:.1f} L, sd {sd:.2f} L, n={n}")
print(f"95% confidence interval {mean-half:.1f} to {mean+half:.1f} L")
print(f"saving {100*mean/timer.mean():.1f}% of timer use")
print(f"paired t = {t:.2f}, p = {p:.1e}")
print("R2 (at least 20% saving):",
      "PASS" if (mean - half)/timer.mean() >= 0.20 else "NOT SHOWN")
```

Output:

```text
mean timer 55.9 L, mean DripMate 41.7 L
mean daily saving 14.1 L, sd 2.32 L, n=14
95% confidence interval 12.8 to 15.5 L
saving 25.3% of timer use
paired t = 22.85, p = 7.0e-12
R2 (at least 20% saving): PASS
```

**How to state it:** "In a 14 day trial the unit used 25.3% less water than the timer (mean saving 14.1 L a day, 95% interval 12.8 to 15.5 L)."

R2 is judged with the **lower** end of the interval: $12.8/55.9$ is about 23%, still above 20%.

> [!WARNING]
> The t test assumes the daily differences are independent. Consecutive days in the same bed are not fully independent, and there is only **one** bed of each kind, so bed position could explain part of the difference. Swap the two controllers halfway, or use several beds, and report this limit. The result holds for this season and site only.

R2 also says plants must not be stressed. Record moisture in both beds and simple plant observations (wilting, leaf count), otherwise a unit that barely waters would "win".

---

## 4. Requirement verification table

This is the most useful table in your report. Values are from the invented example.

| ID | Target | Result | Verdict |
| :--- | :--- | :--- | :---: |
| R1 | Max error 5 points | 1.62 points on 5 new samples | Pass |
| R2 | At least 20% saving | 25.3% (14 days) | Pass, with limits above |
| R3 | At most ₹6,000 | ₹5,852 | Pass |
| R4 | 3 days without sun | Ran 4 days, then stopped the test | Pass |
| R5 | Opens within 16 min | Longest of 10 trials 15 min 20 s | Pass |
| R6 | Dry after spray | Indicator paper damp at cable entry, fixed with a new gland, dry on retest | Pass after fix |

Report the failure and the fix for R6. It shows real testing.

---

## 5. Reliability and fault tests

| Fault injected | Expected behaviour |
| :--- | :--- |
| Unplug the probe | Valve stays closed, fault indicated |
| Cut power while watering | Valve closes by itself |
| Empty tank | No damage, fault noted in the log |
| Restart controller | Resumes safely with valve closed |

---

## 6. Common mistakes

- One trial, then a claim of success.
- Testing on the same data used for calibration.
- No baseline.
- Quoting many decimals the instrument cannot support.
- Deleting "bad" readings. Exclude a reading only for a recorded physical reason, and say so.

---

## Exam notes

**Memorise**

- Verification against requirements; validation against user need.
- MAE, RMSE, mean and standard deviation (divide by $n-1$).
- Paired comparison: analyse the differences.

**Likely review and viva questions**

1. *How did you calibrate?* Oven-dried reference samples, linear fit, separate check points.
2. *Why is your result trustworthy?* Baseline, repeated days, interval, stated limits.
3. *What is the difference between accuracy and precision?* Closeness to truth against closeness among repeats.
4. *Which requirement failed at first?* R6, and the gland fix with retest.
5. *What would you test with more time?* Other soils, a longer season, swapped beds, probe corrosion.
