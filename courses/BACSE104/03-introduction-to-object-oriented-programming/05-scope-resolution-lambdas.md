---
title: "Scope Resolution Operator and Lambda Expressions"
---

# Scope Resolution Operator and Lambda Expressions

## Scope Resolution Operator (`::`)

The Scope Resolution Operator in C++ is represented by two consecutive colons `::`. Its primary purpose is to specify the context (or scope) to which a particular identifier (variable, function, or class) belongs. 

### 1. Accessing Global Variables
When a local variable in a function or a block has the same name as a global variable, the local variable "shadows" the global one. To explicitly refer to the global variable instead of the local one, you prefix the variable name with the unary scope resolution operator `::`.

```cpp
#include <iostream>
using namespace std;

int myVar = 100; // Global variable

int main() {
    int myVar = 50; // Local variable shadows global variable

    cout << "Local myVar: " << myVar << endl;       // Outputs 50
    cout << "Global myVar: " << ::myVar << endl;    // Outputs 100
    
    return 0;
}
```

### 2. Defining Functions Outside the Class
When a member function is declared inside a class but its actual implementation (definition) is placed outside the class block, the compiler needs to know which class the function belongs to. The scope resolution operator connects the function definition to its class.

**Syntax:**
`ReturnType ClassName::FunctionName(parameters) { ... }`

```cpp
class Calculator {
public:
    int add(int a, int b); // Declaration inside
};

// Definition outside using scope resolution
int Calculator::add(int a, int b) {
    return a + b;
}
```

### 3. Accessing Static Members
As covered previously, static data members and static member functions belong to the class, not to an object. Therefore, they are accessed using the class name and the scope resolution operator.

```cpp
class System {
public:
    static string osVersion;
    static void printVersion() { cout << osVersion << endl; }
};

// Initializing static variable
string System::osVersion = "v1.4.2";

int main() {
    // Accessing static variable directly
    cout << System::osVersion << endl; 
    
    // Accessing static method
    System::printVersion(); 
    return 0;
}
```

---

## Lambda Expressions

### What are Lambda Expressions?
Introduced in C++11, a lambda expression is a convenient way of defining an **anonymous function object** (a closure) right at the location where it is invoked or passed as an argument. It allows you to write inline, throwaway functions without needing to formally declare an entire separate function or function object.

### Basic Syntax
The syntax of a lambda expression is:
```cpp
[capture_list] (parameters) -> return_type {
    // function body
};
```
- **`[capture_list]`:** Introduces the lambda expression (called the lambda introducer).
- **`(parameters)`:** The parameters the lambda takes (optional if empty).
- **`-> return_type`:** Trailing return type (optional; compiler usually deduces it).
- **`{ body }`:** The actual code.

### Capture List (Basic Explanation)
The capture list allows the lambda function to access ("capture") variables from the surrounding scope (the scope in which the lambda is created). Normal functions cannot do this without passing those variables as arguments.

- `[]` : Capture nothing. The lambda can only use variables passed as parameters or defined inside its body.
- `[=]` : Capture all local variables used in the lambda by **value** (read-only copy).
- `[&]` : Capture all local variables used in the lambda by **reference** (can modify the original variables).
- `[x, &y]` : Explicit capture: capture `x` by value, `y` by reference.

### Simple Example in `main()`

```cpp
#include <iostream>
#include <vector>
#include <algorithm>
using namespace std;

int main() {
    // 1. A simple lambda that takes no parameters and captures nothing
    auto sayHello = []() {
        cout << "Hello from Lambda!" << endl;
    };
    sayHello(); // Invoking the lambda

    // 2. Lambda with parameters and return type deduction
    auto add = [](int a, int b) {
        return a + b; 
    };
    cout << "Sum: " << add(10, 20) << endl;

    // 3. Using capture list
    int multiplier = 5;
    // Capturing 'multiplier' by value so it can be used inside
    auto multiply = [multiplier](int value) {
        return value * multiplier;
    };
    cout << "10 times multiplier: " << multiply(10) << endl;

    // 4. Practical use with C++ standard algorithms (e.g., for_each)
    vector<int> numbers = {1, 2, 3, 4, 5};
    int totalSum = 0;
    
    // Capturing 'totalSum' by reference [&] so the lambda can modify it
    for_each(numbers.begin(), numbers.end(), [&totalSum](int n){
        totalSum += n; 
    });
    
    cout << "Total Sum of vector: " << totalSum << endl; // Outputs 15

    return 0;
}
```

### Why Lambdas are Useful (Brief)
1. **Brevity and Readability:** You don't have to write a separate function or functor class elsewhere in the file. The logic is right where it's needed.
2. **Encapsulation of Logic:** Ideal for short, one-off logic pieces, especially when passing behavior to standard library algorithms like `std::sort`, `std::for_each`, or `std::find_if`.
3. **State Capture:** They can elegantly capture local context variables via the capture list, reducing the need for heavy, parameter-laden function calls or global variables.