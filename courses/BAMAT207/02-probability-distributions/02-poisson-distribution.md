---
title: "Poisson Distribution"
summary: "Poisson process intuition and axioms, limiting derivation from the Binomial distribution, proofs of mean, variance, skewness, kurtosis, MGF, recurrence, mode, additivity, fitting a Poisson model to observed frequencies, and R commands."
---

## 1. Plain-Language Intuition

- A **Poisson random variable** $X \sim \text{Poisson}(\lambda)$ counts how many rare, random events occur inside a **fixed interval** of time, distance, area, or volume.

- **Classic examples:** server requests per minute, typos per page, radioactive decays per second, emergency arrivals per hour, or flaws per meter of fiber cable.

- **Single parameter $\lambda > 0$:** the average (expected) number of events in that fixed interval. If the interval doubles in length, $\lambda$ doubles!

---

## 2. Poisson Process Axioms

A stream of events occurring over continuous time (or space) forms a **homogeneous Poisson process** with constant rate $r > 0$ per unit interval if three conditions hold:

- **Stationarity (constant rate):** In any tiny interval of length $\Delta t$, the probability of **exactly one** event is $r\,\Delta t + o(\Delta t)$ (proportional to interval length).

- **Orderliness (no simultaneous events):** The probability of **two or more** events in the same tiny interval $\Delta t$ is negligible: $o(\Delta t)$ (where $\lim_{\Delta t \to 0} \frac{o(\Delta t)}{\Delta t} = 0$).

- **Independent increments:** Counts of events in **non-overlapping** intervals are mutually independent.

Over any fixed interval of length $t$, the total count $X(t)$ follows $\text{Poisson}(\lambda)$ with **$\lambda = rt$**.

---

## 3. Limiting Derivation from the Binomial Distribution

Slice a fixed interval with average count $\lambda$ into $n$ tiny equal sub-intervals. Each sub-interval has success probability $p = \dfrac{\lambda}{n}$, so $np = \lambda$ stays constant as $n \to \infty$ and $p \to 0$:

$$P(X = k) = \lim_{\substack{n \to \infty,\; p \to 0 \\ np = \lambda}} \binom{n}{k} p^k (1 - p)^{n - k}.$$

- **Step 1 (substitute $p = \lambda / n$ and expand $\binom{n}{k}$):**

$$\frac{n(n - 1)(n - 2)\cdots(n - k + 1)}{k!} \left(\frac{\lambda}{n}\right)^k \left(1 - \frac{\lambda}{n}\right)^{n - k}.$$

- **Step 2 (group the $k$ factors of $n$ with the numerator and split the last power):**

$$= \frac{\lambda^k}{k!} \cdot \underbrace{\left[\frac{n}{n}\cdot\frac{n - 1}{n}\cdot\frac{n - 2}{n}\cdots\frac{n - k + 1}{n}\right]}_{\text{product of } k \text{ ratios}} \cdot \left(1 - \frac{\lambda}{n}\right)^n \cdot \left(1 - \frac{\lambda}{n}\right)^{-k}.$$

- **Step 3 (take the limit as $n \to \infty$ for fixed $k$):**

  - Each ratio $\dfrac{n - j}{n} = 1 - \dfrac{j}{n} \to 1$, so the product of $k$ ratios $\to 1^k = 1$.

  - By the standard exponential limit, $\left(1 - \dfrac{\lambda}{n}\right)^n \to e^{-\lambda}$.

  - For fixed $k$, $\left(1 - \dfrac{\lambda}{n}\right)^{-k} \to 1^{-k} = 1$.

- **Result (Poisson PMF):**

$$p_X(k) = P(X = k) = \frac{e^{-\lambda} \lambda^k}{k!}, \qquad k = 0, 1, 2, \ldots, \qquad \lambda > 0.$$

- **Normalization check (Maclaurin series for $e^{\lambda}$):**

