---
title: "Built-In and Multi-Catch Exceptions"
summary: "Covers the Throwable hierarchy, checked vs unchecked exceptions, try-catch-finally mechanics, throw vs throws, multi-catch rules, try-with-resources with suppressed exceptions, and Indicative Experiment 6a."
---

> [!NOTE]
> **Lab Syllabus Mapping:** This module covers **Indicative Experiments 6 and 7** of **BACSE102 — Problem Solving using Java** (`L = 0, T = 0, P = 4, C = 2`). This topic covers built-in exceptions and multi-catch handling for **Experiment 6a (Validating Student Grade Input)**.

---

## 1. Intuition: Controlled Detours Instead of Program Crashes

Without exception handling, one bad input (`"abc"` instead of `85`) or a missing file crashes the entire application abruptly.

Exceptions separate **happy-path logic** (inside `try`) from **recovery logic** (inside `catch`) and **cleanup logic** (inside `finally` or `try-with-resources`), letting programs fail gracefully with clear messages.

---

## 2. The `Throwable` Hierarchy (Checked vs Unchecked)

```mermaid
flowchart TD
    T["java.lang.Throwable"]
    E["Error (unchecked, fatal JVM issues)"]
    EX["Exception"]
    CE["Checked Exceptions (IOException, SQLException)"]
    RE["RuntimeException (unchecked logic bugs)"]
    IAE["IllegalArgumentException"]
    NFE["NumberFormatException"]
    T --> E
    T --> EX
    EX --> CE
    EX --> RE
    RE --> IAE
    IAE --> NFE
```

### Checked vs Unchecked Comparison

| Category | Parent Class | Compiler Enforced? | Examples |
| --- | --- | --- | --- |
| **Error** | `Error` | No (unchecked) | `OutOfMemoryError`, `StackOverflowError` |
| **Checked Exception** | `Exception` (excluding `RuntimeException`) | **Yes** (`try-catch` or `throws`) | `IOException`, `FileNotFoundException`, `SQLException` |
| **Unchecked Exception** | `RuntimeException` | No (unchecked) | `NullPointerException`, `ArithmeticException`, `IllegalArgumentException`, `NumberFormatException` |

- **Notice the inheritance line in the diagram above!**
  - `NumberFormatException` **is a subclass of `IllegalArgumentException`**.
  - That single fact creates a major compile-time trap in Experiment 6a (detailed in Section 6!).

---

## 3. `try`, `catch`, `finally`, `throw`, and `throws`

### Control-Flow & Ordering Rules

- **Catch order matters:** Always catch **more specific subclasses before parent classes**. Putting `catch (Exception e)` before `catch (NumberFormatException e)` triggers a compile error (`exception already been caught`).

- **`finally` almost always runs:** Executes whether an exception occurred, was caught, or not — **even after a `return` inside `try`**.
  - Only bypassed by `System.exit(code)`, a hard JVM crash/power loss, or an infinite loop inside `try`.

- **The `finally` return trap (verified on JDK 25):**
  - A `return` inside `finally` **silently overrides** any `return` (or thrown exception!) from `try` or `catch` — never write `return` inside `finally` in real code!

### `throw` vs `throws`

| Keyword | Placement | Purpose | Count |
| --- | --- | --- | --- |
| `throw` | Inside method body | Actually throws **one** exception instance (`throw new IllegalArgumentException("msg");`) | Single object |
| `throws` | Method signature | Declares checked exceptions delegated to caller (`void read() throws IOException`) | Comma-separated list |

### Call-Stack Unwinding

- When an exception is thrown inside `methodC()`, the JVM checks `methodC` for a matching `catch`.

- If none exists, it pops frames (`methodC` → `methodB` → `methodA` → `main`).

- If even `main` does not catch it, the thread terminates and prints the stack trace to `System.err`.

---

## 4. Multi-Catch (`catch (A | B e)`) Rules (Java 7+)

Multi-catch collapses duplicate recovery handlers into one clean block:

```java
try {
    int[] arr = {1, 2};
    System.out.println(arr[5]);
} catch (ArithmeticException | ArrayIndexOutOfBoundsException e) {
    System.out.println("Multi-catch caught: " + e.getClass().getSimpleName());
}
```

### Two Strict Rules

- **Disjoint types only:** Alternatives separated by `|` **cannot** share a parent–child relationship (compile error otherwise!).

- **Implicitly `final` parameter:** Inside a multi-catch block, `e` **cannot** be reassigned (`e = new ArithmeticException();` fails to compile).

---

## 5. `try-with-resources`, Exception Chaining, and Best Practices

### `try-with-resources` (`AutoCloseable`, Java 7+)

- Any resource declared in `try (Res r1 = open(); Res r2 = open())` must implement `java.lang.AutoCloseable` (or `java.io.Closeable`).

- **Guaranteed reverse close order:** `r2.close()` runs **before** `r1.close()`, before any `catch` or `finally`.

