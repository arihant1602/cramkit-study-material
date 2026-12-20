---
title: "Unions and Bit Fields"
---

# Unions and Bit Fields

## Unions
A `union` is a user-defined data type similar to a `struct`, but with one critical difference regarding memory allocation.

### Syntax and Purpose
**Syntax:** The syntax is identical to a structure, replacing the keyword `struct` with `union`.
```c
union Data {
    int i;
    float f;
    char str[20];
};
```
**Purpose:** Unions are used for **memory conservation**. They allow storing different types of data in the same memory location, but *only one at a time*. This is highly useful in scenarios like hardware device drivers, parsing network packets, or memory-constrained embedded systems where a variable might represent one of many possible data types depending on the context.

### Memory Sharing Behavior
- **Memory Allocation:** The compiler allocates memory equal to the size of the *largest member* of the union.
- **Overlapping Memory:** All members of the union share the exact same starting memory address.
- **Data Corruption:** Because memory is shared, writing to one member will overwrite the data stored by any other member. Only the member most recently assigned contains valid data.

### Difference Between Structure and Union
| Feature | Structure (`struct`) | Union (`union`) |
| :--- | :--- | :--- |
| **Memory Allocation** | Memory allocated = sum of the sizes of all members (plus padding). | Memory allocated = size of the largest member. |
| **Member Access** | All members can be accessed concurrently. | Only one member can be accessed at a time. |
| **Initialization** | All members can be initialized at once. | Only the first member can be initialized during declaration (in older C standards). |
| **Address** | Each member has a distinct memory address. | All members share the same starting address. |

### Simple Input-Output Program
```c
#include <stdio.h>
#include <string.h>

union VariantData {
    int int_val;
    float float_val;
    char char_val[20];
};

int main() {
    union VariantData data;
    
    printf("Size of union: %lu bytes\n", sizeof(data)); // Size will be 20 bytes (size of char array)

    // Assigning integer
    data.int_val = 10;
    printf("Integer assigned: %d\n", data.int_val);

    // Assigning float (overwrites int_val!)
    data.float_val = 220.5;
    printf("Float assigned: %.2f\n", data.float_val);
    
    // If we try to read int_val now, it will be corrupted/meaningless
    printf("Attempting to read corrupted integer: %d\n", data.int_val); 

    // Assigning string (overwrites float_val!)
    strcpy(data.char_val, "Hello C");
    printf("String assigned: %s\n", data.char_val);

    return 0;
}
```

---

## Bit-Fields
Bit-fields provide a way to declare struct or union members with a specific width in bits.

### Purpose (Memory Efficiency)
In systems programming, hardware interfacing, or when designing protocols, it is common to deal with flags or states that only require a few bits (e.g., a boolean flag only needs 1 bit, representing a value from 0-3 only needs 2 bits).
Using standard data types like `int` (typically 32 bits) for a boolean flag is wasteful. Bit-fields allow packaging multiple small variables into a single integer or byte, dramatically reducing memory footprint.

### Basic Syntax
Bit-fields are declared inside a `struct` or `union`. You append a colon `:` and the number of bits to the member declaration.
The type must be an integer type (`int`, `unsigned int`, `signed int`). Using `unsigned int` is strongly recommended for bit-fields to avoid unexpected behavior with the sign bit.

```c
struct {
    data_type member_name : width_in_bits;
};
```

### Small Examples (e.g., flags)

**Without Bit-Fields:**
```c
struct Status1 {
    unsigned int is_ready;     // 4 bytes
    unsigned int has_error;    // 4 bytes
    unsigned int is_running;   // 4 bytes
}; // Total size: 12 bytes
```

**With Bit-Fields:**
```c
#include <stdio.h>

struct Status2 {
    unsigned int is_ready   : 1; // Requires 1 bit (0 or 1)
    unsigned int has_error  : 1; // Requires 1 bit
    unsigned int is_running : 1; // Requires 1 bit
    unsigned int power_level: 3; // Requires 3 bits (0 to 7)
}; 

int main() {
    struct Status2 device_status;
    
    // Printing size
    // Size will typically be 4 bytes (size of unsigned int) because 
    // all these bits easily fit into a single 32-bit word.
    printf("Size of struct with bit-fields: %lu bytes\n", sizeof(device_status));
    
    // Assignment
    device_status.is_ready = 1;
    device_status.has_error = 0;
    device_status.power_level = 5; // Fits in 3 bits (binary 101)
    
    // Access
    printf("Power Level: %d\n", device_status.power_level);
    
    // Important Exam Note: Address-of operator (&) cannot be used on bit-field members!
    // printf("%p", &device_status.is_ready); // THIS IS A COMPILATION ERROR
    
    return 0;
}
```