**Up:** [[BACSE105(DSA)/Syllabus|BACSE105(DSA)]]

# Backtracking: 0-1 Knapsack

## 1. Introduction and Definition
The **0-1 Knapsack Problem** is a classic optimization problem in computer science. Given a set of $n$ items, each with a weight $w_i$ and a profit (or value) $p_i$, and a knapsack with a maximum weight capacity $W$, the objective is to determine which items to include in the knapsack to maximize the total profit without exceeding its capacity. The "0-1" constraint means you must either take an entire item (1) or leave it (0); you cannot take fractions of an item.

**Backtracking** is an algorithmic technique for solving problems recursively by trying to build a solution incrementally, one piece at a time, and removing those solutions that fail to satisfy the constraints of the problem at any point of time (by "backtracking").

## 2. Importance and Applications
- **Resource Allocation:** Financial modeling, where limited capital needs to be invested in various projects to maximize return.
- **Logistics:** Cargo loading where the value of shipped goods needs to be maximized under strict weight limitations.
- **Cryptography:** Certain knapsack-based cryptosystems rely on the difficulty of this problem.

## 3. Key Concepts
- **State Space Tree:** We can represent the problem as a binary tree where each level $i$ corresponds to the $i$-th item. The left branch means "exclude item $i$" ($x_i = 0$) and the right branch means "include item $i$" ($x_i = 1$).
- **Bounding Function:** To avoid exploring the entire tree (which has $2^n$ leaves), backtracking uses a bounding function. We calculate an upper bound on the maximum profit achievable from the current node. If this upper bound is less than or equal to the maximum profit found so far (the best known solution), we "prune" this branch and backtrack.
- **Pruning:** Discarding a branch of the state space tree when we know it cannot yield a better solution than what we already have.

## 4. Step-by-Step Algorithm
Let `n` be the number of items, `W` be the knapsack capacity.
Assume items are sorted in descending order of their profit-to-weight ratio ($p_i / w_i$).

1. Start at the root node (level 0), with current profit $P = 0$ and current weight $w = 0$.
2. At level $i$, calculate the **upper bound** of profit if we explore the subtree.
3. If the bound is greater than `max_profit` and $w + w_i \le W$:
   - Set $x_i = 1$ (include item $i$).
   - Recursively call for level $i+1$ with updated weight and profit.
4. Set $x_i = 0$ (exclude item $i$).
   - Recursively call for level $i+1$ with the same weight and profit.
5. Keep updating `max_profit` whenever a leaf node (or a node that represents a valid combination) has a higher profit.

### Upper Bound Calculation (Fractional Knapsack)
To find the optimistic bound at a node:
- Take the current profit.
- Add items entirely until the knapsack is full.
- For the item that overflows the knapsack, add its fractional value to fill the remaining capacity.

## 5. Code Snippet (C)
```c
#include <stdio.h>
#include <stdlib.h>

struct Item {
    int weight;
    int value;
};

// Sort by value/weight ratio
int compare(const void *a, const void *b) {
    struct Item *item1 = (struct Item *)a;
    struct Item *item2 = (struct Item *)b;
    double r1 = (double)item1->value / item1->weight;
    double r2 = (double)item2->value / item2->weight;
    if (r1 < r2) return 1;
    else if (r1 > r2) return -1;
    return 0;
}

int maxProfit = 0;

// Bounding function using Fractional Knapsack logic
double bound(int level, int currentWeight, int currentProfit, int W, struct Item items[], int n) {
    if (currentWeight >= W) return 0;
    double profit_bound = currentProfit;
    int j = level;
    int totweight = currentWeight;

    while (j < n && totweight + items[j].weight <= W) {
        totweight += items[j].weight;
        profit_bound += items[j].value;
        j++;
    }

    if (j < n) {
        profit_bound += (W - totweight) * ((double)items[j].value / items[j].weight);
    }
    return profit_bound;
}

void knapsackBacktrack(int level, int currentWeight, int currentProfit, int W, struct Item items[], int n) {
    if (level == n) {
        if (currentProfit > maxProfit) {
            maxProfit = currentProfit;
        }
        return;
    }

    // Try including the item if it fits
    if (currentWeight + items[level].weight <= W) {
        knapsackBacktrack(level + 1, currentWeight + items[level].weight, currentProfit + items[level].value, W, items, n);
    }

    // Try excluding the item if the upper bound is better than maxProfit
    if (bound(level + 1, currentWeight, currentProfit, W, items, n) > maxProfit) {
        knapsackBacktrack(level + 1, currentWeight, currentProfit, W, items, n);
    }
}

int main() {
    struct Item items[] = {{10, 60}, {20, 100}, {30, 120}};
    int n = sizeof(items) / sizeof(items[0]);
    int W = 50;
    
    qsort(items, n, sizeof(struct Item), compare); // Optional for naive backtracking, essential for branch and bound
    knapsackBacktrack(0, 0, 0, W, items, n);
    
    printf("Maximum Profit: %d\n", maxProfit);
    return 0;
}
```

## 6. Complexity Analysis
- **Time Complexity:** $O(2^n)$ in the worst case, as the algorithm might have to explore all possible combinations (nodes in the state space tree). However, with effective pruning (bounding function), it explores far fewer nodes in practice.
- **Space Complexity:** $O(n)$ due to the recursive call stack depth, which corresponds to the number of items.
