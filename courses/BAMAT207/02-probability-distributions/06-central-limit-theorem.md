---
title: "Central Limit Theorem"
summary: "Lindeberg-Lévy Central Limit Theorem for sample means, sums, and proportions, MGF proof sketch, sample-size rules of thumb, finite population correction, continuity correction, failure cases like Cauchy, and five worked numericals."
---

## 1. Plain-Language Intuition

- Take *almost any* probability distribution—skewed Exponential, flat Uniform, discrete die rolls, spiky bimodal data—and draw $n$ independent copies $X_1, X_2, \ldots, X_n$.

- Average them ($\bar{X}_n$) or add them ($S_n = \sum X_i$), and repeat that experiment thousands of times.

- **Miracle of the CLT:** As $n$ grows large, the distribution of $\bar{X}_n$ (and $S_n$) **always converges to a Normal bell curve**, regardless of the weird shape of the original population!

- That single theorem explains why Normal $Z$-tests and confidence intervals (Module 3) work across real-world engineering data that isn't Normal at all.

---

## 2. Formal Statement (Lindeberg–Lévy CLT)

Let $X_1, X_2, \ldots, X_n$ be **independent, identically distributed (i.i.d.)** random variables with:

- **Finite mean:** $E[X_i] = \mu$ ($|\mu| < \infty$).

- **Finite, strictly positive variance:** $0 < \text{Var}(X_i) = \sigma^2 < \infty$.

Define the **sample sum** $S_n = \sum_{i=1}^{n} X_i$ and the **sample mean** $\bar{X}_n = \dfrac{S_n}{n}$.

### Exact Moments (Valid for EVERY $n \ge 1$!)

- **For sample mean $\bar{X}_n$:**

$$E[\bar{X}_n] = \mu, \qquad \text{Var}(\bar{X}_n) = \frac{\sigma^2}{n}, \qquad \text{SE}(\bar{X}_n) = \frac{\sigma}{\sqrt{n}}.$$

- **For sample sum $S_n$:**

$$E[S_n] = n\mu, \qquad \text{Var}(S_n) = n\sigma^2, \qquad \text{SD}(S_n) = \sigma\sqrt{n}.$$

*(The quantity $\sigma / \sqrt{n}$ is called the **standard error of the mean**: to cut estimation error in half, you must **quadruple** the sample size $n$!)*

### Limiting Normal Distribution

As $n \to \infty$, the standardized variable $Z_n$ converges in distribution ($\xrightarrow{d}$) to the **Standard Normal** $N(0, 1)$:

$$Z_n = \frac{\bar{X}_n - \mu}{\sigma / \sqrt{n}} = \frac{S_n - n\mu}{\sigma\sqrt{n}} \;\xrightarrow{\;d\;}\; N(0, 1).$$

Equivalently, for every real $z \in \mathbb{R}$:

$$\lim_{n \to \infty} P(Z_n \le z) = \Phi(z) = \int_{-\infty}^{z} \frac{1}{\sqrt{2\pi}} e^{-u^2/2}\,du.$$

**Practical approximations (for sufficiently large $n$):**

- **Sample mean:** $\bar{X}_n \approx N\!\left(\mu,\; \dfrac{\sigma^2}{n}\right)$.

- **Sample sum:** $S_n \approx N\!\left(n\mu,\; n\sigma^2\right)$.

- **Sample proportion** ($\hat{p} = \frac{X}{n}$, where $X_i \sim \text{Bernoulli}(p)$): $\hat{p} \approx N\!\left(p,\; \dfrac{p(1 - p)}{n}\right)$.

---

## 3. MGF Proof Sketch (Clean Exam Derivation!)

Assume each $X_i$ has an MGF finite on an open interval around $0$.

- **Step 1 (standardize each term):** Let $Y_i = \dfrac{X_i - \mu}{\sigma}$. Then $E[Y_i] = 0$, $\text{Var}(Y_i) = 1$, and:

$$Z_n = \frac{1}{\sqrt{n}} \sum_{i=1}^{n} Y_i.$$

- **Step 2 (MGF of $Z_n$ using i.i.d. factorization):**

$$M_{Z_n}(t) = \prod_{i=1}^{n} M_{Y_i}\!\left(\frac{t}{\sqrt{n}}\right) = \left[M_Y\!\left(\frac{t}{\sqrt{n}}\right)\right]^n.$$

