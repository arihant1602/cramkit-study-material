---
title: "Geometric and Negative Binomial Distributions"
summary: "Both parameterizations of Geometric and Negative Binomial (Pascal) distributions with full PMF, CDF, mean, variance, MGF, and memorylessness proofs, R lab conventions, worked numericals, and a master comparison table of all five discrete distributions."
---

## 1. Plain-Language Intuition

- **Shift in mindset from Binomial:**

  - **Binomial:** *Fix the number of trials $n$*; count how many successes happen.

  - **Geometric:** *Fix the target at $1$ success*; count how long you wait for that **first** success.

  - **Negative Binomial:** *Fix the target at $r$ successes*; count how long you wait for the **$r$-th** success.

- **Same Bernoulli trials underneath:** independent trials, binary outcome (Success/Failure), constant success probability $p \in (0, 1)$, with $q = 1 - p$.

---

## 2. Two Competing Parameterizations (Read This First!)

> [!WARNING]
> **Critical exam & lab convention clash!** Textbooks and software define **both** Geometric and Negative Binomial in two different ways—shifted by $1$ (for Geometric) or by $r$ (for Negative Binomial):
>
> - **Convention A — Total trials ($X$):** counts the **total** trials *including* the final success(es).
>   - Geometric: $X \in \{1, 2, 3, \ldots\}$
>   - Negative Binomial: $X \in \{r, r + 1, r + 2, \ldots\}$
>
> - **Convention B — Failures before success ($Y$):** counts **only the failures** *before* the target success(es).
>   - Geometric: $Y = X - 1 \in \{0, 1, 2, \ldots\}$
>   - Negative Binomial: $Y = X - r \in \{0, 1, 2, \ldots\}$
>
> **R software (`dgeom`, `pgeom`, `dnbinom`, `pnbinom`) and the BAMAT207 lab use Convention B (failures before success)!** Always check which variable the exam question asks for: *"number of trials until the 1st success"* ($X$) versus *"number of failures before the 1st success"* ($Y$).

---

## 3. The Geometric Distribution

### 3.1 PMF and CDF (Both Conventions)

**Convention A: $X$ = trials until the 1st success ($k = 1, 2, 3, \ldots$)**

- **PMF derivation:** To succeed for the first time on trial $k$, the first $k - 1$ trials must fail ($q^{k-1}$) and trial $k$ must succeed ($p$):

$$p_X(k) = P(X = k) = q^{k - 1} p = (1 - p)^{k - 1} p, \qquad k = 1, 2, 3, \ldots$$

- **Normalization check (geometric series):**

$$\sum_{k=1}^{\infty} q^{k - 1} p = p \sum_{j=0}^{\infty} q^j = \frac{p}{1 - q} = \frac{p}{p} = 1. \qquad \checkmark$$

- **Survival function and CDF** (for integer $k \ge 1$):

  - $X > k$ means the first $k$ trials all failed:

$$P(X > k) = q^k = (1 - p)^k.$$

  - Therefore:

$$F_X(k) = P(X \le k) = 1 - P(X > k) = 1 - (1 - p)^k, \qquad k = 1, 2, 3, \ldots$$

**Convention B: $Y = X - 1$ = failures before the 1st success ($y = 0, 1, 2, \ldots$)**

- **PMF:**

$$p_Y(y) = P(Y = y) = q^y p = (1 - p)^y p, \qquad y = 0, 1, 2, \ldots$$

- **CDF and survival function** (for integer $y \ge 0$):

$$F_Y(y) = P(Y \le y) = 1 - (1 - p)^{y + 1}, \qquad P(Y > y) = (1 - p)^{y + 1}, \qquad P(Y \ge y) = (1 - p)^y.$$

---

### 3.2 MGF, Mean, Variance, Skewness, and Kurtosis (Full Derivations)

**MGF of Convention A ($X \in \{1, 2, \ldots\}$):**

$$M_X(t) = \sum_{k=1}^{\infty} e^{tk} q^{k - 1} p = p e^t \sum_{j=0}^{\infty} (q e^t)^j = \frac{p e^t}{1 - q e^t}, \qquad \text{provided } q e^t < 1 \iff t < -\ln q.$$

