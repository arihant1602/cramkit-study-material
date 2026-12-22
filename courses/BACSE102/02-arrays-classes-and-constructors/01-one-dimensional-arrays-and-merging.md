---
title: "One-Dimensional Arrays and Merging"
summary: "Covers 1D array heap memory layout, reference semantics, copying, aliasing traps, sorted and unsorted array merging, and Indicative Experiment 2a."
---

> [!NOTE]
> **Lab Syllabus Mapping:** This module covers **Indicative Experiments 2 and 3** of **BACSE102 — Problem Solving using Java** (`L = 0, T = 0, P = 4, C = 2`). This topic covers 1D array fundamentals and **Experiment 2a (Calculating Total Distance from Merged Daily Step Counts)**.

---

## 1. Intuition: Numbered Lockers in One Contiguous Row

An array works like a fixed row of identical lockers numbered starting at `0`.

- **Fixed capacity:** Once built with `new int[5]`, you cannot add a 6th locker or shrink to 4.

- **Same element type:** Every locker holds the exact same type (all `int`, or all `String` references).

- **Instant access:** Given index `i`, Java computes the exact address in **$O(1)$** constant time without scanning earlier slots.

- **Two-part storage:**
  - The **array variable** (on the **stack**) stores only the reference (address).
  - The **array object itself** (on the **heap**) stores the `length` header and the contiguous elements.

```mermaid
flowchart LR
    Ref["Stack: scores (reference)"] --> Obj["Heap: int[] object | length = 4 | [0]=10 | [1]=20 | [2]=30 | [3]=40"]
```

---

## 2. Formal Definition, Declaration, and Initialization

Formally, a 1D array in Java is a **heap-allocated, fixed-length object** whose elements are indexed from `0` to `arr.length - 1`.

### Declaration vs Allocation

- **Preferred declaration syntax:** `int[] scores;` (keeps the type `int[]` visually together).

- **C-style syntax (legal, avoid):** `int scores[];` (valid in Java, discouraged in style guides).

- **Notice:** Declaration alone creates **no** array object — only a reference variable.

### Three Ways to Initialize

- **Dynamic allocation with defaults:**
  - `int[] arr = new int[5];` allocates 5 slots filled with `0`.

- **Array literal (shorthand, declaration line only):**
  - `int[] arr = {10, 20, 30};` infers `length = 3`.

- **Anonymous array (works anywhere, including reassignment or method calls):**
  - `arr = new int[]{40, 50};`

```java
int[] a = new int[5];          // [0, 0, 0, 0, 0]
int[] b = {10, 20, 30};        // length 3
b = new int[]{40, 50};         // valid reassignment; length is now 2
// b = {60, 70};               // COMPILE ERROR outside declaration!
```

### Default Element Values on the Heap

Unlike local primitive variables, **every** element of a newly allocated array receives a default value automatically.

| Element Type | Default Value |
| --- | --- |
| `byte`, `short`, `int`, `long` | `0` |
| `float`, `double` | `0.0` |
| `char` | `'\u0000'` (code `0`) |
| `boolean` | `false` |
| Reference types (`String`, objects) | `null` |

*(Verified on JDK 25: `[0, 0, 0]`, `[0.0, 0.0]`, `[false, false]`, `[null, null]`.)*

### The `length` Field vs `String.length()`

- **Arrays** expose a `final` **field**: `arr.length` (no parentheses).

- **`String`** exposes a **method**: `str.length()` (parentheses required).

- **`ArrayList`** exposes a **method**: `list.size()` (covered in Module 6).

---

## 3. Traversal, Aliasing, Copying, and Bounds Safety

### Standard `for` vs Enhanced `for-each`

- **Use standard `for` (`i = 0; i < arr.length; i++`) when you need to:**
  - Read the index `i`.
  - Modify elements (`arr[i] = value;`).
  - Walk backward or skip indices.
  - Traverse two arrays in lockstep.

