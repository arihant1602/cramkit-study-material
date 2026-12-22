**Up:** [[BACSE105(DSA)/Syllabus|BACSE105(DSA)]]

# Branch and Bound: LIFO BB and FIFO BB (Job Selection problem)

## 1. Introduction and Definition
**Branch and Bound (BB)** is a systematic method for solving optimization problems (minimization or maximization). It is similar to backtracking in that it explores a state-space tree, but it is typically used for optimization rather than finding all solutions or a single feasible solution. BB systematically enumerates candidate solutions by means of state space search: the set of candidate solutions is thought of as forming a rooted tree with the full set at the root.

To avoid exhaustive search, the algorithm calculates a **bound** on the best possible solution in the subtree of a given node. If this bound is worse than the best solution found so far, the algorithm prunes that subtree.

**Search Strategies in BB:**
1.  **FIFO BB (First-In, First-Out Branch and Bound):** The live nodes (nodes generated but whose children are not yet generated) are maintained in a **Queue**. It explores the tree level by level (similar to Breadth-First Search).
2.  **LIFO BB (Last-In, First-Out Branch and Bound):** The live nodes are maintained in a **Stack**. It explores the tree deeply before backtracking (similar to Depth-First Search).
3.  **LC BB (Least Cost Branch and Bound):** Uses a Priority Queue based on the bound to select the most promising node next.

## 2. The Job Selection (Assignment) Problem
Consider $n$ workers and $n$ jobs. Assigning worker $i$ to job $j$ incurs a cost $C_{i,j}$. The goal is to assign exactly one job to each worker such that the total cost is minimized.
This can be modeled using a state-space tree where level $i$ represents worker $i$, and the branches represent the jobs assigned to worker $i$.

## 3. Key Concepts
- **Cost Matrix:** An $n \times n$ matrix where `cost[i][j]` is the cost of assigning person $i$ to job $j$.
- **Bounding Function:** To prune the tree, we need a lower bound on the cost of completing an assignment from a partial state. A simple bound can be calculated by adding the minimum element from each remaining row (workers not yet assigned) to the current cost.
- **Pruning:** If the lower bound of a node is greater than or equal to the minimum cost found so far (`min_cost`), that node is discarded.

## 4. LIFO vs. FIFO Exploration
Let's conceptualize how nodes are generated for a 3-person, 3-job problem.
Root node is Node 1 (Person 1 needs a job).
Person 1 can take Job A, B, or C (Nodes 2, 3, 4).

### FIFO Branch and Bound (Queue)
- **Data Structure:** Queue.
- **Process:** 
  - Push Root (1).
  - Pop 1. Generate children 2, 3, 4. Push 2, 3, 4 into Queue.
  - Queue is `[2, 3, 4]`.
  - Pop 2 (Person 1->A). Generate its valid children 5 (Person 2->B), 6 (Person 2->C). Push 5, 6.
  - Queue is `[3, 4, 5, 6]`.
  - Pop 3... and so on.
- **Characteristic:** Explores all possibilities for person 1, then person 2, behaving like BFS. Can consume more memory.

### LIFO Branch and Bound (Stack)
- **Data Structure:** Stack.
- **Process:**
  - Push Root (1).
  - Pop 1. Generate children 2, 3, 4. Push 2, 3, 4 into Stack.
  - Stack is `[2, 3, 4]` (Top is 4).
  - Pop 4 (Person 1->C). Generate valid children 5 (Person 2->A), 6 (Person 2->B). Push 5, 6.
  - Stack is `[2, 3, 5, 6]` (Top is 6).
  - Pop 6... and so on.
- **Characteristic:** Dives deep into one possible full assignment before trying others, behaving like DFS. Reaches leaf nodes (complete solutions) faster, which helps in establishing an early `min_cost` for pruning.

