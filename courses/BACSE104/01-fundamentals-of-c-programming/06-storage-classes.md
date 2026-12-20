---
title: "Storage Classes in C"
---

# Storage Classes in C

Storage classes define four crucial attributes of variables/functions in C:
1.  **Storage:** Where the variable is stored (Memory/RAM or CPU Register).
2.  **Initial Value:** Default value if not explicitly initialized (Garbage or Zero).
3.  **Scope:** The region of the code where the variable is accessible (Visibility).
4.  **Lifetime:** The duration for which the variable exists in memory before being destroyed.

There are four storage classes: `auto`, `register`, `static`, and `extern`.

---

## 1. `auto` (Automatic)

This is the default storage class for all local variables defined within a block or function. The keyword `auto` is rarely written explicitly.

*   **Storage:** Main Memory (Stack).
*   **Initial Value:** Garbage Value (unpredictable).
*   **Scope:** Local (within the block `{}` where it is defined).
*   **Lifetime:** Ends when execution leaves the block in which it is defined.

```c
void myFunc() {
    int a = 10;        // Implicitly 'auto'
    auto int b = 20;   // Explicitly 'auto'
    
    {
        int c = 30; // Scope of 'c' is just this inner block
        printf("%d", c); 
    }
    // printf("%d", c); // ERROR: 'c' is out of scope and destroyed
}
```

---

## 2. `register`

Requests the compiler to store the variable in a CPU register instead of RAM. This allows for extremely fast access. Used for frequently accessed variables, like loop counters.

*   **Storage:** CPU Register (if available). If registers are full, the compiler automatically degrades it to `auto` (stored in Memory).
*   **Initial Value:** Garbage Value.
*   **Scope:** Local.
*   **Lifetime:** Ends when execution leaves the block.

*Restrictions & Tricky Details:*
*   You **cannot** obtain the memory address of a register variable using the `&` operator because CPU registers do not have memory addresses in the standard sense. `int *ptr = &counter;` (where counter is `register`) will cause a compilation error.
*   Only applicable to local variables, not globals.

```c
void loopFunc() {
    register int i;
    for(i = 0; i < 10000; i++) {
        // Fast execution since 'i' is ideally in a CPU register
    }
}
```

---

## 3. `static`

Preserves the variable's value across multiple function calls. It initializes only **once** and retains its value until the program terminates.

*   **Storage:** Main Memory (Data Segment, specifically BSS if uninitialized, Data if initialized).
*   **Initial Value:** Zero (`0` for int/float, `\0` for chars, `NULL` for pointers).
*   **Scope:** Local to the block in which it is defined.
*   **Lifetime:** Entire execution of the program.

```c
#include <stdio.h>

void counterFunction() {
    int auto_count = 0;       // Re-initialized every call
    static int stat_count = 0; // Initialized ONLY ONCE

    auto_count++;
    stat_count++;

    printf("Auto: %d, Static: %d\n", auto_count, stat_count);
}

int main() {
    counterFunction(); // Prints: Auto: 1, Static: 1
    counterFunction(); // Prints: Auto: 1, Static: 2
    counterFunction(); // Prints: Auto: 1, Static: 3
    return 0;
}
```
*Global Scope Note:* If `static` is applied to a **global** variable or a function, it restricts its visibility (scope) strictly to the file in which it is declared. It cannot be accessed by other files using `extern`.

---

## 4. `extern` (External)

Used to give a reference to a global variable that is visible to ALL program files. When you use `extern`, the variable cannot be initialized in that declaration; it simply tells the compiler "this variable is defined elsewhere."

*   **Storage:** Main Memory (Data Segment).
*   **Initial Value:** Zero (since global variables default to 0).
*   **Scope:** Global (can be accessed from any file).
*   **Lifetime:** Entire execution of the program.

### File 1: `main.c`
```c
#include <stdio.h>

// Definition and allocation of memory
int global_config = 100; 

void displayConfig(); // Function prototype

int main() {
    printf("Initial config: %d\n", global_config);
    displayConfig();
    return 0;
}
```

### File 2: `helper.c`
```c
#include <stdio.h>

// Declaration ONLY. Tells compiler 'global_config' exists somewhere else.
// No memory is allocated here.
extern int global_config; 

void displayConfig() {
    global_config += 50; // Modifying the variable defined in main.c
    printf("Updated config in helper: %d\n", global_config);
}
```
*Forgettable Detail:* `extern int x;` is a declaration. `int x;` outside any function is both a declaration and a definition (memory allocated). Attempting to initialize an extern variable at declaration time (e.g., `extern int x = 10;`) converts it into a definition, overriding the extern property in some contexts and causing linker errors if defined elsewhere.