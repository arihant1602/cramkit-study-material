---
title: "Digit Analysis and Parity Check"
summary: "Covers Java conditional branching, switch expressions, integer division and modulo arithmetic with negative numbers, digit extraction patterns, bitwise vs modulo parity checks, and Indicative Experiment 1b."
---

> [!NOTE]
> **Lab Syllabus Mapping:** This module corresponds to **Indicative Experiment 1** of **BACSE102 — Problem Solving using Java** (`L = 0, T = 0, P = 4, C = 2`, lab-only course). This topic covers the branching, integer arithmetic, digit-manipulation, and parity concepts needed for **Experiment 1b (Three-Digit Number Analysis: Sum of Digits and Parity Check)**.

---

## 1. Intuition: Making Decisions and Peeling Base-10 Digits

Before looking at syntax, build two clean mental models:

- **Conditional branching** is a railway junction: an incoming value is tested against a boolean question (`true` or `false`), and execution takes exactly one track.
- **Digit extraction** is peeling an onion from right to left in base 10:
  - Taking **`n % 10`** gives the **rightmost digit** (the peel currently on the outside).
  - Taking **`n / 10`** **strips off** that rightmost digit (shrinking the onion by one place value).
- **Parity checking** asks whether a number pairs up evenly by 2 — equivalently, whether its **least significant bit (LSB)** in binary is `0` (even) or `1` (odd).

---

## 2. Conditional Branching in Java

Java enforces **strict boolean typing**: every condition inside `if`, `while`, `do-while`, `for`, or the ternary operator `?:` **must** have type `boolean`. Unlike C or C++, integers such as `if (1)` or `if (n % 2)` cause a **compile-time error** in Java.

### `if`, `if-else`, and the `if-else if-else` Ladder

```mermaid
flowchart TD
    Start["Start: read score"] --> C1{"score >= 90?"}
    C1 -- "true" --> G1["Grade A"]
    C1 -- "false" --> C2{"score >= 75?"}
    C2 -- "true" --> G2["Grade B"]
    C2 -- "false" --> C3{"score >= 50?"}
    C3 -- "true" --> G3["Grade C"]
    C3 -- "false" --> G4["Grade F"]
    G1 --> End["Done"]
    G2 --> End
    G3 --> End
    G4 --> End
```

- Conditions are tested strictly **top to bottom**.
- The **first** branch whose condition evaluates to `true` executes; all remaining `else if` and `else` branches are skipped (mutual exclusion).
- The final `else` branch acts as a catch-all when every prior condition is `false`.

### Nested `if` and the Dangling-`else` Rule

If braces `{}` are omitted, an `else` always pairs with the **nearest preceding unmatched `if`**, regardless of visual indentation:

```java
int a = 5, b = 10;
if (a > 10)
    if (b > 5)
        System.out.println("Inner true");
else // Binds to "if (b > 5)", NOT "if (a > 10)"!
    System.out.println("Inner false");
```

Because `a > 10` is `false`, nothing is printed at all — even though the indentation tricks the eye! **Always use curly braces `{}`**, even for single-line branches.

### The Ternary Conditional Operator (`?:`)

Syntax:

```text
condition ? expressionIfTrue : expressionIfFalse
```

- Evaluates `condition` first.
- If `true`, evaluates **only** `expressionIfTrue` (short-circuiting the other branch).
- If `false`, evaluates **only** `expressionIfFalse`.
- Returns a value, so it can appear directly inside assignments, `return` statements, or method calls:

```java
String parity = (sum % 2 == 0) ? "Even" : "Odd";
```

Use the ternary operator for short, crystal-clear choices. Avoid deeply nested ternaries (`a ? b ? c : d : e ? f : g`), which hurt readability and hide precedence bugs; prefer an `if-else if-else` ladder instead.

### Classic `switch` Statement vs Enhanced `switch` Expression

**Allowed selector types in `switch`:**
- `byte`, `short`, `char`, `int` (and their wrapper classes `Byte`, `Short`, `Character`, `Integer`)
- `enum` types
- `String` (since Java 7)
- Pattern-matching types (standardized in Java 21, beyond Module 1 scope)

