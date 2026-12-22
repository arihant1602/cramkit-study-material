---
title: "File System Concepts and Access Methods"
summary: "Files, attributes, operations and open file tables, the layered file system and inode, sequential, direct and indexed access, and file system calls in C."
---

# File System Concepts and Access Methods

A **file** is a named collection of related information on secondary storage. To the user it is the smallest unit of logical storage.

---

## 1. Attributes and Operations

| Attribute | Meaning |
| :--- | :--- |
| Name | human readable |
| Identifier | unique number (the inode number on UNIX) |
| Type | for systems that support it |
| Location | where the blocks are |
| Size | current length |
| Protection | who may read, write, execute |
| Times and owner | for security and monitoring |

**Operations:** create, write, read, reposition (seek), delete, truncate, plus open and close.

### Open files

`open` searches the directory once and returns a small **descriptor**. The kernel keeps:

| Table | Holds |
| :--- | :--- |
| Per-process descriptor table | pointers into the system table |
| System-wide open file table | current offset, open mode, count, pointer to the inode |
| Inode table | attributes and block locations |

After `fork`, parent and child share the same open file entry, so they **share the offset**.

```mermaid
flowchart LR
    A["Process A descriptor 3"] --> O["Open file entry: offset, mode"]
    B["Forked child descriptor 3"] --> O
    O --> I["Inode: size, permissions, block pointers"]
    I --> D["Disk blocks"]
```

### File types and structure

Extensions such as `.c`, `.pdf` hint at type. UNIX treats a file as a stream of bytes. Other systems may impose records.

---

## 2. File System Layers

| Layer | Job |
| :--- | :--- |
| Application programs | use files |
| Logical file system | names, directories, metadata, protection |
| File organisation module | logical to physical block, free space |
| Basic file system | issue block read and write commands, buffering |
| I/O control | device drivers, interrupts |
| Devices | hardware |

A **virtual file system (VFS)** gives one interface over many file system types.

---

## 3. Access Methods

| Method | Idea | Good for | Typical operations |
| :--- | :--- | :--- | :--- |
| Sequential | records in order | compilers, logs | read next, write next, rewind |
| Direct (relative) | jump to block $n$ | databases | read block $n$ |
| Indexed | search an index, then direct access | keyed lookups | find key, then read |
| Indexed sequential | index plus sequential order | ISAM | both |

Sequential access on a direct access file is easy (keep a current position `cp`). The reverse is very inefficient.

### Worked example: direct access

Records of 100 bytes, 512 byte blocks, records do not span blocks. Records per block $= \lfloor 512/100 \rfloor = 5$. Record 23 (counting from 0) is in block $23 \div 5 = 4$, position $3$, at byte offset $300$. Unused space per block is $12$ bytes.

### Worked example: indexed access

10,000 records, 5 per block, gives 2000 data blocks. With 64 index entries per index block we need $\lceil 2000/64 \rceil = 32$ index blocks and a master index of 1. A lookup reads master, index and data: **3 reads**, against up to 2000 reads sequentially.

---

## 4. File Operations with System Calls

```c
#include <dirent.h>
#include <fcntl.h>
#include <stdio.h>
#include <sys/stat.h>
#include <unistd.h>

int main(void) {
    if (mkdir("demo", 0700) != 0) { perror("mkdir"); return 1; }
    int fd = open("demo/data.txt", O_RDWR | O_CREAT | O_EXCL, 0640);
    if (fd < 0) { perror("open"); return 1; }
    if (write(fd, "ABCDEFGHIJ", 10) != 10) { perror("write"); return 1; }

    char buf[5] = {0};
    lseek(fd, 3, SEEK_SET);                 /* direct access to byte 3 */
    if (read(fd, buf, 4) == 4) printf("4 bytes at offset 3: %s\n", buf);
    printf("file pointer now at %ld\n", (long)lseek(fd, 0, SEEK_CUR));

    lseek(fd, 100, SEEK_SET);               /* write past the end */
    if (write(fd, "Z", 1) != 1) { perror("write"); return 1; }
    struct stat st;
    fstat(fd, &st);
    printf("size after sparse write: %ld\n", (long)st.st_size);
    printf("permissions: %o, links: %lu\n",
           (unsigned)(st.st_mode & 0777), (unsigned long)st.st_nlink);
    close(fd);

    link("demo/data.txt", "demo/hard");       /* second name, same inode */
    symlink("data.txt", "demo/soft");         /* a file holding a path */
    stat("demo/data.txt", &st);
    printf("links after hard link: %lu\n", (unsigned long)st.st_nlink);
    unlink("demo/data.txt");
    printf("hard link readable: %s\n", access("demo/hard", R_OK) == 0 ? "yes" : "no");
    printf("soft link readable: %s\n", access("demo/soft", R_OK) == 0 ? "yes" : "no");

    rename("demo/hard", "demo/renamed");
    DIR *d = opendir("demo");
    struct dirent *e;
    int entries = 0;
    while ((e = readdir(d)) != NULL)
        if (e->d_name[0] != '.') entries++;
    closedir(d);
    printf("entries left: %d\n", entries);

    unlink("demo/renamed");
    unlink("demo/soft");
    rmdir("demo");
    return 0;
}
```

Output:

```text
4 bytes at offset 3: DEFG
file pointer now at 7
size after sparse write: 101
permissions: 640, links: 1
links after hard link: 2
hard link readable: yes
soft link readable: no
entries left: 2
```

What the output shows:

- `lseek` gives **direct access**.
- Writing past the end makes a **sparse file**: the size includes the gap.
- A **hard link** is another name for the same inode, so the data survives removal of the first name. A **symbolic link** stores a path and breaks when the path goes.

---

## Common Mistakes

- **Saying `read` seeks by itself to a given place.** It reads at the current offset.
- **Thinking deleting a name deletes the data.** The data goes when the link count is zero and no process has it open.
- **Forgetting `close`.**

---

## Exam notes

**Memorise**

- Attributes, operations, open file tables, access methods.

**Likely questions**

1. **Why is `open` needed?**
   - To avoid searching the directory on every access.

2. **Difference between hard and symbolic links?**
   - Same inode against a stored path name.

3. **Which access method do databases use?**
   - Direct and indexed access.

4. **What does VFS do?**
   - Gives a common interface for different file systems.
