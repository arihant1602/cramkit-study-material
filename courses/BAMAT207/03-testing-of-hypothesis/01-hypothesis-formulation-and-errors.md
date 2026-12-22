---
title: "Hypothesis Formulation, Errors, Power, and p-Values"
summary: "Foundations of statistical hypothesis testing covering null vs. alternative hypotheses, simple vs. composite hypotheses, Type I and Type II errors, power and OC curves, p-value interpretation, Neyman-Pearson Lemma intuition, a 6-step testing flowchart, and a worked power calculation."
---

## 1. Plain-Language Intuition

- Hypothesis testing works like a **criminal trial**:

  - **$H_0$ (null hypothesis):** "Innocent until proven guilty" — the default status-quo claim we keep unless data strongly contradicts it.

  - **$H_1$ (alternative hypothesis):** The claim we are looking for evidence to support.

  - **Burden of proof:** Just as a jury requires strong evidence *beyond a reasonable doubt* to convict, statistics requires a small $p$-value (typically $< \alpha = 0.05$) to **reject $H_0$**.

  - **Acquittal $\ne$ proof of innocence:** Failing to reject $H_0$ only means evidence was insufficient—never that $H_0$ is proven true!

---

## 2. Formulating Hypotheses

### 2.1 Null ($H_0$) vs. Alternative ($H_1$)

- **$H_0$ (null):** Always carries the **equality sign** ($=$, $\le$, or $\ge$).

- **$H_1$ (alternative, also written $H_a$):** Always carries the **strict inequality** ($\ne$, $<$, or $>$). It determines the **direction (tail)** of the test:

| Test Type | Null $H_0$ | Alternative $H_1$ | Rejection Region |
| :--- | :--- | :--- | :--- |
| **Two-tailed** | $\theta = \theta_0$ | $\theta \ne \theta_0$ | Both tails ($\alpha/2$ left + $\alpha/2$ right) |
| **Left-tailed** | $\theta \ge \theta_0$ | $\theta < \theta_0$ | Left tail only (area $\alpha$) |
| **Right-tailed** | $\theta \le \theta_0$ | $\theta > \theta_0$ | Right tail only (area $\alpha$) |

- **How to pick the right tail:** Read what the researcher wants to *prove or detect* ("differs from" $\to \ne$; "less than / dropped / faster" $\to <$; "greater than / improved / exceeds" $\to >$). That claim goes into **$H_1$**!

---

### 2.2 Simple vs. Composite Hypotheses

- **Simple hypothesis:** Completely specifies the **entire** probability distribution (every single unknown parameter is pinned to a single number!).

  - Example (known $\sigma = 10$): $H_0 : \mu = 50$ for $N(\mu, 10^2)$.

- **Composite hypothesis:** Leaves **at least one parameter free** (gives a range or inequality, or omits an unknown nuisance parameter).

  - Example 1 (range of values): $H_1 : \mu > 50$, $H_1 : \mu \ne 50$, or $H_0 : \mu \le 50$.

  - Example 2 (nuisance parameter unknown): $H_0 : \mu = 50$ for $N(\mu, \sigma^2)$ when **$\sigma$ is unknown**!

*(Exam trap: $H_0 : \mu = 50$ is **simple** only when $\sigma$ is known; if $\sigma$ is unknown, it is technically **composite**!)*

---

## 3. Test Statistic, Critical Region, and Type I / II Errors

- **Test statistic:** A random variable computed from the sample whose distribution under $H_0$ is known (such as $Z$, $t$, $\chi^2$, or $F$).

- **Critical (rejection) region ($C$):** The set of test-statistic values so extreme under $H_0$ that observing them causes us to **reject $H_0$**.

- **Acceptance (non-rejection) region ($C^c$):** All other values, where we **fail to reject $H_0$**.

- **Critical value:** The boundary point separating the rejection region from the non-rejection region.

### 3.1 The $2 \times 2$ Decision Matrix

| Our Decision | $H_0$ Is Actually **TRUE** | $H_0$ Is Actually **FALSE** |
| :--- | :--- | :--- |
| **Fail to reject $H_0$** | Correct decision (prob $= 1 - \alpha$) | **Type II Error** (prob $= \beta$) |
| **Reject $H_0$** | **Type I Error** (prob $= \alpha$) | Correct decision (**Power $= 1 - \beta$**) |

- **Type I Error ($\alpha$, false positive):** Rejecting a **true** $H_0$ (convicting an innocent defendant).

  - **Significance level ($\alpha$):** Maximum allowable probability of Type I error (commonly $0.05$, $0.01$, or $0.10$):

$$\alpha = P(\text{Reject } H_0 \mid H_0 \text{ is true}).$$

- **Type II Error ($\beta$, false negative):** Failing to reject a **false** $H_0$ (letting a guilty defendant walk free).

$$\beta(\theta_1) = P(\text{Fail to reject } H_0 \mid \theta = \theta_1 \in H_1).$$

