---
title: "Joint, Marginal, and Conditional Distributions"
summary: "Bivariate discrete and continuous random variables covering joint PMFs/PDFs, marginal and conditional distributions, joint CDFs with mixed partial derivatives, rectangular-support requirement for independence, and worked rectangular and triangular examples."
---

## 1. Plain-Language Intuition

Real-world engineering systems rarely have just one random quantity. You might measure a student's *study hours* and *exam score*, a network packet's *delay* and *jitter*, or the *voltage* and *current* across a noisy component.

Studying each variable alone (its **marginal** distribution) misses how the two move *together*. A **joint distribution** captures the complete probabilistic picture of the pair $(X, Y)$ simultaneously—like a 2D height map (or table of weights) over the $(x, y)$-plane. From that single joint map, you can:

- Sum or integrate out one variable to recover each variable's **marginal** distribution (flattening the map onto the $x$-axis or $y$-axis).
- Slice the map at a fixed value $X = x$ and rescale the slice to total probability $1$ to get the **conditional** distribution of $Y$ given $X = x$.
- Test whether $X$ and $Y$ are **independent** (whether knowing $X$ changes the slice for $Y$ at all).

---

## 2. Bivariate Discrete Random Variables

Let $X$ and $Y$ be two discrete random variables defined on the *same* probability space $(\Omega, \mathcal{F}, P)$ with countable supports $\mathcal{S}_X$ and $\mathcal{S}_Y$.

### 2.1 Joint PMF

The **joint probability mass function** of $(X, Y)$ is
$$p_{XY}(x, y) = P(X = x, Y = y) = P(\{X = x\} \cap \{Y = y\}).$$

**Validity conditions:**
1. **Non-negativity:** $p_{XY}(x, y) \ge 0$ for all $(x, y) \in \mathbb{R}^2$.
2. **Normalization:** $\displaystyle\sum_{x \in \mathcal{S}_X} \sum_{y \in \mathcal{S}_Y} p_{XY}(x, y) = 1$.

For any 2D region $R \subseteq \mathbb{R}^2$:
$$P((X, Y) \in R) = \sum_{(x, y) \in R} p_{XY}(x, y).$$

When $\mathcal{S}_X$ and $\mathcal{S}_Y$ are finite, $p_{XY}$ is written in a **two-way contingency/probability table**, with $x$ indexing rows and $y$ indexing columns.

### 2.2 Marginal PMFs

"Marginal" literally means written in the **margins** (row totals and column totals) of the joint table!

$$p_X(x) = P(X = x) = \sum_{y \in \mathcal{S}_Y} p_{XY}(x, y) \qquad (\text{sum across row } x),$$
$$p_Y(y) = P(Y = y) = \sum_{x \in \mathcal{S}_X} p_{XY}(x, y) \qquad (\text{sum down column } y).$$

Both follow directly from countable additivity because the events $\{Y = y\}$ partition $\Omega$, so $\{X = x\} = \bigcup_y (\{X = x\} \cap \{Y = y\})$ disjointly.

### 2.3 Conditional PMFs

For any $x$ with $p_X(x) > 0$, the **conditional PMF of $Y$ given $X = x$** is:
$$p_{Y \mid X}(y \mid x) = P(Y = y \mid X = x) = \frac{p_{XY}(x, y)}{p_X(x)}.$$

Similarly, for any $y$ with $p_Y(y) > 0$:
$$p_{X \mid Y}(x \mid y) = P(X = x \mid Y = y) = \frac{p_{XY}(x, y)}{p_Y(y)}.$$

**Validity check:** For each fixed $x$ with $p_X(x) > 0$, $p_{Y \mid X}(y \mid x)$ is a genuine 1D PMF over $y$:
$$\sum_{y \in \mathcal{S}_Y} p_{Y \mid X}(y \mid x) = \frac{1}{p_X(x)} \sum_{y \in \mathcal{S}_Y} p_{XY}(x, y) = \frac{p_X(x)}{p_X(x)} = 1.$$

**Multiplication rule:** $p_{XY}(x, y) = p_X(x)\,p_{Y \mid X}(y \mid x) = p_Y(y)\,p_{X \mid Y}(x \mid y)$.

---

## 3. Bivariate Continuous Random Variables

### 3.1 Joint PDF

Two random variables $(X, Y)$ are **jointly continuous** if there exists a non-negative integrable function $f_{XY} : \mathbb{R}^2 \to [0, \infty)$ such that for every measurable region $R \subseteq \mathbb{R}^2$:
$$P((X, Y) \in R) = \iint_{R} f_{XY}(x, y)\,dy\,dx.$$

Think of $z = f_{XY}(x, y)$ as a 3D surface floating above the $(x, y)$-plane: probability is the **volume** under the surface over region $R$.

