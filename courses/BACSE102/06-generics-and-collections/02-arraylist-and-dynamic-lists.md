---
title: "ArrayList and Dynamic Lists"
summary: "Covers the Java Collection Framework hierarchy, ArrayList internals and resizing, ArrayList vs LinkedList vs array, ConcurrentModificationException, Comparable vs Comparator, and Indicative Experiment 14."
---

> [!NOTE]
> **Lab Syllabus Mapping:** This module covers **Indicative Experiments 13, 14, and 15** of **BACSE102 — Problem Solving using Java** (`L = 0, T = 0, P = 4, C = 2`). This topic covers dynamic lists and sorting for **Experiment 14 (Student Registration System using `ArrayList`)**.

---

## 1. Intuition: Expandable Shelf vs Linked Train

- **Plain array (`String[]`):** Fixed size — once full, you manually allocate a bigger array and copy everything.

- **`ArrayList<String>`:** Automatically manages that resizable backing array behind the scenes!

- **`LinkedList<String>`:** Doubly-linked train cars — cheap to hook/unhook at ends, slow to jump to car #500.

---

## 2. Java Collection Framework (JCF) Hierarchy

Notice that **`Map` does NOT extend `Collection`** — it forms its own root hierarchy!

```mermaid
flowchart TD
    Iter["Iterable"] --> Coll["Collection"]
    Coll --> List["List (ArrayList, LinkedList)"]
    Coll --> Set["Set (HashSet, LinkedHashSet, TreeSet)"]
    Coll --> Queue["Queue / Deque (ArrayDeque, PriorityQueue)"]
    Map["Map (separate root: HashMap, LinkedHashMap, TreeMap)"]
```

---

## 3. `ArrayList` Internals & Comparison Table

### How `ArrayList` Grows

- **Default initial capacity:** `10` (allocated lazily on the first `add`).

- **Resize formula when full:** **`newCapacity = oldCapacity + (oldCapacity >> 1)`** (grows by **1.5×**!).

- **Why `add(elem)` is amortized $O(1)$:** Resizes happen exponentially rarely, so copying cost averages out to constant time per append.

### Array vs `ArrayList` vs `LinkedList`

| Operation / Feature | `T[]` Array | `ArrayList<T>` | `LinkedList<T>` |
| --- | --- | --- | --- |
| Size | Fixed | Dynamic (**1.5×** resize) | Dynamic (node per item) |
| Primitives allowed? | **Yes** | No (wrappers only) | No (wrappers only) |
| Random access `get(i)` | **$O(1)$** | **$O(1)$** | $O(n)$ |
| Append at end | N/A | **Amortized $O(1)$** | $O(1)$ |
| Insert/remove at front (`0`) | N/A | $O(n)$ (shifts right/left) | **$O(1)$** |
| Memory overhead | Lowest | Compact array | High (`prev` + `next` pointers) |

### Essential `List` Methods

- **`add(e)`**, **`add(index, e)`**, **`get(index)`**, **`set(index, e)`**, **`remove(index)`**, **`remove(Object)`**, **`size()`**, **`isEmpty()`**, **`contains(o)`**, **`indexOf(o)`**, **`clear()`**.

---

## 4. Safe Iteration, `remove()` Trap, and Sorting

### The `List<Integer>.remove()` Overload Trap

- `List` defines **two** overloads: `E remove(int index)` and `boolean remove(Object o)`.

- On `List<Integer>`, **`nums.remove(1)` removes INDEX `1`**, NOT the integer value `1`!

- To remove value `1`, pass **`nums.remove(Integer.valueOf(1))`**.

### `ConcurrentModificationException` (Fail-Fast Iterators)

- Calling `list.remove(x)` or `list.add(x)` directly inside an enhanced **`for-each`** loop throws **`ConcurrentModificationException`** at runtime!

- **Safe fixes:**
  1. Explicit **`Iterator`**: call `it.next()` first, then **`it.remove()`**.
  2. **`list.removeIf(name -> name.startsWith("A"));`** (Java 8+, concise and safe!).

### `Comparable<T>` vs `Comparator<T>`

| Feature | `Comparable<T>` | `Comparator<T>` |
| --- | --- | --- |
| Package | `java.lang` (auto-imported) | `java.util` |
| Method | `public int compareTo(T other)` | `public int compare(T o1, T o2)` |
| Role | Single **natural** order (inside class) | Multiple **custom** orders (lambda / helper class) |
| Floating-point / int safety | Use `Integer.compare` / `Double.compare` | Never cast `(int)(a - b)`! (`0.6` truncates to `0`!) |

*(Remember: interface methods are implicitly `public` — omitting `public` on `compareTo`/`compare` fails to compile!)*

### Verified List Traps & Sorting Demo (`ListTrapsDemo`, JDK 25)

```java
// remove(int) vs remove(Object) trap
List<Integer> nums = new ArrayList<>(Arrays.asList(10, 20, 30, 1));
nums.remove(1);                   // removes INDEX 1 (value 20)
nums.remove(Integer.valueOf(1));  // removes OBJECT value 1
System.out.println("After removes: " + nums);

// Safe removal with Iterator
List<String> names = new ArrayList<>(Arrays.asList("Ana", "Bob", "Al"));
Iterator<String> it = names.iterator();
while (it.hasNext()) {
    if (it.next().startsWith("A")) {
        it.remove();
    }
}
System.out.println("After iterator.remove(): " + names);

// Sorting with Comparator (safe length then alphabetical)
List<String> words = new ArrayList<>(Arrays.asList("pear", "fig", "apple", "kiwi"));
Collections.sort(words, Comparator.comparingInt(String::length).thenComparing(Comparator.naturalOrder()));
System.out.println("Sorted: " + words);
```

