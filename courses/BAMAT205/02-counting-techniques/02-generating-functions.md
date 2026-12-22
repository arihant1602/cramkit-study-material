**Up:** [[Discrete Mathematics]]

### **The Generating Function "Cheat Sheet"**

The Generalized Binomial Theorem gives us the expansion for negative powers. Memorize these fundamental forms:

**1. The Base Case (Geometric Series):**

$$\frac{1}{1-ax} = \sum_{n=0}^{\infty} a^n x^n$$

$$\frac{1}{1+ax} = \sum_{n=0}^{\infty} (-1)^n a^n x^n$$

**2. The General Power Formula (Your requested shortcut):**

$$\frac{1}{(1-ax)^k} = \sum_{n=0}^{\infty} \binom{n+k-1}{n} a^n x^n$$

$$\frac{1}{(1+ax)^k} = \sum_{n=0}^{\infty} \binom{n+k-1}{n} (-1)^n a^n x^n$$

_(Note: $\binom{n+k-1}{n}$ is equivalent to $\binom{n+k-1}{k-1}$. Use whichever is easier to compute!)_

**3. Specific Highly-Used Cases (Derived from the general formula):**

$$\frac{1}{(1-ax)^2} = \sum_{n=0}^{\infty} (n+1) a^n x^n$$

$$\frac{1}{(1-ax)^3} = \sum_{n=0}^{\infty} \frac{(n+1)(n+2)}{2} a^n x^n$$

---

Here are 10 lengthy, tricky 10-mark questions with complete step-by-step solutions to test your exam readiness.

### **Question 1: Standard Second Order Homogeneous**

**Solve the recurrence relation $a_n - 7a_{n-1} + 10a_{n-2} = 0$ for $n \ge 2$, with initial conditions $a_0 = 2$ and $a_1 = 5$.**

**Solution:**

Let the generating function be $G(x) = \sum_{n=0}^{\infty} a_n x^n$.

Multiply the recurrence relation by $x^n$ and sum from $n=2$ to $\infty$:

$$\sum_{n=2}^{\infty} a_n x^n - 7x \sum_{n=2}^{\infty} a_{n-1} x^{n-1} + 10x^2 \sum_{n=2}^{\infty} a_{n-2} x^{n-2} = 0$$

Substitute the generating function equivalents:

$$(G(x) - a_0 - a_1 x) - 7x(G(x) - a_0) + 10x^2 G(x) = 0$$

Substitute the initial conditions ($a_0 = 2, a_1 = 5$):

$$(G(x) - 2 - 5x) - 7x(G(x) - 2) + 10x^2 G(x) = 0$$

Group the $G(x)$ terms together:

$$G(x)(1 - 7x + 10x^2) - 2 - 5x + 14x = 0$$

$$G(x)(1 - 7x + 10x^2) = 2 - 9x$$

$$G(x) = \frac{2 - 9x}{(1 - 2x)(1 - 5x)}$$

Resolve into partial fractions:

$$\frac{2 - 9x}{(1 - 2x)(1 - 5x)} = \frac{A}{1 - 2x} + \frac{B}{1 - 5x}$$

$$A(1 - 5x) + B(1 - 2x) = 2 - 9x$$

Put $x = 1/5$: $B(1 - 2/5) = 2 - 9/5 \implies B(3/5) = 1/5 \implies B = 1/3$.

Put $x = 1/2$: $A(1 - 5/2) = 2 - 9/2 \implies A(-3/2) = -5/2 \implies A = 5/3$.

$$G(x) = \frac{5/3}{1 - 2x} + \frac{1/3}{1 - 5x}$$

Expand using the cheat sheet formulas:

$$G(x) = \frac{5}{3} \sum_{n=0}^{\infty} 2^n x^n + \frac{1}{3} \sum_{n=0}^{\infty} 5^n x^n$$

Equating coefficients of $x^n$, the general solution is:

