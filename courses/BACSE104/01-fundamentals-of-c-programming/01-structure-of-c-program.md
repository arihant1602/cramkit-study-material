---
title: "Structure of a C Program and Fundamentals"
---

# Structure of a C Program and Fundamentals

## 1. Basic Outline of a C Program

A C program consists of several distinct parts that are executed in a specific sequence.

### Structure Components
1. **Documentation Section:** Comments describing the program.
2. **Link/Preprocessor Section:** Instructions to the compiler to link functions from the system library.
3. **Definition Section:** Defines all symbolic constants.
4. **Global Declaration Section:** Declares variables that are used in more than one function.
5. **`main()` Function Section:** The entry point of every C program.
6. **Subprogram Section:** User-defined functions.

### Syntax and Execution Flow
```c
/* Documentation Section */
#include <stdio.h> // Preprocessor Directive

// Global Declarations
int global_var = 10;

int main() {
    // Declarations
    int local_var = 5;
    
    // Statements
    printf("Hello, World!\n");
    
    // Return statement
    return 0; // 0 indicates successful execution
}
```
*   **Header Files (`#include`)**: The preprocessor includes the contents of header files (e.g., `stdio.h` for Standard I/O) before compilation. This provides the compiler with declarations for functions like `printf`.
*   **`main()`**: Execution strictly begins here. A program must have exactly one `main()` function. The return type is typically `int`.
*   **Declarations**: Variables must be declared before use. In C89, all declarations had to be at the beginning of a block, but C99 allows them anywhere before use.
*   **Statements**: Executable instructions, each terminated by a semicolon `;`.
*   **Return**: Terminates the execution of the function and returns control to the calling process (the operating system in the case of `main`).

## 2. Compiler vs. Interpreter

Both are language translators, converting high-level language into machine code, but they do it differently.

| Feature | Compiler | Interpreter |
| :--- | :--- | :--- |
| **Definition** | Scans the entire program and translates it as a whole into machine code. | Translates the program line-by-line. |
| **Execution Speed** | Faster, as the output is a directly executable machine code file (`.exe` or `.out`). | Slower, as translation occurs simultaneously with execution. |
| **Error Detection** | Lists all errors after analyzing the whole program. Execution stops if there are syntax errors. | Stops translation at the first error. Execution stops immediately upon encountering an error. |
| **Memory** | Requires more memory to store object code. | Requires less memory as no object code is generated. |
| **Examples** | C, C++, Rust | Python, Ruby, JavaScript |

## 3. How C is Compiled (The Build Process)

The journey from source code (`.c`) to an executable involves four main stages:

1.  **Preprocessing (`.i` file generated)**:
    *   Removes comments.
    *   Expands macros (e.g., `#define PI 3.14`).
    *   Includes header files (expands `#include`).
    *   *Command:* `gcc -E program.c -o program.i`
2.  **Compilation (`.s` file generated)**:
    *   Translates the preprocessed C code into Assembly Language code specific to the target architecture.
    *   Syntax checking happens here.
    *   *Command:* `gcc -S program.i -o program.s`
3.  **Assembly (`.o` or `.obj` file generated)**:
    *   The assembler converts assembly code into pure machine code (binary). This is called object code.
    *   *Command:* `gcc -c program.s -o program.o`
4.  **Linking (Executable file generated, e.g., `a.out` or `program.exe`)**:
    *   The linker merges the object code with standard library routines (like `printf` from `libc`) and other user object files.
    *   Resolves external references.

## 4. Variables, Reserved Words, and Data Types

### Reserved Words (Keywords)
C has 32 standard keywords (ANSI C). They have special meaning to the compiler and cannot be used as variable names.
Examples: `int`, `float`, `return`, `if`, `else`, `while`, `struct`, `typedef`, `sizeof`.

### Variables
A named location in memory used to store data.
*   **Rules for naming**: Must begin with a letter or underscore (`_`). Followed by letters, digits, or underscores. Case-sensitive. No spaces or special characters allowed. Max length is compiler-dependent (usually 31 or 63 characters are significant).

```c
int valid_var;
int _validVar;
// int 1Invalid; // Cannot start with a digit
// int invalid var; // Spaces not allowed
```

### Primitive Data Types

| Type | Description | Size (Typical 32/64-bit system) | Format Specifier | Range (Approximate) |
| :--- | :--- | :--- | :--- | :--- |
| `char` | Single character | 1 byte | `%c` | -128 to 127 (or 0 to 255 if unsigned) |
| `int` | Integer | 4 bytes | `%d` or `%i` | -2,147,483,648 to 2,147,483,647 |
| `float` | Single-precision float | 4 bytes | `%f` | 1.2E-38 to 3.4E+38 (6 decimal places) |
| `double` | Double-precision float | 8 bytes | `%lf` | 2.3E-308 to 1.7E+308 (15 decimal places) |
| `void` | Empty/No type | 0 bytes | N/A | N/A |

*Note: The exact size of `int` is architecture-dependent. It's guaranteed that `sizeof(short) <= sizeof(int) <= sizeof(long)`.*

### Sign and Unsigned Concepts
Integer types can be `signed` (default) or `unsigned`.
*   **Signed**: Uses the Most Significant Bit (MSB) as a sign bit (0 for positive, 1 for negative). Stored using 2's complement for negative numbers.
*   **Unsigned**: Does not use a sign bit; all bits represent magnitude, effectively doubling the maximum positive value.
    *   `unsigned int` (4 bytes): Range 0 to 4,294,967,295. Specifier: `%u`.

### Declaring and Initializing Variables
```c
int a; // Declaration
a = 10; // Initialization

float b = 3.14f; // Declaration and initialization. The 'f' suffix is good practice.
char c = 'A';    // Single quotes for characters.
```
*Forgettable Detail: Uninitialized global/static variables default to `0`. Uninitialized local auto variables contain garbage values.*

### Type Qualifiers (const)
The `const` qualifier indicates that the variable's value cannot be changed after initialization.
```c
const int MAX_USERS = 100;
// MAX_USERS = 200; // COMPILER ERROR: assignment of read-only variable
```