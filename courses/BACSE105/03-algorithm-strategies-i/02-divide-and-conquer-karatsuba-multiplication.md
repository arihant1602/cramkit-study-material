**Up:** [[BACSE105(DSA)/Syllabus|BACSE105(DSA)]]

# Divide and Conquer: Karatsuba faster integer multiplication

## 1. Introduction and Definition
The standard method of multiplying two $n$-digit numbers requires $O(n^2)$ single-digit multiplications. Discovered by Anatoly Karatsuba in 1960, **Karatsuba's Algorithm** is a fast multiplication algorithm that uses the **Divide and Conquer** paradigm to multiply two large numbers in significantly less time, specifically $O(n^{\log_2 3}) \approx O(n^{1.585})$.

It breaks down the multiplication of two large numbers into smaller multiplications and additions. The core genius of Karatsuba is reducing the number of recursive multiplications from 4 to 3.

## 2. Importance and Applications
- **Cryptography:** RSA and other public-key cryptosystems heavily rely on the multiplication of extremely large integers (e.g., 2048-bit numbers). Karatsuba dramatically speeds up these operations.
- **Computer Algebra Systems:** Software like Mathematica or MATLAB uses advanced multiplication algorithms under the hood for arbitrary-precision arithmetic.
- **Hardware Design:** Designing multipliers in ALUs (Arithmetic Logic Units) for faster computation.

## 3. Key Concepts: The Math
Let $X$ and $Y$ be two $n$-digit numbers. We can split them into two halves:
$X = 10^{n/2} \times A + B$
$Y = 10^{n/2} \times C + D$

Where:
- $A, C$ are the high-order halves (first $n/2$ digits).
- $B, D$ are the low-order halves (last $n/2$ digits).

The standard product is:
$X \times Y = (10^{n/2}A + B) \times (10^{n/2}C + D)$
$X \times Y = 10^n(AC) + 10^{n/2}(AD + BC) + BD$

This requires **4 multiplications** ($AC$, $AD$, $BC$, $BD$).

**Karatsuba's Trick:**
We can compute the middle term $(AD + BC)$ using only **one** multiplication instead of two, by utilizing the products $AC$ and $BD$:
Let $Step 1 = AC$
Let $Step 2 = BD$
Let $Step 3 = (A + B) \times (C + D)$

Notice that $(A + B)(C + D) = AC + AD + BC + BD$.
Therefore, the middle term $(AD + BC) = Step 3 - Step 1 - Step 2$.

Now we only need **3 multiplications**:
1. $AC$
2. $BD$
3. $(A+B)(C+D)$

## 4. Step-by-Step Algorithm
1. **Base Case:** If $X < 10$ and $Y < 10$, simply return $X \times Y$.
2. **Divide:** Find the length $n$ of the maximum of $X$ and $Y$. Calculate $m = \lfloor n/2 \rfloor$.
3. Split $X$ into $A$ and $B$: $X = A \times 10^m + B$.
4. Split $Y$ into $C$ and $D$: $Y = C \times 10^m + D$.
5. **Conquer:** Recursively compute three products:
   - $P1 = \text{Karatsuba}(A, C)$
   - $P2 = \text{Karatsuba}(B, D)$
   - $P3 = \text{Karatsuba}(A + B, C + D)$
6. **Combine:** Calculate the final product:
   $\text{Result} = P1 \times 10^{2m} + (P3 - P1 - P2) \times 10^m + P2$
7. Return Result.

## 5. Code Snippet (C)
C handles arbitrarily large integers, making it ideal to demonstrate Karatsuba without managing array-based big integer arithmetic.

```c
#include <stdio.h>

long long get_length(long long value) {
    long long count = 0;
    while (value > 0) {
        count++;
        value /= 10;
    }
    return count == 0 ? 1 : count;
}

long long power_of_10(long long m) {
    long long result = 1;
    for (long long i = 0; i < m; i++) {
        result *= 10;
    }
    return result;
}

long long karatsuba(long long x, long long y) {
    // Base case for recursion: single digit multiplication
    if (x < 10 && y < 10) {
        return x * y;
    }

    // Calculate the size of the numbers
    long long len1 = get_length(x);
    long long len2 = get_length(y);
    long long n = len1 > len2 ? len1 : len2;
    long long m = n / 2;
    long long multiplier = power_of_10(m);

    // Split the digit sequences in the middle
    long long high1 = x / multiplier;
    long long low1 = x % multiplier;
    long long high2 = y / multiplier;
    long long low2 = y % multiplier;

    // 3 recursive calls made instead of 4
    long long z0 = karatsuba(low1, low2);
    long long z1 = karatsuba((low1 + high1), (low2 + high2));
    long long z2 = karatsuba(high1, high2);

    // Combine the results
    return (z2 * power_of_10(2 * m)) + ((z1 - z2 - z0) * multiplier) + z0;
}

int main() {
    long long num1 = 12345;
    long long num2 = 67890;
    printf("Standard multiplication: %lld\n", num1 * num2);
    printf("Karatsuba multiplication: %lld\n", karatsuba(num1, num2));
    return 0;
}
```

## 6. Complexity Analysis
- **Time Complexity:** The recurrence relation for Karatsuba is $T(n) = 3T(n/2) + O(n)$.
  According to the Master Theorem, $a = 3$, $b = 2$, $f(n) = O(n)$.
  Since $n^{\log_b a} = n^{\log_2 3} \approx n^{1.585}$, which is polynomially strictly greater than $O(n)$, the time complexity is $O(n^{\log_2 3})$.
  This is significantly faster than the $O(n^2)$ standard approach for large $n$.
- **Space Complexity:** $O(\log n)$ due to the recursive call stack depth. Each division halves the size of the number.
