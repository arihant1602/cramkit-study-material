---
title: "Serialization with Conditional Logic"
summary: "Covers post-deserialization invariant validation, derived transient fields, multi-object EOFException loops, versioning exceptions, and Indicative Experiment 12."
---

> [!NOTE]
> **Lab Syllabus Mapping:** This module covers **Indicative Experiments 8, 9, 10, 11, and 12** of **BACSE102 — Problem Solving using Java** (`L = 0, T = 0, P = 4, C = 2`). This topic covers post-deserialization validation and derived classification logic for **Experiment 12 (Serializing and Deserializing Savings Data)**.

---

## 1. Intuition: Never Trust Stale Derived Data After Loading

Suppose `SavingsData` stores `salary`, `savings`, and a derived `category` (`"Good savings"`).

- **If you serialize `category` too:** You waste bytes and risk storing stale text if classification thresholds change later!

- **Better design:** Store only the **source facts** (`salary`, `savings`), mark `category` as **`transient`**, and **recompute & validate** it after deserialization!

---

## 2. Deserialization Lifecycle, Multi-Object Streams, and Versioning

### Post-Deserialization Validation

Because constructors do **not** run during `readObject()`, corrupted or forged `.ser` files can bypass constructor checks!

- **Best practice:** Re-check domain invariants (e.g., `salary > 0`, `savings >= 0`, `savings <= salary`) either inside a lazy getter (`if (category == null) category = classify();`) or inside a custom `private void readObject(ObjectInputStream in)`.

### Reading Multiple Objects from One `.ser` File

- `ObjectInputStream` has **no `hasNextObject()`** method.

- Loop `while (true)` calling `readObject()`, and stop cleanly when **`EOFException`** is caught (or write an integer count first, e.g., `oos.writeInt(n)`!).

- **Note on appending to `.ser` files:** Opening `new ObjectOutputStream(new FileOutputStream("f.ser", true))` writes a **second stream header**, causing **`StreamCorruptedException`** on read! Store a `List<SavingsData>` and write it once instead.

### Common Serialization Exceptions Summary

| Exception | Cause | Fix |
| --- | --- | --- |
| `NotSerializableException` | Class or non-`transient` field lacks `Serializable` | Implement `Serializable` or mark field `transient` |
| `InvalidClassException` | `serialVersionUID` mismatch or missing superclass no-arg constructor | Declare explicit `serialVersionUID` & add no-arg constructor |
| `ClassNotFoundException` | Saved class not found on classpath during read | Ensure compiled `.class` matches package/name |
| `EOFException` | Read past end of stream | Stop loop cleanly (or serialize a count/`List`) |
| `StreamCorruptedException` | Appended second header or corrupted bytes | Write one `List` object; never append raw `ObjectOutputStream` |

---

## 3. Indicative Experiment 12: Savings Category via Serialization

### Problem Specification (`BACSE102.txt`)

Alice wants to:

1. Create a **`SavingsData`** object from `salary` and `savings`.
2. Serialize it to **`savings.ser`**.
3. Deserialize **`savings.ser`**.
4. Display the savings category based on $\text{savings \%} = \frac{\text{savings}}{\text{salary}} \times 100$:

| Savings Percentage (`pct`) | Category |
| --- | --- |
| $1\% \le \text{pct} < 10\%$ | `"Poor savings"` |
| $10\% \le \text{pct} < 20\%$ | `"Good savings"` |
| $\text{pct} \ge 20\%$ | `"High savings"` |
| Any other case (e.g., `< 1%`, `salary <= 0`, `savings < 0`, `savings > salary`) | `"Invalid input"` |

> [!WARNING]
> **Boundary ambiguities in the syllabus statement (`BACSE102.txt`):**
> - **Overlap at `10%` and `20%`:** The wording says `"between 1% (inclusive) and 10%"` and `"between 10% (inclusive) and 20%"`. Standard half-open interpretation places `10.0%` into **`"Good savings"`** (`>= 10.0 && < 20.0`) and `20.0%` into **`"High savings"`** (`>= 20.0`).
> - **`savings > salary` (above 100%):** Treated as **`"Invalid input"`** below because you cannot save more than 100% of salary in normal budgeting; remove `|| savings > salary` if a test expects `"High savings"` for `savings > salary`.
> - **`salary == 0`:** Explicitly checked before dividing to prevent `Infinity` or `NaN`!

### Complete Runnable Solution (`SavingsSerializationApp.java`)

