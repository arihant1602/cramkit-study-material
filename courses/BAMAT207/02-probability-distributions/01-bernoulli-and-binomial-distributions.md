---
title: "Bernoulli and Binomial Distributions"
summary: "Bernoulli trials, Binomial PMF derivation, complete proofs of mean, variance, skewness, kurtosis, MGF, recurrence relation, mode, additive property, fitting a Binomial model to observed data, and R commands."
---

## 1. Plain-Language Intuition

- **Bernoulli trial:** A single yes/no experiment—one coin toss, one chip tested, one packet delivered or dropped.

- **Binomial random variable:** Count how many "yes" outcomes occur across **$n$ fixed, independent copies** of that exact same Bernoulli trial.

- **Big picture:** Bernoulli is the atomic building block ($n = 1$); Binomial is simply the sum of $n$ independent, identically distributed (i.i.d.) Bernoulli variables.

---

## 2. The Bernoulli Distribution

### 2.1 Definition and PMF

- A random variable $X \sim \text{Bernoulli}(p)$ records the outcome of a single trial with success probability $p \in [0, 1]$ and failure probability $q = 1 - p$.

- **Support:** $\mathcal{S}_X = \{0, 1\}$ ($1$ = success, $0$ = failure).

- **PMF (compact form):**

$$p_X(x) = P(X = x) = p^x (1 - p)^{1 - x}, \qquad x \in \{0, 1\}.$$

  - At $x = 1$: $p_X(1) = p^1 q^0 = p$.

  - At $x = 0$: $p_X(0) = p^0 q^1 = q = 1 - p$.

- **CDF:**

$$F_X(x) = \begin{cases} 0, & x < 0, \\ 1 - p, & 0 \le x < 1, \\ 1, & x \ge 1. \end{cases}$$

---

### 2.2 Moments and MGF (Complete Derivations)

- **Mean:**

$$E[X] = 0(1 - p) + 1(p) = p.$$

- **Second raw moment:** Since $0^2 = 0$ and $1^2 = 1$, $X^2 = X$, so:

$$E[X^2] = 0^2(1 - p) + 1^2(p) = p.$$

- **Variance and standard deviation:**

$$\text{Var}(X) = E[X^2] - (E[X])^2 = p - p^2 = p(1 - p) = pq, \qquad \sigma = \sqrt{pq}.$$

  - Notice $\text{Var}(X)$ reaches its maximum of $0.25$ at $p = 0.5$ (maximum uncertainty) and equals $0$ at $p = 0$ or $p = 1$ (certain outcome).

- **MGF:**

$$M_X(t) = E[e^{tX}] = q e^{0} + p e^{t} = q + p e^{t}, \qquad t \in \mathbb{R}.$$

- **Skewness ($\gamma_1$) and Kurtosis ($\beta_2$):**

  - Third central moment: $\mu_3 = (0 - p)^3 q + (1 - p)^3 p = pq(q^2 - p^2) = pq(q - p)(q + p) = pq(1 - 2p)$.

  - Signed skewness: $\gamma_1 = \dfrac{1 - 2p}{\sqrt{pq}}$ (symmetric when $p = 0.5$; right-skewed when $p < 0.5$; left-skewed when $p > 0.5$).

  - Fourth central moment: $\mu_4 = p^4 q + q^4 p = pq(p^3 + q^3) = pq(1 - 3pq)$.

  - Kurtosis: $\beta_2 = \dfrac{1 - 3pq}{pq} = \dfrac{1}{pq} - 3$, so excess kurtosis is $\gamma_2 = \dfrac{1 - 6pq}{pq}$.

---

## 3. The Binomial Distribution

### 3.1 Four Required Assumptions (BINS Checklist)

Use the acronym **BINS** to verify whether a problem is truly Binomial:

- **B — Binary outcomes:** Every trial yields only two mutually exclusive outcomes (Success or Failure).

- **I — Independent trials:** The result of one trial does not affect any other trial (sampling *with* replacement, or from an effectively infinite population).

- **N — Number of trials $n$ is fixed:** $n$ is decided *before* the experiment starts (not "keep going until you succeed").

- **S — Same success probability $p$:** $p$ remains constant across all $n$ trials.

> [!WARNING]
> **Sampling without replacement trap:** Drawing $n$ items *without replacement* from a small finite batch of size $N$ violates independence (that is **Hypergeometric**, not Binomial). Binomial is only a safe approximation when $n / N \le 0.05$ (the 5% rule).

---

### 3.2 Derivation of the Binomial PMF

