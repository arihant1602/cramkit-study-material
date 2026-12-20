---
title: "Function Overriding and Dynamic Polymorphism"
---

# Function Overriding and Dynamic Polymorphism

## Concept of Function Overriding
Function overriding occurs when a derived class provides a specific implementation for a member function that is already defined in its base class. 
- The function in the derived class must have the **exact same signature** (same name, same parameters, same return type) as the function in the base class.
- Overriding is the mechanism that enables **Dynamic (Runtime) Polymorphism**.

## Virtual Functions and the `virtual` Keyword
A **virtual function** is a member function in a base class that is declared using the `virtual` keyword and is meant to be overridden in derived classes.

### Why are Virtual Functions Needed?
If you have a base class pointer pointing to a derived class object, calling a non-virtual overridden function will execute the **base class** version (Early Binding based on pointer type). 
To call the **derived class** version, you must declare the function as `virtual` in the base class. This forces **Late Binding**.

### Overriding Rules
1. The function signature (name and arguments) must exactly match.
2. The function in the base class must have the `virtual` keyword.
3. Virtual functions cannot be static.
4. They can be accessed using pointers or references of base class types to achieve runtime polymorphism.

---

## Upcasting, Dynamic Binding, and Late Binding

### Upcasting
Upcasting is assigning a pointer or reference of a derived class object to a base class pointer or reference. It is implicitly allowed in C++ because a derived object "is-a" base object.
```cpp
Base* ptr = new Derived(); // Upcasting
```

### Static Binding (Early Binding) vs. Dynamic Binding (Late Binding)
- **Static Binding:** The compiler resolves the function call at compile time based on the **type of the pointer**. (Default behavior).
- **Dynamic / Late Binding:** The compiler delays resolving the function call until **runtime**. The decision is based on the **actual object type** being pointed to, not the pointer's type. This is achieved using the `virtual` keyword and Virtual Tables (V-Tables).

---

## Runtime Polymorphism Example
The following code comprehensively demonstrates upcasting, virtual functions, and dynamic polymorphism.

```cpp
#include <iostream>
using namespace std;

// Base Class
class Animal {
public:
    // Virtual function enables late binding
    virtual void speak() {
        cout << "Animal makes a sound." << endl;
    }
    
    // Non-virtual function: bound early at compile time
    void sleep() {
        cout << "Animal is sleeping." << endl;
    }
};

// Derived Class 1
class Dog : public Animal {
public:
    // Overriding the virtual function
    void speak() override {
        cout << "Dog barks: Woof!" << endl;
    }
    
    void sleep() {
        cout << "Dog is sleeping." << endl;
    }
};

// Derived Class 2
class Cat : public Animal {
public:
    // Overriding the virtual function
    void speak() override {
        cout << "Cat meows: Meow!" << endl;
    }
};

int main() {
    Animal* ptr; // Base class pointer

    Dog myDog;
    Cat myCat;

    // --- Dynamic Binding / Late Binding ---
    ptr = &myDog; // Upcasting
    // Because speak() is virtual, the compiler looks at the OBJECT type (Dog)
    ptr->speak(); // Output: Dog barks: Woof!

    ptr = &myCat; // Upcasting
    // Looks at the OBJECT type (Cat)
    ptr->speak(); // Output: Cat meows: Meow!

    // --- Static Binding / Early Binding ---
    ptr = &myDog;
    // Because sleep() is NOT virtual, the compiler looks at the POINTER type (Animal*)
    ptr->sleep(); // Output: Animal is sleeping.

    return 0;
}
```

### Accessing Overridden Functions Using Base Class Reference
Just like pointers, references can also trigger runtime polymorphism.
```cpp
void makeAnimalSpeak(Animal& animalRef) {
    animalRef.speak(); // Will call derived class function if object is derived
}

int main() {
    Dog d;
    makeAnimalSpeak(d); // Prints: Dog barks: Woof!
    return 0;
}
```
