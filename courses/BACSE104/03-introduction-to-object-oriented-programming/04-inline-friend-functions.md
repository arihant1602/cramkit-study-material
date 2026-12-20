---
title: "Inline Functions and Friend Functions"
---

# Inline Functions and Friend Functions

## Inline Member Functions

### Definition of Inline
An `inline` function is a function for which the compiler attempts to expand the function's code at the point where the function is called, rather than invoking the standard function call mechanism (which involves jumping to a memory location, pushing arguments to the stack, executing, and popping from the stack).

**Syntax:** 
Place the keyword `inline` before the return type of the function definition.
```cpp
inline int square(int x) {
    return x * x;
}
```

### When and Why Inline is Used
**Why:**
The standard function call process has an overhead (stack operations, context switching). For very small functions that are called frequently, this overhead can be larger than the execution time of the function's body itself. Inlining eliminates this overhead, potentially speeding up execution at the cost of increasing the overall program size (binary size), as the code is duplicated at every call site.

**When:**
- Best used for small, simple functions (1-3 lines) like getters, setters, or simple mathematical computations.
- **Compiler Request, Not Command:** The `inline` keyword is merely a *request* to the compiler. The compiler may ignore it if the function is complex, contains loops (`for`, `while`), `switch` statements, recursion, or static variables. If rejected, the compiler treats it as a normal function.

### Inline Inside Class vs Outside Class
In C++, the placement of the function definition dictates whether it is implicitly inline.

**1. Inside Class Definition (Implicitly Inline):**
If a member function is defined *entirely* within the class definition block, C++ automatically treats it as an inline function. You do not need to write the `inline` keyword.

```cpp
class Point {
private:
    int x, y;
public:
    // Defined inside: Implicitly inline
    int getX() const { 
        return x; 
    } 
};
```

**2. Outside Class Definition (Explicitly Inline):**
If you declare the function inside the class but define it outside (using the scope resolution operator `::`), it is treated as a normal function. To make it inline, you MUST explicitly use the `inline` keyword in the definition.

```cpp
class Point {
private:
    int x, y;
public:
    void setX(int a); // Declaration only
};

// Defined outside: Explicitly requesting inline
inline void Point::setX(int a) {
    x = a;
}
```

---

## Friend Functions and Friend Classes

### What "Friend" Means
Normally, the `private` and `protected` members of a class are strictly hidden from the outside world. However, C++ provides a mechanism called "friendship" to bypass this restriction. 
A **friend** (function or class) of a particular class is an entity that is explicitly granted access to that class's private and protected members.

### Why Friendship Breaks Encapsulation
Encapsulation strictly dictates that data hiding is maintained and private data is accessed ONLY via public member functions of that same class. 
By declaring an external function or another class as a friend, you are willingly punching a hole in your class's encapsulation wall. The external entity gains unrestricted read/write access to the internal state, which violates the strict data-hiding principle of OOP. It should be used sparingly (e.g., for operator overloading or tightly coupled helper classes).

**Key Exam Details on Friendship:**
1. **Not Mutual:** If Class A is a friend of Class B, Class B is NOT automatically a friend of Class A.
2. **Not Inherited:** A friend of a base class is NOT automatically a friend of a derived class.
3. **Not Transitive:** If A is a friend of B, and B is a friend of C, A is NOT a friend of C.
4. **Scope:** A friend function is NOT a member of the class. It is invoked like a normal global function, without the dot `.` operator.

### Simple Examples

#### 1. Friend Function
A non-member function that is given access to the private parts of a class. The `friend` declaration appears inside the class definition, but the actual function definition is outside (without the `ClassName::` scope).

```cpp
#include <iostream>
using namespace std;

class Distance {
private:
    int meters;
public:
    Distance() { meters = 0; }
    
    // Friend function declaration
    friend void displayDistance(Distance d);
};

// Friend function definition (Note: no Distance:: scope, it's a global function)
void displayDistance(Distance d) {
    // Because it is a friend, it can access private member 'meters' directly
    cout << "Distance in meters: " << d.meters << endl; 
}

int main() {
    Distance dist;
    // dist.meters = 10; // ERROR: private
    displayDistance(dist); // Called like a normal function, outputs 0
    return 0;
}
```

#### 2. Friend Class
An entire class can be declared as a friend of another class. ALL member functions of the friend class will have access to the private and protected members of the class granting friendship.

```cpp
#include <iostream>
using namespace std;

class Vault {
private:
    int secretCode;
public:
    Vault() { secretCode = 12345; }
    
    // Granting friendship to entire Hacker class
    friend class Hacker; 
};

class Hacker {
public:
    // Can access private members of Vault because Hacker is a friend
    void stealCode(Vault v) {
        cout << "Stolen Secret Code is: " << v.secretCode << endl;
    }
};

int main() {
    Vault myVault;
    Hacker mrRobot;
    
    mrRobot.stealCode(myVault); // Success! Hacker bypasses encapsulation.
    return 0;
}
```