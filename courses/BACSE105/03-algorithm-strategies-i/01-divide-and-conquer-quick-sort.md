**Up:** [[BACSE105(DSA)/Syllabus|BACSE105(DSA)]]

# Divide and Conquer: Quick Sort

## 1. Introduction and Definition
**Quick Sort** is a highly efficient sorting algorithm and is based on the **Divide and Conquer** principle. It works by selecting a 'pivot' element from the array and partitioning the other elements into two sub-arrays, according to whether they are less than or greater than the pivot. The sub-arrays are then sorted recursively.

It is an **in-place** sort (requiring no extra array storage) and is generally faster in practice than other $O(n \log n)$ algorithms like Merge Sort, due to its efficient cache usage and tight inner loop.

## 2. Importance and Applications
- **System Sorts:** It is the underlying algorithm for the default sorting functions in many programming languages (e.g., C's `std::sort` often uses Introsort, which starts with Quicksort).
- **Commercial Computing:** Used extensively in database management systems and search algorithms where massive amounts of data require fast sorting.
- **Hardware implementation:** Its simple operations make it suitable for optimization at the hardware level.

## 3. Key Concepts
- **Pivot Selection:** Choosing the pivot is crucial. Common strategies include picking the first element, the last element, the median, or a random element. A poor pivot choice (e.g., the smallest element in an already sorted array) leads to worst-case performance.
- **Partitioning:** The core of Quick Sort. The goal of the partition function is to place the pivot in its correct sorted, final position, move all smaller elements to its left, and all larger elements to its right.
- **Divide and Conquer:**
  - **Divide:** Partition the array into two sub-arrays around the pivot.
  - **Conquer:** Recursively apply Quick Sort to the left and right sub-arrays.
  - **Combine:** No work is needed to combine; as the array is sorted in place, the entire array becomes sorted once the recursive calls finish.

## 4. Step-by-Step Algorithm
**`quickSort(arr, low, high)`**
1. If `low < high`:
2. Find the partition index `pi` such that `arr[pi]` is placed at the right position.
   `pi = partition(arr, low, high)`
3. Recursively call `quickSort` for the left part: `quickSort(arr, low, pi - 1)`
4. Recursively call `quickSort` for the right part: `quickSort(arr, pi + 1, high)`

**`partition(arr, low, high)`** (Lomuto partition scheme - picking the last element as pivot)
1. Choose the highest index element as pivot: `pivot = arr[high]`.
2. Initialize `i = (low - 1)`. `i` tracks the position of the last smaller element found.
3. Loop `j` from `low` to `high - 1`:
   - If `arr[j] < pivot`:
     - Increment `i`.
     - Swap `arr[i]` and `arr[j]`.
4. Swap `arr[i + 1]` and `arr[high]` (puts the pivot in its correct place).
5. Return `i + 1` (the partition index).

## 5. Code Snippet (C)
```c
#include <stdio.h>

void swap(int* a, int* b) {
    int t = *a;
    *a = *b;
    *b = t;
}

// Partition function (Lomuto partition scheme)
int partition(int arr[], int low, int high) {
    int pivot = arr[high]; // Choosing the last element as the pivot
    int i = (low - 1);     // Index of smaller element

    for (int j = low; j <= high - 1; j++) {
        // If current element is smaller than the pivot
        if (arr[j] < pivot) {
            i++; // increment index of smaller element
            swap(&arr[i], &arr[j]);
        }
    }
    swap(&arr[i + 1], &arr[high]);
    return (i + 1);
}

// The main QuickSort function
void quickSort(int arr[], int low, int high) {
    if (low < high) {
        // pi is partitioning index, arr[p] is now at right place
        int pi = partition(arr, low, high);

        // Separately sort elements before partition and after partition
        quickSort(arr, low, pi - 1);
        quickSort(arr, pi + 1, high);
    }
}

// Utility function to print an array
void printArray(int arr[], int size) {
    for (int i = 0; i < size; i++) {
        printf("%d ", arr[i]);
    }
    printf("\n");
}

int main() {
    int arr[] = {10, 7, 8, 9, 1, 5};
    int n = sizeof(arr) / sizeof(arr[0]);
    
    printf("Original array: \n");
    printArray(arr, n);
    
    quickSort(arr, 0, n - 1);
    
    printf("Sorted array: \n");
    printArray(arr, n);
    return 0;
}
```

## 6. Complexity Analysis
- **Time Complexity:**
  - **Best Case:** $O(n \log n)$. Occurs when the partition process always picks the middle element as pivot.
  - **Average Case:** $O(n \log n)$.
  - **Worst Case:** $O(n^2)$. Occurs when the partition process always picks the greatest or smallest element as pivot. This happens if the array is already sorted (ascending or descending) and the first/last element is picked. Randomized pivot selection avoids this.
- **Space Complexity:** $O(\log n)$ average case, up to $O(n)$ worst case. This is due to the recursive call stack. Even though it's an in-place sort, the recursion depth consumes memory.
