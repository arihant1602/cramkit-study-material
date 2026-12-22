---
title: "HashMap and Statistical Computation"
summary: "Covers HashMap bucket internals, treeification, load factor, Map implementations comparison, modern Map helpers, mutable-key trap, median derivation, and Indicative Experiment 15."
---

> [!NOTE]
> **Lab Syllabus Mapping:** This module covers **Indicative Experiments 13, 14, and 15** of **BACSE102 — Problem Solving using Java** (`L = 0, T = 0, P = 4, C = 2`). This topic covers key–value hash maps and median computation for **Experiment 15 (Calculating Median Temperature from City Data using `HashMap`)**.

---

## 1. Intuition: Instant Mailboxes via Hashing

Instead of scanning every city name in a list to find `"Chennai"` ($O(n)$), a **`HashMap`** computes a number (**hash code**) from the key and jumps straight to the matching **bucket** slot in **$O(1)$ average time**!

---

## 2. `HashMap<K, V>` Internals (JDK 8+)

- **Default initial capacity:** `16` buckets (always a **power of 2** so bucket index is fast bitwise `hash & (cap - 1)`).

- **Default load factor:** `0.75` — when `size > capacity * 0.75` (threshold `12` at capacity `16`), capacity **doubles** (`16 → 32 → 64`) and all entries rehash.

- **Hash spreading:** Mixes upper hash bits downward (`(h = key.hashCode()) ^ (h >>> 16)`) to reduce collisions.

- **Collision handling & treeification (Java 8+):**
  - Buckets start as singly linked lists.
  - When a single bucket reaches **`TREEIFY_THRESHOLD = 8`** **AND** table capacity is at least **`MIN_TREEIFY_CAPACITY = 64`**, that bucket converts into a **Red-Black Tree** — improving worst-case lookup from $O(n)$ to **$O(\log n)$**!

- **Mandatory key contract:** If `a.equals(b)`, then `a.hashCode() == b.hashCode()`. Never mutate a key's fields used in `hashCode()`/`equals()` after inserting it (otherwise the entry becomes permanently **lost** in the wrong bucket!).

---

## 3. Comparing All Five Java `Map` Implementations

| Map Class | Ordering | `null` Keys | `null` Values | Thread-Safe? | Avg `get`/`put` |
| --- | --- | --- | --- | --- | --- |
| `HashMap` | Unordered | **1 allowed** | Allowed | No | **$O(1)$** |
| `LinkedHashMap` | Insertion (or access) order | 1 allowed | Allowed | No | $O(1)$ |
| `TreeMap` | **Sorted** by key (`Comparable`/`Comparator`) | **NO (`NPE`!)** | Allowed | No | $O(\log n)$ |
| `Hashtable` (legacy) | Unordered | NO (`NPE`) | NO (`NPE`) | Yes (coarse lock) | $O(1)$ |
| `ConcurrentHashMap` | Unordered | **NO (`NPE`)** | **NO (`NPE`)** | **Yes (scalable)** | **$O(1)$** |

### Subtle `Map` Traps (Verified on JDK 25)

- **`put(k, v)` returns the PREVIOUS value** (or `null` if key was absent) — NOT `void`!

- **`Map` is NOT directly iterable:** `for (Map.Entry<K, V> e : map)` fails to compile! Iterate **`map.entrySet()`** (best for both key + value), `map.keySet()`, or `map.values()`.

- **`TreeMap` uniqueness uses `compareTo() == 0`**, NOT `equals()`! Two distinct keys comparing as `0` collapse into one entry.

- **Modern helpers (Java 8+):**
  - `map.getOrDefault(key, 0)`
  - `map.computeIfAbsent(city, k -> new ArrayList<>()).add(temp)`
  - `map.merge(word, 1, Integer::sum)`

### Verified `MapTrapsDemo` Output (JDK 25)

```text
first put: null
second put: 1
Chennai median: 35.0
TreeMap sorted keys: {A=1, B=2}, first=A
TreeMap null key threw: NullPointerException
```

---

## 4. Indicative Experiment 15: Median Temperature from City `HashMap`

### Median Formula (After Sorting Ascending)

Let the sorted list of $k$ temperature readings be $x_0 \le x_1 \le \cdots \le x_{k-1}$ (0-indexed), with `mid = k / 2`:

- **Odd count ($k$ odd):** $\text{median} = x_{\text{mid}}$

- **Even count ($k$ even):** $\text{median} = \frac{x_{\text{mid}-1} + x_{\text{mid}}}{2.0}$

*(Remember `/ 2.0` — never integer truncation!)*

> [!WARNING]
> **Ambiguities in the syllabus statement (`BACSE102.txt`):**
> `BACSE102.txt` states "each city's entry consists of temperature readings" without fixing whether each city maps to **one single `Double`** or a **`List<Double>`**.
> - The primary runnable program below uses **`HashMap<String, Double>`** (one reading per city, computing the overall median across cities).
> - For multiple readings per city, swap to **`HashMap<String, List<Double>>`** populated via `multi.computeIfAbsent(city, k -> new ArrayList<>()).add(temp)` (shown in `MapTrapsDemo` above) and pass either each city's list or a flattened list into `computeMedian(values)`!

