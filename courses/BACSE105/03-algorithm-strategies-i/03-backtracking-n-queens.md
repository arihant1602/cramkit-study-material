**Up:** [[BACSE105(DSA)/Syllabus|BACSE105(DSA)]]

# Backtracking: N-Queens problem (4 queens)

## 1. Introduction and Definition
The **N-Queens Problem** is a classic puzzle where the objective is to place $N$ chess queens on an $N \times N$ chessboard so that no two queens threaten each other. This means no two queens can share the same row, column, or diagonal. The **4-Queens Problem** is the specific case where $N = 4$, making it an excellent introductory example for learning backtracking.

**Backtracking** elegantly solves this by placing queens one by one in different columns, starting from the leftmost column. When we place a queen in a column, we check for clashes with already placed queens. If we find a row for which there is no clash, we mark this row and column as part of the solution. If we do not find such a row due to clashes, we backtrack to the previous column and adjust the position of the queen placed there.

## 2. Importance and Applications
- **Algorithmic Paradigm:** It is the quintessential problem to illustrate the backtracking algorithm and state-space tree traversal.
- **Constraint Satisfaction:** It serves as a model for Constraint Satisfaction Problems (CSPs), applicable in scheduling, resource allocation, and circuit board routing.
- **Combinatorial Optimization:** Demonstrates how pruning search spaces can drastically reduce computation time.

## 3. Key Concepts
- **State Representation:** We usually solve the problem column by column. The state can be represented by a 1D array `board` where `board[i]` stores the row index of the queen in the $i$-th column. Alternatively, a 2D matrix can be used.
- **Safety Check (`isSafe`):** Before placing a queen at `(row, col)`, we must ensure no other queen is in the same `row`, the upper-left diagonal, or the lower-left diagonal. (We don't need to check the same column or right-side diagonals because we are placing column by column from left to right).
- **Backtracking Mechanism:** If a placement leads to a dead end (no safe cell in the current column), we return to the previous column, remove the queen, and try the next available row.

## 4. Step-by-Step Algorithm (for 4 Queens)
1. Start in the leftmost column (`col = 0`).
2. If all queens are placed (`col == 4`), return true (a solution is found).
3. Try all rows (`row` from 0 to 3) in the current column:
   - If placing a queen at `(row, col)` is safe:
     - Place the queen: mark `board[row][col] = 1`.
     - Recursively call to place the rest of the queens: `solveNQ(board, col + 1)`.
     - If the recursive call returns true, then return true.
     - If placing the queen doesn't lead to a solution, **backtrack**: remove the queen by marking `board[row][col] = 0`.
4. If all rows have been tried and nothing worked, return false to trigger backtracking.

## 5. Code Snippet (C)
```c
#include <stdio.h>
#include <stdbool.h>

#define N 4

// Function to print the solution
void printSolution(int board[N][N]) {
    for (int i = 0; i < N; i++) {
        for (int j = 0; j < N; j++) {
            printf("%s", board[i][j] ? "Q " : ". ");
        }
        printf("\n");
    }
    printf("\n");
}

// Function to check if placing a queen at board[row][col] is safe
bool isSafe(int board[N][N], int row, int col) {
    int i, j;
    
    // Check this row on left side
    for (i = 0; i < col; i++)
        if (board[row][i]) return false;

    // Check upper diagonal on left side
    for (i = row, j = col; i >= 0 && j >= 0; i--, j--)
        if (board[i][j]) return false;

    // Check lower diagonal on left side
    for (i = row, j = col; j >= 0 && i < N; i++, j--)
        if (board[i][j]) return false;

    return true;
}

// Recursive utility function to solve N-Queens
bool solveNQUtil(int board[N][N], int col) {
    // Base case: If all queens are placed
    if (col >= N) return true;

    // Consider this column and try placing this queen in all rows one by one
    for (int i = 0; i < N; i++) {
        if (isSafe(board, i, col)) {
            // Place this queen in board[i][col]
            board[i][col] = 1;

            // Recur to place rest of the queens
            if (solveNQUtil(board, col + 1)) return true; // Return true to find only ONE solution
            
            // If placing queen in board[i][col] doesn't lead to a solution, backtrack
            board[i][col] = 0; // BACKTRACK
        }
    }

    // If queen cannot be placed in any row in this column col
    return false;
}

int main() {
    int board[N][N] = { {0, 0, 0, 0}, {0, 0, 0, 0}, {0, 0, 0, 0}, {0, 0, 0, 0} };
    if (solveNQUtil(board, 0) == false) {
        printf("Solution does not exist\n");
    } else {
        printSolution(board);
    }
    return 0;
}
```

## 6. Complexity Analysis
- **Time Complexity:** $O(N!)$. In the worst case, for the first column we check $N$ rows, for the second $N-1$ valid rows (roughly), and so on. This gives an upper bound of $O(N!)$. While large, backtracking makes it significantly faster than the brute force approach of $O(N^N)$.
- **Space Complexity:** $O(N)$. This is due to the recursion stack which will go as deep as the number of columns $N$. The $N \times N$ board itself takes $O(N^2)$ space, but space complexity is primarily governed by stack depth in optimization contexts.