- **Step 3 (Taylor expand $M_Y(s)$ around $s = 0$):** Because $M_Y(0) = 1$, $M_Y'(0) = E[Y] = 0$, and $M_Y''(0) = E[Y^2] = 1$:

$$M_Y(s) = 1 + 0 \cdot s + \frac{1}{2}(1)s^2 + o(s^2) = 1 + \frac{s^2}{2} + o(s^2).$$

- **Step 4 (substitute $s = t / \sqrt{n}$ and take $n \to \infty$):**

$$M_{Z_n}(t) = \left[1 + \frac{t^2}{2n} + o\!\left(\frac{1}{n}\right)\right]^n \;\xrightarrow{\;n \to \infty\;}\; e^{t^2 / 2}!$$

  - *(Using the classic limit $\lim_{n \to \infty} (1 + c/n)^n = e^c$ with $c = t^2/2$!)*

- **Step 5 (invoke MGF uniqueness / continuity theorem):** Since $e^{t^2/2}$ is the exact MGF of $N(0, 1)$, we conclude $Z_n \xrightarrow{d} N(0, 1)$. $\blacksquare$

*(Note: A fully general proof that does not require an MGF—only finite mean and variance—uses **characteristic functions** $\varphi_X(t) = E[e^{itX}]$, which always exist for every RV.)*

---

## 4. Practical Rules of Thumb, Corrections, and Failure Cases

### 4.1 How Large Must $n$ Be?

| Population Shape | Typical Minimum $n$ | Notes |
| :--- | :--- | :--- |
| **Exactly Normal** | **$n \ge 1$** | $\bar{X}_n$ is **exactly** Normal for *every* $n$! |
| **Symmetric / light-tailed** (e.g., Uniform) | **$n \ge 10$–$15$** | Converges remarkably fast |
| **Moderately skewed / general rule of thumb** | **$n \ge 30$** | Standard textbook/exam threshold |
| **Strongly skewed** (e.g., Exponential, heavy tail) | **$n \ge 50$–$100+$** | $n = 30$ may still show slight skew |
| **Binomial proportion** ($\hat{p}$) | **$np \ge 10$ and $n(1 - p) \ge 10$** | (Some texts use $\ge 5$ with CC) |

---

### 4.2 Finite Population Correction (FPC)

When sampling **$n$ items *without replacement*** from a **finite population of size $N$**, draws are slightly dependent and the true variance of $\bar{X}$ shrinks by the factor $\dfrac{N - n}{N - 1}$:

$$\text{SE}_{\text{FPC}}(\bar{X}) = \frac{\sigma}{\sqrt{n}} \sqrt{\frac{N - n}{N - 1}}.$$

- **When to apply:** Whenever **$n / N > 0.05$** (sampling more than $5\%$ of the population without replacement).

- **Sanity check:** If $n = N$ (census of everyone), $\text{SE}_{\text{FPC}} = 0$ (zero sampling error!). If $N \to \infty$, $\text{FPC} \to 1$.

---

### 4.3 Continuity Correction for Discrete Sums

- When applying the CLT to a **discrete integer sum** $S_n$ (like Binomial counts or sum of dice), apply the same $\pm 0.5$ **continuity correction** from Topic 4 (`Uniform and Normal Distributions`) for vastly better accuracy!

---

### 4.4 When the CLT FAILS!

The CLT is *not* magic—violating its hypotheses breaks it:

- **Infinite variance (or undefined mean):**

  - **Standard Cauchy** ($f(x) = \frac{1}{\pi(1+x^2)}$): $E[X]$ does not exist and $\text{Var}(X) = \infty$. Remarkably, $\bar{X}_n$ is **still exactly Cauchy** for every $n$—averaging *never* reduces spread!

  - **Heavy-tailed Pareto** with shape $\alpha \le 2$: infinite variance prevents convergence to Normal (converges to non-Gaussian stable laws instead).

- **Strong dependence among observations:** Correlated time series, duplicated measurements, or clustered samples violate independence.

- **Non-identically distributed variables where one single term dominates** (e.g., $X_1 \sim N(0, 10^6)$ added to $n$ tiny $U(-1, 1)$ variables—violates the Lindeberg condition).

