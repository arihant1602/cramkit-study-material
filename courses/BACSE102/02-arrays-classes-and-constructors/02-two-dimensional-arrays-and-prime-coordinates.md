---
title: "Two-Dimensional Arrays and Prime Coordinates"
summary: "Covers Java 2D arrays as arrays-of-arrays, memory layout, jagged arrays, row-major traversal, matrix operations, shallow-copy traps, and Indicative Experiment 2b."
---

> [!NOTE]
> **Lab Syllabus Mapping:** This module covers **Indicative Experiments 2 and 3** of **BACSE102 — Problem Solving using Java** (`L = 0, T = 0, P = 4, C = 2`). This topic covers 2D arrays and **Experiment 2b (Identifying and Locating Prime Numbers in a 2D Grid)**.

---

## 1. Intuition: Java Has "Arrays of Arrays", Not Flat C Grids

In C, a 2D array `int a[3][4]` is one single flat rectangle of 12 integers in memory.

Java works differently: a 2D array `int[][] grid` is **an outer 1D array whose slots hold references to separate inner 1D row arrays** on the heap.

- **Outer array (`grid`):** Stores `rows` references (`grid[0]`, `grid[1]`, `grid[2]`).

- **Each inner array (`grid[r]`):** Is an independent `int[]` object on the heap with its **own** `.length`.

- **Why this matters:** Rows do not even have to be the same length — giving Java natural **jagged arrays**.

```mermaid
flowchart LR
    Ref["Stack: grid"] --> Outer["Heap Outer int[][]: length = 3"]
    Outer --> R0["Row 0 int[]: [1, 2, 4]"]
    Outer --> R1["Row 1 int[]: [5, 6, 7]"]
    Outer --> R2["Row 2 int[]: [9, 10, 11]"]
```

---

## 2. Declaration, Allocation, and Jagged Arrays

### Rectangular 2D Arrays

- **Allocate with defaults (`0`):** `int[][] grid = new int[3][4];` (3 rows, 4 columns).

- **Literal initialization:**

```java
int[][] matrix = {
    {1, 2, 3},
    {4, 5, 6},
    {7, 8, 9}
};
```

- **Dimension sizes:**
  - Number of rows: **`grid.length`** (never hardcode `rows` inside helper methods).
  - Number of columns in row `r`: **`grid[r].length`** (works for both rectangular AND jagged arrays!).

### Jagged (Ragged) Arrays

Because each row is a separate heap object, you can leave the second dimension blank (`new int[3][]`) and allocate different lengths per row.

```java
public class JaggedArrayDemo {
    public static void main(String[] args) {
        int[][] jagged = new int[3][];
        jagged[0] = new int[]{10, 20};
        jagged[1] = new int[]{30, 40, 50, 60};
        jagged[2] = new int[]{70};

        for (int r = 0; r < jagged.length; r++) {
            System.out.print("Row " + r + " (len=" + jagged[r].length + "): ");
            for (int c = 0; c < jagged[r].length; c++) {
                System.out.print(jagged[r][c] + " ");
            }
            System.out.println();
        }
    }
}
```

**Verified Output (JDK 25):**

```text
Row 0 (len=2): 10 20 
Row 1 (len=4): 30 40 50 60 
Row 2 (len=1): 70 
```

- **Watch out for `new int[3][]` defaults:**
  - Until you assign `jagged[r] = new int[k]`, every row slot holds **`null`**.
  - Accessing `jagged[0][0]` before allocating row `0` throws **`NullPointerException`**.

- **Illegal syntax:** `new int[][4]` does **not** compile — Java always requires the outer dimension first.

---

## 3. Traversal Patterns and Common Matrix Operations

### Row-Major vs Column-Major Traversal

- **Row-major (standard & cache-friendly):** Outer loop over row `r`, inner loop over column `c` (`grid[r][c]`). Reads contiguous elements inside each inner row array.

- **Column-major:** Outer loop over column `c`, inner loop over row `r` (`grid[r][c]`). Safe on rectangular matrices (`grid[0].length`), **unsafe** on jagged arrays without checking `c < grid[r].length`.

- **Enhanced `for-each` for 2D read-only traversal:**

```java
for (int[] row : grid) {
    for (int val : row) {
        System.out.print(val + " ");
    }
    System.out.println();
}
```

### Core Matrix Patterns (`MatrixOpsDemo.java`, Verified on JDK 25)

```java
public class MatrixOpsDemo {
    public static void main(String[] args) {
        int[][] m = {
            {1, 2, 3},
            {4, 5, 6},
            {7, 8, 9}
        };

        // Row sums
        for (int r = 0; r < m.length; r++) {
            int rowSum = 0;
            for (int c = 0; c < m[r].length; c++) {
                rowSum += m[r][c];
            }
            System.out.println("Row " + r + " sum = " + rowSum);
        }

        // Main diagonal and anti-diagonal sums (square matrix)
        int mainDiag = 0, antiDiag = 0;
        int n = m.length;
        for (int i = 0; i < n; i++) {
            mainDiag += m[i][i];
            antiDiag += m[i][n - 1 - i];
        }
        System.out.println("Main diagonal = " + mainDiag + ", Anti-diagonal = " + antiDiag);

        // Transpose (R x C becomes C x R)
        int[][] t = new int[m[0].length][m.length];
        for (int r = 0; r < m.length; r++) {
            for (int c = 0; c < m[r].length; c++) {
                t[c][r] = m[r][c];
            }
        }
        System.out.println("Transpose row 0: " + t[0][0] + " " + t[0][1] + " " + t[0][2]);
    }
}
```

