---
title: "Covariance, Correlation, Conditional Expectation, and Independence"
summary: "Covariance and its bilinearity, variance of linear combinations, Pearson correlation with full Cauchy-Schwarz proof, why uncorrelated does not imply independent (discrete and continuous counterexamples), conditional expectation, Tower Property, and Law of Total Variance."
---

## 1. Plain-Language Intuition

Variance measures how far a single variable swings around its mean. **Covariance** asks the joint question for two variables $(X, Y)$: *when $X$ rises above its average, does $Y$ tend to rise above its average too ($\text{Cov} > 0$), fall below its average ($\text{Cov} < 0$), or wander indifferently ($\text{Cov} = 0$)?*

Covariance has one annoying drawback: its value depends on **units**. Measuring height in centimeters instead of meters multiplies covariance by $100$! Dividing by $\sigma_X \sigma_Y$ strips away all units and compresses the measure onto a universal scale from $-1$ to $+1$: that is **Pearson's correlation coefficient $\rho_{XY}$**.

Finally, **conditional expectation** $E[Y \mid X]$ gives the best average prediction for $Y$ once you observe $X$, and its two landmark identities—the **Tower Property** and the **Law of Total Variance**—let you break daunting two-stage problems into tiny, effortless pieces.

---

## 2. Covariance

### 2.1 Definition and Shortcut Formula

Let $X$ and $Y$ be jointly distributed random variables with finite variances and means $\mu_X = E[X]$, $\mu_Y = E[Y]$. The **covariance** of $X$ and $Y$ is:
$$\text{Cov}(X, Y) = E\!\left[(X - \mu_X)(Y - \mu_Y)\right].$$

**Shortcut (Computational) Formula:**
$$\text{Cov}(X, Y) = E[XY] - E[X]\,E[Y] = E[XY] - \mu_X \mu_Y.$$

**Proof.** Expand the product and apply linearity of expectation:
$$
\begin{aligned}
\text{Cov}(X, Y) &= E\!\left[XY - \mu_Y X - \mu_X Y + \mu_X \mu_Y\right] \\
&= E[XY] - \mu_Y E[X] - \mu_X E[Y] + \mu_X \mu_Y \\
&= E[XY] - \mu_X \mu_Y - \mu_X \mu_Y + \mu_X \mu_Y \\
&= E[XY] - \mu_X \mu_Y. \qquad \blacksquare
\end{aligned}
$$

*(Units check: if $X$ is in meters and $Y$ is in kilograms, $\text{Cov}(X, Y)$ is in $\text{m}\cdot\text{kg}$!)*

### 2.2 Complete Properties of Covariance (with Proofs)

1. **Symmetry:** $\text{Cov}(X, Y) = \text{Cov}(Y, X)$. *(Follows from commutativity of multiplication.)*
2. **Self-covariance is variance:** $\text{Cov}(X, X) = E[(X - \mu_X)^2] = \text{Var}(X)$.
3. **Covariance with a constant is zero:** $\text{Cov}(X, c) = E[cX] - E[X]\,c = cE[X] - cE[X] = 0$.
4. **Translation invariance:** $\text{Cov}(X + a, Y + b) = \text{Cov}(X, Y)$.
   - *Proof:* $(X + a) - E[X + a] = (X + a) - (\mu_X + a) = X - \mu_X$, and similarly for $Y + b$. The constants vanish identically! $\blacksquare$
5. **Scaling:** $\text{Cov}(aX, bY) = ab\,\text{Cov}(X, Y)$.
   - *Proof:* $E[(aX - a\mu_X)(bY - b\mu_Y)] = ab\,E[(X - \mu_X)(Y - \mu_Y)] = ab\,\text{Cov}(X, Y)$. $\blacksquare$
6. **Additivity in each slot (Bilinearity):**
   $$\text{Cov}(X + Z, Y) = \text{Cov}(X, Y) + \text{Cov}(Z, Y).$$
   - *Proof:* $E[((X - \mu_X) + (Z - \mu_Z))(Y - \mu_Y)] = E[(X - \mu_X)(Y - \mu_Y)] + E[(Z - \mu_Z)(Y - \mu_Y)]$. $\blacksquare$
   - **General bilinearity:** For constants $a_1, \ldots, a_m$ and $b_1, \ldots, b_n$:
     $$\text{Cov}\!\left(\sum_{i=1}^{m} a_i X_i,\; \sum_{j=1}^{n} b_j Y_j\right) = \sum_{i=1}^{m} \sum_{j=1}^{n} a_i b_j\,\text{Cov}(X_i, Y_j).$$

---

## 3. Variance of Linear Combinations

### 3.1 Two Random Variables