- **Suppressed exceptions:** If both the `try` body **and** `close()` throw, the body's exception remains the **primary** exception; `close()` exceptions attach automatically and can be inspected via `e.getSuppressed()`.

### Verified Mechanics Demo (`ExceptionMechanicsDemo.java`, JDK 25)

```java
public class ExceptionMechanicsDemo {
    static int finallyTrap() {
        try {
            return 10;
        } finally {
            return 30; // overrides try's return!
        }
    }

    static class DemoResource implements AutoCloseable {
        private final String name;

        DemoResource(String name) {
            this.name = name;
            System.out.println("Opened " + name);
        }

        void fail() {
            throw new IllegalStateException("Work failed in " + name);
        }

        @Override
        public void close() {
            System.out.println("Closed " + name);
            throw new RuntimeException("Close failed in " + name);
        }
    }

    public static void main(String[] args) {
        System.out.println("finallyTrap() = " + finallyTrap());

        // True disjoint multi-catch
        try {
            int[] arr = {1, 2};
            System.out.println(arr[5]);
        } catch (ArithmeticException | ArrayIndexOutOfBoundsException e) {
            System.out.println("Multi-catch caught: " + e.getClass().getSimpleName());
        }

        // Suppressed exception in try-with-resources
        try (DemoResource r1 = new DemoResource("R1");
             DemoResource r2 = new DemoResource("R2")) {
            r2.fail();
        } catch (RuntimeException e) {
            System.out.println("Primary: " + e.getMessage());
            for (Throwable sup : e.getSuppressed()) {
                System.out.println("Suppressed: " + sup.getMessage());
            }
        }
    }
}
```

**Verified Output:**

```text
finallyTrap() = 30
Multi-catch caught: ArrayIndexOutOfBoundsException
Opened R1
Opened R2
Closed R2
Closed R1
Primary: Work failed in R2
Suppressed: Close failed in R2
Suppressed: Close failed in R1
```

### Exception Chaining & Anti-Patterns

- **Preserve root cause when wrapping:** `throw new AppException("Config failed", e);` (keeps original stack trace via `getCause()`).

- **Avoid empty catch blocks:** `catch (Exception e) {}` silently hides failures.

- **Avoid catching broad `Throwable`:** Intercepts fatal JVM errors like `OutOfMemoryError`.

---

## 6. Indicative Experiment 6a: Student Grade Validation

### Problem Summary

Sampad wants a program that:

1. Reads a student's name and grade (expected integer `0` to `100`).
2. Calls `validateGrade(int grade)`, throwing `IllegalArgumentException` if `< 0` or `> 100`.
3. Catches `NumberFormatException` (non-integer grade) and `IllegalArgumentException` (out-of-range grade) and prints the built-in exception message.

> [!CAUTION]
> **Critical Java compiler bug in Experiment 6a's literal wording (`BACSE102.txt`):**
> The syllabus instructs catching `NumberFormatException` and `IllegalArgumentException` "using the multi-catch block". Because **`NumberFormatException extends IllegalArgumentException`**, writing `catch (NumberFormatException | IllegalArgumentException e)` **does NOT compile in Java**!
>
> Verified exact compiler output on JDK 25:
> ```text
> InvalidMultiCatchTest.java:8: error: Alternatives in a multi-catch statement cannot be related by subclassing
>         } catch (NumberFormatException | IllegalArgumentException e) {
>                                          ^
>   Alternative NumberFormatException is a subclass of alternative IllegalArgumentException
> 1 error
> ```
>
> **Two legal fixes:**
> - **Option A (single parent catch — shown below):** `catch (IllegalArgumentException e)` catches **both** `NumberFormatException` and `IllegalArgumentException` and preserves each exact built-in message via `e.getMessage()`.
> - **Option B (separate ordered catches):** `catch (NumberFormatException e)` first, followed by `catch (IllegalArgumentException e)` second — use if you need distinct handling per exception.

### Complete Runnable Solution (`StudentGradeValidator.java`)

```java
import java.util.Scanner;

public class StudentGradeValidator {
    static void validateGrade(int grade) {
        if (grade < 0 || grade > 100) {
            throw new IllegalArgumentException("Grade must be between 0 and 100, got: " + grade);
        }
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);

        String name = sc.nextLine();
        String rawGrade = sc.nextLine().trim();

        try {
            // Integer.parseInt throws NumberFormatException (a subclass of IllegalArgumentException)
            int grade = Integer.parseInt(rawGrade);
            validateGrade(grade);
            System.out.println("Student: " + name + ", Grade: " + grade);
        } catch (IllegalArgumentException e) {
            // Catches BOTH NumberFormatException and IllegalArgumentException via parent type
            System.out.println(e.getClass().getSimpleName() + ": " + e.getMessage());
        } finally {
            sc.close();
        }
    }
}
```

### Line-by-Line Walkthrough