**Forbidden selector types:** `long`, `float`, `double`, and `boolean` (none of these compile in `switch`).

#### Classic `switch` Statement (Fall-Through Semantics)

Without `break`, execution **falls through** into subsequent `case` blocks until it hits a `break`, `return`, or the closing brace `}`. This is occasionally useful for grouping cases (like weekdays `1`–`5`), and a notorious bug when forgotten accidentally.

#### Enhanced `switch` Expression (Standardized in Java 14)

- Uses **arrow labels (`->`)**: **no fall-through**, no `break` needed.
- Supports **multiple comma-separated constants** in one label: `case 1, 2, 3, 4, 5 ->`.
- Can **return a value** directly (making the entire `switch` an expression).
- If a branch needs multiple statements, wrap them in a curly-brace block `{}` and return the value using the contextual keyword **`yield`**.
- When used as an expression (assigning its result), cases **must be exhaustive** (usually via a `default` arm).

#### Runnable Comparison (`SwitchDemo.java`, Verified on JDK 25)

```java
public class SwitchDemo {
    public static void main(String[] args) {
        int day = 6;

        // Classic switch statement
        String classicType;
        switch (day) {
            case 1:
            case 2:
            case 3:
            case 4:
            case 5:
                classicType = "Weekday";
                break;
            case 6:
            case 7:
                classicType = "Weekend";
                break;
            default:
                classicType = "Invalid day";
                break;
        }

        // Enhanced switch expression (Java 14+)
        String enhancedType = switch (day) {
            case 1, 2, 3, 4, 5 -> "Weekday";
            case 6, 7 -> {
                System.out.println("Relax, it is day " + day);
                yield "Weekend";
            }
            default -> "Invalid day";
        };

        System.out.println("Classic: " + classicType);
        System.out.println("Enhanced: " + enhancedType);
    }
}
```

**Output:**

```text
Relax, it is day 6
Classic: Weekend
Enhanced: Weekend
```

### Branching Constructs Comparison Table

| Construct | Best Used For | Evaluates To | Fall-Through Risk? | Range Conditions (`<`, `>=`)? |
| --- | --- | --- | --- | --- |
| `if-else if-else` | Arbitrary boolean expressions, ranges, compound conditions | Statement (no value) | No | Yes |
| Ternary `?:` | Simple two-way value selection | Expression (returns a value) | No | Yes |
| Classic `switch` | Equality matching on discrete constants (`int`, `char`, `String`, `enum`) | Statement (no value) | **Yes** (if `break` omitted) | No (constants only) |
| Enhanced `switch` (`->`) | Clean discrete matching returning a value or side effect | Statement or Expression | No | No (constants only) |

---

## 3. Integer Division (`/`) and Modulo (`%`) Arithmetic

### Formal Definition in Java (Truncation Toward Zero)

For any two integers $a$ and $b$ with $b \ne 0$, Java defines integer division `a / b` as the mathematical quotient $\frac{a}{b}$ **truncated toward zero** (dropping any fractional part, *not* rounding toward $-\infty$!).

The remainder (modulo) operator `a % b` is uniquely determined by the fundamental division identity:

$$a = (a / b) \times b + (a \% b)$$

Equivalently:

$$a \% b = a - (a / b) \times b$$

**Crucial Sign Rule:** In Java, the sign of a nonzero remainder `a % b` **always matches the sign of the dividend `a` (the left operand)**. The sign of the divisor `b` does not change the sign of the remainder.

### Complete 4-Case Sign Table (Java vs Python Floor Modulo)

Unlike Java (which truncates toward zero), Python uses **floor division** (rounds toward $-\infty$), so Python's `%` takes the sign of the divisor `b`. Never mix them up! (In Java 8+, `Math.floorDiv(a, b)` and `Math.floorMod(a, b)` match Python's behavior.)