$$a_n = \frac{5}{3}(2^n) + \frac{1}{3}(5^n)$$

---

### **Question 2: First Order Non-Homogeneous with Exponential**

**Solve $a_n - 3a_{n-1} = 4^n$ for $n \ge 1$, given $a_0 = 1$.**

**Solution:**

Multiply by $x^n$ and sum from $n=1$ to $\infty$:

$$\sum_{n=1}^{\infty} a_n x^n - 3x \sum_{n=1}^{\infty} a_{n-1} x^{n-1} = \sum_{n=1}^{\infty} 4^n x^n$$

Rewrite using $G(x)$:

$$(G(x) - 1) - 3x G(x) = \frac{1}{1 - 4x} - 1$$

_(Note: $\sum_{n=1}^{\infty} 4^n x^n = \sum_{n=0}^{\infty} 4^n x^n - 4^0 x^0 = \frac{1}{1-4x} - 1$)_

$$G(x)(1 - 3x) - 1 = \frac{1 - (1 - 4x)}{1 - 4x} = \frac{4x}{1 - 4x}$$

$$G(x)(1 - 3x) = 1 + \frac{4x}{1 - 4x} = \frac{1 - 4x + 4x}{1 - 4x} = \frac{1}{1 - 4x}$$

$$G(x) = \frac{1}{(1 - 3x)(1 - 4x)}$$

Use partial fractions:

$$\frac{1}{(1 - 3x)(1 - 4x)} = \frac{A}{1 - 3x} + \frac{B}{1 - 4x}$$

$$A(1 - 4x) + B(1 - 3x) = 1$$

Put $x = 1/4$: $B(1 - 3/4) = 1 \implies B(1/4) = 1 \implies B = 4$.

Put $x = 1/3$: $A(1 - 4/3) = 1 \implies A(-1/3) = 1 \implies A = -3$.

$$G(x) = \frac{-3}{1 - 3x} + \frac{4}{1 - 4x}$$

Expand:

$$G(x) = -3 \sum_{n=0}^{\infty} 3^n x^n + 4 \sum_{n=0}^{\infty} 4^n x^n$$

$$a_n = 4^{n+1} - 3^{n+1}$$

---

### **Question 3: Repeated Roots**

**Solve $a_n - 4a_{n-1} + 4a_{n-2} = 0$ for $n \ge 2$, given $a_0 = 1$ and $a_1 = 4$.**

**Solution:**

Summing from $n=2$ to $\infty$ after multiplying by $x^n$:

$$(G(x) - a_0 - a_1 x) - 4x(G(x) - a_0) + 4x^2 G(x) = 0$$

Substitute $a_0 = 1, a_1 = 4$:

$$(G(x) - 1 - 4x) - 4x(G(x) - 1) + 4x^2 G(x) = 0$$

$$G(x)(1 - 4x + 4x^2) - 1 - 4x + 4x = 0$$

$$G(x)(1 - 2x)^2 = 1$$

$$G(x) = \frac{1}{(1 - 2x)^2}$$

Using the generalized expansion from the cheat sheet:

$$G(x) = \sum_{n=0}^{\infty} (n+1) 2^n x^n$$

Equating coefficients of $x^n$:

$$a_n = (n+1)2^n$$

---

### **Question 4: Non-Homogeneous with Polynomial $n$**

**Solve $a_n - 2a_{n-1} = n$ for $n \ge 1$, given $a_0 = 1$.**

**Solution:**

Multiply by $x^n$ and sum from $n=1$:

$$\sum_{n=1}^{\infty} a_n x^n - 2x \sum_{n=1}^{\infty} a_{n-1} x^{n-1} = \sum_{n=1}^{\infty} n x^n$$

Recall that $\sum_{n=0}^{\infty} x^n = \frac{1}{1-x}$. Differentiating gives $\sum_{n=1}^{\infty} n x^{n-1} = \frac{1}{(1-x)^2}$. Multiplying by $x$ gives $\sum_{n=1}^{\infty} n x^n = \frac{x}{(1-x)^2}$.

