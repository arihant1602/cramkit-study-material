---
title: "Pointers and Arrays"
---

# Pointers and Arrays

## Pointers and Pointer Arithmetic

### Basics: Declaration, Initialization, Dereferencing
A pointer is a variable that stores the memory address of another variable.

**Syntax and Declaration:**
The syntax for declaring a pointer is: `data_type *pointer_name;`
The asterisk `*` denotes that the variable is a pointer.

```c
int *p;    // Pointer to an integer
char *c;   // Pointer to a character
float *f;  // Pointer to a float
```

**Initialization:**
A pointer is initialized by assigning it the address of a variable using the "address-of" operator `&`.

```c
int num = 10;
int *p = &num; // p now holds the memory address of num
```

**Dereferencing:**
Dereferencing means accessing the value stored at the memory address the pointer holds. This is done using the "value-at-address" operator `*` (also known as the indirection operator).

```c
int num = 10;
int *p = &num;
printf("Value of num: %d\n", *p); // Outputs 10
*p = 20;                          // Modifies num to 20
```

### Pointer Expressions
Pointers can be used in expressions. When a pointer is dereferenced, it acts like an ordinary variable.

```c
int x = 10, y = 5;
int *p1 = &x, *p2 = &y;

int sum = *p1 + *p2; // sum = 10 + 5 = 15
*p1 = *p1 * 2;       // x becomes 20
```

### Pointer Arithmetic on Arrays
Pointer arithmetic allows performing addition and subtraction on pointers. The arithmetic is scaled by the size of the data type the pointer points to.

Valid operations:
- Addition/subtraction of an integer to/from a pointer.
- Subtraction of two pointers (pointing to elements of the same array).
- Comparison of two pointers.

```c
int arr[5] = {10, 20, 30, 40, 50};
int *p = arr; // p points to arr[0]

p = p + 2; // p now points to arr[2]. Address increases by 2 * sizeof(int).
printf("%d\n", *p); // Outputs 30

p++; // Increments pointer to point to next element (arr[3])
```

### Pointer-to-Pointer
A pointer-to-pointer stores the address of another pointer.

**Syntax:** `data_type **pointer_name;`

```c
int var = 100;
int *p = &var;       // p holds address of var
int **ptr = &p;      // ptr holds address of p

printf("Value of var: %d\n", var);
printf("Value using p: %d\n", *p);
printf("Value using ptr: %d\n", **ptr);
```

### Null Pointer and Dangling Pointer
**Null Pointer:** A pointer that does not point to any valid memory location. It is initialized with `NULL`. Used to indicate that the pointer is currently unassigned.
```c
int *p = NULL;
if (p == NULL) {
    // Check before dereferencing
}
```

**Dangling Pointer:** A pointer pointing to a memory location that has been freed or deleted. Dereferencing a dangling pointer leads to undefined behavior.
```c
int *p = (int *)malloc(sizeof(int));
*p = 10;
free(p); // Memory freed
// p is now a dangling pointer
p = NULL; // Best practice: assign NULL after freeing
```

### Traversing Arrays Using Pointers
Since arrays are contiguous blocks of memory, pointers are heavily used for traversal.

```c
int arr[5] = {1, 2, 3, 4, 5};
int *p = arr;

for(int i = 0; i < 5; i++) {
    printf("%d ", *(p + i)); // Equivalent to arr[i]
}
```

## Pointers with Arrays and Functions

### Array and Pointer Relationship
The name of an array acts as a constant pointer to the first element of the array.
`arr` is equivalent to `&arr[0]`.
`arr[i]` is equivalent to `*(arr + i)`.

```c
int arr[3] = {10, 20, 30};
int *p = arr;

printf("%d\n", *arr);       // 10
printf("%d\n", *(arr + 1)); // 20
```
Note: You cannot reassign an array name (`arr = p` is illegal because `arr` is a constant pointer).

### Passing Arrays to Functions via Pointer
When an array is passed to a function, it is converted (decays) into a pointer to its first element. The function actually receives a pointer, not a copy of the array.

```c
void printArray(int *arr, int size) {
    for (int i = 0; i < size; i++) {
        printf("%d ", arr[i]); // or *(arr + i)
    }
}

int main() {
    int myArr[] = {1, 2, 3};
    printArray(myArr, 3);
    return 0;
}
```

### Strings as Pointers
A string literal evaluates to a pointer to its first character.

```c
char *str = "Hello"; // str points to 'H'
```
Modifying a string literal via a pointer leads to undefined behavior because string literals are typically stored in read-only memory.
Using an array allows modification:
```c
char strArr[] = "Hello";
strArr[0] = 'J'; // Valid
```

### Pointer Parameters Enabling Call-by-Reference
In C, everything is passed by value. To modify the actual variable passed from the caller, we must pass its memory address (using pointers). This simulates call-by-reference.

```c
void swap(int *a, int *b) {
    int temp = *a;
    *a = *b;
    *b = temp;
}

int main() {
    int x = 5, y = 10;
    swap(&x, &y); // Passing addresses
    // x is now 10, y is now 5
    return 0;
}
```