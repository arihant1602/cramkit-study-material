---
title: "File I/O with Numeric Data"
summary: "Covers Java byte vs character streams, buffered decorators, File vs NIO Path/Files, try-with-resources, relative paths, numeric file parsing, locale caveats, and Indicative Experiment 8."
---

> [!NOTE]
> **Lab Syllabus Mapping:** This module covers **Indicative Experiments 8, 9, 10, 11, and 12** of **BACSE102 — Problem Solving using Java** (`L = 0, T = 0, P = 4, C = 2`). This topic covers core File I/O architecture and numeric parsing for **Experiment 8 (Calculating Final Prices with 10% Tax)**.

---

## 1. Intuition: Plumbing Pipes and Buffers

- **Stream:** A one-way pipe carrying data from a source (file, keyboard) or to a sink (file, screen).

- **Unbuffered read/write:** Drives to the warehouse for **one single item** at a time (huge OS syscall overhead!).

- **Buffered wrapper (`BufferedReader` / `BufferedWriter`):** Fills a truck (default **8 KB** RAM buffer) once, then serves thousands of reads/writes straight from memory!

---

## 2. Java I/O Hierarchy: Byte vs Character Streams

| Family | Root Classes | Unit | Best For |
| --- | --- | --- | --- |
| **Byte streams** | `InputStream` / `OutputStream` | 8-bit raw bytes | Images, audio, `.ser` objects, binary data |
| **Character streams** | `Reader` / `Writer` | 16-bit Unicode chars | Plain `.txt` files, CSV, logs, human-readable text |

```mermaid
flowchart LR
    File["prices.txt (disk)"] --> FIS["FileInputStream / FileReader"]
    FIS --> BIS["BufferedInputStream / BufferedReader (Decorator)"]
    BIS --> App["Java Program"]
```

### Decorator Pattern & Stream Traps

- **Wrappers cannot take filenames directly:**
  - `new BufferedReader("prices.txt")` fails to compile!
  - Wrap a base stream: `new BufferedReader(new FileReader("prices.txt"))` (or use `Files.newBufferedReader(path, StandardCharsets.UTF_8)`).

- **`FileInputStream.read()` returns `int`, NOT `byte`:**
  - Range `0` to `255` for valid byte data, or **`-1`** at End-of-File (EOF).

- **Overwrite vs Append mode:**
  - `new FileOutputStream("out.txt")` **wipes** existing content immediately.
  - `new FileOutputStream("out.txt", true)` **appends** to the end.

- **`FileNotFoundException` vs `IOException`:**
  - `FileNotFoundException` is a **subclass** of `IOException` — always catch it **before** `IOException`!
  - Opening a missing file for **reading** throws `FileNotFoundException`; opening a missing file for **writing** creates it automatically (unless permissions fail or it is a directory).

- **Always flush or close:**
  - Always use **`try-with-resources`** so `close()` flushes the internal buffer automatically — otherwise small output files can end up empty (`0` bytes)!

---

## 3. Classic `java.io.File` vs Modern `java.nio.file.Path` & `Files`

| Feature | `java.io.File` (Legacy) | `java.nio.file.Path` & `Files` (Java 7+) |
| --- | --- | --- |
| Create handle | `new File("prices.txt")` | `Path.of("prices.txt")` (Java 11+) |
| Read small file | Multi-line loop required | `Files.readString(path, StandardCharsets.UTF_8)` |
| Write small file | Multi-line writer setup | `Files.writeString(path, text, StandardCharsets.UTF_8)` |
| Error reporting | Returns `false` silently | Throws descriptive `IOException` |
| Encoding default | Platform-dependent (`FileReader`) | Defaults to **UTF-8** in `Files.*` helpers |

### Relative vs Absolute Paths & CWD

- **Relative path (`prices.txt`):** Resolved against the JVM's **current working directory (CWD)** — whichever folder you ran `java` from (often the project root, not `src/`!).

- **Absolute path (`/home/user/data/prices.txt` or `C:\data\prices.txt`):** Unambiguous full location on disk.

---

## 4. Reading and Writing Formatted Numbers

