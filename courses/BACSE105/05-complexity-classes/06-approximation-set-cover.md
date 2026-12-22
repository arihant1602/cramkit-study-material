**Up:** [[BACSE105(DSA)/Syllabus|BACSE105(DSA)]]

# Approximation Algorithm: Set Cover

Welcome, class! Today we are venturing into the realm of NP-hard problems and learning how to tackle them practically. In many real-world scenarios, we encounter problems where finding the absolute best (optimal) solution takes an impractical amount of time (exponential time). What do we do? We compromise! We look for solutions that are "good enough" and can be found quickly. This brings us to the **Set Cover** problem and its **Approximation Algorithm**.

## 1. Introduction to the Set Cover Problem

Before we discuss the algorithm, let's define the problem.
*   **The Universe ($U$):** A set of $n$ elements.
*   **The Family of Sets ($S$):** A collection of subsets of $U$. That is, $S = \{S_1, S_2, ..., S_m\}$, where every $S_i \subseteq U$.
*   **The Goal:** Find the minimum number of sets from $S$ whose union equals the universe $U$. (i.e., we want to "cover" all elements in $U$ using the fewest sets possible).

### Real-world Analogy
Imagine you are a city planner who needs to place fire stations.
*   **Universe ($U$):** All the neighborhoods in the city.
*   **Sets ($S$):** Each potential fire station location can cover a specific subset of neighborhoods.
*   **Goal:** Select the minimum number of fire station locations such that every neighborhood is covered by at least one fire station. This saves the city money while ensuring safety!

Here is a simple C verifier that checks if a proposed selection of sets actually covers the entire universe:

```c
#include <stdio.h>
#include <stdbool.h>

// Verifies if the selected sets cover all elements in the universe
bool verify_set_cover(int num_elements, int num_sets, bool sets[][num_elements], bool selected_sets[]) {
    for (int j = 0; j < num_elements; j++) {
        bool is_covered = false;
        for (int i = 0; i < num_sets; i++) {
            if (selected_sets[i] && sets[i][j]) {
                is_covered = true;
                break;
            }
        }
        // If any element is not covered by at least one selected set, return false
        if (!is_covered) {
            return false;
        }
    }
    return true;
}
```

### Why is it hard?
The exact Set Cover problem is **NP-hard**. This means that, to our current knowledge, no polynomial-time algorithm exists to find the absolute minimum number of sets. Checking all possible combinations takes $O(2^m)$ time, which is practically impossible for large inputs.

---

## 2. The Greedy Approximation Algorithm

Since we can't find the perfect solution fast, we use a **Greedy Approximation Algorithm**. The greedy approach makes the locally optimal choice at each stage with the hope of finding a global optimum (or at least a very good one).

### The Strategy
At each step, we simply pick the set that covers the maximum number of **uncovered** elements. We repeat this until all elements in the universe are covered.

### Step-by-Step Algorithm
```c
#include <stdio.h>
#include <stdbool.h>

void set_cover_approximation(int num_elements, int num_sets, bool sets[][num_elements], bool selected_sets[]) {
    bool uncovered[num_elements];
    for (int i = 0; i < num_elements; i++) uncovered[i] = true;
    
    int uncovered_count = num_elements;
    for (int i = 0; i < num_sets; i++) selected_sets[i] = false;

    while (uncovered_count > 0) {
        int best_set = -1;
        int max_intersection = 0;

        for (int i = 0; i < num_sets; i++) {
            if (selected_sets[i]) continue;
            
            int current_intersection = 0;
            for (int j = 0; j < num_elements; j++) {
                if (uncovered[j] && sets[i][j]) current_intersection++;
            }

            if (current_intersection > max_intersection) {
                max_intersection = current_intersection;
                best_set = i;
            }
        }

        if (best_set == -1) break;

        selected_sets[best_set] = true;
        for (int j = 0; j < num_elements; j++) {
            if (uncovered[j] && sets[best_set][j]) {
                uncovered[j] = false;
                uncovered_count--;
            }
        }
    }
}
```

---

## 3. Example

Let's trace the algorithm with a simple example.
*   **Universe:** $U = \{1, 2, 3, 4, 5\}$
*   **Sets:**
    *   $S_1 = \{1, 2, 3\}$
    *   $S_2 = \{2, 4\}$
    *   $S_3 = \{3, 4\}$
    *   $S_4 = \{4, 5\}$

**Trace:**
*   **Initialization:** $C = \emptyset$, $U_{uncovered} = \{1, 2, 3, 4, 5\}$
*   **Iteration 1:**
    *   $S_1$ covers 3 new elements $\{1, 2, 3\}$.
    *   $S_2$ covers 2 new elements $\{2, 4\}$.
    *   $S_3$ covers 2 new elements $\{3, 4\}$.
    *   $S_4$ covers 2 new elements $\{4, 5\}$.
    *   **Greedy choice:** Pick $S_1$.
    *   Update: $C = \{S_1\}$, $U_{uncovered} = \{4, 5\}$.
*   **Iteration 2:**
    *   $S_2$ covers 1 new element $\{4\}$.
    *   $S_3$ covers 1 new element $\{4\}$.
    *   $S_4$ covers 2 new elements $\{4, 5\}$.
    *   **Greedy choice:** Pick $S_4$.
    *   Update: $C = \{S_1, S_4\}$, $U_{uncovered} = \emptyset$.
*   **Termination:** $U_{uncovered}$ is empty. Return $C = \{S_1, S_4\}$.

Notice that in this case, the greedy algorithm actually found the optimal solution (2 sets)! However, this isn't always guaranteed.

---

## 4. Complexity Analysis

### Time Complexity: $O(|U| \cdot |S|)$ or $O(m \cdot n)$
*   Let $n = |U|$ (number of elements) and $m = |S|$ (number of sets).
*   In the worst case, we might need to pick $n$ sets (if each set only covers one unique element).
*   In each iteration, we iterate through at most $m$ sets to find the one covering the most uncovered elements. Checking the intersection takes time proportional to the size of the set (at most $n$).
*   With efficient data structures, the time complexity can be bounded by $O\left(\sum_{S_i \in S} |S_i|\right)$, which in the worst case is $O(m \cdot n)$.

### Space Complexity: $O(m \cdot n)$
*   We need to store the universe and the family of sets. In the worst case, representing the sets takes $O(m \cdot n)$ space if every set contains nearly all elements.

---

## 5. Approximation Ratio

How good is our "good enough" solution? This is defined by the **approximation ratio**.

The greedy algorithm for Set Cover yields an **$O(\log n)$ approximation ratio**, where $n$ is the size of the universe.
*   If $OPT$ is the minimum number of sets needed, the greedy algorithm will pick at most $OPT \cdot \ln(n)$ sets.
*   While $\log n$ grows, it grows very slowly. For practical purposes, this is a highly acceptable bound for an NP-hard problem. It has been proven that unless P=NP, no polynomial-time algorithm can achieve an approximation ratio significantly better than $\ln n$.

## Summary
The Greedy Set Cover algorithm is a classic example of balancing optimality with computational feasibility. It provides a mathematically guaranteed bound on its "badness" while running efficiently.