---
title: "Simplifications and Comparing Fractions"
summary: "Master VBODMAS precedence rules, algebraic simplification identities, surds and indices, MCQ approximation techniques, and all six methods for comparing and ordering fractions."
---

# Simplifications and Comparing Fractions

## 1. Exact Order of Operations: VBODMAS / PEMDAS

**Plain-language intuition:** Arithmetic expressions become ambiguous if two people evaluate operators in different orders. Consider `3 + 4 × 5`: adding first gives `35`, while multiplying first gives `23`. **VBODMAS** (standard in Indian aptitude books) and **PEMDAS** (standard in international calculators and programming) establish a single hierarchy so every expression evaluates to one unambiguous number.

| Rank | VBODMAS | PEMDAS | Symbols / Meaning | Associativity / Trap Rule |
| --- | --- | --- | --- | --- |
| 1 | **V — Vinculum** | Grouping bar | Overbar, e.g., $\overline{3 - 1}$ | Acts like hidden parentheses; evaluate **everything under the bar first** |
| 2 | **B — Brackets** | **P — Parentheses** | `()` $\to$ `{}` $\to$ `[]` | Evaluate **innermost** bracket outward |
| 3 | **O — Of / Order** | **E — Exponents** | Exponents $a^n$, roots $\sqrt{a}$, and **`of`** | Powers/roots right-to-left ($2^{3^2} = 2^9 = 512$). In Indian aptitude exams, **`of`** binds **tighter** than `÷` and `×`! |
| 4 | **D / M — Division & Multiplication** | **M / D — Multiplication & Division** | `÷`, `/`, `×`, `*` | **Equal precedence — strictly left to right!** |
| 5 | **A / S — Addition & Subtraction** | **A / S — Addition & Subtraction** | `+`, `-` | **Equal precedence — strictly left to right!** |

