---
title: "Functions"
---

# Functions

Functions are self-contained blocks of code designed to perform a specific, well-defined task. They promote modularity, code reusability, and readability.

## 1. Function Lifecycle: Declaration, Definition, Call

### Function Declaration (Prototype)
Tells the compiler about the function's name, return type, and parameters (number and types) before its actual definition is encountered. Required if the function is called before it is defined.
*   **Syntax:** `return_type function_name(parameter_type_list);`
*   *Detail:* Parameter names in the prototype are optional, only types are required (e.g., `int add(int, int);`), but names are good for documentation.

### Function Definition
The actual implementation of the function. Consists of a header and a body.
*   **Syntax:**
    ```c
    return_type function_name(parameter_list) {
        // Function body statements
        return value; // Required if return_type is not void
    }
    ```

### Function Call
Invoking the function to execute its code.
*   **Syntax:** `function_name(arguments);`

### Complete Example
```c
#include <stdio.h>

// 1. Declaration (Prototype)
int multiply(int a, int b);

int main() {
    int x = 5, y = 10;
    // 3. Function Call. x and y are "Actual Parameters" (Arguments).
    int result = multiply(x, y); 
    printf("Result: %d\n", result);
    return 0;
}

// 2. Function Definition. num1 and num2 are "Formal Parameters".
int multiply(int num1, int num2) {
    return num1 * num2;
}
```

## 2. Parameter Passing Mechanisms

C strictly passes arguments by value. However, we can simulate pass-by-reference using pointers.

### Call by Value
*   A **copy** of the actual parameter's value is passed to the formal parameter.
*   Changes made to the formal parameter inside the function do **NOT** affect the actual parameter in the calling function. They are stored in different memory locations.
```c
void modifyValue(int a) {
    a = a + 10; // Only modifies the local copy 'a'
}

int main() {
    int x = 5;
    modifyValue(x); // Passes the value '5'
    printf("x = %d\n", x); // Output: x = 5. Original 'x' is unchanged.
}
```

### Call by Reference (Using Pointers conceptually)
*   Instead of passing a value, the **memory address** of the actual parameter is passed (using the address-of operator `&`).
*   The function receives a pointer. By dereferencing this pointer (`*`), the function can directly access and modify the original memory location.
*   Changes made inside the function **DO** affect the actual parameters.

```c
// Formal parameter receives an address (pointer)
void modifyReference(int *a) {
    *a = *a + 10; // Dereferences 'a' to modify the original value
}

int main() {
    int x = 5;
    modifyReference(&x); // Passes the address of 'x'
    printf("x = %d\n", x); // Output: x = 15. Original 'x' is modified.
}
```
*Forgettable Detail:* Arrays are always passed by reference (technically, they decay into a pointer to their first element). Therefore, any modifications to array elements inside a function alter the original array.
```c
void clearArray(int arr[]) { // Equivalent to: int *arr
    arr[0] = 0; // Modifies the original array
}
```

## 3. Recursion

Recursion occurs when a function calls itself directly or indirectly. It requires two key components:
1.  **Base Case:** A condition to stop the recursion and return a specific value without making further recursive calls. Prevents infinite loops (and stack overflow).
2.  **Recursive Step:** The part where the function calls itself with modified arguments, moving closer to the base case.

*Memory Note:* Each recursive call creates a new stack frame on the call stack, containing its own local variables. Excessive recursion depth leads to a `Stack Overflow` error.

### Example 1: Factorial
Factorial of `n` (n!) = `n * (n-1)!`. Base case: `0! = 1`.

```c
unsigned long long factorial(int n) {
    // Base Case
    if (n == 0 || n == 1) {
        return 1;
    }
    // Recursive Step
    return n * factorial(n - 1);
}
```

### Example 2: Fibonacci Sequence
Sequence: 0, 1, 1, 2, 3, 5, 8...
Fib(n) = Fib(n-1) + Fib(n-2). Base cases: Fib(0) = 0, Fib(1) = 1.

```c
int fibonacci(int n) {
    // Base Cases
    if (n == 0) {
        return 0;
    } else if (n == 1) {
        return 1;
    }
    // Recursive Step
    return fibonacci(n - 1) + fibonacci(n - 2);
}
```
*Performance Warning:* Recursive Fibonacci is elegant but highly inefficient for large `n` ($O(2^n)$ time complexity) because it recalculates the same subproblems repeatedly. Iterative solutions are preferred for performance.