Let $X \sim \text{Binomial}(n, p)$ (written $B(n, p)$) be the number of successes in $n$ independent $\text{Bernoulli}(p)$ trials, with $q = 1 - p$.

- **Step 1 (one specific sequence):** Consider any single sequence with exactly $k$ successes and $n - k$ failures (for example, $k$ ones followed by $n - k$ zeros). By independence, its probability is:

$$p^k (1 - p)^{n - k} = p^k q^{n - k}.$$

- **Step 2 (count all distinct sequences):** The number of ways to pick which $k$ of the $n$ trial positions hold the successes is $\dbinom{n}{k} = \dfrac{n!}{k!(n - k)!}$.

- **Step 3 (add mutually exclusive sequences):** Different sequences cannot occur simultaneously, so finite additivity gives:

$$p_X(k) = P(X = k) = \binom{n}{k} p^k (1 - p)^{n - k}, \qquad k = 0, 1, 2, \ldots, n.$$

- **Normalization check (Binomial Theorem):**

$$\sum_{k=0}^{n} \binom{n}{k} p^k q^{n - k} = (p + q)^n = 1^n = 1. \qquad \checkmark$$

- **CDF (no elementary closed form):**

$$F_X(x) = P(X \le x) = \sum_{k=0}^{\lfloor x \rfloor} \binom{n}{k} p^k (1 - p)^{n - k}, \qquad 0 \le x \le n$$

(with $F_X(x) = 0$ for $x < 0$ and $F_X(x) = 1$ for $x > n$).

---

### 3.3 MGF, Mean, Variance, Skewness, and Kurtosis (Full Derivations)

**Method 1: Via Indicator Sum ($X = X_1 + X_2 + \cdots + X_n$, i.i.d. $\text{Bernoulli}(p)$)**

- **Mean (linearity of expectation):**

$$E[X] = \sum_{i=1}^{n} E[X_i] = \sum_{i=1}^{n} p = np.$$

- **Variance (independence implies zero pairwise covariances):**

$$\text{Var}(X) = \sum_{i=1}^{n} \text{Var}(X_i) = \sum_{i=1}^{n} pq = npq = np(1 - p).$$

- **MGF (product of i.i.d. MGFs):**

$$M_X(t) = \prod_{i=1}^{n} M_{X_i}(t) = \left(q + p e^t\right)^n, \qquad t \in \mathbb{R}.$$

**Method 2: Direct Verification from $M_X(t) = (q + p e^t)^n$**

- First derivative:

$$M_X'(t) = n(q + p e^t)^{n - 1} p e^t \implies E[X] = M_X'(0) = n(1)^{n - 1} p = np.$$

- Second derivative:

$$M_X''(t) = n(n - 1)(q + p e^t)^{n - 2} (p e^t)^2 + n(q + p e^t)^{n - 1} p e^t.$$

$$E[X^2] = M_X''(0) = n(n - 1)p^2 + np.$$

- Variance:

$$\text{Var}(X) = n(n - 1)p^2 + np - n^2 p^2 = np - np^2 = np(1 - p) = npq.$$

**Shape Measures (from additivity of central moments $\mu_3, \kappa_4$ over $n$ i.i.d. Bernoullis):**

- **Third central moment:** $\mu_3 = n\,pq(q - p) = np(1 - p)(1 - 2p)$.

- **Skewness:**

$$\gamma_1 = \frac{1 - 2p}{\sqrt{npq}}, \qquad \beta_1 = \frac{(1 - 2p)^2}{npq}.$$

  - Symmetric when $p = 0.5$; right-skewed when $p < 0.5$; left-skewed when $p > 0.5$; approaches $0$ as $n \to \infty$ (bell curve!).

- **Fourth central moment:** $\mu_4 = npq\left[1 + 3(n - 2)pq\right] = 3(npq)^2 + npq(1 - 6pq)$.

- **Kurtosis:**

$$\beta_2 = 3 + \frac{1 - 6pq}{npq}, \qquad \gamma_2 = \frac{1 - 6pq}{npq}.$$

  - Approaches $3$ (mesokurtic / Normal) as $n \to \infty$.

---

### 3.4 Recurrence Relation and Mode

- **Recurrence relation** (fast way to compute successive probabilities without factorials!):

$$\frac{P(X = k + 1)}{P(X = k)} = \frac{\binom{n}{k+1} p^{k+1} q^{n-k-1}}{\binom{n}{k} p^k q^{n-k}} = \frac{n - k}{k + 1} \cdot \frac{p}{q}, \qquad k = 0, 1, \ldots, n - 1.$$

  - Start with $P(X = 0) = q^n$, then multiply sequentially:

