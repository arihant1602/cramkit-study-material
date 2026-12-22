---
title: "Strings and StringBuilder"
summary: "Covers java.lang auto-import, String immutability and the String Constant Pool, essential String methods, String vs StringBuilder vs StringBuffer, wrapper caching, and Indicative Experiment 5b."
---

> [!NOTE]
> **Lab Syllabus Mapping:** This module covers **Indicative Experiments 4 and 5** of **BACSE102 — Problem Solving using Java** (`L = 0, T = 0, P = 4, C = 2`). This topic covers `java.lang`, `String`, `StringBuilder`, and wrappers needed for **Experiment 5b (Unique Character Extraction using `StringBuilder`)**.

---

## 1. Intuition: Sealed Envelope vs Reusable Whiteboard

- **`String` is a sealed, immutable envelope:** Once `"Java"` is created, its characters can **never** change. Calling `s.toUpperCase()` seals a *brand-new* envelope `"JAVA"` and leaves the old one intact.

- **`StringBuilder` is a reusable whiteboard:** You can append, insert, delete, and reverse characters directly inside one mutable buffer — no garbage copies on every edit!

- **`java.lang` auto-import:** `String`, `StringBuilder`, `StringBuffer`, `Character`, `Integer`, `Math`, `Object`, and `System` all live in `java.lang`, which Java imports **automatically** without an `import` statement.

---

## 2. `String` Immutability and the String Constant Pool (SCP)

### Why `String` Is Immutable

- **Security:** Paths, URLs, and credentials passed to APIs cannot be silently mutated afterward.

- **Thread safety:** Immutable objects can be shared across threads with zero locks.

- **Hash-code caching:** `String` caches its `hashCode()`, making `HashMap` lookups fast.

- **String Constant Pool (SCP) sharing:** Identical string literals safely reuse one single object in memory!

### String Constant Pool vs Heap (`==` vs `.equals()`)

```mermaid
flowchart LR
    S1["Stack: s1"] --> SCP["SCP (Heap): 'Java'"]
    S2["Stack: s2"] --> SCP
    S3["Stack: s3 (new String)"] --> HeapObj["Heap Object: 'Java'"]
    S4["Stack: s4 = s3.intern()"] --> SCP
```

- **`String s1 = "Java"; String s2 = "Java";`:** Both point to the **same** pooled instance (`s1 == s2` is `true`).

- **`String s3 = new String("Java");`:** Forces a **separate** heap object (`s1 == s3` is `false`, `s1.equals(s3)` is `true`).

- **`s3.intern()`:** Returns the canonical SCP reference (`s1 == s4` is `true`).

- **Golden rule:** **Always** compare string contents with **`.equals()`** (or `.equalsIgnoreCase()`), never `==`.

---

## 3. Essential `String` Methods (Quick Exam Reference)

| Method | Return | Behavior / Example (`s = "Hello Java"`) |
| --- | --- | --- |
| `length()` | `int` | Character count (`10`) — method, NOT field! |
| `charAt(i)` | `char` | Character at index `i` (`charAt(1)` → `'e'`) |
| `substring(start, end)` | `String` | Slice `[start, end)` (`substring(0, 5)` → `"Hello"`) |
| `indexOf(str)` | `int` | First match index or `-1` (`indexOf("Java")` → `6`) |
| `split(regex)` | `String[]` | Splits on regex (escape `.` as `"\\."`!) |
| `trim()` vs `strip()` | `String` | `trim()` removes `<= U+0020`; `strip()` (Java 11+) handles all Unicode whitespace |
| `replace(old, new)` | `String` | Replaces all literal occurrences (`"Hello World"`) |
| `toCharArray()` | `char[]` | Copies characters into a fresh `char[]` |
| `compareTo(other)` | `int` | Lexicographic difference (`"apple".compareTo("banana")` → `-1`) |
| `equals` / `equalsIgnoreCase` | `boolean` | Exact or case-insensitive content comparison |

---

## 4. `String` vs `StringBuilder` vs `StringBuffer`

