**Up:** [[BACSE105(DSA)/Syllabus|BACSE105(DSA)]]

# Types of Asymptotic Notations and Orders of Growth, Algorithm Efficiency

## Introduction
Welcome, future engineers! When we talk about an algorithm's efficiency, saying "it's fast" or "it takes 5 seconds" is mathematically useless. Hardware changes, but mathematical bounds do not. Today, we will learn how to formally categorize algorithm performance using **Asymptotic Notations** and analyze different efficiency scenarios (Best, Worst, Average cases).

## Types of Asymptotic Notations
Asymptotic notations are mathematical tools used to describe the running time (or space) of an algorithm concerning the input size $n$ as $n \to \infty$.

### 1. Big-O Notation ($O$) - Upper Bound
Big-O describes the **worst-case scenario**. It provides an upper bound on the time complexity.
- **Definition:** $f(n) = O(g(n))$ if there exist positive constants $c$ and $n_0$ such that $0 \le f(n) \le c \cdot g(n)$ for all $n \ge n_0$.
- **Meaning:** The algorithm will take *at most* this much time. It will not grow faster than $g(n)$.

### 2. Big-Omega Notation ($\Omega$) - Lower Bound
Big-Omega describes the **best-case scenario**. It provides a lower bound.
- **Definition:** $f(n) = \Omega(g(n))$ if there exist positive constants $c$ and $n_0$ such that $0 \le c \cdot g(n) \le f(n)$ for all $n \ge n_0$.
- **Meaning:** The algorithm will take *at least* this much time.

### 3. Big-Theta Notation ($\Theta$) - Tight Bound
Big-Theta provides a tight bound, meaning the function grows at exactly the same rate as the bound.
- **Definition:** $f(n) = \Theta(g(n))$ if there exist positive constants $c_1, c_2,$ and $n_0$ such that $0 \le c_1 \cdot g(n) \le f(n) \le c_2 \cdot g(n)$ for all $n \ge n_0$.
- **Meaning:** The algorithm's running time is tightly sandwiched between $c_1 \cdot g(n)$ and $c_2 \cdot g(n)$.

### Little-o and Little-omega ($o$ and $\omega$)
- $o(g(n))$ represents an upper bound that is strictly not tight (e.g., $n = o(n^2)$ but $n \neq o(n)$).
- $\omega(g(n))$ represents a lower bound that is strictly not tight.

## Orders of Growth
As input size $n$ scales, different mathematical functions grow at vastly different rates. We rank them from most efficient to least efficient:

1. **$O(1)$ - Constant Time:** Time does not change with input size. (e.g., accessing an array index).
```c
int get_first_element(int arr[]) {
    return arr[0];
}
```
2. **$O(\log n)$ - Logarithmic Time:** Very efficient. The problem size is halved each step. (e.g., Binary Search).
```c
int binary_search(int arr[], int l, int r, int target) {
    while (l <= r) {
        int m = l + (r - l) / 2;
        if (arr[m] == target) return m;
        if (arr[m] < target) l = m + 1;
        else r = m - 1;
    }
    return -1;
}
```
3. **$O(n)$ - Linear Time:** Time scales directly with input size. (e.g., a simple `for` loop).
```c
int linear_search(int arr[], int n, int target) {
    for (int i = 0; i < n; i++) {
        if (arr[i] == target) return i;
    }
    return -1;
}
```
4. **$O(n \log n)$ - Linearithmic Time:** Standard for efficient comparison-based sorts. (e.g., Merge Sort).
```c
void merge_sort_skeleton(int arr[], int l, int r) {
    if (l < r) {
        int m = l + (r - l) / 2;
        merge_sort_skeleton(arr, l, m);
        merge_sort_skeleton(arr, m + 1, r);
        // merge step
    }
}
```
5. **$O(n^2)$ - Quadratic Time:** Inefficient for large datasets. Nested loops. (e.g., Bubble Sort).
```c
void bubble_sort(int arr[], int n) {
    for (int i = 0; i < n - 1; i++) {
        for (int j = 0; j < n - i - 1; j++) {
            if (arr[j] > arr[j + 1]) {
                int temp = arr[j];
                arr[j] = arr[j + 1];
                arr[j + 1] = temp;
            }
        }
    }
}
```
6. **$O(2^n)$ - Exponential Time:** Highly inefficient, often found in brute-force recursive solutions. (e.g., naive recursive Fibonacci).
```c
int fibonacci(int n) {
    if (n <= 1) return n;
    return fibonacci(n - 1) + fibonacci(n - 2);
}
```
7. **$O(n!)$ - Factorial Time:** The absolute worst. (e.g., calculating all permutations of a string).
```c
void swap(char *x, char *y) { 
    char temp = *x; 
    *x = *y; 
    *y = temp; 
}
void permute(char *a, int l, int r) {
    if (l == r) return; // Print permutation
    for (int i = l; i <= r; i++) {
        swap((a + l), (a + i));
        permute(a, l + 1, r);
        swap((a + l), (a + i)); // backtrack
    }
}
```

## Algorithm Efficiency Cases

When analyzing an algorithm, we don't just look at one scenario. We analyze how it behaves based on the *state* of the input data.

### 1. Worst-Case Time Complexity
- **What is it?** The maximum amount of time an algorithm will take for an input of size $n$. 
- **Importance:** This is our guarantee. If we design a pacemaker, we care about the worst-case time. We usually denote this with Big-O ($O$).

### 2. Best-Case Time Complexity
- **What is it?** The minimum amount of time an algorithm will take for an ideal input of size $n$.
- **Importance:** Rarely useful for real-world guarantees, but good for understanding optimal conditions. Usually denoted with Big-Omega ($\Omega$).

### 3. Average-Case Time Complexity
- **What is it?** The expected time an algorithm takes, averaged over all possible inputs of size $n$ (assuming a uniform probability distribution of inputs).
- **Importance:** Highly practical. Quick Sort has a worst-case of $O(n^2)$, but its average case is $O(n \log n)$, making it one of the most widely used sorting algorithms in practice.

## Summary
Understanding these bounds and cases allows you to communicate algorithm efficiency globally using standard mathematical language. Always aim to optimize the worst-case, but don't ignore an algorithm if its average-case is stellar!

