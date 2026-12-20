---
title: "Access Specifiers, Constructors, and the `this` Pointer"
---

# Access Specifiers, Constructors, and the `this` Pointer

## Access Specifiers
Access specifiers define how the members (data and functions) of a class can be accessed. In C++, there are three primary access specifiers:

1. **`private`:** 
   - **Visibility inside class:** Fully accessible by any member function of the same class.
   - **Visibility outside class:** Inaccessible. Attempting to access from outside (like in `main()`) yields a compile-time error.
   - **Default behavior:** If no specifier is explicitly stated in a `class`, members are private by default.

2. **`protected`:**
   - **Visibility inside class:** Fully accessible by any member function of the same class.
   - **Visibility outside class:** Inaccessible. 
   - **Key Distinction (for later modules):** Protected members CAN be accessed by member functions of a **derived (child) class**, whereas private members cannot.

3. **`public`:**
   - **Visibility inside class:** Fully accessible.
   - **Visibility outside class:** Fully accessible wherever the object is in scope.

### Demonstration
```cpp
#include <iostream>
using namespace std;

class AccessTest {
private:
    int privData;
protected:
    int protData;
public:
    int pubData;

    void setValues(int a, int b, int c) {
        // All members are accessible from within the class
        privData = a;
        protData = b;
        pubData = c;
    }
};

int main() {
    AccessTest obj;
    // obj.privData = 10; // ERROR: privData is private
    // obj.protData = 20; // ERROR: protData is protected
    obj.pubData = 30;     // SUCCESS: pubData is public
    return 0;
}
```

---

## Constructors and Destructors

### What is a Constructor?
A constructor is a special member function of a class that is executed automatically whenever an object of its class is created.
**Why it is used:** To initialize the data members of an object to valid default or provided values at the time of creation.

**Key Properties for Exams:**
- **Name:** Must have the EXACT SAME NAME as the class.
- **Return Type:** Does NOT have a return type, not even `void`.
- **Access:** Usually declared in the `public` section (if private, you cannot instantiate the class directly from outside, often used in Singleton patterns).
- **Invocation:** Called implicitly when an object is created.

### Default and Parameterized Constructors
1. **Default Constructor:** A constructor with no parameters (or where all parameters have default values).
   - If no constructor is written in the class, the C++ compiler automatically provides an implicit default constructor.
   - However, if you define *any* constructor (e.g., parameterized), the compiler will NOT generate the default one. You must explicitly define it if you need it.

2. **Parameterized Constructor:** A constructor that takes arguments, allowing different objects to be initialized with different values.

### Constructor Overloading
Having more than one constructor in a class with different parameter lists (different number, types, or order of arguments) is called Constructor Overloading. This is a form of compile-time polymorphism.

```cpp
class Rectangle {
private:
    int length, width;
public:
    // 1. Default Constructor
    Rectangle() {
        length = 0;
        width = 0;
        cout << "Default Constructor called" << endl;
    }

    // 2. Parameterized Constructor (Overloaded)
    Rectangle(int l, int w) {
        length = l;
        width = w;
        cout << "Parameterized Constructor called" << endl;
    }

    // 3. Another Parameterized Constructor (Overloaded)
    Rectangle(int a) {
        length = a;
        width = a; // Square
        cout << "Single Parameter Constructor called" << endl;
    }
};

int main() {
    Rectangle r1;          // Calls Default (1)
    Rectangle r2(10, 5);   // Calls Parameterized (2)
    Rectangle r3(4);       // Calls Single Parameter (3)
    // Rectangle r4();     // WARNING: This is a function declaration, not object creation! (Most Empty Parse Rule)
}
```

### Destructors
A destructor is a special member function executed automatically when an object's scope ends, or when `delete` is called on a dynamically allocated object.
**Why used:** To deallocate dynamic memory, close files, release network connections, etc.

**Key Properties for Exams:**
- **Name:** Exact name of the class preceded by a tilde `~`.
- **Return Type/Arguments:** No return type, AND takes ZERO arguments. 
- **Overloading:** Since it takes no arguments, destructors CANNOT be overloaded. A class has exactly ONE destructor.

### Order of Constructor and Destructor Calls
- **Constructors:** Called in the order objects are created.
- **Destructors:** Called in the reverse order of creation (Last-In-First-Out, LIFO) because objects are stored on the stack frame.

```cpp
class Test {
    int id;
public:
    Test(int i) { id = i; cout << "Constructor " << id << endl; }
    ~Test() { cout << "Destructor " << id << endl; }
};

int main() {
    Test t1(1);
    Test t2(2);
    return 0;
}
/* Output:
Constructor 1
Constructor 2
Destructor 2
Destructor 1
*/
```

---

## The `this` Pointer

### Meaning
Every non-static member function in C++ has access to a hidden, implicit pointer named `this`. The `this` pointer holds the memory address of the **current object**—the object on which the member function is being called.
- It is a constant pointer: `ClassName* const this;`

### Use Cases of the `this` Pointer

#### 1. Resolving Name Conflicts (Shadowing)
When a local variable (or parameter) in a member function has the same name as a class data member, the local variable shadows the member. The `this` pointer is used to distinguish the class member from the local variable.

```cpp
class Employee {
private:
    int empId;
public:
    // The parameter name 'empId' shadows the data member 'empId'
    Employee(int empId) {
        // empId = empId; // Logical error: assigns parameter to itself
        this->empId = empId; // Correct: assigns parameter to the object's data member
    }
};
```

#### 2. Returning the Current Object
Useful for method chaining (e.g., `obj.setX(10).setY(20);`). To do this, the function must return a reference to the current object (`*this`).

```cpp
class Chain {
private:
    int x;
public:
    Chain& setX(int a) { // Return reference!
        x = a;
        return *this; // Dereference pointer to return the object itself
    }
    void print() { cout << "X: " << x << endl; }
};

int main() {
    Chain obj;
    obj.setX(5).setX(10); // Method chaining
    return 0;
}
```

#### 3. Passing Object Reference to Another Function
If an object needs to pass itself as an argument to another external function or another object's method, it uses `this`.

```cpp
class Manager; // Forward declaration

void registerManager(Manager* m); // External function

class Manager {
public:
    Manager() {
        registerManager(this); // Passing its own address
    }
};
```