| `a` | `b` | Java `a / b` | Java `a % b` | Identity `(a/b)*b + (a%b)` | `Math.floorDiv(a, b)` | `Math.floorMod(a, b)` |
| --- | --- | --- | --- | --- | --- | --- |
| `7` | `3` | `2` | `1` | $2(3) + 1 = 7$ | `2` | `1` |
| `-7` | `3` | `-2` | **`-1`** | $(-2)(3) + (-1) = -7$ | `-3` | `2` |
| `7` | `-3` | `-2` | **`1`** | $(-2)(-3) + 1 = 7$ | `-3` | `-2` |
| `-7` | `-3` | `2` | **`-1`** | $2(-3) + (-1) = -7$ | `2` | `-1` |

*(All four rows verified directly on JDK 25.)*

### Division by Zero and Overflow Edge Cases

| Expression | Result in Java | Explanation |
| --- | --- | --- |
| `5 / 0` or `5 % 0` | Throws `ArithmeticException: / by zero` | Integer division or remainder by zero is illegal at runtime. |
| `1.0 / 0.0` | `Infinity` | IEEE 754 floating-point division does not throw. |
| `-1.0 / 0.0` | `-Infinity` | Signed negative infinity in IEEE 754. |
| `0.0 / 0.0` | `NaN` | "Not a Number" (note `NaN == NaN` is `false`; test with `Double.isNaN(x)`). |
| `Integer.MIN_VALUE / -1` | **`-2147483648`** (`Integer.MIN_VALUE`) | Mathematical answer $+2{,}147{,}483{,}648$ exceeds `Integer.MAX_VALUE` ($2{,}147{,}483{,}647$) and silently wraps around! |
| `Math.abs(Integer.MIN_VALUE)` | **`-2147483648`** (still negative!) | Same two's-complement asymmetry! Cast to `long` first: `Math.abs((long) x)`. |

---

## 4. Digit Extraction, Sum, Counting, and Reversal Patterns

### Mathematical Base-10 Proof for a Three-Digit Integer

Every positive three-digit integer $n \in [100, 999]$ has a unique positional decimal expansion:

$$n = 100h + 10t + u$$

where $h \in \{1, 2, 3, 4, 5, 6, 7, 8, 9\}$ (hundreds digit), $t \in \{0, 1, 2, 3, 4, 5, 6, 7, 8, 9\}$ (tens digit), and $u \in \{0, 1, 2, 3, 4, 5, 6, 7, 8, 9\}$ (units digit).

Using integer division (truncating toward zero) and modulo:

1. **Units digit:**
   $$n \% 10 = (100h + 10t + u) \% 10 = 10(10h + t) + u \pmod{10} = u$$
   because $0 \le u \le 9$.
2. **Tens digit:**
   First shift right by one decimal place:
   $$n / 10 = \left\lfloor \frac{100h + 10t + u}{10} \right\rfloor = \left\lfloor 10h + t + \frac{u}{10} \right\rfloor = 10h + t$$
   since $0 \le \frac{u}{10} \le 0.9 < 1$. Then take `% 10`:
   $$(n / 10) \% 10 = (10h + t) \% 10 = t$$
3. **Hundreds digit:**
   $$n / 100 = \left\lfloor \frac{100h + 10t + u}{100} \right\rfloor = \left\lfloor h + \frac{10t + u}{100} \right\rfloor = h$$
   since $0 \le 10t + u \le 99$, so $0 \le \frac{10t + u}{100} \le 0.99 < 1$.

Notice an alternative equivalent formula for the tens digit: `(n % 100) / 10` (first drop the hundreds digit to get `10t + u`, then integer-divide by `10` to get `t`). Both run in $O(1)$ time and yield the exact same digit for every $n \in [100, 999]$.

### Worked Example 1 — Digit Extraction Trace for `n = 472`

| Step | Expression | Exact Arithmetic | Result |
| --- | --- | --- | --- |
| Hundreds | `472 / 100` | $\lfloor 4.72 \rfloor$ | `4` |
| Tens (Method A) | `(472 / 10) % 10` | `47 % 10` | `7` |
| Tens (Method B) | `(472 % 100) / 10` | `72 / 10` | `7` |
| Units | `472 % 10` | $472 - 47 \times 10$ | `2` |
| Sum | `4 + 7 + 2` | — | `13` |
| Parity | `13 % 2 == 0` | `1 == 0` → `false` | `Odd` |