**MGF of Convention B ($Y = X - 1 \in \{0, 1, \ldots\}$):**

$$M_Y(t) = e^{-t} M_X(t) = \frac{p}{1 - q e^t}, \qquad t < -\ln q.$$

**Mean and Variance of $X$ (from $M_X(t)$):**

- First derivative (quotient rule):

$$M_X'(t) = \frac{p e^t (1 - q e^t) - p e^t (-q e^t)}{(1 - q e^t)^2} = \frac{p e^t}{(1 - q e^t)^2}.$$

$$E[X] = M_X'(0) = \frac{p}{(1 - q)^2} = \frac{p}{p^2} = \frac{1}{p}.$$

- Second derivative:

$$M_X''(t) = \frac{p e^t (1 - q e^t)^2 - p e^t \cdot 2(1 - q e^t)(-q e^t)}{(1 - q e^t)^4} = \frac{p e^t (1 + q e^t)}{(1 - q e^t)^3}.$$

$$E[X^2] = M_X''(0) = \frac{p(1 + q)}{p^3} = \frac{1 + q}{p^2} = \frac{2 - p}{p^2}.$$

- Variance:

$$\text{Var}(X) = E[X^2] - (E[X])^2 = \frac{2 - p}{p^2} - \frac{1}{p^2} = \frac{1 - p}{p^2} = \frac{q}{p^2}.$$

**Mean and Variance of $Y = X - 1$ (immediate shift!):**

- $E[Y] = E[X] - 1 = \dfrac{1}{p} - 1 = \dfrac{1 - p}{p} = \dfrac{q}{p}$.

- $\text{Var}(Y) = \text{Var}(X - 1) = \text{Var}(X) = \dfrac{1 - p}{p^2} = \dfrac{q}{p^2}$. *(Shifting by $-1$ never changes variance!)*

**Shape Measures (identical for both $X$ and $Y$!):**

- **Skewness:** $\gamma_1 = \dfrac{2 - p}{\sqrt{1 - p}} = \dfrac{1 + q}{\sqrt{q}}$ (always $> 2$, heavily right-skewed!).

- **Excess kurtosis:** $\gamma_2 = 6 + \dfrac{p^2}{1 - p}$ (so $\beta_2 = 9 + \dfrac{p^2}{1 - p}$, always strongly leptokurtic!).

- **Mode:** $k = 1$ (Convention A) or $y = 0$ (Convention B), since $p_X(k+1)/p_X(k) = q < 1$ strictly decreases!

---

### 3.3 The Memoryless Property (Complete Proof)

**Intuition:** If you have already waited $s$ failed trials without seeing a success, the chance of waiting *more than $t$ additional trials* is **identical** to starting brand new at trial $0$! The process "forgets" past failures because trials are independent.

**Statement (Convention A, integers $s, t \ge 0$):**

$$P(X > s + t \mid X > s) = P(X > t).$$

**Proof:**

- Because $s + t \ge s$, the event $\{X > s + t\}$ is a subset of $\{X > s\}$, so $\{X > s + t\} \cap \{X > s\} = \{X > s + t\}$.

- By conditional probability and $P(X > k) = q^k$:

$$P(X > s + t \mid X > s) = \frac{P(X > s + t)}{P(X > s)} = \frac{q^{s + t}}{q^s} = q^t = P(X > t). \qquad \blacksquare$$

**Convention B equivalent (integers $s, t \ge 0$):**

$$P(Y \ge s + t \mid Y \ge s) = \frac{q^{s + t}}{q^s} = q^t = P(Y \ge t).$$

*(Uniqueness remark: Geometric is the **ONLY** discrete distribution on $\{1, 2, \ldots\}$ with the memoryless property! Its continuous cousin is the **Exponential** distribution.)*

---

## 4. The Negative Binomial (Pascal) Distribution

### 4.1 Definition and PMF Derivation (Both Conventions)

Repeat independent $\text{Bernoulli}(p)$ trials until the **$r$-th success** occurs ($r \in \mathbb{Z}^+$).

