---
title: "Dynamic Memory Allocation"
---

# Dynamic Memory Allocation

Dynamic memory allocation in C allows a program to request memory at runtime. This memory is allocated from a region called the **heap**. It provides flexibility compared to static/compile-time allocation (like fixed-size arrays) because the exact amount of memory needed doesn't have to be known beforehand.

The standard library `<stdlib.h>` provides the functions for dynamic memory management.

## Functions for Dynamic Memory Allocation

### 1. `malloc` (Memory Allocation)
`malloc` allocates a single block of contiguous memory of the specified size (in bytes). The allocated memory is **uninitialized**, meaning it contains garbage values.

**Syntax:** `void *malloc(size_t size);`
- **Returns:** A `void` pointer to the first byte of the allocated memory. It must be cast to the desired pointer type. Returns `NULL` if allocation fails.

```c
#include <stdio.h>
#include <stdlib.h>

int main() {
    int *ptr;
    int n = 5;
    
    // Allocate memory for 5 integers
    ptr = (int *)malloc(n * sizeof(int));
    
    if (ptr == NULL) {
        printf("Memory allocation failed!\n");
        return 1;
    }
    
    // Memory contains garbage values initially
    for (int i = 0; i < n; i++) {
        ptr[i] = i + 1; // Assigning values
    }
    
    free(ptr); // Freeing memory
    return 0;
}
```

### 2. `calloc` (Contiguous Allocation)
`calloc` allocates memory for an array of elements. Unlike `malloc`, `calloc` **initializes the allocated memory to zero**.

**Syntax:** `void *calloc(size_t num_elements, size_t element_size);`
- Takes two arguments: number of elements and size of each element.
- **Returns:** A `void` pointer to the allocated memory, or `NULL` on failure.

```c
#include <stdio.h>
#include <stdlib.h>

int main() {
    int *ptr;
    int n = 5;
    
    // Allocate memory for 5 integers and initialize to 0
    ptr = (int *)calloc(n, sizeof(int));
    
    // ptr[0] to ptr[4] are all 0 initially.
    
    free(ptr);
    return 0;
}
```

### 3. `realloc` (Re-allocation)
`realloc` is used to resize an already allocated memory block (either increasing or decreasing its size). If possible, it expands the block in place; otherwise, it allocates a new block, copies the old data, and frees the old block.

**Syntax:** `void *realloc(void *ptr, size_t new_size);`
- `ptr`: Pointer to the previously allocated memory. If `NULL`, `realloc` acts like `malloc`.
- `new_size`: The new size in bytes. If `0` and `ptr` is not `NULL`, it acts like `free`.

```c
#include <stdio.h>
#include <stdlib.h>

int main() {
    int *ptr = (int *)malloc(5 * sizeof(int));
    
    // Resize to hold 10 integers
    int *new_ptr = (int *)realloc(ptr, 10 * sizeof(int));
    
    if (new_ptr == NULL) {
        // realloc failed, original memory is left untouched, we should handle error
        free(ptr);
        return 1;
    }
    
    ptr = new_ptr; // Safe assignment
    free(ptr);
    return 0;
}
```
*Exam Note:* Never do `ptr = realloc(ptr, new_size);` directly without checking. If `realloc` fails (returns `NULL`), you lose the pointer to the original memory, causing a memory leak.

### 4. `free`
Dynamically allocated memory remains allocated until it is explicitly deallocated using `free`. If you don't free it, it leads to memory leaks.

**Syntax:** `void free(void *ptr);`

## Differences Summary
| Feature | `malloc` | `calloc` | `realloc` |
| :--- | :--- | :--- | :--- |
| **Arguments** | 1 (`size`) | 2 (`num`, `size`) | 2 (`ptr`, `new_size`) |
| **Initialization** | Garbage values | Zero initialized | Unchanged (new area is garbage) |
| **Purpose** | Allocate single block | Allocate array block | Resize existing block |

## Memory Leaks
A memory leak occurs when dynamically allocated memory is no longer needed but has not been freed. Over time, memory leaks consume RAM and can cause programs to crash.

**Example of a memory leak:**
```c
void leakyFunction() {
    int *ptr = (int *)malloc(100 * sizeof(int));
    // Do some work...
    // Oops, forgot to call free(ptr)!
    // Once function returns, 'ptr' goes out of scope, but the 100 ints are still on the heap.
}
```

## Allocating for Arrays and Structures

**Array of int:** `(int *)malloc(N * sizeof(int))`
**Array of float:** `(float *)calloc(N, sizeof(float))`

**Allocating for a Structure:**
```c
struct Student {
    int id;
    char name[50];
};

int main() {
    // Pointer to a single struct
    struct Student *s1 = (struct Student *)malloc(sizeof(struct Student));
    
    // Array of structs (e.g., 10 students)
    struct Student *class = (struct Student *)malloc(10 * sizeof(struct Student));
    
    s1->id = 101; // Access using arrow operator
    
    free(s1);
    free(class);
    return 0;
}
```

## Validating Memory Allocation
It is a crucial standard practice to always check if memory allocation was successful before using the pointer.

```c
int *ptr = (int *)malloc(1000 * sizeof(int));
if (ptr == NULL) {
    fprintf(stderr, "Error: Memory allocation failed.\n");
    exit(EXIT_FAILURE); // Terminate program or handle gracefully
}
```