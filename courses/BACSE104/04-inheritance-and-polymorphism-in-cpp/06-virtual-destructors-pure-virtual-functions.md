---
title: "Virtual Destructors and Pure Virtual Functions"
---

# Virtual Destructors and Pure Virtual Functions

## Virtual Destructors

### When and Why Virtual Destructors Are Needed
In C++, when you dynamically allocate memory for a derived class object and assign it to a **base class pointer**, you must use `delete` on that pointer to free the memory.

If the base class destructor is **non-virtual**, the compiler uses static binding and only calls the **base class destructor**. The derived class destructor is **not called**, leading to a **memory leak** (any dynamically allocated memory in the derived class will not be freed).

To ensure that both the derived class and base class destructors are called, the base class destructor must be declared as `virtual`.

### Example: Deleting Derived Objects Through Base Class Pointer

**Problem: Memory Leak without Virtual Destructor**
```cpp
#include <iostream>
using namespace std;

class Base {
public:
    Base() { cout << "Base Constructor" << endl; }
    ~Base() { cout << "Base Destructor (Non-Virtual)" << endl; } 
};

class Derived : public Base {
public:
    Derived() { cout << "Derived Constructor" << endl; }
    ~Derived() { cout << "Derived Destructor" << endl; }
};

int main() {
    Base* ptr = new Derived(); // Upcasting
    delete ptr; 
    // Output:
    // Base Constructor
    // Derived Constructor
    // Base Destructor (Non-Virtual) 
    // -> Derived Destructor missing! Memory leak!
    return 0;
}
```

**Solution: Virtual Destructor**
```cpp
#include <iostream>
using namespace std;

class Base {
public:
    Base() { cout << "Base Constructor" << endl; }
    virtual ~Base() { cout << "Base Destructor (Virtual)" << endl; } // Add virtual
};

class Derived : public Base {
public:
    Derived() { cout << "Derived Constructor" << endl; }
    ~Derived() { cout << "Derived Destructor" << endl; }
};

int main() {
    Base* ptr = new Derived(); 
    delete ptr; 
    // Output:
    // Base Constructor
    // Derived Constructor
    // Derived Destructor      <- Called correctly!
    // Base Destructor (Virtual) <- Called correctly!
    return 0;
}
```
**Exam Rule:** Always make the destructor `virtual` if a class is meant to be inherited and will be manipulated polymorphically via base-class pointers.

---

## Pure Virtual Functions and Abstract Classes

### What is a Pure Virtual Function?
A pure virtual function is a virtual function in a base class that has **no definition** (no body) in that base class. It serves merely as an interface or template that forces derived classes to provide their own implementation.

### Syntax and Meaning of `0`
To declare a pure virtual function, append `= 0` to the function declaration.
```cpp
virtual ReturnType functionName(Parameters) = 0;
```
**Meaning of `= 0`**: It tells the compiler "this function is purely virtual; do not look for an implementation in this class."

### Abstract Classes
A class that contains **at least one pure virtual function** is automatically considered an **Abstract Class**.

**Key Characteristics of Abstract Classes:**
1. **Cannot be Instantiated:** You cannot create objects of an abstract class. (`Shape s;` is illegal if `Shape` is abstract).
2. **Pointers/References are Allowed:** You can create pointers or references of an abstract class type to point to derived class objects (`Shape* s = new Circle();`).
3. **Derived Class Obligation:** Any concrete (instantiable) derived class **must implement all** pure virtual functions of the base abstract class. If a derived class fails to implement them, it also becomes an abstract class.

### Comprehensive Example
```cpp
#include <iostream>
using namespace std;

// Abstract Class
class Shape {
public:
    // Pure Virtual Function
    virtual void draw() = 0; 
    
    // Normal function allowed in abstract classes
    void info() {
        cout << "I am a shape." << endl;
    }
    
    virtual ~Shape() {} // Virtual destructor for safety
};

// Concrete Derived Class
class Circle : public Shape {
public:
    // MUST implement the pure virtual function
    void draw() override {
        cout << "Drawing a Circle." << endl;
    }
};

// Concrete Derived Class
class Rectangle : public Shape {
public:
    // MUST implement the pure virtual function
    void draw() override {
        cout << "Drawing a Rectangle." << endl;
    }
};

int main() {
    // Shape s; // ERROR: Cannot declare variable of abstract type 'Shape'
    
    Shape* shape1 = new Circle();
    Shape* shape2 = new Rectangle();
    
    shape1->info(); // Inherited method
    shape1->draw(); // Calls Circle's draw via dynamic binding
    
    shape2->draw(); // Calls Rectangle's draw via dynamic binding
    
    delete shape1;
    delete shape2;
    
    return 0;
}
```