- **Power of the test ($1 - \beta$):** Probability of *correctly* rejecting a false $H_0$ when the true parameter is $\theta_1$:

$$\text{Power}(\theta_1) = 1 - \beta(\theta_1) = P(\text{Reject } H_0 \mid \theta = \theta_1).$$

- **Operating Characteristic (OC) curve:** Plot of $\beta(\theta)$ (probability of accepting $H_0$) against true parameter values $\theta$ (mirror image of the **power curve** $1 - \beta(\theta)$!).

### 3.2 Fundamental $\alpha$–$\beta$–$n$ Trade-Offs

- **Lower $\alpha$ (e.g., $0.05 \to 0.01$) with fixed $n$:** Shrinks the rejection region, so **$\beta$ increases** and **power decreases**.

- **Larger effect size ($|\theta_1 - \theta_0|$ increases):** Easier to spot the difference, so **$\beta$ decreases** and **power increases**.

- **Larger sample size $n$:** Shrinks $\text{SE} = \sigma / \sqrt{n}$, so **both $\alpha$ and $\beta$ can be reduced simultaneously!**

- **Smaller population noise $\sigma$:** Cleaner signal, so **$\beta$ decreases** and **power increases**.

---

## 4. The $p$-Value

- **Exact definition:** The **$p$-value** is the probability, **assuming $H_0$ is true**, of observing a test statistic *at least as extreme* (in the direction of $H_1$) as the value actually computed from our sample.

- **Decision rule (universal for ALL tests!):**

  - If **$p\text{-value} \le \alpha$**: **Reject $H_0$** (result is *statistically significant* at level $\alpha$).

  - If **$p\text{-value} > \alpha$**: **Fail to reject $H_0$** (result is *not* statistically significant at level $\alpha$).

- **What a $p$-value is NOT (huge exam favorite!):**

  - It is **NOT** the probability that $H_0$ is true ($P(H_0 \mid \text{data}) \ne P(\text{data or worse} \mid H_0)$!).

  - It is **NOT** the probability that your results happened purely by chance alone.

  - It is **NOT** a measure of practical/engineering importance (with $n = 100{,}000$, a tiny meaningless shift of $0.01$ can produce $p < 0.001$!).

---

## 5. Neyman–Pearson Lemma (Intuition)

- For testing a **simple null** $H_0 : \theta = \theta_0$ against a **simple alternative** $H_1 : \theta = \theta_1$ at fixed significance level $\alpha$:

  - The test that **maximizes power** ($1 - \beta$, i.e., minimizes $\beta$) rejects $H_0$ when the **likelihood ratio** is sufficiently small:

$$\frac{L(\theta_0; \mathbf{x})}{L(\theta_1; \mathbf{x})} \le k \qquad (\text{equivalently } L(\theta_1)/L(\theta_0) \ge c).$$

- **Why it matters:** It gives a rigorous mathematical proof that our standard Z-test (for Normal means) is the **Most Powerful (MP)** test possible at level $\alpha$!

---

## 6. Universal 6-Step Hypothesis-Testing Workflow

```mermaid
flowchart TD
    S1["1. State H0 and H1 (check 1-tail vs 2-tail)"] --> S2["2. Choose alpha (e.g. 0.05) and check assumptions"]
    S2 --> S3["3. Pick test statistic (Z, t, F, or chi-square)"]
    S3 --> S4["4. Find critical region OR compute p-value"]
    S4 --> S5["5. Decision: Reject H0 iff stat in C (or p <= alpha)"]
    S5 --> S6["6. State conclusion in plain context of the problem"]
```

---

## 7. Fully Worked Numerical Example: Computing $\alpha$, $\beta$, and Power

A sensor produces readings $X \sim N(\mu, \sigma^2)$ with known $\sigma = 15$. We test:

$$H_0 : \mu = 100 \qquad \text{vs.} \qquad H_1 : \mu > 100$$

using a sample of size $n = 25$ at significance level $\alpha = 0.05$.

- **(a)** Find the critical value $\bar{x}_c$ for the rejection region.
- **(b)** Compute Type II error $\beta$ and **power** when true $\mu_1 = 103, 106,$ and $109$.
- **(c)** Show what happens to $\beta$ and power at $\mu_1 = 106$ if we tighten $\alpha$ from $0.05$ to $0.01$.

**Solution.**

- **Standard error:** $\text{SE} = \dfrac{\sigma}{\sqrt{n}} = \dfrac{15}{\sqrt{25}} = 3.0$.

- **(a) Critical value ($\alpha = 0.05$, right-tailed):**

  - $z_{0.05} = 1.6449$, so reject $H_0$ when $\bar{X} \ge \bar{x}_c$:

$$\bar{x}_c = 100 + 1.6449(3.0) = 104.9346 \approx 104.93.$$

