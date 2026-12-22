---
title: "Uniform and Normal Distributions"
summary: "Continuous (and brief discrete) Uniform distribution with derivations, and the Normal (Gaussian) distribution covering properties, inflection-point and MGF proofs, 68-95-99.7 rule, Standard Normal Z-tables, continuity correction, linear combinations, plots, R syntax, and worked numericals."
---

## 1. Plain-Language Intuition

- **Continuous Uniform $U(a, b)$:** Total "fairness" over an interval—every sub-interval of equal length is equally likely (flat rectangle PDF).

- **Normal (Gaussian) $N(\mu, \sigma^2)$:** The iconic symmetric bell curve—arises whenever many small independent random effects add together (heights, measurement errors, test scores, thermal noise).

---

## 2. Continuous Uniform Distribution $U(a, b)$

### 2.1 PDF and CDF

Let $X \sim U(a, b)$ for finite real constants $a < b$:

- **PDF:**

$$f_X(x) = \begin{cases} \dfrac{1}{b - a}, & a \le x \le b, \\ 0, & \text{otherwise.} \end{cases}$$

  - Normalization check: $\displaystyle\int_a^b \frac{1}{b - a}\,dx = \frac{b - a}{b - a} = 1$. $\checkmark$

  - *(Notice if $b - a < 1$, then $f_X(x) > 1$—completely valid because it is a density!)*

- **CDF:**

$$F_X(x) = \begin{cases} 0, & x < a, \\ \dfrac{x - a}{b - a}, & a \le x \le b, \\ 1, & x > b. \end{cases}$$

- **Visualization** ($X \sim U(1, 5)$, so $f(x) = 0.25$ on $[1, 5]$):

```plot
x: 1, 5
y: 0, 0.4
y = 0.25
```

---

### 2.2 Moments and MGF (Complete Derivations)

- **Mean:**

$$E[X] = \int_{a}^{b} \frac{x}{b - a}\,dx = \frac{b^2 - a^2}{2(b - a)} = \frac{(b - a)(b + a)}{2(b - a)} = \frac{a + b}{2}.$$

- **Second raw moment:**

$$E[X^2] = \int_{a}^{b} \frac{x^2}{b - a}\,dx = \frac{b^3 - a^3}{3(b - a)} = \frac{a^2 + ab + b^2}{3}.$$

- **Variance and SD:**

$$\text{Var}(X) = \frac{a^2 + ab + b^2}{3} - \frac{a^2 + 2ab + b^2}{4} = \frac{a^2 - 2ab + b^2}{12} = \frac{(b - a)^2}{12}, \qquad \sigma = \frac{b - a}{\sqrt{12}}.$$

- **MGF:**

$$M_X(t) = \int_{a}^{b} \frac{e^{tx}}{b - a}\,dx = \begin{cases} \dfrac{e^{tb} - e^{ta}}{t(b - a)}, & t \ne 0, \\[8pt] 1, & t = 0. \end{cases}$$

  - *(Verify $t = 0$ by L'Hôpital's rule or series: $\frac{(1+tb+\cdots)-(1+ta+\cdots)}{t(b-a)} \to 1$, and the $t^1$ coefficient gives $\frac{a+b}{2}$!)*

- **Shape coefficients:**

  - **Skewness:** $\gamma_1 = 0$ (perfectly symmetric about $\frac{a + b}{2}$).

  - **Fourth central moment:** $\mu_4 = \dfrac{(b - a)^4}{80}$.

  - **Kurtosis:** $\beta_2 = \dfrac{(b - a)^4 / 80}{(b - a)^4 / 144} = \dfrac{144}{80} = \dfrac{9}{5} = 1.8$ (excess $\gamma_2 = -1.2$, strongly **platykurtic**—flat top, zero tails!).

- **Brief note on Discrete Uniform** ($\mathcal{S}_X = \{1, 2, \ldots, n\}$, each probability $1/n$):

  - Mean: $E[X] = \dfrac{n + 1}{2}$.

  - Variance: $\text{Var}(X) = \dfrac{n^2 - 1}{12}$. *(Fair 6-sided die: $E = 3.5$, $\text{Var} = 35/12 \approx 2.9167$.)*

---

## 3. Normal (Gaussian) Distribution $N(\mu, \sigma^2)$

### 3.1 PDF and Key Properties