For any constants $a, b \in \mathbb{R}$:
$$\text{Var}(aX + bY) = a^2\,\text{Var}(X) + b^2\,\text{Var}(Y) + 2ab\,\text{Cov}(X, Y).$$

**Proof.** Apply $\text{Var}(W) = \text{Cov}(W, W)$ and bilinearity:
$$
\begin{aligned}
\text{Var}(aX + bY) &= \text{Cov}(aX + bY,\; aX + bY) \\
&= a^2\text{Cov}(X, X) + ab\,\text{Cov}(X, Y) + ba\,\text{Cov}(Y, X) + b^2\text{Cov}(Y, Y) \\
&= a^2\text{Var}(X) + b^2\text{Var}(Y) + 2ab\,\text{Cov}(X, Y). \qquad \blacksquare
\end{aligned}
$$

Special cases:
- $\text{Var}(X + Y) = \text{Var}(X) + \text{Var}(Y) + 2\,\text{Cov}(X, Y)$
- $\text{Var}(X - Y) = \text{Var}(X) + \text{Var}(Y) - 2\,\text{Cov}(X, Y)$

> [!CAUTION]
> **Huge exam trap!** If $X$ and $Y$ are **independent** (or merely uncorrelated, $\text{Cov}(X, Y) = 0$):
> $$\text{Var}(X + Y) = \text{Var}(X) + \text{Var}(Y) \qquad \text{AND} \qquad \text{Var}(X - Y) = \text{Var}(X) + \text{Var}(Y)!$$
> Variances **ADD** even when you *subtract* independent random variables, because $(-1)^2 = +1$! Subtracting two independent noisy measurements makes the error *bigger*, never smaller.

### 3.2 General Sum of $n$ Random Variables

$$\text{Var}\!\left(\sum_{i=1}^{n} a_i X_i\right) = \sum_{i=1}^{n} a_i^2\,\text{Var}(X_i) + 2 \sum_{1 \le i < j \le n} a_i a_j\,\text{Cov}(X_i, X_j).$$

If $X_1, \ldots, X_n$ are **pairwise uncorrelated** (in particular, if mutually independent):
$$\text{Var}\!\left(\sum_{i=1}^{n} a_i X_i\right) = \sum_{i=1}^{n} a_i^2\,\text{Var}(X_i).$$

*(Matrix form preview: For a random vector $\mathbf{X} = (X_1, \ldots, X_n)^T$, the **covariance matrix** $\Sigma$ has entries $\Sigma_{ij} = \text{Cov}(X_i, X_j)$, with variances along the diagonal, and $\text{Var}(\mathbf{a}^T \mathbf{X}) = \mathbf{a}^T \Sigma \mathbf{a}$.)*

---

## 4. Pearson Correlation Coefficient

### 4.1 Formal Definition

For random variables $X, Y$ with finite, strictly positive variances ($\sigma_X > 0$ and $\sigma_Y > 0$), the **Pearson correlation coefficient** is:
$$\rho_{XY} = \text{Corr}(X, Y) = \frac{\text{Cov}(X, Y)}{\sigma_X \sigma_Y} = \frac{E[(X - \mu_X)(Y - \mu_Y)]}{\sqrt{\text{Var}(X)\,\text{Var}(Y)}} = E\!\left[\left(\frac{X - \mu_X}{\sigma_X}\right)\left(\frac{Y - \mu_Y}{\sigma_Y}\right)\right].$$

So $\rho_{XY}$ is literally the **covariance of the standardized $Z$-scores** $Z_X$ and $Z_Y$! It is dimensionless (unitless).

### 4.2 Cauchy-Schwarz Inequality and Proof that $-1 \le \rho_{XY} \le 1$

**Lemma (Cauchy-Schwarz Inequality).** For any two random variables $U, V$ with finite second moments ($E[U^2] < \infty, E[V^2] < \infty$):
$$\left(E[UV]\right)^2 \le E[U^2]\,E[V^2], \qquad \text{i.e.,} \qquad |E[UV]| \le \sqrt{E[U^2]\,E[V^2]}.$$

**Proof.** Assume $E[V^2] > 0$ (if $E[V^2] = 0$, then $P(V = 0) = 1$, so $E[UV] = 0$ and equality holds trivially). For every real number $t \in \mathbb{R}$, the square $(U + tV)^2 \ge 0$, so taking expectation gives a non-negative quadratic in $t$:
$$q(t) = E\!\left[(U + tV)^2\right] = E[V^2]\,t^2 + 2E[UV]\,t + E[U^2] \ge 0 \qquad \text{for all } t \in \mathbb{R}.$$
A quadratic $At^2 + Bt + C$ with $A > 0$ is everywhere non-negative if and only if it has at most one real root—i.e., its **discriminant** satisfies $\Delta = B^2 - 4AC \le 0$:
$$(2E[UV])^2 - 4\,E[V^2]\,E[U^2] \le 0 \implies (E[UV])^2 \le E[U^2]\,E[V^2]. \qquad \blacksquare$$