---

## 5. Fully Worked Examples

### Example 1: Sample Mean of a Non-Normal Population

Component lifetimes have a strongly right-skewed distribution with $\mu = 500$ hours and $\sigma = 40$ hours. A random sample of $n = 64$ components is tested. Find $P(492 \le \bar{X} \le 510)$.

**Solution.**

- Since $n = 64 \ge 30$, the CLT applies: $\bar{X} \approx N\!\left(500,\; \dfrac{40^2}{64}\right)$.

- Standard error: $\text{SE} = \dfrac{\sigma}{\sqrt{n}} = \dfrac{40}{\sqrt{64}} = \dfrac{40}{8} = 5$ hours.

- Standardize both limits:

$$z_1 = \frac{492 - 500}{5} = -1.6, \qquad z_2 = \frac{510 - 500}{5} = +2.0.$$

- Compute probability:

$$P(492 \le \bar{X} \le 510) \approx \Phi(2.0) - \Phi(-1.6) = 0.97725 - 0.05480 = 0.92245.$$

---

### Example 2: Total Weight Limit (Elevator Overload)

An elevator carries $n = 36$ adults whose individual weights are i.i.d. (unknown distribution) with $\mu = 72$ kg and $\sigma = 12$ kg. The safety limit is $2700$ kg. Find the probability of exceeding the limit.

**Solution.**

- Let $S_{36} = \sum_{i=1}^{36} X_i$ be total weight. Since $n = 36 \ge 30$, by CLT:

  - $E[S_{36}] = n\mu = 36 \times 72 = 2592$ kg.

  - $\text{SD}(S_{36}) = \sigma\sqrt{n} = 12\sqrt{36} = 12 \times 6 = 72$ kg.

- Standardize $2700$ kg:

$$z = \frac{2700 - 2592}{72} = \frac{108}{72} = +1.5.$$

- Probability of overload:

$$P(S_{36} > 2700) \approx 1 - \Phi(1.5) = 1 - 0.93319 = 0.06681 \text{ (about } 6.68\%\text{)}.$$

*(Equivalent check via $\bar{X}$: limit per person is $2700/36 = 75$ kg; $\text{SE} = 12/6 = 2$ kg; $z = (75 - 72)/2 = 1.5$. Identical!)*

---

### Example 3: Discrete Binomial Sum with Continuity Correction

A fair coin is tossed $n = 400$ times. Approximate the probability of getting between $190$ and $215$ Heads (inclusive).

**Solution.**

- Each toss $X_i \sim \text{Bernoulli}(0.5)$ has $\mu = 0.5$ and $\sigma^2 = 0.25$.

- Sum $S_{400}$ has $E[S] = 400(0.5) = 200$ and $\text{SD}(S) = \sqrt{400(0.25)} = \sqrt{100} = 10$.

- Apply **continuity correction** ($190 \to 189.5$ and $215 \to 215.5$):

$$z_1 = \frac{189.5 - 200}{10} = -1.05, \qquad z_2 = \frac{215.5 - 200}{10} = +1.55.$$

$$P(190 \le S_{400} \le 215) \approx \Phi(1.55) - \Phi(-1.05) = 0.93943 - 0.14686 = 0.79257.$$

- *(Accuracy check: exact Binomial $= 0.79263$—error only $0.00006$! Without CC you get $0.77454$, off by $0.018$!)*

---

### Example 4: Choosing Minimum Sample Size $n$

A sensor has unknown distribution with $\sigma = 20$ units. How large a sample $n$ is required so that $P(|\bar{X} - \mu| \le 4) \ge 0.95$?

**Solution.**

- Standardize: $P\!\left(|Z| \le \dfrac{4}{20/\sqrt{n}}\right) \ge 0.95$.

- From Standard Normal table, $P(|Z| \le 1.96) = 0.95$, so set:

$$\frac{4\sqrt{n}}{20} \ge 1.96 \implies \sqrt{n} \ge \frac{1.96 \times 20}{4} = 9.8 \implies n \ge (9.8)^2 = 96.04.$$

- Always **round UP** to guarantee at least $95\%$ probability: **$n = 97$**.

---

### Example 5: Finite Population Correction (FPC)