### General `while`-Loop Pattern (Any Number of Digits)

Fixed formulas (`n / 100`, `(n / 10) % 10`, `n % 10`) work only for three digits. To analyze integers of **any length** (counting digits, summing digits, reversing a number), peel digits one at a time in a loop:

```java
import java.util.Scanner;

public class AnyDigitSum {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        long n = Math.abs(sc.nextLong());

        int sum = 0;
        long reversed = 0;
        int count = (n == 0) ? 1 : 0;
        long temp = n;

        while (temp > 0) {
            int digit = (int) (temp % 10);
            sum += digit;
            reversed = reversed * 10 + digit;
            count++;
            temp /= 10;
        }

        System.out.println("Digits count: " + count);
        System.out.println("Sum of digits: " + sum);
        System.out.println("Reversed: " + reversed);
        System.out.println("Parity of sum: " + (sum % 2 == 0 ? "Even" : "Odd"));
        sc.close();
    }
}
```

**Trace for `n = 90420`:**

| Iteration | `temp` (start) | `digit = temp % 10` | `sum` | `reversed` | `count` | `temp /= 10` (end) |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | `90420` | `0` | `0` | `0` | `1` | `9042` |
| 2 | `9042` | `2` | `2` | `2` | `2` | `904` |
| 3 | `904` | `4` | `6` | `24` | `3` | `90` |
| 4 | `90` | `0` | `6` | `240` | `4` | `9` |
| 5 | `9` | `9` | `15` | `2409` | `5` | `0` (loop ends) |

**Verified Output (`90420`):**

```text
Digits count: 5
Sum of digits: 15
Reversed: 2409
Parity of sum: Odd
```

*(Note two subtle points: trailing zeros in `90420` disappear when reversed numerically to `2409`, and `n = 0` needs the special case `count = 1` because `while (temp > 0)` runs 0 times!)* Also, reversing a large `int` like `1999999999` can overflow `int`; using `long` reduces that risk, and checking `Long.MIN_VALUE` matters because `Math.abs(Long.MIN_VALUE)` still remains negative.

- **Time Complexity:** $O(\log_{10} |n|)$ (one iteration per base-10 digit; at most 19 iterations for a 64-bit `long`).
- **Space Complexity:** $O(1)$.

### Classic Companion Variations: Palindrome and Armstrong Number

Two frequent lab variations reuse the exact same `while` loop (`digit = temp % 10; temp /= 10;`):
- **Palindrome check:** Reverse `num` into `rev`, then compare `num == rev` (for example, `12321` reverses to `12321` → `true`). Always copy `num` into `temp` first so you do not destroy the original number before comparing!
- **3-digit Armstrong (narcissistic) check:** Sum the cubes of the digits and compare against `num` (for example, $153 = 1^3 + 5^3 + 3^3 = 1 + 125 + 27 = 153$ → `true`).

---

## 5. Parity Checking: Modulo (`% 2`) vs Bitwise AND (`& 1`)

### Formal Definition

An integer $n \in \mathbb{Z}$ is:
- **Even** if and only if there exists an integer $k$ such that $n = 2k$.
- **Odd** if and only if there exists an integer $k$ such that $n = 2k + 1$.

Notice that `0` is **even** because $0 = 2 \times 0$. Negative integers follow the exact same rule: `-4` is even ($2 \times (-2)$), and `-7` is odd ($2 \times (-4) + 1$).

### The Classic `n % 2 == 1` Negative-Number Bug

Because Java's `%` keeps the sign of the dividend:

$$-7 \% 2 = -1 \ne 1$$

If a program tests `if (n % 2 == 1)` to detect odd numbers, it classifies `-7` as **even**! That is a classic silent bug.

- **Safe modulo tests:**
  - Even: `n % 2 == 0`
  - Odd: `n % 2 != 0`

### Why Bitwise `(n & 1) == 0` Works for ALL Integers (Including Negatives)

In two's-complement binary, every bit position $k \ge 1$ has weight $2^k$ (or $-2^{w-1}$ for the sign bit), all of which are **even** multiples of 2. Only bit position `0` (the least significant bit, LSB) has weight $2^0 = 1$, which is **odd**.

