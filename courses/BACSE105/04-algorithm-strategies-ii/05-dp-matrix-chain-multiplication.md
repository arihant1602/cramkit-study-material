**Up:** [[BACSE105(DSA)/Syllabus|BACSE105(DSA)]]

# Dynamic Programming: Matrix Chain Multiplication

Welcome, class! Today we are tackling a fascinating optimization problem: **Matrix Chain Multiplication (MCM)**. 

Often, students confuse this topic, thinking it is an algorithm to actually multiply matrices faster. **It is not.** Instead, it is an algorithm to figure out the *most efficient order* (parenthesization) in which to multiply a sequence of matrices. 

---

## 1. Introduction and The Core Problem

Matrix multiplication is **associative**. This means that if we have three matrices $A$, $B$, and $C$, the result of $(A \times B) \times C$ is identical to $A \times (B \times C)$. However, the *number of scalar multiplications* required to compute them can vary wildly depending on where we place the parentheses.

**Recall Matrix Multiplication Rules:**
To multiply a matrix $A$ of dimensions $(p \times q)$ with a matrix $B$ of dimensions $(q \times r)$, the number of scalar multiplications required is **$p \times q \times r$**. The resulting matrix will have dimensions $(p \times r)$.

**The Problem Statement:**
Given a sequence (chain) of $n$ matrices $\langle A_1, A_2, \dots, A_n \rangle$, we want to fully parenthesize the product $A_1 \times A_2 \times \dots \times A_n$ in a way that minimizes the total number of scalar multiplications.

*Example:*
Let's take three matrices:
*   $A_1$ is $10 \times 100$
*   $A_2$ is $100 \times 5$
*   $A_3$ is $5 \times 50$

Let's calculate the cost of different parenthesizations:
1.  **$(A_1 \times A_2) \times A_3$:**
    *   $A_1 \times A_2$ costs $10 \times 100 \times 5 = 5,000$. Result is a $10 \times 5$ matrix.
    *   $(10 \times 5) \times A_3$ costs $10 \times 5 \times 50 = 2,500$.
    *   **Total Cost = $7,500$ operations.**
2.  **$A_1 \times (A_2 \times A_3)$:**
    *   $A_2 \times A_3$ costs $100 \times 5 \times 50 = 25,000$. Result is a $100 \times 50$ matrix.
    *   $A_1 \times (100 \times 50)$ costs $10 \times 100 \times 50 = 50,000$.
    *   **Total Cost = $75,000$ operations.**

The first option is exactly $10$ times faster! Finding this optimal arrangement is what the MCM problem solves.

---

## 2. Dynamic Programming Characteristics

A naive approach involves checking all possible parenthesizations, which grows at a rate of Catalan numbers ($\approx O(4^n / n^{3/2})$), making it computationally infeasible for large chains. We use Dynamic Programming because the problem exhibits:

### A. Optimal Substructure
If we have an optimal parenthesization of $A_1 \dots A_n$, it must split the product at some point $k$ (where $1 \le k < n$). Thus, we multiply $(A_1 \dots A_k) \times (A_{k+1} \dots A_n)$. For this overall cost to be minimal, the parenthesizations of the sub-chains $A_1 \dots A_k$ and $A_{k+1} \dots A_n$ must also be individually optimal.

### B. Overlapping Subproblems
When evaluating different split points $k$, we frequently need to re-evaluate the minimum cost of the same sub-chains. DP allows us to store the minimum cost of multiplying any chain $A_i \dots A_j$ in a table to avoid redundant calculations.

---

## 3. The DP Formulation

Let the dimensions of the matrices be given in an array $P[]$ such that matrix $A_i$ has dimensions $P[i-1] \times P[i]$.
Let $M[i, j]$ be the minimum number of scalar multiplications needed to compute the matrix $A_{i..j}$ (which is $A_i \times A_{i+1} \dots \times A_j$).