**Validity conditions:**
1. **Non-negativity:** $f_{XY}(x, y) \ge 0$ for all $(x, y) \in \mathbb{R}^2$.
2. **Normalization (total volume $= 1$):**
   $$\int_{-\infty}^{\infty} \int_{-\infty}^{\infty} f_{XY}(x, y)\,dy\,dx = 1.$$

*(Just as in 1D, the probability of any single point $(x_0, y_0)$—or even any 1D curve such as $X = Y$—is $0$ because a point or curve has zero 2D area! Also, $f_{XY}(x, y)$ can exceed $1$.)*

### 3.2 Strategy for Setting Double-Integral Limits

Setting limits incorrectly is the #1 source of lost marks in continuous joint distribution problems. Follow this 4-step workflow every time:

1. **Draw the joint support $\mathcal{S}_{XY}$** in the $(x, y)$-plane (mark every boundary equation, such as $y = 0$, $x = 1$, and $y = x$).
2. **Shade the target event region $R$** and intersect it with $\mathcal{S}_{XY}$—only integrate over $R \cap \mathcal{S}_{XY}$!
3. **Choose slice direction:**
   - **$dy\,dx$ (vertical slices):** inner limits are bottom curve $y_{\text{low}}(x)$ to top curve $y_{\text{high}}(x)$; outer limits are leftmost constant $x_{\min}$ to rightmost constant $x_{\max}$.
   - **$dx\,dy$ (horizontal slices):** inner limits are left curve $x_{\text{left}}(y)$ to right curve $x_{\text{right}}(y)$; outer limits are bottom constant $y_{\min}$ to top constant $y_{\max}$.
4. **Pick whichever order avoids splitting the region into two integrals!** (And verify the outer limits are always **constants**, never depending on the inner variable.)

### 3.3 Marginal PDFs

Integrate out the *other* variable over all values allowed by the joint support (be extra careful when the support is non-rectangular!):
$$f_X(x) = \int_{-\infty}^{\infty} f_{XY}(x, y)\,dy, \qquad f_Y(y) = \int_{-\infty}^{\infty} f_{XY}(x, y)\,dx.$$

**Always write the support** of $f_X(x)$ and $f_Y(y)$ explicitly (and verify $\int f_X(x)\,dx = 1$ and $\int f_Y(y)\,dy = 1$!).

### 3.4 Conditional PDFs

For any $x$ with $f_X(x) > 0$, the **conditional PDF of $Y$ given $X = x$** is:
$$f_{Y \mid X}(y \mid x) = \frac{f_{XY}(x, y)}{f_X(x)},$$
supported on the $y$-values that lie in $\mathcal{S}_{XY}$ for that fixed $x$ (and $0$ elsewhere).

Similarly, for any $y$ with $f_Y(y) > 0$:
$$f_{X \mid Y}(x \mid y) = \frac{f_{XY}(x, y)}{f_Y(y)}.$$

*(Conceptual note: Even though $P(X = x) = 0$ individually, $f_{Y \mid X}(y \mid x)$ is rigorously defined as the limiting conditional density of $Y$ given $x \le X \le x + \Delta x$ as $\Delta x \to 0^+$. Verify: $\int_{-\infty}^{\infty} f_{Y \mid X}(y \mid x)\,dy = \frac{1}{f_X(x)} \int_{-\infty}^{\infty} f_{XY}(x, y)\,dy = \frac{f_X(x)}{f_X(x)} = 1$!)*

### 3.5 Continuous Bayes' Theorem & Multiplication Rule

$$f_{XY}(x, y) = f_X(x)\,f_{Y \mid X}(y \mid x) = f_Y(y)\,f_{X \mid Y}(x \mid y),$$
$$f_{X \mid Y}(x \mid y) = \frac{f_X(x)\,f_{Y \mid X}(y \mid x)}{\int_{-\infty}^{\infty} f_X(t)\,f_{Y \mid X}(y \mid t)\,dt}.$$

---

## 4. Joint Cumulative Distribution Function (Joint CDF)

### 4.1 Definition

For any pair of random variables $(X, Y)$ (discrete, continuous, or mixed):
$$F_{XY}(x, y) = P(X \le x,\; Y \le y).$$

In the continuous case:
$$F_{XY}(x, y) = \int_{-\infty}^{x} \int_{-\infty}^{y} f_{XY}(u, v)\,dv\,du.$$

### 4.2 Properties of the Joint CDF

1. **Bounds:** $0 \le F_{XY}(x, y) \le 1$ for all $(x, y) \in \mathbb{R}^2$.
2. **Limits at infinity:**
   $$\lim_{x \to -\infty} F_{XY}(x, y) = 0, \qquad \lim_{y \to -\infty} F_{XY}(x, y) = 0, \qquad \lim_{\substack{x \to +\infty \\ y \to +\infty}} F_{XY}(x, y) = 1.$$
