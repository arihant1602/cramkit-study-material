---
title: "Prime Numbers and Loops"
summary: "Covers Java loop constructs, break and continue labels, primality testing proofs from O(n) to O(sqrt(n)) and 6k±1, the Sieve of Eratosthenes, overflow-safe bounds, and Indicative Experiment 1c."
---

> [!NOTE]
> **Lab Syllabus Mapping:** This module corresponds to **Indicative Experiment 1** of **BACSE102 — Problem Solving using Java** (`L = 0, T = 0, P = 4, C = 2`, lab-only course). This topic covers Java iteration constructs, nested loops, primality theory, and overflow-safe range scanning needed for **Experiment 1c (Generating Prime Numbers Within a Specified Range using a `for` loop)**.

---

## 1. Intuition: Repetition and Indivisible "Number Atoms"

- **Loops** automate repetition: instead of writing the same check fifty times, you state *where to begin*, *when to keep going*, and *how to advance*.
- **Prime numbers** are the **multiplicative atoms** of arithmetic: every integer $\ge 2$ can be built uniquely by multiplying primes together (for example, $60 = 2^2 \times 3 \times 5$). A prime cannot be broken down into smaller integer factors greater than `1`.

Testing whether `num` is prime is therefore a loop problem: search for a factor `d` that divides `num` evenly (`num % d == 0`). The moment you find one, `num` is composite and you stop immediately.

---

## 2. All Four Java Loop Constructs

Java divides loops into two families based on **when** the condition is checked:

```mermaid
flowchart TD
    subgraph Entry["Entry-Controlled (while / for)"]
        E1["Check condition"] -- "true" --> E2["Execute body"]
        E2 --> E3["Update variable"]
        E3 --> E1
        E1 -- "false" --> E4["Exit (0 or more runs)"]
    end
    subgraph Exit["Exit-Controlled (do-while)"]
        X1["Execute body"] --> X2["Update variable"]
        X2 --> X3{"Check condition?"}
        X3 -- "true" --> X1
        X3 -- "false" --> X4["Exit (1 or more runs)"]
    end
```

### 2.1 The `for` Loop (Count-Controlled, Entry-Controlled)

```java
for (initialization; condition; update) {
    // loop body
}
```

**Exact execution order:**
1. **`initialization`** executes **once** at the very start (for example, `int i = 1`).
2. **`condition`** (must be `boolean`) is evaluated. If `false`, the loop terminates immediately.
3. **Loop body** executes.
4. **`update`** executes (for example, `i++`).
5. Return to **Step 2**.

**Key flexibility rules:**
- Any or all three clauses are optional: `for (;;)` is an infinite loop (equivalent to `while (true)`).
- Multiple variables can be initialized and updated using commas: `for (int i = 0, j = 10; i < j; i++, j--)`.
- A variable declared in `initialization` (like `int i`) is **scoped only to that `for` loop** — referencing `i` after the closing brace `}` causes a compile error.

### 2.2 The Enhanced `for-each` Loop

```java
for (ElementType item : arrayOrIterable) {
    // use item
}
```

- Cleanly visits every element of an array or any `Iterable` (such as `ArrayList`) from start to finish without index boilerplate or off-by-one errors.
- **Limitations:**
  1. **No index access** (unless you maintain a separate counter manually).
  2. **Cannot replace array elements or reassign primitive values** (`item = 0;` only modifies the local copy `item`, not the array!).
  3. **Cannot traverse backward** or skip indices by step `2`.
  4. **Cannot safely remove elements** from a collection while iterating (causes `ConcurrentModificationException`; use an `Iterator` instead).

### 2.3 The `while` Loop (Condition-Controlled, Entry-Controlled)

```java
while (condition) {
    // body (must eventually make condition false)
}
```

Best when the number of iterations is **not known in advance** (for example, peeling digits until `temp == 0`, reading tokens while `sc.hasNextInt()`, or waiting for a sentinel value). If `condition` is initially `false`, the body executes **zero** times.

### 2.4 The `do-while` Loop (Exit-Controlled)

```java
do {
    // body (executes AT LEAST ONCE)
} while (condition); // <-- trailing semicolon is MANDATORY!
```

Because `condition` is checked **after** the body runs, the body executes **at least once** even when `condition` is initially `false`. Ideal for interactive menus and prompt-until-valid input loops.

### Complete Comparison of Java's Four Loops

| Feature | `for` | Enhanced `for-each` | `while` | `do-while` |
| --- | --- | --- | --- | --- |
| Condition checked | Before body (entry) | Implicit iterator (entry) | Before body (entry) | **After** body (exit) |
| Minimum executions | `0` | `0` (empty array/list) | `0` | **`1`** |
| Best suited for | Known count, custom step, indices | Read-only pass over array/collection | Unknown count, sentinel/stream | Menus, run-once-then-recheck |
| Index available directly? | Yes | No | Manual variable | Manual variable |
| Trailing `;` after condition? | No | No | No | **Yes (mandatory)** |