$$(G(x) - 1) - 2x G(x) = \frac{x}{(1-x)^2}$$

$$G(x)(1 - 2x) = 1 + \frac{x}{(1-x)^2}$$

$$G(x) = \frac{1}{1 - 2x} + \frac{x}{(1 - 2x)(1 - x)^2}$$

Let's resolve the second term into partial fractions:

$$\frac{x}{(1 - 2x)(1 - x)^2} = \frac{A}{1 - 2x} + \frac{B}{1 - x} + \frac{C}{(1 - x)^2}$$

$$x = A(1 - x)^2 + B(1 - x)(1 - 2x) + C(1 - 2x)$$

Put $x = 1$: $1 = C(-1) \implies C = -1$.

Put $x = 1/2$: $1/2 = A(1/4) \implies A = 2$.

Put $x = 0$: $0 = A + B + C \implies 0 = 2 + B - 1 \implies B = -1$.

So, $\frac{x}{(1 - 2x)(1 - x)^2} = \frac{2}{1 - 2x} - \frac{1}{1 - x} - \frac{1}{(1 - x)^2}$.

Substitute back into $G(x)$:

$$G(x) = \frac{1}{1 - 2x} + \frac{2}{1 - 2x} - \frac{1}{1 - x} - \frac{1}{(1 - x)^2}$$

$$G(x) = \frac{3}{1 - 2x} - \frac{1}{1 - x} - \frac{1}{(1 - x)^2}$$

Expand:

$$G(x) = 3 \sum_{n=0}^{\infty} 2^n x^n - \sum_{n=0}^{\infty} 1^n x^n - \sum_{n=0}^{\infty} (n+1) 1^n x^n$$

$$a_n = 3(2^n) - 1 - (n+1) = 3(2^n) - n - 2$$

---

### **Question 5: Conflicting Roots (Tricky Non-Homogeneous)**

**Solve $a_n - 5a_{n-1} + 6a_{n-2} = 2^n$ for $n \ge 2$, with $a_0 = 1, a_1 = 1$.**

**Solution:**

$$(G(x) - a_0 - a_1 x) - 5x(G(x) - a_0) + 6x^2 G(x) = \sum_{n=2}^{\infty} 2^n x^n$$

$$(G(x) - 1 - x) - 5x(G(x) - 1) + 6x^2 G(x) = \frac{1}{1 - 2x} - 1 - 2x$$

$$G(x)(1 - 5x + 6x^2) - 1 - x + 5x = \frac{1 - (1 - 4x^2)}{1 - 2x} = \frac{4x^2}{1 - 2x}$$

$$G(x)(1 - 2x)(1 - 3x) = 1 - 4x + \frac{4x^2}{1 - 2x} = \frac{(1 - 4x)(1 - 2x) + 4x^2}{1 - 2x} = \frac{1 - 6x + 12x^2}{1 - 2x}$$

$$G(x) = \frac{1 - 6x + 12x^2}{(1 - 2x)^2(1 - 3x)}$$

Partial fractions (note the repeated root creates conflict):

$$\frac{1 - 6x + 12x^2}{(1 - 2x)^2(1 - 3x)} = \frac{A}{1 - 2x} + \frac{B}{(1 - 2x)^2} + \frac{C}{1 - 3x}$$

$$A(1 - 2x)(1 - 3x) + B(1 - 3x) + C(1 - 2x)^2 = 1 - 6x + 12x^2$$

Put $x = 1/2$: $B(1 - 3/2) = 1 - 3 + 3 \implies B(-1/2) = 1 \implies B = -2$.

Put $x = 1/3$: $C(1 - 2/3)^2 = 1 - 2 + 4/3 \implies C(1/9) = 1/3 \implies C = 3$.

Put $x = 0$: $A + B + C = 1 \implies A - 2 + 3 = 1 \implies A = 0$.

