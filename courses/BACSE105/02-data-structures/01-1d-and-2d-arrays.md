**Up:** [[BACSE105(DSA)/Syllabus|BACSE105(DSA)]]

# 1D and 2D arrays

## Introduction
An **array** is a fundamental linear data structure consisting of a collection of elements (values or variables), each identified by at least one array index or key. Arrays are stored in contiguous memory locations, making them highly efficient for index-based retrieval.

## Importance
Arrays are crucial because they form the building blocks for more complex data structures like matrices, strings, hash tables, and heaps. They exploit locality of reference, meaning they interact very efficiently with modern CPU caches.

---

## 1-Dimensional (1D) Arrays

### Definition
A 1D array is a linear list of elements of the same data type. It requires a single index to access any specific element.

### Key Concepts
- **Contiguous Memory Allocation:** All elements are stored adjacent to one another in memory.
- **0-Based Indexing:** In C, array indices start at 0.
- **Fixed Size:** Traditionally, the size of an array must be defined at the time of its creation and cannot be changed.

### Operations and Time Complexity
- **Accessing an Element:** $O(1)$ - `array[i]` calculates the memory address directly using the base address and the index.
- **Searching (Linear Search):** $O(N)$ - In the worst case, every element must be checked.
- **Insertion/Deletion (at the end):** $O(1)$ if there is space.
- **Insertion/Deletion (at an arbitrary index):** $O(N)$ because subsequent elements must be shifted.

### Practical Example (C)
```c
#include <stdio.h>

int main() {
    int arr[5] = {10, 20, 30, 40, 50}; // Initialization
    
    // Accessing elements
    printf("Element at index 2: %d\n", arr[2]); // Output: 30
    
    // Updating an element
    arr[1] = 25;
    
    // Traversing the array
    for (int i = 0; i < 5; i++) {
        printf("%d ", arr[i]);
    }
    printf("\n");
    return 0;
}
```

---

## 2-Dimensional (2D) Arrays

### Definition
A 2D array can be visualized as a grid or matrix with rows and columns. It is essentially an array of arrays. Elements are accessed using two indices: one for the row and one for the column.

### Memory Representation
Since memory is 1-dimensional, 2D arrays must be mapped into 1D memory. This is done in two main ways:
1. **Row-Major Order:** Elements of the first row are stored continuously, followed by elements of the second row, and so on. (Used in C).
2. **Column-Major Order:** Elements of the first column are stored continuously, followed by the second column, etc. (Used in Fortran).

### Time Complexity
- **Accessing an Element:** $O(1)$ - The memory address of `matrix[i][j]` is calculated using arithmetic: `BaseAddress + (i * number_of_columns + j) * size_of_element`.
- **Space Complexity:** $O(R \times C)$ where $R$ is rows and $C$ is columns.

### Practical Example (C)
```c
#include <stdio.h>

int main() {
    // 3 rows, 4 columns
    int matrix[3][4] = {
        {1, 2, 3, 4},
        {5, 6, 7, 8},
        {9, 10, 11, 12}
    };
    
    // Accessing an element
    printf("Element at row 1, col 2: %d\n", matrix[1][2]); // Output: 7
    
    // Traversing the 2D array
    for (int i = 0; i < 3; i++) {
        for (int j = 0; j < 4; j++) {
            printf("%d ", matrix[i][j]);
        }
        printf("\n");
    }
    return 0;
}
```

## Use Cases
- **1D Arrays:** Used in implementing lists, strings, sorting algorithms, and maintaining sequence data.
- **2D Arrays:** Used in spreadsheet software, image processing (pixels mapped to grids), board games (like Chess or Tic-Tac-Toe), and representing matrices in mathematics or dynamic programming tables.