$$\sum_{k=0}^{\infty} \frac{e^{-\lambda}\lambda^k}{k!} = e^{-\lambda} \sum_{k=0}^{\infty} \frac{\lambda^k}{k!} = e^{-\lambda} e^{\lambda} = 1. \qquad \checkmark$$

---

## 4. Mean, Variance, MGF, Skewness, and Kurtosis (Full Proofs)

### 4.1 Direct Proofs of Mean and Variance

- **Mean $E[X]$:** The $k = 0$ term vanishes, so shift the index $j = k - 1$:

$$\begin{aligned} E[X] &= \sum_{k=1}^{\infty} k \cdot \frac{e^{-\lambda}\lambda^k}{k!} = \sum_{k=1}^{\infty} \frac{e^{-\lambda}\lambda^k}{(k - 1)!} \\ &= \lambda e^{-\lambda} \sum_{k=1}^{\infty} \frac{\lambda^{k - 1}}{(k - 1)!} = \lambda e^{-\lambda} \sum_{j=0}^{\infty} \frac{\lambda^j}{j!} = \lambda e^{-\lambda} e^{\lambda} = \lambda. \end{aligned}$$

- **Factorial moment $E[X(X - 1)]$:** The $k = 0$ and $k = 1$ terms vanish; shift $j = k - 2$:

$$\begin{aligned} E[X(X - 1)] &= \sum_{k=2}^{\infty} k(k - 1)\frac{e^{-\lambda}\lambda^k}{k!} = \lambda^2 e^{-\lambda} \sum_{k=2}^{\infty} \frac{\lambda^{k - 2}}{(k - 2)!} \\ &= \lambda^2 e^{-\lambda} \sum_{j=0}^{\infty} \frac{\lambda^j}{j!} = \lambda^2 e^{-\lambda} e^{\lambda} = \lambda^2. \end{aligned}$$

- **Second raw moment:** $E[X^2] = E[X(X - 1)] + E[X] = \lambda^2 + \lambda$.

- **Variance and SD:**

$$\text{Var}(X) = E[X^2] - (E[X])^2 = (\lambda^2 + \lambda) - \lambda^2 = \lambda, \qquad \sigma = \sqrt{\lambda}.$$

> [!IMPORTANT]
> **Signature property of Poisson:** **Mean = Variance = $\lambda$!** (Equivalently, $\text{Var}(X) / E[X] = 1$, called *equidispersion*. If real count data has variance much larger than its mean—*overdispersion*—Negative Binomial often fits better!)

---

### 4.2 MGF Derivation

$$M_X(t) = E[e^{tX}] = \sum_{k=0}^{\infty} e^{tk}\frac{e^{-\lambda}\lambda^k}{k!} = e^{-\lambda} \sum_{k=0}^{\infty} \frac{(\lambda e^t)^k}{k!} = e^{-\lambda} e^{\lambda e^t} = \exp\!\left[\lambda(e^t - 1)\right], \qquad t \in \mathbb{R}.$$

- **Verify mean and variance via derivatives:**

  - $M_X'(t) = \lambda e^t M_X(t) \implies E[X] = M_X'(0) = \lambda(1)(1) = \lambda$.

  - $M_X''(t) = \lambda e^t M_X(t) + (\lambda e^t)^2 M_X(t) \implies E[X^2] = M_X''(0) = \lambda + \lambda^2$.

  - $\text{Var}(X) = (\lambda + \lambda^2) - \lambda^2 = \lambda$. $\checkmark$

- **Cumulant shortcut** (fastest way to get $\mu_3$ and $\mu_4$!):

  - $K_X(t) = \ln M_X(t) = \lambda(e^t - 1) = \lambda\left(t + \dfrac{t^2}{2!} + \dfrac{t^3}{3!} + \dfrac{t^4}{4!} + \cdots\right)$.

  - Every single cumulant equals $\lambda$: $\kappa_1 = \kappa_2 = \kappa_3 = \kappa_4 = \lambda$!