$$P(X = k + 1) = \left(\frac{n - k}{k + 1} \cdot \frac{p}{q}\right) P(X = k).$$

- **Finding the mode** (check when the ratio $\ge 1$):

$$\frac{n - k}{k + 1}\cdot\frac{p}{q} \ge 1 \iff (n - k)p \ge (k + 1)(1 - p) \iff np + p - 1 \ge k \iff k \le (n + 1)p - 1.$$

  - **Case 1:** If $(n + 1)p$ is **NOT an integer**, there is a **unique mode** at $k^* = \lfloor (n + 1)p \rfloor$.

  - **Case 2:** If $(n + 1)p$ **IS an integer** $m$, the ratio equals $1$ at $k = m - 1$, so the distribution is **bimodal** with equal peak probabilities at **$m - 1$ and $m$**!

---

### 3.5 Additive (Reproductive) Property

**Theorem.** If $X \sim B(n_1, p)$ and $Y \sim B(n_2, p)$ are **independent with the SAME $p$**, then:

$$X + Y \sim B(n_1 + n_2,\; p).$$

**Proof (via MGFs):**

$$M_{X + Y}(t) = M_X(t)\,M_Y(t) = (q + p e^t)^{n_1} (q + p e^t)^{n_2} = (q + p e^t)^{n_1 + n_2}.$$

By the MGF uniqueness theorem, $X + Y \sim B(n_1 + n_2, p)$. $\blacksquare$

*(If $p_1 \ne p_2$, the sum is **NOT** Binomial—that produces a Poisson-Binomial distribution!)*

---

## 4. R Lab Tie-In

In R (matching the lab syllabus), the Binomial family takes `size` $= n$ and `prob` $= p$ (and Bernoulli is simply `size = 1`):

| R Function | Purpose | Example |
| :--- | :--- | :--- |
| `dbinom(k, size, prob)` | PMF: $P(X = k)$ | `dbinom(2, 10, 0.2)` $\to 0.30199$ |
| `pbinom(k, size, prob)` | CDF: $P(X \le k)$ | `pbinom(1, 10, 0.2)` $\to 0.37581$ |
| `qbinom(u, size, prob)` | Quantile: smallest $k$ with $F(k) \ge u$ | `qbinom(0.95, 10, 0.2)` |
| `rbinom(m, size, prob)` | Simulate $m$ random values | `rbinom(30, 1, 0.08)` (Bernoulli) |

- Upper tail in R: use `1 - pbinom(k - 1, n, p)` or `pbinom(k - 1, n, p, lower.tail = FALSE)` for $P(X \ge k)$.

---

## 5. Fully Worked Examples

### Example 1: Packet Corruption & Recurrence Verification

Each transmitted packet is corrupted independently with probability $p = 0.2$. In a burst of $n = 10$ packets, find:

- **(a)** $P(X = 2)$, $P(X \le 1)$, and $P(X \ge 3)$.
- **(b)** Mean, variance, SD, mode, skewness, and kurtosis.
- **(c)** Verify $P(X = 1), P(X = 2), P(X = 3)$ using the recurrence relation.

**Solution.**

- Here $X \sim B(10, 0.2)$, $q = 0.8$.

- **(a) Probabilities:**

  - $P(X = 0) = (0.8)^{10} \approx 0.10737$.

  - $P(X = 1) = \binom{10}{1}(0.2)^1(0.8)^9 = 10(0.2)(0.134218) \approx 0.26844$.

  - $P(X = 2) = \binom{10}{2}(0.2)^2(0.8)^8 = 45(0.04)(0.167772) \approx 0.30199$.

  - $P(X \le 1) = P(X = 0) + P(X = 1) = 0.10737 + 0.26844 = 0.37581$.

  - $P(X \ge 3) = 1 - P(X \le 2) = 1 - (0.37581 + 0.30199) = 1 - 0.67780 = 0.32220$.

- **(b) Summary quantities:**

  - Mean: $\mu = np = 10(0.2) = 2.0$.

  - Variance: $\sigma^2 = npq = 10(0.2)(0.8) = 1.6$.

  - Standard deviation: $\sigma = \sqrt{1.6} \approx 1.2649$.

  - Mode: $(n + 1)p = 11(0.2) = 2.2$ (not an integer), so unique mode $= \lfloor 2.2 \rfloor = 2$.

  - Skewness: $\gamma_1 = \dfrac{1 - 2(0.2)}{\sqrt{1.6}} = \dfrac{0.6}{1.2649} \approx +0.4743$ (moderately right-skewed).

  - Excess kurtosis: $\gamma_2 = \dfrac{1 - 6(0.2)(0.8)}{1.6} = \dfrac{0.04}{1.6} = +0.025$ (nearly mesokurtic, $\beta_2 = 3.025$).

