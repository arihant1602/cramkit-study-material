---
title: "Features of Object-Oriented Programming, Classes, and Objects"
---

# Features of Object-Oriented Programming, Classes, and Objects

## Features of Object-Oriented Programming (OOP)
Object-Oriented Programming (OOP) is a programming paradigm built on the concept of "objects", which contain data in the form of fields (often known as attributes or properties), and code, in the form of procedures (often known as methods). C++ fully supports OOP concepts.

### 1. Encapsulation
**Definition:** Encapsulation is the binding together of data (attributes) and the functions (methods) that manipulate them into a single unit called a class. It prevents the outer code from accessing the inner data directly, thus protecting the data from accidental or unauthorized modification.
**Key Exam Details:**
- **Data Hiding:** The mechanism of hiding data using access specifiers (e.g., `private`, `protected`). While Encapsulation is the bundling of data and methods, Data Hiding is the consequence of this bundling combined with access control.
- Achieved strictly via access specifiers. If all members are public, you have encapsulation (bundling) but NO data hiding.
- A struct in C++ has default public access, whereas a class has default private access.

### 2. Abstraction
**Definition:** Data abstraction refers to providing only essential information about the data to the outside world, hiding the background details or implementation. 
**Key Exam Details:**
- While Encapsulation groups data and methods, Abstraction focuses on what the object does instead of how it does it.
- **Interfaces and Abstract Classes:** Abstraction is typically implemented using abstract classes (classes with at least one pure virtual function like `virtual void show() = 0;`).
- Real-world example: You know how to accelerate a car (interface), but you don't necessarily know the internal engine combustion mechanism (implementation).

### 3. Inheritance (Concept Only)
**Definition:** Inheritance is the capability of one class (child class / derived class) to derive or acquire the properties and characteristics from another class (parent class / base class).
**Key Exam Details:**
- It provides **Reusability** of code.
- Establishes a **"IS-A"** relationship (e.g., a Dog IS-A Animal).
- The derived class inherits all non-private members of the base class.

### 4. Polymorphism (Concept Only)
**Definition:** Polymorphism comes from the Greek words "poly" (many) and "morphs" (forms). It is the ability of a message or function to be displayed in more than one form.
**Key Exam Details:**
- **Compile-time Polymorphism (Early Binding):** Achieved by function overloading and operator overloading.
- **Run-time Polymorphism (Late Binding):** Achieved by virtual functions and overriding.

### 5. Message Passing
**Definition:** In OOP, objects communicate with each other by sending and receiving information. A message for an object is a request for execution of a procedure, invoking a function in the receiving object that generates the desired results.
**Steps involved:**
1. Creating classes that define objects and their behaviors.
2. Creating objects from those classes.
3. Establishing communication among objects using object pointers/references and method calls.

---

## Classes and Objects

### Class Definition
A **class** is a user-defined data type that holds its own data members and member functions, which can be accessed and used by creating an instance of that class. A class acts as a blueprint for an object.

**Syntax of Class Definition:**
```cpp
class ClassName {
    // Access Specifier (private by default)
private:
    // Data Members (Variables)
    dataType member1;
    
public:
    // Member Functions (Methods)
    returnType functionName(args) {
        // Implementation
    }
}; // MUST end with a semicolon
```
**Forgettable Details:** The trailing semicolon `;` after the closing brace of a class definition is mandatory. Omitting it leads to syntax errors, often confusingly reported by the compiler on the next line or structure.

### Member Functions and Data Members
- **Data Members:** Variables declared inside a class.
- **Member Functions:** Functions declared inside a class. They can access any member of the class (public, private, or protected) directly without the dot operator.

### Creating Objects and Accessing Members
An **object** is an instance of a class. Memory is allocated only when an object is instantiated, not when a class is defined.

**Syntax to Create an Object:**
```cpp
ClassName objectName;
```

**Accessing Members:**
Members of a class are accessed using the dot (`.`) operator for value objects and reference objects, and the arrow (`->`) operator for pointers to objects.

```cpp
#include <iostream>
using namespace std;

class Car {
private: // Data hiding
    string brand;
    int year;

public: // Accessible from outside
    // Method to set data
    void setDetails(string b, int y) {
        brand = b;
        year = y;
    }

    // Method to display data
    void displayDetails() {
        cout << "Brand: " << brand << ", Year: " << year << endl;
    }
};

int main() {
    Car myCar; // Object creation
    // myCar.brand = "Toyota"; // ERROR: 'brand' is private
    
    myCar.setDetails("Toyota", 2021); // Accessing public member function
    myCar.displayDetails();           // Accessing public member function
    
    // Using pointers
    Car* ptrCar = new Car();
    ptrCar->setDetails("Honda", 2022); // Arrow operator for pointer
    ptrCar->displayDetails();
    delete ptrCar;

    return 0;
}
```

### Public vs Private Members (Basic Encapsulation)
- **`private`:** The default access specifier. Members declared as private can only be accessed by member functions inside the class. They are hidden from the outside world (e.g., `main()` cannot access them directly). This enforces Data Hiding.
- **`public`:** Members declared as public can be accessed from anywhere outside the class, provided the scope of the object is visible.

**Exam Tip:** If no access specifier is mentioned at the start of a class, all subsequent members are `private` by default until a new access specifier is encountered.

### Writing Programs Using Classes for Real-Life Objects
Real-life objects map easily to OOP. 
- Real-life Entity: Bank Account.
- Attributes (Data Members): Account Number, Balance, Owner Name.
- Behaviors (Member Functions): Deposit, Withdraw, Check Balance.

```cpp
#include <iostream>
using namespace std;

class BankAccount {
private:
    string ownerName;
    double balance;

public:
    void openAccount(string name, double initialDeposit) {
        ownerName = name;
        if (initialDeposit >= 0) {
            balance = initialDeposit;
        } else {
            balance = 0;
        }
    }

    void deposit(double amount) {
        if (amount > 0) {
            balance += amount;
            cout << "Deposited: " << amount << ". New Balance: " << balance << endl;
        }
    }

    void withdraw(double amount) {
        if (amount <= balance) {
            balance -= amount;
            cout << "Withdrew: " << amount << ". Remaining Balance: " << balance << endl;
        } else {
            cout << "Insufficient Funds!" << endl;
        }
    }
};

int main() {
    BankAccount account;
    account.openAccount("Alice", 1000);
    account.deposit(500);
    account.withdraw(200);
    account.withdraw(5000); // Should fail
    return 0;
}
```
In this program, the internal state (`balance`) is strictly modified only through defined interfaces (`deposit`, `withdraw`), achieving robust encapsulation.