A continuous RV $X \sim N(\mu, \sigma^2)$ has location parameter (mean) $\mu \in \mathbb{R}$ and scale parameter (standard deviation) $\sigma > 0$:

$$f_X(x) = \frac{1}{\sigma\sqrt{2\pi}} \exp\!\left[-\frac{(x - \mu)^2}{2\sigma^2}\right], \qquad -\infty < x < \infty.$$

**Core properties:**

- **Bell-shaped and symmetric** about $x = \mu$, so **$\text{Mean} = \text{Median} = \text{Mode} = \mu$**.

- **Total area $= 1$** (proved via the polar-coordinate Gaussian integral $\int_{-\infty}^{\infty} e^{-z^2/2}\,dz = \sqrt{2\pi}$).

- **Strictly positive everywhere:** $f_X(x) > 0$ for all $x \in \mathbb{R}$ (approaches $0$ asymptotically as $x \to \pm\infty$, never touching the $x$-axis).

- **Peak height:** $f_X(\mu) = \dfrac{1}{\sigma\sqrt{2\pi}}$ (smaller $\sigma$ = taller, narrower spike; larger $\sigma$ = shorter, wider curve).

- **Visualization** — comparing Standard Normal $N(0, 1)$ (tall peak $\approx 0.3989$) against wider $N(0, 1.5^2)$ (shorter peak $\approx 0.2660$):

```plot
x: -4.5, 4.5
y: 0, 0.45
y = 0.39894*exp(-0.5*x*x)
y = 0.26596*exp(-0.5*(x/1.5)*(x/1.5))
```

---

### 3.2 Proof of Inflection Points at $x = \mu \pm \sigma$

Set $u = \dfrac{x - \mu}{\sigma}$, so $f(x) = c\,e^{-u^2/2}$ (with constant $c = \frac{1}{\sigma\sqrt{2\pi}} > 0$ and $\frac{du}{dx} = \frac{1}{\sigma}$).

- **First derivative:**

$$f'(x) = c\,e^{-u^2/2} \cdot (-u) \cdot \frac{1}{\sigma} = -\frac{x - \mu}{\sigma^2}\,f(x).$$

  - Equals $0$ only at $x = \mu$ (the unique global maximum!).

- **Second derivative (product rule):**

$$f''(x) = -\frac{1}{\sigma^2}\,f(x) - \frac{x - \mu}{\sigma^2}\,f'(x) = -\frac{1}{\sigma^2}\,f(x) + \frac{(x - \mu)^2}{\sigma^4}\,f(x) = \frac{(x - \mu)^2 - \sigma^2}{\sigma^4}\,f(x).$$

- **Set $f''(x) = 0$** (since $f(x) > 0$ everywhere):

$$(x - \mu)^2 - \sigma^2 = 0 \implies x = \mu \pm \sigma. \qquad \blacksquare$$

- Sign changes: concave **down** ($f'' < 0$) for $|x - \mu| < \sigma$; concave **up** ($f'' > 0$) for $|x - \mu| > \sigma$.

---

### 3.3 The 68–95–99.7 Empirical Rule

| Interval around $\mu$ | Exact Probability | Rule-of-Thumb |
| :--- | :--- | :--- |
| $\mu \pm 1\sigma$ | $0.68269$ | **68%** |
| $\mu \pm 2\sigma$ | $0.95450$ | **95%** |
| $\mu \pm 3\sigma$ | $0.99730$ | **99.7%** |

---

### 3.4 Complete MGF Derivation (and Mean, Variance, Skewness, Kurtosis)

**Step 1 — Standard Normal $Z \sim N(0, 1)$:**

$$M_Z(t) = \int_{-\infty}^{\infty} e^{tz} \frac{1}{\sqrt{2\pi}} e^{-z^2/2}\,dz = \int_{-\infty}^{\infty} \frac{1}{\sqrt{2\pi}} \exp\!\left[-\frac{z^2 - 2tz}{2}\right] dz.$$

- **Complete the square:** $z^2 - 2tz = (z - t)^2 - t^2$. Pull out $e^{t^2/2}$:

$$M_Z(t) = e^{t^2/2} \underbrace{\int_{-\infty}^{\infty} \frac{1}{\sqrt{2\pi}} e^{-(z - t)^2/2}\,dz}_{= 1\text{ (shifted }N(t, 1)\text{ PDF!)}} = e^{t^2/2}, \qquad t \in \mathbb{R}.$$