**Proof of $-1 \le \rho_{XY} \le 1$:** Set $U = X - \mu_X$ and $V = Y - \mu_Y$. Then $E[UV] = \text{Cov}(X, Y)$, $E[U^2] = \sigma_X^2$, and $E[V^2] = \sigma_Y^2$. By Cauchy-Schwarz:
$$\left(\text{Cov}(X, Y)\right)^2 \le \sigma_X^2 \sigma_Y^2 \implies \rho_{XY}^2 = \frac{(\text{Cov}(X, Y))^2}{\sigma_X^2 \sigma_Y^2} \le 1 \implies -1 \le \rho_{XY} \le 1. \qquad \blacksquare$$

### 4.3 Exact Characterization of $\rho_{XY} = \pm 1$

**Theorem.** For $\sigma_X, \sigma_Y > 0$, we have $|\rho_{XY}| = 1$ **if and only if** there exist constants $a \ne 0$ and $b \in \mathbb{R}$ such that
$$P(Y = aX + b) = 1.$$
Specifically:
- $\rho_{XY} = +1 \iff P(Y = aX + b) = 1$ with $a > 0$ (exact positive linear relationship).
- $\rho_{XY} = -1 \iff P(Y = aX + b) = 1$ with $a < 0$ (exact negative linear relationship).

**Proof.** Return to the quadratic $q(t) = E[(U + tV)^2] \ge 0$ with $U = X - \mu_X, V = Y - \mu_Y$.
We get $|\rho_{XY}| = 1 \iff \Delta = 0 \iff$ there exists a real root $t_0 = -\dfrac{E[UV]}{E[V^2]} = -\dfrac{\text{Cov}(X, Y)}{\sigma_Y^2} \ne 0$ such that
$$E\!\left[(U + t_0 V)^2\right] = 0.$$
Because $(U + t_0 V)^2 \ge 0$, its expectation is $0$ iff $P(U + t_0 V = 0) = 1$, i.e., $V = -\frac{1}{t_0} U$ with probability $1$. Setting $a = -\frac{1}{t_0} = \frac{\sigma_Y^2}{\text{Cov}(X, Y)}$ (which has the **same sign** as $\text{Cov}(X, Y)$ and $\rho_{XY}$!) and $b = \mu_Y - a\mu_X$, we get $Y = aX + b$ with probability $1$. Conversely, if $Y = aX + b$ with $a \ne 0$, direct computation gives $\rho_{XY} = \frac{a\sigma_X^2}{\sigma_X |a|\sigma_X} = \frac{a}{|a|} = \operatorname{sgn}(a) \in \{-1, +1\}$. $\blacksquare$

### 4.4 Affine Invariance of Correlation

For constants $a, c \ne 0$ and any $b, d \in \mathbb{R}$:
$$\rho_{aX + b,\; cY + d} = \operatorname{sgn}(ac)\,\rho_{XY} = \begin{cases} +\rho_{XY}, & \text{if } ac > 0, \\ -\rho_{XY}, & \text{if } ac < 0. \end{cases}$$

**Proof.**
$$\rho_{aX+b,\; cY+d} = \frac{\text{Cov}(aX + b, cY + d)}{\sigma_{aX+b}\,\sigma_{cY+d}} = \frac{ac\,\text{Cov}(X, Y)}{|a|\sigma_X\,|c|\sigma_Y} = \frac{ac}{|ac|}\,\rho_{XY} = \operatorname{sgn}(ac)\,\rho_{XY}. \qquad \blacksquare$$
Changing units (Celsius to Fahrenheit, meters to feet) never changes the magnitude of $\rho_{XY}$!

---

## 5. Independence vs. Uncorrelatedness (Classic Exam Theorem!)

Two random variables with finite variances are called **uncorrelated** if $\text{Cov}(X, Y) = 0$ (equivalently, $\rho_{XY} = 0$, or $E[XY] = E[X]E[Y]$).

### 5.1 Forward Direction: Independence $\implies$ Uncorrelatedness

**Theorem.** If $X$ and $Y$ are independent (with finite variances), then $\text{Cov}(X, Y) = 0$ and $\rho_{XY} = 0$.

**Proof.** Independence implies $E[XY] = E[X]\,E[Y]$. Substituting into the covariance shortcut gives:
$$\text{Cov}(X, Y) = E[XY] - E[X]\,E[Y] = E[X]\,E[Y] - E[X]\,E[Y] = 0.$$
Therefore (assuming $\sigma_X, \sigma_Y > 0$), $\rho_{XY} = 0 / (\sigma_X \sigma_Y) = 0$. $\blacksquare$