3. **Marginal CDFs:**
   $$F_X(x) = \lim_{y \to +\infty} F_{XY}(x, y), \qquad F_Y(y) = \lim_{x \to +\infty} F_{XY}(x, y).$$
4. **Right-continuity:** Right-continuous in $x$ and in $y$ separately.
5. **Rectangle Probability (2D Non-Negativity Condition):** For any $a < b$ and $c < d$:
   $$P(a < X \le b,\; c < Y \le d) = F_{XY}(b, d) - F_{XY}(a, d) - F_{XY}(b, c) + F_{XY}(a, c) \ge 0.$$

   *Derivation (inclusion-exclusion on quadrants):* Start with the bottom-left quadrant $(-\infty, b] \times (-\infty, d]$ giving $F(b, d)$. Subtract the left strip $(-\infty, a] \times (-\infty, d]$ giving $-F(a, d)$, and subtract the bottom strip $(-\infty, b] \times (-\infty, c]$ giving $-F(b, c)$. The corner $(-\infty, a] \times (-\infty, c]$ was subtracted *twice*, so add $+F(a, c)$ back!

   > [!WARNING]
   > Being non-decreasing in $x$ alone and in $y$ alone is **NOT sufficient** for a function $F(x, y)$ to be a valid joint CDF! You *must* also satisfy the 2D rectangle inequality $F(b, d) - F(a, d) - F(b, c) + F(a, c) \ge 0$. Classic counterexample: $F(x, y) = 1$ if $x + y \ge 0$ and $0$ if $x + y < 0$ is non-decreasing in both variables and has the right limits at $\pm\infty$, yet taking $a = -1, b = 1, c = -1, d = 1$ gives $F(1,1) - F(-1,1) - F(1,-1) + F(-1,-1) = 1 - 1 - 1 + 0 = -1 < 0$, which is impossible as a probability!

6. **Recovering the Joint PDF:** Wherever $F_{XY}$ has continuous second-order mixed partial derivatives:
   $$f_{XY}(x, y) = \frac{\partial^2 F_{XY}(x, y)}{\partial x\,\partial y}.$$
   *(By applying the Fundamental Theorem of Calculus twice, once for $x$ and once for $y$!)*

---

## 5. Statistical Independence of Random Variables

### 5.1 Formal Definition

Two random variables $X$ and $Y$ are **statistically independent** (written $X \perp Y$) if for all $x, y \in \mathbb{R}$:
$$F_{XY}(x, y) = F_X(x)\,F_Y(y).$$

Equivalently:
- **Discrete:** $p_{XY}(x, y) = p_X(x)\,p_Y(y)$ for **all** $(x, y)$.
  *(Or equivalently: $p_{Y \mid X}(y \mid x) = p_Y(y)$ for all $x$ with $p_X(x) > 0$.)*
- **Continuous:** $f_{XY}(x, y) = f_X(x)\,f_Y(y)$ for all $(x, y)$ (except possibly on a set of zero area).
  *(Or equivalently: $f_{Y \mid X}(y \mid x) = f_Y(y)$ whenever $f_X(x) > 0$.)*

### 5.2 The Factorization Theorem & Rectangular Support Requirement

**Theorem (Practical Independence Shortcut for Continuous RVs).** Jointly continuous RVs $X$ and $Y$ are independent **if and only if**:
1. The joint support $\mathcal{S}_{XY}$ is a **Cartesian product (rectangle)** $\mathcal{S}_X \times \mathcal{S}_Y$—that is, the bounds on $y$ do **not** depend on $x$ and the bounds on $x$ do **not** depend on $y$; **AND**
2. On $\mathcal{S}_{XY}$, the formula factors as $f_{XY}(x, y) = g(x)\,h(y)$ for some non-negative functions $g$ (depending only on $x$) and $h$ (depending only on $y$).

*(You do NOT even need to find the exact normalization constants of $g$ and $h$—if both conditions hold, then $f_X(x) \propto g(x)$ and $f_Y(y) \propto h(y)$ automatically!)*

> [!IMPORTANT]
> **Why triangular support GUARANTEES dependence!** Suppose $f_{XY}(x, y) = 2$ on the triangle $0 < y < x < 1$. The formula $f(x, y) = 2 = 2 \cdot 1$ *looks* like a product of functions of $x$ and $y$, **but** the support is NOT a rectangle! Formally, for $0 < x_0 < y_0 < 1$, the point $(x_0, y_0)$ has $f_{XY}(x_0, y_0) = 0$, whereas $f_X(x_0) = 2x_0 > 0$ and $f_Y(y_0) = 2(1 - y_0) > 0$, so $f_X(x_0)f_Y(y_0) > 0 \ne 0 = f_{XY}(x_0, y_0)$! More simply: if someone tells you $X = 0.2$, then $Y$ *must* lie in $(0, 0.2)$, so knowing $X$ restricts $Y$. They cannot be independent!