- **(b) Compute $\beta(\mu_1) = P(\bar{X} < 104.9346 \mid \mu = \mu_1) = \Phi\!\left(\dfrac{104.9346 - \mu_1}{3.0}\right)$:**

| True $\mu_1$ | $z_\beta = (104.9346 - \mu_1)/3$ | Type II Error $\beta = \Phi(z_\beta)$ | Power $= 1 - \beta$ |
| :--- | :--- | :--- | :--- |
| $103$ | $+0.6449$ | **$0.7405$** | **$0.2595$** ($25.95\%$) |
| $106$ | $-0.3551$ | **$0.3612$** | **$0.6388$** ($63.88\%$) |
| $109$ | $-1.3551$ | **$0.0877$** | **$0.9123$** ($91.23\%$) |

  - Notice: as the true mean moves farther from $100$ ($103 \to 106 \to 109$), power climbs dramatically from $26\%$ to $91\%$!

- **(c) Tightening $\alpha$ from $0.05$ to $0.01$ at $\mu_1 = 106$:**

  - New critical value: $z_{0.01} = 2.3263 \implies \bar{x}_c = 100 + 2.3263(3.0) = 106.9790$.

  - New $\beta(106) = \Phi\!\left(\dfrac{106.9790 - 106}{3.0}\right) = \Phi(+0.3263) \approx 0.6279$.

  - New $\text{Power}(106) = 1 - 0.6279 = 0.3721$ ($37.21\%$).

  - **Takeaway:** Cutting Type I error from $5\%$ to $1\%$ inflated Type II error from $36.1\%$ to $62.8\%$ and slashed power from $63.9\%$ to $37.2\%$!

---

## 8. Common Mistakes and Misconceptions

- **Putting the equality sign in $H_1$ (e.g., $H_1 : \mu \ge 100$).**

  - *Fix:* Equality ($=, \le, \ge$) *always* belongs in $H_0$; strict inequality ($\ne, <, >$) *always* belongs in $H_1$.

- **Writing "Accept $H_0$" as the conclusion.**

  - *Fix:* Always write **"Fail to reject $H_0$"**—absence of evidence is not evidence of absence!

- **Interpreting $p = 0.03$ as "3% chance $H_0$ is true."**

  - *Fix:* It means "if $H_0$ were true, data this extreme or more would occur $3\%$ of the time."

- **Calling $H_0 : \mu = 50$ "simple" when $\sigma$ is unknown.**

  - *Fix:* Unknown $\sigma$ leaves a parameter unspecified, making $H_0$ composite!

- **Thinking $\alpha + \beta = 1$.**

  - *Fix:* **WRONG!** $\alpha$ is conditioned on $H_0$ being true; $\beta$ is conditioned on $H_1$ being true. Instead, $\text{Power} + \beta = 1$!

---

## 9. Exam Notes

### Memorisation Checklist

- [ ] $H_0$ holds $=, \le, \ge$; $H_1$ holds $\ne, <, >$ (sets the tail!).
- [ ] Simple (all parameters fixed) vs. composite (at least one parameter free).
- [ ] Type I ($\alpha$): reject true $H_0$. Type II ($\beta$): fail to reject false $H_0$. Power $= 1 - \beta$.
- [ ] $\alpha$ and $\beta$ trade off for fixed $n$; increasing $n$ lowers *both*.
- [ ] $p$-value rule: $p \le \alpha \implies$ reject $H_0$; $p > \alpha \implies$ fail to reject $H_0$.
- [ ] Neyman–Pearson Lemma: likelihood-ratio test gives maximum power for simple $H_0$ vs. simple $H_1$.

### Likely Exam Questions and Short Answers

- **Q: Distinguish between Type I error and Type II error.**

  - **A:** Type I error ($\alpha$) is rejecting a true $H_0$ (false positive). Type II error ($\beta$) is failing to reject a false $H_0$ (false negative). Power is $1 - \beta$, the probability of correctly rejecting a false $H_0$.

- **Q: Explain why lowering $\alpha$ from $0.05$ to $0.01$ increases $\beta$ for a fixed sample size.**

  - **A:** Lowering $\alpha$ shrinks the rejection region (pushes the critical value farther into the tail), making it harder to reject $H_0$—even when $H_0$ is actually false—thus raising $\beta$ and reducing power.

- **Q: When is a hypothesis called simple versus composite?**

  - **A:** Simple fixes every parameter of the distribution to a single exact value (e.g., $N(\mu, 4)$ with $H_0 : \mu = 10$). Composite allows a set/range of values or leaves a nuisance parameter unknown (e.g., $H_1 : \mu > 10$, or $H_0 : \mu = 10$ with unknown $\sigma$).

- **Q: Does $p = 0.02$ mean there is a 2% probability that $H_0$ is true?**

  - **A:** No. It means that *assuming $H_0$ is true*, the probability of obtaining a test statistic at least as extreme as the observed value (in the direction of $H_1$) is $0.02$.