The recursive definition for the minimum cost is:
*   **Base Case:** $M[i, i] = 0$ (Cost of multiplying a single matrix is zero).
*   **Recursive Step:** For $i < j$,
    $$M[i, j] = \min_{i \le k < j} \left( M[i, k] + M[k+1, j] + P[i-1] \cdot P[k] \cdot P[j] \right)$$

Here, $P[i-1] \cdot P[k] \cdot P[j]$ is the cost to multiply the two resulting matrices $(A_i \dots A_k)$ and $(A_{k+1} \dots A_j)$.

---

## 4. Step-by-Step Algorithm

We fill the table $M$ diagonally. We first compute costs for chains of length 1, then length 2, length 3, and so on.

1.  **Initialize:** Create an $n \times n$ table $M$ initialized to $0$ on the main diagonal ($M[i, i] = 0$). Create an $n \times n$ table $S$ to keep track of the optimal split point $k$ (useful for printing the final parentheses).
2.  **Iterate by Chain Length:** Loop $L$ from 2 to $n$ (where $L$ is the chain length).
3.  **Iterate over Start Index:** Loop $i$ from 1 to $n - L + 1$. Calculate end index $j = i + L - 1$.
4.  **Find Optimal Split:** For each $k$ from $i$ to $j - 1$, calculate the cost: `q = M[i, k] + M[k+1, j] + P[i-1]*P[k]*P[j]`. If $q$ is less than the current $M[i, j]$, update $M[i, j] = q$ and $S[i, j] = k$.
5.  **Result:** The minimum cost for the entire chain is stored in $M[1, n]$.

---

## 5. Code Implementation (C)

```c
#include <stdio.h>
#include <limits.h>

void print_optimal_parens(int n, int S[n+1][n+1], int i, int j) {
    if (i == j) {
        printf("A%d", i);
    } else {
        printf("(");
        print_optimal_parens(n, S, i, S[i][j]);
        print_optimal_parens(n, S, S[i][j] + 1, j);
        printf(")");
    }
}

void matrix_chain_order(int p[], int n) {
    // M[i][j] stores minimum scalar multiplications for A_i...A_j
    int M[n + 1][n + 1];
    // S[i][j] stores the index of the optimal split k
    int S[n + 1][n + 1];

    for (int i = 1; i <= n; i++) {
        M[i][i] = 0;
    }

    // L is the chain length.
    for (int L = 2; L <= n; L++) {
        for (int i = 1; i <= n - L + 1; i++) {
            int j = i + L - 1;
            M[i][j] = INT_MAX; // Initialize with infinity
            
            for (int k = i; k < j; k++) {
                // Cost = cost of left subchain + cost of right subchain + cost of multiplying the two results
                int q = M[i][k] + M[k + 1][j] + p[i - 1] * p[k] * p[j];
                if (q < M[i][j]) {
                    M[i][j] = q;
                    S[i][j] = k; // Record the optimal split point
                }
            }
        }
    }

    printf("Minimum scalar multiplications: %d\n", M[1][n]);
    printf("Optimal Parenthesization: ");
    print_optimal_parens(n, S, 1, n);
    printf("\n");
}

int main() {
    // Dimensions: A1(10x100), A2(100x5), A3(5x50) => p = [10, 100, 5, 50]
    int p[] = {10, 100, 5, 50};
    int size = sizeof(p) / sizeof(p[0]);
    int n = size - 1; // Number of matrices
    
    matrix_chain_order(p, n);
    return 0;
}
```

---

## 6. Complexity Analysis

*   **Time Complexity:** $O(n^3)$
    We have three nested loops: one for the chain length $L$, one for the starting index $i$, and one for trying out all split points $k$. $(O(n) \times O(n) \times O(n) = O(n^3))$.
*   **Space Complexity:** $O(n^2)$
    We use two 2D arrays, $M$ and $S$, each of size $(n+1) \times (n+1)$, which requires quadratic space.

## Summary
Matrix Chain Multiplication is a profound example of dynamic programming. By systematically solving smaller sub-chains and storing their optimal costs, we avoid redundant calculations and efficiently find a sequence of matrix multiplications that saves massive amounts of computational power.