Masking with `1` (`00000001`$_2$) zeroes every bit except the LSB:
- Positive even `4`: `00000100 & 00000001 = 00000000` (`0`)
- Positive odd `7`: `00000111 & 00000001 = 00000001` (`1`)
- Zero `0`: `00000000 & 00000001 = 00000000` (`0`)
- Negative even `-4`: `11111100 & 00000001 = 00000000` (`0`)
- Negative odd `-7`: `11111001 & 00000001 = 00000001` (`1`)

Even for negative odd numbers, `(n & 1)` evaluates strictly to **`1`**, never `-1`!

> [!CAUTION]
> **Operator precedence trap:** `==` has **higher precedence** than bitwise `&`! Writing `if (n & 1 == 0)` fails to compile because Java parses it as `n & (1 == 0)` (`int & boolean`). Always wrap in parentheses: **`if ((n & 1) == 0)`**.

### Complete Parity Expression Truth Table (Verified on JDK 25)

| `n` | True Parity | `n % 2` | `n % 2 == 0` | `n % 2 == 1` (BUGGY!) | `n % 2 != 0` | `(n & 1) == 0` | `(n & 1) == 1` |
| --- | --- | --- | --- | --- | --- | --- | --- |
| `4` | Even | `0` | `true` | `false` | `false` | `true` | `false` |
| `7` | Odd | `1` | `false` | `true` | `true` | `false` | `true` |
| `0` | Even | `0` | `true` | `false` | `false` | `true` | `false` |
| `-4` | Even | `0` | `true` | `false` | `false` | `true` | `false` |
| `-7` | Odd | **`-1`** | `false` | **`false` (WRONG)** | `true` | `false` | `true` |

**Performance note:** Modern HotSpot JIT compilers automatically optimize `n % 2 == 0` into a bitwise LSB test in native machine code, so there is no speed penalty for writing the clearer `n % 2 == 0` expression. Choose whichever matches clarity and team conventions, and know both for exams.

---

## 6. Indicative Experiment 1b: Three-Digit Number Analysis

### Problem Summary

Alex wants a Java program for his class on number properties that:
1. Takes a **three-digit integer** as input.
2. Computes the **sum of its digits**.
3. Determines whether that sum is **even** or **odd**.

> [!WARNING]
> **Ambiguities in the syllabus statement (`BACSE102.txt`):**
> 1. **Negative three-digit numbers (`-999` to `-100`):** The prompt does not state whether negative three-digit numbers should be rejected or analyzed using their absolute value. The primary solution below validates **positive** three-digit integers (`100` to `999`), which is the common school-level definition. Right after it, a signed variant shows how to accept `-999` to `-100` safely using `Math.abs((long) number)`.
> 2. **Leading-zero inputs (such as `007`):** `Scanner.nextInt()` parses tokens mathematically, so `007` becomes integer `7` (one digit) and fails the `100..999` check. If you must preserve exact typed length, read as a `String` and check length `3` plus `Character.isDigit`.
> 3. **Exact output format and invalid-input message:** The syllabus does not prescribe exact print wording; adapt the printed strings if an automated lab portal checks exact formatting.

### Program Flow

```mermaid
flowchart TD
    In["Read token from Scanner"] --> IntChk{"sc.hasNextInt()?"}
    IntChk -- "false" --> Err1["Print non-integer error & exit"]
    IntChk -- "true" --> Range{"100 <= number <= 999?"}
    Range -- "false" --> Err2["Print 3-digit range error & exit"]
    Range -- "true" --> Ext["Extract hundreds, tens, units"]
    Ext --> Sum["sum = hundreds + tens + units"]
    Sum --> Par{"sum % 2 == 0?"}
    Par -- "true" --> Even["parity = Even"]
    Par -- "false" --> Odd["parity = Odd"]
    Even --> Out["Print digits, sum, parity"]
    Odd --> Out
```

### Complete Runnable Solution (`ThreeDigitAnalysis.java`)