**Step 2 — General Normal $X = \mu + \sigma Z \sim N(\mu, \sigma^2)$:**

- Using $M_{aZ + b}(t) = e^{bt} M_Z(at)$:

$$M_X(t) = e^{\mu t} M_Z(\sigma t) = \exp\!\left(\mu t + \frac{1}{2}\sigma^2 t^2\right), \qquad t \in \mathbb{R}.$$

**Step 3 — Cumulants (instant proof of all moments!):**

$$K_X(t) = \ln M_X(t) = \mu t + \frac{1}{2}\sigma^2 t^2.$$

- $\kappa_1 = E[X] = \mu$.

- $\kappa_2 = \text{Var}(X) = \sigma^2$.

- $\kappa_3 = \mu_3 = 0 \implies$ **skewness $\gamma_1 = 0$** (symmetric!).

- $\kappa_4 = \mu_4 - 3\sigma^4 = 0 \implies \mu_4 = 3\sigma^4 \implies$ **kurtosis $\beta_2 = 3$** (excess $\gamma_2 = 0$, mesokurtic!).

---

### 3.5 Standard Normal $Z \sim N(0, 1)$ and $Z$-Tables

- **Standardization:** If $X \sim N(\mu, \sigma^2)$, then:

$$Z = \frac{X - \mu}{\sigma} \sim N(0, 1).$$