### 5.2 Converse Is FALSE: Uncorrelated $\not\Rightarrow$ Independent!

Why? Because **covariance and correlation measure only *linear* association!** Two variables can have a *perfect deterministic nonlinear* relationship (like $Y = X^2$!) and still have $\rho_{XY} = 0$!

#### Classic Discrete Counterexample
Let $X$ take values $\{-1, 0, 1\}$ with equal probability $\frac{1}{3}$ each, and define $Y = X^2$.

- Marginal of $Y$: $Y = 0$ (when $X = 0$) with probability $\frac{1}{3}$, and $Y = 1$ (when $X = -1$ or $1$) with probability $\frac{2}{3}$.
- $E[X] = (-1)\frac{1}{3} + 0\frac{1}{3} + 1\frac{1}{3} = 0$.
- $XY = X^3 = X$ (since $(-1)^3 = -1, 0^3 = 0, 1^3 = 1$), so $E[XY] = E[X^3] = 0$.
- $\text{Cov}(X, Y) = E[XY] - E[X]E[Y] = 0 - 0 \cdot \frac{2}{3} = 0 \implies \rho_{XY} = 0$ (**uncorrelated!**).
- **Yet $X$ and $Y$ are completely dependent!** Check the joint PMF at $(0, 1)$:
  $$P(X = 0, Y = 1) = 0, \qquad \text{whereas} \qquad P(X = 0)\,P(Y = 1) = \frac{1}{3} \cdot \frac{2}{3} = \frac{2}{9} \ne 0!$$
  In fact, knowing $X$ determines $Y$ with $100\%$ certainty!

#### Classic Continuous Counterexample
Let $X \sim \text{Uniform}(-1, 1)$ (so $f_X(x) = \frac{1}{2}$ on $[-1, 1]$), and set $Y = X^2$.

- $E[X] = \displaystyle\int_{-1}^{1} \frac{x}{2}\,dx = 0$.
- $E[XY] = E[X^3] = \displaystyle\int_{-1}^{1} \frac{x^3}{2}\,dx = 0$ (odd function over symmetric interval!).
- $\text{Cov}(X, Y) = 0 - 0 \cdot E[Y] = 0 \implies \rho_{XY} = 0$.
- Yet $Y$ is a deterministic function of $X$ ($P(Y = X^2) = 1$): if you know $X = 0.5$, then $Y$ must equal $0.25$! Clearly **not independent**.

*(Another continuous counterexample with a genuine 2D joint PDF: let $(X, Y)$ be uniform on the unit disk $x^2 + y^2 \le 1$, where $f_{XY}(x, y) = \frac{1}{\pi}$. By symmetry, $E[X] = E[Y] = E[XY] = 0$, so $\rho_{XY} = 0$. Yet the support is a disk—NOT a rectangle—so $X$ and $Y$ are dependent!)*

> [!NOTE]
> **Important exception (preview):** If $(X, Y)$ follows a **bivariate Normal distribution** (studied in Modules 2 and 4), then zero correlation *does* imply independence: $\rho_{XY} = 0 \iff X \perp Y$. For general distributions, only the one-way implication $X \perp Y \implies \rho_{XY} = 0$ holds!

---

## 6. Conditional Expectation, Tower Property, and Law of Total Variance

### 6.1 Conditional Expectation

For a given value $X = x$, the **conditional expectation of $Y$ given $X = x$** is simply the mean of the conditional distribution of $Y \mid X = x$:
- **Discrete:** $E[Y \mid X = x] = \displaystyle\sum_{y} y\,p_{Y \mid X}(y \mid x)$.
- **Continuous:** $E[Y \mid X = x] = \displaystyle\int_{-\infty}^{\infty} y\,f_{Y \mid X}(y \mid x)\,dy$.

Crucial perspective shift: let $h(x) = E[Y \mid X = x]$. Now plug the random variable $X$ back in to obtain **$E[Y \mid X] = h(X)$**—which is itself a **random variable** (a function of $X$)!

**Key property ("taking out what is known"):** Given $X$, any function $g(X)$ behaves like a constant inside conditional expectation:
$$E[g(X)\,Y \mid X] = g(X)\,E[Y \mid X].$$

### 6.2 Law of Iterated Expectation (Tower Property)

$$E\!\left[\,E[Y \mid X]\,\right] = E[Y].$$

*(Think of averaging exam scores per department first, then taking the weighted average across departments—you recover the exact university-wide average!)*

