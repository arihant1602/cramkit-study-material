---
title: "Function Pointers"
---

# Function Pointers

## Function Pointer Basics
A function pointer is a variable that stores the address of a function. Just like data pointers hold the address of data, function pointers hold the address of executable code. This allows for dynamic calling of functions at runtime, passing functions as arguments to other functions (callbacks), and implementing arrays of functions.

### Function Pointer Syntax
The declaration of a function pointer must match the signature (return type and parameter types) of the function it points to.

**Syntax:** `return_type (*pointer_name)(parameter_types);`

**Important Note:** The parentheses around `*pointer_name` are absolutely necessary. Without them, the declaration represents a function that returns a pointer, rather than a pointer to a function.

```c
// Function prototype
int add(int a, int b);

// Function pointer declaration matching the prototype
int (*func_ptr)(int, int);
```

### Assigning a Function Pointer
You assign a function to a function pointer by simply using the function's name (without parentheses). The function's name acts as the address of the function, similar to how an array name acts as the address of its first element. You can also explicitly use the address-of operator `&`, though it is optional and often omitted.

```c
int add(int a, int b) {
    return a + b;
}

int main() {
    // Declaration
    int (*op_ptr)(int, int);
    
    // Assignment (both are valid and equivalent)
    op_ptr = add; 
    // op_ptr = &add; 
    
    return 0;
}
```

### Calling a Function Pointer
To invoke the function through the pointer, you can either explicitly dereference the pointer using `(*pointer_name)(arguments)` or implicitly call it using `pointer_name(arguments)`. The implicit form is more common in modern C.

```c
#include <stdio.h>

int multiply(int a, int b) {
    return a * b;
}

int main() {
    int (*math_op)(int, int) = multiply;
    
    // Explicit dereference
    int result1 = (*math_op)(5, 4);
    
    // Implicit dereference (preferred)
    int result2 = math_op(5, 4);
    
    printf("Result 1: %d\n", result1); // 20
    printf("Result 2: %d\n", result2); // 20
    
    return 0;
}
```

### Using Function Pointers in Basic Scenarios

**1. Callbacks (Passing functions as arguments):**
A common use case for function pointers is passing a function to another function. The receiving function can then "call back" the passed function. A classic example is the `qsort` function in the C standard library.

```c
#include <stdio.h>

// A generic operation function that takes a function pointer
void perform_operation(int x, int y, int (*operation)(int, int)) {
    int result = operation(x, y);
    printf("Result of operation: %d\n", result);
}

int add(int a, int b) { return a + b; }
int subtract(int a, int b) { return a - b; }

int main() {
    perform_operation(10, 5, add);      // Outputs: 15
    perform_operation(10, 5, subtract); // Outputs: 5
    return 0;
}
```

**2. Array of Function Pointers:**
Function pointers can be stored in an array. This is extremely useful for replacing long `switch-case` statements, creating state machines, or implementing command dispatchers. All functions in the array must have the exact same signature.

```c
#include <stdio.h>

int add(int a, int b) { return a + b; }
int sub(int a, int b) { return a - b; }
int mul(int a, int b) { return a * b; }
int div(int a, int b) { return b != 0 ? a / b : 0; }

int main() {
    // Array of function pointers
    int (*ops[4])(int, int) = {add, sub, mul, div};
    
    int choice = 2; // Suppose user selects 2 for multiplication
    int x = 10, y = 5;
    
    if (choice >= 0 && choice < 4) {
        // Execute the chosen function dynamically
        int result = ops[choice](x, y);
        printf("Result: %d\n", result); // Outputs: 50
    }
    
    return 0;
}
```