| Feature | `String` | `StringBuilder` | `StringBuffer` |
| --- | --- | --- | --- |
| Mutability | **Immutable** | Mutable | Mutable |
| Thread safety | Thread-safe (immutable) | **Not synchronized** | **Synchronized** (thread-safe) |
| Speed (single thread) | Slow in loops | **Fastest** | Slower (lock overhead) |
| Introduced | Java 1.0 | Java 5 | Java 1.0 |
| Default capacity | Exact literal | `16` (or `len + 16`) | `16` (or `len + 16`) |

### Why Concatenating `String` in a Loop Is **$O(n^2)$**

- Writing `res = res + ch;` inside a loop of length `n` copies $1 + 2 + 3$ up to $n$ characters across `n` throwaway objects:
  $$\sum_{k=1}^{n} k = \frac{n(n+1)}{2} = \Theta(n^2)$$

- Using `StringBuilder.append(ch)` mutates one expandable buffer in place:
  - **Growth formula when full:** $\text{New Capacity} = (\text{Old Capacity} \times 2) + 2$
  - Verified on JDK 25: initial capacity `16` expands to `(16 * 2) + 2 = 34` after appending 17 characters!
  - Total time across `n` appends: **amortized $O(n)$**!

### Key `StringBuilder` Methods

- **`append(x)`**, **`insert(offset, x)`**, **`delete(start, end)`**, **`deleteCharAt(i)`**, **`replace(start, end, str)`**, **`reverse()`**, **`setCharAt(i, ch)`**, **`indexOf(str)`**, **`capacity()`**, **`ensureCapacity(min)`**, **`trimToSize()`**, **`toString()`**.

---

## 5. `Character` Utilities, Wrapper Classes, and Autoboxing Cache

Java wraps every primitive in an immutable object class (needed for generics & collections in Module 6): `Byte`, `Short`, `Integer`, `Long`, `Float`, `Double`, `Character`, `Boolean`.

- **Useful `Character` static helpers:** `isLetter(ch)`, `isDigit(ch)`, `isLetterOrDigit(ch)`, `isWhitespace(ch)`, `isUpperCase(ch)`, `isLowerCase(ch)`, `toLowerCase(ch)`, `toUpperCase(ch)`.

- **Autoboxing / Unboxing:** Java converts `int` ↔ `Integer` automatically (`Integer x = 100; int y = x;`). Beware: unboxing a `null` wrapper throws **`NullPointerException`**!

- **The `Integer` Cache Trap (`-128` to `127`):**
  - Java caches `Integer` objects for values **`-128` through `127`** (same for `Byte`, `Short`, `Long` in `-128..127`, and `Character` `0..127`).
  - Verified on JDK 25:
    - `Integer x1 = 100, x2 = 100;` → **`x1 == x2` is `true`** (same cached object!)
    - `Integer y1 = 200, y2 = 200;` → **`y1 == y2` is `false`** (two distinct heap objects!)
    - **`y1.equals(y2)` is `true`** — always use `.equals()` for wrapper equality!

### Verified Pool, Cache & `StringBuilder` Demo (`StringPoolDemo.java`, JDK 25)

```java
public class StringPoolDemo {
    public static void main(String[] args) {
        String s1 = "Java";
        String s2 = "Java";
        String s3 = new String("Java");
        String s4 = s3.intern();

        System.out.println("s1 == s2: " + (s1 == s2));           // true (same SCP entry)
        System.out.println("s1 == s3: " + (s1 == s3));           // false (heap vs SCP)
        System.out.println("s1.equals(s3): " + s1.equals(s3));   // true (same chars)
        System.out.println("s1 == s4: " + (s1 == s4));           // true (interned)

        // Integer wrapper cache trap (-128 to 127)
        Integer x1 = 100, x2 = 100;
        Integer y1 = 200, y2 = 200;
        System.out.println("Integer 100 == 100: " + (x1 == x2)); // true (cached)
        System.out.println("Integer 200 == 200: " + (y1 == y2)); // false (different objects!)
        System.out.println("Integer 200 equals: " + y1.equals(y2)); // true

        // StringBuilder capacity growth: (old * 2) + 2
        StringBuilder sb = new StringBuilder();
        System.out.println("initial cap: " + sb.capacity());
        sb.append("12345678901234567"); // 17 chars > 16
        System.out.println("after 17 chars cap: " + sb.capacity());

        // Essential String methods
        String raw = "  Hello Java  ";
        String trimmed = raw.strip();
        System.out.println("strip='" + trimmed + "', len=" + trimmed.length());
        System.out.println("charAt(1)=" + trimmed.charAt(1)
                + ", substring(0,5)=" + trimmed.substring(0, 5)
                + ", indexOf(Java)=" + trimmed.indexOf("Java"));
        System.out.println("replace=" + trimmed.replace("Java", "World")
                + ", compareTo=" + "apple".compareTo("banana"));
    }
}
```