**Complete Proof (Continuous Case; Discrete is identical with $\sum$):**
$$
\begin{aligned}
E\!\left[E[Y \mid X]\right] &= \int_{-\infty}^{\infty} E[Y \mid X = x]\,f_X(x)\,dx \\
&= \int_{-\infty}^{\infty} \left(\int_{-\infty}^{\infty} y\,f_{Y \mid X}(y \mid x)\,dy\right) f_X(x)\,dx \\
&= \int_{-\infty}^{\infty} \int_{-\infty}^{\infty} y\,\underbrace{f_{Y \mid X}(y \mid x)\,f_X(x)}_{f_{XY}(x, y)}\,dy\,dx \\
&= \int_{-\infty}^{\infty} y \left(\int_{-\infty}^{\infty} f_{XY}(x, y)\,dx\right) dy \\
&= \int_{-\infty}^{\infty} y\,f_Y(y)\,dy = E[Y]. \qquad \blacksquare
\end{aligned}
$$

### 6.3 Law of Total Variance (Eve's Law)

Define the **conditional variance** $\text{Var}(Y \mid X) = E\!\left[(Y - E[Y \mid X])^2 \mid X\right] = E[Y^2 \mid X] - (E[Y \mid X])^2$ (again, a random variable depending on $X$). Then:
$$\text{Var}(Y) = \underbrace{E\!\left[\text{Var}(Y \mid X)\right]}_{\text{average within-group variance}} + \underbrace{\text{Var}\!\left(E[Y \mid X]\right)}_{\text{variance of group means}}.$$

*(Easy mnemonic: **E**xpectation of **V**ariance plus **V**ariance of **E**xpectation = **EVVE**, hence "Eve's Law"!)*

**Proof.** Apply the Tower Property to both terms on the right:
- $E[\text{Var}(Y \mid X)] = E\!\left[E[Y^2 \mid X] - (E[Y \mid X])^2\right] = E[Y^2] - E\!\left[(E[Y \mid X])^2\right]$.
- $\text{Var}(E[Y \mid X]) = E\!\left[(E[Y \mid X])^2\right] - \left(E[E[Y \mid X]]\right)^2 = E\!\left[(E[Y \mid X])^2\right] - (E[Y])^2$.

Add the two equations together—the middle terms $\pm E[(E[Y \mid X])^2]$ cancel cleanly:
$$E[\text{Var}(Y \mid X)] + \text{Var}(E[Y \mid X]) = E[Y^2] - (E[Y])^2 = \text{Var}(Y). \qquad \blacksquare$$

---

## 7. Fully Worked Examples

### Example 1: Discrete Joint PMF — Covariance, Correlation, and Linear Combination

Given the joint PMF of $X \in \{0, 1\}$ and $Y \in \{0, 1, 2\}$:

| $X \setminus Y$ | $y = 0$ | $y = 1$ | $y = 2$ | $p_X(x)$ |
| :--- | :--- | :--- | :--- | :--- |
| **$x = 0$** | $0.1$ | $0.2$ | $0.1$ | **$0.4$** |
| **$x = 1$** | $0.1$ | $0.1$ | $0.4$ | **$0.6$** |
| **$p_Y(y)$** | **$0.2$** | **$0.3$** | **$0.5$** | **$1.0$** |

Compute: **(a)** $E[X], E[Y], \text{Var}(X), \text{Var}(Y)$, **(b)** $\text{Cov}(X, Y)$, **(c)** $\rho_{XY}$, and **(d)** $\text{Var}(2X - 3Y)$.

**Solution.**

- **(a) Means and variances from marginals:**
  - $E[X] = 0(0.4) + 1(0.6) = 0.6 = \frac{3}{5}$.
  - $E[X^2] = 0^2(0.4) + 1^2(0.6) = 0.6 \implies \text{Var}(X) = 0.6 - (0.6)^2 = 0.6 - 0.36 = 0.24 = \frac{6}{25}$.
  - $E[Y] = 0(0.2) + 1(0.3) + 2(0.5) = 0 + 0.3 + 1.0 = 1.3 = \frac{13}{10}$.
  - $E[Y^2] = 0^2(0.2) + 1^2(0.3) + 2^2(0.5) = 0 + 0.3 + 2.0 = 2.3 \implies \text{Var}(Y) = 2.3 - (1.3)^2 = 2.3 - 1.69 = 0.61 = \frac{61}{100}$.

- **(b) Covariance:** Only cells with $x \ne 0$ and $y \ne 0$ contribute to $E[XY]$:
  $$E[XY] = (1)(1)(0.1) + (1)(2)(0.4) = 0.1 + 0.8 = 0.9 = \frac{9}{10}.$$
  $$\text{Cov}(X, Y) = E[XY] - E[X]\,E[Y] = 0.9 - (0.6)(1.3) = 0.9 - 0.78 = 0.12 = \frac{3}{25}.$$