- **Use enhanced `for-each` (`for (int x : arr)`) when you need to:**
  - Perform a clean read-only pass from index `0` to `length - 1`.

- **Why `for-each` cannot overwrite primitive arrays:**
  - `x` receives a **copy** of the element's value.
  - Writing `x = 0;` overwrites only that temporary local variable, leaving `arr` untouched.

### Aliasing Trap vs True Copying

Assigning one array variable to another (`int[] alias = a;`) does **not** duplicate the array. Both stack variables point to the **same heap object**.

```mermaid
flowchart LR
    A["Stack: a"] --> H1["Heap Object #1: [99, 20, 30]"]
    AL["Stack: alias"] --> H1
    CP["Stack: copy"] --> H2["Heap Object #2: [10, 20, 30]"]
```

- **Mutating via `alias[0] = 99`:** Immediately changes `a[0]` to `99`.

- **Reference equality (`a == alias`):** Evaluates to `true` (same address).

- **Content equality (`Arrays.equals(a, copy)`):** Compares element by element, unlike `a == copy` or `a.equals(copy)` (both compare references on arrays!).

### Comparing All Four Copying Methods

| Method | Creates New Array? | Typical Use |
| --- | --- | --- |
| `int[] b = a;` | No (**alias**) | Sharing same array intentionally (risky!) |
| Manual `for` loop | Yes | Learning mechanics or transforming values while copying |
| `Arrays.copyOf(src, newLen)` | Yes | Clone full array, truncate, or pad with default values |
| `System.arraycopy(src, sPos, dst, dPos, len)` | Copies into existing `dst` | Fast native block copy into specific offsets (ideal for merging) |
| `src.clone()` | Yes (shallow for object/2D arrays) | Quick clone of 1D primitive arrays |

### Runtime Bounds Checking

- **Valid indices:** `0` through `arr.length - 1` inclusive.

- **Off-by-one (`i <= arr.length`) or negative index (`arr[-1]`):** Throws `ArrayIndexOutOfBoundsException` at **runtime** (not compile time!).

- **Negative array size (`new int[-3]`):** Throws `NegativeArraySizeException` at runtime.

- **Null array reference (`int[] x = null; x.length`):** Throws `NullPointerException`.

### Verified Core Mechanics Demo (`ArrayBasicsDemo.java`, JDK 25)

```java
import java.util.Arrays;

public class ArrayBasicsDemo {
    public static void main(String[] args) {
        // Default values for heap-allocated arrays
        int[] nums = new int[3];
        double[] dbl = new double[2];
        boolean[] flags = new boolean[2];
        String[] words = new String[2];
        System.out.println("defaults: " + Arrays.toString(nums) + " "
                + Arrays.toString(dbl) + " " + Arrays.toString(flags) + " "
                + Arrays.toString(words));

        // Aliasing vs copying
        int[] a = {10, 20, 30};
        int[] alias = a;           // SAME array object on heap
        int[] copy = Arrays.copyOf(a, a.length); // NEW array object
        alias[0] = 99;
        System.out.println("a after alias[0]=99: " + Arrays.toString(a));
        System.out.println("copy after alias[0]=99: " + Arrays.toString(copy));
        System.out.println("a == alias: " + (a == alias));
        System.out.println("a == copy: " + (a == copy));
        System.out.println("Arrays.equals(a, copy): " + Arrays.equals(a, copy));

        // System.arraycopy
        int[] src1 = {1, 2, 3};
        int[] src2 = {4, 5};
        int[] dst = new int[src1.length + src2.length];
        System.arraycopy(src1, 0, dst, 0, src1.length);
        System.arraycopy(src2, 0, dst, src1.length, src2.length);
        System.out.println("arraycopy merged: " + Arrays.toString(dst));

        // Enhanced for-each cannot mutate primitives
        for (int x : dst) {
            x = 0; // modifies local copy only
        }
        System.out.println("after for-each x=0: " + Arrays.toString(dst));

        // Sorted two-pointer merge
        int[] s1 = {1, 4, 7, 10};
        int[] s2 = {2, 4, 8};
        int[] merged = new int[s1.length + s2.length];
        int i = 0, j = 0, k = 0;
        while (i < s1.length && j < s2.length) {
            if (s1[i] <= s2[j]) {
                merged[k++] = s1[i++];
            } else {
                merged[k++] = s2[j++];
            }
        }
        while (i < s1.length) {
            merged[k++] = s1[i++];
        }
        while (j < s2.length) {
            merged[k++] = s2[j++];
        }
        System.out.println("sorted merge: " + Arrays.toString(merged));

        // Out-of-bounds demonstration
        try {
            int bad = a[3];
            System.out.println(bad);
        } catch (ArrayIndexOutOfBoundsException e) {
            System.out.println("caught: " + e.getClass().getSimpleName() + ": " + e.getMessage());
        }
    }
}
```