- **`String rawGrade = sc.nextLine().trim();`:** Reads grade as text so `Integer.parseInt` raises `NumberFormatException` (matching the syllabus — note `sc.nextInt()` would raise `InputMismatchException` instead!).

- **`validateGrade(grade);`:** Throws `IllegalArgumentException` when `grade < 0 || grade > 100`.

- **`catch (IllegalArgumentException e)`:** Cleanly catches both `NumberFormatException` and `IllegalArgumentException`; `e.getClass().getSimpleName()` shows the exact runtime class thrown.

- **`finally { sc.close(); }`:** Always releases the scanner.

- **Complexity:** **$O(L)$** time (parsing string of length `L`), **$O(L)$** space.

### Verified Test Cases (JDK 25)

| Input (`name` / `grade`) | Exact Actual Output |
| --- | --- |
| `Sampad` / `85` | `Student: Sampad, Grade: 85` |
| `Sampad` / `105` | `IllegalArgumentException: Grade must be between 0 and 100, got: 105` |
| `Sampad` / `abc` | `NumberFormatException: For input string: "abc"` |

---

## 7. Common Mistakes and Misconceptions

- **Writing `catch (NumberFormatException | IllegalArgumentException e)`:**
  - Fails to compile because `NumberFormatException` is a subclass of `IllegalArgumentException`.

- **Using `sc.nextInt()` when expecting `NumberFormatException`:**
  - `Scanner.nextInt()` throws **`InputMismatchException`**, NOT `NumberFormatException`. Read text with `nextLine()` and parse with `Integer.parseInt(rawGrade)`.

- **Reassigning `e` inside a multi-catch block:**
  - `e` is implicitly `final` in multi-catch; reassigning fails compilation.

- **Catching parent before child:**
  - `catch (Exception e)` before `catch (IOException e)` is a compile error (`unreachable`).

- **Putting `return` inside `finally`:**
  - Silently discards both return values and thrown exceptions from `try`/`catch`!

- **Swallowing exceptions (`catch (Exception e) {}`):**
  - Masks bugs completely and makes debugging impossible.

---

## 8. Exam Notes

### Memorisation Checklist

- [ ] Hierarchy: `Throwable` → `Error` (unchecked) and `Exception` → checked vs `RuntimeException` (unchecked).
- [ ] `NumberFormatException` **extends `IllegalArgumentException`** (both unchecked `RuntimeException`s).
- [ ] Multi-catch `catch (A | B e)`: types must be **disjoint** (no subclass relation) and `e` is **implicitly `final`**.
- [ ] `throw` throws one object inside body; `throws` declares checked exceptions on method signature.
- [ ] `finally` runs even after `return` (unless `System.exit`, crash, or infinite loop); `return` inside `finally` overrides `try`/`catch`.
- [ ] `try-with-resources` requires `AutoCloseable`, closes in **reverse order**, and records close failures via `getSuppressed()`.
- [ ] `Integer.parseInt` throws `NumberFormatException`; `Scanner.nextInt` throws `InputMismatchException`.

### Likely Exam Questions & Crisp Short Answers

*(Representative practice questions derived from syllabus concepts; not drawn from real past papers.)*

1. **Q: Why does `catch (NumberFormatException | IllegalArgumentException e)` fail to compile in Java?**
   **A:** Alternatives in a multi-catch block cannot be related by subclassing. Because `NumberFormatException` extends `IllegalArgumentException`, Java rejects it at compile time; catch `IllegalArgumentException` alone or use separate ordered `catch` blocks.

2. **Q: Differentiate between checked and unchecked exceptions with examples.**
   **A:** Checked exceptions (direct subclasses of `Exception` such as `IOException`, `SQLException`) must be caught or declared with `throws` at compile time. Unchecked exceptions (`RuntimeException` subclasses such as `NullPointerException`, plus `Error`) are not enforced by the compiler.

3. **Q: Compare `throw` and `throws`.**
   **A:** `throw` appears inside a method body to throw a single exception object instance. `throws` appears in the method header to declare one or more checked exceptions that the method may propagate to its caller.

4. **Q: What does `finallyTrap()` return if `try` executes `return 10;` and `finally` executes `return 30;`?**
   **A:** `30`. A `return` statement inside `finally` always overrides any pending `return` or exception from `try` or `catch`.

5. **Q: In `try (R1 a = new R1(); R2 b = new R2())`, in what order do `close()` methods run, and what happens if both the body and `close()` throw?**
   **A:** `b.close()` runs **first**, then `a.close()` (reverse declaration order). The exception thrown in the `try` body remains the primary exception, and exceptions from `close()` are attached as **suppressed** (`e.getSuppressed()`).

6. **Q: Which exception is thrown by `Integer.parseInt("abc")` vs `scanner.nextInt()` on `"abc"`?**
   **A:** `Integer.parseInt("abc")` throws `NumberFormatException`. `Scanner.nextInt()` throws `InputMismatchException`.