```java
import java.util.Scanner;

public class ThreeDigitAnalysis {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);

        if (!sc.hasNextInt()) {
            System.out.println("Invalid input: please enter an integer.");
            sc.close();
            return;
        }

        int number = sc.nextInt();

        // Validate that the input is a positive three-digit integer (100 to 999)
        if (number < 100 || number > 999) {
            System.out.println("Invalid input: please enter a three-digit number (100 to 999).");
            sc.close();
            return;
        }

        // Extract individual digits using integer division and modulo
        int hundreds = number / 100;
        int tens = (number / 10) % 10;
        int units = number % 10;

        // Compute the sum of digits
        int sum = hundreds + tens + units;

        // Check parity safely using modulo 2
        String parity = (sum % 2 == 0) ? "Even" : "Odd";

        System.out.println("Digits: " + hundreds + ", " + tens + ", " + units);
        System.out.println("Sum of digits: " + sum);
        System.out.println("Parity: " + parity);

        sc.close();
    }
}
```

### Line-by-Line Walkthrough

| Statement | Purpose |
| --- | --- |
| `if (!sc.hasNextInt())` | Guards against non-integer input (like `"abc"`) or values outside 32-bit `int` range before calling `nextInt()`, preventing an uncaught `InputMismatchException`. |
| `int number = sc.nextInt();` | Reads the verified integer token. |
| `if (number < 100 \|\| number > 999)` | Enforces exact positive three-digit bounds `[100, 999]` (rejects 1-digit, 2-digit, 4-digit, zero, and negative inputs). |
| `int hundreds = number / 100;` | Drops the tens and units places via truncating integer division. |
| `int tens = (number / 10) % 10;` | Drops units (`number / 10`), then isolates the new rightmost digit (`% 10`). |
| `int units = number % 10;` | Directly isolates the rightmost (ones) digit. |
| `int sum = hundreds + tens + units;` | Adds all three digits (always lies between $1 + 0 + 0 = 1$ and $9 + 9 + 9 = 27$). |
| `String parity = (sum % 2 == 0) ? "Even" : "Odd";` | Uses the safe modulo test and a concise ternary expression to label parity. |
| `sc.close();` | Releases the `Scanner` on every return path before exiting. |

### Worked Test Cases (Compiled and Executed on JDK 25)

| Input | Intermediate Calculation | Exact Actual Output |
| --- | --- | --- |
| `472` | `hundreds=4`, `tens=7`, `units=2`, `sum=13`, `13 % 2 = 1` | `Digits: 4, 7, 2` / `Sum of digits: 13` / `Parity: Odd` |
| `246` | `hundreds=2`, `tens=4`, `units=6`, `sum=12`, `12 % 2 = 0` | `Digits: 2, 4, 6` / `Sum of digits: 12` / `Parity: Even` |
| `100` | `hundreds=1`, `tens=0`, `units=0`, `sum=1`, `1 % 2 = 1` (minimum valid) | `Digits: 1, 0, 0` / `Sum of digits: 1` / `Parity: Odd` |
| `999` | `hundreds=9`, `tens=9`, `units=9`, `sum=27`, `27 % 2 = 1` (maximum valid) | `Digits: 9, 9, 9` / `Sum of digits: 27` / `Parity: Odd` |
| `99` | Fails `number < 100` | `Invalid input: please enter a three-digit number (100 to 999).` |
| `1000` | Fails `number > 999` | `Invalid input: please enter a three-digit number (100 to 999).` |
| `-345` | Fails `number < 100` (positive-only validation) | `Invalid input: please enter a three-digit number (100 to 999).` |
| `007` | Parsed as `7`; fails `number < 100` | `Invalid input: please enter a three-digit number (100 to 999).` |
| `abc` | Fails `sc.hasNextInt()` | `Invalid input: please enter an integer.` |

### Signed Three-Digit Variant (`ThreeDigitSigned.java`)

If negative three-digit numbers (`-999` to `-100`) should also be accepted by summing the magnitudes of their digits, cast to `long` before `Math.abs` (so even `-2147483648` cannot overflow back to negative!):