### Runnable Comparison (`LoopTypesDemo.java`, Verified on JDK 25)

```java
public class LoopTypesDemo {
    public static void main(String[] args) {
        // 1. for loop
        System.out.print("for: ");
        for (int i = 1; i <= 5; i++) {
            System.out.print(i + " ");
        }
        System.out.println();

        // 2. enhanced for-each loop
        int[] primes = {2, 3, 5, 7, 11};
        System.out.print("for-each: ");
        for (int p : primes) {
            System.out.print(p + " ");
        }
        System.out.println();

        // 3. while loop
        System.out.print("while: ");
        int w = 5;
        while (w > 0) {
            System.out.print(w + " ");
            w--;
        }
        System.out.println();

        // 4. do-while loop (runs once even though condition is false)
        System.out.print("do-while: ");
        int d = 10;
        do {
            System.out.print(d + " ");
            d++;
        } while (d < 5);
        System.out.println();
    }
}
```

**Output:**

```text
for: 1 2 3 4 5 
for-each: 2 3 5 7 11 
while: 5 4 3 2 1 
do-while: 10 
```

---

## 3. Nested Loops and Jump Statements (`break`, `continue`, Labels)

### Nested Loops and Iteration Counting

When one loop sits inside another, the inner loop runs to completion **on every single iteration** of the outer loop:
- **Rectangular nesting** (`i` runs $m$ times, `j` runs $n$ times): total inner executions $= m \times n = O(mn)$.
- **Triangular nesting** (`i` from `1` to `n`, `j` from `1` to `i`): total inner executions $= \sum_{i=1}^{n} i = \frac{n(n+1)}{2} = \Theta(n^2)$.

### `break`, `continue`, and Labels

| Statement | Effect | Subtle Trap |
| --- | --- | --- |
| `break;` | Immediately terminates the **innermost** enclosing loop (or `switch`). | Inside nested loops, it exits only the inner loop, *not* the outer loop! |
| `continue;` | Skips the rest of the current iteration and jumps to the next cycle. | In a `for` loop, the `update` clause **still executes**. In a `while` loop, if `i++` comes *after* `continue`, you create an **infinite loop**! |
| `break label;` | Immediately exits the **labeled outer loop** named `label:`. | Avoid overusing labels in complex code; extracting a helper method with `return` is usually cleaner. |
| `continue label;` | Skips the rest of the current inner iteration and starts the next iteration of the **labeled outer loop**. | Must point to an enclosing loop label. |

#### Verified Labeled `break` Example (`LabeledBreakDemo.java`)

```java
public class LabeledBreakDemo {
    public static void main(String[] args) {
        outer:
        for (int i = 1; i <= 3; i++) {
            for (int j = 1; j <= 3; j++) {
                if (i == 2 && j == 2) {
                    break outer;
                }
                System.out.print("(" + i + "," + j + ") ");
            }
        }
        System.out.println();
    }
}
```

**Output:**

```text
(1,1) (1,2) (1,3) (2,1) 
```

Without `outer`, `break;` would skip only `(2,2)` and `(2,3)` and continue with `(3,1) (3,2) (3,3)`. With `break outer;`, both loops stop immediately at `(2,2)`.

### Subtle Infinite-Loop Traps

1. **Stray semicolon after `for` header:** `for (int i = 0; i < 5; i++); { System.out.println(i); }` — the `;` acts as an empty loop body, running 5 empty cycles, and the block executes once (or fails to compile if `i` is out of scope!).
2. **Integer wrap-around loop:** `for (byte b = 0; b <= 127; b++)` is an **infinite loop**! Every `byte` value is $\le 127$; when `b` hits `127`, `b++` wraps around to `-128`, which is still $\le 127$! The exact same bug occurs with `int num <= Integer.MAX_VALUE` (critical for Experiment 1c!).
3. **Floating-point equality termination:** `for (double d = 0.0; d != 1.0; d += 0.1)` loops forever because repeated addition of IEEE 754 `0.1` never equals exact `1.0`. Always loop with integer counters!

---

## 4. Primality Testing Theory and Proofs

### Formal Definition

An integer $n \ge 2$ is **prime** if and only if its only positive divisors are `1` and `n`.
An integer $n \ge 2$ that has at least one positive divisor other than `1` and `n` is **composite**.

