**Up:** [[BACSE105(DSA)/Syllabus|BACSE105(DSA)]]

# Analysis of Recursive Algorithms: Master's Theorem

## Introduction
Hello class! Today we dive into the **Master's Theorem**, an incredibly powerful tool for the analysis of recursive algorithms. When we write recursive divide-and-conquer algorithms, their time complexity is often expressed as a recurrence relation. The Master's Theorem provides a "cookbook" method to solve these recurrence relations directly without having to draw a recursion tree or repeatedly expand the relation.

## Definition
The Master's Theorem provides an asymptotic bound for recurrence relations of the form:
$$T(n) = aT\left(\frac{n}{b}\right) + f(n)$$
Where:
- $n$ is the size of the problem.
- $a \ge 1$ is the number of subproblems in the recursion.
- $b > 1$ is the factor by which the subproblem size is reduced.
- $f(n)$ is the cost of the work done outside the recursive calls, which includes the cost of dividing the problem and merging the solutions.

## Importance
- **Efficiency:** It saves time by avoiding complex mathematical expansions (like the Substitution or Recursion Tree methods).
- **Direct Application:** Allows immediate time complexity extraction for standard divide-and-conquer algorithms (e.g., Merge Sort, Binary Search).

## The Three Cases of Master's Theorem
To solve the recurrence, we compare $f(n)$ to $n^{\log_b a}$. We define a critical polynomial $n^{\log_b a}$, representing the number of leaves in the recursion tree.

### Case 1: Leaves Dominate
If the work at the leaves dominates the cost, i.e., $f(n) = O(n^{\log_b a - \epsilon})$ for some constant $\epsilon > 0$.
**Result:** $T(n) = \Theta(n^{\log_b a})$

### Case 2: Evenly Distributed Work
If the work is distributed equally across all levels of the recursion tree, i.e., $f(n) = \Theta(n^{\log_b a})$.
**Result:** $T(n) = \Theta(n^{\log_b a} \log n)$

*(Note: There is an extended Case 2 where if $f(n) = \Theta(n^{\log_b a} \log^k n)$, then $T(n) = \Theta(n^{\log_b a} \log^{k+1} n)$).*

### Case 3: Root Dominates
If the work at the root dominates the cost, i.e., $f(n) = \Omega(n^{\log_b a + \epsilon})$ for some constant $\epsilon > 0$, AND it satisfies the regularity condition $a f(n/b) \le c f(n)$ for some constant $c < 1$.
**Result:** $T(n) = \Theta(f(n))$

## Practical Examples

### Example 1: Merge Sort
Recurrence: $T(n) = 2T(n/2) + \Theta(n)$
- $a = 2$, $b = 2$, $f(n) = \Theta(n)$
- $n^{\log_b a} = n^{\log_2 2} = n^1 = n$
- Since $f(n) = \Theta(n^{\log_2 2})$, we are in **Case 2**.
- **Solution:** $T(n) = \Theta(n \log n)$

```c
void divide_and_conquer(int arr[], int l, int r) {
    if (l < r) {
        int m = l + (r - l) / 2;
        divide_and_conquer(arr, l, m); // T(n/2)
        divide_and_conquer(arr, m + 1, r); // T(n/2)
        // merge step takes Theta(n)
    }
}
```

### Example 2: Strassen's Matrix Multiplication
Recurrence: $T(n) = 7T(n/2) + \Theta(n^2)$
- $a = 7$, $b = 2$, $f(n) = \Theta(n^2)$
- $n^{\log_b a} = n^{\log_2 7} \approx n^{2.81}$
- Since $f(n) = O(n^{\log_2 7 - \epsilon})$, we are in **Case 1**.
- **Solution:** $T(n) = \Theta(n^{\log_2 7})$

```c
// Skeleton of Strassen's Algorithm
void strassen(int n, int A[][n], int B[][n], int C[][n]) {
    if (n == 1) {
        C[0][0] = A[0][0] * B[0][0];
        return;
    }
    // Divide matrices and compute 7 recursive multiplications (T(n/2))
    // e.g., P1 = strassen(A11 + A22, B11 + B22) ...
    // Addition and subtraction of n/2 x n/2 matrices takes O(n^2)
}
```

### Example 3: Unbalanced Subproblems
Recurrence: $T(n) = 3T(n/4) + n \log n$
- $a = 3$, $b = 4$, $f(n) = n \log n$
- $n^{\log_b a} = n^{\log_4 3} \approx n^{0.79}$
- Since $f(n) = \Omega(n^{\log_4 3 + \epsilon})$, we are in **Case 3**.
- **Solution:** $T(n) = \Theta(n \log n)$

```c
// Skeleton for unbalanced recursive function
void unbalanced_recursive(int n) {
    if (n <= 1) return;
    
    // 3 recursive calls of size n/4
    unbalanced_recursive(n / 4);
    unbalanced_recursive(n / 4);
    unbalanced_recursive(n / 4);
    
    // Work done outside recursion: n log n
    // e.g., sorting the array using an O(n log n) algorithm
}
```

## Conclusion
The Master's Theorem gives us an almost immediate shortcut to determine the Big-Theta bounds of divide-and-conquer recurrences. Mastering it is essential for quick algorithm analysis!
