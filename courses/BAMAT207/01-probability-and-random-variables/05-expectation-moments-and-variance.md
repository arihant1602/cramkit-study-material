---
title: "Expectation, Moments, Variance, and MGFs"
summary: "Expected value, LOTUS, linearity of expectation with the indicator-variable trick, variance and standard deviation, raw and central moments with complete conversions, skewness, kurtosis, and Moment Generating Functions."
---

## 1. Plain-Language Intuition

A full PMF or PDF tells you *everything* about a random variable, but often you want compact numerical summaries—just like describing a physical object by its total mass, balance point, and shape:

- **Expectation $E[X]$ (mean $\mu$):** the **center of mass** (balance point) of the probability distribution. If you cut a cardboard cutout of the PDF curve, it balances on your finger at $x = \mu$.
- **Variance $\text{Var}(X)$ ($\sigma^2$):** the **moment of inertia** about the center of mass—how widely probability spreads away from $\mu$.
- **Skewness ($\gamma_1$ or $\beta_1$):** whether the distribution leans lopsidedly with a long tail to the right or to the left.
- **Kurtosis ($\beta_2$ or excess $\gamma_2$):** how heavy the tails and sharp the peak are relative to a normal (bell) curve.
- **Moment Generating Function $M_X(t)$:** a mathematical "barcode" function that packs *all* moments of $X$ into one expression—differentiate at $t = 0$ to unpack any moment on demand!

---

## 2. Mathematical Expectation (Mean)

### 2.1 Formal Definition

Let $X$ be a random variable with mean denoted $\mu = \mu_X = E[X]$:

- **Discrete RV** with PMF $p_X(x)$:
  $$E[X] = \sum_{x \in \mathcal{S}_X} x\,p_X(x), \qquad \text{provided } \sum_{x \in \mathcal{S}_X} |x|\,p_X(x) < \infty.$$
- **Continuous RV** with PDF $f_X(x)$:
  $$E[X] = \int_{-\infty}^{\infty} x\,f_X(x)\,dx, \qquad \text{provided } \int_{-\infty}^{\infty} |x|\,f_X(x)\,dx < \infty.$$

> [!NOTE]
> **Why require *absolute* convergence?** If $\sum |x|p(x) = \infty$ or $\int |x|f(x)\,dx = \infty$, the integral or series can depend on rearrangement or fail to converge altogether, so we say $E[X]$ **does not exist**. Classic example: the standard Cauchy PDF $f(x) = \dfrac{1}{\pi(1 + x^2)}$ on $(-\infty, \infty)$ is symmetric around $0$, yet $\int_{-\infty}^{\infty} \frac{|x|}{\pi(1 + x^2)}\,dx = \frac{2}{\pi}\int_0^{\infty} \frac{x}{1+x^2}\,dx = \infty$, so the Cauchy mean **does not exist**!

### 2.2 Law of the Unconscious Statistician (LOTUS)

Suppose you want the expected value of a function $Y = g(X)$ (such as $X^2$, $e^{tX}$, or $\sin X$). You do **not** need to derive the PMF or PDF of $Y$ first!

- **Discrete:** $E[g(X)] = \displaystyle\sum_{x \in \mathcal{S}_X} g(x)\,p_X(x)$ (provided $\sum |g(x)|p_X(x) < \infty$).
- **Continuous:** $E[g(X)] = \displaystyle\int_{-\infty}^{\infty} g(x)\,f_X(x)\,dx$ (provided $\int |g(x)|f_X(x)\,dx < \infty$).

**Proof (Discrete Case).** Group all $x \in \mathcal{S}_X$ that map to the same output value $y = g(x)$:
$$E[Y] = \sum_{y} y\,p_Y(y) = \sum_{y} y \left(\sum_{x : g(x) = y} p_X(x)\right) = \sum_{y} \sum_{x : g(x) = y} g(x)\,p_X(x) = \sum_{x \in \mathcal{S}_X} g(x)\,p_X(x). \qquad \blacksquare$$

*(For a jointly distributed pair $(X, Y)$, 2D LOTUS states $E[g(X, Y)] = \sum_x \sum_y g(x, y)p_{XY}(x, y)$ in the discrete case, and $\iint g(x, y)f_{XY}(x, y)\,dy\,dx$ in the continuous case.)*

### 2.3 Linearity of Expectation

**Theorem.** For any random variables $X, Y$ whose expectations exist and any real constants $a, b, c \in \mathbb{R}$:
$$E[aX + bY + c] = a\,E[X] + b\,E[Y] + c.$$

**Crucial fact:** Linearity holds **whether or not $X$ and $Y$ are independent!**

**Proof (Continuous Case; Discrete is identical with $\sum$ replacing $\int$):**
Using 2D LOTUS and the definition of marginal PDFs:
$$
\begin{aligned}
E[aX + bY + c] &= \int_{-\infty}^{\infty} \int_{-\infty}^{\infty} (ax + by + c)\,f_{XY}(x, y)\,dy\,dx \\
&= a \int_{-\infty}^{\infty} x \left(\int_{-\infty}^{\infty} f_{XY}(x, y)\,dy\right) dx + b \int_{-\infty}^{\infty} y \left(\int_{-\infty}^{\infty} f_{XY}(x, y)\,dx\right) dy + c \iint_{\mathbb{R}^2} f_{XY}(x, y)\,dy\,dx \\
&= a \int_{-\infty}^{\infty} x\,f_X(x)\,dx + b \int_{-\infty}^{\infty} y\,f_Y(y)\,dy + c(1) \\
&= a\,E[X] + b\,E[Y] + c. \qquad \blacksquare
\end{aligned}
$$

