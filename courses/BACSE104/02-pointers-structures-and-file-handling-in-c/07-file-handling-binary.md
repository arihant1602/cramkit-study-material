---
title: "File Handling (Binary Files)"
---

# File Handling (Binary Files)

Text files store data as human-readable ASCII/UTF-8 characters. Binary files store data in the exact binary format (0s and 1s) as it exists in the computer's memory.
Binary files are more efficient for storing complex data structures (like arrays of `structs`) because no conversion (formatting to string) is required, saving time and disk space.

To open a file in binary mode, append `'b'` to the mode string (e.g., `"rb"`, `"wb"`, `"ab"`, `"rb+"`, `"wb+"`).

## Binary Input/Output Functions

The standard functions for binary I/O are `fread` and `fwrite`. They read and write blocks of raw memory bytes directly.

### 1. `fwrite` (Binary Write)
Writes an array of elements directly from memory to a file stream.

**Syntax:**
`size_t fwrite(const void *ptr, size_t size, size_t count, FILE *stream);`
- `ptr`: Pointer to the array/structure/variable in memory to be written.
- `size`: Size in bytes of each element to be written (usually determined using `sizeof`).
- `count`: Number of elements to write.
- `stream`: Pointer to the `FILE` object.
- **Returns:** The total number of elements successfully written.

**Example: Writing a structure to a binary file**
```c
#include <stdio.h>

struct Record {
    int id;
    float value;
};

int main() {
    FILE *fp = fopen("data.bin", "wb"); // 'wb' for write binary
    if (fp == NULL) {
        return 1;
    }

    struct Record rec1 = {101, 99.5};
    struct Record rec2 = {102, 150.0};
    
    // Writing single records
    fwrite(&rec1, sizeof(struct Record), 1, fp);
    
    // Writing an array of records
    struct Record arr[3] = {{1, 1.1}, {2, 2.2}, {3, 3.3}};
    fwrite(arr, sizeof(struct Record), 3, fp);
    
    fclose(fp);
    return 0;
}
```

### 2. `fread` (Binary Read)
Reads an array of elements from a file stream directly into a block of memory.

**Syntax:**
`size_t fread(void *ptr, size_t size, size_t count, FILE *stream);`
- Parameters are identical to `fwrite`, but `ptr` is the destination memory buffer where read data will be stored.
- **Returns:** The total number of elements successfully read. If it returns a value less than `count`, it means EOF was reached or an error occurred.

**Example: Reading a structure from a binary file**
```c
#include <stdio.h>

struct Record {
    int id;
    float value;
};

int main() {
    FILE *fp = fopen("data.bin", "rb"); // 'rb' for read binary
    if (fp == NULL) {
        return 1;
    }

    struct Record temp;
    
    // Reading iteratively until EOF
    // fread returns 1 as long as it successfully reads 1 struct
    while (fread(&temp, sizeof(struct Record), 1, fp) == 1) {
        printf("ID: %d, Value: %.2f\n", temp.id, temp.value);
    }
    
    fclose(fp);
    return 0;
}
```

## Random Access in Files

Sequential access reads/writes data sequentially from the beginning to the end. Random access allows moving the internal file pointer to any specific location within the file, enabling read or write operations at that arbitrary point. This is extremely powerful for binary database files where all records have a fixed size.

### 1. `fseek` (Move File Pointer)
Moves the file pointer to a specific offset relative to a specified origin.

**Syntax:**
`int fseek(FILE *stream, long int offset, int origin);`
- `stream`: Pointer to the `FILE` object.
- `offset`: Number of bytes to offset from `origin` (can be positive to move forward, negative to move backward).
- `origin`: The reference position. It must be one of three constants defined in `<stdio.h>`:
    - `SEEK_SET`: Beginning of the file.
    - `SEEK_CUR`: Current position of the file pointer.
    - `SEEK_END`: End of the file.
- **Returns:** 0 upon success, non-zero on failure.

**Example:**
```c
FILE *fp = fopen("data.bin", "rb");

// Move to the 5th byte from the beginning
fseek(fp, 5, SEEK_SET); 

// Move backward 2 bytes from current position
fseek(fp, -2, SEEK_CUR);

// Move to the very end of the file
fseek(fp, 0, SEEK_END); 
```

**Common use-case: Modifying a specific record in a binary file**
```c
// Suppose we want to read the 3rd record in a binary file of structures.
// Records are 0-indexed, so the 3rd record is at index 2.
int target_index = 2;
long offset = target_index * sizeof(struct Record);

fseek(fp, offset, SEEK_SET); // Jump exactly to the start of the 3rd record
fread(&target_record, sizeof(struct Record), 1, fp); // Read it instantly
```

### 2. `ftell` (Get Current Position)
Returns the current byte offset of the file pointer from the beginning of the file.

**Syntax:**
`long int ftell(FILE *stream);`
- **Returns:** Current byte offset as a `long int`, or `-1L` on error.

**Common use-case: Finding the size of a file in bytes**
A classic trick to find a file's size is to move the pointer to the end using `fseek` and then call `ftell`.

```c
#include <stdio.h>

int main() {
    FILE *fp = fopen("example.txt", "rb"); // Open file
    if (fp) {
        fseek(fp, 0, SEEK_END); // Jump to the end
        long file_size = ftell(fp); // Get the position (which is the size in bytes)
        printf("Size of file: %ld bytes\n", file_size);
        
        rewind(fp); // Optional: Move pointer back to start, equivalent to fseek(fp, 0, SEEK_SET)
        fclose(fp);
    }
    return 0;
}
```