**Verified Output:**

```text
s1 == s2: true
s1 == s3: false
s1.equals(s3): true
s1 == s4: true
Integer 100 == 100: true
Integer 200 == 200: false
Integer 200 equals: true
initial cap: 16
after 17 chars cap: 34
strip='Hello Java', len=10
charAt(1)=e, substring(0,5)=Hello, indexOf(Java)=6
replace=Hello World, compareTo=-1
```

---

## 6. Indicative Experiment 5b: Unique Character Extraction (`StringBuilder`)

### Problem Summary

Ashok needs a program using `java.lang.StringBuilder` to extract and print only the **unique characters** from an input string (preserving their first-appearance order).

> [!WARNING]
> **Ambiguities in the syllabus statement (`BACSE102.txt`):**
> - **Case sensitivity:** `'A'` and `'a'` are treated as **distinct** characters below (standard exact-char semantics). Convert with `toLowerCase()` first only if your lab requires case-insensitive deduplication.
> - **Whitespace:** Spaces are treated as ordinary characters (kept once on first appearance).
> - **Non-BMP Unicode (e.g., emojis):** Iterating `charAt(i)` operates on UTF-16 code units; supplementary characters require `codePoints()`.

### Complete Runnable Solution (`UniqueCharsApp.java`)

```java
import java.util.LinkedHashSet;
import java.util.Scanner;
import java.util.Set;

public class UniqueCharsApp {
    // O(n^2) worst case using StringBuilder only (simple, preserves order)
    static String extractUniqueBasic(String input) {
        StringBuilder unique = new StringBuilder();
        for (int i = 0; i < input.length(); i++) {
            char ch = input.charAt(i);
            if (unique.indexOf(String.valueOf(ch)) == -1) {
                unique.append(ch);
            }
        }
        return unique.toString();
    }

    // O(n) average using LinkedHashSet + StringBuilder (handles all char values)
    static String extractUniqueFast(String input) {
        Set<Character> seen = new LinkedHashSet<>();
        StringBuilder unique = new StringBuilder();
        for (int i = 0; i < input.length(); i++) {
            char ch = input.charAt(i);
            if (seen.add(ch)) {
                unique.append(ch);
            }
        }
        return unique.toString();
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        String input = sc.nextLine();

        System.out.println(extractUniqueBasic(input));
        sc.close();
    }
}
```

### Complexity Comparison of Unique-Character Approaches

| Approach | Time Complexity | Extra Space | Character Support |
| --- | --- | --- | --- |
| `StringBuilder.indexOf` (`extractUniqueBasic`) | $O(n \cdot u) \le O(n^2)$ | $O(u)$ | Full `char` (BMP), zero extra imports |
| `boolean[128]` / `boolean[256]` + `StringBuilder` | **$O(n)$** | $O(1)$ fixed | ASCII / Extended ASCII only |
| `LinkedHashSet<Character>` + `StringBuilder` | **$O(n)$ average** | $O(u)$ | Full `char` (BMP), preserves order |

*(Here $n$ = input length, $u$ = number of unique characters in `input`.)*

### Verified Test Cases (JDK 25)

| Input | Case Tested | Exact Actual Output |
| --- | --- | --- |
| `programming` | Repeated lowercase chars | `progamin` |
| `Hello World!` | Spaces kept once on first appearance | `Helo Wrd!` |
| `AaBbAa` | Case-sensitive (`'A'` != `'a'`) | `AaBb` |
| *(empty line)* | Boundary empty string | *(empty line)* |

---

## 7. Common Mistakes and Misconceptions

- **Comparing `String` or `Integer` with `==`:**
  - `==` checks reference identity, so `new String("Java") == "Java"` and `Integer.valueOf(200) == Integer.valueOf(200)` are both **`false`**. Always use `.equals()`.

