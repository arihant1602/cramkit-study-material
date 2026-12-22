---
title: "File I/O and Unit Conversion"
summary: "Covers DataInputStream/DataOutputStream binary primitives vs text files, FileWriter.write(int) trap, EOFException, safe double parsing, km/h to m/s derivation, and Indicative Experiment 10."
---

> [!NOTE]
> **Lab Syllabus Mapping:** This module covers **Indicative Experiments 8, 9, 10, 11, and 12** of **BACSE102 — Problem Solving using Java** (`L = 0, T = 0, P = 4, C = 2`). This topic covers binary vs text I/O, numeric parsing, and unit conversion for **Experiment 10 (Converting Speed Units km/h to m/s with File I/O)**.

---

## 1. Intuition: Human-Readable Text vs Raw Binary Files

- **Text file (`data.txt`):** Stores `"36.0"` as ASCII/UTF-8 character bytes (`'3'`, `'6'`, `'.'`, `'0'`). Easy to open in Notepad; requires parsing (`Double.parseDouble`).

- **Binary primitive file (`nums.dat` via `DataOutputStream`):** Stores `double 36.0` as **8 raw IEEE 754 bytes** directly. Compact, fast, machine-independent, **not** human-readable!

---

## 2. `DataInputStream` / `DataOutputStream` and Key I/O Traps

### Comparing Text Files vs `Data*Stream`

| Property | Text (`BufferedReader`/`Writer`) | Binary (`DataInputStream`/`DataOutputStream`) |
| --- | --- | --- |
| Human-readable? | Yes | No (raw binary) |
| Method for `String` | `readLine()` / `write(str)` | **`readUTF()` / `writeUTF(str)`** (no `readString`!) |
| End-of-File signal | Returns **`null`** (or `-1`) | Throws **`EOFException`** (subclass of `IOException`) |
| Field-order sensitivity | Line/delimiter parsed | **Strict!** Must read exact same type & order as written |

### Verified Classic I/O Traps (`IoTrapsDemo.java`, JDK 25)

- **`FileWriter.write(65)` trap:**
  - Does **NOT** write `"65"` — writes character **`'A'`** (Unicode code point `65`)!
  - Fix: write `String.valueOf(65)` or use `PrintWriter.print(65)`.

- **Order-corruption bug in `DataInputStream`:**
  - Writing `writeInt(10)` (4B) then `writeDouble(5.5)` (8B), then calling `readDouble()` first **does not throw** — it reads 4 bytes of `int` + 4 bytes of `double` as garbage!

- **`EOFException` cannot be avoided by checking `-1`:**
  - Because `-1` is a valid stored integer, `readInt()` signals EOF exclusively by throwing `EOFException`.

```java
// 1. FileWriter.write(65) writes 'A', NOT "65"!
try (FileWriter fw = new FileWriter("trap.txt", StandardCharsets.UTF_8)) {
    fw.write(65);
}
// Output verified on JDK 25: FileWriter.write(65) -> 'A'

// 2. DataOutputStream / DataInputStream with EOFException
try (DataOutputStream dos = new DataOutputStream(new FileOutputStream("nums.dat"))) {
    dos.writeInt(10);
    dos.writeInt(20);
    dos.writeUTF("OK");
}
try (DataInputStream dis = new DataInputStream(new FileInputStream("nums.dat"))) {
    System.out.println("DataStream: " + dis.readInt() + ", " + dis.readInt() + ", " + dis.readUTF());
    dis.readInt(); // triggers EOFException
} catch (EOFException e) {
    System.out.println("Reached EOF via EOFException");
}
```

**Verified Output (JDK 25):**

```text
FileWriter.write(65) -> 'A'
DataStream: 10, 20, OK
Reached EOF via EOFException
```

---

## 3. Speed Conversion Derivation ($\text{km/h} \to \text{m/s}$)

Convert `1 km/h` step by step using exact SI definitions:

$$1 \text{ km/h} = \frac{1000 \text{ m}}{3600 \text{ s}} = \frac{10}{36} \text{ m/s} = \frac{5}{18} \text{ m/s}$$

Therefore, for any speed $v$ in $\text{km/h}$:

$$v_{\text{m/s}} = v_{\text{km/h}} \times \frac{5}{18} = \frac{v_{\text{km/h}}}{3.6}$$

- **Common pitfalls:**
  - Writing `5 / 18` in Java evaluates **integer division `0`!** Always write **`5.0 / 18.0`** (or `/ 3.6`).
  - Formatting with `%.2f` (or `%.4f` for high-precision labs) avoids long repeating decimals like `10.000000000000002`.

---

## 4. Indicative Experiment 10: Speed Unit Conversion (`data.txt` → `converted.txt`)

### Problem Specification (`BACSE102.txt`)

Nick wants a program that:

1. Writes the entered speed(s) in `km/h` to **`data.txt`**.
2. Reads speed(s) back from **`data.txt`**.
3. Converts each value from `km/h` to `m/s`.
4. Writes converted value(s) to **`converted.txt`** and displays them.

> [!WARNING]
> **Ambiguities in the syllabus statement (`BACSE102.txt`):**
> `BACSE102.txt` does not state whether `data.txt` holds **one single speed** or **multiple speeds**, nor whether output should show `%.2f` or `%.4f` or include `"m/s"` units. The solution below handles **both** single and multiple whitespace-separated speeds cleanly and prints `%.2f` space-separated values (adjust format string if your portal expects `"m/s"` or more decimals).

### Complete Runnable Solution (`SpeedConverterFileApp.java`)

