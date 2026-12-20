---
title: "Operators, Conversions, and I/O Statements"
---

# Operators, Conversions, and I/O Statements

## 1. Operators, Precedence, and Associativity

Operators are symbols that tell the compiler to perform specific mathematical or logical manipulations.

### Arithmetic Operators
*   `+` (Addition), `-` (Subtraction), `*` (Multiplication), `/` (Division), `%` (Modulus)
*   *Tricky Detail:* `%` can only be applied to integer types. E.g., `5.5 % 2` causes a compilation error.
*   *Tricky Detail:* Integer division truncates towards zero. `5 / 2` yields `2`. `-5 / 2` yields `-2`.

### Relational Operators
*   `<` (Less than), `<=` (Less than or equal), `>` (Greater than), `>=` (Greater than or equal), `==` (Equal to), `!=` (Not equal to).
*   Return `1` for true and `0` for false.

### Logical Operators
*   `&&` (Logical AND), `||` (Logical OR), `!` (Logical NOT).
*   *Short-Circuit Evaluation:*
    *   In `A && B`, if `A` is false (0), `B` is *never evaluated*.
    *   In `A || B`, if `A` is true (non-zero), `B` is *never evaluated*.
    ```c
    int x = 0, y = 5;
    if (x != 0 && (y / x) > 1) { ... } // Safe: division by zero avoided.
    ```

### Assignment Operators
*   Simple: `=` (Right-to-Left associativity). `a = b = c = 5;` is valid.
*   Compound: `+=`, `-=`, `*=`, `/=`, `%=`, `<<=`, `>>=`, `&=`, `^=`, `|=`.
    *   `a *= b + c` is equivalent to `a = a * (b + c)`, NOT `a = a * b + c`.

### Increment and Decrement Operators
*   `++` (Increment by 1), `--` (Decrement by 1).
*   **Pre-increment (`++a`)**: Increment first, then use the value.
*   **Post-increment (`a++`)**: Use the current value, then increment.
    ```c
    int x = 5, y, z;
    y = ++x; // x becomes 6, y becomes 6
    x = 5;
    z = x++; // z becomes 5, x becomes 6
    ```

### Precedence and Associativity
Determines the order of evaluation when an expression has multiple operators.
*   **Precedence**: Which operator binds tighter. (e.g., `*` has higher precedence than `+`).
*   **Associativity**: The direction of evaluation when operators have the *same* precedence. (Usually Left-to-Right, but Assignment, Unary, and Conditional are Right-to-Left).

**Common Pitfalls:**
```c
int a = 10, b = 20, c = 30;
int result = a == b == 0; 
// Evaluates as: (a == b) == 0 -> (10 == 20) == 0 -> (0) == 0 -> 1.
// NOT a == (b == 0).

int z = a++ + ++a; // UNDEFINED BEHAVIOR. Modifying 'a' multiple times between sequence points.
```

## 2. Type Conversions

Converting one data type into another.

### Implicit Type Conversion (Coercion)
Done automatically by the compiler.
*   **Widening (Promotion)**: Converting a smaller type to a larger type without data loss.
    *   `char` -> `int` -> `float` -> `double`
    *   In an expression with mixed types, the smaller type is promoted to the larger type before the operation.
    ```c
    int i = 5;
    float f = 2.5;
    float result = i + f; // 'i' is implicitly promoted to float (5.0) before addition.
    ```
*   **Narrowing (Demotion)**: Converting a larger type to a smaller type. Can result in data loss (truncation or loss of precision).
    ```c
    float f = 5.99;
    int i = f; // 'i' becomes 5. Fractional part is truncated.
    ```

### Explicit Type Conversion (Type Casting)
Forced conversion by the programmer using the cast operator `(type)`.
*   **Syntax:** `(target_type) expression`
    ```c
    int sum = 17, count = 5;
    double average;
    
    // average = sum / count; // Integer division! Result is 3.0
    average = (double) sum / count; // 'sum' cast to double, then 'count' promoted. Result is 3.4.
    ```

## 3. I/O Statements (printf and scanf)

Standard input/output functions defined in `<stdio.h>`.

### Format Specifiers
*   `%d` / `%i`: Signed decimal integer.
*   `%u`: Unsigned decimal integer.
*   `%f`: Decimal floating point.
*   `%lf`: Double floating point.
*   `%c`: Single character.
*   `%s`: String of characters.
*   `%x` / `%X`: Unsigned hexadecimal.
*   `%o`: Unsigned octal.
*   `%p`: Pointer address.

### printf Usage
Outputs formatted text to standard output (stdout).
```c
int age = 20;
printf("I am %d years old.\n", age);
printf("Pi is approximately %.2f\n", 3.14159); // Restricts to 2 decimal places.
```

### scanf Usage
Reads formatted input from standard input (stdin). Requires the *address* (`&`) of variables (except for arrays/strings).
```c
int num;
float val;
scanf("%d %f", &num, &val); // Note the '&'
```

### scanf Pitfalls
1.  **Missing `&`**: `scanf("%d", num);` leads to a Segmentation Fault at runtime because `scanf` tries to write to the memory address represented by the uninitialized value of `num`.
2.  **Buffer Leftovers (The `\n` problem)**:
    ```c
    int age; char initial;
    scanf("%d", &age); 
    // User types '20' and hits Enter. '20' goes to age. '\n' is left in the input buffer.
    scanf("%c", &initial); 
    // scanf reads the leftover '\n' immediately instead of waiting for character input!
    ```
    *Fix:* Add a space before `%c` to consume whitespace: `scanf(" %c", &initial);`
3.  **No boundary checking on strings**: `scanf("%s", str);` will keep writing past the array bounds if the user types a very long word, leading to buffer overflow. Use width specifiers: `scanf("%19s", str);` (if str is size 20).
4.  **Stops at whitespace for `%s`**: `scanf("%s", str)` stops reading when it encounters a space, tab, or newline. It cannot read a sentence.