- **Central moments, skewness, and kurtosis:**

  - $\mu_2 = \kappa_2 = \lambda$, $\quad \mu_3 = \kappa_3 = \lambda$, $\quad \mu_4 = \kappa_4 + 3\kappa_2^2 = \lambda + 3\lambda^2$.

  - **Skewness:** $\gamma_1 = \dfrac{\mu_3}{\sigma^3} = \dfrac{\lambda}{\lambda^{3/2}} = \dfrac{1}{\sqrt{\lambda}}$ (always right-skewed, approaching $0$ as $\lambda \to \infty$).

  - **Kurtosis:** $\beta_2 = 3 + \dfrac{1}{\lambda}$, so excess kurtosis $\gamma_2 = \dfrac{1}{\lambda}$ (always leptokurtic, approaching mesokurtic $3$ as $\lambda \to \infty$).

---

## 5. Recurrence, Mode, Additivity, and Approximation Rules

### 5.1 Recurrence Relation and Mode

- **Recurrence:** Start with $P(X = 0) = e^{-\lambda}$, then:

$$\frac{P(X = k + 1)}{P(X = k)} = \frac{\lambda}{k + 1} \implies P(X = k + 1) = \frac{\lambda}{k + 1}\,P(X = k).$$

- **Mode:** Ratio $\ge 1 \iff \lambda \ge k + 1 \iff k \le \lambda - 1$:

  - If $\lambda$ is **NOT an integer**: unique mode at $\lfloor \lambda \rfloor$.

  - If $\lambda$ **IS an integer**: **bimodal** with equal peaks at **$\lambda - 1$ and $\lambda$**!

---

### 5.2 Additive Property and Conditional Splitting

- **Additivity:** If $X_1 \sim \text{Poisson}(\lambda_1)$ and $X_2 \sim \text{Poisson}(\lambda_2)$ are **independent**, then:

$$X_1 + X_2 \sim \text{Poisson}(\lambda_1 + \lambda_2).$$

  - *Proof (MGF):* $M_{X_1 + X_2}(t) = e^{\lambda_1(e^t - 1)} e^{\lambda_2(e^t - 1)} = e^{(\lambda_1 + \lambda_2)(e^t - 1)}$. $\blacksquare$

- **Conditional Binomial property:** Given their total $X_1 + X_2 = n$:

$$X_1 \mid (X_1 + X_2 = n) \sim \text{Binomial}\!\left(n,\; \frac{\lambda_1}{\lambda_1 + \lambda_2}\right).$$

  - *Quick proof:* $P(X_1 = k \mid X_1 + X_2 = n) = \dfrac{\frac{e^{-\lambda_1}\lambda_1^k}{k!}\cdot\frac{e^{-\lambda_2}\lambda_2^{n-k}}{(n-k)!}}{\frac{e^{-(\lambda_1+\lambda_2)}(\lambda_1+\lambda_2)^n}{n!}} = \binom{n}{k}\left(\frac{\lambda_1}{\lambda_1+\lambda_2}\right)^k\left(\frac{\lambda_2}{\lambda_1+\lambda_2}\right)^{n-k}$. $\blacksquare$

---

### 5.3 Poisson Approximation to Binomial (Rule of Thumb)

- When $X \sim B(n, p)$ has **large $n$** and **small $p$**, approximate $X \approx \text{Poisson}(\lambda = np)$.

- **Standard exam rules of thumb:**

  - Common threshold: **$n \ge 20$ and $p \le 0.05$** (even better when $n \ge 100$ and $np \le 10$).

  - Accuracy degrades if $p$ is moderate (say $p = 0.3$), because Poisson has variance $\lambda = np$, whereas Binomial has smaller variance $np(1 - p)$.

---

## 6. R Lab Tie-In

