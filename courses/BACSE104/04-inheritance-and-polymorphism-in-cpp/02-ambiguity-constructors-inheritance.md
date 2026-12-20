---
title: "Ambiguity and Constructors in Inheritance"
---

# Ambiguity and Constructors in Inheritance

## Ambiguity in Multipath Inheritance
Multipath inheritance (the "Diamond Problem") creates a scenario where a class inherits from a base class via multiple paths. This leads to the derived class possessing multiple copies of the base class's members.

### Explain Ambiguity When Two Parent Classes Have the Same Member
If Class `D` inherits from Class `B` and Class `C`, and both `B` and `C` inherited a member variable `int data` from Class `A`, Class `D` will have `B::data` and `C::data`. 
If a user simply writes `d_obj.data`, the compiler throws an **ambiguity error** because it cannot determine which `data` to access (the one from `B` or the one from `C`).

### How Scope Resolution Resolves Ambiguity
The Scope Resolution Operator (`::`) can manually specify which path to take. While this resolves the compiler error, it does **not** solve the memory duplication issue (two copies of `data` still exist).

```cpp
class A { public: int data; };
class B : public A {};
class C : public A {};
class D : public B, public C {};

int main() {
    D obj;
    // obj.data = 10; // ERROR: Ambiguous
    obj.B::data = 10; // Sets B's copy of data
    obj.C::data = 20; // Sets C's copy of data
    return 0;
}
```

### How Virtual Base Classes Prevent Ambiguity
Declaring the base class as `virtual` ensures only **one shared copy** of the base class exists in the final derived class.
```cpp
class A { public: int data; };
class B : virtual public A {}; // Virtual inheritance
class C : virtual public A {}; // Virtual inheritance
class D : public B, public C {}; // D gets only ONE copy of A

int main() {
    D obj;
    obj.data = 10; // No ambiguity, only one 'data' exists.
    return 0;
}
```

---

## Constructors in Inheritance

When creating an object of a derived class, constructors of the base classes must be invoked to initialize the inherited portion of the object. 

### Order of Constructor and Destructor Calls
1. **Constructors** are called in **Base-to-Derived** order (Top-Down). The base class constructor executes first, then the derived class constructor.
2. **Destructors** are called in the **exact reverse order**: Derived-to-Base (Bottom-Up).

**Example:**
```cpp
#include <iostream>
using namespace std;

class Base {
public:
    Base() { cout << "Base Constructor" << endl; }
    ~Base() { cout << "Base Destructor" << endl; }
};

class Derived : public Base {
public:
    Derived() { cout << "Derived Constructor" << endl; }
    ~Derived() { cout << "Derived Destructor" << endl; }
};

int main() {
    Derived d; 
    return 0;
}
/* Output:
Base Constructor
Derived Constructor
Derived Destructor
Base Destructor
*/
```

### Multiple Inheritance Constructor Order
In multiple inheritance, base class constructors are called in the order they are listed in the inheritance declaration.
```cpp
class A {};
class B {};
class C : public A, public B {}; 
// Constructor order: A -> B -> C
class D : public B, public A {}; 
// Constructor order: B -> A -> D
```
*Note on Virtual Base Classes:* Virtual base class constructors are always called **before** non-virtual base class constructors, regardless of their order in the inheritance list.

### How Constructors of Base and Derived Classes Interact
- If the Base class has a **default constructor** (no parameters), the compiler automatically calls it when the Derived object is created.
- If the Base class **only has parameterized constructors**, the Derived class **must** explicitly call the Base class constructor.

### Calling Base Class Constructor Explicitly (Parameterized Constructors)
To pass arguments from a derived class to a parameterized base class constructor, we use the **Member Initialization List**.

**Syntax & Example:**
```cpp
#include <iostream>
using namespace std;

class Base {
    int x;
public:
    // Parameterized constructor in Base
    Base(int val) : x(val) { 
        cout << "Base parameterized constructor. x = " << x << endl; 
    }
};

class Derived : public Base {
    int y;
public:
    // Calling Base's parameterized constructor in the initializer list
    Derived(int val1, int val2) : Base(val1), y(val2) {
        cout << "Derived parameterized constructor. y = " << y << endl;
    }
};

int main() {
    // Passes 10 to Base, 20 to Derived
    Derived d(10, 20); 
    return 0;
}
```

**Key Exam Points:**
1. A base class's default constructor is called automatically.
2. A base class's parameterized constructor must be called via the initializer list.
3. Base constructors are always called before the body of the derived constructor executes.
