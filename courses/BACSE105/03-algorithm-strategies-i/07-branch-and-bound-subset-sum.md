**Up:** [[BACSE105(DSA)/Syllabus|BACSE105(DSA)]]

# Branch and Bound: Subset Sum

## 1. Introduction and Definition
The **Subset Sum Problem** asks: Given a set of non-negative integers $S = \{w_1, w_2, \dots, w_n\}$ and a target sum $M$, is there a subset of $S$ whose elements sum exactly to $M$? In an optimization variant, we might want to find a subset whose sum is as close to $M$ as possible without exceeding it.

While often solved using Dynamic Programming (which takes pseudo-polynomial time $O(n \times M)$) or Backtracking, **Branch and Bound** offers a way to prune the search space by evaluating bounds, making it efficient for certain datasets where DP might consume too much memory.

## 2. Importance and Applications
- **Cryptography:** Used in the design of some public-key cryptosystems (e.g., Merkle-Hellman knapsack cryptosystem).
- **Resource Allocation:** Selecting a combination of projects or items that exactly fit a budget.
- **Scheduling:** Partitioning tasks into two processors such that both finish at the exact same time.

## 3. Key Concepts
- **State Space Tree:** A binary tree where level $i$ represents the decision to include or exclude the $i$-th element, $w_i$.
- **Current Sum ($s$):** The sum of the elements included so far.
- **Remaining Sum ($r$):** The sum of all elements that are yet to be considered. If we are at level $k$, $r = \sum_{i=k+1}^{n} w_i$.
- **Pruning Constraints (Bounds):** At any node at level $k$:
  1.  **Exceeds Target:** If the current sum $s + w_k > M$, we cannot include $w_k$.
  2.  **Cannot Reach Target:** If the current sum $s$ plus all remaining items $r$ is less than the target ($s + r < M$), then even if we take everything left, we won't reach $M$. We prune this branch.

## 4. Step-by-Step Algorithm
Let the set of items be sorted in ascending order (optional, but can help in early pruning) or descending order. Let $W$ be the array of elements, $n$ be the size, and $M$ be the target.

1. Calculate total sum $r = \sum_{i=0}^{n-1} W[i]$.
2. Start recursive function `subsetSum(current_sum, level, remaining_sum)`.
   - Initial call: `subsetSum(0, 0, r)`.
3. Inside `subsetSum(s, k, r)`:
   - **Base/Success Case:** If $s == M$, a subset is found. Print the selected items or return true.
   - **Pruning Check 1:** If $s + r < M$, return (impossible to reach sum).
   - **Pruning Check 2:** If $s > M$, return (exceeded sum).
   - **Include $W[k]$:**
     - If $s + W[k] \le M$:
       - Mark item $k$ as included.
       - Recursively call `subsetSum(s + W[k], k + 1, r - W[k])`.
   - **Exclude $W[k]$:**
     - Recursively call `subsetSum(s, k + 1, r - W[k])`.

## 5. Code Snippet (C)
```c
#include <stdio.h>

// Function to print the subset
void printSubset(int subset[], int size) {
    printf("Subset found: { ");
    for (int i = 0; i < size; i++) {
        printf("%d ", subset[i]);
    }
    printf("}\n");
}

// Branch and Bound recursive function
void subsetSumBB(int S[], int n, int current_subset[], int subset_size, int current_sum, int target, int index, int remaining_sum) {
    // If exact sum is found
    if (current_sum == target) {
        printSubset(current_subset, subset_size);
        // Note: We can return here if we only want one solution, or continue for all solutions
        return; 
    }

    // Base condition: reached end of array
    if (index >= n) return;

    // PRUNING 1: Even if we add all remaining elements, we can't reach the target
    if (current_sum + remaining_sum < target) return;

    // PRUNING 2: The current sum already exceeds the target
    if (current_sum > target) return;

    // Choice 1: INCLUDE the current element S[index]
    if (current_sum + S[index] <= target) {
        current_subset[subset_size] = S[index];
        subsetSumBB(S, n, current_subset, subset_size + 1, current_sum + S[index], target, index + 1, remaining_sum - S[index]);
        // Backtrack is implicitly handled by not incrementing subset_size for the next call
    }

    // Choice 2: EXCLUDE the current element S[index]
    // We only proceed if skipping it still leaves enough remaining elements to reach target
    if (current_sum + remaining_sum - S[index] >= target) {
        subsetSumBB(S, n, current_subset, subset_size, current_sum, target, index + 1, remaining_sum - S[index]);
    }
}

int main() {
    int S[] = {10, 7, 5, 18, 12, 20, 15};
    int n = sizeof(S) / sizeof(S[0]);
    int target = 35;
    
    // Sort array to help with pruning logic (optional but recommended)
    // qsort(S, n, sizeof(int), compare); 

    int total_sum = 0;
    for (int i = 0; i < n; i++) {
        total_sum += S[i];
    }
    
    int current_subset[100]; // Assuming max size 100
    
    if (total_sum < target) {
        printf("Target is greater than the sum of all elements.\n");
    } else {
        subsetSumBB(S, n, current_subset, 0, 0, target, 0, total_sum);
    }
    
    return 0;
}
```

## 6. Complexity Analysis
- **Time Complexity:** Worst case $O(2^n)$, where we have to explore all subsets. However, the bounding constraints (`current_sum + remaining_sum < target` and `current_sum > target`) significantly prune the state space tree, making it much faster in practice compared to pure backtracking.
- **Space Complexity:** $O(n)$ for the recursion stack and the array used to store the current subset.