$$G(x) = \frac{-2}{(1 - 2x)^2} + \frac{3}{1 - 3x}$$

Using the expansions:

$$G(x) = -2 \sum_{n=0}^{\infty} (n+1) 2^n x^n + 3 \sum_{n=0}^{\infty} 3^n x^n$$

$$a_n = -2(n+1)2^n + 3^{n+1}$$

---

### **Question 6: Non-Homogeneous with Negative Roots**

**Solve $a_n - 2a_{n-1} - 3a_{n-2} = 5^n$ for $n \ge 2$, with $a_0 = 0, a_1 = 1$.**

**Solution:**

$$(G(x) - 0 - 1x) - 2x(G(x) - 0) - 3x^2 G(x) = \sum_{n=2}^{\infty} 5^n x^n$$

$$G(x)(1 - 2x - 3x^2) - x = \frac{25x^2}{1 - 5x}$$

$$G(x)(1 + x)(1 - 3x) = x + \frac{25x^2}{1 - 5x} = \frac{x - 5x^2 + 25x^2}{1 - 5x} = \frac{x + 20x^2}{1 - 5x}$$

$$G(x) = \frac{x + 20x^2}{(1 + x)(1 - 3x)(1 - 5x)}$$

Partial fractions:

$$\frac{x + 20x^2}{(1 + x)(1 - 3x)(1 - 5x)} = \frac{A}{1 + x} + \frac{B}{1 - 3x} + \frac{C}{1 - 5x}$$

$$A(1 - 3x)(1 - 5x) + B(1 + x)(1 - 5x) + C(1 + x)(1 - 3x) = x + 20x^2$$

Put $x = -1$: $A(4)(6) = -1 + 20 \implies 24A = 19 \implies A = 19/24$.

Put $x = 1/3$: $B(4/3)(-2/3) = 1/3 + 20/9 \implies -8/9 B = 23/9 \implies B = -23/8$.

Put $x = 1/5$: $C(6/5)(2/5) = 1/5 + 20/25 \implies 12/25 C = 25/25 \implies C = 25/12$.

$$G(x) = \frac{19/24}{1 + x} - \frac{23/8}{1 - 3x} + \frac{25/12}{1 - 5x}$$

$$a_n = \frac{19}{24}(-1)^n - \frac{23}{8}(3^n) + \frac{25}{12}(5^n)$$

---

### **Question 7: Highly Tricky Repeated Roots Expansion**

**Solve $a_n = 8a_{n-1} - 16a_{n-2}$ for $n \ge 2$, with $a_0 = 2, a_1 = 12$.**

**Solution:**

Rearrange to $a_n - 8a_{n-1} + 16a_{n-2} = 0$.

$$(G(x) - 2 - 12x) - 8x(G(x) - 2) + 16x^2 G(x) = 0$$

$$G(x)(1 - 8x + 16x^2) - 2 - 12x + 16x = 0$$

$$G(x)(1 - 4x)^2 = 2 - 4x$$

$$G(x) = \frac{2 - 4x}{(1 - 4x)^2}$$

Do not brute force partial fractions immediately. Notice a simplification:

$$G(x) = \frac{2(1 - 2x)}{(1 - 4x)^2} = \frac{1 - 4x + 1}{(1 - 4x)^2} = \frac{1 - 4x}{(1 - 4x)^2} + \frac{1}{(1 - 4x)^2}$$