**Verified Output:**

```text
Row 0 sum = 6
Row 1 sum = 15
Row 2 sum = 24
Main diagonal = 15, Anti-diagonal = 15
Transpose row 0: 1 4 7
```

### Printing, Equality, and the Shallow-Copy Trap

| Operation | Wrong (1D Helper) | Right (2D Deep Helper) |
| --- | --- | --- |
| Print readable grid | `Arrays.toString(grid)` (prints row hashes!) | **`Arrays.deepToString(grid)`** |
| Compare contents | `Arrays.equals(a, b)` (returns `false`!) | **`Arrays.deepEquals(a, b)`** |
| Independent copy | `grid.clone()` (**shallow copy!**) | Loop per row with `Arrays.copyOf(grid[r], grid[r].length)` |

- **Why `grid.clone()` fails silently (verified on JDK 25):**
  - `int[][] shallow = grid.clone();` clones **only the outer array of row references**.
  - Both `grid[0]` and `shallow[0]` still point to the **same inner row object**.
  - Setting `shallow[0][0] = 99;` mutates `grid` to `[[99, 2], [3, 4]]`!

- **Bounds checks in 2D:** Always guard both `r` and `c`:
  - `r >= 0 && r < grid.length`
  - `c >= 0 && c < grid[r].length`

---

## 4. Indicative Experiment 2b: Identifying Prime Numbers in a 2D Grid

### Problem Summary

Yashna wants a program that:

1. Reads a 2D grid's dimensions (`rows`, `cols`) and its integer elements.
2. Tests each element for primality.
3. Prints the **coordinates** (and value) of every prime number found.

> [!WARNING]
> **Ambiguities in the syllabus statement (`BACSE102.txt`):**
> - **0-based vs 1-based coordinates:** The syllabus does not state whether the top-left element is `(0, 0)` (standard Java array indexing) or `(1, 1)` (mathematical matrix indexing). The solution below uses **0-based `(r, c)`** coordinates; change to `(r + 1) + ", " + (c + 1)` if your lab expects 1-based coordinates.
> - **Output format:** Exact wording (e.g., whether to print the prime value alongside its coordinates, or separate coordinates by space vs comma) and the "no primes found" message are unspecified. Adjust format strings to match your evaluation portal.
> - **Input validation:** Dimension constraints are not specified; negative or zero dimensions are explicitly rejected below.

### Algorithm Walkthrough

1. Read `rows` and `cols`; reject non-positive dimensions (`rows <= 0 || cols <= 0`).
2. Allocate `int[][] grid = new int[rows][cols]` and fill in row-major order.
3. Scan every cell `(r, c)` in row-major order using `isPrime(grid[r][c])`.
4. Reuse the overflow-safe $O(\sqrt{n})$ `isPrime` check from Module 1 (`n <= 1` false, `n == 2` true, even false, odd divisors `i = 3` while `i <= n / i` step `2`).
5. Print each prime and its `(r, c)` coordinate; track `boolean found` to print a clear message if none exist.

### Complete Runnable Solution (`PrimeGridLocator.java`)

```java
import java.util.Scanner;

public class PrimeGridLocator {
    // Overflow-safe O(sqrt(n)) primality test
    static boolean isPrime(int n) {
        if (n <= 1) {
            return false;
        }
        if (n == 2) {
            return true;
        }
        if (n % 2 == 0) {
            return false;
        }
        for (int i = 3; i <= n / i; i += 2) {
            if (n % i == 0) {
                return false;
            }
        }
        return true;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);

        int rows = sc.nextInt();
        int cols = sc.nextInt();

        if (rows <= 0 || cols <= 0) {
            System.out.println("Invalid dimensions: rows and columns must be positive.");
            sc.close();
            return;
        }

        int[][] grid = new int[rows][cols];
        for (int r = 0; r < rows; r++) {
            for (int c = 0; c < cols; c++) {
                grid[r][c] = sc.nextInt();
            }
        }

        boolean found = false;
        for (int r = 0; r < grid.length; r++) {
            for (int c = 0; c < grid[r].length; c++) {
                if (isPrime(grid[r][c])) {
                    System.out.println("Prime " + grid[r][c] + " found at (" + r + ", " + c + ")");
                    found = true;
                }
            }
        }

        if (!found) {
            System.out.println("No prime numbers found in the grid.");
        }

        sc.close();
    }
}
```

### Verified Test Cases (JDK 25)

#### Test Case 1 — Standard 3×3 Grid

**Input:**

```text
3 3
1 2 4
5 6 7
9 10 11
```

**Trace:** `1` (not prime), `2` at `(0, 1)`, `4` (no), `5` at `(1, 0)`, `6` (no), `7` at `(1, 2)`, `9` (no), `10` (no), `11` at `(2, 2)`.

