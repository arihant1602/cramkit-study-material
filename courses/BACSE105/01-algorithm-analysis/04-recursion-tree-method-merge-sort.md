**Up:** [[BACSE105(DSA)/Syllabus|BACSE105(DSA)]]

# Analysis of Recursive Algorithms (Recursion Tree Method): Merge Sort

## Introduction
Welcome to our session on algorithm analysis! Today, we will visually demystify the time complexity of recursive algorithms using the **Recursion Tree Method**, with a specific focus on **Merge Sort**. 

A recursion tree is a pictorial representation of a recursive function execution. It breaks down the total cost of a recursive algorithm by displaying the cost of individual subproblems at each level of recursion.

## Key Concepts
- **Nodes:** Represent the cost of a single subproblem (e.g., the cost of merging).
- **Levels:** Represent the depth of the recursion.
- **Root:** Represents the initial problem.
- **Leaves:** Represent the base cases.

## Step-by-Step Algorithm: Merge Sort
Before analyzing, let's recall what Merge Sort does:
1. **Divide:** Split the array of size $n$ into two halves of size $n/2$.
2. **Conquer:** Recursively sort the two halves.
3. **Combine:** Merge the two sorted halves in $O(n)$ time.

The recurrence relation for Merge Sort is:
$$T(n) = 2T\left(\frac{n}{2}\right) + cn$$
(where $cn$ is the cost of dividing and merging, and $c$ is a constant).

### Code Snippet (C)
```c
void merge(int arr[], int l, int m, int r) {
    int i, j, k;
    int n1 = m - l + 1;
    int n2 = r - m;
    int L[n1], R[n2];
    for (i = 0; i < n1; i++) L[i] = arr[l + i];
    for (j = 0; j < n2; j++) R[j] = arr[m + 1 + j];
    i = 0; j = 0; k = l;
    while (i < n1 && j < n2) {
        if (L[i] <= R[j]) { arr[k] = L[i]; i++; }
        else { arr[k] = R[j]; j++; }
        k++;
    }
    while (i < n1) { arr[k] = L[i]; i++; k++; }
    while (j < n2) { arr[k] = R[j]; j++; k++; }
}

void merge_sort(int arr[], int l, int r) {
    if (l < r) {
        int m = l + (r - l) / 2;
        merge_sort(arr, l, m);
        merge_sort(arr, m + 1, r);
        merge(arr, l, m, r);
    }
}
```

## The Recursion Tree Method for Merge Sort

Let's build the tree for $T(n) = 2T(n/2) + cn$:

1. **Level 0 (Root):**
   - The cost of the root is $cn$.
   - It branches into 2 subproblems, each of size $n/2$.
   - Cost at Level 0: **$cn$**

2. **Level 1:**
   - There are 2 nodes, each costing $c(n/2)$.
   - Total cost at Level 1: $2 \times c(n/2) =$ **$cn$**
   - Each node branches into 2, making 4 subproblems of size $n/4$.

3. **Level 2:**
   - There are 4 nodes, each costing $c(n/4)$.
   - Total cost at Level 2: $4 \times c(n/4) =$ **$cn$**

4. **Level $i$:**
   - There are $2^i$ nodes, each costing $c(n/2^i)$.
   - Total cost at Level $i$: $2^i \times c(n/2^i) =$ **$cn$**

### Determining the Height of the Tree
The problem size halves at each step: $n, n/2, n/4, \dots, 1$.
The recursion hits the base case when $n/2^h = 1 \implies 2^h = n \implies h = \log_2 n$.
So, the tree has $\log_2 n$ levels (plus the root level).

### Calculating Total Cost (Time Complexity)
To find the total time complexity, we sum the cost of all levels:
$$Total Cost = \sum_{i=0}^{\log_2 n} (Cost\ of\ Level\ i)$$
$$Total Cost = cn + cn + cn + \dots \text{(for } \log_2 n \text{ levels)}$$
$$Total Cost = cn \times \log_2 n = O(n \log n)$$

## Space Complexity Analysis
Merge Sort requires additional space to merge the subarrays. In a typical implementation, an auxiliary array of size $n$ is used to hold the merged elements.
- Auxiliary Space for merging: $O(n)$
- Recursion Stack Space: The maximum depth of the tree is $\log n$, so the stack requires $O(\log n)$ space.
- **Total Space Complexity:** $O(n) + O(\log n) = O(n)$.

## Practical Uses
The Recursion Tree Method is highly valuable when:
- The recurrence relation does not easily fit into the Master's Theorem.
- You need an intuitive, visual proof of an algorithm's complexity.
- You want to form a good guess for a complexity bound before rigorously proving it using the Substitution Method.
