**Up:** [[BACSE105(DSA)/Syllabus|BACSE105(DSA)]]

# Analysis of Non-Recursive Algorithms: Insertion Sort

## Introduction
Welcome, students! Today we are analyzing one of the most fundamental sorting algorithms: **Insertion Sort**. It is a great example for learning how to analyze non-recursive algorithms. Think of it like sorting a hand of playing cards: you pick one card at a time and insert it into its correct position among the already-sorted cards in your hand.

## Key Concepts
- **In-place Sorting:** The algorithm does not require any additional storage space beyond the original array.
- **Stable Sorting:** It preserves the relative order of elements with equal keys.
- **Online:** It can sort a list as it receives it.

## Step-by-Step Algorithm
Here is the logical flow of Insertion Sort:
1. Assume the first element (index 0) is already sorted.
2. Pick the next element (index 1) and store it in a temporary variable (let's call it `key`).
3. Compare `key` with all elements in the sorted portion (from right to left).
4. Shift all elements that are greater than `key` one position to the right.
5. Insert the `key` into its correct sorted position.
6. Repeat steps 2-5 for all remaining elements.

### Code Snippet (C)
```c
void insertion_sort(int arr[], int n) {
    // Traverse through 1 to n-1
    for (int i = 1; i < n; i++) {
        int key = arr[i];
        int j = i - 1;
        
        // Move elements of arr[0..i-1], that are greater than key,
        // to one position ahead of their current position
        while (j >= 0 && arr[j] > key) {
            arr[j + 1] = arr[j];
            j--;
        }
        arr[j + 1] = key;
    }
}
```

## Time and Space Complexity Analysis

### Time Complexity
To analyze a non-recursive algorithm, we count the number of fundamental operations (like comparisons and assignments) inside loops.
- **Best Case Analysis ($O(N)$):**
  Occurs when the array is already sorted. The inner `while` loop condition `key < arr[j]` is false immediately. We do only 1 comparison per element.
  - Comparisons: $N - 1$
  - Time Complexity: $O(N)$

- **Worst Case Analysis ($O(N^2)$):**
  Occurs when the array is reverse sorted. For the $i$-th element, the `while` loop must iterate $i$ times.
  - Total comparisons: $1 + 2 + 3 + ... + (N-1) = \frac{N(N-1)}{2}$
  - Time Complexity: $O(N^2)$

- **Average Case Analysis ($O(N^2)$):**
  On average, half of the elements in the sorted sub-array are greater than the `key`. We still do a quadratic number of operations.
  - Time Complexity: $O(N^2)$

### Space Complexity
- **Space Complexity ($O(1)$):**
  Insertion sort only requires a constant amount of extra memory space (the `key` variable and iterators). Thus, its space complexity is $O(1)$.

## Practical Examples and Use Cases
- **Small Datasets:** When the number of elements is small (e.g., less than 20-30), Insertion Sort is very fast due to low overhead and lack of recursion stack frames.
- **Nearly Sorted Arrays:** If an array is almost sorted (few inversions), Insertion Sort approaches $O(N)$ performance, making it highly optimal.
- **Hybrid Algorithms:** Used in hybrid sorting algorithms like **Timsort** (used in Python) and **Introsort** (used in C++ STL) to handle small subarrays efficiently.
