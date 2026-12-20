---
title: "Function Overloading"
---

# Function Overloading

## Concept of Function Overloading
Function Overloading is a feature in C++ where two or more functions can have the **same name** but **different parameter lists** (i.e., different function signatures). 

Function overloading is an example of **Compile-Time Polymorphism** (also known as Static Polymorphism or Early Binding). The compiler determines which function to call based on the arguments passed during the function call.

### Rules for Function Overloading
To overload a function, the parameter list must differ in at least one of the following ways:
1. **Different Number of Arguments**
2. **Different Types of Arguments**
3. **Different Sequence (Order) of Arguments**

**Exam Note:** Functions **cannot** be overloaded solely by their return type. `int func()` and `void func()` with the same parameters will cause a compilation error.

---

## Compile-Time Binding (Static Polymorphism)
Compile-time binding means that the association between the function call and the function definition is resolved by the compiler before the program runs.
- **Advantages:** Faster execution because the binding happens during compilation.
- **Disadvantages:** Less flexible than runtime polymorphism.

---

## Example 1: Different Number of Arguments
In this example, the `add` function is overloaded to handle either two or three parameters.

```cpp
#include <iostream>
using namespace std;

class Calculator {
public:
    // Overloaded function 1: Takes two integer arguments
    int add(int a, int b) {
        return a + b;
    }

    // Overloaded function 2: Takes three integer arguments
    int add(int a, int b, int c) {
        return a + b + c;
    }
};

int main() {
    Calculator calc;
    
    // Calls the version with 2 arguments
    cout << "Sum of 2 numbers: " << calc.add(10, 20) << endl; 
    
    // Calls the version with 3 arguments
    cout << "Sum of 3 numbers: " << calc.add(10, 20, 30) << endl; 
    
    return 0;
}
```

---

## Example 2: Different Types of Arguments
In this example, the `display` function is overloaded to accept an integer, a double, or a string.

```cpp
#include <iostream>
#include <string>
using namespace std;

class Printer {
public:
    // Overloaded function 1: Takes an integer
    void display(int i) {
        cout << "Printing Integer: " << i << endl;
    }

    // Overloaded function 2: Takes a double
    void display(double f) {
        cout << "Printing Double: " << f << endl;
    }

    // Overloaded function 3: Takes a string
    void display(string s) {
        cout << "Printing String: " << s << endl;
    }
};

int main() {
    Printer p;
    
    p.display(5);          // Matches display(int)
    p.display(5.5);        // Matches display(double)
    p.display("Hello");    // Matches display(string)
    
    return 0;
}
```

---

## Example 3: Different Sequence of Arguments
Overloading is possible if the order of different parameter types is varied.

```cpp
#include <iostream>
using namespace std;

class Demo {
public:
    // Overloaded function 1
    void show(int a, double b) {
        cout << "Int first, Double second: " << a << ", " << b << endl;
    }

    // Overloaded function 2
    void show(double a, int b) {
        cout << "Double first, Int second: " << a << ", " << b << endl;
    }
};

int main() {
    Demo d;
    d.show(10, 5.5); // Calls show(int, double)
    d.show(5.5, 10); // Calls show(double, int)
    return 0;
}
```