- **(c) Pearson correlation:**
  $$\rho_{XY} = \frac{0.12}{\sqrt{0.24 \times 0.61}} = \frac{0.12}{\sqrt{0.1464}} \approx \frac{0.12}{0.38262} \approx +0.3136.$$
  *(Weak-to-moderate positive linear association.)*

- **(d) Variance of $2X - 3Y$:**
  $$
  \begin{aligned}
  \text{Var}(2X - 3Y) &= 2^2\text{Var}(X) + (-3)^2\text{Var}(Y) + 2(2)(-3)\text{Cov}(X, Y) \\
  &= 4(0.24) + 9(0.61) - 12(0.12) \\
  &= 0.96 + 5.49 - 1.44 = 5.01 = \frac{501}{100}.
  \end{aligned}
  $$

---

### Example 2: Continuous Triangular Support — $\text{Cov}$, $\rho$, Tower Property & Eve's Law

Let $(X, Y)$ be uniformly distributed on the triangle $0 < y < x < 1$, so $f_{XY}(x, y) = 2$ on $0 < y < x < 1$ (area $= \frac{1}{2}$, so volume $= 2 \cdot \frac{1}{2} = 1$).
Compute: **(a)** marginals, means, and variances, **(b)** $\text{Cov}(X, Y)$ and $\rho_{XY}$, and **(c)** verify both the Tower Property and the Law of Total Variance via $Y \mid X = x$.

**Solution.**

- **(a) Marginals, means, variances:**
  - $f_X(x) = \int_0^x 2\,dy = 2x$ for $0 < x < 1$.
    - $E[X] = \int_0^1 x(2x)\,dx = \left[\frac{2}{3}x^3\right]_0^1 = \frac{2}{3}$.
    - $E[X^2] = \int_0^1 x^2(2x)\,dx = \left[\frac{1}{2}x^4\right]_0^1 = \frac{1}{2}$.
    - $\text{Var}(X) = \frac{1}{2} - \left(\frac{2}{3}\right)^2 = \frac{1}{2} - \frac{4}{9} = \frac{1}{18}$.
  - $f_Y(y) = \int_y^1 2\,dx = 2(1 - y)$ for $0 < y < 1$.
    - $E[Y] = \int_0^1 2(y - y^2)\,dy = 2\left(\frac{1}{2} - \frac{1}{3}\right) = \frac{1}{3}$.
    - $E[Y^2] = \int_0^1 2(y^2 - y^3)\,dy = 2\left(\frac{1}{3} - \frac{1}{4}\right) = \frac{1}{6}$.
    - $\text{Var}(Y) = \frac{1}{6} - \left(\frac{1}{3}\right)^2 = \frac{1}{6} - \frac{1}{9} = \frac{1}{18}$.

- **(b) Covariance and correlation:**
  $$E[XY] = \int_{0}^{1} \int_{0}^{x} 2xy\,dy\,dx = \int_{0}^{1} x\left[y^2\right]_{0}^{x} dx = \int_{0}^{1} x^3\,dx = \frac{1}{4}.$$
  $$\text{Cov}(X, Y) = \frac{1}{4} - \frac{2}{3}\cdot\frac{1}{3} = \frac{1}{4} - \frac{2}{9} = \frac{9 - 8}{36} = \frac{1}{36}.$$
  $$\rho_{XY} = \frac{1/36}{\sqrt{\frac{1}{18}\cdot\frac{1}{18}}} = \frac{1/36}{1/18} = +\frac{1}{2} = 0.50.$$

- **(c) Verify Tower Property & Eve's Law:**
  The conditional PDF is $f_{Y \mid X}(y \mid x) = \dfrac{2}{2x} = \dfrac{1}{x}$ for $0 < y < x$ — that is, $Y \mid (X = x) \sim \text{Uniform}(0, x)$!
  For any $\text{Uniform}(0, x)$:
  - $E[Y \mid X = x] = \dfrac{x}{2}$, so $E[Y \mid X] = \dfrac{X}{2}$.
  - $\text{Var}(Y \mid X = x) = \dfrac{x^2}{12}$, so $\text{Var}(Y \mid X) = \dfrac{X^2}{12}$.

  Check **Tower Property**:
  $$E[E[Y \mid X]] = E\!\left[\frac{X}{2}\right] = \frac{1}{2}\cdot\frac{2}{3} = \frac{1}{3} = E[Y]. \qquad \checkmark$$

  Check **Eve's Law**:
  - $E[\text{Var}(Y \mid X)] = E\!\left[\dfrac{X^2}{12}\right] = \dfrac{1}{12} E[X^2] = \dfrac{1}{12}\cdot\dfrac{1}{2} = \dfrac{1}{24}$.
  - $\text{Var}(E[Y \mid X]) = \text{Var}\!\left(\dfrac{X}{2}\right) = \dfrac{1}{4}\text{Var}(X) = \dfrac{1}{4}\cdot\dfrac{1}{18} = \dfrac{1}{72}$.
  - Sum: $\dfrac{1}{24} + \dfrac{1}{72} = \dfrac{3 + 1}{72} = \dfrac{4}{72} = \dfrac{1}{18} = \text{Var}(Y)$. $\checkmark$