By induction, $E\!\left[\sum_{i=1}^{n} a_i X_i\right] = \sum_{i=1}^{n} a_i E[X_i]$ for any finite collection of RVs with finite means.

### 2.4 Special Product Rule (Requires Independence!)

If $X$ and $Y$ are **independent** (with finite means), then:
$$E[XY] = E[X]\,E[Y].$$
*(More generally, $E[g(X)h(Y)] = E[g(X)]\,E[h(Y)]$.)*

**Proof (Continuous):** Since $X \perp Y$, $f_{XY}(x, y) = f_X(x)f_Y(y)$, so the double integral factors:
$$E[XY] = \iint xy\,f_X(x)f_Y(y)\,dy\,dx = \left(\int x\,f_X(x)\,dx\right)\left(\int y\,f_Y(y)\,dy\right) = E[X]\,E[Y]. \qquad \blacksquare$$

*(Warning: In general, $E[g(X)] \ne g(E[X])$ for nonlinear $g$! For example, $E[X^2] \ge (E[X])^2$ with strict inequality whenever $X$ is not constant.)*

### 2.5 The Indicator-Variable Trick

An **indicator random variable** $I_A$ equals $1$ if event $A$ occurs and $0$ otherwise. Its expectation is simply:
$$E[I_A] = 1 \cdot P(A) + 0 \cdot P(A^c) = P(A).$$

Because linearity of expectation **does not require independence**, you can write a messy count $N = I_{A_1} + I_{A_2} + \cdots + I_{A_n}$ and immediately get $E[N] = \sum_{i=1}^n P(A_i)$!

*(See Example 5 below for the classic hat-matching problem!)*

---

## 3. Variance and Standard Deviation

### 3.1 Definitions

For a random variable $X$ with finite mean $\mu = E[X]$:

