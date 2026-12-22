**Up:** [[BACSE105(DSA)/Syllabus|BACSE105(DSA)]]

# Classes of complexity: P, NP, NPC

Welcome, students! Today we tackle one of the most profound and arguably the most important open questions in all of computer science and mathematics: the classification of computational problems. We are going to explore the Complexity Classes **P**, **NP**, and **NP-Complete (NPC)**.

## 1. The Need for Complexity Classes

When we analyze algorithms, we generally categorize them by their worst-case time complexity (e.g., $O(n^2)$, $O(2^n)$). However, it is equally important to categorize **problems** based on the efficiency of the best possible algorithm that can solve them.

*   **Tractable Problems:** Problems that can be solved efficiently (in a reasonable amount of time).
*   **Intractable Problems:** Problems that take an impractically long time to solve for large inputs, regardless of how clever we are.

To formalize this, we divide problems into "Complexity Classes."

---

## 2. The Class P (Polynomial Time)

### Definition
The class **P** consists of all decision problems (problems with a "Yes" or "No" answer) that can be **solved** by a deterministic computer in **polynomial time**.

*   Polynomial time means the worst-case time complexity is $O(n^k)$, where $n$ is the input size and $k$ is some constant (e.g., $O(n)$, $O(n^2)$, $O(n^3)$).
*   A "deterministic computer" simply means a standard computer that executes instructions step-by-step predictably.

### Importance
Problems in P are generally considered "tractable" or "easy" to solve. Even if an $O(n^{100})$ algorithm is practically slow, theoretically, it scales much better than exponential time $O(2^n)$.

### Examples
*   Searching an array (Binary Search: $O(\log n)$)
*   Sorting an array (Merge Sort: $O(n \log n)$)
*   Finding the shortest path in a graph (Dijkstra's Algorithm: $O(V^2)$)

Here is a short, simple C code implementation for Binary Search, representing an algorithm in class P:

```c
#include <stdio.h>

int binary_search(int arr[], int size, int target) {
    int left = 0, right = size - 1;
    while (left <= right) {
        int mid = left + (right - left) / 2;
        if (arr[mid] == target) return mid;
        if (arr[mid] < target) left = mid + 1;
        else right = mid - 1;
    }
    return -1;
}
```

---

## 3. The Class NP (Nondeterministic Polynomial Time)

### Definition
The class **NP** consists of all decision problems for which a "Yes" answer can be **verified** by a deterministic computer in **polynomial time**.

*   Notice the key difference: P is about *finding* the solution quickly. NP is about *checking* a proposed solution quickly.
*   "Nondeterministic" refers to a theoretical computer that, whenever faced with a choice, magically always guesses the correct path that leads to a "Yes" answer (if one exists). If such a magical computer can solve the problem in polynomial time, the problem is in NP.

### Importance
Many of the most important real-world optimization and scheduling problems belong to NP. We don't know how to solve them quickly, but if someone hands us a solution, we can verify it quickly.

### Relationship to P
*   Is every problem in P also in NP? **Yes.** If you can solve a problem quickly, you can certainly verify a proposed solution quickly (just solve it yourself and compare!). Therefore, **P $\subseteq$ NP**.

### Examples
*   **Sudoku:** Solving a massive Sudoku puzzle is hard. But if I give you a filled-out grid, you can verify if it's valid in polynomial time.
*   **Subset Sum:** Given a set of numbers, is there a subset that adds up to exactly zero? (Hard to find, easy to verify if given the subset).
*   **The Travelling Salesman Problem (Decision Version):** "Is there a route of length $\le k$?" (Hard to find the route, but if given a route, easy to add up the distances and check if it's $\le k$).

Here is a simple C code snippet showing how we can **verify** a proposed solution (a certificate) for the Subset Sum problem in polynomial time, demonstrating the core concept of NP:

```c
#include <stdio.h>
#include <stdbool.h>

// Verifies if the proposed subset sums to exactly zero
bool verify_subset_sum(int subset[], int size) {
    int sum = 0;
    for (int i = 0; i < size; i++) {
        sum += subset[i];
    }
    return sum == 0;
}
```

---

## 4. The Class NP-Complete (NPC)

### Definition
A problem $X$ is in the class **NP-Complete** if:
1.  $X$ belongs to NP.
2.  Every other problem in NP can be mathematically transformed (reduced) into $X$ in polynomial time.

### Importance
NP-Complete problems are the **hardest problems in NP**. They are the "boss level" problems.
*   Because every problem in NP can be transformed into an NPC problem, if you can find a polynomial-time algorithm to solve *just one* NP-Complete problem, you can solve *all* problems in NP in polynomial time!
*   Conversely, if no fast algorithm exists for an NPC problem, then no fast algorithm exists for any NPC problem.

### Examples of NP-Complete Problems
*   **SAT (Boolean Satisfiability):** The very first problem proven to be NP-Complete (by Cook and Levin).
*   **Travelling Salesman Problem (Decision Version)**
*   **Vertex Cover**
*   **Knapsack Problem**
*   **Graph Coloring**

---

## 5. The P vs. NP Question

This leads us to the biggest unanswered question in computer science: **Does P = NP?**

*   **If P = NP:** This means every problem whose solution is easy to verify is also easy to solve. It would mean we have fast algorithms for routing, scheduling, encryption breaking, and AI. The world would fundamentally change!
*   **If P $\neq$ NP:** This means there are problems in NP that are strictly harder than problems in P. Some problems are inherently intractable, and no fast algorithm will ever be found.

Most computer scientists believe **P $\neq$ NP**, but nobody has been able to mathematically prove it. If you can prove either side, the Clay Mathematics Institute will give you $1,000,000!

---

## Summary Diagram

If P $\neq$ NP (which is widely believed), the world of complexity looks like this:
*   **P:** The easy stuff.
*   **NP:** The easy-to-check stuff (which contains P).
*   **NPC:** The hardest stuff in NP.

When you encounter an NP-Complete problem in your career, do not try to find a perfect, fast algorithm. You will fail. Instead, recognize it as NPC, and use heuristics, approximation algorithms, or dynamic programming (for pseudo-polynomial time).