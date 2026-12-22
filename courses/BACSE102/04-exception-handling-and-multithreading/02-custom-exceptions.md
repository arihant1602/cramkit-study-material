---
title: "Custom Exceptions"
summary: "Covers designing checked and unchecked user-defined exceptions, serialVersionUID, message and cause constructors, fail-fast vs error-collecting validation, and Indicative Experiment 6b."
---

> [!NOTE]
> **Lab Syllabus Mapping:** This module covers **Indicative Experiments 6 and 7** of **BACSE102 — Problem Solving using Java** (`L = 0, T = 0, P = 4, C = 2`). This topic covers user-defined exceptions for **Experiment 6b (Implementing Custom Exceptions for Time Input Validation)**.

---

## 1. Intuition: Naming Domain Failures Clearly

Built-in exceptions like `IllegalArgumentException` tell you *something* was wrong, yet `InvalidHourException` tells a caller **exactly which domain rule broke** — and lets callers handle hours, minutes, and seconds distinctly.

---

## 2. Designing User-Defined Exceptions

### Checked vs Unchecked Custom Exceptions

| Base Class | Kind | Compiler Forces `try-catch`/`throws`? | Use When |
| --- | --- | --- | --- |
| `extends Exception` | **Checked** | **Yes** | Caller can reasonably recover (invalid user time, missing account) |
| `extends RuntimeException` | **Unchecked** | No | Programming bug or unrecoverable invariant violation |

*(Compare with `Assignment-4.md`, where `InvalidReadingException extends Exception` models a recoverable domain validation error.)*

### Standard Custom Exception Blueprint

- **Provide a message constructor** delegating to `super(message)`.

- **Optionally provide a message + cause constructor** (`super(message, cause)`) to support exception chaining.

- **Include `private static final long serialVersionUID = 1L;`:**
  - `Throwable` implements `java.io.Serializable`, so compilers/IDEs warn if `serialVersionUID` is omitted.

```java
class InvalidHourException extends Exception {
    private static final long serialVersionUID = 1L;

    public InvalidHourException(String message) {
        super(message);
    }

    public InvalidHourException(String message, Throwable cause) {
        super(message, cause);
    }
}
```

### When to Create Custom vs Reuse Built-In Exceptions

- **Reuse built-in** (`IllegalArgumentException`, `NullPointerException`, `IllegalStateException`) for generic parameter/state violations inside utility code.

- **Create custom** when:
  - Callers need to catch that specific domain failure distinctly (e.g., `catch (InvalidHourException e)`).
  - The syllabus or API contract explicitly specifies custom exception class names.
  - You want to attach extra domain context (such as the rejected value or field name).

---

## 3. Validation Strategies: Fail-Fast vs Collecting All Errors

- **Fail-fast (used in Experiment 6b):**
  - Check `hours`, then `minutes`, then `seconds`.
  - Throw immediately on the **first** invalid value.
  - Simple, clean, matches single-exception `try-catch` flow.

- **Collecting all errors (form-validation UX):**
  - Validate every field independently, append errors into a `List<String>`, and report all invalid fields at once (useful in web forms).

- **Propagate vs handle:**
  - Helper method (`validateTime`) declares `throws` and stays reusable without printing.
  - Caller (`main`) catches exceptions and decides how to display errors to the user.

---

## 4. Indicative Experiment 6b: Time Input Validation

### Problem Summary

Alice needs a program validating `hours`, `minutes`, and `seconds`:

- Throw **`InvalidHourException`** if hours are out of range.

- Throw **`InvalidMinuteException`** if minutes are out of range.

- Throw **`InvalidSecondException`** if seconds are out of range.

- If all three are valid, print: `Correct Time - hours:minutes:seconds`.

> [!WARNING]
> **Ambiguities in the syllabus statement (`BACSE102.txt`):**
> - **Hour range (`0..23` vs `0..24`):** Standard 24-hour clock allows **`0` to `23`** (so `24:00:00` is rejected below). Some labs allow `0..24` — adjust `hours > 23` only if specified.
> - **Zero-padding:** Printing `hours + ":" + minutes + ":" + seconds` outputs `9:5:3` (matching the syllabus text literally); use `printf("Correct Time - %02d:%02d:%02d%n", hours, minutes, seconds)` if two-digit padding is required.
> - **Trailing period:** The syllabus wraps `"hours:minutes:seconds."` at sentence end; the trailing period is omitted in actual output.
> - **Multiple invalid fields:** Fail-fast checks hours → minutes → seconds and reports the first violation.

### Complete Runnable Solution (`TimeValidatorApp.java`)

