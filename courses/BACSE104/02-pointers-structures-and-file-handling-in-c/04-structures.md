---
title: "Structures"
---

# Structures

Structures (`struct`) in C are user-defined data types that allow grouping variables of different data types under a single name. While arrays hold elements of the same type, structures can hold a heterogeneous collection of data.

## Declaration and Usage

**Declaration Syntax:**
```c
struct structure_name {
    data_type member1;
    data_type member2;
    // ...
}; // Semicolon is mandatory!
```

**Defining Variables:**
Variables of the structure type can be declared immediately after the structure definition or later in the code.

```c
// Method 1: Definition with declaration
struct Point {
    int x;
    int y;
} p1, p2; 

// Method 2: Definition later
struct Student {
    int roll_no;
    float marks;
};

int main() {
    struct Student s1; // Declaring a variable of type struct Student
    
    // Initialization during declaration
    struct Student s2 = {101, 89.5}; 
    return 0;
}
```

## Accessing Members Using Dot and Arrow Operators

- **Dot Operator (`.`):** Used to access structure members of a direct structure variable.
- **Arrow Operator (`->`):** Used to access structure members through a pointer to a structure.

```c
#include <stdio.h>

struct Employee {
    int id;
    float salary;
};

int main() {
    struct Employee emp1 = {1, 50000.0};
    struct Employee *ptr = &emp1; // Pointer to structure

    // Accessing using dot operator
    printf("ID: %d\n", emp1.id);
    
    // Accessing using arrow operator
    printf("Salary: %.2f\n", ptr->salary);
    
    // Equivalent dot notation using pointer dereference
    printf("ID via pointer deref: %d\n", (*ptr).id); 
    
    return 0;
}
```

## Array of Structures
Just like arrays of fundamental data types, you can create an array where each element is a structure.

```c
struct Book {
    char title[50];
    int pages;
};

int main() {
    // Array of 3 Book structures
    struct Book library[3] = {
        {"C Programming", 300},
        {"Data Structures", 450},
        {"Algorithms", 500}
    };

    for(int i = 0; i < 3; i++) {
        printf("Title: %s, Pages: %d\n", library[i].title, library[i].pages);
    }
    return 0;
}
```

## Nested Structures
A structure can have another structure as one of its members.

```c
struct Date {
    int day;
    int month;
    int year;
};

struct Person {
    char name[30];
    struct Date dob; // Nested structure
};

int main() {
    struct Person p1 = {"John Doe", {15, 8, 1995}};
    
    // Accessing nested members requires chained dot operators
    printf("Name: %s\n", p1.name);
    printf("Birth Year: %d\n", p1.dob.year);
    return 0;
}
```

## Structure as Function Arguments

**1. Pass by Value:**
A complete copy of the structure is passed to the function. Modifications inside the function do not affect the original structure. It can be inefficient for large structures due to the overhead of copying.

```c
void printStudent(struct Student s) {
    printf("Roll: %d, Marks: %.2f\n", s.roll_no, s.marks);
    s.marks = 100; // Original variable in caller is NOT modified
}
```

**2. Pass by Pointer (Call by Reference):**
Only the memory address of the structure is passed. It is fast and efficient. Modifications inside the function directly affect the original structure.

```c
void updateMarks(struct Student *s) {
    s->marks += 5; // Modifies the original variable
}

int main() {
    struct Student s1 = {10, 80.0};
    updateMarks(&s1); // Pass the address
    return 0;
}
```

## Structure with Pointers
A structure can contain pointers as members.

```c
struct StringWrapper {
    char *text;
    int length;
};

int main() {
    struct StringWrapper sw;
    sw.text = "Hello World"; // text points to string literal
    sw.length = 11;
    return 0;
}
```

## Self-Referential Structures
A self-referential structure is a structure that contains a pointer to a structure of its own type. This is the foundational concept for building dynamic data structures like Linked Lists, Trees, and Graphs.

**Why is it possible?**
The compiler must know the size of the structure. While a structure cannot contain a direct instance of itself (which would lead to an infinitely recursive size), it *can* contain a pointer to itself because all pointers have a fixed size regardless of what they point to.

**Simple Implementation (Linked List Node):**
```c
struct Node {
    int data;           // Data part
    struct Node *next;  // Pointer to the next structure of the same type
};

int main() {
    struct Node n1, n2, n3;
    
    n1.data = 10;
    n2.data = 20;
    n3.data = 30;
    
    // Linking the structures
    n1.next = &n2;
    n2.next = &n3;
    n3.next = NULL; // Mark end of the list
    
    // Traversing the self-referential structure
    struct Node *head = &n1;
    while(head != NULL) {
        printf("%d -> ", head->data);
        head = head->next; // Move to the next node
    }
    printf("NULL\n");
    return 0;
}
```