| Tool | Reading / Writing Style | Key Caveat |
| --- | --- | --- |
| `BufferedReader` | `readLine()` returns `null` at EOF | **Strips** `\n` / `\r\n` — call `bw.newLine()` when writing back! |
| `BufferedWriter` | `write(String)` + `newLine()` | Throws checked `IOException` |
| `PrintWriter` | `print`, `println`, `printf` | **Never** throws `IOException` in print methods — check `pw.checkError()`! |
| `Scanner` | `nextDouble()`, `nextInt()` | Convenient for whitespace tokens; slower on huge files |

- **Locale caveat for decimals:**
  - On European locales (e.g., `fr_FR`), `String.format("%.2f", 12.5)` emits `"12,50"` with a comma!
  - Pass **`Locale.US`** (`String.format(Locale.US, "%.2f", val)`) so output always uses `.` consistently for `Double.parseDouble` and online judges.

---

## 5. Indicative Experiment 8: Calculating Final Prices with 10% Tax

### Problem Specification (`BACSE102.txt`)

Ella wants to calculate final prices after applying a **10% tax**:

- **Input:**
  - Line 1: integer `N` ($1 \le N \le 10$).
  - Line 2: `N` space-separated `double` prices.

- **Required file workflow:**
  1. Create **`prices.txt`** and write the entered prices.
  2. Read prices back from **`prices.txt`**.
  3. Apply 10% tax (`price * 1.10`).
  4. Write taxed amounts to **`tax.txt`**.
  5. Display taxed amounts to 2 decimal places, space-separated (no trailing space).

### Complete Runnable Solution (`TaxFileApp.java`)

```java
import java.io.BufferedReader;
import java.io.BufferedWriter;
import java.io.IOException;
import java.nio.charset.StandardCharsets;
import java.nio.file.Files;
import java.nio.file.Path;
import java.util.Locale;
import java.util.Scanner;

public class TaxFileApp {
    public static void main(String[] args) {
        Path pricesPath = Path.of("prices.txt");
        Path taxPath = Path.of("tax.txt");

        try (Scanner sc = new Scanner(System.in)) {
            int n = sc.nextInt();
            if (n < 1 || n > 10) {
                System.out.println("Invalid item count: N must be between 1 and 10.");
                return;
            }

            // Step 1: Write entered prices to prices.txt (UTF-8)
            try (BufferedWriter writer = Files.newBufferedWriter(pricesPath, StandardCharsets.UTF_8)) {
                for (int i = 0; i < n; i++) {
                    double price = sc.nextDouble();
                    if (i > 0) {
                        writer.write(" ");
                    }
                    writer.write(String.valueOf(price));
                }
            }

            // Step 2: Read prices.txt, apply 10% tax, write tax.txt, and display
            StringBuilder output = new StringBuilder();
            try (BufferedReader reader = Files.newBufferedReader(pricesPath, StandardCharsets.UTF_8);
                 BufferedWriter taxWriter = Files.newBufferedWriter(taxPath, StandardCharsets.UTF_8)) {

                String line = reader.readLine();
                if (line != null && !line.isBlank()) {
                    String[] tokens = line.trim().split("\\s+");
                    for (int i = 0; i < tokens.length; i++) {
                        double price = Double.parseDouble(tokens[i]);
                        double taxedAmount = price * 1.10;
                        String formatted = String.format(Locale.US, "%.2f", taxedAmount);
                        if (i > 0) {
                            output.append(" ");
                        }
                        output.append(formatted);
                    }
                }
                taxWriter.write(output.toString());
            }

            System.out.println(output.toString());
        } catch (IOException | NumberFormatException e) {
            System.out.println("Error: " + e.getMessage());
        }
    }
}
```

### Line-by-Line Walkthrough

- **`Files.newBufferedWriter(pricesPath, StandardCharsets.UTF_8)`:** Creates (or overwrites) `prices.txt` with explicit UTF-8 encoding and buffering.

- **Separate `try-with-resources` blocks:** Guarantees `prices.txt` is completely flushed and closed **before** `BufferedReader` opens it for reading!

- **`split("\\s+")`:** Safely splits on one or more spaces/tabs.

- **`price * 1.10` with `Locale.US`:** Computes `price + price * 0.10` and formats cleanly to 2 decimal places with `.`.