**Convention A: $X$ = total trials until the $r$-th success ($k = r, r + 1, r + 2, \ldots$)**

- For the $r$-th success to happen *specifically on trial $k$*:

  - The final trial (trial $k$) **must** be a success (probability $p$).

  - Among the previous **$k - 1$** trials, there must be **exactly $r - 1$** successes and $k - r$ failures (Binomial probability $\binom{k - 1}{r - 1} p^{r - 1} q^{k - r}$).

- Multiply the two independent events:

$$p_X(k) = P(X = k) = \binom{k - 1}{r - 1} p^r (1 - p)^{k - r}, \qquad k = r, r + 1, r + 2, \ldots$$

**Convention B (R convention!): $Y = X - r$ = failures before the $r$-th success ($y = 0, 1, 2, \ldots$)**

- Substitute $k = y + r$ (note $\binom{y + r - 1}{r - 1} = \binom{y + r - 1}{y}$):

$$p_Y(y) = P(Y = y) = \binom{y + r - 1}{y} p^r (1 - p)^y, \qquad y = 0, 1, 2, \ldots$$

---

### 4.2 Why Is It Called "Negative Binomial"? (Generalization to Real $r > 0$)

Using the generalized binomial coefficient $\dbinom{-r}{y} = \dfrac{(-r)(-r - 1)\cdots(-r - y + 1)}{y!} = (-1)^y \dbinom{y + r - 1}{y}$:

$$p_Y(y) = \binom{-r}{y} p^r (-q)^y, \qquad y = 0, 1, 2, \ldots$$

This matches the **negative-exponent binomial series** (hence the name!):

$$\sum_{y=0}^{\infty} \binom{y + r - 1}{y} q^y = (1 - q)^{-r} = p^{-r} \implies \sum_{y=0}^{\infty} p_Y(y) = p^r p^{-r} = 1. \qquad \checkmark$$

Because of this formula, Negative Binomial generalizes cleanly to **any real $r > 0$** (also called the Pólya distribution, widely used for overdispersed count data where $\text{Var} > \text{Mean}$—notice $\frac{rq}{p^2} = \frac{rq}{p}\cdot\frac{1}{p} > \frac{rq}{p}$!).

---

### 4.3 Relation to Sum of i.i.d. Geometrics, Mean, Variance, and MGF

Think of waiting for the $r$-th success as waiting for the 1st success ($G_1$), then waiting for the 2nd ($G_2$), up to the $r$-th ($G_r$). By independence and memorylessness, $G_1, G_2, \ldots, G_r$ are **i.i.d. $\text{Geometric}(p)$**!

**Convention A ($X = G_1 + G_2 + \cdots + G_r$, each $G_i \in \{1, 2, \ldots\}$):**

- **Mean:** $E[X] = \displaystyle\sum_{i=1}^{r} E[G_i] = \frac{r}{p}$.

- **Variance:** $\text{Var}(X) = \displaystyle\sum_{i=1}^{r} \text{Var}(G_i) = \frac{r(1 - p)}{p^2} = \frac{rq}{p^2}$.

- **MGF:** $M_X(t) = \displaystyle\prod_{i=1}^{r} M_{G_i}(t) = \left(\frac{p e^t}{1 - q e^t}\right)^r$, $\quad t < -\ln q$.

**Convention B ($Y = X - r = \sum_{i=1}^r (G_i - 1)$, failures before $r$-th success):**

- **Mean:** $E[Y] = \dfrac{r(1 - p)}{p} = \dfrac{rq}{p}$.

- **Variance:** $\text{Var}(Y) = \dfrac{r(1 - p)}{p^2} = \dfrac{rq}{p^2}$.

- **MGF:** $M_Y(t) = \left(\dfrac{p}{1 - q e^t}\right)^r$, $\quad t < -\ln q$.

**Shape Measures (identical for both $X$ and $Y$!):**

- **Skewness:** $\gamma_1 = \dfrac{2 - p}{\sqrt{rq}} = \dfrac{1 + q}{\sqrt{rq}}$ (right-skewed; approaches $0$ as $r \to \infty$).

