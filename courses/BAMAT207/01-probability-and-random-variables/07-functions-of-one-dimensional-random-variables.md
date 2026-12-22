---
title: "Functions of One-Dimensional Random Variables"
summary: "Finding the distribution of Y = g(X) using all three standard methods—discrete grouping, the universal CDF method, and the monotonic and many-to-one Jacobian change-of-variables theorems—plus the Probability Integral Transform and mixed/clipped transformations."
---

## 1. Plain-Language Intuition

In science and engineering, you rarely leave a random measurement $X$ untouched—you pass it through a formula or system to get a new random variable $Y = g(X)$:

- Converting temperature from Celsius $X$ to Fahrenheit $Y = 1.8X + 32$.
- Computing dissipated power $P = I^2 R$ from a noisy current $I$.
- Passing a voltage $X$ through a rectifier $Y = |X|$ or a clipper $Y = \max(0, X)$.
- Measuring growth $Y = e^X$ from a random log-return $X$.

Knowing the distribution of $X$, how does $g$ **stretch, compress, fold, or pile up** probability to form the new distribution of $Y$? If $g$ stretches an interval to twice its width, the same probability is spread over twice the length, so the density drops by half—that is exactly what the **Jacobian factor $\left|\frac{dx}{dy}\right|$** does! And if $g$ folds two regions on top of each other (like $Y = X^2$), their densities **add together**.

*(Note: If you only need $E[g(X)]$, use LOTUS from the previous topic—you do NOT need the full PDF of $Y$. Use this topic whenever you need the **PMF, PDF, or CDF** of $Y$ itself!)*

---

## 2. Overview: Choosing the Right Method