| R Function | Purpose | Example |
| :--- | :--- | :--- |
| `dpois(k, lambda)` | PMF: $P(X = k)$ | `dpois(3, 3)` $\to 0.22404$ |
| `ppois(k, lambda)` | CDF: $P(X \le k)$ | `ppois(2, 3)` $\to 0.42319$ |
| `qpois(u, lambda)` | Quantile | `qpois(0.95, 3)` |
| `rpois(m, lambda)` | Simulate $m$ counts | `rpois(50, 4)` |

- Upper tail: `1 - ppois(k, lambda)` or `ppois(k, lambda, lower.tail = FALSE)` computes $P(X > k)$.

---

## 7. Fully Worked Examples

### Example 1: Server Requests & Rescaling the Interval

A web server receives requests following a Poisson process at an average rate of $\lambda = 3$ requests per minute. Find:

- **(a)** $P(X = 0)$ and $P(X \ge 3)$ in a 1-minute window.
- **(b)** $P(Y = 4)$ in a **2-minute** window.
- **(c)** Mode(s), skewness, and excess kurtosis for the 1-minute count.

**Solution.**

- **(a) 1-minute window ($X \sim \text{Poisson}(3)$):**

  - $P(X = 0) = \dfrac{e^{-3} 3^0}{0!} = e^{-3} \approx 0.04979$.

  - By recurrence ($\lambda = 3$):

    - $P(X = 1) = \frac{3}{1}(0.04979) = 0.14936$.

    - $P(X = 2) = \frac{3}{2}(0.14936) = 0.22404$.

    - $P(X = 3) = \frac{3}{3}(0.22404) = 0.22404$. (Equal peak!)

  - $P(X \ge 3) = 1 - [P(X = 0) + P(X = 1) + P(X = 2)] = 1 - 0.42319 = 0.57681$.

- **(b) 2-minute window:** Rescale $\lambda_{\text{new}} = 3 \times 2 = 6$, so $Y \sim \text{Poisson}(6)$:

$$P(Y = 4) = \frac{e^{-6} 6^4}{4!} = \frac{1296\,e^{-6}}{24} = 54\,e^{-6} \approx 0.13385.$$

- **(c) Shape of $X \sim \text{Poisson}(3)$:**

  - Since $\lambda = 3$ is an integer, **bimodal** at $k = 2$ and $k = 3$ (both equal $0.22404$).

  - Skewness: $\gamma_1 = \dfrac{1}{\sqrt{3}} \approx +0.5774$.

  - Excess kurtosis: $\gamma_2 = \dfrac{1}{3} \approx +0.3333$ ($\beta_2 \approx 3.3333$, leptokurtic).

---

### Example 2: Poisson Approximation to Binomial (Accuracy Check)

A factory ships $n = 500$ LEDs per crate, each independently defective with probability $p = 0.004$. Using Poisson approximation, compute $P(X = 0), P(X = 1), P(X = 2), P(X = 3)$, and $P(X \le 2)$. Compare against exact Binomial values.

**Solution.**

- Check rule of thumb: $n = 500 \ge 20$ and $p = 0.004 \le 0.05$—ideal!

- Compute $\lambda = np = 500 \times 0.004 = 2$. Using $e^{-2} \approx 0.135335$:

| $k$ | Poisson($2$) Formula | Poisson Approx | Exact $B(500, 0.004)$ | Abs. Error |
| :--- | :--- | :--- | :--- | :--- |
| $0$ | $e^{-2}$ | $0.135335$ | $0.134794$ | $0.000542$ |
| $1$ | $2e^{-2}$ | $0.270671$ | $0.270670$ | $0.000001$ |
| $2$ | $2e^{-2}$ | $0.270671$ | $0.271213$ | $0.000543$ |
| $3$ | $\frac{4}{3}e^{-2}$ | $0.180447$ | $0.180809$ | $0.000362$ |
| **$\le 2$** | $5e^{-2}$ | **$0.676676$** | **$0.676677$** | **$0.000001$** |

