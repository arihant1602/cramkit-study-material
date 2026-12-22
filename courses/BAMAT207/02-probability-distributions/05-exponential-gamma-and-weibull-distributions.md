---
title: "Exponential, Gamma, and Weibull Distributions"
summary: "Exponential, Gamma (including Erlang), and Weibull distributions for waiting times and reliability engineering, covering parameterization warnings, full derivations, memorylessness, hazard rates and bathtub curve, plots, R commands, worked numericals, and a master continuous comparison table."
---

## 1. Plain-Language Intuition

- **Exponential $\text{Exp}(\lambda)$:** Wait time until the **1st** random event in a Poisson process (constant failure rate—things fail purely by chance, never "age").

- **Gamma $\Gamma(\alpha, \lambda)$ / Erlang($k, \lambda$):** Wait time until the **$\alpha$-th** (or $k$-th) event in a Poisson process (sum of $k$ independent Exponential stages).

- **Weibull($k, \eta$):** Flexible lifetime model that **allows aging**—failure rate can **decrease** (early defects), stay **constant** (Exponential!), or **increase** (wear-out).

---

## 2. The Exponential Distribution

### 2.1 Parameterization Warning (Read First!)

> [!WARNING]
> **Rate $\lambda$ vs. Scale $\beta = 1/\lambda$ convention:**
>
> - **Rate parameterization** (standard in VIT courses & **R's `dexp(x, rate = lambda)`**): $f(x) = \lambda e^{-\lambda x}$, with **mean $= 1/\lambda$**.
>
> - **Scale parameterization** (used in some engineering texts): $f(x) = \frac{1}{\beta} e^{-x/\beta}$, with **mean $= \beta$**.
>
> Always check whether the given parameter is a **rate** (events per hour, e.g. $\lambda = 0.2$/hr) or a **mean lifetime** (hours per event, e.g. $\beta = 5$ hr $\implies \lambda = 1/5 = 0.2$).

---

### 2.2 Derivation from the Poisson Process, PDF, and CDF

In a homogeneous Poisson process with rate $\lambda > 0$, let $T$ be the continuous waiting time until the **first** event:

- **Survival function:** The first event happens *after* time $t$ if and only if **zero** events occur in $[0, t]$ (where count $\sim \text{Poisson}(\lambda t)$):

$$R(t) = P(T > t) = P(N(t) = 0) = \frac{e^{-\lambda t}(\lambda t)^0}{0!} = e^{-\lambda t}, \qquad t \ge 0.$$

- **CDF:**

$$F_T(t) = P(T \le t) = \begin{cases} 0, & t < 0, \\ 1 - e^{-\lambda t}, & t \ge 0. \end{cases}$$

- **PDF** (differentiate $F_T(t)$):

$$f_T(t) = \begin{cases} \lambda e^{-\lambda t}, & t \ge 0, \\ 0, & t < 0. \end{cases}$$

- **Median:** Solve $1 - e^{-\lambda m} = 0.5 \implies m = \dfrac{\ln 2}{\lambda} \approx \dfrac{0.6931}{\lambda}$ (smaller than the mean $1/\lambda$ because of right skew!).

---

### 2.3 MGF, Mean, Variance, and Shape (Full Derivations)

- **MGF:**

$$M_T(t) = \int_{0}^{\infty} e^{tx}\,\lambda e^{-\lambda x}\,dx = \lambda \int_{0}^{\infty} e^{-(\lambda - t)x}\,dx = \frac{\lambda}{\lambda - t}, \qquad t < \lambda.$$

- **Series expansion** (gives *every* raw moment at once!):

$$M_T(t) = \frac{1}{1 - t/\lambda} = \sum_{r=0}^{\infty} \frac{t^r}{\lambda^r} = \sum_{r=0}^{\infty} \left(\frac{r!}{\lambda^r}\right)\frac{t^r}{r!} \implies E[T^r] = \frac{r!}{\lambda^r}.$$

- **Mean, variance, and SD:**

  - $E[T] = \dfrac{1!}{\lambda} = \dfrac{1}{\lambda}$.

  - $E[T^2] = \dfrac{2!}{\lambda^2} = \dfrac{2}{\lambda^2}$.

  - $\text{Var}(T) = \dfrac{2}{\lambda^2} - \dfrac{1}{\lambda^2} = \dfrac{1}{\lambda^2}$, $\quad \sigma = \dfrac{1}{\lambda}$ (**Mean = SD!**).

- **Skewness and kurtosis:**

  - $\gamma_1 = 2$ (strongly right-skewed; mode $= 0$).

  - $\beta_2 = 9$ (excess kurtosis $\gamma_2 = 6$, strongly leptokurtic).

---

### 2.4 Memoryless Property (Complete Proof)

**Statement:** For any real $s \ge 0$ and $t \ge 0$:

$$P(T > s + t \mid T > s) = P(T > t).$$

**Proof:** Since $\{T > s + t\} \subseteq \{T > s\}$:

$$P(T > s + t \mid T > s) = \frac{P(T > s + t)}{P(T > s)} = \frac{e^{-\lambda(s + t)}}{e^{-\lambda s}} = \frac{e^{-\lambda s}\,e^{-\lambda t}}{e^{-\lambda s}} = e^{-\lambda t} = P(T > t). \qquad \blacksquare$$

- **Reliability meaning:** A component that has already survived $s$ hours is statistically "as good as new"—Exponential is the **only** continuous distribution with this property!

- **Minimum property (bonus!):** If $T_1, \ldots, T_n$ are independent with $T_i \sim \text{Exp}(\lambda_i)$, then $\min(T_1, \ldots, T_n) \sim \text{Exp}(\lambda_1 + \cdots + \lambda_n)$ (series system fails when the *first* component fails!).

---

### 2.5 Reliability Function and Hazard Rate

For any continuous lifetime $T \ge 0$:

- **Reliability (survival) function:** $R(t) = P(T > t) = 1 - F(t)$.

- **Hazard (instantaneous failure) rate:**

$$h(t) = \lim_{\Delta t \to 0^+} \frac{P(t < T \le t + \Delta t \mid T > t)}{\Delta t} = \frac{f(t)}{R(t)} = -\frac{d}{dt}\ln R(t).$$

- **For Exponential($\lambda$):**

$$h(t) = \frac{\lambda e^{-\lambda t}}{e^{-\lambda t}} = \lambda \qquad (\text{constant — no aging!}).$$

---

## 3. The Gamma (and Erlang) Distribution

### 3.1 The Gamma Function and Key Properties

For any real $\alpha > 0$, the **Gamma function** is defined by:

$$\Gamma(\alpha) = \int_{0}^{\infty} u^{\alpha - 1} e^{-u}\,du.$$

**Four must-know properties:**

- **Recurrence (integration by parts):** $\Gamma(\alpha + 1) = \alpha\,\Gamma(\alpha)$.

- **Factorial generalization:** For positive integer $n$, $\Gamma(n) = (n - 1)!$ (and $\Gamma(1) = 1$).

- **Half-integer value:** $\Gamma\!\left(\tfrac{1}{2}\right) = \sqrt{\pi}$ (from the Gaussian integral; hence $\Gamma\!\left(\tfrac{3}{2}\right) = \tfrac{1}{2}\sqrt{\pi}$).

- **Standard integral shortcut:** For $\lambda > 0$, substituting $u = \lambda x$ gives:

$$\int_{0}^{\infty} x^{\alpha - 1} e^{-\lambda x}\,dx = \frac{\Gamma(\alpha)}{\lambda^{\alpha}}.$$

---

### 3.2 Gamma PDF, Mean, Variance, MGF, and Additivity

Let $X \sim \text{Gamma}(\alpha, \lambda)$ with **shape** $\alpha > 0$ and **rate** $\lambda > 0$:

$$f_X(x) = \frac{\lambda^{\alpha}}{\Gamma(\alpha)}\,x^{\alpha - 1} e^{-\lambda x}, \qquad x > 0$$

(and $0$ for $x \le 0$). *(Note: In the scale parameterization $\theta = 1/\lambda$, replace $\lambda$ by $1/\theta$.)*

- **Normalization check:** $\dfrac{\lambda^{\alpha}}{\Gamma(\alpha)} \cdot \dfrac{\Gamma(\alpha)}{\lambda^{\alpha}} = 1$. $\checkmark$

- **MGF derivation:**

$$M_X(t) = \frac{\lambda^{\alpha}}{\Gamma(\alpha)} \int_{0}^{\infty} x^{\alpha - 1} e^{-(\lambda - t)x}\,dx = \frac{\lambda^{\alpha}}{\Gamma(\alpha)} \cdot \frac{\Gamma(\alpha)}{(\lambda - t)^{\alpha}} = \left(\frac{\lambda}{\lambda - t}\right)^{\alpha}, \qquad t < \lambda.$$

- **Mean, variance, and shape:**

  - $E[X] = M_X'(0) = \dfrac{\alpha}{\lambda}$. *(Direct check: $\frac{\lambda^\alpha}{\Gamma(\alpha)}\frac{\Gamma(\alpha+1)}{\lambda^{\alpha+1}} = \frac{\alpha}{\lambda}$.)*

  - $E[X^2] = M_X''(0) = \dfrac{\alpha(\alpha + 1)}{\lambda^2}$.

  - $\text{Var}(X) = \dfrac{\alpha(\alpha + 1)}{\lambda^2} - \dfrac{\alpha^2}{\lambda^2} = \dfrac{\alpha}{\lambda^2}$, $\quad \sigma = \dfrac{\sqrt{\alpha}}{\lambda}$.

  - **Skewness:** $\gamma_1 = \dfrac{2}{\sqrt{\alpha}}$ (right-skewed; approaches Normal as $\alpha \to \infty$).

  - **Excess kurtosis:** $\gamma_2 = \dfrac{6}{\alpha}$ ($\beta_2 = 3 + \dfrac{6}{\alpha}$).

  - **Mode:** $x^* = \dfrac{\alpha - 1}{\lambda}$ for $\alpha \ge 1$ (and $0$ for $0 < \alpha < 1$).

- **Additive property (same rate $\lambda$):** If $X_1 \sim \Gamma(\alpha_1, \lambda)$ and $X_2 \sim \Gamma(\alpha_2, \lambda)$ are **independent**, then:

$$X_1 + X_2 \sim \Gamma(\alpha_1 + \alpha_2,\; \lambda).$$

  - *Proof:* $M_{X_1+X_2}(t) = \left(\frac{\lambda}{\lambda - t}\right)^{\alpha_1}\left(\frac{\lambda}{\lambda - t}\right)^{\alpha_2} = \left(\frac{\lambda}{\lambda - t}\right)^{\alpha_1 + \alpha_2}$. $\blacksquare$

---

### 3.3 Key Special Cases of Gamma (Exam Favorites!)

- **Exponential ($\alpha = 1$):** $\Gamma(1, \lambda) = \text{Exp}(\lambda)$.

- **Erlang ($\alpha = k \in \mathbb{Z}^+$):** Sum of $k$ i.i.d. $\text{Exp}(\lambda)$ wait times—models the time until the **$k$-th event** in a Poisson($\lambda$) process!

  - **Exact Erlang–Poisson link** (saves massive integration by parts!):

$$P(T_k > t) = P(\text{fewer than } k \text{ events in } [0, t]) = \sum_{j=0}^{k - 1} \frac{e^{-\lambda t}(\lambda t)^j}{j!}.$$

- **Chi-square ($\alpha = \nu/2,\; \lambda = 1/2$):** $\Gamma(\nu/2,\; 1/2) = \chi^2_{\nu}$! (Immediately gives $E[\chi^2_\nu] = \frac{\nu/2}{1/2} = \nu$ and $\text{Var}(\chi^2_\nu) = \frac{\nu/2}{1/4} = 2\nu$!)

---

## 4. The Weibull Distribution

### 4.1 Parameterization Warning (Important for VIT Lab!)

> [!WARNING]
> **Two common Weibull notations:**
>
> - **Standard / R notation (shape $k > 0$, scale $\eta > 0$):**
>
>   $$f(x) = \frac{k}{\eta}\left(\frac{x}{\eta}\right)^{k - 1} e^{-(x/\eta)^k}, \qquad F(x) = 1 - e^{-(x/\eta)^k}, \qquad x > 0.$$
>
> - **Course lab note notation (parameters $\alpha, \beta > 0$):**
>
>   $$f(x) = \alpha \beta x^{\beta - 1} e^{-\alpha x^{\beta}}, \qquad F(x) = 1 - e^{-\alpha x^{\beta}}, \qquad x > 0.$$
>
> **Exact conversion:** $\beta = k$ (shape) and $\alpha = \eta^{-k} \iff \eta = \alpha^{-1/\beta}$ (scale). In **R**, always pass `shape = beta` and `scale = (1 / alpha)^(1 / beta)`!

---

### 4.2 Reliability, Hazard Rate, and the Bathtub Curve

Using standard shape $k > 0$ and scale $\eta > 0$ (for $x > 0$):

- **Reliability function:** $R(x) = P(X > x) = \exp\!\left[-\left(\dfrac{x}{\eta}\right)^k\right]$.

  - Note $R(\eta) = e^{-1} \approx 0.3679$ (**63.2% have failed by characteristic life $\eta$**, regardless of $k$!).

- **Hazard rate:**

$$h(x) = \frac{f(x)}{R(x)} = \frac{k}{\eta}\left(\frac{x}{\eta}\right)^{k - 1}.$$

- **Bathtub-curve behavior controlled by shape $k$:**

| Shape $k$ | Hazard Rate $h(x)$ | Bathtub Stage | Special Case / Example |
| :--- | :--- | :--- | :--- |
| **$0 < k < 1$** | **Decreasing** | **Infant mortality** | Early manufacturing defects burn out |
| **$k = 1$** | **Constant** ($1/\eta$) | **Useful life** | **Exponential($\lambda = 1/\eta$)** (random failures) |
| **$k > 1$** | **Increasing** | **Wear-out** | Fatigue, corrosion ($k = 2$: **Rayleigh**, linear $h(x)$) |

- **Mean, variance, median, and $B_p$ life:**

  - $E[X] = \eta\,\Gamma\!\left(1 + \dfrac{1}{k}\right)$.

  - $\text{Var}(X) = \eta^2\left[\Gamma\!\left(1 + \dfrac{2}{k}\right) - \left\{\Gamma\!\left(1 + \dfrac{1}{k}\right)\right\}^2\right]$.

  - **Quantile ($p$-th fraction failed, e.g. $B_{10}$ life at $p = 0.10$):**

$$x_p = \eta\left[-\ln(1 - p)\right]^{1/k} \qquad \left(\text{Median: } x_{0.5} = \eta(\ln 2)^{1/k}\right).$$

  - **Mode (for $k > 1$):** $\eta\left(\dfrac{k - 1}{k}\right)^{1/k}$ (and $0$ for $k \le 1$).

- **Visualizing Weibull PDFs** (fixed scale $\eta = 1$, varying shape $k = 1, 2, 3$):

```plot
x: 0.01, 3.5
y: 0, 1.3
y = exp(-x)
y = 2*x*exp(-x*x)
y = 3*x*x*exp(-x*x*x)
```

---

## 5. R Lab Tie-In

| Distribution | R Functions | Parameters |
| :--- | :--- | :--- |
| **Exponential** | `dexp`, `pexp`, `qexp`, `rexp` | `rate = lambda` (default `1`) |
| **Gamma** | `dgamma`, `pgamma`, `qgamma`, `rgamma` | `shape = alpha`, `rate = lambda` (or `scale = 1/lambda`) |
| **Weibull** | `dweibull`, `pweibull`, `qweibull`, `rweibull` | `shape = k`, `scale = eta` |

---

## 6. Fully Worked Examples

### Example 1: Exponential — Server Inter-Arrival Times

Requests arrive at rate $\lambda = 0.2$ per minute (mean $= 5$ min). Find: **(a)** $P(X \le 3)$, **(b)** $P(X > 8)$, **(c)** $P(X > 12 \mid X > 4)$, **(d)** the median wait time.

**Solution.**

- **(a)** $P(X \le 3) = 1 - e^{-0.2(3)} = 1 - e^{-0.6} \approx 1 - 0.54881 = 0.45119$.

- **(b)** $P(X > 8) = e^{-0.2(8)} = e^{-1.6} \approx 0.20190$.

- **(c)** By **memorylessness**: $P(X > 12 \mid X > 4) = P(X > 8) = e^{-1.6} \approx 0.20190$.

- **(d)** Median: $m = \dfrac{\ln 2}{0.2} \approx \dfrac{0.69315}{0.2} \approx 3.4657$ minutes (notice $m < \mu = 5$!).

---

### Example 2: Erlang / Gamma — Multi-Stage System Lifetime

A system runs through $3$ sequential independent components, each having lifetime $\text{Exp}(\lambda = 0.5\text{/hr})$ (when one fails, the next takes over automatically). Let $T = T_1 + T_2 + T_3$ be total lifetime.

Find: **(a)** distribution, mean, variance, SD, skewness, and excess kurtosis of $T$, **(b)** $P(T > 4)$ and $P(T \le 4)$.

**Solution.**

- **(a)** $T \sim \text{Erlang}(k = 3, \lambda = 0.5) = \Gamma(\alpha = 3, \lambda = 0.5)$:

  - Mean: $E[T] = \dfrac{3}{0.5} = 6$ hours.

  - Variance: $\text{Var}(T) = \dfrac{3}{(0.5)^2} = 12$; $\quad \sigma = \sqrt{12} \approx 3.4641$ hours.

  - Skewness: $\gamma_1 = \dfrac{2}{\sqrt{3}} \approx +1.1547$; $\quad$ excess kurtosis: $\gamma_2 = \dfrac{6}{3} = 2$.

- **(b)** Use the **Erlang–Poisson link** with $\lambda t = 0.5 \times 4 = 2$:

$$P(T > 4) = \sum_{j=0}^{2} \frac{e^{-2} 2^j}{j!} = e^{-2}(1 + 2 + 2) = 5\,e^{-2} \approx 0.67668.$$

$$P(T \le 4) = 1 - 0.67668 = 0.32332.$$

---

### Example 3: Weibull — Bearing Wear-Out Reliability

A bearing's lifetime $T$ (hours) follows a Weibull distribution with shape $k = 2$ and scale $\eta = 1000$ hours *(equivalently $\beta = 2, \alpha = 10^{-6}$ in lab notation)*.

Find: **(a)** $R(500)$ and $F(500)$, **(b)** hazard rates $h(500)$ and $h(1500)$, **(c)** mean, variance, and SD, **(d)** median and $B_{10}$ life, **(e)** show it is **not** memoryless via $P(T > 1500 \mid T > 500)$.

**Solution.**

- **(a)** $R(500) = e^{-(500/1000)^2} = e^{-0.25} \approx 0.77880$; $\quad F(500) = 1 - 0.77880 = 0.22120$.

- **(b)** $h(t) = \dfrac{2}{1000}\left(\dfrac{t}{1000}\right) = 2 \times 10^{-6}\,t$:

  - $h(500) = 0.001$ failures/hr; $\quad h(1500) = 0.003$ failures/hr (tripled—classic wear-out!).

- **(c)** Using $\Gamma(1.5) = \frac{1}{2}\sqrt{\pi}$ and $\Gamma(2) = 1! = 1$:

  - $E[T] = 1000\,\Gamma(1.5) = 500\sqrt{\pi} \approx 886.23$ hours.

  - $\text{Var}(T) = 1000^2\left[\Gamma(2) - \Gamma(1.5)^2\right] = 10^6\left(1 - \dfrac{\pi}{4}\right) \approx 214{,}601.84$; $\quad \sigma \approx 463.25$ hours.

- **(d)** Quantiles:

  - Median: $x_{0.5} = 1000\sqrt{\ln 2} \approx 832.55$ hours.

  - $B_{10}$ life ($p = 0.10$): $x_{0.10} = 1000\sqrt{-\ln 0.90} \approx 324.59$ hours.

- **(e)** Memorylessness check:

$$P(T > 1500 \mid T > 500) = \frac{R(1500)}{R(500)} = \frac{e^{-2.25}}{e^{-0.25}} = e^{-2} \approx 0.13534.$$

  - Compare to a brand-new bearing surviving $1000$ hours: $R(1000) = e^{-1} \approx 0.36788$.

  - Since $0.13534 < 0.36788$, a 500-hour-old bearing is **far more likely to fail**—proving Weibull($k = 2$) wears out and is NOT memoryless!

---

## 7. Master Comparison Table: Continuous Distributions

| Distribution | Support | PDF $f(x)$ | Mean | Variance | MGF $M(t)$ |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Uniform($a, b$)** | $[a, b]$ | $\frac{1}{b - a}$ | $\frac{a + b}{2}$ | $\frac{(b - a)^2}{12}$ | $\frac{e^{tb} - e^{ta}}{t(b - a)}$ |
| **Normal($\mu, \sigma^2$)** | $(-\infty, \infty)$ | $\frac{1}{\sigma\sqrt{2\pi}} e^{-(x-\mu)^2/(2\sigma^2)}$ | $\mu$ | $\sigma^2$ | $e^{\mu t + \sigma^2 t^2/2}$ |
| **Exp($\lambda$ rate)** | $[0, \infty)$ | $\lambda e^{-\lambda x}$ | $\frac{1}{\lambda}$ | $\frac{1}{\lambda^2}$ | $\frac{\lambda}{\lambda - t}$ ($t < \lambda$) |
| **Gamma($\alpha, \lambda$ rate)** | $(0, \infty)$ | $\frac{\lambda^\alpha}{\Gamma(\alpha)} x^{\alpha - 1} e^{-\lambda x}$ | $\frac{\alpha}{\lambda}$ | $\frac{\alpha}{\lambda^2}$ | $\left(\frac{\lambda}{\lambda - t}\right)^\alpha$ ($t < \lambda$) |
| **Weibull($k, \eta$ scale)** | $(0, \infty)$ | $\frac{k}{\eta}\left(\frac{x}{\eta}\right)^{k-1} e^{-(x/\eta)^k}$ | $\eta\,\Gamma\!\left(1 + \frac{1}{k}\right)$ | $\eta^2\!\left[\Gamma\!\left(1+\frac{2}{k}\right) - \Gamma^2\!\left(1+\frac{1}{k}\right)\right]$ | No simple form ($k \ne 1$) |

---

## 8. Common Mistakes and Misconceptions

- **Plugging mean lifetime $\beta = 5$ directly as `lambda` into $f(x) = \lambda e^{-\lambda x}$.**

  - *Fix:* If mean lifetime is $5$ hours, the **rate** is $\lambda = 1/5 = 0.2$ per hour!

- **Assuming Exponential is $\text{Var} = \lambda$ like Poisson.**

  - *Fix:* Poisson has mean = var = $\lambda$; Exponential has mean = **SD** = $1/\lambda$, so var $= 1/\lambda^2$!

- **Writing $\Gamma(n) = n!$ instead of $(n - 1)!$.**

  - *Fix:* Anchor on $\Gamma(1) = 0! = 1$, $\Gamma(2) = 1! = 1$, $\Gamma(3) = 2! = 2$.

- **Passing $\alpha$ as `scale` in R's `pweibull()` when using lab formula $F(x) = 1 - e^{-\alpha x^\beta}$.**

  - *Fix:* `scale = (1 / alpha)^(1 / beta)` and `shape = beta`!

- **Assuming Weibull is memoryless.**

  - *Fix:* Only $k = 1$ (Exponential) is memoryless!

---

## 9. Exam Notes

### Memorisation Checklist

- [ ] $\text{Exp}(\lambda)$: $f = \lambda e^{-\lambda x}$, $R(t) = e^{-\lambda t}$, $E = 1/\lambda$, $\text{Var} = 1/\lambda^2$, $M(t) = \lambda/(\lambda - t)$, constant $h(t) = \lambda$, memoryless proof!
- [ ] Gamma function: $\Gamma(\alpha + 1) = \alpha\Gamma(\alpha)$, $\Gamma(n) = (n - 1)!$, $\Gamma(1/2) = \sqrt{\pi}$.
- [ ] $\Gamma(\alpha, \lambda)$: $E = \alpha/\lambda$, $\text{Var} = \alpha/\lambda^2$, $M(t) = (\lambda/(\lambda-t))^\alpha$, additivity (same $\lambda$).
- [ ] Special cases: $\Gamma(1, \lambda) = \text{Exp}(\lambda)$; $\Gamma(k, \lambda) = \text{Erlang}(k, \lambda)$ (Poisson link!); $\Gamma(\nu/2, 1/2) = \chi^2_\nu$.
- [ ] Weibull($k, \eta$): $R(x) = e^{-(x/\eta)^k}$, $h(x) = \frac{k}{\eta}(x/\eta)^{k-1}$, bathtub regimes ($k<1, k=1, k>1$), $\alpha = \eta^{-k}$ conversion!

### Likely Exam Questions and Short Answers

- **Q: Prove the memoryless property of the Exponential distribution.**

  - **A:** $P(T > t) = e^{-\lambda t}$. Thus $P(T > s + t \mid T > s) = \dfrac{P(T > s + t)}{P(T > s)} = \dfrac{e^{-\lambda(s+t)}}{e^{-\lambda s}} = e^{-\lambda t} = P(T > t)$.

- **Q: How is the Gamma distribution connected to Exponential and Chi-square?**

  - **A:** $\Gamma(1, \lambda) = \text{Exp}(\lambda)$; the sum of $k$ i.i.d. $\text{Exp}(\lambda)$ variables is $\Gamma(k, \lambda)$ (Erlang); and $\Gamma(\nu/2, 1/2) = \chi^2_\nu$.

- **Q: Interpret the Weibull shape parameter $k$ in terms of the hazard rate $h(x)$.**

  - **A:** $h(x) = \frac{k}{\eta}(x/\eta)^{k-1}$. Thus $k < 1$ gives a decreasing hazard rate (infant mortality), $k = 1$ gives a constant rate (Exponential, random failures), and $k > 1$ gives an increasing rate (wear-out).

- **Q: Convert the lab Weibull formula $F(x) = 1 - e^{-0.000004\,x^2}$ to R's `shape` and `scale` parameters.**

  - **A:** `shape` $= \beta = 2$, and `scale` $= (1/\alpha)^{1/\beta} = (1 / 0.000004)^{1/2} = \sqrt{250000} = 500$.