- **(c) Recurrence check** ($p / q = 0.2 / 0.8 = 0.25$):

  - $P(X = 1) = \dfrac{10 - 0}{0 + 1}(0.25)(0.10737) = 2.5(0.10737) = 0.26844$. $\checkmark$

  - $P(X = 2) = \dfrac{10 - 1}{1 + 1}(0.25)(0.26844) = 1.125(0.26844) = 0.30199$. $\checkmark$

  - $P(X = 3) = \dfrac{10 - 2}{2 + 1}(0.25)(0.30199) = \dfrac{2}{3}(0.30199) = 0.20133$. $\checkmark$

---

### Example 2: Bimodal Binomial Distribution

Let $X \sim B(7, 0.25)$. Find the mode(s) and verify the peak probabilities.

**Solution.**

- Compute $(n + 1)p = (7 + 1)(0.25) = 8(0.25) = 2$, which is an **integer**!

- Therefore $X$ is **bimodal** at $k = 2 - 1 = 1$ and $k = 2$.

- Verification:

  - $P(X = 0) = \binom{7}{0}(0.25)^0(0.75)^7 \approx 0.13348$.

  - $P(X = 1) = 7(0.25)^1(0.75)^6 \approx 0.31146$.

  - $P(X = 2) = 21(0.25)^2(0.75)^5 \approx 0.31146$. (Exact tie!)

  - $P(X = 3) = 35(0.25)^3(0.75)^4 \approx 0.17303$.

---

### Example 3: Finding Minimum Number of Trials $n$

A web crawler successfully scrapes a target page with probability $p = 0.3$ per independent attempt. What is the smallest number of attempts $n$ required so that the probability of **at least one** success is at least $0.99$?

**Solution.**

- Use the complement rule: $P(X \ge 1) = 1 - P(X = 0) = 1 - (0.7)^n$.

- Set $1 - (0.7)^n \ge 0.99 \implies (0.7)^n \le 0.01$.

- Take natural logs (remember $\ln(0.7) < 0$, so dividing **flips** the inequality!):

$$n \ln(0.7) \le \ln(0.01) \implies n \ge \frac{\ln(0.01)}{\ln(0.7)} \approx \frac{-4.60517}{-0.35667} \approx 12.9114.$$

- Since $n$ must be an integer, always **round UP**: $n = 13$.

- Verification: $1 - (0.7)^{12} \approx 0.98616 < 0.99$, while $1 - (0.7)^{13} \approx 0.99031 \ge 0.99$. $\checkmark$

---

### Example 4: Fitting a Binomial Distribution to Observed Frequency Data

Four trials are repeated $N = 200$ times, and the observed frequencies of $k$ successes are recorded below. Fit a Binomial distribution $B(4, \hat{p})$ and compute the expected frequencies.

**Step 1 — Estimate $\hat{p}$ from the sample mean** (using $\bar{x} = n\hat{p}$):

| Successes $k$ | Observed $f_k$ | $k \cdot f_k$ |
| :--- | :--- | :--- |
| $0$ | $9$ | $0$ |
| $1$ | $40$ | $40$ |
| $2$ | $74$ | $148$ |
| $3$ | $56$ | $168$ |
| $4$ | $21$ | $84$ |
| **Total** | **$N = 200$** | **$\sum k f_k = 440$** |

- Sample mean: $\bar{x} = \dfrac{440}{200} = 2.2$.

- Estimated success probability: $\hat{p} = \dfrac{\bar{x}}{n} = \dfrac{2.2}{4} = 0.55$, so $\hat{q} = 0.45$.

**Step 2 — Compute theoretical probabilities $P(X = k)$ and expected frequencies $E_k = N \cdot P(X = k)$:**

| $k$ | Observed $f_k$ | $P(X = k) = \binom{4}{k}(0.55)^k(0.45)^{4-k}$ | Expected $E_k = 200 \cdot P(X = k)$ |
| :--- | :--- | :--- | :--- |
| $0$ | $9$ | $1(0.04101) = 0.04101$ | $8.20$ |
| $1$ | $40$ | $4(0.55)(0.091125) = 0.20047$ | $40.09$ |
| $2$ | $74$ | $6(0.3025)(0.2025) = 0.36754$ | $73.51$ |
| $3$ | $56$ | $4(0.166375)(0.45) = 0.29948$ | $59.90$ |
| $4$ | $21$ | $1(0.09151) = 0.09151$ | $18.30$ |
| **Total** | **$200$** | **$1.00001$ (rounding)** | **$200.00$** |

