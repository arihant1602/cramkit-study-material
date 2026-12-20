---
title: "Types of Inheritance in C++"
---

# Types of Inheritance in C++

## Introduction to Inheritance
Inheritance is a mechanism in Object-Oriented Programming (OOP) that allows a new class (derived class or child class) to inherit the properties and behaviors (data members and member functions) of an existing class (base class or parent class). 
- **Reusability:** Code written once in the base class can be reused in derived classes.
- **Extensibility:** Derived classes can add new features or modify inherited ones.
- **"Is-A" Relationship:** Inheritance models an "is-a" relationship (e.g., a Dog *is a* Mammal).

### Syntax of Inheritance
```cpp
class DerivedClass : access_specifier BaseClass {
    // Derived class body
};
```
The `access_specifier` can be `public`, `protected`, or `private`. It determines the accessibility of the inherited members in the derived class.

---

## 1. Single Inheritance
In Single Inheritance, a derived class inherits from only **one** base class.

### Conceptual Explanation
- Base Class (A) $\rightarrow$ Derived Class (B)
- Class B inherits all accessible members of Class A.

### Syntax and Example
```cpp
#include <iostream>
using namespace std;

// Base Class
class Animal {
public:
    void eat() { cout << "Eating..." << endl; }
};

// Derived Class
class Dog : public Animal {
public:
    void bark() { cout << "Barking..." << endl; }
};

int main() {
    Dog d;
    d.eat();  // Inherited from Animal
    d.bark(); // Defined in Dog
    return 0;
}
```

---

## 2. Multiple Inheritance
In Multiple Inheritance, a derived class inherits from **two or more** base classes simultaneously.

### Conceptual Explanation
- Base Class (A) + Base Class (B) $\rightarrow$ Derived Class (C)
- Class C combines the features of both A and B.

### Syntax and Example
```cpp
#include <iostream>
using namespace std;

class Printer {
public:
    void print() { cout << "Printing document..." << endl; }
};

class Scanner {
public:
    void scan() { cout << "Scanning document..." << endl; }
};

// Derived Class inheriting from both Printer and Scanner
class MultiFunctionDevice : public Printer, public Scanner {
public:
    void copy() { cout << "Copying document..." << endl; }
};

int main() {
    MultiFunctionDevice mfd;
    mfd.print(); // Inherited from Printer
    mfd.scan();  // Inherited from Scanner
    mfd.copy();  // Own method
    return 0;
}
```

---

## 3. Multilevel Inheritance
In Multilevel Inheritance, a derived class is created from another derived class, forming a chain of inheritance.

### Conceptual Explanation
- Base Class (A) $\rightarrow$ Intermediate Class (B) $\rightarrow$ Derived Class (C)
- C inherits from B, which in turn inherits from A. C has features of both A and B.

### Syntax and Example
```cpp
#include <iostream>
using namespace std;

class Vehicle {
public:
    void start() { cout << "Vehicle started." << endl; }
};

class FourWheeler : public Vehicle {
public:
    void fourWheels() { cout << "I have 4 wheels." << endl; }
};

class Car : public FourWheeler {
public:
    void airConditioner() { cout << "AC is on." << endl; }
};

int main() {
    Car myCar;
    myCar.start();          // Inherited from Vehicle
    myCar.fourWheels();     // Inherited from FourWheeler
    myCar.airConditioner(); // Own method
    return 0;
}
```

---

## 4. Hierarchical Inheritance
In Hierarchical Inheritance, **multiple derived classes** inherit from a **single base class**.

### Conceptual Explanation
- Base Class (A) $\rightarrow$ Derived Class (B), Derived Class (C), Derived Class (D)
- B, C, and D all share the common features of A but can have their own distinct features.

### Syntax and Example
```cpp
#include <iostream>
using namespace std;

class Shape {
public:
    void displayShape() { cout << "This is a shape." << endl; }
};

class Circle : public Shape {
public:
    void area() { cout << "Calculating Circle area." << endl; }
};

class Rectangle : public Shape {
public:
    void area() { cout << "Calculating Rectangle area." << endl; }
};

int main() {
    Circle c;
    Rectangle r;
    
    c.displayShape(); // Inherited from Shape
    c.area();         // Own method
    
    r.displayShape(); // Inherited from Shape
    r.area();         // Own method
    return 0;
}
```

---

## 5. Multipath Inheritance & The Diamond Problem
Multipath inheritance occurs when a derived class inherits from two or more base classes, which in turn inherit from the **same** common base class.

### Conceptual Explanation
- Class A (Grandparent)
- Class B inherits from Class A
- Class C inherits from Class A
- Class D inherits from both Class B and Class C
- This forms a diamond shape: A $\rightarrow$ B, C $\rightarrow$ D.

### The Ambiguity (Diamond) Problem
Since B and C both inherit A, they both have copies of A's members. When D inherits from both B and C, D gets **two copies** of A's members (one via B, one via C). If D tries to access a member of A, the compiler gets confused about which copy to use.

### Example of Ambiguity Problem
```cpp
class Person {
public:
    int age;
};

class Faculty : public Person {};
class Student : public Person {};

class TA : public Faculty, public Student {};

int main() {
    TA ta;
    // ta.age = 25; // ERROR: Ambiguous! Does age come from Faculty or Student?
    ta.Faculty::age = 25; // Solved using scope resolution, but still wastes memory (2 copies).
    return 0;
}
```

### Why Virtual Base Classes Are Required
To solve the Diamond Problem gracefully, C++ provides **Virtual Base Classes**. By declaring the common base class (Person) as `virtual` when inherited by the intermediate classes (Faculty and Student), only **one shared instance** of the base class is created and inherited by the final derived class (TA).

### Syntax and Code Example using Virtual Base Class
```cpp
#include <iostream>
using namespace std;

class Person {
public:
    int age;
    Person() { cout << "Person constructor called." << endl; }
};

// Use the 'virtual' keyword in inheritance
class Faculty : virtual public Person {
public:
    Faculty() { cout << "Faculty constructor called." << endl; }
};

class Student : virtual public Person {
public:
    Student() { cout << "Student constructor called." << endl; }
};

// TA now inherits only ONE copy of Person
class TA : public Faculty, public Student {
public:
    TA() { cout << "TA constructor called." << endl; }
};

int main() {
    TA ta;
    ta.age = 25; // No Ambiguity!
    cout << "TA's age: " << ta.age << endl;
    return 0;
}
```
**Exam Note:** The `virtual` keyword tells the compiler to ensure that only one instance of the base class subobject is created, regardless of how many paths exist to it.