From a finite warehouse batch of $N = 200$ batteries ($\sigma = 12$ hours), $n = 36$ batteries are sampled **without replacement**. Compute the standard error of $\bar{X}$.

**Solution.**

- Check fraction sampled: $n / N = 36 / 200 = 0.18 = 18\% > 5\%$, so **FPC is required!**

$$\text{SE}_{\text{FPC}} = \frac{12}{\sqrt{36}}\sqrt{\frac{200 - 36}{200 - 1}} = 2 \times \sqrt{\frac{164}{199}} \approx 2 \times 0.9078 = 1.8156 \text{ hours}$$

(noticeably smaller than the uncorrected $2.0000$ hours!).

---

## 6. Common Mistakes and Misconceptions

- **Confusing $\sigma$ with $\sigma / \sqrt{n}$ when computing $P(\bar{X} \le c)$.**

  - *Fix:* Individual observation $X$ uses $\sigma$; sample mean $\bar{X}$ uses $\sigma/\sqrt{n}$; sample sum $S_n$ uses $\sigma\sqrt{n}$!

- **Thinking the CLT says *individual observations* $X_i$ become Normal as $n$ grows.**

  - *Fix:* Drawing $10{,}000$ Exponential values still looks Exponential! Only the **sample mean $\bar{X}_n$** (and sum $S_n$) becomes Normal.

- **Thinking doubling $n$ halves the standard error.**

  - *Fix:* SE scales as $1/\sqrt{n}$, so halving SE requires **$4n$** observations!

- **Rounding sample size $n = 96.04$ down to $96$.**

  - *Fix:* Always take the **ceiling** ($\lceil 96.04 \rceil = 97$) when guaranteeing "at least 95%" accuracy.

- **Applying the CLT to Cauchy or infinite-variance data.**

  - *Fix:* Always verify finite mean and finite variance ($\sigma^2 < \infty$) first.

---

## 7. Exam Notes

### Memorisation Checklist

- [ ] CLT hypotheses: i.i.d., finite $\mu$, finite positive variance $0 < \sigma^2 < \infty$.
- [ ] Standardized CLT forms: $\dfrac{\bar{X}_n - \mu}{\sigma/\sqrt{n}} \xrightarrow{d} N(0, 1)$ and $\dfrac{S_n - n\mu}{\sigma\sqrt{n}} \xrightarrow{d} N(0, 1)$.
- [ ] MGF proof sketch: $M_{Z_n}(t) = [M_Y(t/\sqrt{n})]^n = [1 + \frac{t^2}{2n} + o(1/n)]^n \to e^{t^2/2}$.
- [ ] Rules of thumb: $n \ge 1$ (Normal), $n \ge 30$ (general), larger if heavily skewed; $np, nq \ge 10$ (proportions).
- [ ] FPC: $\sqrt{\frac{N - n}{N - 1}}$ when sampling without replacement and $n / N > 0.05$.
- [ ] Failure case: Cauchy distribution (no finite mean or variance).

### Likely Exam Questions and Short Answers

- **Q: State the Central Limit Theorem for i.i.d. random variables.**

  - **A:** If $X_1, \ldots, X_n$ are i.i.d. with finite mean $\mu$ and finite positive variance $\sigma^2$, then $Z_n = \frac{\bar{X}_n - \mu}{\sigma/\sqrt{n}} \xrightarrow{d} N(0, 1)$ as $n \to \infty$ (equivalently $\frac{S_n - n\mu}{\sigma\sqrt{n}} \xrightarrow{d} N(0, 1)$).

- **Q: Does the Central Limit Theorem hold for the standard Cauchy distribution? Explain.**

  - **A:** No. The Cauchy distribution has neither a finite mean nor a finite variance, violating the CLT hypotheses; the sample mean $\bar{X}_n$ stays Cauchy for every $n$.

- **Q: How many times larger must $n$ be to reduce the standard error of $\bar{X}$ by a factor of $3$?**

  - **A:** $9$ times larger, because $\text{SE} = \sigma / \sqrt{n}$, and $\sqrt{9} = 3$.

- **Q: What is the Finite Population Correction factor, and when do you apply it?**

  - **A:** $\sqrt{\dfrac{N - n}{N - 1}}$; multiply $\sigma/\sqrt{n}$ by this factor when sampling *without replacement* from a finite population of size $N$ with $n / N > 0.05$.