| Method | Best For | Handles Many-to-One? | Handles Flat/Clipped (Mixed) Outputs? | Main Pitfall |
| :--- | :--- | :--- | :--- | :--- |
| **1. Discrete Grouping** | Any discrete $X$ | Yes (sum colliding $x$'s) | Yes (automatically!) | Forgetting to merge distinct $x$ values that yield the same $y$ |
| **2. CDF Method** | **Any** RV $X$ and **any** $g$ | Yes | **Yes!** (Captures point masses!) | Getting inequalities wrong on asymmetric intervals or decreasing $g$ |
| **3. Jacobian / PDF Theorem** | Continuous $X$, smooth strictly monotonic or piecewise-monotonic $g$ | Yes (with sum formula) | **No!** (Fails where $g'(x) = 0$ on an interval) | Forgetting absolute value $\lvert dx/dy \rvert$, wrong $y$-support, or missing a second branch |

> [!TIP]
> **Exam-night safety rule:** When in doubt—especially for $Y = X^2$, $Y = |X|$, asymmetric supports, or clipped functions like $\max(0, X)$—start with the **CDF method**. It is nearly impossible to miss a branch or a point mass when you draw $y = g(x)$ and solve $g(X) \le y$ explicitly!

---

## 3. Method 1: Transformation of Discrete Random Variables

If $X$ is a discrete random variable with PMF $p_X(x)$ and support $\mathcal{S}_X$, then $Y = g(X)$ is also a discrete random variable with support $\mathcal{S}_Y = \{g(x) : x \in \mathcal{S}_X\}$. Its PMF is obtained by **summing the probabilities of all $x$ values that map to the same $y$**:
$$p_Y(y) = P(Y = y) = P(g(X) = y) = \sum_{\{x \in \mathcal{S}_X \;:\; g(x) = y\}} p_X(x).$$

- If $g$ is **one-to-one** on $\mathcal{S}_X$, the sum has just a single term: $p_Y(y) = p_X(g^{-1}(y))$.
- If $g$ is **many-to-one**, colliding inputs simply pool their probabilities together. Always verify $\sum_{y \in \mathcal{S}_Y} p_Y(y) = 1$!

---

## 4. Method 2: The CDF Method (Universal Workhorse)

The CDF method works for *every* transformation $Y = g(X)$ without requiring monotonicity or differentiability:

1. **Determine the support $\mathcal{S}_Y$** of $Y = g(X)$ by finding the minimum and maximum values (image) of $g(x)$ for $x \in \mathcal{S}_X$.
2. **Fix an arbitrary $y \in \mathcal{S}_Y$** and write the definition:
   $$F_Y(y) = P(Y \le y) = P(g(X) \le y).$$
3. **Invert the inequality** carefully (sketch the graph of $g(x)$ and draw the horizontal line at height $y$!) to express $\{g(X) \le y\}$ as a union of intervals in $X$.
4. **Evaluate the probability** using the known CDF $F_X$ (or integrating $f_X$). Handle *every* distinct case of $y$ (e.g., where the horizontal line cuts the curve once vs. twice vs. misses it).
5. **Write the complete piecewise CDF $F_Y(y)$** for all $y \in \mathbb{R}$ (including $0$ below $\mathcal{S}_Y$ and $1$ above $\mathcal{S}_Y$), checking continuity (for continuous $Y$) or jumps (for mixed/discrete $Y$).
6. **Differentiate** each smooth piece to get the PDF (if $Y$ is continuous):
   $$f_Y(y) = \frac{d}{dy} F_Y(y)$$
   (and $0$ outside $\mathcal{S}_Y$). Verify $f_Y(y) \ge 0$ and $\int f_Y(y)\,dy = 1$!

---

## 5. Method 3: Change-of-Variables (Jacobian) PDF Theorem

### 5.1 Strictly Monotonic Differentiable Case (1-to-1)

**Theorem.** Let $X$ be a continuous RV with PDF $f_X(x)$ supported on an open interval (or union of open intervals) $\mathcal{S}_X$. Suppose $y = g(x)$ is **strictly monotonic** (either strictly increasing or strictly decreasing) and **differentiable** on $\mathcal{S}_X$, with $g'(x) \ne 0$ (except possibly at isolated points). Let $\mathcal{S}_Y = g(\mathcal{S}_X)$ and let $x = g^{-1}(y)$ be the unique inverse function. Then $Y = g(X)$ is continuous with PDF:
$$f_Y(y) = \begin{cases} f_X\!\left(g^{-1}(y)\right) \left|\dfrac{dx}{dy}\right|, & y \in \mathcal{S}_Y, \\[8pt] 0, & y \notin \mathcal{S}_Y, \end{cases}$$
where equivalently $\left|\dfrac{dx}{dy}\right| = \dfrac{1}{|g'(g^{-1}(y))|}$ (the absolute value of the **1D Jacobian**).

**Complete Derivation from the CDF Method (Both Cases!):**

- **Case 1: $g$ is strictly increasing** ($g'(x) > 0$, so $g^{-1}$ is also strictly increasing and $\frac{dx}{dy} > 0$).
  Applying $g^{-1}$ preserves the inequality direction:
  $$F_Y(y) = P(g(X) \le y) = P\!\left(X \le g^{-1}(y)\right) = F_X\!\left(g^{-1}(y)\right).$$
  Differentiate with respect to $y$ using the chain rule:
  $$f_Y(y) = \frac{d}{dy} F_X\!\left(g^{-1}(y)\right) = f_X\!\left(g^{-1}(y)\right) \cdot \frac{d}{dy}\!\left(g^{-1}(y)\right) = f_X\!\left(g^{-1}(y)\right)\frac{dx}{dy}.$$
  Since $\frac{dx}{dy} > 0$, we have $\frac{dx}{dy} = \left|\frac{dx}{dy}\right|$.

- **Case 2: $g$ is strictly decreasing** ($g'(x) < 0$, so $g^{-1}$ is also strictly decreasing and $\frac{dx}{dy} < 0$).
  Applying $g^{-1}$ **reverses** the inequality direction:
  $$F_Y(y) = P(g(X) \le y) = P\!\left(X \ge g^{-1}(y)\right) = 1 - F_X\!\left(g^{-1}(y)\right)$$
  (using $P(X = g^{-1}(y)) = 0$ because $X$ is continuous). Differentiate with respect to $y$:
  $$f_Y(y) = \frac{d}{dy}\left[1 - F_X\!\left(g^{-1}(y)\right)\right] = -f_X\!\left(g^{-1}(y)\right)\frac{dx}{dy}.$$
  Since $\frac{dx}{dy} < 0$, we have $-\frac{dx}{dy} = \left|\frac{dx}{dy}\right|$!

Both cases combine into the single clean formula $f_Y(y) = f_X(g^{-1}(y)) \left|\dfrac{dx}{dy}\right|$. $\blacksquare$

*(Quick intuition: A tiny interval $[x, x + dx]$ gets mapped to an interval of length $|dy| = |g'(x)|\,|dx|$. Conservation of probability requires $f_Y(y)\,|dy| = f_X(x)\,|dx|$, hence $f_Y(y) = f_X(x)\left|\frac{dx}{dy}\right|$!)*

### 5.2 General Many-to-One (Piecewise-Monotonic) Theorem

**Theorem.** Suppose the support $\mathcal{S}_X$ can be partitioned into disjoint intervals $I_1, I_2, \ldots, I_m$ such that $g$ is strictly monotonic and differentiable on each $I_i$ (ignoring isolated boundary points where $g'(x) = 0$). For a given $y \in \mathbb{R}$, let $x_1, x_2, \ldots, x_{k(y)}$ be **all** solutions in $\mathcal{S}_X$ to $g(x) = y$ (one per branch $I_i$ whose image contains $y$). Then:
$$f_Y(y) = \sum_{i=1}^{k(y)} f_X(x_i) \left|\frac{dx_i}{dy}\right| = \sum_{\{x \in \mathcal{S}_X \;:\; g(x) = y\}} \frac{f_X(x)}{|g'(x)|}.$$
(If there are no solutions $x \in \mathcal{S}_X$ to $g(x) = y$, the empty sum is $0$.)

**Derivation from the CDF Method.**
Split the event $\{g(X) \le y\}$ across the disjoint intervals $I_1, \ldots, I_m$ using finite additivity:
$$F_Y(y) = \sum_{i=1}^{m} P\!\left(g(X) \le y,\; X \in I_i\right).$$
For any interval $I_i$ whose image $g(I_i)$ contains $y$, $g$ restricted to $I_i$ is strictly monotonic with inverse $x_i(y) = g_i^{-1}(y)$, so the exact same derivative argument as Section 5.1 shows:
$$\frac{d}{dy} P\!\left(g(X) \le y,\; X \in I_i\right) = f_X(x_i) \left|\frac{dx_i}{dy}\right|.$$
For any interval $I_i$ whose image lies *entirely below* $y$, $P(g(X) \le y, X \in I_i) = P(X \in I_i)$ is constant (derivative $0$); if its image lies *entirely above* $y$, the probability is $0$ (derivative $0$). Summing all derivatives over branches that hit $y$ gives:
$$f_Y(y) = \sum_{i=1}^{k(y)} f_X(x_i) \left|\frac{dx_i}{dy}\right|. \qquad \blacksquare$$

---

## 6. Fully Worked Examples

### Example 1: Discrete Many-to-One Transformations

Let $X$ take values $\{-2, -1, 0, 1, 2\}$ with PMF:

| $x$ | $-2$ | $-1$ | $0$ | $1$ | $2$ |
| :--- | :--- | :--- | :--- | :--- | :--- |
| $p_X(x)$ | $0.1$ | $0.2$ | $0.4$ | $0.2$ | $0.1$ |

Find the PMFs of **(a)** $Y = X^2$ and **(b)** $Z = |X - 1|$.

**Solution.**

- **(a) $Y = X^2$:** Map each value: $(-2)^2 = 4$, $(-1)^2 = 1$, $0^2 = 0$, $1^2 = 1$, $2^2 = 4$. Support $\mathcal{S}_Y = \{0, 1, 4\}$.
  - $p_Y(0) = p_X(0) = 0.4$.
  - $p_Y(1) = p_X(-1) + p_X(1) = 0.2 + 0.2 = 0.4$.
  - $p_Y(4) = p_X(-2) + p_X(2) = 0.1 + 0.1 = 0.2$.
  - Check sum: $0.4 + 0.4 + 0.2 = 1.0$. $\checkmark$

- **(b) $Z = |X - 1|$:** Map each value:
  - $x = -2 \implies |-3| = 3$ (prob $0.1$)
  - $x = -1 \implies |-2| = 2$ (prob $0.2$)
  - $x = 0 \implies |-1| = 1$ (prob $0.4$)
  - $x = 1 \implies |0| = 0$ (prob $0.2$)
  - $x = 2 \implies |1| = 1$ (prob $0.1$)
  Group by output ($\mathcal{S}_Z = \{0, 1, 2, 3\}$):
  - $p_Z(0) = 0.2$, $\quad p_Z(1) = 0.4 + 0.1 = 0.5$, $\quad p_Z(2) = 0.2$, $\quad p_Z(3) = 0.1$.
  - Check sum: $0.2 + 0.5 + 0.2 + 0.1 = 1.0$. $\checkmark$

---

### Example 2: Linear (Affine) Transformation $Y = aX + b$ ($a \ne 0$)

Let $X$ be a continuous RV with PDF $f_X(x)$, and let $Y = aX + b$ with $a \ne 0$. Find $f_Y(y)$.

**Solution (Jacobian Method):**
Since $a \ne 0$, $g(x) = ax + b$ is strictly monotonic (increasing if $a > 0$, decreasing if $a < 0$).
- Inverse: $x = \dfrac{y - b}{a}$.
- Jacobian: $\dfrac{dx}{dy} = \dfrac{1}{a} \implies \left|\dfrac{dx}{dy}\right| = \dfrac{1}{|a|}$.
- Result:
  $$f_Y(y) = \frac{1}{|a|}\,f_X\!\left(\frac{y - b}{a}\right),$$
  supported on $\{ax + b : x \in \mathcal{S}_X\}$.

*(Concrete check: If $X \sim \text{Uniform}(0, 2)$ so $f_X(x) = \frac{1}{2}$ on $[0, 2]$, and $Y = 6 - 3X$, then $a = -3, b = 6$, support maps to $[6 - 3(2), 6 - 3(0)] = [0, 6]$, and $f_Y(y) = \frac{1}{|-3|}\cdot\frac{1}{2} = \frac{1}{6}$ on $[0, 6]$—i.e., $\text{Uniform}(0, 6)$!)*

---

### Example 3: $Y = X^2$ on a Symmetric Interval

Let $X \sim \text{Uniform}(-2, 2)$, so $f_X(x) = \frac{1}{4}$ for $-2 < x < 2$ (and $0$ otherwise). Find the PDF of $Y = X^2$.

**Solution A (CDF Method):**
- Support of $Y$: as $x$ ranges over $(-2, 2)$, $y = x^2$ ranges over $[0, 4)$.
- For $y < 0$: $F_Y(y) = 0$.
- For $y \ge 4$: $F_Y(y) = 1$.
- For $0 \le y < 4$:
  $$F_Y(y) = P(X^2 \le y) = P(-\sqrt{y} \le X \le \sqrt{y}) = \int_{-\sqrt{y}}^{\sqrt{y}} \frac{1}{4}\,dx = \frac{2\sqrt{y}}{4} = \frac{\sqrt{y}}{2}.$$
  *(Check: $F_Y(0) = 0$, $F_Y(4) = \frac{2}{2} = 1$. Continuous!)*
- Differentiate for $0 < y < 4$:
  $$f_Y(y) = \frac{d}{dy}\left(\frac{1}{2}y^{1/2}\right) = \frac{1}{4\sqrt{y}}, \qquad 0 < y < 4,$$
  and $0$ otherwise. *(Notice $f_Y(y) \to +\infty$ as $y \to 0^+$, yet its improper integral converges: $\int_0^4 \frac{1}{4\sqrt{y}}\,dy = \left[\frac{\sqrt{y}}{2}\right]_0^4 = 1$!)*

**Solution B (Many-to-One Jacobian Check):**
For every $y \in (0, 4)$, $x^2 = y$ has **two** roots in $(-2, 2)$:
- $x_1 = -\sqrt{y} \implies \left|\frac{dx_1}{dy}\right| = \frac{1}{2\sqrt{y}}$,
- $x_2 = +\sqrt{y} \implies \left|\frac{dx_2}{dy}\right| = \frac{1}{2\sqrt{y}}$.
Sum both branches:
$$f_Y(y) = f_X(-\sqrt{y})\cdot\frac{1}{2\sqrt{y}} + f_X(\sqrt{y})\cdot\frac{1}{2\sqrt{y}} = \frac{1}{4}\cdot\frac{1}{2\sqrt{y}} + \frac{1}{4}\cdot\frac{1}{2\sqrt{y}} = \frac{1}{4\sqrt{y}}, \qquad 0 < y < 4. \qquad \checkmark$$

---

### Example 4: $Y = X^2$ on an Asymmetric Interval (Classic Exam Trap!)

Let $X \sim \text{Uniform}(-1, 2)$, so $f_X(x) = \frac{1}{3}$ for $-1 < x < 2$ (and $0$ otherwise). Find the CDF and PDF of $Y = X^2$.

**Solution.**
Look at the **two regions** of $y = x^2$ on $(-1, 2)$:
- For **$0 < y \le 1$**: BOTH roots $x_1 = -\sqrt{y}$ and $x_2 = +\sqrt{y}$ lie inside $(-1, 2)$! (**2 branches!**)
- For **$1 < y < 4$**: $x_1 = -\sqrt{y} < -1$ is **outside** the support of $X$! ONLY $x_2 = +\sqrt{y} \in (1, 2)$ lies inside $(-1, 2)$! (**1 branch!**)

**By CDF Method:**
- For $y < 0$: $F_Y(y) = 0$.
- For $0 \le y \le 1$:
  $$F_Y(y) = P(-\sqrt{y} \le X \le \sqrt{y}) = \int_{-\sqrt{y}}^{\sqrt{y}} \frac{1}{3}\,dx = \frac{2\sqrt{y}}{3}.$$
  (Note $F_Y(1) = \frac{2}{3}$.)
- For $1 < y < 4$: the set $\{X^2 \le y\} \cap (-1, 2)$ is $[-1, \sqrt{y}]$, NOT $[-\sqrt{y}, \sqrt{y}]$!
  $$F_Y(y) = P(-1 \le X \le \sqrt{y}) = \int_{-1}^{\sqrt{y}} \frac{1}{3}\,dx = \frac{\sqrt{y} + 1}{3}.$$
  (Check continuity: at $y = 1$, $\frac{1+1}{3} = \frac{2}{3} = F_Y(1)$; at $y = 4$, $\frac{2+1}{3} = 1$!)
- For $y \ge 4$: $F_Y(y) = 1$.

Differentiate each piece:
$$f_Y(y) = \begin{cases} \dfrac{1}{3\sqrt{y}}, & 0 < y \le 1, \\[10pt] \dfrac{1}{6\sqrt{y}}, & 1 < y < 4, \\[8pt] 0, & \text{otherwise.} \end{cases}$$

*(Cross-checks:*
1. *Many-to-one Jacobian: on $(0, 1]$, $\frac{1}{3}\cdot\frac{1}{2\sqrt{y}} + \frac{1}{3}\cdot\frac{1}{2\sqrt{y}} = \frac{1}{3\sqrt{y}}$; on $(1, 4)$, only one root gives $\frac{1}{3}\cdot\frac{1}{2\sqrt{y}} = \frac{1}{6\sqrt{y}}$. Exact match!*
2. *Total area: $\int_0^1 \frac{1}{3\sqrt{y}}\,dy + \int_1^4 \frac{1}{6\sqrt{y}}\,dy = \frac{2}{3} + \frac{2-1}{3} = 1$.*
3. *Expectation check: directly, $E[X^2] = \int_{-1}^2 \frac{x^2}{3}\,dx = \left[\frac{x^3}{9}\right]_{-1}^2 = \frac{8 - (-1)}{9} = 1$. From $f_Y$: $\int_0^1 \frac{\sqrt{y}}{3}\,dy + \int_1^4 \frac{\sqrt{y}}{6}\,dy = \frac{2}{9} + \frac{1}{9}(8 - 1) = \frac{2}{9} + \frac{7}{9} = 1$!)*

---

### Example 5: Exponential Transformation $Y = e^X$

Let $X \sim \text{Exponential}(1)$ with PDF $f_X(x) = e^{-x}$ for $x \ge 0$ (and $0$ otherwise). Find the PDF of $Y = e^X$ and compute $P(Y \le 4)$.

**Solution (Jacobian Method):**
- $g(x) = e^x$ is strictly increasing and differentiable on $[0, \infty)$.
- Support mapping: $x = 0 \implies y = 1$; $x \to \infty \implies y \to \infty$. So $\mathcal{S}_Y = [1, \infty)$.
- Inverse: $x = \ln y$.
- Jacobian: $\dfrac{dx}{dy} = \dfrac{1}{y} > 0$ (for $y \ge 1$).
- PDF:
  $$f_Y(y) = f_X(\ln y)\left|\frac{1}{y}\right| = e^{-\ln y}\cdot\frac{1}{y} = \frac{1}{y}\cdot\frac{1}{y} = \frac{1}{y^2}, \qquad y \ge 1,$$
  and $0$ for $y < 1$. *(This is a Pareto distribution with shape parameter $\alpha = 1$!)*
- Verification: $\displaystyle\int_{1}^{\infty} \frac{1}{y^2}\,dy = \left[-\frac{1}{y}\right]_{1}^{\infty} = 0 - (-1) = 1$. $\checkmark$
- Probability: $P(Y \le 4) = \displaystyle\int_{1}^{4} \frac{1}{y^2}\,dy = 1 - \frac{1}{4} = \frac{3}{4} = 0.75$.
  *(Quick check via $X$: $P(e^X \le 4) = P(X \le \ln 4) = 1 - e^{-\ln 4} = 1 - \frac{1}{4} = \frac{3}{4}$. Matches!)*
- *(Fun fact: $E[Y] = \int_1^\infty y \cdot \frac{1}{y^2}\,dy = \int_1^\infty \frac{1}{y}\,dy = \infty$!)*

---

### Example 6: Reciprocal Transformation $Y = 1/X$ (Two Cases!)

**(a) Support away from zero:** $X \sim \text{Uniform}(1, 3)$, $f_X(x) = \frac{1}{2}$ on $[1, 3]$.
- $g(x) = 1/x$ is strictly **decreasing** on $[1, 3]$.
- Support maps to $\left[\frac{1}{3}, 1\right]$ (endpoints flip order!).
- Inverse: $x = 1/y$. Jacobian: $\dfrac{dx}{dy} = -\dfrac{1}{y^2}$, so $\left|\dfrac{dx}{dy}\right| = \dfrac{1}{y^2}$.
- PDF:
  $$f_Y(y) = \frac{1}{2}\cdot\frac{1}{y^2} = \frac{1}{2y^2}, \qquad \frac{1}{3} \le y \le 1,$$
  and $0$ otherwise. *(Check: $\int_{1/3}^{1} \frac{1}{2y^2}\,dy = \frac{1}{2}\left[-\frac{1}{y}\right]_{1/3}^{1} = \frac{1}{2}(-1 + 3) = 1$.)*

**(b) Support crossing zero (sneaky trap!):** $X \sim \text{Uniform}(-1, 1)$, $f_X(x) = \frac{1}{2}$ on $[-1, 1]$.
Ignore $X = 0$ (since $P(X = 0) = 0$). Then $g(x) = 1/x$ maps:
- $[-1, 0) \to (-\infty, -1]$ (strictly decreasing),
- $(0, 1] \to [1, +\infty)$ (strictly decreasing).
Notice the **gap** $(-1, 1)$ has zero probability! Applying the Jacobian separately on both pieces (they do not overlap in $y$!):
$$f_Y(y) = \begin{cases} \dfrac{1}{2y^2}, & y \le -1 \text{ or } y \ge 1 \text{ (i.e., } |y| \ge 1\text{)}, \\[8pt] 0, & -1 < y < 1. \end{cases}$$
*(Check: $\int_{-\infty}^{-1} \frac{1}{2y^2}\,dy + \int_{1}^{\infty} \frac{1}{2y^2}\,dy = \frac{1}{2} + \frac{1}{2} = 1$. If you used the CDF method blindly without noticing $X = 0$ splits the sign of the inequality $1/X \le y$, you would miss the entire negative tail!)*

---

### Example 7: Probability Integral Transform (PIT) & Inverse-Transform Sampling

**Theorem (Probability Integral Transform).** Let $X$ be a continuous random variable with strictly increasing CDF $F_X$ on its support. Define the transformed random variable
$$U = F_X(X).$$
Then **$U \sim \text{Uniform}(0, 1)$**!

**Proof (CDF Method):**
Since $F_X$ maps $\mathbb{R}$ onto $(0, 1)$ (or $[0, 1]$), the support of $U$ is $(0, 1)$. For any $u \in (0, 1)$, because $F_X$ is strictly increasing and continuous, $F_X^{-1}$ exists and is strictly increasing:
$$F_U(u) = P(U \le u) = P\!\left(F_X(X) \le u\right) = P\!\left(X \le F_X^{-1}(u)\right) = F_X\!\left(F_X^{-1}(u)\right) = u!$$
Combined with $F_U(u) = 0$ for $u \le 0$ and $F_U(u) = 1$ for $u \ge 1$, this is the exact CDF of $\text{Uniform}(0, 1)$ (with PDF $f_U(u) = F_U'(u) = 1$ on $(0, 1)$). $\blacksquare$

**Converse (Inverse-Transform Sampling — How R/Python Simulate Random Variables!):**
If $U \sim \text{Uniform}(0, 1)$ and $F$ is any continuous strictly increasing CDF, then **$X = F^{-1}(U)$ has CDF $F$**!
- *Proof:* $P(X \le x) = P(F^{-1}(U) \le x) = P(U \le F(x)) = F(x)$. $\blacksquare$

**Worked Application (Generating $\text{Exponential}(\lambda)$):**
The CDF is $F(x) = 1 - e^{-\lambda x}$ for $x \ge 0$. Set $u = 1 - e^{-\lambda x}$ and solve for $x$:
$$e^{-\lambda x} = 1 - u \implies x = -\frac{\ln(1 - u)}{\lambda}.$$
So if $U \sim \text{Uniform}(0, 1)$, then $X = -\dfrac{\ln(1 - U)}{\lambda}$ (and equivalently $-\dfrac{\ln U}{\lambda}$, since $1 - U \sim \text{Uniform}(0, 1)$!) follows $\text{Exponential}(\lambda)$ exactly!

---

### Example 8: Clipped Transformation Producing a Mixed RV (Why Jacobian Fails!)

Let $X \sim \text{Uniform}(-1, 3)$, so $f_X(x) = \frac{1}{4}$ on $[-1, 3]$. Let $Y = \max(0, X)$ (a half-wave rectifier / ReLU!). Find the CDF $F_Y(y)$ and $E[Y]$.

**Solution (CDF Method — Jacobian CANNOT handle the flat piece $g(x) = 0$!):**
- Support of $Y$: $[0, 3]$.
- For $y < 0$: $F_Y(y) = 0$.
- For $y = 0$: $F_Y(0) = P(\max(0, X) \le 0) = P(X \le 0) = \int_{-1}^0 \frac{1}{4}\,dx = \frac{1}{4}$!
  Notice $F_Y$ **jumps from $0$ to $\frac{1}{4}$ at $y = 0$**: there is a discrete point mass $P(Y = 0) = \frac{1}{4}$!
- For $0 < y < 3$: $F_Y(y) = P(X \le y) = \int_{-1}^y \frac{1}{4}\,dx = \frac{y + 1}{4}$.
  (Check right-limit at $0$: $\frac{0+1}{4} = \frac{1}{4} = F_Y(0)$; at $y = 3$: $\frac{3+1}{4} = 1$!)
- For $y \ge 3$: $F_Y(y) = 1$.

So $Y$ is a **mixed random variable** with:
- Discrete atom: $P(Y = 0) = \dfrac{1}{4}$.
- Continuous density: $f_{\text{cont}}(y) = \dfrac{d}{dy}\left(\dfrac{y+1}{4}\right) = \dfrac{1}{4}$ on $(0, 3)$ (total continuous mass $= \int_0^3 \frac{1}{4}\,dy = \frac{3}{4}$; total $= \frac{1}{4} + \frac{3}{4} = 1$).
- Expected value: $E[Y] = 0\cdot\frac{1}{4} + \int_{0}^{3} y\cdot\frac{1}{4}\,dy = \left[\frac{y^2}{8}\right]_{0}^{3} = \dfrac{9}{8} = 1.125$.

---

## 7. Common Mistakes and Misconceptions

1. **Forgetting the absolute value bars in $\left|\dfrac{dx}{dy}\right|$.**
   - *Why it hurts:* For strictly decreasing $g$ (like $Y = 1/X$ or $Y = 6 - 3X$), $\frac{dx}{dy} < 0$, producing a *negative* PDF—completely invalid!
2. **Differentiating $\frac{dy}{dx}$ instead of $\frac{dx}{dy}$ (putting $|g'(x)|$ in the numerator instead of denominator!).**
   - *Fix:* Remember conservation of probability $f_Y(y)\,|dy| = f_X(x)\,|dx|$, so $f_Y(y) = f_X(x)\left|\frac{dx}{dy}\right| = \frac{f_X(x)}{|g'(x)|}$.
   - *Sanity check:* Stretch $Y = 2X$ ($g'(x) = 2$). The PDF must get *half as tall*, so divide by $2$, do NOT multiply by $2$!
3. **Writing $P(X^2 \le y) = P(X \le \sqrt{y})$ and missing $-\sqrt{y}$.**
   - *Fix:* $x^2 \le y \iff -\sqrt{y} \le x \le +\sqrt{y}$!
4. **Assuming $Y = X^2$ always has two roots on asymmetric intervals like $[-1, 2]$.**
   - *Fix:* Check which roots lie inside $\mathcal{S}_X$ for **each** value of $y$! Always sketch $y = g(x)$ over $\mathcal{S}_X$.
5. **Forgetting to update the support $\mathcal{S}_Y$ (leaving $x$-bounds on a $y$-PDF!).**
   - *Fix:* Every PDF in $y$ must state its exact $y$-domain (and integrate to $1$ over that domain!).
6. **Using the Jacobian formula on a clipped function like $Y = \max(0, X)$.**
   - *Fix:* Any flat interval where $g(x) = c$ piles continuous probability onto a single point mass $P(Y = c)$, producing a mixed RV. Use the CDF method!

---

## 8. Exam Notes

### Memorisation Checklist

- [ ] Discrete method: $p_Y(y) = \sum_{\{x : g(x) = y\}} p_X(x)$ (merge duplicate outputs!).
- [ ] CDF method: $F_Y(y) = P(g(X) \le y)$, express in terms of $X$, split into cases by $y$, then $f_Y(y) = F_Y'(y)$.
- [ ] Strictly monotonic Jacobian theorem: $f_Y(y) = f_X(g^{-1}(y))\left|\dfrac{dx}{dy}\right|$ for $y \in g(\mathcal{S}_X)$ (and $0$ elsewhere).
- [ ] Many-to-one Jacobian theorem: $f_Y(y) = \sum_{i=1}^{k(y)} f_X(x_i)\left|\dfrac{dx_i}{dy}\right|$ over all valid roots $x_i \in \mathcal{S}_X$ of $g(x) = y$.
- [ ] Always verify: $f_Y(y) \ge 0$ and $\int_{\mathcal{S}_Y} f_Y(y)\,dy = 1$ (and verify $E[Y]$ via LOTUS if unsure!).
- [ ] Probability Integral Transform: $U = F_X(X) \sim \text{Uniform}(0, 1)$, and $X = F^{-1}(U)$ has CDF $F$.
- [ ] Linear rule shortcut: $Y = aX + b$ ($a \ne 0$) $\implies f_Y(y) = \frac{1}{|a|} f_X\!\left(\frac{y - b}{a}\right)$.

### Likely Exam Questions and Short Answers

1. **Q: Derive the PDF formula for a strictly decreasing differentiable transformation $Y = g(X)$.**
   **A:** Since $g$ and $g^{-1}$ are strictly decreasing, $F_Y(y) = P(g(X) \le y) = P(X \ge g^{-1}(y)) = 1 - F_X(g^{-1}(y))$. Differentiating gives $f_Y(y) = -f_X(g^{-1}(y))\frac{dx}{dy}$. Since $\frac{dx}{dy} < 0$, $-\frac{dx}{dy} = \left|\frac{dx}{dy}\right|$, yielding $f_Y(y) = f_X(g^{-1}(y))\left|\frac{dx}{dy}\right|$.

2. **Q: If $X \sim \text{Uniform}(-1, 2)$ and $Y = X^2$, why does $f_Y(y)$ have two different pieces on $(0, 4)$?**
   **A:** For $0 < y \le 1$, both roots $\pm\sqrt{y}$ lie in $(-1, 2)$, so both contribute: $f_Y(y) = \frac{1}{3\sqrt{y}}$. For $1 < y < 4$, $-\sqrt{y} < -1$ falls outside the support, so only $+\sqrt{y}$ contributes: $f_Y(y) = \frac{1}{6\sqrt{y}}$.

3. **Q: If $X \sim \text{Uniform}(0, 1)$ and $Y = -2\ln X$, find the PDF of $Y$.**
   **A:** Strictly decreasing map from $(0, 1)$ onto $(0, \infty)$. Inverse: $x = e^{-y/2}$, so $\left|\frac{dx}{dy}\right| = \frac{1}{2}e^{-y/2}$. Since $f_X(x) = 1$, $f_Y(y) = \frac{1}{2}e^{-y/2}$ for $y > 0$ (i.e., $\text{Exponential}(\lambda = \frac{1}{2})$!).

4. **Q: Prove the Probability Integral Transform: if $X$ is continuous with strictly increasing CDF $F_X$, then $U = F_X(X) \sim \text{Uniform}(0, 1)$.**
   **A:** For $u \in (0, 1)$, $F_U(u) = P(F_X(X) \le u) = P(X \le F_X^{-1}(u)) = F_X(F_X^{-1}(u)) = u$ (with $0$ for $u \le 0$ and $1$ for $u \ge 1$), which is the CDF of $\text{Uniform}(0, 1)$.

5. **Q: Why does the Jacobian formula fail for $Y = \max(0, X)$ when $X \sim \text{Uniform}(-1, 3)$?**
   **A:** Because $g(x) = 0$ is flat on $[-1, 0]$ (not strictly monotonic; $g'(x) = 0$), compressing a continuous interval of probability $\frac{1}{4}$ into a discrete point mass $P(Y = 0) = \frac{1}{4}$. The resulting $Y$ is a mixed RV, so the CDF method must be used.
