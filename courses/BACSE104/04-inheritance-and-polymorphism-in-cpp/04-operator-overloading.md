---
title: "Operator Overloading"
---

# Operator Overloading

## Concept and Necessity of Operator Overloading
Operator Overloading is a type of compile-time polymorphism where you redefine how C++ operators (like `+`, `-`, `*`, `++`) behave when applied to user-defined data types (objects).

**Necessity:**
By default, operators like `+` only work on built-in types (e.g., `int`, `float`). If you create a `Complex` class representing complex numbers, you cannot do `obj1 + obj2` unless you overload the `+` operator. Operator overloading allows objects to be manipulated as naturally as primitive types, making the code much more readable and intuitive.

### Syntax of Operator Overloading
The `operator` keyword is used to overload operators.
```cpp
ReturnType operator OP(ArgumentList) {
    // Definition of the operation
}
```
- `ReturnType`: The type of value returned by the operation.
- `operator`: A keyword.
- `OP`: The operator being overloaded (e.g., `+`, `==`, `++`).
- `ArgumentList`: Arguments passed. For member functions, a binary operator takes 1 argument (the object on the right side), and a unary operator takes 0 arguments.

### Operators That CANNOT Be Overloaded
**Exam Question Alert!** The following operators **cannot** be overloaded in C++:
1. Scope Resolution Operator (`::`)
2. Member Selection / Dot Operator (`.`)
3. Member Pointer Selector (`.*`)
4. Ternary Conditional Operator (`?:`)
5. `sizeof` Operator
6. `typeid` Operator

---

## Differentiating Pre and Post Increment/Decrement Operators

When overloading unary operators like `++` or `--`, we must distinguish between the prefix version (`++obj`) and the postfix version (`obj++`).

**Rule in C++:**
- **Prefix:** Declared as `ReturnType operator++()` (no arguments).
- **Postfix:** Declared as `ReturnType operator++(int)` (a dummy `int` parameter is used merely to distinguish it from the prefix version).

### Simple Program Differentiating Pre and Post Increment/Decrement
```cpp
#include <iostream>
using namespace std;

class Counter {
private:
    int count;
public:
    // Constructor
    Counter(int c = 0) : count(c) {}

    // Prefix ++ : ++obj
    // Increments value first, then returns the updated object.
    Counter operator++() {
        ++count;
        return *this; // Return the current updated object
    }

    // Postfix ++ : obj++
    // Returns the original value, then increments.
    // The 'int' is a dummy parameter.
    Counter operator++(int) {
        Counter temp = *this; // Save the current state
        count++;              // Increment the actual object
        return temp;          // Return the saved (un-incremented) state
    }
    
    // Prefix -- : --obj
    Counter operator--() {
        --count;
        return *this;
    }

    // Postfix -- : obj--
    Counter operator--(int) {
        Counter temp = *this;
        count--;
        return temp;
    }

    void display() const {
        cout << "Count: " << count << endl;
    }
};

int main() {
    Counter c1(5);
    Counter result;

    cout << "--- Prefix Increment ---" << endl;
    result = ++c1; // Prefix: c1 becomes 6, result becomes 6
    c1.display();  // Output: 6
    result.display(); // Output: 6

    cout << "\n--- Postfix Increment ---" << endl;
    result = c1++; // Postfix: result becomes 6, c1 becomes 7
    c1.display();  // Output: 7
    result.display(); // Output: 6

    return 0;
}
```

### Key Differences to Remember for Exams:
| Feature | Prefix Increment (`++obj`) | Postfix Increment (`obj++`) |
| :--- | :--- | :--- |
| **Execution** | Increments first, then uses value | Uses current value first, then increments |
| **Overload Syntax** | `Type operator++()` | `Type operator++(int)` |
| **Return Value** | Returns by reference or updated object | Returns a temporary copy of old state |
| **Performance** | Faster (no temporary object needed) | Slower (requires creating a `temp` object) |