### Complete Runnable Solution (`MedianTemperatureApp.java`)

```java
import java.util.ArrayList;
import java.util.Collections;
import java.util.HashMap;
import java.util.List;
import java.util.Locale;
import java.util.Map;
import java.util.Scanner;

public class MedianTemperatureApp {
    static double computeMedian(List<Double> values) {
        if (values.isEmpty()) {
            throw new IllegalArgumentException("Cannot compute median of empty data.");
        }
        List<Double> sorted = new ArrayList<>(values);
        Collections.sort(sorted);
        int size = sorted.size();
        int mid = size / 2;

        if (size % 2 == 1) {
            return sorted.get(mid);
        } else {
            return (sorted.get(mid - 1) + sorted.get(mid)) / 2.0;
        }
    }

    public static void main(String[] args) {
        try (Scanner sc = new Scanner(System.in)) {
            int n = Integer.parseInt(sc.nextLine().trim());
            if (n <= 0) {
                System.out.println("No city data provided.");
                return;
            }

            Map<String, Double> cityTemps = new HashMap<>();
            for (int i = 0; i < n; i++) {
                String city = sc.next();
                double temp = sc.nextDouble();
                cityTemps.put(city, temp);
            }

            List<Double> allTemps = new ArrayList<>(cityTemps.values());
            double median = computeMedian(allTemps);
            System.out.printf(Locale.US, "Median temperature: %.2f%n", median);
        }
    }
}
```

### Verified Test Cases (JDK 25)

| Input | Sorted Values | Actual Output |
| --- | --- | --- |
| `3` / `Delhi 38.5` / `Mumbai 31.2` / `Shimla 19.0` | `[19.0, 31.2, 38.5]` (odd) | `Median temperature: 31.20` |
| `4` / `Delhi 38.0` / `Mumbai 32.0` / `Chennai 36.0` / `Shimla 20.0` | `[20.0, 32.0, 36.0, 38.0]` (even: `(32+36)/2.0`) | `Median temperature: 34.00` |
| `0` | Empty guard | `No city data provided.` |

- **Complexity:** Insertion is **$O(n)$** average; sorting takes **$O(n \log n)$** time and **$O(n)$** space.

---

## 5. Common Mistakes and Misconceptions

- **Forgetting to sort before picking the middle element:**
  - `HashMap.values()` has **no guaranteed order** — always copy to a `List` and sort first!

- **Using `map.add(k, v)` or iterating `for (Entry e : map)`:**
  - Use **`map.put(k, v)`** and **`map.entrySet()`**!

- **Inserting `null` keys into `TreeMap` or `ConcurrentHashMap`:**
  - Compiles cleanly, then crashes with `NullPointerException` at runtime.

- **Mutating a key object after `map.put(key, val)`:**
  - Its `hashCode()` changes, making the entry unreachable in future `get()` calls! Use immutable keys (`String`, `Integer`, `record`).

- **Computing even-length median without copying (`Collections.sort` on caller's list):**
  - Copying first (`new ArrayList<>(values)`) keeps `computeMedian` side-effect-free.

---

## 6. Exam Notes

### Memorisation Checklist

- [ ] `HashMap`: initial capacity `16`, load factor `0.75`, doubles when exceeded; treeifies bucket at `8` entries when table capacity `>= 64`.
- [ ] `HashMap` (1 `null` key, $O(1)$) vs `LinkedHashMap` (insertion order) vs `TreeMap` (sorted, NO `null` keys, $O(\log n)$) vs `ConcurrentHashMap` (thread-safe, NO `null` keys/values).
- [ ] `map.put(k, v)` returns the **previous value** (or `null`).
- [ ] Always iterate via **`map.entrySet()`** (never directly over `map`).
- [ ] Never use mutable objects as `HashMap` keys.
- [ ] Median of sorted list of size `n`: odd → `list.get(n / 2)`; even → `(list.get(n/2 - 1) + list.get(n/2)) / 2.0`.

### Likely Exam Questions & Crisp Short Answers

*(Representative practice questions derived from syllabus concepts; not drawn from real past papers.)*

1. **Q: Explain `HashMap` resizing and Java 8+ treeification.**
   **A:** Starting at capacity `16` and load factor `0.75`, `HashMap` doubles its bucket array once `size > 12`. If a single bucket hits `8` entries while table capacity is at least `64`, that linked list converts into a Red-Black Tree ($O(\log n)$ worst-case lookup).

2. **Q: What does `m.put("X", 1)` followed by `m.put("X", 2)` print?**
   **A:** `null` then `1`, because `put` returns the **previous** value mapped to that key (or `null` if absent).

3. **Q: Why does `TreeMap.put(null, 1)` throw `NullPointerException` while `HashMap.put(null, 1)` succeeds?**
   **A:** `HashMap` places a single `null` key directly in bucket `0` without hashing. `TreeMap` must compare keys using `compareTo` / `Comparator`, which cannot compare `null`.

4. **Q: Why should `HashMap` keys be immutable?**
   **A:** Mutating fields used in `hashCode()`/`equals()` after insertion changes the key's computed bucket, leaving the entry permanently stranded and unfindable by `get()` or `remove()`.