- **Excess kurtosis:** $\gamma_2 = \dfrac{6 + p^2/q}{r} = \dfrac{6q + p^2}{rq}$.

- **Additivity (same $p$):** Independent $\text{NB}(r_1, p) + \text{NB}(r_2, p) \sim \text{NB}(r_1 + r_2, p)$ (immediate from MGFs!).

- **Special case:** Setting $r = 1$ recovers the Geometric distribution!

---

## 5. R Lab Tie-In (Convention B Only!)

| Distribution | R Functions (Failures $y = 0, 1, 2, \ldots$) | Lab Example |
| :--- | :--- | :--- |
| **Geometric** | `dgeom(y, prob)`, `pgeom(y, prob)`, `qgeom(u, prob)`, `rgeom(m, prob)` | `dgeom(3, 0.2)` = $P(Y = 3) = P(X = 4)$ |
| **Neg. Binomial** | `dnbinom(y, size = r, prob)`, `pnbinom(y, size = r, prob)`, `qnbinom(u, size = r, prob)`, `rnbinom(m, size = r, prob)` | `dnbinom(4, size = 3, prob = 0.4)` = $P(X = 7)$ |

- **Translation rule for R:** If a problem asks for $P(X = k)$ **total trials** until the $r$-th success, pass **`y = k - r`** into `dnbinom()` (or `k - 1` into `dgeom()`).

---

## 6. Fully Worked Examples

### Example 1: Geometric — Packet Retransmissions & Memorylessness

A wireless link transmits a packet successfully on each independent try with probability $p = 0.2$ ($q = 0.8$). Let $X$ be the number of **trials** until the first success ($X \in \{1, 2, \ldots\}$), and $Y = X - 1$ be the number of **failures** before the first success.

Find: **(a)** $P(X = 4)$, **(b)** $P(X \le 5)$, **(c)** $P(X > 7 \mid X > 4)$, **(d)** $E[X], E[Y], \text{Var}(X)$, skewness, and excess kurtosis.

**Solution.**

- **(a)** $P(X = 4) = P(Y = 3) = (0.8)^3 (0.2) = 0.512 \times 0.2 = 0.1024$.

- **(b)** $P(X \le 5) = 1 - (0.8)^5 = 1 - 0.32768 = 0.67232$.

- **(c)** By the **memoryless property**:

$$P(X > 7 \mid X > 4) = P(X > 3) = (0.8)^3 = 0.512.$$

  - *(Direct check: $\dfrac{P(X > 7)}{P(X > 4)} = \dfrac{(0.8)^7}{(0.8)^4} = (0.8)^3 = 0.512$. $\checkmark$)*

- **(d)** Summary metrics:

  - $E[X] = \dfrac{1}{0.2} = 5$ trials; $\quad E[Y] = \dfrac{0.8}{0.2} = 4$ failures.

  - $\text{Var}(X) = \text{Var}(Y) = \dfrac{0.8}{(0.2)^2} = \dfrac{0.8}{0.04} = 20$ ($\sigma = \sqrt{20} \approx 4.4721$).

  - $\gamma_1 = \dfrac{2 - 0.2}{\sqrt{0.8}} \approx +2.0125$; $\quad \gamma_2 = 6 + \dfrac{0.04}{0.8} = 6.05$.

---

### Example 2: Negative Binomial — Both Conventions Side by Side

A salesperson closes a deal on each independent call with probability $p = 0.4$ ($q = 0.6$). She needs $r = 3$ deals to hit her quota.

Find: **(a)** probability the 3rd deal happens on the **7th call** ($X = 7$), **(b)** probability she hits her quota within **at most 5 calls** ($X \le 5$), **(c)** mean, variance, skewness, and excess kurtosis for both $X$ and $Y$.

**Solution.**

- **(a)** $X = 7$ means $Y = 7 - 3 = 4$ failures before the 3rd success:

$$P(X = 7) = P(Y = 4) = \binom{7 - 1}{3 - 1}(0.4)^3 (0.6)^4 = \binom{6}{2}(0.064)(0.1296) = 15(0.0082944) \approx 0.12442.$$

  - *(In R: `dnbinom(4, size = 3, prob = 0.4)` $\to 0.124416$.)*