```java
import java.util.Scanner;

public class ThreeDigitSigned {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        if (!sc.hasNextInt()) {
            System.out.println("Invalid input: please enter an integer.");
            sc.close();
            return;
        }
        int number = sc.nextInt();
        long absNum = Math.abs((long) number); // cast to long avoids MIN_VALUE overflow

        if (absNum < 100 || absNum > 999) {
            System.out.println("Invalid input: enter a three-digit integer (-999 to -100 or 100 to 999).");
            sc.close();
            return;
        }

        int hundreds = (int) (absNum / 100);
        int tens = (int) ((absNum / 10) % 10);
        int units = (int) (absNum % 10);
        int sum = hundreds + tens + units;
        String parity = ((sum & 1) == 0) ? "Even" : "Odd";

        System.out.println("Sum of digits: " + sum);
        System.out.println("Parity: " + parity);
        sc.close();
    }
}
```

**Verified Test Output (`-345`):**

```text
Sum of digits: 12
Parity: Even
```

**Verified Test Output (`-2147483648`):**

```text
Invalid input: enter a three-digit integer (-999 to -100 or 100 to 999).
```

### Time and Space Complexity

- **Time Complexity:** $O(1)$ — fixed three-digit arithmetic (compared with $O(\log_{10} |n|)$ for the arbitrary-length `while`-loop version).
- **Space Complexity:** $O(1)$.

---

## 7. Common Mistakes and Misconceptions

1. **Using `n % 2 == 1` to check for odd numbers:**
   *Why it happens:* For positive numbers it works, so students assume `% 2` only returns `0` or `1`. For negative odd numbers like `-7`, Java returns `-1`.
   *Fix:* Always use `n % 2 != 0` (or `n % 2 == 0` for even), or `(n & 1) == 1`.

2. **Writing `n & 1 == 0` without parentheses:**
   *Why it happens:* Students assume bitwise `&` binds tighter than `==`, as in arithmetic. In Java, `==` has higher precedence than `&`, causing a compile error (`int & boolean`).
   *Fix:* Write `(n & 1) == 0`.

3. **Extracting the tens digit as `number / 10` without `% 10`:**
   *Why it happens:* For `472`, `472 / 10` gives `47` (both hundreds and tens), not `7`!
   *Fix:* Use `(number / 10) % 10` or `(number % 100) / 10`.

4. **Assuming Java `%` matches Python `%` on negative numbers:**
   *Why it happens:* Python rounds quotient toward $-\infty$ (`-7 % 3 == 2`), whereas Java truncates toward `0` (`-7 % 3 == -1`).
   *Fix:* Remember Java's remainder inherits the **dividend's** sign; use `Math.floorMod(a, b)` when you want Python-style non-negative modulo for positive `b`.

5. **Forgetting `break` in a classic `switch` statement:**
   *Why it happens:* Classic `switch` jumps to the matching `case` label and keeps executing downward until `break` or `}`.
   *Fix:* Either include `break` in every branch or use enhanced `switch` with arrow syntax (`->`).

6. **Using `if (number)` or `if (x = 5)` (C habits):**
   Java rejects non-boolean conditions at compile time. Always write explicit boolean comparisons (`number != 0`, `x == 5`).

7. **Forgetting that `Math.abs(Integer.MIN_VALUE)` stays negative:**
   Because $+2{,}147{,}483{,}648$ overflows 32-bit signed `int`, `Math.abs(-2147483648)` returns `-2147483648`. Cast to `long` first (`Math.abs((long) n)`).

8. **Skipping 3-digit range validation:**
   If a student enters `1234`, `1234 / 100` evaluates to `12` (not a single digit!), silently corrupting the digit sum. Always validate `100 <= n && n <= 999` (or `abs` equivalent).

---

## 8. Exam Notes

### Memorisation Checklist