- **Variance:** $\text{Var}(X) = \sigma^2 = \sigma_X^2 = E\!\left[(X - \mu)^2\right]$ (units are the *square* of $X$'s units).
- **Standard deviation:** $\text{SD}(X) = \sigma = \sqrt{\text{Var}(X)} \ge 0$ (same units as $X$).
- **Coefficient of variation (when $\mu \ne 0$):** $\text{CV} = \dfrac{\sigma}{|\mu|}$ (dimensionless relative spread, often expressed as a percentage).

### 3.2 Shortcut (Computational) Formula and Proof

$$\text{Var}(X) = E[X^2] - (E[X])^2 = E[X^2] - \mu^2.$$

**Proof.** Expand the square and apply linearity of expectation (treating $\mu$ as a constant):
$$
\begin{aligned}
\text{Var}(X) &= E\!\left[(X - \mu)^2\right] = E\!\left[X^2 - 2\mu X + \mu^2\right] \\
&= E[X^2] - 2\mu\,E[X] + \mu^2 \\
&= E[X^2] - 2\mu^2 + \mu^2 \\
&= E[X^2] - \mu^2. \qquad \blacksquare
\end{aligned}
$$

### 3.3 Fundamental Properties of Variance

1. **Non-negativity:** $\text{Var}(X) \ge 0$ because $(X - \mu)^2 \ge 0$ always.
2. **Zero variance iff constant:** $\text{Var}(X) = 0 \iff P(X = \mu) = 1$ (a degenerate distribution putting all mass at one point).
3. **Shift invariance:** $\text{Var}(X + b) = \text{Var}(X)$ (shifting every value by $b$ shifts $\mu$ by $b$ too, leaving deviations unchanged!).
4. **Quadratic scaling:** $\text{Var}(aX + b) = a^2\,\text{Var}(X)$ (and therefore $\sigma_{aX + b} = |a|\,\sigma_X$!).

**Proof of Property 4:** Let $Y = aX + b$. By linearity, $\mu_Y = a\mu_X + b$, so $Y - \mu_Y = a(X - \mu_X)$. Therefore:
$$\text{Var}(aX + b) = E\!\left[(a(X - \mu_X))^2\right] = E\!\left[a^2(X - \mu_X)^2\right] = a^2 E\!\left[(X - \mu_X)^2\right] = a^2\,\text{Var}(X). \qquad \blacksquare$$

*(Note: Because $\text{Var}(X) \ge 0$, the shortcut formula also immediately gives $E[X^2] \ge (E[X])^2$!)*

5. **Standardization ($Z$-score):** If $\sigma > 0$, define $Z = \dfrac{X - \mu}{\sigma}$. Then:
   $$E[Z] = \frac{E[X] - \mu}{\sigma} = 0, \qquad \text{Var}(Z) = \frac{1}{\sigma^2}\text{Var}(X) = 1.$$

---

## 4. Moments: Raw, About Any Point, and Central

### 4.1 Definitions

For positive integer $r = 1, 2, 3, \ldots$:

| Type | Notation | Formula | Special Low-Order Values |
| :--- | :--- | :--- | :--- |
| **Raw moment (about origin $0$)** | $\mu_r'$ | $E[X^r]$ | $\mu_0' = 1$, $\mu_1' = \mu = E[X]$ |
| **Moment about arbitrary constant $a$** | $\mu_r'(a)$ (or $m_r$) | $E[(X - a)^r]$ | $\mu_0'(a) = 1$, $\mu_1'(a) = \mu - a$ |
| **Central moment (about mean $\mu$)** | $\mu_r$ | $E[(X - \mu)^r]$ | $\mu_0 = 1$, $\mu_1 = 0$, $\mu_2 = \sigma^2 = \text{Var}(X)$ |

*(Check: $\mu_1 = E[X - \mu] = E[X] - \mu = 0$ always! Also, for any distribution **symmetric** about $\mu$, every odd central moment vanishes: $\mu_3 = \mu_5 = \mu_7 = \cdots = 0$, provided it exists.)*

### 4.2 Exact Conversions: Raw $\to$ Central (Complete Derivations)

Use the binomial expansion $(X - \mu)^r = \sum_{k=0}^r \binom{r}{k} (-1)^k \mu^k X^{r-k}$ and apply linearity of expectation (remember $\mu = \mu_1'$):

- **Second central moment ($\mu_2$):**
  $$\mu_2 = E[(X - \mu)^2] = E[X^2 - 2\mu X + \mu^2] = \mu_2' - 2\mu(\mu) + \mu^2 = \mu_2' - \mu^2.$$

- **Third central moment ($\mu_3$):**
  $$
  \begin{aligned}
  \mu_3 = E[(X - \mu)^3] &= E[X^3 - 3\mu X^2 + 3\mu^2 X - \mu^3] \\
  &= \mu_3' - 3\mu\mu_2' + 3\mu^2(\mu) - \mu^3 \\
  &= \mu_3' - 3\mu\mu_2' + 2\mu^3.
  \end{aligned}
  $$

- **Fourth central moment ($\mu_4$):**
  $$
  \begin{aligned}
  \mu_4 = E[(X - \mu)^4] &= E[X^4 - 4\mu X^3 + 6\mu^2 X^2 - 4\mu^3 X + \mu^4] \\
  &= \mu_4' - 4\mu\mu_3' + 6\mu^2\mu_2' - 4\mu^3(\mu) + \mu^4 \\
  &= \mu_4' - 4\mu\mu_3' + 6\mu^2\mu_2' - 3\mu^4.
  \end{aligned}
  $$

**Shortcut for moments about an arbitrary point $a$:** Define $D = X - a$. Then $E[D] = \mu_1'(a) = \mu - a$, so the *mean* is $\mu = a + \mu_1'(a)$, and the deviations match identically: $D - E[D] = (X - a) - (\mu - a) = X - \mu$! Hence you can plug $\mu_1'(a), \mu_2'(a), \mu_3'(a), \mu_4'(a)$ straight into the **exact same three formulas above** to get $\mu_2, \mu_3, \mu_4$!

### 4.3 Exact Conversions: Central $\to$ Raw

Write $X = (X - \mu) + \mu$ and expand using $\mu_1 = 0$:

- $\mu_2' = E[((X-\mu)+\mu)^2] = \mu_2 + 2\mu(0) + \mu^2 = \mu_2 + \mu^2$.
- $\mu_3' = E[((X-\mu)+\mu)^3] = \mu_3 + 3\mu\mu_2 + 3\mu^2(0) + \mu^3 = \mu_3 + 3\mu\mu_2 + \mu^3$.
- $\mu_4' = E[((X-\mu)+\mu)^4] = \mu_4 + 4\mu\mu_3 + 6\mu^2\mu_2 + 4\mu^3(0) + \mu^4 = \mu_4 + 4\mu\mu_3 + 6\mu^2\mu_2 + \mu^4$.

---

## 5. Skewness and Kurtosis (Shape Coefficients)

Both skewness and kurtosis are **dimensionless** (invariant under shifting and positive scaling $aX + b$, $a > 0$), because the units cancel between numerator and denominator.

### 5.1 Skewness (Asymmetry)

- **Pearson's moment coefficient of skewness ($\beta_1$):**
  $$\beta_1 = \frac{\mu_3^2}{\mu_2^3} \ge 0.$$
  *(Note: $\beta_1$ loses the sign of the skew!)*
- **Signed coefficient of skewness ($\gamma_1$):**
  $$\gamma_1 = \frac{\mu_3}{\sigma^3} = \frac{\mu_3}{\mu_2^{3/2}} = \pm\sqrt{\beta_1}.$$

| Value of $\gamma_1$ | Shape | Tail Direction | Typical Unimodal Ordering |
| :--- | :--- | :--- | :--- |
| $\gamma_1 > 0$ | **Positively (right) skewed** | Longer/heavier tail to the **right** | $\text{Mode} < \text{Median} < \text{Mean}$ |
| $\gamma_1 = 0$ | **Symmetric** (e.g., Normal, Uniform) | Balanced tails | $\text{Mode} = \text{Median} = \text{Mean}$ (if unimodal) |
| $\gamma_1 < 0$ | **Negatively (left) skewed** | Longer/heavier tail to the **left** | $\text{Mean} < \text{Median} < \text{Mode}$ |

*(Note: $\gamma_1 = 0$ is necessary for symmetry, though rare asymmetric distributions can also achieve $\gamma_1 = 0$.)*

### 5.2 Kurtosis (Peakedness and Tail Heaviness)

- **Pearson's kurtosis coefficient ($\beta_2$):**
  $$\beta_2 = \frac{\mu_4}{\mu_2^2} = \frac{\mu_4}{\sigma^4}.$$
- **Excess kurtosis ($\gamma_2$):**
  $$\gamma_2 = \beta_2 - 3.$$

Why subtract $3$? Because a Normal (Gaussian) bell curve has exactly $\beta_2 = 3$, making it the standard benchmark:

| Term | $\beta_2$ | Excess $\gamma_2 = \beta_2 - 3$ | Meaning |
| :--- | :--- | :--- | :--- |
| **Leptokurtic** | $\beta_2 > 3$ | $\gamma_2 > 0$ | Heavier tails (more extreme outliers) and sharper peak than Normal (e.g., Exponential has $\beta_2 = 9$) |
| **Mesokurtic** | $\beta_2 = 3$ | $\gamma_2 = 0$ | Same tail weight benchmark as the Normal distribution |
| **Platykurtic** | $\beta_2 < 3$ | $\gamma_2 < 0$ | Lighter tails and flatter top than Normal (e.g., Continuous Uniform has $\beta_2 = 1.8$) |

*(Universal sanity-check inequality—Pearson's inequality: for **every** non-degenerate distribution with finite fourth moment, $\beta_2 \ge \beta_1 + 1$, with equality only for 2-point distributions! Always check this in exam problems: if your answer gives $\beta_2 < \beta_1 + 1$, you made an arithmetic error!)*

*(Lab connection: In Exploratory Data Analysis, R computes sample estimates of these exact four summary ideas—mean, variance, skewness, and kurtosis—to diagnose distribution shape before running hypothesis tests.)*

---

## 6. Moment Generating Function (MGF)

### 6.1 Definition

The **moment generating function (MGF)** of a random variable $X$ is
$$M_X(t) = E\!\left[e^{tX}\right] = \begin{cases} \displaystyle\sum_{x \in \mathcal{S}_X} e^{tx}\,p_X(x), & \text{if } X \text{ is discrete,} \\[10pt] \displaystyle\int_{-\infty}^{\infty} e^{tx}\,f_X(x)\,dx, & \text{if } X \text{ is continuous,} \end{cases}$$
provided this expectation is **finite for all $t$ in an open interval $(-h, h)$ containing $0$** (for some $h > 0$).

*(Note: $M_X(0) = E[e^0] = E[1] = 1$ always!)*

### 6.2 Extracting Raw Moments via Derivatives (Derivation)

Expand $e^{tX}$ as its Maclaurin series:
$$e^{tX} = 1 + tX + \frac{t^2 X^2}{2!} + \frac{t^3 X^3}{3!} + \cdots = \sum_{r=0}^{\infty} \frac{t^r}{r!} X^r.$$
Taking expectation term by term (justified when $M_X(t)$ is finite on $(-h, h)$):
$$M_X(t) = 1 + \mu_1'\,t + \mu_2'\,\frac{t^2}{2!} + \mu_3'\,\frac{t^3}{3!} + \cdots = \sum_{r=0}^{\infty} \mu_r'\,\frac{t^r}{r!}.$$

Therefore, the coefficient of $\dfrac{t^r}{r!}$ IS the $r$-th raw moment! Equivalently, differentiating $r$ times with respect to $t$ and setting $t = 0$:
$$\mu_r' = E[X^r] = \left.\frac{d^r}{dt^r} M_X(t)\right|_{t=0} = M_X^{(r)}(0).$$

Specifically: $E[X] = M_X'(0)$ and $E[X^2] = M_X''(0)$, so $\text{Var}(X) = M_X''(0) - [M_X'(0)]^2$.

### 6.3 Key Properties of MGFs (with Proofs)

1. **Affine Transformation Property:** For constants $a, b \in \mathbb{R}$,
   $$M_{aX + b}(t) = e^{bt}\,M_X(at).$$
   - *Proof:* $M_{aX+b}(t) = E[e^{t(aX+b)}] = E[e^{bt}\,e^{(at)X}] = e^{bt}\,E[e^{(at)X}] = e^{bt}\,M_X(at)$. $\blacksquare$

2. **Sum of Independent RVs:** If $X$ and $Y$ are **independent** (and their MGFs exist on a common interval around $0$), then:
   $$M_{X + Y}(t) = M_X(t)\,M_Y(t).$$
   - *Proof:* $M_{X+Y}(t) = E[e^{t(X+Y)}] = E[e^{tX}\,e^{tY}] = E[e^{tX}]\,E[e^{tY}] = M_X(t)\,M_Y(t)$, where the third equality uses independence! $\blacksquare$
   - Extends to $n$ mutually independent RVs: $M_{X_1 + \cdots + X_n}(t) = \prod_{i=1}^{n} M_{X_i}(t)$.

3. **Uniqueness Theorem:** If two random variables $X$ and $Y$ have MGFs that are finite on a common open interval $(-h, h)$ around $0$ and satisfy $M_X(t) = M_Y(t)$ for all $t \in (-h, h)$, then $X$ and $Y$ have the **exact same probability distribution** ($F_X(x) = F_Y(x)$ for all $x$).

   *(This theorem is the magic behind proving that the sum of independent Normals is Normal, independent Poissons is Poisson, and independent Bernoullis is Binomial! Note that some heavy-tailed RVs like the Cauchy—and even the Lognormal—do **not** have a finite MGF on any $(-h, h)$ around $0$, so MGFs do not exist for every RV.)*

4. **Bonus Shortcut — Cumulant Generating Function (CGF):** Define $K_X(t) = \ln M_X(t)$. Differentiating at $t = 0$ gives **cumulants** $\kappa_r = K_X^{(r)}(0)$:
   - $\kappa_1 = K_X'(0) = \dfrac{M_X'(0)}{M_X(0)} = \mu$ (mean),
   - $\kappa_2 = K_X''(0) = \dfrac{M_X''(0)M_X(0) - [M_X'(0)]^2}{[M_X(0)]^2} = \sigma^2$ (variance directly without subtracting later!),
   - $\kappa_3 = \mu_3$, and $\kappa_4 = \mu_4 - 3\mu_2^2$.

---

## 7. Fully Worked Examples

### Example 1: Discrete RV — Raw Moments, Central Moments, Skewness, Kurtosis

Let $X$ take values $\{0, 1, 2, 3\}$ with probabilities $p_X(0) = 0.1,\; p_X(1) = 0.3,\; p_X(2) = 0.4,\; p_X(3) = 0.2$.
Compute all four raw moments, all four central moments, $\sigma$, $\beta_1$, $\gamma_1$, $\beta_2$, and $\gamma_2$.

**Solution.**
Check $\sum p = 0.1 + 0.3 + 0.4 + 0.2 = 1.0$. Compute raw moments $\mu_r' = \sum x^r p(x)$:

- $\mu_1' = \mu = 0(0.1) + 1(0.3) + 2(0.4) + 3(0.2) = 0 + 0.3 + 0.8 + 0.6 = 1.7$.
- $\mu_2' = 0(0.1) + 1(0.3) + 4(0.4) + 9(0.2) = 0 + 0.3 + 1.6 + 1.8 = 3.7$.
- $\mu_3' = 0(0.1) + 1(0.3) + 8(0.4) + 27(0.2) = 0 + 0.3 + 3.2 + 5.4 = 8.9$.
- $\mu_4' = 0(0.1) + 1(0.3) + 16(0.4) + 81(0.2) = 0 + 0.3 + 6.4 + 16.2 = 22.9$.

Convert raw $\to$ central:
- $\mu_1 = 0$.
- $\mu_2 = \mu_2' - \mu^2 = 3.7 - (1.7)^2 = 3.7 - 2.89 = 0.81 = \frac{81}{100}$.
  Hence $\sigma = \sqrt{0.81} = 0.9$ exactly!
- $\mu_3 = \mu_3' - 3\mu\mu_2' + 2\mu^3 = 8.9 - 3(1.7)(3.7) + 2(1.7)^3 = 8.9 - 18.87 + 9.826 = -0.144 = -\frac{18}{125}$.
- $\mu_4 = \mu_4' - 4\mu\mu_3' + 6\mu^2\mu_2' - 3\mu^4 = 22.9 - 4(1.7)(8.9) + 6(2.89)(3.7) - 3(8.3521)$
  $= 22.9 - 60.52 + 64.158 - 25.0563 = 1.4817 = \frac{14817}{10000}$.

Shape coefficients:
- $\beta_1 = \dfrac{\mu_3^2}{\mu_2^3} = \dfrac{(-0.144)^2}{(0.81)^3} = \dfrac{0.020736}{0.531441} = \dfrac{256}{6561} \approx 0.0390$.
- $\gamma_1 = \dfrac{\mu_3}{\sigma^3} = \dfrac{-0.144}{0.729} = -\dfrac{16}{81} \approx -0.1975$ (slightly **left-skewed**).
- $\beta_2 = \dfrac{\mu_4}{\mu_2^2} = \dfrac{1.4817}{(0.81)^2} = \dfrac{1.4817}{0.6561} = \dfrac{4939}{2187} \approx 2.2583$ (**platykurtic** since $\beta_2 < 3$).
- Excess kurtosis: $\gamma_2 = \beta_2 - 3 \approx -0.7417$.
- Sanity check (Pearson's inequality): $\beta_2 = 2.2583 \ge \beta_1 + 1 = 1.0390$. Holds!

---

### Example 2: Continuous RV — Moments, Skewness, and Kurtosis

Let $X$ have PDF $f_X(x) = 3x^2$ for $0 \le x \le 1$, and $0$ otherwise. Compute $\mu_1', \mu_2', \mu_3', \mu_4'$, central moments $\mu_2, \mu_3, \mu_4$, and shape coefficients $\beta_1, \gamma_1, \beta_2, \gamma_2$.

**Solution.**
Check normalization: $\int_0^1 3x^2\,dx = [x^3]_0^1 = 1$.

Raw moments: $\mu_r' = \displaystyle\int_{0}^{1} x^r (3x^2)\,dx = 3\int_{0}^{1} x^{r+2}\,dx = \frac{3}{r + 3}$:
- $\mu_1' = \mu = \dfrac{3}{4}$
- $\mu_2' = \dfrac{3}{5}$
- $\mu_3' = \dfrac{3}{6} = \dfrac{1}{2}$
- $\mu_4' = \dfrac{3}{7}$

Central moments:
- $\mu_2 = \dfrac{3}{5} - \left(\dfrac{3}{4}\right)^2 = \dfrac{3}{5} - \dfrac{9}{16} = \dfrac{48 - 45}{80} = \dfrac{3}{80} = 0.0375$.
- $\mu_3 = \dfrac{1}{2} - 3\left(\dfrac{3}{4}\right)\left(\dfrac{3}{5}\right) + 2\left(\dfrac{27}{64}\right) = \dfrac{1}{2} - \dfrac{27}{20} + \dfrac{27}{32} = \dfrac{80 - 216 + 135}{160} = -\dfrac{1}{160}$.
- $\mu_4 = \dfrac{3}{7} - 4\left(\dfrac{3}{4}\right)\left(\dfrac{1}{2}\right) + 6\left(\dfrac{9}{16}\right)\left(\dfrac{3}{5}\right) - 3\left(\dfrac{81}{256}\right) = \dfrac{3}{7} - \dfrac{3}{2} + \dfrac{81}{40} - \dfrac{243}{256} = \dfrac{39}{8960}$.

Shape coefficients:
- $\beta_1 = \dfrac{(-1/160)^2}{(3/80)^3} = \dfrac{1/25600}{27/512000} = \dfrac{512000}{25600 \times 27} = \dfrac{20}{27} \approx 0.7407$.
- $\gamma_1 = -\sqrt{\dfrac{20}{27}} \approx -0.8607$ (**negatively / left-skewed**, matching the density climbing steeply near $x = 1$ with a long thin tail back to $0$!).
- $\beta_2 = \dfrac{39/8960}{(3/80)^2} = \dfrac{39/8960}{9/6400} = \dfrac{39 \times 6400}{8960 \times 9} = \dfrac{65}{21} \approx 3.0952$ (slightly **leptokurtic**).
- $\gamma_2 = \dfrac{65}{21} - 3 = \dfrac{2}{21} \approx +0.0952$.
- Sanity check: $\beta_2 = 3.0952 \ge \beta_1 + 1 = 1.7407$. Holds!

---

### Example 3: MGF of the Exponential and Bernoulli Distributions

**(a) Continuous:** Let $f_X(x) = \lambda e^{-\lambda x}$ for $x \ge 0$ ($\lambda > 0$). Find $M_X(t)$, extract $\mu_1', \mu_2', \mu_3', \mu_4'$, and find $\text{Var}(X)$, $\gamma_1$, and $\beta_2$.

**Solution.**
$$M_X(t) = \int_{0}^{\infty} e^{tx}\,\lambda e^{-\lambda x}\,dx = \lambda \int_{0}^{\infty} e^{-(\lambda - t)x}\,dx.$$
This integral converges **only when $\lambda - t > 0$, i.e., $t < \lambda$** (an open interval containing $0$ since $\lambda > 0$!):
$$M_X(t) = \lambda\left[\frac{e^{-(\lambda - t)x}}{-(\lambda - t)}\right]_{0}^{\infty} = \frac{\lambda}{\lambda - t} = \left(1 - \frac{t}{\lambda}\right)^{-1}, \qquad t < \lambda.$$

**Method A (Series expansion — super fast!):** For $|t| < \lambda$, use $\frac{1}{1 - u} = \sum_{r=0}^{\infty} u^r$:
$$M_X(t) = \sum_{r=0}^{\infty} \frac{t^r}{\lambda^r} = \sum_{r=0}^{\infty} \left(\frac{r!}{\lambda^r}\right)\frac{t^r}{r!}.$$
Reading off coefficients of $\frac{t^r}{r!}$ immediately yields $\mu_r' = \dfrac{r!}{\lambda^r}$!
- $\mu_1' = \dfrac{1}{\lambda}$, $\quad \mu_2' = \dfrac{2}{\lambda^2}$, $\quad \mu_3' = \dfrac{6}{\lambda^3}$, $\quad \mu_4' = \dfrac{24}{\lambda^4}$.

*(Method B verification via derivatives: $M'(t) = \lambda(\lambda - t)^{-2} \implies M'(0) = \lambda^{-1}$; $M''(t) = 2\lambda(\lambda - t)^{-3} \implies M''(0) = 2\lambda^{-2}$; $M'''(t) = 6\lambda(\lambda-t)^{-4} \implies 6\lambda^{-3}$; $M^{(4)}(t) = 24\lambda(\lambda-t)^{-5} \implies 24\lambda^{-4}$. Identical!)*

Central moments and shape coefficients:
- $\mu_2 = \text{Var}(X) = \dfrac{2}{\lambda^2} - \dfrac{1}{\lambda^2} = \dfrac{1}{\lambda^2}$ (so $\sigma = \frac{1}{\lambda}$).
- $\mu_3 = \dfrac{6}{\lambda^3} - 3\left(\dfrac{1}{\lambda}\right)\left(\dfrac{2}{\lambda^2}\right) + 2\left(\dfrac{1}{\lambda^3}\right) = \dfrac{2}{\lambda^3}$.
- $\mu_4 = \dfrac{24}{\lambda^4} - 4\left(\dfrac{1}{\lambda}\right)\left(\dfrac{6}{\lambda^3}\right) + 6\left(\dfrac{1}{\lambda^2}\right)\left(\dfrac{2}{\lambda^2}\right) - 3\left(\dfrac{1}{\lambda^4}\right) = \dfrac{9}{\lambda^4}$.
- $\gamma_1 = \dfrac{2/\lambda^3}{(1/\lambda)^3} = 2$ ($\beta_1 = 4$, strongly right-skewed!).
- $\beta_2 = \dfrac{9/\lambda^4}{(1/\lambda^2)^2} = 9$ ($\gamma_2 = 6$, strongly leptokurtic!). Notice $\lambda$ cancelled completely!

**(b) Discrete:** Let $X \sim \text{Bernoulli}(p)$ ($P(X = 1) = p$, $P(X = 0) = q = 1 - p$). Then:
$$M_X(t) = q e^{0} + p e^{t} = q + p e^t.$$
For $S_n = X_1 + \cdots + X_n$ (sum of $n$ independent copies, i.e., Binomial$(n, p)$):
$$M_{S_n}(t) = \prod_{i=1}^{n} M_{X_i}(t) = (q + p e^t)^n.$$
Differentiating:
- $M_{S_n}'(t) = n(q + pe^t)^{n-1}(pe^t) \implies E[S_n] = M_{S_n}'(0) = n(1)^{n-1}p = np$.
- $M_{S_n}''(t) = n(n-1)(q + pe^t)^{n-2}(pe^t)^2 + n(q + pe^t)^{n-1}(pe^t) \implies E[S_n^2] = n(n-1)p^2 + np$.
- $\text{Var}(S_n) = n(n-1)p^2 + np - n^2 p^2 = np - np^2 = np(1 - p) = npq$.

---

### Example 4: Converting Moments About an Arbitrary Point $a = 2$

The first four moments of a distribution about the value $a = 2$ are $\mu_1'(2) = 1$, $\mu_2'(2) = 9$, $\mu_3'(2) = 57$, and $\mu_4'(2) = 401$. Find the mean, variance, $\mu_3$, $\mu_4$, $\beta_1$, $\gamma_1$, $\beta_2$, and $\gamma_2$, and interpret the shape.

*(Note: These are genuinely valid moments—for example, they belong to $P(X=1) = \frac{1}{2}, P(X=3) = \frac{1}{3}, P(X=9) = \frac{1}{6}$.)*

**Solution.**
- **Mean:** $\mu = a + \mu_1'(2) = 2 + 1 = 3$.
- **Variance ($\mu_2$):** $\mu_2 = \mu_2'(2) - [\mu_1'(2)]^2 = 9 - 1^2 = 8$. (So $\sigma = \sqrt{8} = 2\sqrt{2} \approx 2.8284$.)
- **Third central moment ($\mu_3$):**
  $$\mu_3 = 57 - 3(1)(9) + 2(1)^3 = 57 - 27 + 2 = 32.$$
- **Fourth central moment ($\mu_4$):**
  $$\mu_4 = 401 - 4(1)(57) + 6(1)^2(9) - 3(1)^4 = 401 - 228 + 54 - 3 = 224.$$
- **Skewness:**
  $$\beta_1 = \frac{\mu_3^2}{\mu_2^3} = \frac{32^2}{8^3} = \frac{1024}{512} = 2, \qquad \gamma_1 = +\sqrt{2} \approx +1.4142 \text{ (strongly right-skewed)}.$$
- **Kurtosis:**
  $$\beta_2 = \frac{\mu_4}{\mu_2^2} = \frac{224}{64} = \frac{7}{2} = 3.5, \qquad \gamma_2 = 3.5 - 3 = +0.5 \text{ (moderately leptokurtic)}.$$
- **Sanity check:** $\beta_2 = 3.5 \ge \beta_1 + 1 = 3.0$. Holds!

---

### Example 5: Linearity of Expectation + Indicator Trick (Hat-Matching Problem)

At a conference, $n$ people drop their identical-looking badges in a bowl. Each person draws one badge uniformly at random (a random permutation of $\{1, 2, \ldots, n\}$). Find the expected number of people $N$ who get their **own** badge back.

**Solution.**
Define indicator random variables $I_i$ for $i = 1, 2, \ldots, n$:
$$I_i = \begin{cases} 1, & \text{if person } i \text{ draws their own badge,} \\ 0, & \text{otherwise.} \end{cases}$$
Then $N = I_1 + I_2 + \cdots + I_n$. Notice the $I_i$ are **NOT independent** (if $n - 1$ people get their own badges, the last person *must* get theirs too!). Yet linearity of expectation does **not** require independence:
$$E[N] = \sum_{i=1}^{n} E[I_i] = \sum_{i=1}^{n} P(\text{person } i \text{ gets badge } i).$$
By symmetry, each of the $n$ badges is equally likely to land in person $i$'s hand, so $P(I_i = 1) = \dfrac{1}{n}$ for every $i$. Therefore:
$$E[N] = \sum_{i=1}^{n} \frac{1}{n} = n \cdot \frac{1}{n} = 1!$$
Remarkably, whether $n = 5$ or $n = 5{,}000{,}000$, the expected number of matches is **always exactly $1$**!

---

## 8. Common Mistakes and Misconceptions

1. **Writing $E[X^2] = (E[X])^2$ or $\text{Var}(X) = E[X^2]$.**
   - *Fix:* $E[X^2] - (E[X])^2 = \text{Var}(X) \ge 0$. Equality only holds when $X$ is constant!
2. **Writing $\text{Var}(aX + b) = a\,\text{Var}(X) + b$.**
   - *Fix:* Adding a constant $b$ never changes spread, and scaling by $a$ multiplies variance by **$a^2$**: $\text{Var}(aX + b) = a^2\text{Var}(X)$ (so even $\text{Var}(-X) = (-1)^2\text{Var}(X) = +\text{Var}(X)$!).
3. **Forgetting to evaluate $M_X^{(r)}(t)$ at $t = 0$.**
   - *Fix:* $M_X^{(r)}(t)$ is a function of $t$; only $M_X^{(r)}(0)$ equals $\mu_r'$.
4. **Assuming $M_X^{(r)}(0)$ gives central moments.**
   - *Fix:* MGF derivatives give **raw** moments $\mu_r' = E[X^r]$ about $0$, NOT central moments $\mu_r$! Convert $\mu_2 = \mu_2' - \mu^2$ afterwards.
5. **Forgetting the domain condition ($t < \lambda$) when computing an MGF.**
   - *Fix:* To guarantee the uniqueness theorem and differentiation at $0$, always state the open interval around $0$ where $M_X(t) < \infty$.
6. **Getting a negative variance or $\beta_2 < \beta_1 + 1$.**
   - *Fix:* Both are mathematically impossible—immediately recheck your arithmetic for a sign mistake in $\mu_3$ or $\mu_4$!
7. **Forgetting $\mu_4 = \mu_4' - 4\mu\mu_3' + 6\mu^2\mu_2' - 3\mu^4$ ends in $-3\mu^4$ (not $+\mu^4$!).**
   - *Why:* Combining $-4\mu^3(\mu) + \mu^4 = -3\mu^4$! Same reason $\mu_3$ ends in $+2\mu^3$ (from $+3\mu^3 - \mu^3$).

---

## 9. Exam Notes

### Memorisation Checklist

- [ ] $E[X] = \sum x p(x)$ or $\int x f(x)\,dx$ (requires absolute convergence); LOTUS $E[g(X)] = \sum g(x)p(x)$ or $\int g(x)f(x)\,dx$.
- [ ] Linearity $E[aX + bY + c] = aE[X] + bE[Y] + c$ (NO independence needed!).
- [ ] $\text{Var}(X) = E[(X - \mu)^2] = E[X^2] - (E[X])^2$; $\text{Var}(aX + b) = a^2\text{Var}(X)$; $\sigma_{aX+b} = |a|\sigma_X$.
- [ ] Conversions: $\mu_2 = \mu_2' - \mu^2$; $\mu_3 = \mu_3' - 3\mu\mu_2' + 2\mu^3$; $\mu_4 = \mu_4' - 4\mu\mu_3' + 6\mu^2\mu_2' - 3\mu^4$ (and $\mu = a + \mu_1'(a)$).
- [ ] Skewness: $\beta_1 = \mu_3^2/\mu_2^3$, $\gamma_1 = \mu_3/\sigma^3$.
- [ ] Kurtosis: $\beta_2 = \mu_4/\mu_2^2$, excess $\gamma_2 = \beta_2 - 3$ (lepto $>3$, meso $=3$, platy $<3$).
- [ ] Pearson check: $\beta_2 \ge \beta_1 + 1$.
- [ ] MGF: $M_X(t) = E[e^{tX}]$, $\mu_r' = M_X^{(r)}(0)$, $M_{aX+b}(t) = e^{bt}M_X(at)$, $M_{X+Y}(t) = M_X(t)M_Y(t)$ (for independent $X, Y$).

### Likely Exam Questions and Short Answers

1. **Q: Prove that $\text{Var}(X) = E[X^2] - (E[X])^2$ and $\text{Var}(aX + b) = a^2\text{Var}(X)$.**
   **A:** Expand $E[(X - \mu)^2] = E[X^2] - 2\mu E[X] + \mu^2 = E[X^2] - \mu^2$. For $Y = aX + b$, $\mu_Y = a\mu + b$, so $Y - \mu_Y = a(X - \mu)$, giving $E[a^2(X - \mu)^2] = a^2\text{Var}(X)$.

2. **Q: Does linearity of expectation $E[X + Y] = E[X] + E[Y]$ require $X$ and $Y$ to be independent? What about $E[XY] = E[X]E[Y]$?**
   **A:** Linearity $E[X + Y] = E[X] + E[Y]$ holds for *all* RVs with finite means (no independence needed). Product factorization $E[XY] = E[X]E[Y]$ *does* require independence (or more generally, $\text{Cov}(X, Y) = 0$).

3. **Q: What does $\gamma_1 < 0$ and $\beta_2 = 4.2$ tell you about a distribution?**
   **A:** It is negatively (left) skewed ($\gamma_1 < 0$, longer tail to the left) and leptokurtic ($\beta_2 > 3$, excess kurtosis $\gamma_2 = +1.2$, heavier tails than a normal curve).

4. **Q: State the MGF property for a sum of independent RVs and prove it.**
   **A:** For independent $X, Y$, $M_{X+Y}(t) = E[e^{t(X+Y)}] = E[e^{tX}e^{tY}] = E[e^{tX}]E[e^{tY}] = M_X(t)M_Y(t)$ (using independence for the factorization).

5. **Q: Why can a distribution fail to have a finite mean even if its PDF is symmetric around $0$?**
   **A:** Expectation requires absolute convergence $\int_{-\infty}^{\infty} |x|f(x)\,dx < \infty$. The Cauchy PDF $f(x) = \frac{1}{\pi(1+x^2)}$ is symmetric around $0$, yet its tails decay too slowly ($\sim 1/x^2$), so $\int |x|f(x)\,dx = \infty$ and $E[X]$ does not exist.
