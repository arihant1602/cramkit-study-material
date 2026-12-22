---
title: "Discrete and Continuous Random Variables"
summary: "Formal definition of random variables, PMFs for discrete variables, PDFs for continuous variables (including why P(X=x)=0 and f(x) can exceed 1), CDFs with complete proofs of all properties, quantiles, median, mode, and mixed random variables."
---

## 1. Plain-Language Intuition

Raw sample spaces are often awkward to work with: tossing three coins gives $\Omega = \{HHH, HHT, HTH, \ldots\}$, and drawing a bulb gives words like `"good"` or `"defective"`. You cannot take the average of `"Head"` and `"Tail"`, nor can you integrate over `"good"`.

A **random variable** solves this by acting as a **translator** that assigns a real number to every outcome in $\Omega$—for instance, "count the number of Heads" or "measure the voltage in volts." Once outcomes become numbers, the full power of algebra and calculus unlocks: we can compute averages, variances, medians, and probabilities over intervals effortlessly.

---

## 2. Formal Definition of a Random Variable

Let $(\Omega, \mathcal{F}, P)$ be a probability space. A (real-valued) **random variable** is a function
$$X : \Omega \to \mathbb{R}$$
that is **measurable**—meaning that for every real number $x \in \mathbb{R}$, the preimage
$$\{X \le x\} = \{\omega \in \Omega : X(\omega) \le x\}$$
belongs to the event $\sigma$-algebra $\mathcal{F}$.

**Why is measurability required?** Because we need to ask questions like "what is $P(X \le x)$?" and only sets in $\mathcal{F}$ are guaranteed to have well-defined probabilities! (When $\Omega$ is finite or countable and $\mathcal{F} = \mathcal{P}(\Omega)$, *every* function $X : \Omega \to \mathbb{R}$ is automatically measurable.)

### Notation and Terminology

- **Uppercase letters** ($X, Y, Z$) denote the random variable itself (a function).
- **Lowercase letters** ($x, y, z$) denote a specific realized numerical value.
- **Shorthand:** $P(X = x)$ means $P(\{\omega \in \Omega : X(\omega) = x\})$, and $P(a < X \le b)$ means $P(\{\omega \in \Omega : a < X(\omega) \le b\})$.
- **Support (range)** $\mathcal{S}_X$: the set of values where $X$ puts positive probability mass (discrete) or positive density (continuous).
- **Induced probability distribution:** Assigning probability to subsets $B \in \mathcal{B}(\mathbb{R})$ via $P_X(B) = P(X \in B) = P(\{\omega : X(\omega) \in B\})$.

*(Note: Despite the name, a random variable is neither "random" in the deterministic sense of the function rule nor a "variable" in the algebraic sense—it is a fixed, deterministic function acting on a random outcome $\omega$!)*

---

## 3. Discrete Random Variables and PMF

### 3.1 Definition

A random variable $X$ is **discrete** if its set of possible values (its range/support) $\mathcal{S}_X = \{x_1, x_2, \ldots\}$ is **finite or countably infinite** (for example, number of defective chips, count of server hits per minute, or roll of a die).

### 3.2 Probability Mass Function (PMF)

The **probability mass function (PMF)** of a discrete random variable $X$ is the function $p_X : \mathbb{R} \to [0, 1]$ defined by
$$p_X(x) = P(X = x) = P(\{\omega \in \Omega : X(\omega) = x\}).$$

For every $x \notin \mathcal{S}_X$, $p_X(x) = 0$.

### 3.3 Characterization Properties of a PMF

A function $p(x)$ is a valid PMF if and only if:

1. **Non-negativity:** $p(x) \ge 0$ for all $x \in \mathbb{R}$ (and in fact $0 \le p(x) \le 1$).
2. **Normalization:** $\displaystyle\sum_{x \in \mathcal{S}_X} p(x) = 1$.

To compute the probability of any set $A \subseteq \mathbb{R}$:
$$P(X \in A) = \sum_{x \in A \cap \mathcal{S}_X} p_X(x).$$

---

## 4. Continuous Random Variables and PDF