> [!IMPORTANT]
> **Why `1`, `0`, and negative integers are NOT prime (and NOT composite):**
> By the **Fundamental Theorem of Arithmetic**, every integer $n \ge 2$ has a **unique** prime factorization (up to ordering of factors). If `1` were considered prime, uniqueness would collapse immediately because $6 = 2 \times 3 = 1 \times 2 \times 3 = 1^2 \times 2 \times 3$ would have infinitely many factorizations! Therefore `1` is classified as a **unit** (neither prime nor composite), and `0` and all negative integers are excluded from primes as well.

The **smallest prime** is **`2`**, and `2` is the **only even prime** (every even integer $n > 2$ is divisible by `2`).

---

### 4.1 Naive Trial Division — $O(n)$

Test every integer $d$ from `2` up to `n - 1`. If `n % d == 0` for any `d`, return `false`; otherwise return `true`. For $n = 99{,}991$, this performs **$99{,}989$** modulo checks!

---

### 4.2 Square-Root Optimization — $O(\sqrt{n})$ (Formal Proof)

**Theorem:** If an integer $n \ge 2$ is composite, then $n$ has at least one integer divisor $d$ satisfying $2 \le d \le \sqrt{n}$.

**Proof (by contradiction):**
1. Since $n$ is composite, there exist integers $a$ and $b$ such that $n = a \cdot b$ with $2 \le a \le n - 1$ and $2 \le b \le n - 1$.
2. Suppose for contradiction that **both** $a > \sqrt{n}$ and $b > \sqrt{n}$.
3. Because $a$, $b$, and $\sqrt{n}$ are strictly positive, multiplying these two inequalities yields:
   $$a \cdot b > \sqrt{n} \cdot \sqrt{n} = n$$
4. This directly contradicts $a \cdot b = n$.
5. Therefore, at least one of $a$ or $b$ must satisfy $d \le \sqrt{n}$ (and since $a, b \ge 2$, we have $2 \le d \le \sqrt{n}$).
6. **Contrapositive:** If no integer $d$ with $2 \le d \le \sqrt{n}$ divides $n$, then $n$ cannot be composite, so **$n$ is prime**. $\blacksquare$

**Visual Intuition (Mirror Symmetry of Divisor Pairs for $n = 36$, $\sqrt{36} = 6$):**

| Small factor $a \le \sqrt{36}$ | Complementary factor $b = 36 / a \ge \sqrt{36}$ | Product |
| --- | --- | --- |
| `1` | `36` | `36` |
| `2` | `18` | `36` |
| `3` | `12` | `36` |
| `4` | `9` | `36` |
| **`6` ($\sqrt{36}$)** | **`6` ($\sqrt{36}$)** | **`36`** |

After `6`, pairs only repeat in reverse order (`(9, 4)`, `(12, 3)`, `(18, 2)`, `(36, 1)`). Notice also for a prime like $n = 29$ ($\sqrt{29} \approx 5.39$): checking just `2, 3, 4, 5` proves `29` is prime!

**Immediate 2× further speedup (skip even divisors):** Check `n == 2` (prime) and `n % 2 == 0` (composite) once; then test only **odd** candidates starting at `i = 3` with step `2` (`i += 2`) up to $\sqrt{n}$. Still $O(\sqrt{n})$, with half as many loop iterations.

---

### 4.3 The $6k \pm 1$ Optimization — Proof and Verified Implementation

**Theorem:** Every prime integer $p > 3$ has the form $6k - 1$ or $6k + 1$ for some positive integer $k$.