**Actual Output:**

```text
Prime 2 found at (0, 1)
Prime 5 found at (1, 0)
Prime 7 found at (1, 2)
Prime 11 found at (2, 2)
```

#### Test Case 2 — Grid with Negative Values, `0`, `1`, and Composites Only

**Input:**

```text
2 2
-3 0
1 4
```

**Actual Output:**

```text
No prime numbers found in the grid.
```

#### Test Case 3 — 1×1 Boundary Grid

**Input:**

```text
1 1
2
```

**Actual Output:**

```text
Prime 2 found at (0, 0)
```

### Complexity Analysis

Let $R$ = rows, $C$ = columns, and $M = \max(\text{grid}[r][c])$.

- **Time Complexity:** **$O(R \cdot C \cdot \sqrt{M})$** worst case (reading is $O(RC)$; testing each cell is $O(\sqrt{\text{value}})$).

- **Space Complexity:** **$O(R \cdot C)$** to store the grid. *(Note: if you only print coordinates on the fly without storing the matrix, space drops to $O(1)$!)*

---

## 5. Common Mistakes and Misconceptions

- **Using `grid.length` for the column loop bound:**
  - `grid.length` is the number of **rows**, not columns! On a `2 × 5` grid, that skips 3 columns; on a `5 × 2` grid, it throws `ArrayIndexOutOfBoundsException`. Always use `grid[r].length`.

- **Assuming `grid.clone()` deep-copies a 2D array:**
  - It clones only the outer array of references; editing a cell in the clone mutates the original row!

- **Using `Arrays.toString(grid)` or `Arrays.equals(a, b)` on 2D arrays:**
  - Both operate on only one level. Always use `Arrays.deepToString` and `Arrays.deepEquals`.

- **Swapping `[r][c]` and `[c][r]` during non-square transpose:**
  - The transpose of an $R \times C$ matrix has dimensions `new int[C][R]`, **not** `new int[R][C]`.

- **Forgetting `rows <= 0 || cols <= 0` validation:**
  - `new int[0][3]` silently produces empty output; `new int[-2][3]` crashes with `NegativeArraySizeException`.

- **Using `i * i <= n` or treating `1` / negatives as prime inside `isPrime`:**
  - Always reuse `i <= n / i` and `if (n <= 1) return false;`.

---

## 6. Exam Notes

### Memorisation Checklist

- [ ] A Java 2D array `int[][]` is an **array of row-array references** on the heap (not one flat block).
- [ ] Row count = `grid.length`; column count of row `r` = `grid[r].length`.
- [ ] Jagged arrays: allocate outer first (`new int[3][]`), then each row separately (`jagged[r] = new int[len]`).
- [ ] `new int[][4]` is illegal (outer size must be given first).
- [ ] Use `Arrays.deepToString(grid)` and `Arrays.deepEquals(a, b)` for 2D arrays.
- [ ] `grid.clone()` on a 2D array is **shallow** — inner rows are still shared.
- [ ] Transpose of `R × C` is `new int[C][R]` with `t[c][r] = m[r][c]`.
- [ ] Anti-diagonal of square `n × n` matrix uses indices `m[i][n - 1 - i]`.
- [ ] Prime grid search complexity: **$O(R \cdot C \cdot \sqrt{M})$** time, **$O(R \cdot C)$** space (or $O(1)$ if streamed).

### Likely Exam Questions & Crisp Short Answers

*(Representative practice questions derived from syllabus concepts; not drawn from real past papers.)*

1. **Q: How does Java represent a 2D array in memory, and how does that enable jagged arrays?**
   **A:** Java stores a 2D array as an outer 1D array of references, where each element points to an independent inner 1D row array on the heap. Because each row is a separate object, rows can be allocated with different lengths.

2. **Q: What happens if you run `int[][] a = new int[3][]; System.out.println(a[0][0]);`?**
   **A:** It throws `NullPointerException` at runtime because `a[0]` is initialized to `null` until an inner row array is explicitly allocated.

3. **Q: Why does `int[][] copy = grid.clone();` not create a fully independent 2D copy?**
   **A:** `clone()` performs a **shallow copy**, duplicating only the outer array of row references. Both `grid` and `copy` share the exact same inner row arrays, so mutating `copy[r][c]` mutates `grid[r][c]`.

4. **Q: Which `Arrays` utility methods properly print and compare 2D arrays?**
   **A:** `Arrays.deepToString(grid)` and `Arrays.deepEquals(a, b)`. Plain `toString` and `equals` inspect only row references.

5. **Q: State the exact time and space complexity of finding all primes in an $R \times C$ grid with maximum value $M$.**
   **A:** Time is **$O(R \cdot C \cdot \sqrt{M})$** using overflow-safe trial division per cell. Space is **$O(R \cdot C)$** when storing the grid (or $O(1)$ if tested while reading).

6. **Q: In a `3 × 4` matrix, what are the values of `grid.length` and `grid[0].length`?**
   **A:** `grid.length` is `3` (number of rows), and `grid[0].length` is `4` (number of columns in row `0`).