---

### Example 3: Two-Stage Random Experiment (Roll a Die, Toss That Many Coins)

Roll a fair 6-sided die to get $X \in \{1, 2, 3, 4, 5, 6\}$. Then toss $X$ independent fair coins and let $Y$ be the number of Heads observed. Find $E[Y]$ and $\text{Var}(Y)$ using conditioning (without ever writing down the marginal PMF of $Y$!).

**Solution.**
- First, for a fair die $X$:
  $$E[X] = \frac{1 + 2 + 3 + 4 + 5 + 6}{6} = \frac{21}{6} = \frac{7}{2} = 3.5.$$
  $$E[X^2] = \frac{1 + 4 + 9 + 16 + 25 + 36}{6} = \frac{91}{6} \implies \text{Var}(X) = \frac{91}{6} - \frac{49}{4} = \frac{182 - 147}{12} = \frac{35}{12}.$$
- Second, given $X = x$, $Y$ is a sum of $x$ independent fair $\text{Bernoulli}(0.5)$ tosses:
  - $E[Y \mid X = x] = \dfrac{x}{2} \implies E[Y \mid X] = \dfrac{X}{2}$.
  - $\text{Var}(Y \mid X = x) = x(0.5)(0.5) = \dfrac{x}{4} \implies \text{Var}(Y \mid X) = \dfrac{X}{4}$.
- **Tower Property:**
  $$E[Y] = E\!\left[\frac{X}{2}\right] = \frac{1}{2}\cdot\frac{7}{2} = \frac{7}{4} = 1.75.$$
- **Law of Total Variance:**
  $$\text{Var}(Y) = E\!\left[\frac{X}{4}\right] + \text{Var}\!\left(\frac{X}{2}\right) = \frac{1}{4}\cdot\frac{7}{2} + \frac{1}{4}\cdot\frac{35}{12} = \frac{7}{8} + \frac{35}{48} = \frac{42 + 35}{48} = \frac{77}{48} \approx 1.6042.$$

---

### Example 4: Effect of Correlation on Portfolio Variance

Two assets $X$ and $Y$ both have standard deviation $\sigma_X = \sigma_Y = 10$. You invest equally: $W = 0.5X + 0.5Y$. Compute $\text{SD}(W)$ when $\rho_{XY} = +1$, $0$, and $-1$.

$$\text{Var}(W) = 0.25(100) + 0.25(100) + 2(0.5)(0.5)\rho(10)(10) = 50 + 50\rho = 50(1 + \rho).$$

| Correlation $\rho_{XY}$ | $\text{Var}(W)$ | $\text{SD}(W)$ | Interpretation |
| :--- | :--- | :--- | :--- |
| $+1$ (perfect positive) | $100$ | $10.00$ | Zero diversification benefit |
| $0$ (uncorrelated) | $50$ | $5\sqrt{2} \approx 7.07$ | Risk drops by $29.3\%$ |
| $-1$ (perfect negative) | $0$ | $0.00$ | Complete risk cancellation (perfect hedge!) |

---

## 8. Common Mistakes and Misconceptions

1. **Claiming "$\rho_{XY} = 0$ proves $X$ and $Y$ are independent."**
   - *Fix:* Only works one way ($X \perp Y \implies \rho_{XY} = 0$). Always remember $X \in \{-1, 0, 1\}, Y = X^2$!
2. **Writing $\text{Var}(X - Y) = \text{Var}(X) - \text{Var}(Y)$ for independent $X, Y$.**
   - *Fix:* $(-1)^2 = +1$, so $\text{Var}(X - Y) = \text{Var}(X) + \text{Var}(Y)$!
3. **Writing $\text{Var}(2X - 3Y) = 4\text{Var}(X) + 9\text{Var}(Y) + 12\text{Cov}(X, Y)$.**
   - *Fix:* The sign on the cross term is $2ab = 2(2)(-3) = -12$, NOT $+12$!
4. **Confusing "correlation $= 0.9$" with "slope of line $= 0.9$" or "causes."**
   - *Fix:* $\rho$ measures tightness around *some* straight line (regardless of its slope, as long as nonzero)—and correlation measures statistical association, not causation!
5. **Forgetting to integrate with respect to $f_X(x)$ in $E[E[Y \mid X]]$.**
   - *Fix:* $E[Y \mid X]$ is a function of $X$, so its expectation uses the **marginal** distribution $f_X(x)$ (or $p_X(x)$), and its variance uses $\text{Var}(g(X)) = E[g(X)^2] - (E[g(X)])^2$ under $f_X(x)$.