- **(b)** $X \le 5$ covers $X \in \{3, 4, 5\}$ (i.e., $Y \in \{0, 1, 2\}$):

  - $P(X = 3) = \binom{2}{2}(0.4)^3(0.6)^0 = 1(0.064) = 0.06400$.

  - $P(X = 4) = \binom{3}{2}(0.4)^3(0.6)^1 = 3(0.0384) = 0.11520$.

  - $P(X = 5) = \binom{4}{2}(0.4)^3(0.6)^2 = 6(0.02304) = 0.13824$.

  - Total: $P(X \le 5) = 0.06400 + 0.11520 + 0.13824 = 0.31744$.

- **(c)** Summary metrics:

  - Mean: $E[X] = \dfrac{3}{0.4} = 7.5$ calls; $\quad E[Y] = \dfrac{3(0.6)}{0.4} = 4.5$ failures.

  - Variance (same for both!): $\text{Var}(X) = \text{Var}(Y) = \dfrac{3(0.6)}{(0.4)^2} = \dfrac{1.8}{0.16} = 11.25$ ($\sigma \approx 3.3541$).

  - Skewness: $\gamma_1 = \dfrac{2 - 0.4}{\sqrt{3(0.6)}} = \dfrac{1.6}{\sqrt{1.8}} \approx +1.1926$.

  - Excess kurtosis: $\gamma_2 = \dfrac{6 + (0.4)^2/0.6}{3} \approx +2.0889$.

---

### Example 3: Generalized Binomial Coefficient Check & R Match

A test has pass probability $p = 0.6$ per attempt. Find the probability that the $r = 4$-th pass occurs after exactly $y = 5$ failures.

**Solution.**

- $P(Y = 5) = \dbinom{5 + 4 - 1}{5}(0.6)^4 (0.4)^5 = \dbinom{8}{5}(0.1296)(0.01024) = 56(0.001327104) \approx 0.07432$.

- Notice $\binom{-4}{5}(-1)^5 = \frac{(-4)(-5)(-6)(-7)(-8)}{120}(-1) = 56 = \binom{8}{5}$. $\checkmark$

- Matches R: `dnbinom(5, size = 4, prob = 0.6)` $\to 0.074318$.

---

## 7. Master Comparison Table: All Five Discrete Distributions

| Distribution | Models | Support | PMF | Mean | Variance | MGF $M(t)$ |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Bernoulli($p$)** | $1$ binary trial | $\{0, 1\}$ | $p^x q^{1-x}$ | $p$ | $pq$ | $q + pe^t$ |
| **Binomial($n, p$)** | Successes in fixed $n$ trials | $\{0, \ldots, n\}$ | $\binom{n}{k} p^k q^{n-k}$ | $np$ | $npq$ | $(q + pe^t)^n$ |
| **Poisson($\lambda$)** | Events in fixed interval | $\{0, 1, 2, \ldots\}$ | $\frac{e^{-\lambda}\lambda^k}{k!}$ | $\lambda$ | $\lambda$ | $e^{\lambda(e^t - 1)}$ |
| **Geometric($p$)** [trials $X$] | Trials to 1st success | $\{1, 2, 3, \ldots\}$ | $q^{k-1} p$ | $\frac{1}{p}$ | $\frac{q}{p^2}$ | $\frac{pe^t}{1 - qe^t}$ |
| **Geometric($p$)** [failures $Y$] | Failures before 1st success | $\{0, 1, 2, \ldots\}$ | $q^y p$ | $\frac{q}{p}$ | $\frac{q}{p^2}$ | $\frac{p}{1 - qe^t}$ |
| **Neg. Bin.($r, p$)** [trials $X$] | Trials to $r$-th success | $\{r, r+1, \ldots\}$ | $\binom{k-1}{r-1} p^r q^{k-r}$ | $\frac{r}{p}$ | $\frac{rq}{p^2}$ | $\left(\frac{pe^t}{1 - qe^t}\right)^r$ |
| **Neg. Bin.($r, p$)** [failures $Y$] | Failures before $r$-th success | $\{0, 1, 2, \ldots\}$ | $\binom{y+r-1}{y} p^r q^y$ | $\frac{rq}{p}$ | $\frac{rq}{p^2}$ | $\left(\frac{p}{1 - qe^t}\right)^r$ |