### 4.1 Definition

A random variable $X$ is **(absolutely) continuous** if there exists a non-negative, integrable function $f_X : \mathbb{R} \to [0, \infty)$ such that for every interval $[a, b] \subseteq \mathbb{R}$:
$$P(a \le X \le b) = \int_{a}^{b} f_X(x)\,dx.$$

The function $f_X(x)$ is called the **probability density function (PDF)** of $X$. Visually, probability is the **area under the PDF curve** between $a$ and $b$.

### 4.2 Characterization Properties of a PDF

A function $f(x)$ is a valid PDF if and only if:

1. **Non-negativity:** $f(x) \ge 0$ for all $x \in \mathbb{R}$.
2. **Normalization:** $\displaystyle\int_{-\infty}^{\infty} f(x)\,dx = 1$.

*(Notice there is **NO** requirement that $f(x) \le 1$!)*

### 4.3 Two Crucial Insights That Confuse Almost Everyone

#### Insight 1: Why is $P(X = x) = 0$ for a continuous RV?

For any single point $c \in \mathbb{R}$:
$$P(X = c) = P(c \le X \le c) = \int_{c}^{c} f_X(x)\,dx = 0.$$

Think of an infinitely precise spinner stopped on $[0, 1]$: there are uncountably infinitely many points on the circle. If every point had even a tiny positive probability $\epsilon > 0$, their sum would explode to $+\infty$, violating $P(\Omega) = 1$.

> [!NOTE]
> **Zero probability $\ne$ impossible!** The spinner *must* stop at *some* exact real number $c \in [0, 1]$, so $\{X = c\}$ can physically happen even though $P(X = c) = 0$. What *is* guaranteed for any continuous RV is that strict and non-strict inequalities give the **exact same probability**:
> $$P(a < X < b) = P(a \le X < b) = P(a < X \le b) = P(a \le X \le b) = \int_{a}^{b} f_X(x)\,dx.$$

#### Insight 2: Why can $f_X(x)$ exceed $1$?

Because **$f_X(x)$ is NOT a probability—it is a probability *density*** (probability per unit length), just like linear mass density in physics is measured in $\text{kg/m}$.

A steel rod of length $0.25\,\text{m}$ and total mass $1\,\text{kg}$ has uniform density $\rho = 1 / 0.25 = 4\,\text{kg/m} > 1$, yet its total mass is still $1\,\text{kg}$. Similarly, if $X \sim \text{Uniform}(0, 0.25)$, then:
$$f_X(x) = \begin{cases} 4, & 0 \le x \le 0.25, \\ 0, & \text{otherwise.} \end{cases}$$
Here $f_X(x) = 4 > 1$, which is completely valid because $f_X(x) \ge 0$ and the total area is $\int_0^{0.25} 4\,dx = 4 \times 0.25 = 1$.

### 4.4 Visualizing a PDF and Its CDF

Consider the continuous random variable with PDF $f_X(x) = 6x(1 - x)$ on $[0, 1]$ (and $0$ elsewhere). Note that $\int_0^1 6x(1 - x)\,dx = [3x^2 - 2x^3]_0^1 = 1$. Its peak density at $x = 0.5$ is $f_X(0.5) = 6(0.5)(0.5) = 1.5 > 1$, while its CDF $F_X(x) = 3x^2 - 2x^3$ rises smoothly from $0$ to $1$ and crosses $0.5$ right at $x = 0.5$:

```plot
x: 0, 1
y: 0, 1.6
y = 6*x*(1-x)
y = 3*x*x - 2*x*x*x
```

---

## 5. Cumulative Distribution Function (CDF)

The **cumulative distribution function (CDF)** unifies discrete, continuous, and mixed random variables under a **single** definition that works for every real-valued RV without exception!

### 5.1 Formal Definition

For any random variable $X$ and any real number $x \in \mathbb{R}$:
$$F_X(x) = P(X \le x).$$