_(Wait, let's just do standard PF to prevent careless algebra errors)_

$$\frac{2 - 4x}{(1 - 4x)^2} = \frac{A}{1 - 4x} + \frac{B}{(1 - 4x)^2}$$

$$A(1 - 4x) + B = 2 - 4x$$

Compare coefficients: $-4A = -4 \implies A = 1$. Constant terms: $A + B = 2 \implies B = 1$.

$$G(x) = \frac{1}{1 - 4x} + \frac{1}{(1 - 4x)^2}$$

Expand using the cheat sheet:

$$G(x) = \sum_{n=0}^{\infty} 4^n x^n + \sum_{n=0}^{\infty} (n+1) 4^n x^n$$

$$a_n = 4^n + (n+1)4^n = (n+2)4^n$$

---

### **Question 8: Third Order Homogeneous**

**Solve $a_{n+3} - 6a_{n+2} + 11a_{n+1} - 6a_n = 0$ for $n \ge 0$, given $a_0 = 1, a_1 = 2, a_2 = 6$.**

**Solution:**

Let's shift indices down for a standard $G(x)$ approach: $a_n - 6a_{n-1} + 11a_{n-2} - 6a_{n-3} = 0$ for $n \ge 3$.

$$\sum_{n=3} a_n x^n - 6x \sum_{n=3} a_{n-1} x^{n-1} + 11x^2 \sum_{n=3} a_{n-2} x^{n-2} - 6x^3 \sum_{n=3} a_{n-3} x^{n-3} = 0$$

$$(G(x) - 1 - 2x - 6x^2) - 6x(G(x) - 1 - 2x) + 11x^2(G(x) - 1) - 6x^3 G(x) = 0$$

$$G(x)(1 - 6x + 11x^2 - 6x^3) - 1 - 2x - 6x^2 + 6x + 12x^2 - 11x^2 = 0$$

$$G(x)(1 - x)(1 - 2x)(1 - 3x) - 1 + 4x - 5x^2 = 0$$

$$G(x) = \frac{1 - 4x + 5x^2}{(1 - x)(1 - 2x)(1 - 3x)}$$

Partial fractions:

$$\frac{1 - 4x + 5x^2}{(1 - x)(1 - 2x)(1 - 3x)} = \frac{A}{1 - x} + \frac{B}{1 - 2x} + \frac{C}{1 - 3x}$$

$$A(1 - 2x)(1 - 3x) + B(1 - x)(1 - 3x) + C(1 - x)(1 - 2x) = 1 - 4x + 5x^2$$

Put $x = 1$: $A(-1)(-2) = 1 - 4 + 5 \implies 2A = 2 \implies A = 1$.

Put $x = 1/2$: $B(1/2)(-1/2) = 1 - 2 + 5/4 \implies -1/4 B = 1/4 \implies B = -1$.

Put $x = 1/3$: $C(2/3)(1/3) = 1 - 4/3 + 5/9 \implies 2/9 C = 2/9 \implies C = 1$.

$$G(x) = \frac{1}{1 - x} - \frac{1}{1 - 2x} + \frac{1}{1 - 3x}$$

$$a_n = 1^n - 2^n + 3^n = 1 - 2^n + 3^n$$

---

### **Question 9: Simultaneous Combination RHS**

**Solve $a_n - 2a_{n-1} = 3^n \cdot n$ for $n \ge 1$, given $a_0 = 1$.**

**Solution:**

To handle $3^n \cdot n$, recall $\sum_{n=1}^{\infty} n x^n = \frac{x}{(1-x)^2}$.

Replace $x$ with $3x$: $\sum_{n=1}^{\infty} n (3x)^n = \frac{3x}{(1-3x)^2}$.

$$\sum_{n=1}^{\infty} a_n x^n - 2x \sum_{n=1}^{\infty} a_{n-1} x^{n-1} = \sum_{n=1}^{\infty} n 3^n x^n$$

$$(G(x) - 1) - 2x G(x) = \frac{3x}{(1 - 3x)^2}$$

$$G(x)(1 - 2x) = 1 + \frac{3x}{(1 - 3x)^2}$$

$$G(x) = \frac{1}{1 - 2x} + \frac{3x}{(1 - 2x)(1 - 3x)^2}$$

Partial fractions for the second term:

$$\frac{3x}{(1 - 2x)(1 - 3x)^2} = \frac{A}{1 - 2x} + \frac{B}{1 - 3x} + \frac{C}{(1 - 3x)^2}$$

$$A(1 - 3x)^2 + B(1 - 2x)(1 - 3x) + C(1 - 2x) = 3x$$

Put $x = 1/3$: $C(1 - 2/3) = 1 \implies C(1/3) = 1 \implies C = 3$.

Put $x = 1/2$: $A(1 - 3/2)^2 = 3/2 \implies A(1/4) = 3/2 \implies A = 6$.

Put $x = 0$: $A + B + C = 0 \implies 6 + B + 3 = 0 \implies B = -9$.

Substitute into $G(x)$:

$$G(x) = \frac{1}{1 - 2x} + \frac{6}{1 - 2x} - \frac{9}{1 - 3x} + \frac{3}{(1 - 3x)^2}$$

$$G(x) = \frac{7}{1 - 2x} - \frac{9}{1 - 3x} + \frac{3}{(1 - 3x)^2}$$

Expand using the cheat sheet:

$$G(x) = 7 \sum_{n=0}^{\infty} 2^n x^n - 9 \sum_{n=0}^{\infty} 3^n x^n + 3 \sum_{n=0}^{\infty} (n+1) 3^n x^n$$

$$a_n = 7(2^n) - 9(3^n) + 3(n+1)3^n = 7(2^n) - 9(3^n) + (3n+3)3^n = 7(2^n) + (3n-6)3^n$$

---

### **Question 10: Heavily Non-Homogeneous and High Powers**

**Solve $a_{n+2} - 4a_{n+1} + 4a_n = n 2^n$ for $n \ge 0$, with initial conditions $a_0 = 0, a_1 = 0$.**

**Solution:**

Shift index down: $a_n - 4a_{n-1} + 4a_{n-2} = (n-2) 2^{n-2}$ for $n \ge 2$.

Multiply by $x^n$ and sum from $n=2$:

$$G(x) - 4x G(x) + 4x^2 G(x) = \sum_{n=2}^{\infty} (n-2) 2^{n-2} x^n$$

Notice that $x^2 \sum_{n=2}^{\infty} (n-2) 2^{n-2} x^{n-2} = x^2 \sum_{k=0}^{\infty} k 2^k x^k$.

We know $\sum_{k=0}^{\infty} k y^k = \frac{y}{(1-y)^2}$. Let $y = 2x$.

$$x^2 \sum_{k=0}^{\infty} k (2x)^k = x^2 \frac{2x}{(1 - 2x)^2} = \frac{2x^3}{(1 - 2x)^2}$$

So, the generating function equation is:

$$G(x)(1 - 4x + 4x^2) = \frac{2x^3}{(1 - 2x)^2}$$

$$G(x)(1 - 2x)^2 = \frac{2x^3}{(1 - 2x)^2}$$

$$G(x) = \frac{2x^3}{(1 - 2x)^4}$$

This perfectly tests your mastery of the cheat sheet! We need to expand $(1 - 2x)^{-4}$.

$$\frac{1}{(1 - 2x)^4} = \sum_{k=0}^{\infty} \binom{k+4-1}{k} (2x)^k = \sum_{k=0}^{\infty} \binom{k+3}{3} 2^k x^k$$

Substitute back into $G(x)$:

$$G(x) = 2x^3 \sum_{k=0}^{\infty} \binom{k+3}{3} 2^k x^k = \sum_{k=0}^{\infty} \binom{k+3}{3} 2^{k+1} x^{k+3}$$

Let $n = k + 3$, which means $k = n - 3$. The sum starts from $n=3$.

$$G(x) = \sum_{n=3}^{\infty} \binom{n}{3} 2^{n-2} x^n$$

For $n=0, 1, 2$, the coefficient is 0. For $n \ge 3$, equating the coefficients of $x^n$:

$$a_n = \binom{n}{3} 2^{n-2} = \frac{n(n-1)(n-2)}{6} 2^{n-2}$$