```java
import java.util.Scanner;

class InvalidHourException extends Exception {
    private static final long serialVersionUID = 1L;

    public InvalidHourException(String message) {
        super(message);
    }
}

class InvalidMinuteException extends Exception {
    private static final long serialVersionUID = 1L;

    public InvalidMinuteException(String message) {
        super(message);
    }
}

class InvalidSecondException extends Exception {
    private static final long serialVersionUID = 1L;

    public InvalidSecondException(String message) {
        super(message);
    }
}

public class TimeValidatorApp {
    static void validateTime(int hours, int minutes, int seconds)
            throws InvalidHourException, InvalidMinuteException, InvalidSecondException {
        if (hours < 0 || hours > 23) {
            throw new InvalidHourException("Invalid Hour: " + hours + " (must be 0 to 23)");
        }
        if (minutes < 0 || minutes > 59) {
            throw new InvalidMinuteException("Invalid Minute: " + minutes + " (must be 0 to 59)");
        }
        if (seconds < 0 || seconds > 59) {
            throw new InvalidSecondException("Invalid Second: " + seconds + " (must be 0 to 59)");
        }
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);

        int hours = sc.nextInt();
        int minutes = sc.nextInt();
        int seconds = sc.nextInt();

        try {
            validateTime(hours, minutes, seconds);
            System.out.println("Correct Time - " + hours + ":" + minutes + ":" + seconds);
        } catch (InvalidHourException | InvalidMinuteException | InvalidSecondException e) {
            // Valid multi-catch: all three custom exceptions are disjoint siblings!
            System.out.println("Error: " + e.getMessage());
        } finally {
            sc.close();
        }
    }
}
```

### Line-by-Line Walkthrough

- **Three sibling classes extending `Exception`:** Each is a distinct **checked** exception with its own descriptive name and `serialVersionUID`.

- **`validateTime` with `throws` declaration:** Separates validation logic from UI/printing and declares all three checked exceptions explicitly.

- **Valid multi-catch!** Unlike Experiment 6a, `InvalidHourException`, `InvalidMinuteException`, and `InvalidSecondException` are **disjoint siblings** (all directly extend `Exception`), so multi-catch `|` compiles cleanly!

- **Complexity:** **$O(1)$** time and **$O(1)$** space.

### Verified Test Cases (JDK 25)

| Input (`h m s`) | Exact Actual Output |
| --- | --- |
| `14 30 45` | `Correct Time - 14:30:45` |
| `24 0 0` | `Error: Invalid Hour: 24 (must be 0 to 23)` |
| `12 60 10` | `Error: Invalid Minute: 60 (must be 0 to 59)` |
| `12 30 -5` | `Error: Invalid Second: -5 (must be 0 to 59)` |

---

## 5. Common Mistakes and Misconceptions

- **Forgetting `super(message)` in the custom exception constructor:**
  - Without calling `super(message)`, `e.getMessage()` returns **`null`**!

- **Extending `Throwable` directly instead of `Exception` or `RuntimeException`:**
  - Bad practice — mixes your app exceptions with system `Error`s. Always extend `Exception` (checked) or `RuntimeException` (unchecked).

- **Using `hours > 24` or `minutes > 60` (off-by-one boundary error):**
  - Valid 24-hour clock values are `0..23` (hours), `0..59` (minutes), and `0..59` (seconds).

- **Omitting `throws` on `validateTime` for checked exceptions:**
  - Fails to compile (`unreported exception InvalidHourException; must be caught or declared to be thrown`).

- **Using `e.getMessage()` without checking null when no-arg constructor exists:**
  - Always pass an informative message when throwing custom exceptions.

---

## 6. Exam Notes

### Memorisation Checklist

- [ ] Custom **checked** exception: `extends Exception`; custom **unchecked**: `extends RuntimeException`.
- [ ] Always call `super(message)` (and optionally `super(message, cause)`).
- [ ] `Throwable` is `Serializable`, so declare `private static final long serialVersionUID = 1L;`.
- [ ] Disjoint custom sibling exceptions **can** be combined in a single multi-catch block (`A | B | C`).
- [ ] Valid 24-hour ranges: `hours 0..23`, `minutes 0..59`, `seconds 0..59`.
- [ ] Experiment 6b output format on valid input: `Correct Time - hours:minutes:seconds`.

### Likely Exam Questions & Crisp Short Answers

*(Representative practice questions derived from syllabus concepts; not drawn from real past papers.)*

1. **Q: How do you make a custom exception checked vs unchecked?**
   **A:** Extend `java.lang.Exception` (not `RuntimeException`) to create a **checked** exception; extend `java.lang.RuntimeException` to create an **unchecked** exception.

2. **Q: Why must a custom exception constructor call `super(message)`?**
   **A:** `Throwable` stores the detail message internally. Skipping `super(message)` leaves the message unset, causing `e.getMessage()` to return `null`.

3. **Q: Why does `InvalidHourException | InvalidMinuteException | InvalidSecondException` compile in multi-catch while `NumberFormatException | IllegalArgumentException` fails?**
   **A:** The three time exceptions are **disjoint sibling classes** (none subclasses another), whereas `NumberFormatException` is a subclass of `IllegalArgumentException`.

4. **Q: Why is `serialVersionUID` recommended in custom exception classes?**
   **A:** `Throwable` implements `java.io.Serializable`; defining `private static final long serialVersionUID = 1L;` ensures stable serialization compatibility and avoids compiler warnings.

5. **Q: Distinguish fail-fast validation from error-collecting validation.**
   **A:** Fail-fast throws an exception on the very first invalid field (stopping immediately). Error-collecting checks every field, accumulates all violations into a list, and reports them together.