## 5. Code Snippet (C)
```c
#include <stdio.h>
#include <limits.h>
#include <stdbool.h>

#define N 4

int min_cost = INT_MAX;

int calculate_bound(int costMatrix[N][N], int worker, int current_cost) {
    int bound = current_cost;
    for (int i = worker; i < N; i++) {
        int min_val = INT_MAX;
        for (int j = 0; j < N; j++) {
            if (costMatrix[i][j] < min_val) {
                min_val = costMatrix[i][j];
            }
        }
        bound += min_val;
    }
    return bound;
}

void assignJobs(int costMatrix[N][N], int worker, int current_cost, bool assigned[N]) {
    if (worker == N) {
        if (current_cost < min_cost) {
            min_cost = current_cost;
        }
        return;
    }

    // Calculate lower bound
    int bound = calculate_bound(costMatrix, worker, current_cost);
    if (bound >= min_cost) {
        return; // Prune
    }

    for (int job = 0; job < N; job++) {
        if (!assigned[job]) {
            assigned[job] = true;
            assignJobs(costMatrix, worker + 1, current_cost + costMatrix[worker][job], assigned);
            assigned[job] = false; // backtrack
        }
    }
}

int main() {
    int costMatrix[N][N] = {
        {9, 2, 7, 8},
        {6, 4, 3, 7},
        {5, 8, 1, 8},
        {7, 6, 9, 4}
    };
    bool assigned[N] = {false};

    assignJobs(costMatrix, 0, 0, assigned);

    printf("Minimum cost for job assignment is: %d\n", min_cost);
    return 0;
}
```

### 5.2 FIFO Branch and Bound (Queue-based BFS)
```c
#include <stdio.h>
#include <limits.h>
#include <stdbool.h>

#define N 4

typedef struct {
    int worker;
    int cost;
    bool assigned[N];
} Node;

int calculate_bound_fifo(int costMatrix[N][N], int worker, int current_cost) {
    int bound = current_cost;
    for (int i = worker; i < N; i++) {
        int min_val = INT_MAX;
        for (int j = 0; j < N; j++) {
            if (costMatrix[i][j] < min_val) {
                min_val = costMatrix[i][j];
            }
        }
        bound += min_val;
    }
    return bound;
}

int main() {
    int costMatrix[N][N] = {
        {9, 2, 7, 8},
        {6, 4, 3, 7},
        {5, 8, 1, 8},
        {7, 6, 9, 4}
    };
    
    Node queue[1000];
    int front = 0, rear = 0;
    
    Node root = {0, 0, {false, false, false, false}};
    queue[rear++] = root;
    
    int min_cost = INT_MAX;
    
    while (front < rear) {
        Node current = queue[front++];
        
        if (current.worker == N) {
            if (current.cost < min_cost) {
                min_cost = current.cost;
            }
            continue;
        }
        
        // Calculate lower bound
        int bound = calculate_bound_fifo(costMatrix, current.worker, current.cost);
        if (bound >= min_cost) continue; // Prune
        
        for (int job = 0; job < N; job++) {
            if (!current.assigned[job]) {
                Node child = current;
                // Copy assignments
                for(int k=0; k<N; k++) child.assigned[k] = current.assigned[k];
                child.assigned[job] = true;
                child.worker = current.worker + 1;
                child.cost = current.cost + costMatrix[current.worker][job];
                queue[rear++] = child;
            }
        }
    }
    
    printf("Minimum cost for job assignment (FIFO) is: %d\n", min_cost);
    return 0;
}
```

## 6. Algorithmic Steps (General BB for Minimization)
1. Initialize a data structure (Queue for FIFO, Stack for LIFO) with the root node. Set `min_cost = INFINITY`.
2. While the data structure is not empty:
   - Extract the next active node $N$.
   - If $N$ is a leaf node (complete assignment):
     - Update `min_cost = min(min_cost, N.cost)`.
   - Else:
     - Generate all valid children of $N$.
     - For each child $C$:
       - Calculate the lower bound of $C$.
       - If `lower_bound(C) < min_cost`:
         - Add $C$ to the data structure.
3. Return `min_cost`.

## 7. Complexity Analysis
- **Time Complexity:** In the worst-case (where pruning doesn't help much), the time complexity is $O(n!)$, as there are $n!$ possible permutations of job assignments. The efficiency depends heavily on the quality of the bounding function. LIFO usually reaches leaf nodes faster, providing earlier bounds for pruning compared to FIFO.
- **Space Complexity:** 
  - **FIFO:** $O(n!)$ in the worst case, as it stores all nodes level by level.
  - **LIFO:** $O(n)$, corresponding to the maximum depth of the state space tree (stack depth). Thus, LIFO is often preferred over FIFO strictly for space considerations in BB.