- **Ignoring return values of `String` methods:**
  - Writing `s.toUpperCase();` by itself does **nothing** to `s` because `String` is immutable! Assign the result: `s = s.toUpperCase();`.

- **Passing `'.'` unescaped to `split(".")`:**
  - `split` takes a **regex**, where `.` matches *every* character and returns an empty array! Escape it: `split("\\.")`.

- **Confusing `StringBuilder` `length()` vs `capacity()`:**
  - `length()` is characters currently stored; `capacity()` is allocated buffer size (starts at `16`, grows to `old * 2 + 2`).

- **Using `String` `+=` inside large loops:**
  - Silently degrades linear work into **$O(n^2)$** allocations. Use `StringBuilder`.

- **Using `next()` instead of `nextLine()` for Experiment 5b:**
  - `sc.next()` stops at the first space, dropping the rest of `"Hello World!"`! Always use `sc.nextLine()`.

---

## 8. Exam Notes

### Memorisation Checklist

- [ ] `java.lang` is imported automatically (`String`, `StringBuilder`, `StringBuffer`, `Character`, `Integer`, `Math`, `Object`, `System`).
- [ ] `String` is immutable & pooled in the SCP; always compare content with `.equals()`, never `==`.
- [ ] `StringBuilder` (fast, non-synchronized, Java 5) vs `StringBuffer` (synchronized, thread-safe, Java 1.0).
- [ ] `StringBuilder` default capacity = `16` (or `str.length() + 16`); growth = **`(old * 2) + 2`**.
- [ ] `String += ch` in a loop = **$O(n^2)$**; `StringBuilder.append(ch)` = **amortized $O(n)$**.
- [ ] `Integer` autoboxing cache covers **`-128` to `127`** only (`200 == 200` is `false` for `Integer`!).
- [ ] `substring(start, end)` is **half-open** `[start, end)`.
- [ ] Experiment 5b: `extractUniqueBasic` uses `StringBuilder.indexOf` ($O(n^2)$ worst case); `boolean[128]` / `LinkedHashSet` achieves **$O(n)$**.

### Likely Exam Questions & Crisp Short Answers

*(Representative practice questions derived from syllabus concepts; not drawn from real past papers.)*

1. **Q: Differentiate between `String`, `StringBuilder`, and `StringBuffer`.**
   **A:** `String` is immutable and thread-safe (pooled in the SCP). `StringBuilder` is mutable, non-synchronized, and fastest for single-threaded edits. `StringBuffer` is mutable and synchronized (thread-safe, slower due to locking).

2. **Q: Explain the output of `String a = "Java"; String b = new String("Java"); System.out.println((a == b) + " " + a.equals(b));`.**
   **A:** Prints `false true`. `a` refers to the SCP literal while `b` creates a distinct heap object (`==` is `false`), yet both hold identical characters (`.equals()` is `true`).

3. **Q: What is the initial capacity of `new StringBuilder()`, and what does it become after appending 17 characters?**
   **A:** Initial capacity is `16`. After appending the 17th character, it expands using `(oldCapacity * 2) + 2` = `(16 * 2) + 2 = 34`.

4. **Q: Why is `Integer a = 100, b = 100; a == b` `true`, whereas `Integer c = 200, d = 200; c == d` is `false`?**
   **A:** Java caches boxed `Integer` objects in the range **`-128` to `127`**. `100` reuses the cached instance, whereas `200` allocates two separate objects. Always compare wrappers with `.equals()`.

5. **Q: Why should `String` concatenation with `+` be avoided inside loops?**
   **A:** Because `String` is immutable, each iteration allocates a new object and copies all prior characters, giving $\Theta(n^2)$ total time and heavy garbage collection. `StringBuilder` runs in amortized $O(n)$ time.

6. **Q: What is the time complexity of `unique.indexOf(String.valueOf(ch)) == -1` vs `LinkedHashSet<Character>` for unique character extraction?**
   **A:** `StringBuilder.indexOf` scans previously kept characters linearly, giving $O(n^2)$ worst-case time. `LinkedHashSet` checks membership in $O(1)$ average time, giving **$O(n)$** total time while preserving insertion order.