---

## 8. Common Mistakes and Misconceptions

- **Mixing up Convention A (total trials) and Convention B (failures before success).**

  - *Fix:* Before writing a formula, circle whether $X$ starts at $1$/$r$ ("on which trial") or $0$ ("how many failures before").

- **Forgetting to subtract $1$ (or $r$) when calling R's `dgeom` / `dnbinom`.**

  - *Fix:* `dgeom(k - 1, p)` gives $P(X = k)$; `dnbinom(k - r, r, p)` gives $P(X = k)$.

- **Writing $\binom{k}{r} p^r q^{k-r}$ for Negative Binomial instead of $\binom{k - 1}{r - 1} p^r q^{k-r}$.**

  - *Why it fails:* The **$k$-th trial is locked** as a success! Only the first $k - 1$ positions can be rearranged to place the remaining $r - 1$ successes.

- **Thinking the Geometric mean changes variance between Convention A and B.**

  - *Fix:* $Y = X - 1$ is a pure shift, so $\text{Var}(X) = \text{Var}(Y) = \frac{q}{p^2}$ identically (only the mean shifts by $1$).

- **Thinking Negative Binomial is memoryless for $r \ge 2$.**

  - *Fix:* Only $r = 1$ (Geometric) is memoryless! If $r = 3$, having already achieved $2$ successes leaves only $1$ to go—definitely *not* independent of the past.

---

## 9. Exam Notes

### Memorisation Checklist

- [ ] Both Geometric conventions: $X \in \{1, 2, \ldots\}$ ($E = 1/p$) vs. $Y \in \{0, 1, \ldots\}$ ($E = q/p$); same $\text{Var} = q/p^2$.
- [ ] Geometric CDF: $P(X \le k) = 1 - q^k$; $P(X > k) = q^k$.
- [ ] Memoryless proof: $P(X > s + t \mid X > s) = \frac{q^{s+t}}{q^s} = q^t = P(X > t)$.
- [ ] Both NB conventions: $X \in \{r, r+1, \ldots\}$ with $\binom{k-1}{r-1} p^r q^{k-r}$ ($E = r/p$) vs. $Y \in \{0, 1, \ldots\}$ with $\binom{y+r-1}{y} p^r q^y$ ($E = rq/p$).
- [ ] NB is the sum of $r$ i.i.d. Geometrics (gives $E$, $\text{Var}$, and MGF instantly!).
- [ ] R's `dgeom`/`dnbinom` ALWAYS count failures before success (Convention B).

### Likely Exam Questions and Short Answers

- **Q: Prove the memoryless property of the Geometric distribution.**

  - **A:** For $X \in \{1, 2, \ldots\}$, $P(X > k) = q^k$. Thus $P(X > s + t \mid X > s) = \dfrac{P(X > s + t)}{P(X > s)} = \dfrac{q^{s + t}}{q^s} = q^t = P(X > t)$ for all integers $s, t \ge 0$.

- **Q: Why is the binomial coefficient $\binom{k - 1}{r - 1}$ and not $\binom{k}{r}$ in the Negative Binomial PMF?**

  - **A:** Because the $k$-th trial must be the $r$-th success, leaving only $k - 1$ earlier trials among which the previous $r - 1$ successes can occur.

- **Q: Compare Binomial($n, p$) and Negative Binomial($r, p$).**

  - **A:** Binomial fixes the number of trials $n$ and treats the number of successes as random (finite support $\{0, \ldots, n\}$). Negative Binomial fixes the number of successes $r$ and treats the number of trials/failures as random (infinite support).

- **Q: If a Geometric variable has mean $4$ under the failures-before-success convention, what is $p$ and what is the variance?**

  - **A:** $\frac{1 - p}{p} = 4 \implies 1 - p = 4p \implies p = 0.2$. Variance $= \frac{1 - p}{p^2} = \frac{0.8}{0.04} = 20$.