```java
import java.io.BufferedReader;
import java.io.BufferedWriter;
import java.io.IOException;
import java.nio.charset.StandardCharsets;
import java.nio.file.Files;
import java.nio.file.Path;
import java.util.Locale;
import java.util.Scanner;

public class SpeedConverterFileApp {
    static double kmhToMs(double kmh) {
        return kmh * (5.0 / 18.0); // equivalent to kmh / 3.6
    }

    public static void main(String[] args) {
        Path dataPath = Path.of("data.txt");
        Path convertedPath = Path.of("converted.txt");

        try (Scanner sc = new Scanner(System.in)) {
            String lineInput = sc.nextLine().trim();
            Files.writeString(dataPath, lineInput, StandardCharsets.UTF_8);

            StringBuilder result = new StringBuilder();
            try (BufferedReader br = Files.newBufferedReader(dataPath, StandardCharsets.UTF_8);
                 BufferedWriter bw = Files.newBufferedWriter(convertedPath, StandardCharsets.UTF_8)) {

                String line;
                while ((line = br.readLine()) != null) {
                    if (line.isBlank()) {
                        continue;
                    }
                    String[] tokens = line.trim().split("\\s+");
                    for (int i = 0; i < tokens.length; i++) {
                        double kmh = Double.parseDouble(tokens[i]);
                        double ms = kmhToMs(kmh);
                        if (result.length() > 0) {
                            result.append(" ");
                        }
                        result.append(String.format(Locale.US, "%.2f", ms));
                    }
                }
                bw.write(result.toString());
            }

            System.out.println(result.toString());
        } catch (IOException | NumberFormatException e) {
            System.out.println("Error: " + e.getMessage());
        }
    }
}
```

### Line-by-Line Walkthrough

- **`kmh * (5.0 / 18.0)`:** Uses floating-point literals `5.0` and `18.0` so division never truncates to `0`.

- **`while ((line = br.readLine()) != null)`:** Handles single-line and multi-line `data.txt` files identically.

- **`if (line.isBlank()) continue;`:** Skips empty lines safely instead of crashing `Double.parseDouble("")`.

- **Disjoint multi-catch `IOException | NumberFormatException`:** Recovers cleanly from unreadable files OR corrupt non-numeric text.

- **Complexity:** **$O(K)$** time and **$O(K)$** space for $K$ speed tokens.

### Verified Test Cases (JDK 25)

| Input (`data.txt`) | Exact Math | Actual Output (and `converted.txt`) |
| --- | --- | --- |
| `36` | $36 \times \frac{5}{18} = 10$ | `10.00` |
| `18 72 108` | `5`, `20`, `30` | `5.00 20.00 30.00` |

---

## 5. Common Mistakes and Misconceptions

- **Writing `kmh * (5 / 18)`:**
  - Integer division evaluates `5 / 18` to **`0`**, turning every speed into `0.00`! Always use `5.0 / 18.0` or `/ 3.6`.

- **Calling `fileWriter.write(65)` expecting `"65"`:**
  - Writes `'A'` instead of `"65"`. Convert via `String.valueOf(65)`.

- **Forgetting `EOFException` handling in `DataInputStream` loops:**
  - `readInt()` / `readDouble()` never return `-1` for EOF; catch `EOFException` to end the loop.

- **Calling `readString()` on `DataInputStream`:**
  - Does not exist — the correct methods are `writeUTF()` and `readUTF()`.

- **Parsing blank lines with `Double.parseDouble`:**
  - Throws `NumberFormatException: empty String`. Always skip with `if (line.isBlank()) continue;`.

---

## 6. Exam Notes

### Memorisation Checklist

- [ ] `DataOutputStream` / `DataInputStream` read/write raw machine-independent binary primitives in **strict order**.
- [ ] `DataInputStream` signals EOF via **`EOFException`** (not `-1` or `null`), and uses **`writeUTF`/`readUTF`** for strings.
- [ ] `FileWriter.write(65)` writes **`'A'`** (Unicode 65), not `"65"`.
- [ ] Speed conversion formula: **`kmh * (5.0 / 18.0)`** (or `kmh / 3.6`) — never integer `5 / 18`!
- [ ] Skip blank lines (`isBlank()`) before `Double.parseDouble`.
- [ ] Experiment 10: `data.txt` → convert `km/h` to `m/s` → `converted.txt` + display.

### Likely Exam Questions & Crisp Short Answers

*(Representative practice questions derived from syllabus concepts; not drawn from real past papers.)*

1. **Q: Why does `kmh * (5 / 18)` always produce `0.0` in Java?**
   **A:** Both `5` and `18` are `int` literals, so `5 / 18` performs truncating integer division yielding `0` before multiplying by `kmh`. Write `5.0 / 18.0` or `kmh / 3.6`.

2. **Q: What does `fileWriter.write(65);` write into a text file?**
   **A:** It writes the character `'A'` (code point `65`), not the digits `"65"`. Use `write(String.valueOf(65))` or `PrintWriter.print(65)` to write text digits.

3. **Q: How does `DataInputStream` signal end-of-file, and which methods read/write strings?**
   **A:** It throws **`EOFException`** (subclass of `IOException`). Strings are written and read with **`writeUTF(String)`** and **`readUTF()`** (modified UTF-8 format).

4. **Q: What happens if you write an `int` followed by a `double` via `DataOutputStream`, then read `readDouble()` first?**
   **A:** No type-mismatch exception is thrown initially; `readDouble()` consumes all 4 bytes of the `int` plus the first 4 bytes of the `double`, producing corrupted garbage bytes, followed by `EOFException` on the next read.