- **Discrete RV:** $F_X(x) = \displaystyle\sum_{t \in \mathcal{S}_X,\; t \le x} p_X(t)$ (a **right-continuous step function** that jumps upward by $p_X(x_k)$ at each point $x_k \in \mathcal{S}_X$ and stays flat between jumps).
- **Continuous RV:** $F_X(x) = \displaystyle\int_{-\infty}^{x} f_X(t)\,dt$ (a **continuous** curve—differentiable wherever $f_X$ is continuous, with $F_X'(x) = f_X(x)$ by the Fundamental Theorem of Calculus).

### 5.2 Complete List of CDF Properties (with Proofs)

Let $F_X(x) = P(X \le x)$ be the CDF of any random variable $X$.

1. **Boundedness:** $0 \le F_X(x) \le 1$ for all $x \in \mathbb{R}$.
   - *Proof:* $F_X(x)$ is the probability of the event $\{X \le x\}$, and every probability lies in $[0, 1]$. $\blacksquare$

2. **Monotone Non-Decreasing:** If $a \le b$, then $F_X(a) \le F_X(b)$.
   - *Proof:* Whenever $a \le b$, the event $\{X \le a\}$ is a subset of $\{X \le b\}$. By monotonicity of probability, $P(X \le a) \le P(X \le b)$, i.e., $F_X(a) \le F_X(b)$. $\blacksquare$

3. **Limits at $\pm\infty$:**
   $$\lim_{x \to -\infty} F_X(x) = 0 \qquad \text{and} \qquad \lim_{x \to +\infty} F_X(x) = 1.$$
   - *Proof:* Let $x_n \downarrow -\infty$. The nested decreasing events $E_n = \{X \le x_n\}$ satisfy $\bigcap_{n=1}^{\infty} E_n = \emptyset$ (no real number $X(\omega)$ is $\le$ every integer $-n$). By continuity of probability from above, $\lim_{n\to\infty} P(E_n) = P(\emptyset) = 0$. Similarly, for $x_n \uparrow +\infty$, $G_n = \{X \le x_n\}$ increases to $\bigcup_{n=1}^{\infty} G_n = \Omega$, so $\lim_{n\to\infty} P(G_n) = P(\Omega) = 1$. $\blacksquare$

4. **Right-Continuity:** For every $x \in \mathbb{R}$,
   $$\lim_{h \to 0^+} F_X(x + h) = F_X(x).$$
   - *Proof:* Take any sequence $h_n \downarrow 0$. The nested decreasing events $E_n = \{X \le x + h_n\}$ satisfy $\bigcap_{n=1}^{\infty} E_n = \{X \le x\}$ (a real number is $\le x + h_n$ for all $h_n \downarrow 0$ if and only if it is $\le x$). By continuity of probability from above, $\lim_{n\to\infty} F_X(x + h_n) = P(X \le x) = F_X(x)$. $\blacksquare$
   - *(Notice why the $\le$ in $P(X \le x)$ matters: at a jump point $x_k$ of a discrete RV, the CDF takes the **upper/solid-dot value** at $x_k$, matching the limit from the right, NOT the limit from the left!)*

5. **Half-Open Interval Probability:** For any $a < b$,
   $$P(a < X \le b) = F_X(b) - F_X(a).$$
   - *Proof:* Since $a < b$, $\{X \le b\} = \{X \le a\} \cup \{a < X \le b\}$ as a disjoint union. By finite additivity, $F_X(b) = F_X(a) + P(a < X \le b)$, so $P(a < X \le b) = F_X(b) - F_X(a)$. $\blacksquare$

6. **Point Mass (Jump) Formula:** Letting $F_X(x^-) = \lim_{h \to 0^+} F_X(x - h)$ denote the left-hand limit:
   $$P(X = x) = F_X(x) - F_X(x^-).$$
   - *Proof:* For $h_n \downarrow 0$, $\{X = x\} = \bigcap_{n=1}^{\infty} \{x - h_n < X \le x\}$. By Property 5 and continuity from above, $P(X = x) = \lim_{n\to\infty} [F_X(x) - F_X(x - h_n)] = F_X(x) - F_X(x^-)$. $\blacksquare$
   - For a continuous RV, $F_X$ is continuous everywhere, so $F_X(x^-) = F_X(x)$ and $P(X = x) = 0$.

### 5.3 All Four Inequality Variants (Exam Gold!)

| Event | General Formula (Any RV) | Continuous RV Simplification |
| :--- | :--- | :--- |
| $P(a < X \le b)$ | $F_X(b) - F_X(a)$ | $F_X(b) - F_X(a)$ |
| $P(a \le X \le b)$ | $F_X(b) - F_X(a^-) = F_X(b) - F_X(a) + P(X = a)$ | $F_X(b) - F_X(a)$ |
| $P(a < X < b)$ | $F_X(b^-) - F_X(a) = F_X(b) - F_X(a) - P(X = b)$ | $F_X(b) - F_X(a)$ |
| $P(a \le X < b)$ | $F_X(b^-) - F_X(a^-)$ | $F_X(b) - F_X(a)$ |
| $P(X > a)$ | $1 - F_X(a)$ | $1 - F_X(a)$ |
| $P(X \ge a)$ | $1 - F_X(a^-) = 1 - F_X(a) + P(X = a)$ | $1 - F_X(a)$ |

---

## 6. Discrete vs. Continuous RVs: Side-by-Side Comparison

| Feature | Discrete RV | Continuous RV |
| :--- | :--- | :--- |
| **Support $\mathcal{S}_X$** | Finite or countably infinite | Interval(s) / uncountable subset of $\mathbb{R}$ |
| **Distribution function** | PMF $p_X(x) = P(X = x)$ | PDF $f_X(x) = F_X'(x)$ |
| **Maximum value** | Always $\le 1$ | Can be any finite number $> 1$ (or even unbounded) |
| **Normalization** | $\sum_x p_X(x) = 1$ | $\int_{-\infty}^{\infty} f_X(x)\,dx = 1$ |
| **Probability at a single point** | Can be $> 0$ | Always $0$ |
| **CDF shape** | Right-continuous step function | Continuous curve |
| **Recovering PMF/PDF from CDF** | $p_X(x) = F_X(x) - F_X(x^-)$ | $f_X(x) = \dfrac{d}{dx} F_X(x)$ (where differentiable) |
| **Strict vs. non-strict endpoints** | **Matters!** $P(X < a) \ne P(X \le a)$ if $p_X(a) > 0$ | **Does not matter!** |

---

## 7. Quantiles, Median, Mode, and IQR

- **$q$-th Quantile ($x_q$, for $0 < q < 1$):** Also called the **$100q$-th percentile**.
  - *Continuous RV (with strictly increasing CDF on support):* the unique solution to
    $$F_X(x_q) = q.$$
  - *General (including discrete) RV:* the generalized inverse $x_q = \inf\{x \in \mathbb{R} : F_X(x) \ge q\}$.
- **First Quartile ($Q_1$):** $q = 0.25$ ($F_X(Q_1) = 0.25$).
- **Median ($m$ or $Q_2$):** $q = 0.50$ ($F_X(m) = 0.50$ — splits the probability mass in half).
- **Third Quartile ($Q_3$):** $q = 0.75$ ($F_X(Q_3) = 0.75$).
- **Interquartile Range (IQR):** $\text{IQR} = Q_3 - Q_1$ (measures spread of the middle $50\%$ of the distribution, resistant to outliers).
- **Mode:** The value $x$ that maximizes the PMF $p_X(x)$ (discrete) or PDF $f_X(x)$ (continuous). A distribution with two distinct peaks is *bimodal*; remember to check boundary points as well as stationary points $f_X'(x) = 0$!

---

## 8. Brief Note on Mixed Random Variables

Not every random variable is purely discrete or purely continuous! A **mixed random variable** puts positive point mass on one or more discrete values *and* spreads the remaining probability continuously over an interval.

**Example (Insurance claim with a deductible, or censored waiting time):** Suppose $X$ equals $0$ with probability $0.4$ (no claim exceeds the deductible), and when $X > 0$, it has continuous density $f_{\text{cont}}(x) = 0.3\,e^{-x/2}$ for $x > 0$.

- Total probability check:
  $$P(X = 0) + \int_{0}^{\infty} 0.3\,e^{-x/2}\,dx = 0.4 + 0.3\left[-2e^{-x/2}\right]_{0}^{\infty} = 0.4 + 0.6 = 1.$$
- CDF:
  $$F_X(x) = \begin{cases} 0, & x < 0, \\ 0.4 + 0.6\left(1 - e^{-x/2}\right) = 1 - 0.6\,e^{-x/2}, & x \ge 0. \end{cases}$$
- Notice $F_X(x)$ has a **jump of size $0.4$ at $x = 0$** (discrete part) and rises **smoothly** for $x > 0$ (continuous part).
- $P(X \le 2) = F_X(2) = 1 - 0.6\,e^{-1} \approx 1 - 0.220728 = 0.7793$, which splits into $P(X = 0) = 0.4$ plus $P(0 < X \le 2) = 0.6(1 - e^{-1}) \approx 0.3793$.

---

## 9. Fully Worked Examples

### Example 1: Discrete RV from Sampling Without Replacement (PMF & CDF)

A box contains $4$ good bulbs and $3$ defective bulbs ($7$ total). Three bulbs are drawn randomly without replacement. Let $X$ be the number of defective bulbs drawn.
**(a)** Find the PMF of $X$. **(b)** Write the piecewise CDF $F_X(x)$. **(c)** Compute $P(1 \le X < 3)$ and $P(1 < X \le 3)$.

**Solution.**
Support: $\mathcal{S}_X = \{0, 1, 2, 3\}$. Total ways to choose $3$ from $7$: $\binom{7}{3} = 35$.

- **(a) PMF:** $p_X(k) = \dfrac{\binom{3}{k}\binom{4}{3 - k}}{\binom{7}{3}}$:
  - $p_X(0) = \dfrac{\binom{3}{0}\binom{4}{3}}{35} = \dfrac{1 \times 4}{35} = \dfrac{4}{35}$
  - $p_X(1) = \dfrac{\binom{3}{1}\binom{4}{2}}{35} = \dfrac{3 \times 6}{35} = \dfrac{18}{35}$
  - $p_X(2) = \dfrac{\binom{3}{2}\binom{4}{1}}{35} = \dfrac{3 \times 4}{35} = \dfrac{12}{35}$
  - $p_X(3) = \dfrac{\binom{3}{3}\binom{4}{0}}{35} = \dfrac{1 \times 1}{35} = \dfrac{1}{35}$
  - Check normalization: $\dfrac{4 + 18 + 12 + 1}{35} = \dfrac{35}{35} = 1$. Valid!
  - Mode: $x = 1$ (highest mass $\frac{18}{35}$).

- **(b) CDF:** Accumulate masses from left to right:
  $$F_X(x) = \begin{cases} 0, & x < 0, \\ \frac{4}{35}, & 0 \le x < 1, \\ \frac{22}{35}, & 1 \le x < 2, \\ \frac{34}{35}, & 2 \le x < 3, \\ 1, & x \ge 3. \end{cases}$$

- **(c) Strict vs. non-strict intervals (watch the endpoints!):**
  - $P(1 \le X < 3) = p_X(1) + p_X(2) = \frac{18}{35} + \frac{12}{35} = \frac{30}{35} = \frac{6}{7}$.
    *(CDF check: $F_X(3^-) - F_X(1^-) = \frac{34}{35} - \frac{4}{35} = \frac{30}{35} = \frac{6}{7}$.)*
  - $P(1 < X \le 3) = p_X(2) + p_X(3) = \frac{12}{35} + \frac{1}{35} = \frac{13}{35}$.
    *(CDF check: $F_X(3) - F_X(1) = 1 - \frac{22}{35} = \frac{13}{35}$.)*

---

### Example 2: Discrete PMF with Unknown Constant $k$

A discrete RV $X$ has PMF $p_X(x) = k x$ for $x \in \{1, 2, 3, 4, 5\}$ and $0$ otherwise.
**(a)** Find $k$ and verify validity. **(b)** Find $P(X > 2 \mid X \le 4)$.

**Solution.**
- **(a)** Normalization:
  $$\sum_{x=1}^{5} k x = k(1 + 2 + 3 + 4 + 5) = 15k = 1 \implies k = \frac{1}{15}.$$
  Since $k = \frac{1}{15} > 0$ and $x > 0$ for all $x \in \{1, 2, 3, 4, 5\}$, $p_X(x) \ge 0$ everywhere and sums to $1$.
- **(b)** Conditional probability:
  $$P(X > 2 \mid X \le 4) = \frac{P(2 < X \le 4)}{P(X \le 4)} = \frac{p_X(3) + p_X(4)}{p_X(1) + p_X(2) + p_X(3) + p_X(4)} = \frac{3/15 + 4/15}{1/15 + 2/15 + 3/15 + 4/15} = \frac{7}{10} = 0.70.$$

---

### Example 3: Piecewise Continuous PDF (Normalization, CDF, Median, $Q_3$, Mode)

A continuous RV $X$ has PDF:
$$f_X(x) = \begin{cases} k x, & 0 \le x \le 1, \\ \dfrac{k(3 - x)}{2}, & 1 < x \le 3, \\ 0, & \text{otherwise.} \end{cases}$$

Find: **(a)** $k$, **(b)** the mode, **(c)** the CDF $F_X(x)$, **(d)** $P(0.5 \le X \le 2)$, **(e)** the median $m$, and **(f)** the third quartile $Q_3$.

**Solution.**

- **(a) Normalization constant $k$:**
  $$\int_{0}^{1} k x\,dx + \int_{1}^{3} \frac{k(3 - x)}{2}\,dx = k\left[\frac{x^2}{2}\right]_{0}^{1} + \frac{k}{2}\left[3x - \frac{x^2}{2}\right]_{1}^{3}$$
  $$= \frac{k}{2} + \frac{k}{2}\left[\left(9 - \frac{9}{2}\right) - \left(3 - \frac{1}{2}\right)\right] = \frac{k}{2} + \frac{k}{2}(4.5 - 2.5) = \frac{k}{2} + k = \frac{3k}{2}.$$
  Setting $\frac{3k}{2} = 1$ gives $k = \dfrac{2}{3}$.
  *(Geometric check: the PDF is a triangle with base $3$ and height $k$, so area $= \frac{1}{2}(3)(k) = \frac{3k}{2} = 1 \implies k = \frac{2}{3}$. Matches!)*
  So:
  $$f_X(x) = \begin{cases} \frac{2}{3}x, & 0 \le x \le 1, \\ 1 - \frac{x}{3}, & 1 < x \le 3, \\ 0, & \text{otherwise.} \end{cases}$$

- **(b) Mode:** $f_X(x)$ increases linearly on $[0, 1]$ from $0$ to $\frac{2}{3}$, then decreases linearly on $[1, 3]$ from $\frac{2}{3}$ to $0$. Therefore the unique **mode is $x = 1$**.

- **(c) Piecewise CDF $F_X(x) = \int_{-\infty}^x f_X(t)\,dt$:**
  - For $x < 0$: $F_X(x) = 0$.
  - For $0 \le x \le 1$:
    $$F_X(x) = \int_{0}^{x} \frac{2}{3}t\,dt = \frac{x^2}{3}.$$
    Note $F_X(1) = \frac{1}{3}$.
  - For $1 < x \le 3$ (do **not** forget to add $F_X(1) = \frac{1}{3}$!):
    $$F_X(x) = F_X(1) + \int_{1}^{x} \left(1 - \frac{t}{3}\right)dt = \frac{1}{3} + \left[t - \frac{t^2}{6}\right]_{1}^{x} = \frac{1}{3} + \left(x - \frac{x^2}{6}\right) - \left(1 - \frac{1}{6}\right)$$
    $$= -\frac{x^2}{6} + x - \frac{1}{2}.$$
    Check continuity at endpoints: $F_X(1) = -\frac{1}{6} + 1 - \frac{1}{2} = \frac{1}{3}$ (matches!), and $F_X(3) = -\frac{9}{6} + 3 - \frac{1}{2} = 1$ (matches!).
  - For $x > 3$: $F_X(x) = 1$.

  Combined:
  $$F_X(x) = \begin{cases} 0, & x < 0, \\ \frac{x^2}{3}, & 0 \le x \le 1, \\ -\frac{x^2}{6} + x - \frac{1}{2}, & 1 < x \le 3, \\ 1, & x > 3. \end{cases}$$

- **(d) Interval probability:**
  $$P(0.5 \le X \le 2) = F_X(2) - F_X(0.5) = \left(-\frac{4}{6} + 2 - \frac{1}{2}\right) - \frac{0.25}{3} = \frac{5}{6} - \frac{1}{12} = \frac{9}{12} = \frac{3}{4} = 0.75.$$

- **(e) Median $m$:** Since $F_X(1) = \frac{1}{3} < 0.5$ and $F_X(3) = 1$, the median lies in $(1, 3]$. Solve:
  $$-\frac{m^2}{6} + m - \frac{1}{2} = \frac{1}{2} \implies -\frac{m^2}{6} + m - 1 = 0 \implies m^2 - 6m + 6 = 0.$$
  By the quadratic formula:
  $$m = \frac{6 \pm \sqrt{36 - 24}}{2} = 3 \pm \sqrt{3}.$$
  Since $3 + \sqrt{3} \approx 4.732 \notin (1, 3]$, discard it! Thus $m = 3 - \sqrt{3} \approx 1.2679$.

- **(f) Third quartile $Q_3$:** Since $F_X(1) = \frac{1}{3} < 0.75$, $Q_3 \in (1, 3]$. Solve:
  $$-\frac{q^2}{6} + q - \frac{1}{2} = \frac{3}{4} \implies -\frac{q^2}{6} + q - \frac{5}{4} = 0.$$
  Multiply by $-12$:
  $$2q^2 - 12q + 15 = 0 \implies q = \frac{12 \pm \sqrt{144 - 120}}{4} = 3 \pm \frac{\sqrt{6}}{2}.$$
  Discard $3 + \frac{\sqrt{6}}{2} \approx 4.225 > 3$. Thus $Q_3 = 3 - \dfrac{\sqrt{6}}{2} \approx 1.7753$.

---

### Example 4: Unbounded Support PDF

The waiting time $X$ (in minutes) between arrivals has PDF $f_X(x) = k e^{-2x}$ for $x \ge 0$ and $0$ for $x < 0$. Find: **(a)** $k$, **(b)** $F_X(x)$, **(c)** $P(X > 1)$, **(d)** the median and 90th percentile.

**Solution.**
- **(a)** $\displaystyle\int_{0}^{\infty} k e^{-2x}\,dx = k\left[-\frac{e^{-2x}}{2}\right]_{0}^{\infty} = k\left(0 + \frac{1}{2}\right) = \frac{k}{2} = 1 \implies k = 2$.
- **(b)** For $x \ge 0$: $F_X(x) = \displaystyle\int_{0}^{x} 2e^{-2t}\,dt = 1 - e^{-2x}$. (And $F_X(x) = 0$ for $x < 0$.)
- **(c)** $P(X > 1) = 1 - F_X(1) = e^{-2} \approx 0.1353$.
- **(d)** Set $1 - e^{-2x_q} = q \implies e^{-2x_q} = 1 - q \implies x_q = -\dfrac{\ln(1 - q)}{2}$:
  - Median ($q = 0.5$): $m = \dfrac{\ln 2}{2} \approx 0.3466$ minutes.
  - 90th percentile ($q = 0.9$): $x_{0.90} = \dfrac{\ln 10}{2} \approx 1.1513$ minutes.

---

## 10. Common Mistakes and Misconceptions

1. **Believing a PDF must satisfy $f_X(x) \le 1$.**
   - *Fix:* Only the *integral* must equal $1$. A narrow peak can easily reach height $4$, $10$, or $1000$.
2. **Writing $P(X = 2) = f_X(2)$ for a continuous RV.**
   - *Fix:* $f_X(2)$ is a density, not a probability. For every continuous RV, $P(X = 2) = 0$.
3. **Forgetting to carry forward $F_X(c)$ when integrating the next piece of a piecewise PDF.**
   - *Why it happens:* Writing $\int_1^x f_2(t)\,dt$ instead of $F_X(1) + \int_1^x f_2(t)\,dt$.
   - *Fix:* Always verify continuity at every boundary point and verify $\lim_{x \to \infty} F_X(x) = 1$.
4. **Treating $P(a < X < b) = F_X(b) - F_X(a)$ for a discrete RV.**
   - *Fix:* That formula computes $P(a < X \le b)$! For discrete RVs, always check whether the left endpoint is excluded and the right endpoint is included.
5. **Keeping the wrong quadratic root when solving $F_X(m) = 0.5$.**
   - *Fix:* Check which root actually falls inside the piece's domain interval!
6. **Checking only $f_X'(x) = 0$ for the mode.**
   - *Fix:* A triangular or exponential PDF achieves its maximum at a corner or endpoint where $f_X'(x) \ne 0$ (or does not exist). Always inspect the entire piecewise graph!

---

## 11. Exam Notes

### Memorisation Checklist

- [ ] Random variable $X : \Omega \to \mathbb{R}$ is a measurable function ($\{X \le x\} \in \mathcal{F}$).
- [ ] Valid PMF: $p(x) \ge 0$ and $\sum p(x) = 1$.
- [ ] Valid PDF: $f(x) \ge 0$ and $\int_{-\infty}^{\infty} f(x)\,dx = 1$ (no upper bound of $1$!).
- [ ] Continuous RV: $P(X = c) = 0$; strict and non-strict inequalities agree.
- [ ] CDF $F_X(x) = P(X \le x)$: all 6 properties ($0 \le F \le 1$, non-decreasing, limits $0$ and $1$, right-continuous, $P(a < X \le b) = F(b) - F(a)$, jump $= F(x) - F(x^-)$).
- [ ] Quantile $x_q$: $F_X(x_q) = q$; Median $q = 0.5$, $Q_1$ ($0.25$), $Q_3$ ($0.75$), $\text{IQR} = Q_3 - Q_1$.
- [ ] Mixed RV: total mass $= \sum_{\text{jumps}} p(x_i) + \int f_{\text{cont}}(x)\,dx = 1$.

### Likely Exam Questions and Short Answers

1. **Q: Can a PDF take values greater than $1$? Give a simple example.**
   **A:** Yes. A PDF is a probability *density* (probability per unit length), not a probability. For $X \sim \text{Uniform}(0, 0.25)$, $f_X(x) = 4$ on $[0, 0.25]$ and $0$ elsewhere; $f_X \ge 0$ and $\int_0^{0.25} 4\,dx = 1$.

2. **Q: If $P(X = x) = 0$ for every point $x$ of a continuous RV, does that mean $X$ can never take any value?**
   **A:** No. Zero probability does not mean impossible on uncountable spaces. Every single realization has length $0$ and therefore zero area under the PDF, while intervals of positive length still carry positive probability.

3. **Q: State the 4 defining properties (characterization) of a valid CDF $F(x)$.**
   **A:** (1) Non-decreasing ($a \le b \implies F(a) \le F(b)$), (2) Right-continuous ($\lim_{h \to 0^+} F(x + h) = F(x)$), (3) $\lim_{x \to -\infty} F(x) = 0$, and (4) $\lim_{x \to +\infty} F(x) = 1$.

4. **Q: For a discrete RV with CDF $F_X$, write formulas for $P(a \le X < b)$ and $P(X = a)$.**
   **A:** $P(a \le X < b) = F_X(b^-) - F_X(a^-)$, and $P(X = a) = F_X(a) - F_X(a^-)$.

5. **Q: How do you find the PDF from a piecewise continuous CDF?**
   **A:** Differentiate each piece: $f_X(x) = F_X'(x)$ on the open sub-intervals where $F_X$ is differentiable (and $0$ where $F_X$ is constant).