- **Standard Normal CDF:** $\Phi(z) = P(Z \le z) = \displaystyle\int_{-\infty}^{z} \frac{1}{\sqrt{2\pi}} e^{-u^2/2}\,du$ (no elementary closed form—use a $Z$-table or R's `pnorm(z)`!).

- **Essential table identities:**

  - $P(a \le X \le b) = \Phi\!\left(\dfrac{b - \mu}{\sigma}\right) - \Phi\!\left(\dfrac{a - \mu}{\sigma}\right)$.

  - **Symmetry:** $\Phi(-z) = 1 - \Phi(z)$ (and $P(|Z| \le z) = 2\Phi(z) - 1$).

  - **Upper tail:** $P(Z > z) = 1 - \Phi(z)$.

- **Key critical values to memorize for exams:**

  - $\Phi(1.645) \approx 0.95$ (90% two-tailed / 95% one-tailed).

  - $\Phi(1.96) \approx 0.975$ (95% two-tailed: $P(|Z| \le 1.96) = 0.95$).

  - $\Phi(2.326) \approx 0.99$ (99% one-tailed).

  - $\Phi(2.576) \approx 0.995$ (99% two-tailed: $P(|Z| \le 2.576) = 0.99$).

---

### 3.6 Linear Combinations of Independent Normals

**Theorem.** If $X_1 \sim N(\mu_1, \sigma_1^2), \ldots, X_n \sim N(\mu_n, \sigma_n^2)$ are **mutually independent**, and $a_1, \ldots, a_n, b \in \mathbb{R}$, then $W = b + \sum_{i=1}^n a_i X_i$ is **exactly Normal**:

$$W \sim N\!\left(b + \sum_{i=1}^{n} a_i \mu_i,\;\; \sum_{i=1}^{n} a_i^2 \sigma_i^2\right).$$

**Proof (via MGFs):**

$$M_W(t) = e^{bt} \prod_{i=1}^{n} \exp\!\left(\mu_i (a_i t) + \frac{1}{2}\sigma_i^2 (a_i t)^2\right) = \exp\!\left[\left(b + \sum a_i\mu_i\right) t + \frac{1}{2}\left(\sum a_i^2\sigma_i^2\right) t^2\right].$$

By MGF uniqueness, $W$ is Normal with those exact mean and variance parameters! $\blacksquare$

---

### 3.7 Normal Approximation & Continuity Correction

- **When to approximate:**

  - **Binomial($n, p$):** safe when **$np \ge 5$ and $n(1 - p) \ge 5$** (some texts require $\ge 10$ for extra accuracy); use $\mu = np$, $\sigma = \sqrt{np(1 - p)}$.

  - **Poisson($\lambda$):** safe when **$\lambda \ge 10$** (or $\ge 20$); use $\mu = \lambda$, $\sigma = \sqrt{\lambda}$.

- **Why continuity correction ($\pm 0.5$)?** Each discrete integer $k$ occupies the bar $[k - 0.5,\; k + 0.5]$ of width $1$ in a histogram. Adjusting by $\pm 0.5$ captures the entire bar accurately!

| Discrete Event ($X$) | Continuity-Corrected Normal Event ($Y$) | Quick Check |
| :--- | :--- | :--- |
| $P(X = k)$ | $P(k - 0.5 \le Y \le k + 0.5)$ | Whole bar around $k$ |
| $P(X \le k)$ | $P(Y \le k + 0.5)$ | Include bar of $k$ |
| $P(X < k)$ | $P(Y \le k - 0.5)$ | Exclude bar of $k$ |
| $P(X \ge k)$ | $P(Y \ge k - 0.5)$ | Include bar of $k$ |
| $P(X > k)$ | $P(Y \ge k + 0.5)$ | Exclude bar of $k$ |
| $P(a \le X \le b)$ | $P(a - 0.5 \le Y \le b + 0.5)$ | Include both endpoint bars |

---

## 4. R Lab Tie-In

| Distribution | R Functions | Parameter Trap Warning |
| :--- | :--- | :--- |
| **Uniform** | `dunif(x, min = a, max = b)`, `punif(x, min = a, max = b)`, `qunif(u, min = a, max = b)`, `runif(m, a, b)` | Defaults are `min = 0, max = 1` |
| **Normal** | `dnorm(x, mean, sd)`, `pnorm(x, mean, sd)`, `qnorm(p, mean, sd)`, `rnorm(m, mean, sd)` | Pass **`sd = sigma`**, NOT variance $\sigma^2$! |

- Example: for $N(70, 100)$, write `pnorm(85, mean = 70, sd = 10)` (NOT `sd = 100`!).

---

## 5. Fully Worked Examples

### Example 1: Continuous Uniform — Bus Waiting Time

A shuttle bus arrives strictly every $12$ minutes. A student arrives at a random time, so waiting time $X \sim U(0, 12)$. Find: **(a)** $P(X > 8)$, **(b)** $P(3 \le X \le 9)$, **(c)** mean, variance, SD, and 90th percentile.

**Solution.**

- $f_X(x) = \dfrac{1}{12}$ on $[0, 12]$; $F_X(x) = \dfrac{x}{12}$ on $[0, 12]$.

- **(a)** $P(X > 8) = \dfrac{12 - 8}{12} = \dfrac{4}{12} = \dfrac{1}{3} \approx 0.3333$.

- **(b)** $P(3 \le X \le 9) = \dfrac{9 - 3}{12} = \dfrac{6}{12} = \dfrac{1}{2} = 0.50$.

- **(c)** $E[X] = \dfrac{0 + 12}{2} = 6$ min; $\quad \text{Var}(X) = \dfrac{12^2}{12} = 12$; $\quad \sigma = \sqrt{12} \approx 3.4641$ min.

  - 90th percentile: $\dfrac{x_{0.90}}{12} = 0.90 \implies x_{0.90} = 10.8$ min.

---

### Example 2: Discrete Uniform — Fair Die

Let $X$ be the roll of a fair 6-sided die ($n = 6$, each probability $\frac{1}{6}$).

- $E[X] = \dfrac{6 + 1}{2} = 3.5$; $\quad \text{Var}(X) = \dfrac{6^2 - 1}{12} = \dfrac{35}{12} \approx 2.9167$.

---

### Example 3: Normal Probabilities & Percentiles

Exam scores follow $X \sim N(70, 10^2)$ ($\mu = 70, \sigma = 10$). Find: **(a)** $P(X > 85)$, **(b)** $P(60 \le X \le 82)$, **(c)** the 95th percentile.

**Solution.**

- **(a)** $z = \dfrac{85 - 70}{10} = 1.5 \implies P(X > 85) = 1 - \Phi(1.5) = 1 - 0.93319 = 0.06681$.

- **(b)** Standardize both ends: $z_1 = \dfrac{60 - 70}{10} = -1.0$, $\; z_2 = \dfrac{82 - 70}{10} = 1.2$.

  - Using $\Phi(-1.0) = 1 - \Phi(1.0) = 1 - 0.84134 = 0.15866$:

$$P(60 \le X \le 82) = \Phi(1.2) - \Phi(-1.0) = 0.88493 - 0.15866 = 0.72627 \text{ (exact: } 0.72628\text{)}.$$

- **(c)** 95th percentile: $\Phi(z_{0.95}) = 0.95 \implies z_{0.95} \approx 1.6449$:

$$x_{0.95} = \mu + z_{0.95}\,\sigma = 70 + 1.6449(10) \approx 86.45.$$

---

### Example 4: Inverse Normal — Finding Unknown $\mu$ and $\sigma$

For a Normal distribution $X \sim N(\mu, \sigma^2)$, you are given $P(X < 40) = 0.1587$ and $P(X > 75) = 0.0668$. Find $\mu$ and $\sigma$.

**Solution.**

- Convert probabilities to $Z$-scores:

  - $P(Z < z_1) = 0.1587 \implies \Phi(-z_1) = 1 - 0.1587 = 0.8413 \implies z_1 = -1.0$.

  - $P(Z > z_2) = 0.0668 \implies \Phi(z_2) = 1 - 0.0668 = 0.9332 \implies z_2 = +1.5$.

- Set up two linear equations:

$$\mu - 1.0\,\sigma = 40 \qquad \text{and} \qquad \mu + 1.5\,\sigma = 75.$$

- Subtract the first from the second: $2.5\,\sigma = 35 \implies \sigma = 14$.

- Back-substitute: $\mu = 40 + 14 = 54$. (So $X \sim N(54, 14^2)$!)

---

### Example 5: Binomial Normal Approximation WITH Continuity Correction

Let $X \sim B(100, 0.4)$. Approximate **(a)** $P(X \le 45)$ and **(b)** $P(X = 42)$, comparing against exact Binomial values!

**Solution.**

- Check condition: $np = 40 \ge 5$ and $nq = 60 \ge 5$. Safe!

- Parameters: $\mu = np = 40$, $\;\sigma = \sqrt{100(0.4)(0.6)} = \sqrt{24} \approx 4.8990$.

- **(a) $P(X \le 45)$:** apply CC ($45 \to 45.5$):

$$z = \frac{45.5 - 40}{4.8990} \approx 1.1227 \implies P(X \le 45) \approx \Phi(1.1227) \approx 0.86922.$$

  - Compare: **Exact Binomial $= 0.86891$** (error only $0.0003$!), whereas *without* CC ($45.0$) you get $0.84628$ (error $0.0226$, **over 70× worse!**).

- **(b) $P(X = 42)$:** apply CC ($41.5$ to $42.5$):

$$z_1 = \frac{41.5 - 40}{4.8990} \approx 0.3062, \qquad z_2 = \frac{42.5 - 40}{4.8990} \approx 0.5103.$$

$$P(X = 42) \approx \Phi(0.5103) - \Phi(0.3062) \approx 0.69508 - 0.62027 = 0.07481.$$

  - Compare: **Exact Binomial $= 0.07421$** (remarkably close!).

---

### Example 6: Linear Combination of Independent Normals (Engineering Fit)

A steel shaft has diameter $X \sim N(50, 0.4^2)$ mm and an independent sleeve has inner diameter $Y \sim N(51, 0.3^2)$ mm. The shaft fits if the clearance $D = Y - X > 0$. Find **(a)** $P(\text{does not fit}) = P(D < 0)$ and **(b)** $P(D > 1.8)$.

**Solution.**

- $D = Y - X$ is Normal with:

  - $\mu_D = \mu_Y - \mu_X = 51 - 50 = 1.0$ mm.

  - $\sigma_D^2 = \sigma_Y^2 + \sigma_X^2 = (0.3)^2 + (0.4)^2 = 0.09 + 0.16 = 0.25$ (**ADD variances even though subtracting!**).

  - $\sigma_D = \sqrt{0.25} = 0.5$ mm.

- **(a)** $P(D < 0) = \Phi\!\left(\dfrac{0 - 1.0}{0.5}\right) = \Phi(-2.0) = 1 - \Phi(2.0) = 1 - 0.97725 = 0.02275$ ($2.28\%$ interference!).

- **(b)** $P(D > 1.8) = 1 - \Phi\!\left(\dfrac{1.8 - 1.0}{0.5}\right) = 1 - \Phi(1.6) = 1 - 0.94520 = 0.05480$.

---

## 6. Common Mistakes and Misconceptions

- **Confusing $N(\mu, \sigma^2)$ with $N(\mu, \sigma)$ (taking $\sqrt{\sigma}$ instead of $\sigma$!).**

  - *Fix:* In math notation $N(70, 100)$, the second slot is usually **variance** $\sigma^2 = 100 \implies \sigma = 10$. In R's `pnorm(x, mean, sd)`, the third slot is **SD** $\sigma = 10$!

- **Subtracting variances in $D = Y - X$.**

  - *Fix:* Always write $\text{Var}(Y - X) = \text{Var}(Y) + \text{Var}(X)$ for independent variables.

- **Forgetting continuity correction when approximating Binomial/Poisson by Normal.**

  - *Fix:* Remember $P(X = k) \approx 0$ without CC, which is nonsense! Always expand or shift by $\pm 0.5$.

- **Writing Uniform variance as $\frac{(b - a)^2}{6}$ or $\frac{(b + a)^2}{12}$.**

  - *Fix:* Difference squared over **12**: $\dfrac{(b - a)^2}{12}$ (always shift-invariant!).

- **Forgetting whether a $Z$-table gives $P(Z \le z)$ (cumulative) or $P(0 \le Z \le z)$ (half-bell).**

  - *Fix:* Always check the shaded diagram printed at the top of the exam's $Z$-table!

---

## 7. Exam Notes

### Memorisation Checklist

- [ ] $U(a, b)$: $f = \frac{1}{b-a}$, $F = \frac{x-a}{b-a}$, $E = \frac{a+b}{2}$, $\text{Var} = \frac{(b-a)^2}{12}$, $\gamma_1 = 0$, $\beta_2 = 1.8$.
- [ ] $N(\mu, \sigma^2)$: inflection points at $\mu \pm \sigma$ (know the $f'' = 0$ proof!), $68$-$95$-$99.7$ rule.
- [ ] Normal MGF: $M_X(t) = \exp\!\left(\mu t + \frac{1}{2}\sigma^2 t^2\right)$ (proved by completing the square!).
- [ ] Normal $\gamma_1 = 0$, $\beta_2 = 3$, $\gamma_2 = 0$.
- [ ] $Z = (X - \mu)/\sigma$; $\Phi(-z) = 1 - \Phi(z)$; critical $z$: $1.645, 1.96, 2.326, 2.576$.
- [ ] Continuity correction: $\le k \to k+0.5$, $< k \to k-0.5$, $\ge k \to k-0.5$, $> k \to k+0.5$, $= k \to [k-0.5, k+0.5]$.
- [ ] Independent Normals: $\sum a_i X_i \sim N(\sum a_i\mu_i, \sum a_i^2\sigma_i^2)$.

### Likely Exam Questions and Short Answers

- **Q: Prove that the points of inflection of the Normal curve $N(\mu, \sigma^2)$ occur at $x = \mu \pm \sigma$.**

  - **A:** $f'(x) = -\frac{x-\mu}{\sigma^2}f(x)$, and differentiating again gives $f''(x) = \frac{(x-\mu)^2 - \sigma^2}{\sigma^4}f(x)$. Since $f(x) > 0$, $f''(x) = 0 \iff (x - \mu)^2 = \sigma^2 \iff x = \mu \pm \sigma$ (with sign change from negative to positive outside this interval).

- **Q: Derive the MGF of $X \sim N(\mu, \sigma^2)$.**

  - **A:** For $Z \sim N(0, 1)$, complete the square $z^2 - 2tz = (z - t)^2 - t^2$ to pull out $e^{t^2/2}$; the remaining integral is the total area ($= 1$) of $N(t, 1)$, so $M_Z(t) = e^{t^2/2}$. For $X = \mu + \sigma Z$, $M_X(t) = e^{\mu t}M_Z(\sigma t) = \exp(\mu t + \frac{1}{2}\sigma^2 t^2)$.

- **Q: In R, what is wrong with calling `pnorm(85, 70, 100)` for $X \sim N(70, 100)$?**

  - **A:** R's third argument is standard deviation $\sigma$, not variance $\sigma^2$. For $N(70, 100)$, $\sigma = \sqrt{100} = 10$, so use `pnorm(85, mean = 70, sd = 10)`.

- **Q: State the continuity correction for $P(10 < X \le 20)$ when approximating a discrete RV by a Normal.**

  - **A:** Rewrite $10 < X \le 20$ as $11 \le X \le 20$; applying CC gives $P(10.5 \le Y \le 20.5)$.
