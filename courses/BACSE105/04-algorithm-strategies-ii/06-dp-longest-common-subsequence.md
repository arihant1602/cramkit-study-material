**Up:** [[BACSE105(DSA)/Syllabus|BACSE105(DSA)]]

# Dynamic Programming: Longest Common Subsequence (LCS)

Welcome to our exploration of Dynamic Programming! Today, we will demystify one of the most classic and widely applicable problems in computer science: the **Longest Common Subsequence (LCS)**.

---

## 1. Introduction and Definition

To understand LCS, we first need to distinguish between a **substring** and a **subsequence**:
*   **Substring:** A continuous, unbroken part of a string. (e.g., "bcd" is a substring of "abcde").
*   **Subsequence:** A sequence that can be derived from another sequence by deleting zero or more elements, *without changing the order of the remaining elements*. (e.g., "ace" is a subsequence of "abcde").

**The Problem Statement:**
Given two sequences (strings or arrays), $X$ and $Y$, the goal is to find the length of the longest subsequence that is present in both of them.

*Example:*
*   $X =$ `A B C B D A B`
*   $Y =$ `B D C A B A`
*   **LCS:** `B C B A` or `B D A B`. The length of the LCS is $4$.

## 2. Why is LCS Important?

LCS is not just an academic exercise. It forms the basis of numerous practical applications:
*   **Version Control Systems:** Tools like Git use LCS-like algorithms (`diff`) to figure out what lines have been added or removed between two versions of a file.
*   **Bioinformatics:** DNA sequence alignment relies heavily on identifying common subsequences to determine the evolutionary similarities between different organisms.
*   **Spell Checking and Plagiarism Detection:** Finding similarity between a typed word and dictionary words, or checking if two documents share significant underlying structures.

## 3. Key Concepts: The DP Approach

Dynamic Programming is the perfect tool for LCS because the problem exhibits two essential properties:

### A. Optimal Substructure
The optimal solution to the overall problem contains optimal solutions to its subproblems. 
Let $X[1..m]$ and $Y[1..n]$ be our sequences. Let $Z[1..k]$ be the LCS.
*   **Case 1:** If $X[m] == Y[n]$, then $Z[k] = X[m]$, and $Z[1..k-1]$ is the LCS of $X[1..m-1]$ and $Y[1..n-1]$. (If the last characters match, they must be part of the LCS).
*   **Case 2:** If $X[m] \neq Y[n]$, then the LCS is either the LCS of $X[1..m-1]$ and $Y[1..n]$, OR the LCS of $X[1..m]$ and $Y[1..n-1]$. We take the maximum of these two.

### B. Overlapping Subproblems
If we use a naive recursive approach based on the optimal substructure, we will end up calculating the LCS of the same prefixes of $X$ and $Y$ over and over again. This leads to exponential time complexity $O(2^{\min(m,n)})$. DP solves this by storing the results of these subproblems in a table.

---

## 4. Step-by-Step Algorithm (Bottom-Up DP)

We will use a 2D table `L[0..m][0..n]` where `L[i][j]` represents the length of the LCS of $X[0..i-1]$ and $Y[0..j-1]$.

**Step 1: Initialization**
Initialize the first row and first column of the table to $0$. This represents the base case: the LCS of any string and an empty string has a length of $0$.
`L[i][0] = 0` and `L[0][j] = 0`.

**Step 2: Fill the Table**
Iterate through the strings character by character.
*   If $X[i-1] == Y[j-1]$: 
    `L[i][j] = L[i-1][j-1] + 1` (Diagonal value + 1)
*   If $X[i-1] \neq Y[j-1]$:
    `L[i][j] = max(L[i-1][j], L[i][j-1])` (Max of Up or Left cell)

**Step 3: Finding the actual LCS (Backtracking)**
The value at `L[m][n]` gives the *length* of the LCS. To find the actual string, we backtrack from `L[m][n]` to `L[0][0]`:
*   If $X[i-1] == Y[j-1]$, this character is in the LCS. Prepend it, and move diagonally up-left (`i-1`, `j-1`).
*   Else if `L[i-1][j] > L[i][j-1]`, move up (`i-1`, `j`).
*   Else, move left (`i`, `j-1`).

---

## 5. Code Implementation (C)

```c
#include <stdio.h>
#include <string.h>
#include <stdlib.h>

int max(int a, int b) {
    return (a > b) ? a : b;
}

void lcs_length_and_string(char *X, char *Y) {
    int m = strlen(X);
    int n = strlen(Y);
    
    // Create the DP table initialized to 0
    int **L = (int **)malloc((m + 1) * sizeof(int *));
    for (int i = 0; i <= m; i++) {
        L[i] = (int *)calloc((n + 1), sizeof(int));
    }
    
    // Build the L table in bottom-up fashion
    for (int i = 1; i <= m; i++) {
        for (int j = 1; j <= n; j++) {
            if (X[i - 1] == Y[j - 1]) {
                L[i][j] = L[i - 1][j - 1] + 1;
            } else {
                L[i][j] = max(L[i - 1][j], L[i][j - 1]);
            }
        }
    }
    
    // The length of LCS is in L[m][n]
    int length_of_lcs = L[m][n];
    
    // Backtrack to find the LCS string
    char *lcs_str = (char *)malloc((length_of_lcs + 1) * sizeof(char));
    lcs_str[length_of_lcs] = '\0';
    
    int i = m, j = n;
    int index = length_of_lcs - 1;
    
    while (i > 0 && j > 0) {
        if (X[i - 1] == Y[j - 1]) {
            lcs_str[index] = X[i - 1];
            i--;
            j--;
            index--;
        } else if (L[i - 1][j] > L[i][j - 1]) {
            i--;
        } else {
            j--;
        }
    }
    
    printf("Length of LCS: %d\n", length_of_lcs); // Output: 4
    printf("LCS: %s\n", lcs_str);                 // Output: BCBA (or BDAB depending on tie-breaking)
    
    for (int k = 0; k <= m; k++) free(L[k]);
    free(L);
    free(lcs_str);
}

int main() {
    char X[] = "ABCBDAB";
    char Y[] = "BDCABA";
    lcs_length_and_string(X, Y);
    return 0;
}
```

---

## 6. Complexity Analysis

*   **Time Complexity:** $O(m \times n)$
    We fill a table of size $(m+1) \times (n+1)$. Each cell takes $O(1)$ time to compute based on previously computed cells. Backtracking takes $O(m+n)$ time. Thus, the dominant factor is $O(m \times n)$.
*   **Space Complexity:** $O(m \times n)$
    We are storing a 2D array of size $(m+1) \times (n+1)$. 
    *(Note: If only the length of the LCS is required, space complexity can be optimized to $O(\min(m, n))$ by only storing the current and previous rows of the DP table).*

## Summary
The Longest Common Subsequence is a brilliant demonstration of how Dynamic Programming trades space for time, converting an exponential-time brute-force problem into a highly efficient polynomial-time algorithm. Keep practicing building the DP tables, and the intuition will become second nature!