**Proof:**
By the division algorithm modulo `6`, every integer $n$ falls into exactly one of six residue classes ($k \in \mathbb{Z}$):
- $n = 6k = 2(3k)$ → divisible by `2` (composite for $n > 2$).
- $n = 6k + 1$ → **possible prime** (form $6k + 1$).
- $n = 6k + 2 = 2(3k + 1)$ → divisible by `2` (composite for $n > 2$).
- $n = 6k + 3 = 3(2k + 1)$ → divisible by `3` (composite for $n > 3$).
- $n = 6k + 4 = 2(3k + 2)$ → divisible by `2` (composite for $n > 2$).
- $n = 6k + 5 = 6(k + 1) - 1$ → **possible prime** (form $6k' - 1$).

Therefore, every prime greater than `3` must be congruent to `1` or `5` modulo `6`, i.e., of the form $6k \pm 1$. $\blacksquare$

> [!WARNING]
> **Converse is FALSE!** Being of the form $6k \pm 1$ is **necessary**, NOT sufficient, for primality. For example, $25 = 6(4) + 1 = 5 \times 5$ and $35 = 6(6) - 1 = 5 \times 7$ are both composite!

Because any composite $n$ not divisible by `2` or `3` has a smallest prime factor $p \ge 5$ (which must itself be of the form $6k \pm 1$), we only need to test pairs `(i, i + 2)` starting at `i = 5` with stride `i += 6` (pairs `(5, 7)`, `(11, 13)`, `(17, 19)`, continuing while `i <= n / i`), cutting checks to roughly **one-third** of $\sqrt{n}$:

```java
public class Prime6kDemo {
    static boolean isPrime6k(int n) {
        if (n <= 1) return false;
        if (n <= 3) return true;
        if (n % 2 == 0 || n % 3 == 0) return false;

        for (int i = 5; i <= n / i; i += 6) {
            if (n % i == 0 || n % (i + 2) == 0) {
                return false;
            }
        }
        return true;
    }

    public static void main(String[] args) {
        int[] samples = {-5, 0, 1, 2, 3, 4, 25, 29, 35, 97, 2147483647};
        for (int s : samples) {
            System.out.println(s + " -> " + isPrime6k(s));
        }
    }
}
```

*(Verified on JDK 25: returns `false` for `-5, 0, 1, 4, 25, 35` and `true` for `2, 3, 29, 97, 2147483647`.)*

---

### 4.4 Critical Overflow Bug: `i * i <= n` vs `i <= n / i`

Students routinely write `for (int i = 2; i * i <= n; i++)`. Watch what happens when testing **`n = 2147483647`** (`Integer.MAX_VALUE`, which IS the Mersenne prime $2^{31} - 1$!):

- Mathematically, $\sqrt{2147483647} \approx 46340.95$, so the loop should stop after `i = 46340`.
- At `i = 46340`: `46340 * 46340 = 2147395600 <= 2147483647` (fits in `int`).
- At `i = 46341`: mathematically `46341L * 46341L = 2147488281 > 2147483647`, so the loop **must stop**.
- **In 32-bit `int` arithmetic:** `46341 * 46341` overflows to **`-2147479015`** (negative!). Because `-2147479015 <= 2147483647` is **`true`**, the loop **fails to terminate** at $\sqrt{n}$ and spins through billions of bogus values! (Verified directly on JDK 25!)

**Safe fix — write `i <= n / i` (since `i >= 2`, division by zero is impossible):**
- At `i = 46341`: `Integer.MAX_VALUE / 46341 = 46340`. Since `46341 <= 46340` is **`false`**, the loop stops cleanly on time!
- Bonus: `i <= n / i` also avoids floating-point rounding inaccuracies from `Math.sqrt(n)` and requires no extra `long` cast (alternative safe form: `(long) i * i <= n`).

---

### 4.5 Sieve of Eratosthenes Overview (Bulk Range Generation)

When you need **every prime in `[2, N]`** for large `N`, testing each number individually takes $O(N\sqrt{N})$. The **Sieve of Eratosthenes** flips the strategy: start with a boolean array `isPrime[0..N]` assumed `true` (except `0` and `1`), then for each unmarked prime `p` up to $\sqrt{N}$, mark all multiples $p^2 + k \cdot p$ (for $k = 0, 1, 2$ onward while $\le N$) as `false`.

**Why start crossing out at $p^2$ (not $2p$)?**
Any smaller multiple $k \cdot p$ with $2 \le k < p$ already contains a prime factor smaller than $p$, so it was **already crossed out** during an earlier pass!

**Step-by-Step Trace for `N = 30`:**
1. Initially unmarked candidates: `2` through `30`.
2. `p = 2`: keep `2`, cross out multiples starting at $2^2 = 4$: `4, 6, 8, 10, 12, 14, 16, 18, 20, 22, 24, 26, 28, 30`.
3. `p = 3`: keep `3`, cross out multiples starting at $3^2 = 9$: `9, 15, 21, 27` (`12, 18, 24, 30` already marked by `2`).
4. `p = 5`: keep `5`, cross out multiples starting at $5^2 = 25$: `25`.
5. Next unmarked `p = 7`: since $7 > 30 / 7 = 4$ (i.e., $7^2 = 49 > 30$), **stop**!
6. Remaining unmarked primes: **`2 3 5 7 11 13 17 19 23 29`**.

```java
import java.util.Arrays;

public class SieveDemo {
    public static void main(String[] args) {
        int limit = 30;
        boolean[] isPrime = new boolean[limit + 1];
        Arrays.fill(isPrime, true);
        isPrime[0] = false;
        isPrime[1] = false;

        for (int p = 2; p <= limit / p; p++) {
            if (isPrime[p]) {
                for (int multiple = p * p; multiple <= limit; multiple += p) {
                    isPrime[multiple] = false;
                }
            }
        }

        for (int i = 2; i <= limit; i++) {
            if (isPrime[i]) {
                System.out.print(i + " ");
            }
        }
        System.out.println();
    }
}
```

**Verified Output:**

```text
2 3 5 7 11 13 17 19 23 29 
```

**Complexity proof sketch:** The inner marking loop executes $\sum_{p \le N,\; p \text{ prime}} \left\lfloor \frac{N}{p} \right\rfloor \le N \sum_{p \le N} \frac{1}{p}$. By Mertens' theorem, the harmonic sum over primes grows as $\ln(\ln N) + O(1)$, giving **$O(N \log \log N)$ time** and **$O(N)$ extra space**. *(Note: if `limit` is huge, such as $10^9$, a plain `boolean[limit + 1]` uses ~1 GB of memory and `p * p` can overflow `int`; use a Segmented Sieve in that case.)*

---

### 4.6 Algorithm Complexity and Growth Comparison

| Algorithm | Single Check Time | All Primes in `[2, N]` Time | Extra Space | Best Use Case |
| --- | --- | --- | --- | --- |
| Naive trial division (`2..n-1`) | $O(n)$ | $O(N^2)$ | $O(1)$ | Learning definition only |
| $\sqrt{n}$ trial division (all `d`) | $O(\sqrt{n})$ | $O(N\sqrt{N})$ | $O(1)$ | Simple, readable lab solution |
| $\sqrt{n}$ odd-only trial division | $O(\sqrt{n})$ (~2× faster) | $O(N\sqrt{N})$ | $O(1)$ | Best balance for Experiment 1c |
| $6k \pm 1$ trial division | $O(\sqrt{n})$ (~3× faster) | $O(N\sqrt{N})$ | $O(1)$ | Fast single-number test |
| Sieve of Eratosthenes | Not suited for 1 large `n` | **$O(N \log \log N)$** | $O(N)$ | Generating all primes up to moderate `N` (e.g., $\le 10^7$) |

#### Growth Curve: Naive $n$ vs $\sqrt{n}$ vs $\sqrt{n}/3$

```plot
x: 1, 100
y: 0, 100
y = x
y = sqrt(x)
y = sqrt(x) / 3
```

#### Exact Divisor Checks Needed on Verified Primes (JDK 25)

| Prime `p` | $\lfloor\sqrt{p}\rfloor$ | Naive (`2..p-1`) | $\sqrt{p}$ (all `d`) | $\sqrt{p}$ (odd + `2`) | $6k \pm 1$ (incl. `2, 3`) |
| --- | --- | --- | --- | --- | --- |
| `97` | `9` | `95` | `8` | `5` | `4` |
| `997` | `31` | `995` | `30` | `16` | `12` |
| `9973` | `99` | `9971` | `98` | `50` | `34` |
| `99991` | `316` | `99989` | `315` | `158` | `106` |

```mermaid
xychart-beta
    title "Divisor Checks for Verified Primes (Sub-Linear Methods Only)"
    x-axis ["p=97", "p=997", "p=9973", "p=99991"]
    y-axis "Divisor Checks" 0 --> 350
    bar "sqrt(p) all" [8, 30, 98, 315]
    bar "sqrt(p) odd+2" [5, 16, 50, 158]
    bar "6k+-1" [4, 12, 34, 106]
```

Look how dramatic that gap is: for `p = 99991`, naive trial division performs **99,989** checks (off the chart by nearly 300×!), while $6k \pm 1$ proves primality in just **106** checks!

---

## 5. Edge Cases in Range Prime Generation (`[start, end]`)

Always verify these five edge cases before submitting:

1. **`start <= 1` (zero or negative start):** Primes start at `2`, so clamp `int effectiveStart = Math.max(2, start);`.
2. **`end < 2` (for example, `[-10, 1]` or `[0, 0]`):** Zero primes exist; `effectiveStart > end` so the `for` loop executes `0` times and prints the no-primes message.
3. **`start > end` (for example, `[25, 10]`):** Report an invalid range cleanly instead of silently printing nothing or swapping without telling the user.
4. **`start == end` (single-element range):** `[17, 17]` prints `17`; `[2, 2]` prints `2`; `[1, 1]` prints no primes.
5. **`end == Integer.MAX_VALUE` (`2147483647`):** A loop written `for (int num = effectiveStart; num <= end; num++)` **infinite-loops**! After testing `2147483647`, `num++` wraps around to `-2147483648`, which is still `<= 2147483647`! Fix by declaring the outer loop variable as **`long num`** (since `2147483648L > 2147483647` terminates cleanly!).

---

## 6. Indicative Experiment 1c: Generating Prime Numbers Within a Specified Range

### Problem Summary

Arun needs a Java program that accepts two integers, `start` and `end`, and prints all **prime numbers between `start` and `end` (inclusive)** using a **`for` loop**.

> [!WARNING]
> **Ambiguities in the syllabus statement (`BACSE102.txt`):**
> The syllabus does not specify exact input prompt wording, output separator (space-separated vs one per line), trailing-space rules, behavior when `start > end` (error message vs silent empty output vs auto-swap), or message when no primes exist in `[start, end]`. The solution below reads `start` and `end` directly (judge-friendly), prints space-separated primes with **no trailing space**, rejects `start > end` with an informative message, and explicitly notifies when no primes are found. Adapt wording/separators if your lab portal requires a specific template.

### Complete Runnable Solution (`PrimeRangeGenerator.java`)

```java
import java.util.Scanner;

public class PrimeRangeGenerator {
    // Overflow-safe O(sqrt(n)) primality test using a for loop
    static boolean isPrime(int n) {
        if (n <= 1) {
            return false;
        }
        if (n == 2) {
            return true;
        }
        if (n % 2 == 0) {
            return false;
        }
        // Check odd divisors only; i <= n / i prevents i * i overflow
        for (int i = 3; i <= n / i; i += 2) {
            if (n % i == 0) {
                return false;
            }
        }
        return true;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);

        int start = sc.nextInt();
        int end = sc.nextInt();

        if (start > end) {
            System.out.println("Invalid range: start must be less than or equal to end.");
            sc.close();
            return;
        }

        // Clamp start to at least 2 because integers <= 1 are not prime
        int effectiveStart = Math.max(2, start);
        boolean found = false;

        // Use long loop variable to avoid int overflow when end == Integer.MAX_VALUE
        for (long num = effectiveStart; num <= end; num++) {
            if (isPrime((int) num)) {
                if (found) {
                    System.out.print(" ");
                }
                System.out.print(num);
                found = true;
            }
        }

        if (found) {
            System.out.println();
        } else {
            System.out.println("No prime numbers found in the given range.");
        }

        sc.close();
    }
}
```

### Line-by-Line Walkthrough

| Statement | Purpose |
| --- | --- |
| `if (n <= 1) return false;` | Excludes negative integers, `0`, and `1` immediately. |
| `if (n == 2) return true;` | Handles the only even prime before the evenness rejection. |
| `if (n % 2 == 0) return false;` | Eliminates every even composite integer in $O(1)$ time. |
| `for (int i = 3; i <= n / i; i += 2)` | Tests odd divisors only up to $\lfloor\sqrt{n}\rfloor$ without risking `i * i` overflow. Note `<=` (not `<`) is essential so squares of primes like `9`, `25`, `49` are caught! |
| `if (n % i == 0) return false;` | Stops immediately on the very first factor discovered (short-circuiting). |
| `if (start > end)` | Prevents confusing empty output when input bounds are reversed (prints an error, closes `sc`, and returns). |
| `int effectiveStart = Math.max(2, start);` | Skips unnecessary checks on negative values, `0`, and `1`. |
| `for (long num = effectiveStart; num <= end; num++)` | Scans `[effectiveStart, end]` inclusively while preventing `int` wrap-around if `end == Integer.MAX_VALUE`. |
| `if (found) System.out.print(" ");` | Prints clean space separation with **no trailing space** after the last prime. |
| `if (found) println()` / `else println("No prime numbers found in the given range.")` | Ends the line cleanly or explains that no primes existed in the interval. |

### Dry-Run Trace Table for `start = 10, end = 20`

| `num` | $\lfloor\sqrt{\text{num}}\rfloor$ | Divisors Tested | Result | Action |
| --- | --- | --- | --- | --- |
| `10` | `3` | `2` (divides!) | `false` | Skip |
| `11` | `3` | `2` (no), `3` (no) | `true` | Print `11` |
| `12` | `3` | `2` (divides!) | `false` | Skip |
| `13` | `3` | `2` (no), `3` (no) | `true` | Print ` 13` |
| `14` | `3` | `2` (divides!) | `false` | Skip |
| `15` | `3` | `2` (no), `3` (divides!) | `false` | Skip |
| `16` | `4` | `2` (divides!) | `false` | Skip |
| `17` | `4` | `2` (no), `3` (no) | `true` | Print ` 17` |
| `18` | `4` | `2` (divides!) | `false` | Skip |
| `19` | `4` | `2` (no), `3` (no) | `true` | Print ` 19` |
| `20` | `4` | `2` (divides!) | `false` | Skip |

Output produced for `[10, 20]`: `11 13 17 19`.

### Worked Test Cases (Compiled and Executed on JDK 25)

| Input (`start end`) | Edge Case Tested | Exact Actual Output |
| --- | --- | --- |
| `10 30` | Standard range | `11 13 17 19 23 29` |
| `-10 10` | Negative start clamped to `2` | `2 3 5 7` |
| `1 1` | `1` is not prime | `No prime numbers found in the given range.` |
| `0 1` | Both `0` and `1` excluded | `No prime numbers found in the given range.` |
| `2 2` | Smallest prime boundary | `2` |
| `17 17` | Single prime boundary | `17` |
| `24 28` | Valid interval with zero primes | `No prime numbers found in the given range.` |
| `25 10` | Reversed range (`start > end`) | `Invalid range: start must be less than or equal to end.` |
| `2147483640 2147483647` | `Integer.MAX_VALUE` overflow safety | `2147483647` |

### Compact Single-`main` Nested `for`-Loop Variant (`PrimeRangeNested.java`)

If your instructor prefers both `for` loops directly inside `main` without a helper method:

```java
import java.util.Scanner;

public class PrimeRangeNested {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int start = sc.nextInt();
        int end = sc.nextInt();

        if (start > end) {
            System.out.println("Invalid range");
            sc.close();
            return;
        }

        for (long num = Math.max(2, start); num <= end; num++) {
            boolean isPrime = true;
            for (int d = 2; d <= num / d; d++) {
                if (num % d == 0) {
                    isPrime = false;
                    break;
                }
            }
            if (isPrime) {
                System.out.print(num + " ");
            }
        }
        System.out.println();
        sc.close();
    }
}
```

**Verified Output (`10 30`):** `11 13 17 19 23 29 ` *(Note: this compact version prints a single trailing space; prefer `PrimeRangeGenerator.java` when automated judges check exact whitespace.)*

### Time and Space Complexity (`PrimeRangeGenerator`)

Let $L = \max(0, \text{end} - \max(2, \text{start}) + 1)$ be the number of integers scanned and $E = \text{end}$.
- **Time Complexity:** $O(L \sqrt{E})$ in the worst case (for `[2, N]`, that is $O(N\sqrt{N})$).
- **Space Complexity:** $O(1)$ — no array allocated.

---

## 7. Common Mistakes and Misconceptions

1. **Treating `1` as a prime number:**
   *Why it happens:* `1` is only divisible by `1` and itself, matching a sloppy informal definition.
   *Fix:* Always enforce `n >= 2` (`if (n <= 1) return false;` or `Math.max(2, start)`).

2. **Writing `i < n / i` instead of `i <= n / i` (strict inequality bug):**
   *Why it happens:* Students forget perfect squares of primes! For `n = 4`, `9`, `25`, or `49`, the **only** proper factor is $\sqrt{n}$ itself. With `<`, `i = 3` fails `3 < 9 / 3` (`3 < 3` is `false`), falsely printing `4, 9, 25, 49` as prime!
   *Fix:* Always use `<=` (`i <= n / i`).

3. **Writing `i * i <= n` (32-bit `int` overflow):**
   *Why it happens:* Works on small test cases, then silently overflows at `i = 46341` (`46341 * 46341 = -2147479015`) when testing numbers near `Integer.MAX_VALUE`.
   *Fix:* Use `i <= n / i` (or `(long) i * i <= n`).

4. **Infinite outer loop when `end == Integer.MAX_VALUE`:**
   *Why it happens:* `int num` increments past `2147483647` and wraps to `-2147483648 <= end`.
   *Fix:* Use `long num` as the outer loop variable.

5. **Printing `"prime"` inside the inner divisor loop:**
   *Why it happens:* Printing whenever `num % i != 0` prints a number multiple times even if a *later* divisor divides it (for example, `9 % 2 != 0` prints `9` before checking `3`!).
   *Fix:* Assume `isPrime = true` before the inner loop, flip it to `false` and `break` on the first divisor found, and print **only after** the inner loop finishes.

6. **Forgetting to reset `boolean isPrime = true;` inside the outer loop:**
   If declared once *outside* the outer loop, the first composite number sets it to `false` permanently, and zero subsequent primes are ever printed.

7. **Putting `continue` before the increment in a `while` loop:**
   Causes an infinite loop because jumping back to the condition skips `i++`. In `for` loops, `update` still runs after `continue`, making `for` safer here.

8. **Forgetting the trailing semicolon in `do { body } while (cond);` or adding an accidental semicolon in `for (init; cond; update);`:**
   Missing `;` after `do-while` is a compile error; adding `;` right after `for (init; cond; update)` silently turns the loop body empty!

---

## 8. Exam Notes

### Memorisation Checklist

- [ ] Entry-controlled loops: `for`, enhanced `for-each`, `while` (minimum `0` runs). Exit-controlled: `do-while` (minimum `1` run, trailing `;` required).
- [ ] `for` order: `init` (once) → `condition` → `body` → `update` → `condition`.
- [ ] Enhanced `for-each` gives no index, cannot mutate primitive elements, and cannot remove safely during iteration.
- [ ] `break` exits innermost loop; `continue` skips current iteration (`for` still runs `update`); labeled `break outer;` exits outer nested loops.
- [ ] `1`, `0`, and negative integers are **not prime** (by Fundamental Theorem of Arithmetic, `1` would break unique prime factorization). `2` is the smallest and only even prime.
- [ ] Proof that checking $2 \le d \le \sqrt{n}$ suffices: if $n = ab$ with $a > \sqrt{n}$ and $b > \sqrt{n}$, then $ab > n$, contradiction.
- [ ] Every prime $p > 3$ has form $6k \pm 1$ (since $6k, 6k+2, 6k+4$ are divisible by `2`, and $6k+3$ by `3`), though the converse is false (`25`, `35`).
- [ ] Use **`i <= n / i`** (not `i * i <= n` and not `i < n / i`!) to avoid both overflow (`46341 * 46341` in `int`) and missing prime squares (`4, 9, 25, 49`).
- [ ] Use **`long num`** in `for (long num = Math.max(2, start); num <= end; num++)` to avoid wrap-around when `end == Integer.MAX_VALUE`.
- [ ] Sieve of Eratosthenes marks multiples starting at $p^2$; runs in **$O(N \log \log N)$** time and **$O(N)$** space.

### Likely Exam Questions & Crisp Short Answers

*(Representative practice questions derived from syllabus concepts; not drawn from real past papers.)*

1. **Q: Differentiate between `while` and `do-while` loops.**
   **A:** `while` is entry-controlled: it checks the condition before executing the body, so the body may execute **0 times**. `do-while` is exit-controlled: it executes the body first and checks the condition afterward (with a mandatory trailing semicolon `;`), guaranteeing **at least 1 execution**.

2. **Q: Why is `1` neither prime nor composite?**
   **A:** A prime is an integer $n \ge 2$ with only two positive divisors (`1` and itself). Including `1` as prime would violate the Fundamental Theorem of Arithmetic (unique prime factorization), since any integer could be factored with arbitrarily many `1`s (e.g., $6 = 2 \cdot 3 = 1 \cdot 2 \cdot 3$).

3. **Q: Prove why checking divisors up to $\sqrt{n}$ is sufficient to test whether $n \ge 2$ is prime.**
   **A:** Suppose $n$ is composite, so $n = a \cdot b$ with integers $a, b \ge 2$. If both $a > \sqrt{n}$ and $b > \sqrt{n}$, multiplying yields $ab > n$, contradicting $ab = n$. Thus at least one divisor satisfies $2 \le d \le \sqrt{n}$.

4. **Q: Why is `for (int i = 2; i <= n / i; i++)` safer than `for (int i = 2; i * i <= n; i++)`?**
   **A:** For large `int` values such as `n = 2147483647` (`Integer.MAX_VALUE`), `i = 46341` overflows `i * i` in 32-bit `int` to `-2147479015`, keeping the loop condition falsely `true`. Writing `i <= n / i` never overflows and avoids `Math.sqrt` floating-point rounding.

5. **Q: What bug occurs if you write `i < n / i` instead of `i <= n / i`?**
   **A:** Squares of primes (`4`, `9`, `25`, `49`, and larger squares $p^2$) are falsely reported as prime because their only proper divisor equals $\sqrt{n}$ exactly.

6. **Q: Explain the $6k \pm 1$ primality optimization. Is every number of the form $6k \pm 1$ prime?**
   **A:** Modulo `6`, integers of the form $6k$, $6k+2$, and $6k+4$ are divisible by `2`, and $6k+3$ is divisible by `3`. Hence every prime $p > 3$ must be $6k+1$ or $6k+5 \equiv 6(k+1)-1$. The converse is **false** — for example, $25 = 6(4)+1$ and $35 = 6(6)-1$ are composite.

7. **Q: In the Sieve of Eratosthenes, why does marking multiples of prime `p` start at `p * p` rather than `2 * p`?**
   **A:** Every smaller multiple $k \cdot p$ with $2 \le k < p$ has a prime factor smaller than `p`, so it was already crossed out when that smaller prime was processed.

8. **Q: Compare the time and space complexity of trial division up to $\sqrt{n}$ vs the Sieve of Eratosthenes for finding all primes in `[2, N]`.**
   **A:** Trial division takes $O(N\sqrt{N})$ time and $O(1)$ extra space. The Sieve of Eratosthenes takes $O(N \log \log N)$ time (much faster for large `N`) at the cost of $O(N)$ extra memory.

9. **Q: What happens if you run `for (int num = 2147483640; num <= 2147483647; num++)` in Java?**
   **A:** It becomes an **infinite loop**. After `num` equals `2147483647` (`Integer.MAX_VALUE`), `num++` wraps around to `-2147483648`, which remains `<= 2147483647`. Using `long num` fixes the bug.