- Agreement to **3–6 decimal places**, with almost no arithmetic effort!

---

### Example 3: Additivity and Conditional Splitting

Two independent helpdesk lines receive calls as Poisson processes with rates $\lambda_1 = 2.5$ calls/hr and $\lambda_2 = 1.5$ calls/hr.

- **(a)** Find the probability that total calls $T = X_1 + X_2$ in 1 hour is at most $2$.
- **(b)** Given that exactly $3$ calls arrived in an hour, find the probability that $1$ came from Line 1.

**Solution.**

- **(a)** By additivity, $T \sim \text{Poisson}(2.5 + 1.5) = \text{Poisson}(4)$:

$$P(T \le 2) = e^{-4}\left(1 + \frac{4}{1!} + \frac{4^2}{2!}\right) = e^{-4}(1 + 4 + 8) = 13\,e^{-4} \approx 0.23810.$$

- **(b)** By conditional splitting, $X_1 \mid (T = 3) \sim \text{Binomial}\!\left(3,\; \dfrac{2.5}{4}\right) = \text{Binomial}\!\left(3,\; \dfrac{5}{8}\right)$:

$$P(X_1 = 1 \mid T = 3) = \binom{3}{1}\left(\frac{5}{8}\right)^1\left(\frac{3}{8}\right)^2 = 3\cdot\frac{5}{8}\cdot\frac{9}{64} = \frac{135}{512} \approx 0.26367.$$

---

### Example 4: Fitting a Poisson Distribution to Observed Frequencies

Defects are counted on $N = 200$ circuit boards. Fit a Poisson distribution and find the expected frequencies.

**Step 1 — Estimate $\hat{\lambda} = \bar{x}$:**

| Defects $k$ | Observed $f_k$ | $k \cdot f_k$ |
| :--- | :--- | :--- |
| $0$ | $46$ | $0$ |
| $1$ | $67$ | $67$ |
| $2$ | $47$ | $94$ |
| $3$ | $25$ | $75$ |
| $4$ | $11$ | $44$ |
| $5$ | $4$ | $20$ |
| **Total** | **$N = 200$** | **$\sum k f_k = 300$** |

- $\hat{\lambda} = \bar{x} = \dfrac{300}{200} = 1.5$.

**Step 2 — Compute $P(X = k) = \dfrac{e^{-1.5}(1.5)^k}{k!}$ and $E_k = 200 \cdot P(X = k)$** (note $e^{-1.5} \approx 0.22313$, so $E_0 = 200 \times 0.22313 = 44.63$; use recurrence $E_{k+1} = \frac{1.5}{k+1}E_k$!):

| $k$ | Observed $f_k$ | $P(X = k)$ | Expected $E_k$ |
| :--- | :--- | :--- | :--- |
| $0$ | $46$ | $0.22313$ | $44.63$ |
| $1$ | $67$ | $0.33470$ | $66.94$ |
| $2$ | $47$ | $0.25102$ | $50.20$ |
| $3$ | $25$ | $0.12551$ | $25.10$ |
| $4$ | $11$ | $0.04707$ | $9.41$ |
| $\ge 5$ | $4$ | $1 - 0.98142 = 0.01858$ | $3.72$ |
| **Total** | **$200$** | **$1.00000$** | **$200.00$** |

*(Individual value at $k = 5$ is $0.01412 \implies 2.82$; grouping the tail as $\ge 5$ guarantees expected frequencies sum cleanly to $N = 200.00$!)*

---

## 8. Common Mistakes and Misconceptions

- **Forgetting to rescale $\lambda$ when the time or area interval changes.**

  - *Fix:* If $\lambda = 3$/minute, then for 2 minutes use $\lambda = 6$; for 20 seconds use $\lambda = 1$.

- **Writing $P(X \ge 1) = 1 - P(X = 1)$ or forgetting $0! = 1$.**

  - *Fix:* $P(X \ge 1) = 1 - e^{-\lambda}$ (since $P(X = 0) = e^{-\lambda} \lambda^0 / 0! = e^{-\lambda}$).

