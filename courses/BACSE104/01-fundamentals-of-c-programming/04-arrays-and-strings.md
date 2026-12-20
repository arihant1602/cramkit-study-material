---
title: "Arrays and Strings"
---

# Arrays and Strings

## 1. Arrays (1-D and 2-D)

An array is a collection of contiguous memory locations holding elements of the same data type.

### Declaring and Initializing 1-D Arrays
*   **Syntax:** `data_type array_name[array_size];`
*   The `array_size` must be a constant integer expression greater than zero. (VLA - Variable Length Arrays are allowed in C99, e.g., `int size; scanf("%d", &size); int arr[size];`, but not allowed in global scope or with static storage duration).

```c
// Declaration
int marks[5]; 

// Initialization at declaration
int scores[5] = {85, 90, 78, 92, 88};

// Partial initialization (remaining elements are set to 0)
int numbers[5] = {1, 2}; // Array contains: {1, 2, 0, 0, 0}

// Implicit size
int primes[] = {2, 3, 5, 7}; // Size is automatically 4
```
*Forgettable Detail:* Array indexing always starts at `0`. The last valid index is `size - 1`. C does **NOT** perform bounds checking. Accessing `marks[10]` results in Undefined Behavior (it might crash, it might read garbage memory, or it might silently corrupt data).

### Traversal Using Loops
Iterating through all elements using a `for` loop is standard practice.
```c
int arr[5] = {10, 20, 30, 40, 50};
for (int i = 0; i < 5; i++) {
    printf("Element at %d is %d\n", i, arr[i]);
}
```

### Declaring and Initializing 2-D Arrays
Can be thought of as an array of arrays, or a matrix (rows and columns). Memory is allocated sequentially row by row (Row-Major Order).
```c
// Declaration: 3 rows, 4 columns
int matrix[3][4];

// Initialization
int grid[2][3] = {
    {1, 2, 3}, // Row 0
    {4, 5, 6}  // Row 1
};

// Implicit row dimension (column dimension MUST be specified)
int matrix2[][2] = {{1, 2}, {3, 4}, {5, 6}}; // 3 rows, 2 columns
```
*Traversal requires nested loops:*
```c
for (int i = 0; i < 2; i++) { // Rows
    for (int j = 0; j < 3; j++) { // Columns
        printf("%d ", grid[i][j]);
    }
    printf("\n");
}
```

## 2. Strings and Character Arrays

In C, a string is a 1-D array of characters terminated by a null character `\0` (ASCII value 0).

### Character Arrays vs. Strings
*   **Character Array:** Just an array holding chars. It doesn't need to be null-terminated, but string functions won't work on it.
*   **String:** A character array that ends with `\0`.

```c
// Character array, NOT a string (no null terminator)
char chars[4] = {'a', 'b', 'c', 'd'}; 

// String (explicit null terminator)
char str1[5] = {'t', 'e', 's', 't', '\0'}; 

// String literal (implicitly adds '\0' at the end, size is 5)
char str2[] = "test"; 
```
*Forgettable Detail:* When declaring a char array to hold a string, the size must be at least the length of the text *plus one* for the `\0`. `char name[4] = "John";` is invalid/dangerous because there is no room for `\0`.

### String Literals vs Character Arrays
```c
char arr[] = "Hello";  // Modifiable character array stored in stack/data segment.
arr[0] = 'h';          // Valid.

char *ptr = "Hello";   // Pointer to a string literal. String literals are stored in read-only memory segment.
// ptr[0] = 'h';       // UNDEFINED BEHAVIOR (Segmentation Fault). Cannot modify read-only memory.
ptr = "World";         // Valid. Re-pointing the pointer to a new literal.
```

### String Operations (Library Functions)
Requires `#include <string.h>`.

1.  **`strlen(const char *s)`**: Returns the length of the string, excluding the null terminator.
    ```c
    char s[] = "Hello";
    size_t len = strlen(s); // len is 5.
    // Note: sizeof(s) is 6 (includes '\0').
    ```
2.  **`strcpy(char *dest, const char *src)`**: Copies the string `src` (including `\0`) to `dest`. *Warning:* Does not check if `dest` is large enough.
    ```c
    char dest[20];
    strcpy(dest, "C Programming");
    ```
3.  **`strcat(char *dest, const char *src)`**: Appends `src` to the end of `dest`, overwriting the `\0` at the end of `dest`, and adds a new `\0`. *Warning:* `dest` must have enough capacity to hold the combined string.
    ```c
    char dest[20] = "Hello ";
    strcat(dest, "World"); // dest becomes "Hello World"
    ```
4.  **`strcmp(const char *s1, const char *s2)`**: Compares two strings character by character based on ASCII values.
    *   Returns `0` if strings are exactly equal.
    *   Returns `< 0` if `s1` comes before `s2` in dictionary order.
    *   Returns `> 0` if `s1` comes after `s2`.
    ```c
    int res = strcmp("apple", "banana"); // res < 0
    ```

### Common `scanf()` Mistakes with Strings
```c
char name[50];

// Mistake 1: Using & with array name
// scanf("%s", &name); // Incorrect. 'name' already represents an address (decay to pointer).
scanf("%s", name);   // Correct syntax.

// Mistake 2: Assuming it reads spaces
// If user inputs "John Doe", name will only contain "John". scanf %s stops at space.

// Mistake 3: Buffer Overflow
// scanf("%s", name); If user inputs >49 chars, it overwrites adjacent memory.
// Fix: Use width specifier.
scanf("%49s", name); 

// Note: To read strings with spaces, use `fgets` instead of scanf.
// fgets(name, sizeof(name), stdin);
```