---
title: "Measurement, Calibration and Data Analysis"
summary: "Errors and uncertainty, linear calibration with independent validation, confidence intervals and comparing two designs statistically."
---

# Measurement, Calibration and Data Analysis

## The idea in plain language

Every measurement is slightly wrong. Good engineering says **how wrong it might be**.

| Term | Meaning |
| :--- | :--- |
| Accuracy | Closeness to the true value |
| Precision | Spread of repeated readings |
| Resolution | Smallest change shown |
| Systematic error | Same direction every time; fix by calibration |
| Random error | Scatter; reduce by averaging |
| Drift | Slow change over time |

A display showing 0.1 ppm (resolution) says nothing about accuracy.

## Basic statistics

$$\bar{x} = \frac{1}{n}\sum x_i, \qquad s = \sqrt{\frac{\sum (x_i - \bar{x})^2}{n-1}}, \qquad \text{CI} = \bar{x} \pm t_{n-1}\frac{s}{\sqrt{n}}$$

$$\text{RMSE} = \sqrt{\frac{1}{n}\sum (\hat{y}_i - y_i)^2}$$

## Worked example 1: repeatability (invented data)

Ten readings of the same gas level:

`1012, 1005, 998, 1020, 1009, 1003, 1015, 1001, 1008, 1011`

- Mean $\bar{x} = 1008.2$ ppm, standard deviation $s = 6.68$ ppm.
- $t_{9,\,0.975} = 2.262$.
- Half width $= 2.262 \times 6.68 / \sqrt{10} = 4.78$.
- **95% confidence interval: 1003.4 to 1013.0 ppm.**

This interval describes the **mean** reading. It says nothing about systematic error.

## Calibration

Compare the sensor with a better reference at several levels and fit a correction:

$$\text{true} \approx a + b \times \text{raw}$$

## Worked example 2: calibration and validation (invented data)

```python
import numpy as np
from scipy import stats
ref = np.array([450, 600, 750, 900, 1100, 1300, 1500, 1800])   # reference meter
raw = np.array([505, 648, 812, 955, 1170, 1362, 1575, 1880])   # prototype
fit = stats.linregress(raw, ref)
cal = lambda x: fit.intercept + fit.slope * x
rmse = lambda e: np.sqrt(np.mean(e ** 2))
print(f"a = {fit.intercept:.2f}, b = {fit.slope:.4f}, R2 = {fit.rvalue**2:.5f}")
print("residuals", np.round(cal(raw) - ref, 1))
print(f"RMSE raw {rmse(raw - ref):.1f}, calibrated {rmse(cal(raw) - ref):.1f}")

# new points that were not used for fitting
ref_v = np.array([520, 830, 1000, 1250, 1650])
raw_v = np.array([578, 884, 1068, 1318, 1716])
err = cal(raw_v) - ref_v
print("validation errors", np.round(err, 1))
print(f"validation max {np.abs(err).max():.1f}, RMSE {rmse(err):.1f}")
```

```text
a = -40.56, b = 0.9795, R2 = 0.99988
residuals [ 4.1 -5.8  4.8 -5.1  5.5 -6.5  2.2  0.9]
RMSE raw 64.2, calibrated 4.7
validation errors [ 5.6 -4.7  5.6  0.4 -9.7]
validation max 9.7, RMSE 6.0
```

Reading the result:

- Raw error of about 64 ppm RMSE falls to under 5 ppm on the fitting points.
- On **new** points the RMSE is about 6 ppm and the largest error about 9.7 ppm. This is the honest figure.
- Residuals should look random. A curve in them means a straight line is the wrong model.
- A high $R^2$ alone does not prove accuracy.

## Combining uncertainties

The reference meter is not perfect. For independent contributions, combine in quadrature:

$$u_{total} = \sqrt{u_{ref}^2 + u_{fit}^2 + u_{rep}^2}$$

With an assumed reference uncertainty of 40 ppm, fit error 6 ppm and repeatability 6.7 ppm:

$$u_{total} = \sqrt{1600 + 36 + 44.9} = 41.0 \text{ ppm}$$

So the unit **cannot** be claimed accurate to 10 ppm, even though it agrees with the meter to 10 ppm. The reference dominates.

> [!IMPORTANT]
> Strictly, these terms should all be expressed at the same confidence level (for instance all as standard uncertainties). A datasheet "accuracy" figure is often a limit, not a standard deviation.

## Comparing two designs

Six matched runs measure response time (s) of an old and a new enclosure (invented).

| Run | 1 | 2 | 3 | 4 | 5 | 6 |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| Old | 142 | 151 | 138 | 160 | 147 | 155 |
| New | 118 | 130 | 121 | 133 | 119 | 128 |
| Difference | 24 | 21 | 17 | 27 | 28 | 27 |

Because runs are paired under the same conditions, use a **paired t test** on the differences.

- Mean difference $\bar{d} = 24.0$ s, $s_d = 4.29$ s, $n = 6$.
- $t = \bar{d}/(s_d/\sqrt{n}) = 24.0/(4.29/2.449) = 13.7$.

```python
from scipy import stats
old = [142, 151, 138, 160, 147, 155]
new = [118, 130, 121, 133, 119, 128]
r = stats.ttest_rel(old, new)
print(f"t = {r.statistic:.2f}, p = {r.pvalue:.6f}")
```

```text
t = 13.70, p = 0.000037
```

Since $p < 0.05$, the difference is unlikely to be chance. It also matters in practice: 24 s is large against a 180 s budget. **Statistical** significance and **practical** importance are separate questions.

## Presenting data

- Label axes with quantity and unit.
- Show data points, not only a smooth line.
- Show error bars and say what they are.
- Do not delete outliers silently. Investigate and report them.

```mermaid
xychart-beta
  title "Response time by run (s)"
  x-axis ["1", "2", "3", "4", "5", "6"]
  y-axis "seconds" 0 --> 180
  line [142, 151, 138, 160, 147, 155]
  line [118, 130, 121, 133, 119, 128]
```

The upper line is the old enclosure and the lower line the new one.

## Common mistakes

- Dividing by $n$ instead of $n-1$ for a sample standard deviation.
- Claiming accuracy better than the reference.
- Extrapolating a calibration beyond the tested range.
- Using an unpaired test on paired data, which wastes information.
- Reporting too many digits, such as 1008.2000 ± 4.77858.

## Exam notes

**Memorise**

- Accuracy, precision, systematic and random error.
- Mean, sample standard deviation, confidence interval, RMSE.
- Calibrate on one set, validate on another.
- Root sum square for independent uncertainties.

**Likely review and viva questions**

1. **How did you calibrate?**
   - Reference, levels, fit, residuals, validation points.
2. **What does a 95% confidence interval mean?**
   - Intervals built this way would contain the true mean in about 95% of repetitions.
3. **Does averaging remove all error?**
   - No. It reduces random error only.
4. **Why a paired test?**
   - Each pair shares conditions, so differencing removes that variation.
5. **What limits your accuracy claim?**
   - Name the dominant uncertainty source.
