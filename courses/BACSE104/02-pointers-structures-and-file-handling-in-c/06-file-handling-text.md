---
title: "File Handling (Text Files)"
---

# File Handling (Text Files)

File handling in C allows programs to store and retrieve data persistently on non-volatile memory (like a hard drive). Without file handling, all data is lost when the program terminates. C uses the `FILE` structure pointer (defined in `<stdio.h>`) to manage files.

## Opening, Closing, Error Checking

### Opening a File
To perform any operation on a file, it must be opened first using `fopen`.
**Syntax:** `FILE *fopen(const char *filename, const char *mode);`
- `filename`: String containing the name/path of the file.
- `mode`: String specifying the purpose (read, write, append).
- **Returns:** A pointer to a `FILE` structure if successful, or `NULL` if an error occurs.

### Closing a File
After all operations are done, the file must be closed to flush buffers and release system resources using `fclose`.
**Syntax:** `int fclose(FILE *stream);`

### Error Checking
It is crucial to check if `fopen` successfully returned a valid pointer before attempting I/O operations.

```c
#include <stdio.h>
#include <stdlib.h>

int main() {
    FILE *fptr;
    
    fptr = fopen("data.txt", "w");
    
    // Error Checking
    if (fptr == NULL) {
        printf("Error opening file!\n");
        exit(1); // Terminate program
    }
    
    // File operations go here...
    
    fclose(fptr); // Close the file
    return 0;
}
```

## File Modes
File modes dictate how the file can be accessed.
| Mode | Description | Behavior if file doesn't exist | Behavior if file exists |
| :---: | :--- | :--- | :--- |
| `"r"` | Open for reading (Text). | **Fails (Returns NULL)** | Opens file, pointer at start. |
| `"w"` | Open for writing (Text). | Creates a new file. | **Truncates (erases) content.** |
| `"a"` | Open for appending (Text). | Creates a new file. | Appends data to the end. |
| `"r+"`| Read and Write. | Fails | Modifies existing content. |
| `"w+"`| Read and Write. | Creates a new file. | Truncates content. |
| `"a+"`| Read and Append. | Creates a new file. | Appends data to the end. |

*(Note: Adding 'b' to the mode string, e.g., "rb", "wb", "ab", opens the file in Binary mode).*

## Text Input/Output Functions

### 1. `fprintf` and `fscanf` (Formatted I/O)
These functions act exactly like `printf` and `scanf`, but operate on a file stream instead of standard output/input.

- **`int fprintf(FILE *stream, const char *format, ...);`**
- **`int fscanf(FILE *stream, const char *format, ...);`**

**Example (Writing):**
```c
FILE *fp = fopen("record.txt", "w");
if (fp != NULL) {
    int id = 101;
    char name[] = "Alice";
    fprintf(fp, "ID: %d, Name: %s\n", id, name);
    fclose(fp);
}
```

**Example (Reading):**
```c
FILE *fp = fopen("record.txt", "r");
if (fp != NULL) {
    int id;
    char str1[10], str2[10], name[20];
    // Assuming file format is exactly: "ID: 101, Name: Alice"
    fscanf(fp, "%s %d, %s %s", str1, &id, str2, name);
    printf("Read ID: %d, Read Name: %s\n", id, name);
    fclose(fp);
}
```
*Exam Note:* `fscanf` stops reading at the first whitespace character. It is generally not ideal for reading full sentences.

### 2. `fputs` and `fgets` (Line I/O)
These are used for writing and reading strings (lines of text).

- **`int fputs(const char *str, FILE *stream);`**
  Writes a string to the file. Unlike `puts`, it does *not* automatically append a newline `\n`.

- **`char *fgets(char *str, int n, FILE *stream);`**
  Reads a line of text from the file until a newline is encountered, `(n-1)` characters are read, or EOF is reached. It safely null-terminates the string and *includes* the newline character if it was read.

**Example (fgets and fputs):**
```c
FILE *fpWrite = fopen("lines.txt", "w");
if(fpWrite) {
    fputs("Hello World\n", fpWrite);
    fputs("File Handling in C\n", fpWrite);
    fclose(fpWrite);
}

FILE *fpRead = fopen("lines.txt", "r");
char buffer[100];
if(fpRead) {
    // Reading line by line until End Of File
    while(fgets(buffer, sizeof(buffer), fpRead) != NULL) {
        printf("Read: %s", buffer); // printf doesn't need \n since buffer has it
    }
    fclose(fpRead);
}
```

### 3. `fputc` and `fgetc` (Character I/O)
Used for reading/writing single characters.
- **`int fputc(int char, FILE *stream);`**
- **`int fgetc(FILE *stream);`** -> Returns the character read as an integer, or `EOF` (-1) when the end of file is reached.

```c
// Copying a file character by character
FILE *src = fopen("source.txt", "r");
FILE *dest = fopen("dest.txt", "w");
int ch;
if (src && dest) {
    while ((ch = fgetc(src)) != EOF) {
        fputc(ch, dest);
    }
    fclose(src);
    fclose(dest);
}
```