- **Valid multi-catch:** `IOException` and `NumberFormatException` are **disjoint** classes, so `|` compiles cleanly!

- **Complexity:** **$O(N)$** time and **$O(N)$** space (file size proportional to `N`).

### Verified Test Cases (JDK 25)

#### Test Case 1 — Standard Input

**Input:**

```text
3
100.0 250.5 49.99
```

**Intermediate math:** `100.0 * 1.10 = 110.00`, `250.5 * 1.10 = 275.55`, `49.99 * 1.10 = 54.989` → `54.99`.

**Contents written to `prices.txt`:** `100.0 250.5 49.99`

**Contents written to `tax.txt`:** `110.00 275.55 54.99`

**Actual Console Output:**

```text
110.00 275.55 54.99
```

#### Test Case 2 — Constraint Violation (`N = 11`)

**Actual Output:**

```text
Invalid item count: N must be between 1 and 10.
```

---

## 6. Common Mistakes and Misconceptions

- **Reading `prices.txt` before closing the writer:**
  - Data may still sit in RAM inside the buffer, causing `readLine()` to return `null`! Always close/exit the writer's `try-with-resources` block first.

- **Passing a filename straight to `BufferedReader`:**
  - `new BufferedReader("prices.txt")` does not compile; wrap a `Reader` or use `Files.newBufferedReader(path)`.

- **Forgetting `bw.newLine()` after `br.readLine()`:**
  - `readLine()` strips line terminators, merging all copied lines into one giant line.

- **Assuming `PrintWriter.println()` throws `IOException`:**
  - It swallows I/O failures silently; inspect `pw.checkError()` if error handling matters.

- **Ignoring `Locale` when formatting/parsing decimals:**
  - Always use `Locale.US` for predictable decimal `.` formatting.

---

## 7. Exam Notes

### Memorisation Checklist

- [ ] Byte streams (`InputStream`/`OutputStream`, 8-bit) vs Character streams (`Reader`/`Writer`, 16-bit Unicode).
- [ ] `fis.read()` returns `int` (`0..255`, or `-1` at EOF), **not** `byte`.
- [ ] `new FileOutputStream("f", true)` appends; omitting `true` overwrites immediately.
- [ ] `FileNotFoundException` extends `IOException` (catch child first!).
- [ ] `BufferedReader` / `BufferedWriter` are decorators (cannot accept raw filename strings directly).
- [ ] `br.readLine()` returns `null` at EOF and **strips** newline characters.
- [ ] `PrintWriter` print methods do **not** throw `IOException` — use `checkError()`.
- [ ] Always close writer `try-with-resources` before reopening the same file to read.

### Likely Exam Questions & Crisp Short Answers

*(Representative practice questions derived from syllabus concepts; not drawn from real past papers.)*

1. **Q: Differentiate between byte streams and character streams in Java.**
   **A:** Byte streams (`InputStream`/`OutputStream`) process raw 8-bit binary data (images, audio, serialized objects). Character streams (`Reader`/`Writer`) process 16-bit Unicode characters and handle character encoding for text files.

2. **Q: Why does `byte b = fis.read();` fail to compile?**
   **A:** `InputStream.read()` returns an `int` (`0` to `255` for valid bytes, or `-1` to signal EOF). Assigning `int` directly to `byte` causes a lossy conversion compile error.

3. **Q: Why can `new BufferedReader("file.txt")` not compile?**
   **A:** `BufferedReader` is a decorator (wrapper) stream that requires an underlying `Reader` (such as `new FileReader("file.txt")`), or use `Files.newBufferedReader(Path.of("file.txt"))`.

4. **Q: How does `PrintWriter` report write errors compared to `BufferedWriter`?**
   **A:** `BufferedWriter` methods throw checked `IOException`. `PrintWriter`'s `print`/`println`/`printf` methods suppress `IOException` and set an internal error flag inspected via `pw.checkError()`.

5. **Q: Why is `Locale.US` passed to `String.format` when writing numeric data files?**
   **A:** Some OS locales emit a comma (`12,50`) instead of a period (`12.50`) for decimals, which breaks `Double.parseDouble` and automated judges expecting `.`.