**Verified Output:**

```text
defaults: [0, 0, 0] [0.0, 0.0] [false, false] [null, null]
a after alias[0]=99: [99, 20, 30]
copy after alias[0]=99: [10, 20, 30]
a == alias: true
a == copy: false
Arrays.equals(a, copy): false
arraycopy merged: [1, 2, 3, 4, 5]
after for-each x=0: [1, 2, 3, 4, 5]
sorted merge: [1, 2, 4, 4, 7, 8, 10]
caught: ArrayIndexOutOfBoundsException: Index 3 out of bounds for length 3
```

---

## 4. Merging Two Arrays: Unsorted Concatenation vs Sorted Merge

Merging appears constantly in lab exams. Keep both patterns clear in your head:

### Pattern A — Unsorted Concatenation

- **Goal:** Append all `M` elements of `arr2` directly after all `N` elements of `arr1`.

- **Result length:** `N + M`.

- **Key offset rule:** Element `arr2[j]` lands at index **`N + j`** in `merged`.

- **How:** Either two loops (`for-each` or index loop) or two `System.arraycopy` calls.

### Pattern B — Sorted Two-Pointer Merge

- **Precondition:** Both `s1` (size `N`) and `s2` (size `M`) are already sorted in ascending order.

- **Algorithm steps:**
  1. Start pointers `i = 0`, `j = 0`, `k = 0`.
  2. While both pointers remain in bounds, copy the smaller element (`<=` preserves stability) and advance that pointer plus `k`.
  3. Copy any leftover tail elements from `s1` (one `while` loop).
  4. Copy any leftover tail elements from `s2` (one `while` loop).

- **Worked trace** (`s1 = [1, 4, 7, 10]`, `s2 = [2, 4, 8]`):
  - Compare `1` vs `2` → take `1` (`i=1, j=0`).
  - Compare `4` vs `2` → take `2` (`i=1, j=1`).
  - Compare `4` vs `4` → take `s1[1]=4` (`i=2, j=1`).
  - Compare `7` vs `4` → take `4` (`i=2, j=2`).
  - Compare `7` vs `8` → take `7` (`i=3, j=2`).
  - Compare `10` vs `8` → take `8` (`i=3, j=3`, `s2` exhausted).
  - Drain remaining `s1` tail → take `10`.
  - Final result: `[1, 2, 4, 4, 7, 8, 10]`.

### Complexity Comparison

| Merge Variant | Time Complexity | Extra Space | Preserves Sorted Order? |
| --- | --- | --- | --- |
| Concatenation (loops / `arraycopy`) | $O(N + M)$ | $O(N + M)$ | Only if `max(arr1) <= min(arr2)` |
| Two-pointer sorted merge | $O(N + M)$ | $O(N + M)$ | Yes (requires sorted inputs) |
| Concatenate + `Arrays.sort` | $O((N+M)\log(N+M))$ | $O(N + M)$ | Yes (even on unsorted inputs) |