- **Using $\text{SD}(X) = \lambda$ instead of $\sqrt{\lambda}$.**

  - *Fix:* Mean $= \lambda$ and **Variance** $= \lambda$, so **SD** $= \sqrt{\lambda}$!

- **Using Poisson approximation when $p$ is large (e.g., $n = 20, p = 0.5$).**

  - *Fix:* Requires rare events ($p \le 0.05$) and large $n$ ($n \ge 20$).

- **Putting an upper limit $n$ on the Poisson support.**

  - *Fix:* Poisson takes **all** non-negative integers $0, 1, 2, 3, \ldots$ with no upper cap.

---

## 9. Exam Notes

### Memorisation Checklist

- [ ] Poisson axioms: constant rate $r\Delta t + o(\Delta t)$, no simultaneous events $o(\Delta t)$, independent increments.
- [ ] Limiting derivation from $B(n, p)$ as $n \to \infty, p \to 0, np = \lambda$ (3 key limits!).
- [ ] PMF: $P(X = k) = \dfrac{e^{-\lambda}\lambda^k}{k!}$, $k = 0, 1, 2, \ldots$
- [ ] $E[X] = \lambda$, $\text{Var}(X) = \lambda$, $\sigma = \sqrt{\lambda}$, $M_X(t) = e^{\lambda(e^t - 1)}$.
- [ ] $\gamma_1 = 1/\sqrt{\lambda}$, $\beta_2 = 3 + 1/\lambda$, $\gamma_2 = 1/\lambda$.
- [ ] Recurrence: $P(X = k + 1) = \dfrac{\lambda}{k + 1} P(X = k)$; bimodal at $\lambda - 1, \lambda$ when $\lambda \in \mathbb{Z}^+$.
- [ ] Additivity: indep. $\text{Poisson}(\lambda_1) + \text{Poisson}(\lambda_2) \sim \text{Poisson}(\lambda_1 + \lambda_2)$.
- [ ] Conditional split: $X_1 \mid (X_1 + X_2 = n) \sim B(n, \lambda_1 / (\lambda_1 + \lambda_2))$.

### Likely Exam Questions and Short Answers

- **Q: Under what conditions does the Binomial distribution converge to the Poisson distribution?**

  - **A:** $n \to \infty$ and $p \to 0$ such that the product $np = \lambda > 0$ remains finite and constant. (Practical rule: $n \ge 20, p \le 0.05$.)

- **Q: Prove that the mean and variance of a Poisson($\lambda$) RV are both equal to $\lambda$.**

  - **A:** $E[X] = \sum_{k=1}^\infty \frac{e^{-\lambda}\lambda^k}{(k-1)!} = \lambda e^{-\lambda} e^\lambda = \lambda$; $E[X(X-1)] = \sum_{k=2}^\infty \frac{e^{-\lambda}\lambda^k}{(k-2)!} = \lambda^2$. Thus $E[X^2] = \lambda^2 + \lambda$ and $\text{Var}(X) = (\lambda^2 + \lambda) - \lambda^2 = \lambda$.

- **Q: A Poisson distribution has variance $4$. Find its mode(s) and skewness.**

  - **A:** Since $\lambda = \text{Var}(X) = 4$ (an integer), it is bimodal at $k = 3$ and $k = 4$. Skewness is $\gamma_1 = 1/\sqrt{4} = 0.5$.

- **Q: In fitting a Poisson distribution to frequency data, how do you estimate $\lambda$?**

  - **A:** Set $\hat{\lambda}$ equal to the sample mean $\bar{x} = \dfrac{\sum k f_k}{\sum f_k}$, then compute expected frequencies $E_k = N \cdot \dfrac{e^{-\hat{\lambda}}\hat{\lambda}^k}{k!}$.