- [ ] Java `if`, `while`, `for`, and `?:` require strict `boolean` expressions (`if (1)` is a compile error).
- [ ] Dangling `else` binds to the **nearest unmatched `if`**, regardless of indentation — always use `{}`.
- [ ] Classic `switch` allows `byte`, `short`, `char`, `int` (+ wrappers), `enum`, `String`; **forbids** `long`, `float`, `double`, `boolean`.
- [ ] Enhanced `switch` (`->`, Java 14+) eliminates fall-through, accepts comma-separated labels, and uses `yield` inside block expressions.
- [ ] Java `/` truncates **toward zero**; always satisfies `a == (a / b) * b + (a % b)`.
- [ ] Sign of `a % b` matches the sign of **`a` (dividend)**: `-7 % 3 = -1`, `7 % -3 = 1`, `-7 % -3 = -1`.
- [ ] 3-digit extraction for `n` in `[100, 999]`: `hundreds = n / 100`, `tens = (n / 10) % 10`, `units = n % 10`.
- [ ] General digit loop: `digit = temp % 10; sum += digit; rev = rev * 10 + digit; temp /= 10;` ($O(\log_{10} |n|)$).
- [ ] Safe parity checks: `n % 2 == 0` / `n % 2 != 0`, or `(n & 1) == 0` / `(n & 1) == 1` (never `n % 2 == 1`!).
- [ ] Precedence trap: `(n & 1) == 0` needs parentheses because `==` binds tighter than `&`.

### Likely Exam Questions & Crisp Short Answers

*(Representative practice questions derived from syllabus concepts; not drawn from real past papers.)*

1. **Q: What are the values of `-7 / 3`, `-7 % 3`, `7 % -3`, and `-7 % -3` in Java?**
   **A:** `-2`, `-1`, `1`, and `-1`. Java truncates integer division toward zero, and the remainder `%` always takes the sign of the dividend (left operand), preserving `a == (a / b) * b + (a % b)`.

2. **Q: Why does `n % 2 == 1` fail as an odd-number test in Java? Give two correct alternatives.**
   **A:** For negative odd integers such as `n = -7`, `-7 % 2` evaluates to `-1`, not `1`, so `n % 2 == 1` returns `false`. Correct alternatives are `n % 2 != 0` and `(n & 1) == 1`.

3. **Q: Why does `if (n & 1 == 0)` fail to compile in Java?**
   **A:** The equality operator `==` has higher precedence than bitwise AND `&`, so Java parses it as `n & (1 == 0)`, attempting a bitwise AND between `int` and `boolean`. Parentheses fix it: `if ((n & 1) == 0)`.

4. **Q: Which primitive types cannot be used in a Java `switch` selector?**
   **A:** `long`, `float`, `double`, and `boolean`. Allowed primitives are `byte`, `short`, `char`, and `int` (plus their wrappers, `enum`, and `String`).

5. **Q: How does an enhanced `switch` expression differ from a classic `switch` statement?**
   **A:** Arrow syntax (`->`) prevents accidental fall-through (no `break` required), allows multiple comma-separated case labels, can evaluate directly to a value (requiring exhaustiveness), and uses `yield` to return a value from a multi-statement block arm.

6. **Q: What happens when you evaluate `1.0 / 0.0`, `0.0 / 0.0`, and `1 / 0` in Java?**
   **A:** `1.0 / 0.0` evaluates to `Infinity`, `0.0 / 0.0` evaluates to `NaN` (IEEE 754 rules), and integer `1 / 0` throws `ArithmeticException: / by zero`.

7. **Q: For a valid three-digit integer `n`, prove that `(n / 10) % 10` yields the tens digit.**
   **A:** Write $n = 100h + 10t + u$ with $0 \le t, u \le 9$. Dividing by $10$ truncates $\frac{u}{10} < 1$, giving $n / 10 = 10h + t$. Taking `% 10` discards the multiple $10h$ and leaves $t$ since $0 \le t \le 9$.

8. **Q: Why does `Math.abs(Integer.MIN_VALUE)` return a negative number?**
   **A:** `Integer.MIN_VALUE` is $-2^{31} = -2{,}147{,}483{,}648$, while `Integer.MAX_VALUE` is $2^{31} - 1 = 2{,}147{,}483{,}647$. Its positive magnitude overflows 32-bit signed `int` and wraps back to `-2147483648`. Casting to `long` before calling `Math.abs` avoids the overflow.