### 5.3 Shortcut for Discrete Joint PMF Tables

In a discrete joint PMF table, $X$ and $Y$ are independent if and only if **every row is a scalar multiple of every other row** (equivalently, every column is proportional to every other column). Even a **single zero cell** surrounded by positive row and column totals immediately proves dependence ($0 \ne p_X(x)p_Y(y) > 0$)!

---

## 6. Fully Worked Examples

### Example 1: Discrete Joint PMF Table

Two discrete RVs $X \in \{0, 1, 2\}$ and $Y \in \{1, 2, 3\}$ have joint PMF $p_{XY}(x, y) = k(x + y)$ (and $0$ otherwise).
**(a)** Find $k$ and build the joint + marginal table. **(b)** Find $P(X + Y \le 3)$. **(c)** Find the conditional PMF $p_{Y \mid X}(y \mid 1)$. **(d)** Are $X$ and $Y$ independent?

**Solution.**

- **(a) Constant $k$ and table:**
  Sum $(x + y)$ across all $9$ cells:
  - $x = 0$: $(0+1) + (0+2) + (0+3) = 1 + 2 + 3 = 6$
  - $x = 1$: $(1+1) + (1+2) + (1+3) = 2 + 3 + 4 = 9$
  - $x = 2$: $(2+1) + (2+2) + (2+3) = 3 + 4 + 5 = 12$
  - Grand total $= 6 + 9 + 12 = 27 \implies 27k = 1 \implies k = \dfrac{1}{27}$.

  | $X \setminus Y$ | $y = 1$ | $y = 2$ | $y = 3$ | Marginal $p_X(x)$ |
  | :--- | :--- | :--- | :--- | :--- |
  | **$x = 0$** | $\frac{1}{27}$ | $\frac{2}{27}$ | $\frac{3}{27}$ | $\frac{6}{27} = \frac{2}{9}$ |
  | **$x = 1$** | $\frac{2}{27}$ | $\frac{3}{27}$ | $\frac{4}{27}$ | $\frac{9}{27} = \frac{1}{3}$ |
  | **$x = 2$** | $\frac{3}{27}$ | $\frac{4}{27}$ | $\frac{5}{27}$ | $\frac{12}{27} = \frac{4}{9}$ |
  | **Marginal $p_Y(y)$** | $\frac{6}{27} = \frac{2}{9}$ | $\frac{9}{27} = \frac{1}{3}$ | $\frac{12}{27} = \frac{4}{9}$ | **$1$** |

  *(Sanity check: $\frac{2}{9} + \frac{1}{3} + \frac{4}{9} = \frac{9}{9} = 1$ for both marginals.)*

- **(b)** Cells with $x + y \le 3$: $(0,1), (0,2), (0,3), (1,1), (1,2), (2,1)$:
  $$P(X + Y \le 3) = \frac{1 + 2 + 3 + 2 + 3 + 3}{27} = \frac{14}{27} \approx 0.5185.$$