6. **Mixing up $\text{Var}(Y) = E[\text{Var}(Y \mid X)] + \text{Var}(E[Y \mid X])$ with just $E[\text{Var}(Y \mid X)]$.**
   - *Fix:* Don't drop the second term! Remember that even if $Y$ is deterministic given $X$ ($\text{Var}(Y \mid X) = 0$), $Y$ still fluctuates whenever $X$ fluctuates!

---

## 9. Exam Notes

### Memorisation Checklist

- [ ] $\text{Cov}(X, Y) = E[(X - \mu_X)(Y - \mu_Y)] = E[XY] - E[X]E[Y]$.
- [ ] $\text{Cov}(aX + b, cY + d) = ac\,\text{Cov}(X, Y)$; $\text{Cov}(X, X) = \text{Var}(X)$.
- [ ] $\text{Var}(aX + bY) = a^2\text{Var}(X) + b^2\text{Var}(Y) + 2ab\,\text{Cov}(X, Y)$ (for indep. $X, Y$: $\text{Var}(X - Y) = \text{Var}(X) + \text{Var}(Y)$).
- [ ] $\rho_{XY} = \dfrac{\text{Cov}(X, Y)}{\sigma_X \sigma_Y}$, with $-1 \le \rho_{XY} \le 1$ (proved via Cauchy-Schwarz!).
- [ ] $\rho_{XY} = \pm 1 \iff P(Y = aX + b) = 1$ with $\operatorname{sgn}(a) = \pm 1$.
- [ ] $\rho_{aX+b, cY+d} = \operatorname{sgn}(ac)\,\rho_{XY}$.
- [ ] $X \perp Y \implies \text{Cov}(X, Y) = 0$, **but converse is FALSE** (counterexample: $X \in \{-1, 0, 1\}, Y = X^2$).
- [ ] Tower Property: $E[E[Y \mid X]] = E[Y]$.
- [ ] Law of Total Variance (Eve's Law): $\text{Var}(Y) = E[\text{Var}(Y \mid X)] + \text{Var}(E[Y \mid X])$.

### Likely Exam Questions and Short Answers

1. **Q: Prove that $-1 \le \rho_{XY} \le 1$.**
   **A:** Let $U = X - \mu_X$, $V = Y - \mu_Y$. For all $t \in \mathbb{R}$, $E[(U + tV)^2] = E[V^2]t^2 + 2E[UV]t + E[U^2] \ge 0$. Non-negativity requires discriminant $\Delta = 4(E[UV])^2 - 4E[U^2]E[V^2] \le 0$, giving $(\text{Cov}(X, Y))^2 \le \sigma_X^2 \sigma_Y^2$, so $\rho_{XY}^2 \le 1$, i.e., $-1 \le \rho_{XY} \le 1$.

2. **Q: Give a counterexample proving that zero correlation does not imply independence.**
   **A:** Let $X$ take $\{-1, 0, 1\}$ with probability $\frac{1}{3}$ each and $Y = X^2$. Then $E[X] = 0$ and $E[XY] = E[X^3] = 0$, so $\text{Cov}(X, Y) = 0$ and $\rho_{XY} = 0$. Yet $P(X = 0, Y = 1) = 0 \ne \frac{1}{3}\cdot\frac{2}{3} = P(X = 0)P(Y = 1)$, so $X$ and $Y$ are dependent.

3. **Q: If $\rho_{XY} = -0.6$, find $\rho_{2X + 5,\; 10 - 3Y}$.**
   **A:** Here $a = +2 > 0$ and $c = -3 < 0$, so $ac = -6 < 0$. Hence $\rho_{2X+5, 10-3Y} = \operatorname{sgn}(-6)(-0.6) = (-1)(-0.6) = +0.6$.

4. **Q: Suppose $X, Y$ are independent with $\text{Var}(X) = 4$ and $\text{Var}(Y) = 9$. Find $\text{Var}(2X - Y)$.**
   **A:** Since $X \perp Y$, $\text{Cov}(X, Y) = 0$. Thus $\text{Var}(2X - Y) = 2^2(4) + (-1)^2(9) = 16 + 9 = 25$.

5. **Q: Prove the Law of Iterated Expectation $E[E[Y \mid X]] = E[Y]$ for discrete RVs.**
   **A:** $\sum_x E[Y \mid X = x]p_X(x) = \sum_x \left(\sum_y y\,p_{Y \mid X}(y \mid x)\right) p_X(x) = \sum_y y \sum_x p_{XY}(x, y) = \sum_y y\,p_Y(y) = E[Y]$.