- Every expected frequency matches its observed frequency closely—suggesting a good Binomial fit! *(In Module 3, the Chi-square goodness-of-fit test formalizes this comparison.)*

---

## 6. Common Mistakes and Misconceptions

- **Using Binomial for sampling without replacement from a small population.**

  - *Fix:* Check BINS—if $n/N > 0.05$ without replacement, $p$ changes on every draw (use Hypergeometric instead).

- **Writing $P(X \ge 1) = 1 - P(X = 1)$.**

  - *Fix:* The complement of "at least $1$" is "exactly $0$": $P(X \ge 1) = 1 - P(X = 0)$.

- **Adding two Binomials with *different* $p_1 \ne p_2$ and calling it $B(n_1 + n_2, \frac{p_1+p_2}{2})$.**

  - *Fix:* Additivity only holds when $p_1 = p_2$.

- **Forgetting to flip the inequality when dividing by $\ln(1 - p) < 0$.**

  - *Fix:* Always round $n$ **up** for "at least $0.99$ chance of $\ge 1$ success," and verify both $n - 1$ and $n$.

- **Missing the second mode when $(n + 1)p$ is an integer.**

  - *Fix:* Integer $(n + 1)p = m$ gives **two** tied modes: $m - 1$ and $m$.

- **In R, writing `pbinom(k, n, p)` when asked for $P(X < k)$.**

  - *Fix:* `pbinom(k, n, p)` computes $P(X \le k)$ (inclusive!). For strict $P(X < k)$, pass `k - 1`.

---

## 7. Exam Notes

### Memorisation Checklist

- [ ] BINS assumptions: Binary, Independent, fixed $n$, Same $p$.
- [ ] Bernoulli($p$): $E[X] = p$, $\text{Var}(X) = pq$, $M_X(t) = q + pe^t$.
- [ ] Binomial($n, p$): $P(X = k) = \binom{n}{k} p^k q^{n-k}$, $E[X] = np$, $\text{Var}(X) = npq$, $M_X(t) = (q + pe^t)^n$.
- [ ] Skewness $\gamma_1 = \dfrac{1 - 2p}{\sqrt{npq}}$; excess kurtosis $\gamma_2 = \dfrac{1 - 6pq}{npq}$.
- [ ] Recurrence: $P(X = k + 1) = \dfrac{n - k}{k + 1}\cdot\dfrac{p}{q}\,P(X = k)$.
- [ ] Mode: $\lfloor (n+1)p \rfloor$ if non-integer; both $m - 1$ and $m$ if $(n+1)p = m \in \mathbb{Z}$.
- [ ] Additive property: independent $B(n_1, p) + B(n_2, p) \sim B(n_1 + n_2, p)$ (same $p$ only!).
- [ ] Fitting Binomial: estimate $\hat{p} = \bar{x} / n$, then $E_k = N \cdot P(X = k)$.

### Likely Exam Questions and Short Answers

- **Q: Prove that if $X \sim B(n_1, p)$ and $Y \sim B(n_2, p)$ are independent, then $X + Y \sim B(n_1 + n_2, p)$.**

  - **A:** $M_{X+Y}(t) = M_X(t)M_Y(t) = (q+pe^t)^{n_1}(q+pe^t)^{n_2} = (q+pe^t)^{n_1+n_2}$, which by MGF uniqueness is the MGF of $B(n_1 + n_2, p)$.

- **Q: For $X \sim B(n, p)$, when is the distribution symmetric, and when is it bimodal?**

  - **A:** Symmetric when $p = 0.5$ ($\gamma_1 = 0$); bimodal when $(n + 1)p$ is an integer $m$, with equal peaks at $m - 1$ and $m$.

- **Q: Derive the mean and variance of $B(n, p)$ using its MGF.**

  - **A:** $M_X(t) = (q + pe^t)^n \implies M_X'(0) = np$; $M_X''(0) = n(n-1)p^2 + np$; hence $\text{Var}(X) = M_X''(0) - [M_X'(0)]^2 = np - np^2 = npq$.

- **Q: How do you distinguish Bernoulli from Binomial in a word problem?**

  - **A:** Bernoulli records a single trial ($0$ or $1$); Binomial counts total successes across a fixed number $n \ge 1$ of independent Bernoulli trials with constant $p$.