- **(c)** Conditional PMF of $Y$ given $X = 1$ (divide row $x = 1$ by $p_X(1) = \frac{9}{27}$):
  - $p_{Y \mid X}(1 \mid 1) = \dfrac{2/27}{9/27} = \dfrac{2}{9}$,
  - $p_{Y \mid X}(2 \mid 1) = \dfrac{3/27}{9/27} = \dfrac{3}{9} = \dfrac{1}{3}$,
  - $p_{Y \mid X}(3 \mid 1) = \dfrac{4/27}{9/27} = \dfrac{4}{9}$.
  *(Check sum: $\frac{2}{9} + \frac{3}{9} + \frac{4}{9} = 1$. Notice $p_{Y \mid X}(y \mid 1)$ happens to equal $p_Y(y)$ only at $x = 1$! That's a sneaky trap—do NOT stop after checking just one row!)*

- **(d) Independence check:** Test $(x, y) = (0, 1)$:
  $$p_{XY}(0, 1) = \frac{1}{27} = \frac{3}{81}, \qquad \text{whereas} \qquad p_X(0)\,p_Y(1) = \frac{2}{9} \cdot \frac{2}{9} = \frac{4}{81}.$$
  Since $\frac{3}{81} \ne \frac{4}{81}$, $X$ and $Y$ are **dependent**. (Also obvious because $x + y$ is a sum, not a product!)

---

### Example 2: Continuous Joint PDF on Rectangular Support

Let $f_{XY}(x, y) = k(x + 2y)$ for $0 \le x \le 1,\; 0 \le y \le 2$, and $0$ otherwise.
Find: **(a)** $k$, **(b)** $f_X(x)$ and $f_Y(y)$, **(c)** $f_{Y \mid X}(y \mid x)$, **(d)** $P(X < Y)$, **(e)** whether $X$ and $Y$ are independent.

**Solution.**

- **(a) Normalization constant $k$:**
  $$\int_{0}^{1} \int_{0}^{2} k(x + 2y)\,dy\,dx = k \int_{0}^{1} \left[xy + y^2\right]_{y=0}^{y=2} dx = k \int_{0}^{1} (2x + 4)\,dx = k\left[x^2 + 4x\right]_{0}^{1} = 5k.$$
  Set $5k = 1 \implies k = \dfrac{1}{5}$.

- **(b) Marginals:**
  - For $0 \le x \le 1$:
    $$f_X(x) = \int_{0}^{2} \frac{1}{5}(x + 2y)\,dy = \frac{1}{5}\left[xy + y^2\right]_{0}^{2} = \frac{2x + 4}{5} = \frac{2}{5}x + \frac{4}{5},$$
    and $0$ otherwise. *(Check: $\int_0^1 (\frac{2}{5}x + \frac{4}{5})\,dx = \frac{1}{5} + \frac{4}{5} = 1$.)*
  - For $0 \le y \le 2$:
    $$f_Y(y) = \int_{0}^{1} \frac{1}{5}(x + 2y)\,dx = \frac{1}{5}\left[\frac{x^2}{2} + 2xy\right]_{0}^{1} = \frac{\frac{1}{2} + 2y}{5} = \frac{2}{5}y + \frac{1}{10},$$
    and $0$ otherwise. *(Check: $\int_0^2 (\frac{2}{5}y + \frac{1}{10})\,dy = \frac{4}{5} + \frac{2}{10} = 1$.)*

- **(c) Conditional PDF of $Y$ given $X = x$** (for $0 \le x \le 1$):
  $$f_{Y \mid X}(y \mid x) = \frac{\frac{1}{5}(x + 2y)}{\frac{1}{5}(2x + 4)} = \frac{x + 2y}{2x + 4} = \frac{\frac{x}{2} + y}{x + 2}, \qquad 0 \le y \le 2,$$
  and $0$ otherwise. *(Check: $\int_0^2 \frac{x + 2y}{2x + 4}\,dy = \frac{2x + 4}{2x + 4} = 1$.)*

- **(d) Compute $P(X < Y)$:** On the rectangle $[0, 1] \times [0, 2]$, the line $y = x$ cuts cleanly across from $(0, 0)$ to $(1, 1)$. For each fixed $x \in [0, 1]$, the region $y > x$ runs from $y = x$ up to $y = 2$:
  $$P(X < Y) = \int_{0}^{1} \int_{x}^{2} \frac{1}{5}(x + 2y)\,dy\,dx = \frac{1}{5} \int_{0}^{1} \left[xy + y^2\right]_{y=x}^{y=2} dx$$
  $$= \frac{1}{5} \int_{0}^{1} \left[(2x + 4) - (x^2 + x^2)\right] dx = \frac{1}{5} \int_{0}^{1} (4 + 2x - 2x^2)\,dx$$
  $$= \frac{1}{5}\left[4x + x^2 - \frac{2}{3}x^3\right]_{0}^{1} = \frac{1}{5}\left(4 + 1 - \frac{2}{3}\right) = \frac{1}{5}\cdot\frac{13}{3} = \frac{13}{15} \approx 0.8667.$$

- **(e) Independence:** Even though the support IS a rectangle $[0, 1] \times [0, 2]$, $f_{Y \mid X}(y \mid x) = \frac{x + 2y}{2x + 4}$ explicitly depends on $x$ (equivalently, $f_X(x)f_Y(y) = \frac{(2x+4)(1+4y)}{50} \ne \frac{x+2y}{5}$). Hence $X$ and $Y$ are **dependent**.

---

### Example 3: Continuous Joint PDF on Triangular (Non-Rectangular) Support

Let $f_{XY}(x, y) = k(x + y)$ on the triangle $0 < y < x < 1$, and $0$ otherwise.
Find: **(a)** $k$, **(b)** marginal PDFs $f_X(x)$ and $f_Y(y)$, **(c)** conditional PDFs $f_{Y \mid X}(y \mid x)$ and $f_{X \mid Y}(x \mid y)$, **(d)** $P(Y < 0.25 \mid X = 0.5)$, **(e)** $P(X + Y < 1)$, and **(f)** prove dependence.

**Solution.**

- **(a) Normalization constant $k$:**
  The triangle has vertices $(0,0)$, $(1,0)$, and $(1,1)$. For fixed $x \in (0, 1)$, $y$ runs from $0$ to $x$:
  $$\int_{0}^{1} \int_{0}^{x} k(x + y)\,dy\,dx = k \int_{0}^{1} \left[xy + \frac{y^2}{2}\right]_{0}^{x} dx = k \int_{0}^{1} \frac{3}{2}x^2\,dx = k\left[\frac{x^3}{2}\right]_{0}^{1} = \frac{k}{2}.$$
  Set $\frac{k}{2} = 1 \implies k = 2$. So $f_{XY}(x, y) = 2(x + y)$ for $0 < y < x < 1$.

- **(b) Marginals (watch the limits carefully!):**
  - **For $f_X(x)$:** Fix $x \in (0, 1)$. Inside the triangle, $y$ runs from $0$ to $x$:
    $$f_X(x) = \int_{0}^{x} 2(x + y)\,dy = 2\left[xy + \frac{y^2}{2}\right]_{0}^{x} = 2\left(x^2 + \frac{x^2}{2}\right) = 3x^2, \qquad 0 < x < 1,$$
    and $0$ otherwise. *(Check: $\int_0^1 3x^2\,dx = [x^3]_0^1 = 1$.)*
  - **For $f_Y(y)$:** Fix $y \in (0, 1)$. Because $y < x < 1$, $x$ runs from **$y$ to $1$** (NOT $0$ to $1$!):
    $$f_Y(y) = \int_{y}^{1} 2(x + y)\,dx = 2\left[\frac{x^2}{2} + xy\right]_{x=y}^{x=1} = 2\left[\left(\frac{1}{2} + y\right) - \left(\frac{y^2}{2} + y^2\right)\right]$$
    $$= 1 + 2y - 3y^2, \qquad 0 < y < 1,$$
    and $0$ otherwise. *(Check: $\int_0^1 (1 + 2y - 3y^2)\,dy = [y + y^2 - y^3]_0^1 = 1 + 1 - 1 = 1$.)*

- **(c) Conditional PDFs (ALWAYS write the conditional support!):**
  - For $0 < x < 1$:
    $$f_{Y \mid X}(y \mid x) = \frac{2(x + y)}{3x^2}, \qquad 0 < y < x,$$
    and $0$ otherwise. *(Check: $\int_0^x \frac{2(x+y)}{3x^2}\,dy = \frac{3x^2}{3x^2} = 1$.)*
  - For $0 < y < 1$:
    $$f_{X \mid Y}(x \mid y) = \frac{2(x + y)}{1 + 2y - 3y^2}, \qquad y < x < 1,$$
    and $0$ otherwise.

- **(d) Conditional probability $P(Y < 0.25 \mid X = 0.5)$:**
  Plug $x = \frac{1}{2}$ into $f_{Y \mid X}(y \mid x)$:
  $$f_{Y \mid X}\!\left(y \,\middle|\, \tfrac{1}{2}\right) = \frac{2\left(\frac{1}{2} + y\right)}{3\left(\frac{1}{4}\right)} = \frac{4}{3}(1 + 2y), \qquad 0 < y < \frac{1}{2}.$$
  Integrate from $0$ to $\frac{1}{4}$:
  $$P(Y < 0.25 \mid X = 0.5) = \frac{4}{3} \int_{0}^{1/4} (1 + 2y)\,dy = \frac{4}{3}\left[y + y^2\right]_{0}^{1/4} = \frac{4}{3}\left(\frac{1}{4} + \frac{1}{16}\right) = \frac{4}{3}\cdot\frac{5}{16} = \frac{5}{12} \approx 0.4167.$$

- **(e) Compute $P(X + Y < 1)$ (choose the smart integration order!):**
  The region is bounded by $y > 0$, $y < x$, and $x + y < 1$ (triangle with vertices $(0,0)$, $(1,0)$, and $(\frac{1}{2}, \frac{1}{2})$).
  - Using **$dy\,dx$** would force you to **split** at $x = \frac{1}{2}$ (upper boundary switches from $y = x$ to $y = 1 - x$).
  - Using **$dx\,dy$** takes **one single integral**: for $y \in (0, \frac{1}{2})$, $x$ runs from the left line $x = y$ to the right line $x = 1 - y$!
  $$P(X + Y < 1) = \int_{0}^{1/2} \int_{y}^{1 - y} 2(x + y)\,dx\,dy = \int_{0}^{1/2} \left[x^2 + 2xy\right]_{x=y}^{x=1-y} dy.$$
  Evaluate the inner bracket carefully:
  - Upper ($x = 1 - y$): $(1 - y)^2 + 2y(1 - y) = (1 - 2y + y^2) + (2y - 2y^2) = 1 - y^2$.
  - Lower ($x = y$): $y^2 + 2y^2 = 3y^2$.
  - Difference: $(1 - y^2) - 3y^2 = 1 - 4y^2$.

  Now integrate in $y$:
  $$P(X + Y < 1) = \int_{0}^{1/2} (1 - 4y^2)\,dy = \left[y - \frac{4}{3}y^3\right]_{0}^{1/2} = \frac{1}{2} - \frac{4}{3}\cdot\frac{1}{8} = \frac{1}{2} - \frac{1}{6} = \frac{1}{3} \approx 0.3333.$$

- **(f) Dependence:** Two independent proofs:
  1. The support $\{0 < y < x < 1\}$ is triangular (not a rectangle), so $X$ and $Y$ cannot be independent.
  2. Directly: $f_X(x)f_Y(y) = 3x^2(1 + 2y - 3y^2) \ne 2(x + y) = f_{XY}(x, y)$.

---

### Example 4: Joint CDF to Joint PDF, Marginals, and Rectangle Probability

Suppose $(X, Y)$ has joint CDF $F_{XY}(x, y) = \dfrac{xy(x + y)}{2}$ for $0 \le x \le 1,\; 0 \le y \le 1$ (extended appropriately to $0$ when $x < 0$ or $y < 0$, to $F_X(x)$ when $y > 1$, to $F_Y(y)$ when $x > 1$, and to $1$ when $x > 1, y > 1$).
Find: **(a)** the marginal CDFs $F_X(x), F_Y(y)$, **(b)** the joint PDF $f_{XY}(x, y)$, **(c)** $P\!\left(\frac{1}{4} < X \le \frac{3}{4},\; \frac{1}{4} < Y \le \frac{1}{2}\right)$.

**Solution.**

- **(a) Marginal CDFs:**
  - For $0 \le x \le 1$: $F_X(x) = F_{XY}(x, 1) = \dfrac{x(1)(x + 1)}{2} = \dfrac{x(x + 1)}{2}$ (with $0$ for $x < 0$, $1$ for $x > 1$).
  - For $0 \le y \le 1$: $F_Y(y) = F_{XY}(1, y) = \dfrac{y(y + 1)}{2}$ (with $0$ for $y < 0$, $1$ for $y > 1$).
  - Notice $F_X(x)F_Y(y) = \frac{xy(x+1)(y+1)}{4} \ne \frac{xy(x+y)}{2}$, so $X$ and $Y$ are dependent.

- **(b) Joint PDF:** Differentiate with respect to $y$, then $x$ on $(0, 1)^2$:
  $$\frac{\partial F_{XY}}{\partial y} = \frac{\partial}{\partial y}\left(\frac{x^2 y + xy^2}{2}\right) = \frac{x^2 + 2xy}{2}.$$
  $$f_{XY}(x, y) = \frac{\partial}{\partial x}\left(\frac{x^2 + 2xy}{2}\right) = x + y, \qquad 0 \le x \le 1,\; 0 \le y \le 1,$$
  and $0$ otherwise. *(Check: $\int_0^1 \int_0^1 (x + y)\,dy\,dx = \int_0^1 (x + \frac{1}{2})\,dx = \frac{1}{2} + \frac{1}{2} = 1$.)*

- **(c) Rectangle probability via joint CDF formula:**
  $$P\!\left(\tfrac{1}{4} < X \le \tfrac{3}{4},\; \tfrac{1}{4} < Y \le \tfrac{1}{2}\right) = F\!\left(\tfrac{3}{4}, \tfrac{1}{2}\right) - F\!\left(\tfrac{1}{4}, \tfrac{1}{2}\right) - F\!\left(\tfrac{3}{4}, \tfrac{1}{4}\right) + F\!\left(\tfrac{1}{4}, \tfrac{1}{4}\right).$$
  Evaluate each term using $F(x, y) = \frac{xy(x+y)}{2}$:
  - $F\!\left(\frac{3}{4}, \frac{1}{2}\right) = \frac{1}{2}\cdot\frac{3}{4}\cdot\frac{1}{2}\cdot\frac{5}{4} = \frac{15}{64}$.
  - $F\!\left(\frac{1}{4}, \frac{1}{2}\right) = \frac{1}{2}\cdot\frac{1}{4}\cdot\frac{1}{2}\cdot\frac{3}{4} = \frac{3}{64}$.
  - $F\!\left(\frac{3}{4}, \frac{1}{4}\right) = \frac{1}{2}\cdot\frac{3}{4}\cdot\frac{1}{4}\cdot 1 = \frac{6}{64}$.
  - $F\!\left(\frac{1}{4}, \frac{1}{4}\right) = \frac{1}{2}\cdot\frac{1}{4}\cdot\frac{1}{4}\cdot\frac{1}{2} = \frac{1}{64}$.

  Combine:
  $$\frac{15 - 3 - 6 + 1}{64} = \frac{7}{64} \approx 0.1094.$$

  *(Cross-check via double integral: $\int_{1/4}^{3/4} \int_{1/4}^{1/2} (x + y)\,dy\,dx = \int_{1/4}^{3/4} \left(\frac{1}{4}x + \frac{3}{32}\right)dx = \frac{1}{4}\cdot\frac{1}{4} + \frac{3}{32}\cdot\frac{1}{2} = \frac{4}{64} + \frac{3}{64} = \frac{7}{64}$. Exact match!)*

---

## 7. Common Mistakes and Misconceptions

1. **Integrating over $[0, 1]$ instead of the triangular bounds when finding marginals.**
   - *Fix:* For $0 < y < x < 1$, integrating $f_Y(y)$ runs $x$ from $y$ to $1$, NOT $0$ to $1$. Always draw the support and draw a horizontal/vertical slice through it!
2. **Omitting the support of $f_{Y \mid X}(y \mid x)$.**
   - *Fix:* Writing $f_{Y \mid X}(y \mid x) = \frac{2(x+y)}{3x^2}$ without "$0 < y < x$" is incomplete and loses marks—the domain depends on $x$!
3. **Thinking "$f(x, y)$ factors into $g(x)h(y)$" is enough for independence.**
   - *Fix:* You must check **both** formula factorization **and** rectangular (product) support.
4. **Computing $P(a < X \le b, c < Y \le d) = F(b, d) - F(a, c)$.**
   - *Why it fails:* That leaves out the L-shaped regions $(a, b] \times (-\infty, c]$ and $(-\infty, a] \times (c, d]$!
   - *Fix:* Always use all **four** corners: $F(b, d) - F(a, d) - F(b, c) + F(a, c)$.
5. **Checking only one cell/row of a discrete table and declaring independence.**
   - *Fix:* One failing cell suffices to prove **dependence**, whereas proving **independence** requires checking *all* cells (or proportional rows for the entire table).
6. **Putting a variable in the *outer* integral limits.**
   - *Fix:* Outer integral limits for a probability must always be pure constants; otherwise your final answer will contain $x$ or $y$ instead of a number!

---

## 8. Exam Notes

### Memorisation Checklist

- [ ] Joint PMF: $p_{XY} \ge 0$, $\sum_x \sum_y p_{XY}(x, y) = 1$; marginals sum out the other variable.
- [ ] Joint PDF: $f_{XY} \ge 0$, $\iint f_{XY}(x, y)\,dy\,dx = 1$; marginals integrate out the other variable.
- [ ] Conditional distributions: $p_{Y \mid X}(y \mid x) = p_{XY}(x, y)/p_X(x)$ and $f_{Y \mid X}(y \mid x) = f_{XY}(x, y)/f_X(x)$ (always specify the support!).
- [ ] Joint CDF rectangle rule: $P(a < X \le b, c < Y \le d) = F(b, d) - F(a, d) - F(b, c) + F(a, c)$.
- [ ] Recover PDF from CDF: $f_{XY}(x, y) = \dfrac{\partial^2 F_{XY}}{\partial x\,\partial y}$.
- [ ] Independence requires $f_{XY}(x, y) = f_X(x)f_Y(y)$ **AND** rectangular support $\mathcal{S}_X \times \mathcal{S}_Y$.
- [ ] Marginals: $F_X(x) = F_{XY}(x, \infty)$ and $F_Y(y) = F_{XY}(\infty, y)$.

### Likely Exam Questions and Short Answers

1. **Q: If $f_{XY}(x, y) = 2$ for $0 < y < x < 1$, are $X$ and $Y$ independent even though $f_{XY}$ is a constant?**
   **A:** No. Independence requires *both* factorization of the formula and rectangular support. Here the support is triangular ($0 < y < x < 1$), so $f_X(x) = 2x$ and $f_Y(y) = 2(1 - y)$ give $f_X(x)f_Y(y) = 4x(1 - y) \ne 2$ (and $f_{XY} = 0$ where $y > x$ while $f_X f_Y > 0$).

2. **Q: How do you prove that a joint PDF problem's marginal $f_X(x)$ is correct before moving on?**
   **A:** Check two things: $f_X(x) \ge 0$ on its support, and $\int_{-\infty}^{\infty} f_X(x)\,dx = 1$.

3. **Q: Write the formula for $P(X \in (a, b], Y \in (c, d])$ in terms of the joint CDF $F_{XY}$.**
   **A:** $F_{XY}(b, d) - F_{XY}(a, d) - F_{XY}(b, c) + F_{XY}(a, c)$.

4. **Q: Can two discrete RVs with no zero entries in their joint table still be dependent?**
   **A:** Yes. For example, $p_{XY}(x, y) = \frac{x+y}{27}$ on $\{0, 1, 2\} \times \{1, 2, 3\}$ is strictly positive in all $9$ cells, yet $p_{XY}(0, 1) = \frac{3}{81} \ne \frac{4}{81} = p_X(0)p_Y(1)$.

5. **Q: Why is $P(X = Y) = 0$ for any jointly continuous $(X, Y)$?**
   **A:** Because the diagonal line $\{(x, y) : x = y\}$ has zero 2D area, so the double integral of any finite joint PDF over it is $0$.