```java
import java.io.FileInputStream;
import java.io.FileOutputStream;
import java.io.IOException;
import java.io.ObjectInputStream;
import java.io.ObjectOutputStream;
import java.io.Serializable;
import java.util.Scanner;

class SavingsData implements Serializable {
    private static final long serialVersionUID = 1L;

    private final double salary;
    private final double savings;
    private transient String category; // derived field, recomputed after deserialization

    public SavingsData(double salary, double savings) {
        this.salary = salary;
        this.savings = savings;
        this.category = classify();
    }

    public String classify() {
        if (salary <= 0 || savings < 0 || savings > salary) {
            return "Invalid input";
        }
        double percentage = (savings / salary) * 100.0;
        if (percentage >= 1.0 && percentage < 10.0) {
            return "Poor savings";
        } else if (percentage >= 10.0 && percentage < 20.0) {
            return "Good savings";
        } else if (percentage >= 20.0) {
            return "High savings";
        } else {
            return "Invalid input";
        }
    }

    public String getCategory() {
        if (category == null) {
            category = classify();
        }
        return category;
    }

    public double getSalary() { return salary; }
    public double getSavings() { return savings; }
}

public class SavingsSerializationApp {
    public static void main(String[] args) {
        String filename = "savings.ser";
        try (Scanner sc = new Scanner(System.in)) {
            double salary = sc.nextDouble();
            double savings = sc.nextDouble();

            SavingsData data = new SavingsData(salary, savings);

            // Serialize
            try (ObjectOutputStream oos = new ObjectOutputStream(new FileOutputStream(filename))) {
                oos.writeObject(data);
            }

            // Deserialize and classify
            SavingsData loaded;
            try (ObjectInputStream ois = new ObjectInputStream(new FileInputStream(filename))) {
                loaded = (SavingsData) ois.readObject();
            }

            System.out.println(loaded.getCategory());
        } catch (IOException | ClassNotFoundException e) {
            System.out.println("Error: " + e.getMessage());
        }
    }
}
```

### Line-by-Line Walkthrough

- **`private transient String category;`:** Avoids storing redundant derived text in `savings.ser`; automatically resets to `null` upon deserialization.

- **Guard `if (salary <= 0 || savings < 0 || savings > salary)`:** Prevents division by zero (`Infinity`/`NaN`) and rejects impossible negative or `> 100%` savings.

- **Lazy recomputation in `getCategory()`:** Sees `category == null` after `readObject()` and runs `classify()` freshly from the deserialized `salary` and `savings`.

- **Complexity:** **$O(1)$** time and **$O(1)$** space.

### Verified Boundary Test Cases (JDK 25)

| Input (`salary savings`) | Percentage | Actual Output |
| --- | --- | --- |
| `1000 0` | `0.00%` | `Invalid input` |
| `1000 10` | `1.00%` | `Poor savings` |
| `1000 99.9` | `9.99%` | `Poor savings` |
| `1000 100` | `10.00%` | `Good savings` |
| `1000 199.9` | `19.99%` | `Good savings` |
| `1000 200` | `20.00%` | `High savings` |
| `0 50` | Division guarded | `Invalid input` |
| `1000 -10` | Negative savings | `Invalid input` |
| `1000 1200` | `120%` (`> salary`) | `Invalid input` |

---

## 4. Common Mistakes and Misconceptions

- **Dividing before checking `salary <= 0`:**
  - `50.0 / 0.0` produces `Infinity` (NOT an exception!) which then matches `percentage >= 20.0` and falsely outputs **`"High savings"`**!

- **Using `<= 10.0` in the first branch:**
  - Misclassifies exact `10.0%` as `"Poor savings"` instead of `"Good savings"`.

- **Appending objects with a new `ObjectOutputStream(new FileOutputStream(f, true))`:**
  - Writes duplicate stream headers and crashes on read with **`StreamCorruptedException`**. Serialize a `List` instead.

- **Forgetting that derived `transient` fields come back `null`:**
  - Calling `loaded.category.equals("Good savings")` directly without recomputing throws `NullPointerException`! Always recompute in `getCategory()` or `readObject()`.

---

## 5. Exam Notes

### Memorisation Checklist

- [ ] Mark derived/computed fields `transient` and recompute after deserialization (in getter or `readObject`).
- [ ] Always check `salary <= 0` **before** dividing (otherwise `50.0 / 0.0` yields `Infinity >= 20.0` → `"High savings"`!).
- [ ] Half-open Experiment 12 ranges: `[1, 10)` `"Poor savings"`, `[10, 20)` `"Good savings"`, `>= 20` `"High savings"`, else `"Invalid input"`.
- [ ] `StreamCorruptedException` occurs if you append multiple `ObjectOutputStream` headers to one `.ser` file.
- [ ] Multi-object stream reads terminate via `EOFException` (or by storing a count / `List`).

### Likely Exam Questions & Crisp Short Answers

*(Representative practice questions derived from syllabus concepts; not drawn from real past papers.)*

1. **Q: Why should `salary <= 0` be validated before computing `(savings / salary) * 100.0`?**
   **A:** Floating-point division `50.0 / 0.0` evaluates to `Infinity` without throwing an exception, which satisfies `percentage >= 20.0` and wrongly classifies invalid input as `"High savings"`.

2. **Q: Why mark derived fields like `category` as `transient` in `Serializable` classes?**
   **A:** It reduces serialized size and prevents stale derived values if business rules change later; recompute the field freshly after deserialization.

3. **Q: What causes `StreamCorruptedException` when reading objects back from a `.ser` file?**
   **A:** Opening `ObjectOutputStream` in append mode writes an extra stream header into the middle of the file. Instead, write a single `List` (or overwrite the stream cleanly).

4. **Q: Differentiate `InvalidClassException`, `ClassNotFoundException`, and `NotSerializableException`.**
   **A:** `NotSerializableException` fires when writing a non-`Serializable` object/field. `ClassNotFoundException` fires when the class definition is missing on the classpath while reading. `InvalidClassException` fires when `serialVersionUID` mismatches or a non-serializable superclass lacks a no-arg constructor.