---

## 5. Indicative Experiment 2a: Total Distance from Merged Daily Step Counts

### Problem Summary

Given step counts from two consecutive days (with each step covering `1` unit of distance):

1. Read the step counts for Day 1 and Day 2.
2. Merge both days' step counts into a single array.
3. Compute the total distance covered (sum of all merged steps $\times 1$ unit).
4. Print the merged array and the total distance.

> [!WARNING]
> **Ambiguity in the syllabus statement (`BACSE102.txt`):**
> The phrasing "the number of steps a person takes on two consecutive days" does not specify input format.
> - **Array interpretation (used below, matching Module 2's 1D-array topic):** Day 1 has `N` recorded step-count segments (e.g., hourly readings) and Day 2 has `M` segments; both arrays are merged and summed.
> - **Single-integer interpretation:** If a lab portal gives only two single integers (`d1` and `d2`), merging/combining them simply reduces to `long totalDistance = (long) d1 + d2;`.
> - Also note exact prompt wording and output labels are not specified in `BACSE102.txt`.

### Complete Runnable Solution (`MergedStepCounts.java`)

```java
import java.util.Scanner;

public class MergedStepCounts {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);

        // Day 1 step-count segments
        int n = sc.nextInt();
        int[] day1 = new int[n];
        for (int i = 0; i < n; i++) {
            day1[i] = sc.nextInt();
        }

        // Day 2 step-count segments
        int m = sc.nextInt();
        int[] day2 = new int[m];
        for (int i = 0; i < m; i++) {
            day2[i] = sc.nextInt();
        }

        // Merge both arrays into one contiguous array
        int[] merged = new int[n + m];
        System.arraycopy(day1, 0, merged, 0, n);
        System.arraycopy(day2, 0, merged, n, m);

        // Sum steps using long to avoid int overflow on large totals
        long totalDistance = 0;
        System.out.print("Merged steps: ");
        for (int i = 0; i < merged.length; i++) {
            totalDistance += merged[i];
            if (i > 0) {
                System.out.print(" ");
            }
            System.out.print(merged[i]);
        }
        System.out.println();
        System.out.println("Total distance: " + totalDistance + " units");

        sc.close();
    }
}
```

### Line-by-Line Walkthrough

- **`int[] day1 = new int[n];` and `day2`:** Allocates exact-sized heap arrays for each day's readings.

- **`int[] merged = new int[n + m];`:** Allocates the combined destination array of length `n + m`.

- **`System.arraycopy(day1, 0, merged, 0, n);`:** Copies all `n` elements of `day1` into indices `0` to `n - 1`.

- **`System.arraycopy(day2, 0, merged, n, m);`:** Copies all `m` elements of `day2` into indices `n` to `n + m - 1`.

- **`long totalDistance = 0;`:** Uses `long` so summing large step counts cannot overflow 32-bit `int`.

- **`if (i > 0) System.out.print(" ");`:** Separates values cleanly with **no trailing space**.

- **Complexity:** **$O(N + M)$** time and **$O(N + M)$** extra space.

### Verified Test Cases (JDK 25)

#### Test Case 1 — Standard Two-Day Merge

**Input:**

```text
3
1200 2500 1800
2
3000 1500
```

**Steps:** `1200 + 2500 + 1800 + 3000 + 1500 = 10000`.

**Actual Output:**

```text
Merged steps: 1200 2500 1800 3000 1500
Total distance: 10000 units
```

#### Test Case 2 — Empty Second Day (`m = 0`)

**Input:**

```text
2
4000 2000
0
```

**Steps:** `new int[0]` is completely legal in Java; `System.arraycopy` copies `0` elements safely.

**Actual Output:**

```text
Merged steps: 4000 2000
Total distance: 6000 units
```

---

## 6. Common Mistakes and Misconceptions

- **Using `arr.length()` with parentheses:**
  - Arrays use the **field** `arr.length`, not a method. Only `String` uses `.length()`.

- **Looping with `i <= arr.length`:**
  - Last valid index is `arr.length - 1`. Using `<=` triggers `ArrayIndexOutOfBoundsException` on the final step.

- **Thinking `int[] b = a;` creates a copy:**
  - It creates an **alias** pointing to the exact same heap array. Use `Arrays.copyOf` or `System.arraycopy` for an independent copy.

- **Using `a.equals(b)` or `a == b` to compare array contents:**
  - Arrays inherit `Object.equals`, so **both** check reference identity! Always use `Arrays.equals(a, b)` for 1D arrays.

- **Trying to modify elements inside an enhanced `for-each` loop:**
  - Reassigning the loop variable (`x = 0`) changes only the local copy, never the underlying array slot.

- **Overwriting `day1` when merging `day2`:**
  - Copying `day2` to destination index `0` instead of `n` erases `day1`. Always start `day2` at offset `day1.length`.

- **Printing an array directly (`System.out.println(arr)`):**
  - Prints a type-hash string like `[I@6d03e736`. Use `Arrays.toString(arr)` or a loop instead.

---

## 7. Exam Notes

### Memorisation Checklist

- [ ] Arrays are fixed-size heap objects indexed `0` to `arr.length - 1` (`length` is a field, not a method).
- [ ] Heap array defaults: `0` (integers), `0.0` (floats/doubles), `'\u0000'` (`char`), `false` (`boolean`), `null` (references).
- [ ] `b = a` creates an **alias**; `Arrays.copyOf(a, a.length)` and `System.arraycopy` copy elements.
- [ ] Compare 1D array contents with `Arrays.equals(a, b)` (never `==` or `a.equals(b)`).
- [ ] Enhanced `for-each` cannot alter primitive array elements or provide indices.
- [ ] `System.arraycopy(src, srcPos, dst, dstPos, length)` copies `length` items in native code.
- [ ] Both unsorted concatenation and two-pointer sorted merge run in **$O(N + M)$** time and **$O(N + M)$** space.
- [ ] Zero-length arrays (`new int[0]`) are valid; negative length throws `NegativeArraySizeException`.

### Likely Exam Questions & Crisp Short Answers

*(Representative practice questions derived from syllabus concepts; not drawn from real past papers.)*

1. **Q: Differentiate between `arr.length`, `str.length()`, and `list.size()`.**
   **A:** `arr.length` is a `final` field on Java arrays, `str.length()` is a method on `String`, and `list.size()` is a method on `Collection` types such as `ArrayList`.

2. **Q: Why does `int[] b = a; b[0] = 99;` also change `a[0]`?**
   **A:** Assignment copies the **reference** (heap address), not the array elements. Both `a` and `b` are aliases pointing to the same array object on the heap.

3. **Q: What happens when you compare two distinct arrays `{1, 2}` and `{1, 2}` using `a == b`, `a.equals(b)`, and `Arrays.equals(a, b)`?**
   **A:** `a == b` is `false`, `a.equals(b)` is `false` (arrays do not override `Object.equals`), and `Arrays.equals(a, b)` is `true` (compares element values).

4. **Q: Why does `for (int x : arr) { x = x * 2; }` leave `arr` unchanged?**
   **A:** In an enhanced `for-each` loop over primitives, `x` holds a local copy of each element's value. Reassigning `x` never writes back to the array slot.

5. **Q: State the exact parameter order of `System.arraycopy`.**
   **A:** `System.arraycopy(Object src, int srcPos, Object dest, int destPos, int length)`.

6. **Q: What is the time and space complexity of merging two sorted arrays of sizes `N` and `M`?**
   **A:** **$O(N + M)$** time and **$O(N + M)$** extra space using two pointers (`i` and `j`) plus trailing drain loops for whichever array still has leftover elements.