**Verified Output:**

```text
After removes: [10, 30]
After iterator.remove(): [Bob]
Sorted: [fig, kiwi, pear, apple]
```

---

## 5. Indicative Experiment 14: Student Registration System (`ArrayList`)

### Problem Summary (`BACSE102.txt`)

Raman wants a program using `ArrayList` to:

1. Read student names into an **`ArrayList<String>`**.
2. Read an index from the user.
3. Retrieve and display the student's name at that index safely.

> [!WARNING]
> **Ambiguities in the syllabus statement (`BACSE102.txt`):**
> Input format (fixed count `N` vs sentinel `"done"`), 0-based vs 1-based indexing, and exact invalid-index message are unspecified. The solution below reads `N`, then `N` full-line names (`nextLine()` preserves spaces in names!), then a **0-based** index with full bounds checking.

### Complete Runnable Solution (`StudentRegistryApp.java`)

```java
import java.util.ArrayList;
import java.util.Scanner;

public class StudentRegistryApp {
    public static void main(String[] args) {
        try (Scanner sc = new Scanner(System.in)) {
            int n = Integer.parseInt(sc.nextLine().trim());
            if (n < 0) {
                System.out.println("Invalid count: must be non-negative.");
                return;
            }

            ArrayList<String> students = new ArrayList<>();
            for (int i = 0; i < n; i++) {
                students.add(sc.nextLine().trim());
            }

            int index = Integer.parseInt(sc.nextLine().trim());
            if (index < 0 || index >= students.size()) {
                System.out.println("Invalid index: " + index + " (valid: 0 to " + (students.size() - 1) + ")");
            } else {
                System.out.println("Student at index " + index + ": " + students.get(index));
            }
        } catch (NumberFormatException e) {
            System.out.println("Invalid numeric input: " + e.getMessage());
        }
    }
}
```

### Verified Test Cases (JDK 25)

| Input | Actual Output |
| --- | --- |
| `3` / `Aarav` / `Diya` / `Kabir` / `1` | `Student at index 1: Diya` |
| `2` / `Aarav` / `Diya` / `5` | `Invalid index: 5 (valid: 0 to 1)` |

- **Complexity:** Registration is amortized **$O(N)$** time and **$O(N)$** space; index lookup `students.get(index)` is **$O(1)$**.

---

## 6. Common Mistakes and Misconceptions

- **Calling `list.remove(5)` on `List<Integer>` expecting to remove value `5`:**
  - Deletes **index** `5`! Use `list.remove(Integer.valueOf(5))`.

- **Modifying an `ArrayList` structurally inside enhanced `for-each`:**
  - Throws `ConcurrentModificationException`. Use `Iterator.remove()` or `removeIf`.

- **Mixing `sc.nextInt()` and `sc.nextLine()` for names:**
  - Leaves `\n` in the buffer and inserts an empty student name `""`! Reading lines via `Integer.parseInt(sc.nextLine().trim())` avoids the trap cleanly.

- **Returning `(int)(a - b)` inside `Comparator` for `double` values:**
  - Truncates `0.6` to `0` (false equality!). Always use `Double.compare(a, b)`.

- **Forgetting `students.size()` instead of `students.length`:**
  - Lists use `.size()`, arrays use `.length`, strings use `.length()`.

---

## 7. Exam Notes

### Memorisation Checklist

- [ ] `Map` does **NOT** extend `Collection`.
- [ ] `ArrayList`: default capacity `10`, growth **`1.5×`** (`old + (old >> 1)`), `get(i)` = **$O(1)$**, `add` = amortized **$O(1)$**, middle insert/remove = **$O(n)$**.
- [ ] `List<Integer>.remove(1)` removes **index `1`**; use `Integer.valueOf(1)` to remove value `1`.
- [ ] Avoid `ConcurrentModificationException`: use `Iterator.remove()` or `removeIf()`.
- [ ] `Comparable` (`java.lang`, `compareTo`) vs `Comparator` (`java.util`, `compare`) — always mark `public` and use `Integer.compare` / `Double.compare`.

### Likely Exam Questions & Crisp Short Answers

*(Representative practice questions derived from syllabus concepts; not drawn from real past papers.)*

1. **Q: Compare `ArrayList` and `LinkedList` on random access, end append, and front insertion.**
   **A:** `ArrayList`: `get(i)` is $O(1)$, append is amortized $O(1)$, front insert is $O(n)$. `LinkedList`: `get(i)` is $O(n)$, append is $O(1)$, front insert is $O(1)$.

2. **Q: On `List<Integer> nums = new ArrayList<>(List.of(10, 20, 1))`, what does `nums.remove(1)` delete?**
   **A:** Index `1` (value `20`), because Java prefers the exact primitive overload `remove(int)` over autoboxing to `remove(Object)`. Use `nums.remove(Integer.valueOf(1))` to delete value `1`.

3. **Q: How do you safely remove matching items while iterating over an `ArrayList`?**
   **A:** Use an explicit `Iterator` and call `it.remove()` (after `it.next()`), or call `list.removeIf(predicate)`. Removing directly inside `for-each` throws `ConcurrentModificationException`.

4. **Q: Differentiate `Comparable<T>` and `Comparator<T>`.**
   **A:** `Comparable` (`java.lang`) defines a single natural order inside the class via `public int compareTo(T o)`. `Comparator` (`java.util`) defines external custom orders via `public int compare(T a, T b)`.