> [!WARNING]
> **Subtlety between `of` and `×` (and `D` vs `M`):**
> - In Indian aptitude textbooks (including Dr R. S. Aggarwal's *Quantitative Aptitude*), `a ÷ b of c` means $a \div (b \times c)$ — **`of` is evaluated BEFORE `÷`**. By contrast, `a ÷ b × c` is evaluated **left to right** as $(a \div b) \times c$.
> - Check this classic pair:
>   - $36 \div 6\text{ of }2 = 36 \div 12 = \mathbf{3}$
>   - $36 \div 6 \times 2 = 6 \times 2 = \mathbf{12}$
> - Similarly, chained division goes **left to right**: $12 \div 3 \div 2 = 4 \div 2 = \mathbf{2}$ (NOT $12 \div 1.5 = 8$!).
> - Note: Most modern scientific calculators and programming languages do not have an `of` operator; where standard textbooks write `VBODMAS`, remember that **D and M share equal rank left-to-right** (and **A and S share equal rank left-to-right**).

### Four Classic Precedence Traps

1. **Vinculum (overbar) trap:** In $18 - [7 - \{4 - \overline{3 - 1}\}]$, the bar binds $3 - 1 = 2$, so the inner brace gives $4 - 2 = 2$, then $7 - 2 = 5$, then $18 - 5 = \mathbf{13}$. Without the bar, $4 - 3 - 1 = 0$, giving $18 - (7 - 0) = \mathbf{11}$!
2. **Unary minus versus exponent:** $-3^2 = -(3^2) = \mathbf{-9}$, whereas $(-3)^2 = (-3)(-3) = \mathbf{+9}$.
3. **Implicit fraction bar:** $\frac{a + b}{c + d}$ means $(a + b) \div (c + d)$ — never cancel terms inside a sum ($a$ does not cancel with $c$).
4. **Mixed fraction notation:** $3\frac{1}{2}$ means $3 + \frac{1}{2} = \frac{7}{2}$, **NOT** $3 \times \frac{1}{2}$.

---

## 2. Algebraic Identities for Rapid Simplification

In simplification questions with intimidating decimals or 3-digit numbers like $\frac{0.87^3 + 0.13^3}{0.87^2 - 0.87 \times 0.13 + 0.13^2}$, direct arithmetic is a trap designed to punish students who fail to spot the algebraic pattern. **Always assign letters $a, b, c$ to repeated numbers first!**

| Identity | Factored / Expanded Form | Instant Aptitude Shortcut |
| --- | --- | --- |
| Square of sum | $(a + b)^2 = a^2 + 2ab + b^2$ | Expand near round numbers |
| Square of difference | $(a - b)^2 = a^2 - 2ab + b^2$ | Expand below round numbers |
| Sum of squares | $(a + b)^2 + (a - b)^2 = 2(a^2 + b^2)$ | $\dfrac{(a+b)^2 + (a-b)^2}{a^2 + b^2} = \mathbf{2}$ |
| Difference of squares pair | $(a + b)^2 - (a - b)^2 = 4ab$ | $\dfrac{(a+b)^2 - (a-b)^2}{ab} = \mathbf{4}$ |
| Difference of squares | $a^2 - b^2 = (a - b)(a + b)$ | $458^2 - 442^2 = (900)(16) = 14400$ |
| Cube of sum | $(a + b)^3 = a^3 + b^3 + 3ab(a + b)$ | Fast cubing & solving $a^3 + b^3$ |
| Cube of difference | $(a - b)^3 = a^3 - b^3 - 3ab(a - b)$ | Fast cubing & solving $a^3 - b^3$ |
| Sum of cubes | $a^3 + b^3 = (a + b)(a^2 - ab + b^2)$ | $\dfrac{a^3 + b^3}{a^2 - ab + b^2} = \mathbf{a + b}$ |
| Difference of cubes | $a^3 - b^3 = (a - b)(a^2 + ab + b^2)$ | $\dfrac{a^3 - b^3}{a^2 + ab + b^2} = \mathbf{a - b}$ |
| Square of trinomial | $(a + b + c)^2 = a^2 + b^2 + c^2 + 2(ab + bc + ca)$ | Finding $ab + bc + ca$ quickly |
| Three-cube identity | $a^3 + b^3 + c^3 - 3abc = (a + b + c)(a^2 + b^2 + c^2 - ab - bc - ca)$ | Also equals $\frac{1}{2}(a+b+c)[(a-b)^2+(b-c)^2+(c-a)^2]$ |
| **Conditional corollary** | **If $a + b + c = 0$, then $a^3 + b^3 + c^3 = 3abc$** | $(-12)^3 + 7^3 + 5^3 = 3(-12)(7)(5) = -1260$ |

> [!TIP]
> Check the sign inside the denominator of sum/difference of cubes carefully:
> - Numerator has **`+`** ($a^3 + b^3$) $\implies$ quadratic factor has **`-ab`** $\implies$ quotient is **`a + b`**.
> - Numerator has **`-`** ($a^3 - b^3$) $\implies$ quadratic factor has **`+ab`** $\implies$ quotient is **`a - b`**.

---

## 3. Surds, Indices, and Rationalization

### 3.1 Laws of Indices (Exponents)

For valid bases ($a, b > 0$ when exponents are fractional; $a, b \ne 0$ for zero/negative exponents):

| Law | Formula | Example |
| --- | --- | --- |
| Zero exponent | $a^0 = 1$ | $7^0 = 1$ |
| Negative exponent | $a^{-n} = \dfrac{1}{a^n}$ | $2^{-3} = \dfrac{1}{8}$ |
| Product rule (same base) | $a^m \cdot a^n = a^{m + n}$ | $3^2 \cdot 3^4 = 3^6 = 729$ |
| Quotient rule (same base) | $\dfrac{a^m}{a^n} = a^{m - n}$ | $\dfrac{5^7}{5^4} = 5^3 = 125$ |
| Power of a power | $(a^m)^n = a^{mn}$ | $(2^3)^2 = 2^6 = 64$ (contrast: $2^{3^2} = 2^9 = 512$!) |
| Power of a product | $(ab)^n = a^n b^n$ | $(2 \times 3)^3 = 8 \times 27 = 216$ |
| Power of a quotient | $\left(\dfrac{a}{b}\right)^n = \dfrac{a^n}{b^n}$ | $\left(\dfrac{2}{3}\right)^{-2} = \left(\dfrac{3}{2}\right)^2 = \dfrac{9}{4}$ |
| Fractional exponent | $a^{p/q} = \sqrt[q]{a^p} = (\sqrt[q]{a})^p$ | $8^{2/3} = (\sqrt[3]{8})^2 = 2^2 = 4$ |

### 3.2 Laws of Surds and Rationalization

A **surd** is an irrational root of a rational number (such as $\sqrt{2}$ or $\sqrt[3]{5}$). For $a, b \ge 0$ (and $b > 0$ in division):

- $\sqrt[n]{a} \cdot \sqrt[n]{b} = \sqrt[n]{ab}$ and $\dfrac{\sqrt[n]{a}}{\sqrt[n]{b}} = \sqrt[n]{\dfrac{a}{b}}$
- $\sqrt[m]{\sqrt[n]{a}} = \sqrt[mn]{a}$
- **CRITICAL NON-LAW:** $\sqrt{a + b} \ne \sqrt{a} + \sqrt{b}$ (check: $\sqrt{9 + 16} = 5 \ne 3 + 4 = 7$!).

**Rationalizing the denominator** eliminates surds from the denominator using conjugates:

- **Monomial denominator:** $\dfrac{c}{\sqrt{a}} = \dfrac{c\sqrt{a}}{a}$.
- **Binomial denominator:** Multiply numerator and denominator by the **conjugate** $(\sqrt{a} \mp \sqrt{b})$ so $(x+y)(x-y) = x^2 - y^2$ clears both roots:
  $$\frac{c}{\sqrt{a} + \sqrt{b}} = \frac{c(\sqrt{a} - \sqrt{b})}{a - b}, \qquad \frac{c}{\sqrt{a} - \sqrt{b}} = \frac{c(\sqrt{a} + \sqrt{b})}{a - b}$$

### 3.3 Comparing Surds of Different Orders

To compare $\sqrt[n_1]{a_1}, \sqrt[n_2]{a_2}, \dots$, compute $L = \text{LCM}(n_1, n_2, \dots)$, rewrite every surd with common root index $L$ via $\sqrt[n_i]{a_i} = \sqrt[L]{a_i^{L/n_i}}$, and simply compare the integers $a_i^{L/n_i}$ inside the radical!

---

## 4. Approximation Strategies for Aptitude MCQs

When an MCQ asks **"What approximate value should come in place of `?`"**, never compute 5 decimal places.

1. **Smart rounding (cancel opposite biases):** If you round one factor slightly **up** ($49.87 \to 50$), rounding the other slightly **down** ($18.04 \to 18$) keeps the product very close to the true value.
2. **Range bounding:** If you need to be certain between two close options, compute a strict **lower bound** (round numerators down, denominators up) and a strict **upper bound** (round numerators up, denominators down).
3. **Percentage tweak estimation:** Convert awkward decimals like `34.8% of 598` into `35% of 600 = 210`, then apply a 1-second correction (`-0.2% of 600 ≈ -1.2`, and `-0.35 × 2 = -0.7`, total `≈ 208.1`).
4. **Check option spread first:** If options are `95, 115, 135, 155` (spread of 20), rough rounding works instantly. If options are `114, 115, 116, 117` (spread of 1), refine with the adjustment step!

---

## 5. Reference Table: Fractions $\frac{1}{2}$ to $\frac{1}{16}$

Memorising these converts most fraction comparisons, simplifications, and percentage problems into instant mental lookup.

| Fraction | Exact / Recurring Decimal | Percentage |
| --- | --- | --- |
| $\frac{1}{2}$ | $0.5$ | $50\%$ |
| $\frac{1}{3}$ | $0.\overline{3}$ | $33.33\%$ |
| $\frac{1}{4}$ | $0.25$ | $25\%$ |
| $\frac{1}{5}$ | $0.2$ | $20\%$ |
| $\frac{1}{6}$ | $0.1\overline{6}$ | $16.67\%$ |
| $\frac{1}{7}$ | $0.\overline{142857}$ | $14.29\%$ |
| $\frac{1}{8}$ | $0.125$ | $12.5\%$ |
| $\frac{1}{9}$ | $0.\overline{1}$ | $11.11\%$ |
| $\frac{1}{10}$ | $0.1$ | $10\%$ |
| $\frac{1}{11}$ | $0.\overline{09}$ | $9.09\%$ |
| $\frac{1}{12}$ | $0.08\overline{3}$ | $8.33\%$ |
| $\frac{1}{13}$ | $0.\overline{076923}$ | $7.69\%$ |
| $\frac{1}{14}$ | $0.0\overline{714285}$ | $7.14\%$ |
| $\frac{1}{15}$ | $0.0\overline{6}$ | $6.67\%$ |
| $\frac{1}{16}$ | $0.0625$ | $6.25\%$ |

*(Tip: $\frac{1}{14}$ is half of $\frac{1}{7}$; $\frac{1}{16}$ is half of $\frac{1}{8}$; $\frac{1}{12}$ is half of $\frac{1}{6}$; and $\frac{1}{9}$ vs $\frac{1}{11}$ swap `11` and `09`!)*

---

## 6. All Six Methods for Comparing Fractions

Assume all denominators are written **positively** (move any minus sign into the numerator first: $\frac{3}{-5} = \frac{-3}{5}$).

### Method 1: Common Denominator (LCM)

Convert every fraction to an equivalent fraction over $L = \text{LCM}(\text{denominators})$, then compare numerators directly.

- **Best when:** Denominators are small and share factors (e.g., `4, 6, 9, 12` $\implies L = 36$).
- **Avoid when:** Denominators are large coprime numbers (e.g., `17, 23, 29`).

### Method 2: Decimal Conversion

Divide numerator by denominator (stopping at the first differing digit!) or use multiples of the `1/2`–`1/16` table (e.g., $\frac{5}{8} = 5 \times 0.125 = 0.625$).

- **Best when:** Ordering 4–6 unrelated fractions or reading Data Interpretation bars.

### Method 3: Cross-Multiplication

For **positive** denominators $b > 0$ and $d > 0$:

$$\frac{a}{b} < \frac{c}{d} \iff ad < bc, \qquad \frac{a}{b} = \frac{c}{d} \iff ad = bc, \qquad \frac{a}{b} > \frac{c}{d} \iff ad > bc$$

*(Proof: Multiply both sides of $\frac{a}{b} \lessgtr \frac{c}{d}$ by the positive quantity $bd > 0$, preserving inequality direction.)*

- **Best when:** Comparing **two** fractions head-to-head (especially tight pairs like $\frac{13}{19}$ vs $\frac{11}{16}$).
- **Pitfall:** Put $ad$ strictly on the **left** (under $\frac{a}{b}$) and $bc$ strictly on the **right** (under $\frac{c}{d}$)!

### Method 4: Benchmark Comparison

Split fractions into buckets relative to simple anchors like **`0`**, **`1/2`**, and **`1`** (or **`1/4`** and **`3/4`**):

- Negative ($< 0$) $<$ Proper below half ($n < d/2$) $<$ Half ($= 1/2$) $<$ Proper above half ($d/2 < n < d$) $<$ One ($= 1$) $<$ Improper ($n > d$).

Often sorts 3–4 fractions with zero division!

### Method 5: Constant-Difference Rule (with Exact Algebraic Proof)

Suppose we add a positive constant $k > 0$ to both the numerator and denominator of a positive fraction $\frac{n}{d}$ (so the gap $|d - n|$ stays **constant**!). Compute the exact difference:

$$\frac{n + k}{d + k} - \frac{n}{d} = \frac{d(n + k) - n(d + k)}{d(d + k)} = \frac{dn + dk - nd - nk}{d(d + k)} = \frac{k(d - n)}{d(d + k)}$$

Since $k > 0$, $d > 0$, and $d + k > 0$, the **sign** depends purely on $(d - n)$:

1. **Proper fraction ($0 < n < d$):** $d - n > 0 \implies \mathbf{\dfrac{n}{d} < \dfrac{n + k}{d + k}}$.
   - Adding a positive constant moves a proper fraction **up toward `1`**.
   - **Rule:** Among positive **proper** fractions with the **same difference** $(d - n)$, the **largest numerator** (and denominator) gives the **largest fraction**!

2. **Improper fraction ($n > d > 0$):** $d - n < 0 \implies \mathbf{\dfrac{n}{d} > \dfrac{n + k}{d + k}}$.
   - Adding a positive constant pulls an improper fraction **down toward `1`**.
   - **Rule:** Among positive **improper** fractions with the **same difference** $(n - d)$, the **smallest numerator** (and denominator) gives the **largest fraction**!

3. **Intuition check:** Compare $\frac{1}{2}$ vs $\frac{100}{101}$ (both gap `1`, proper: $\frac{100}{101} = 0.99$ is way closer to `1`!). Now flip them: $\frac{2}{1} = 2$ vs $\frac{101}{100} = 1.01$ (both gap `1`, improper: $\frac{2}{1}$ is way bigger!). That 2-second sanity check ensures you **never** reverse the rule!

### Method 6: Difference-Percentage / Relative-Gap Trick

Write every positive **proper** fraction in terms of its distance from `1`:

$$\frac{n}{d} = 1 - \frac{d - n}{d} = 1 - \frac{\text{gap}}{d}$$

Therefore: **smaller relative gap $\frac{\text{gap}}{d}$ $\iff$ larger proper fraction!** (Equivalently, compare the inverted ratios $\frac{d}{\text{gap}}$: **larger** $\frac{d}{\text{gap}}$ means **larger** proper fraction!)

For positive **improper** fractions: $\frac{n}{d} = 1 + \frac{n - d}{d}$, so **larger** $\frac{\text{gap}}{d}$ means **larger** improper fraction.

**Quick bonus — Comparing ratios via gap:** To compare $\frac{n_1}{d_1}$ and $\frac{n_2}{d_2}$ when $n_2 > n_1$ and $d_2 > d_1$, look at the step-fraction $\frac{\Delta n}{\Delta d} = \frac{n_2 - n_1}{d_2 - d_1}$: if $\frac{\Delta n}{\Delta d} > \frac{n_1}{d_1}$, the fraction **increased** ($\frac{n_2}{d_2} > \frac{n_1}{d_1}$); if smaller, it **decreased**! (This is the mediant principle — notice Method 5 is the special case where $\frac{\Delta n}{\Delta d} = \frac{k}{k} = 1$!)

### Decision Flowchart for Comparing Fractions

```mermaid
flowchart TD
    F["Compare or order positive fractions"] --> B["Sort first by benchmarks: 0, 1/2, 1"]
    B --> Q1{"Only 2 fractions left?"}
    Q1 -->|"Yes"| X["Cross-multiply: a·d vs b·c"]
    Q1 -->|"No"| Q2{"Same gap |d - n|?"}
    Q2 -->|"Yes, proper"| P["Largest numerator = LARGEST"]
    Q2 -->|"Yes, improper"| I["Smallest numerator = LARGEST"]
    Q2 -->|"No"| Q3{"Small denominators with easy LCM?"}
    Q3 -->|"Yes"| L["Common denominator (LCM)"]
    Q3 -->|"No"| G["Relative gap (gap/d) or decimals, break ties by cross-multiplication"]
```

---

## 7. Fully Worked Examples

### Example 1: Full VBODMAS Expression with Vinculum and `of`

**Problem:** Evaluate $48 \div 6\text{ of }2 + \left[15 - \left\{8 - \left(6 - \overline{5 - 2}\right)\right\}\right] \times 3$.

**Step-by-step:**

1. **Vinculum:** $\overline{5 - 2} = 3$.
2. **Inner parentheses `()`:** $6 - 3 = 3$.
3. **Braces `{}`:** $8 - 3 = 5$.
4. **Square brackets `[]`:** $15 - 5 = 10$.
   Expression is now: $48 \div 6\text{ of }2 + 10 \times 3$.
5. **`Of` before `÷`:** $6\text{ of }2 = 12$.
6. **Division and Multiplication:** $48 \div 12 = 4$, and $10 \times 3 = 30$.
7. **Addition:** $4 + 30 = \mathbf{34}$.

**Answer:** **$34$**.

---

### Example 2: Algebraic Identity Simplifications

Evaluate each mentally by recognizing the identity:

- **(a)** $\dfrac{0.87^3 + 0.13^3}{0.87^2 - 0.87 \times 0.13 + 0.13^2}$:
  Let $a = 0.87, b = 0.13$. Pattern is $\frac{a^3 + b^3}{a^2 - ab + b^2} = a + b = 0.87 + 0.13 = \mathbf{1}$.

- **(b)** $\dfrac{785^3 - 285^3}{785^2 + 785 \times 285 + 285^2}$:
  Let $a = 785, b = 285$. Pattern is $\frac{a^3 - b^3}{a^2 + ab + b^2} = a - b = 785 - 285 = \mathbf{500}$.

- **(c)** $\dfrac{(567 + 234)^2 - (567 - 234)^2}{567 \times 234}$:
  Numerator equals $4ab$, so $\frac{4ab}{ab} = \mathbf{4}$.

- **(d)** $(-12)^3 + 7^3 + 5^3$:
  Check sum: $-12 + 7 + 5 = 0$! Therefore $a^3 + b^3 + c^3 = 3abc = 3(-12)(7)(5) = 3(-12)(35) = -36 \times 35 = \mathbf{-1260}$.

---

### Example 3: Surds — Rationalization, Telescoping Sum, and Comparison

- **(a) Rationalize** $\dfrac{3 + \sqrt{5}}{3 - \sqrt{5}}$:
  Multiply top and bottom by the conjugate $3 + \sqrt{5}$:
  $$\frac{(3 + \sqrt{5})^2}{3^2 - (\sqrt{5})^2} = \frac{9 + 6\sqrt{5} + 5}{9 - 5} = \frac{14 + 6\sqrt{5}}{4} = \mathbf{\frac{7 + 3\sqrt{5}}{2}}$$

- **(b) Telescoping sum:** Evaluate $\dfrac{1}{\sqrt{1} + \sqrt{2}} + \dfrac{1}{\sqrt{2} + \sqrt{3}} + \dots + \dfrac{1}{\sqrt{99} + \sqrt{100}}$.
  Rationalize the general term $\frac{1}{\sqrt{k} + \sqrt{k+1}} = \frac{\sqrt{k+1} - \sqrt{k}}{(k+1) - k} = \sqrt{k+1} - \sqrt{k}$.
  Sum all terms from $k = 1$ to $99$:
  $$(\sqrt{2} - \sqrt{1}) + (\sqrt{3} - \sqrt{2}) + \dots + (\sqrt{100} - \sqrt{99}) = \sqrt{100} - \sqrt{1} = 10 - 1 = \mathbf{9}$$

- **(c) Order in ascending order:** $\sqrt{2}, \; \sqrt[3]{3}, \; \sqrt[4]{5}, \; \sqrt[6]{6}$.
  Root indices are `2, 3, 4, 6`; $\text{LCM}(2, 3, 4, 6) = \mathbf{12}$. Rewrite every surd as a 12th root:
  - $\sqrt{2} = 2^{1/2} = 2^{6/12} = \sqrt[12]{2^6} = \sqrt[12]{64}$
  - $\sqrt[3]{3} = 3^{1/3} = 3^{4/12} = \sqrt[12]{3^4} = \sqrt[12]{81}$
  - $\sqrt[4]{5} = 5^{1/4} = 5^{3/12} = \sqrt[12]{5^3} = \sqrt[12]{125}$
  - $\sqrt[6]{6} = 6^{1/6} = 6^{2/12} = \sqrt[12]{6^2} = \sqrt[12]{36}$
  Compare radicands: $36 < 64 < 81 < 125 \implies \mathbf{\sqrt[6]{6} < \sqrt{2} < \sqrt[3]{3} < \sqrt[4]{5}}$.

---

### Example 4: MCQ Approximation

**Problem (a):** Find the approximate value of $\dfrac{49.87 \times 18.04}{9.96} + \sqrt{624.5}$.

**Solution:** Round to clean neighbours: $49.87 \approx 50$, $18.04 \approx 18$, $9.96 \approx 10$, $\sqrt{624.5} \approx \sqrt{625} = 25$.
$$\frac{50 \times 18}{10} + 25 = 90 + 25 = \mathbf{115}$$
*(Exact value: `115.32` — accurate to within `0.3%`!)*

**Problem (b):** Estimate `34.8% of 598 + 19.9% of 402`.

**Solution:**
- `35% of 600` $= 210$ (slightly over; subtract `0.2% of 600 = 1.2` and `0.35 × 2 = 0.7` $\implies 208.1$).
- `20% of 400` $= 80$ (tiny opposing tweaks cancel: `-0.4 + 0.4 = 0`).
- Estimate: **`288`** (rough first pass `290`, refined `288.1`; exact: `288.102`).

---

### Example 5: Ordering Fractions — Constant-Difference Rule (Proper and Improper)

**(a) Arrange in ascending order (Proper, constant gap = `4`):** $\frac{7}{11}, \; \frac{13}{17}, \; \frac{19}{23}, \; \frac{29}{33}, \; \frac{5}{9}$.

All five are positive proper fractions with $d - n = 4$. By Method 5, **smaller numerator = smaller fraction**:

$$\mathbf{\frac{5}{9} < \frac{7}{11} < \frac{13}{17} < \frac{19}{23} < \frac{29}{33}}$$

**(b) Arrange in ascending order (Improper, constant gap = `3`):** $\frac{11}{8}, \; \frac{7}{4}, \; \frac{17}{14}, \; \frac{23}{20}, \; \frac{10}{7}$.

All five are positive improper fractions with $n - d = 3$. By Method 5, **larger numerator = smaller fraction** (closer to `1`!):

$$\mathbf{\frac{23}{20} < \frac{17}{14} < \frac{11}{8} < \frac{10}{7} < \frac{7}{4}}$$

---

### Example 6: Ordering Tight Unrelated Fractions (Combined Methods)

**Problem:** Arrange these 5 fractions in **ascending** order: $\dfrac{13}{19}, \; \dfrac{17}{24}, \; \dfrac{11}{16}, \; \dfrac{23}{32}, \; \dfrac{7}{10}$.

**Step 1 — Notice all five hover around `0.70`, so compute the relative gap $\frac{d - n}{d}$:**

- $\dfrac{13}{19}$: gap `6`, relative gap $\frac{6}{19} \approx 0.316$
- $\dfrac{11}{16}$: gap `5`, relative gap $\frac{5}{16} = 5 \times 0.0625 = 0.3125$
- $\dfrac{7}{10}$: gap `3`, relative gap $\frac{3}{10} = 0.300$
- $\dfrac{17}{24}$: gap `7`, relative gap $\frac{7}{24} \approx 0.292$
- $\dfrac{23}{32}$: gap `9`, relative gap $\frac{9}{32} = 0.28125$

Remember: **larger relative gap = smaller proper fraction!**

**Step 2 — Verify every adjacent tight pair by exact cross-multiplication:**

- $\frac{13}{19}$ vs $\frac{11}{16}$: $13 \times 16 = 208$ vs $11 \times 19 = 209 \implies \frac{13}{19} < \frac{11}{16}$.
- $\frac{11}{16}$ vs $\frac{7}{10}$: $11 \times 10 = 110$ vs $7 \times 16 = 112 \implies \frac{11}{16} < \frac{7}{10}$.
- $\frac{7}{10}$ vs $\frac{17}{24}$: $7 \times 24 = 168$ vs $17 \times 10 = 170 \implies \frac{7}{10} < \frac{17}{24}$.
- $\frac{17}{24}$ vs $\frac{23}{32}$: $17 \times 32 = 544$ vs $23 \times 24 = 552 \implies \frac{17}{24} < \frac{23}{32}$.

**Final ascending order:**

$$\mathbf{\frac{13}{19} < \frac{11}{16} < \frac{7}{10} < \frac{17}{24} < \frac{23}{32}}$$

*(Check decimals: `0.6842 < 0.6875 < 0.7000 < 0.7083 < 0.7188` — 100% verified!)*

---

### Example 7: Benchmark + LCM Ordering

- **(a) Benchmark ordering:** $-\frac{2}{5}, \; \frac{3}{8}, \; \frac{11}{10}, \; \frac{5}{9}, \; \frac{1}{2}$.
  - $< 0$: $-\frac{2}{5}$.
  - Between $0$ and $\frac{1}{2}$: $\frac{3}{8}$ (since $3 < 4$).
  - Equal to $\frac{1}{2}$: $\frac{1}{2}$.
  - Between $\frac{1}{2}$ and $1$: $\frac{5}{9}$ (since $5 > 4.5$).
  - $> 1$: $\frac{11}{10}$.
  - Zero divisions needed! Order: **`-2/5 < 3/8 < 1/2 < 5/9 < 11/10`**.

- **(b) LCM ordering:** $\frac{3}{4}, \; \frac{5}{6}, \; \frac{7}{9}, \; \frac{11}{12}$.
  - $\text{LCM}(4, 6, 9, 12) = 36$.
  - Rewrite: $\frac{27}{36}, \; \frac{30}{36}, \; \frac{28}{36}, \; \frac{33}{36}$.
  - Order: **`3/4 < 7/9 < 5/6 < 11/12`**.

---

## 8. Common Mistakes and Misconceptions

1. **Evaluating `a ÷ b × c` as `a ÷ (b × c)`.**
   *Why:* Students read "D before M" or misread `×` as `of`.
   *Fix:* Only **`of`** (or explicit parentheses) binds tighter than `÷`. For plain `×` and `÷`, work **left to right**: $24 \div 6 \times 2 = 4 \times 2 = 8$, not $2$.

2. **Reversing the constant-difference rule on improper fractions.**
   *Why:* Memorising "bigger numerator = bigger fraction" and forgetting it **flips** above `1`.
   *Fix:* Always test with $\frac{1}{2}$ vs $\frac{10}{11}$ (proper) and $\frac{2}{1}$ vs $\frac{11}{10}$ (improper) in 1 second!

3. **Cross-multiplying with negative denominators.**
   *Why:* Multiplying an inequality by a negative number **reverses** the inequality sign!
   *Fix:* Always move minus signs into the **numerator** first so both denominators are strictly positive.

4. **Confusing $(a^m)^n$ with $a^{m^n}$.**
   *Why:* Treating stacked powers as left-associative.
   *Fix:* $(2^3)^2 = 2^6 = 64$, while $2^{3^2} = 2^{(3^2)} = 2^9 = 512$!

5. **Distributing square roots across `+` or `-`.**
   *Why:* $\sqrt{a^2 + b^2}$ looks temptingly like $a + b$.
   *Fix:* Never! $\sqrt{9 + 16} = \sqrt{25} = 5 \ne 3 + 4 = 7$.

6. **Comparing only the raw numerator-denominator gaps when gaps differ.**
   *Why:* Thinking "gap `2` beats gap `3`" without checking denominator size (e.g., $\frac{1}{3}$ has gap `2`, while $\frac{97}{100}$ has gap `3` — yet $0.97 \gg 0.33$!).
   *Fix:* Compare the **relative** gap $\frac{\text{gap}}{d}$, not the raw gap!

---

## 9. Exam Notes

### Memorisation Checklist

- [ ] VBODMAS precedence: Vinculum $\to$ `() {} []` $\to$ `of`/exponents $\to$ `÷`/`×` (left-to-right) $\to$ `+`/`-` (left-to-right).
- [ ] `36 ÷ 6 of 2 = 3`, whereas `36 ÷ 6 × 2 = 12`.
- [ ] Identities: $(a+b)^2 - (a-b)^2 = 4ab$; $(a+b)^2 + (a-b)^2 = 2(a^2+b^2)$; $a^3 \pm b^3 = (a \pm b)(a^2 \mp ab + b^2)$; if $a+b+c=0$, then $a^3+b^3+c^3=3abc$.
- [ ] Fraction-to-decimal table `1/2` through `1/16` (especially $\frac{1}{7} = 0.\overline{142857}$, $\frac{1}{8} = 0.125$, $\frac{1}{9} = 0.\overline{1}$, $\frac{1}{11} = 0.\overline{09}$, $\frac{1}{12} = 0.08\overline{3}$, $\frac{1}{13} = 0.\overline{076923}$, $\frac{1}{16} = 0.0625$).
- [ ] Constant-difference proof: $\frac{n+k}{d+k} - \frac{n}{d} = \frac{k(d-n)}{d(d+k)}$. Proper ($n<d$): bigger $n$ is bigger; Improper ($n>d$): smaller $n$ is bigger.
- [ ] Comparing surds: convert all to common root index $\text{LCM}$ of indices.

### Likely Exam Questions and Crisp Answers

1. **Q: Why does `48 ÷ 6 of 2` differ from `48 ÷ 6 × 2` in aptitude exams?**
   **A:** Under Indian VBODMAS conventions, `of` binds tighter than division, giving $48 \div 12 = 4$, whereas plain `÷` and `×` evaluate left to right, giving $8 \times 2 = 16$.

2. **Q: Prove that adding a positive number $k$ to both terms of a proper fraction increases its value, while doing so to an improper fraction decreases it.**
   **A:** $\frac{n+k}{d+k} - \frac{n}{d} = \frac{k(d-n)}{d(d+k)}$. For positive $n, d, k$, the sign matches $(d - n)$: positive when $n < d$ (proper $\implies$ increases), negative when $n > d$ (improper $\implies$ decreases).

3. **Q: Simplify $\dfrac{(415 + 189)^2 + (415 - 189)^2}{415^2 + 189^2}$ without multiplying anything.**
   **A:** Using $(a+b)^2 + (a-b)^2 = 2(a^2+b^2)$, the expression cancels immediately to **`2`**.

4. **Q: Which is greater: $\sqrt[3]{3}$ or $\sqrt[4]{5}$?**
   **A:** Common root index $\text{LCM}(3,4)=12$: $\sqrt[3]{3} = \sqrt[12]{3^4} = \sqrt[12]{81}$ and $\sqrt[4]{5} = \sqrt[12]{5^3} = \sqrt[12]{125}$. Therefore **$\sqrt[4]{5} > \sqrt[3]{3}$**.

5. **Q: Evaluate $\dfrac{1}{\sqrt{4}+\sqrt{5}} + \dfrac{1}{\sqrt{5}+\sqrt{6}} + \dots + \dfrac{1}{\sqrt{15}+\sqrt{16}}$.**
   **A:** Rationalizing each term gives $\sqrt{k+1} - \sqrt{k}$. Telescoping leaves $\sqrt{16} - \sqrt{4} = 4 - 2 = \mathbf{2}$.
