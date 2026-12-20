---
title: "Exception Handling in C++"
---

# Exception Handling in C++

## Purpose of Exception Handling
Exception handling provides a systematic, object-oriented approach to error handling. It separates error-handling code from normal program logic, making code cleaner and more readable. It ensures that runtime anomalies (exceptions) are dealt with gracefully rather than causing an abrupt program crash.
- **Separation of Concerns:** Business logic is distinct from error management.
- **Graceful Degradation:** The application can log the error, release resources, and terminate cleanly.
- **Scope Navigation:** The stack is "unwound" automatically until an appropriate exception handler is found.

## Basic Syntax: `try`, `throw`, `catch`
The three pillars of C++ exception handling:
1. `try`: A block of code that might generate an exception is placed inside a try block.
2. `throw`: When an error occurs, an exception is "thrown" using the throw keyword.
3. `catch`: A block of code that "catches" the thrown exception and handles it.

```cpp
#include <iostream>
using namespace std;

int main() {
    try {
        // Code that might throw an exception
        int denominator = 0;
        if (denominator == 0) {
            throw "Division by zero condition!";
        }
        cout << 10 / denominator << endl; // This line is bypassed
    } catch (const char* msg) {
        // Exception handler
        cerr << "Error caught: " << msg << endl;
    }
    return 0;
}
```

## Throwing Exceptions of Basic Types
Exceptions can be of any data type, including basic types like `int`, `double`, `char`, or even strings (pointers to characters).

### Throwing `int` and `std::string`
```cpp
#include <iostream>
#include <string>
using namespace std;

void testException(int type) {
    if (type == 1) {
        throw 404; // Throwing an int
    } else if (type == 2) {
        throw string("File not found"); // Throwing std::string
    }
}

int main() {
    try {
        testException(1);
    } catch (int e) {
        cout << "Integer Exception caught: " << e << endl;
    }
    
    try {
        testException(2);
    } catch (string e) {
        cout << "String Exception caught: " << e << endl;
    }
    return 0;
}
```

## Using Multiple Catch Blocks
A single `try` block can have multiple `catch` blocks to handle different types of exceptions. The `catch` blocks are evaluated in the order they appear.

**Important Rule for Exams:** Only the *first* matching `catch` block is executed. If a catch block expects a base class exception, it will also catch derived class exceptions. Thus, catch blocks for derived classes should appear *before* catch blocks for base classes.

```cpp
#include <iostream>
using namespace std;

int main() {
    int x = 2;
    try {
        if (x == 0) throw x;
        else if (x == 1) throw 'x';
        else if (x == 2) throw 1.5;
    } 
    catch (int e) { cout << "Caught int: " << e << endl; }
    catch (char e) { cout << "Caught char: " << e << endl; }
    catch (double e) { cout << "Caught double: " << e << endl; }
    
    return 0;
}
```

## Catching All Exceptions: `catch(...)`
To prevent unexpected exceptions from crashing the program, a catch-all handler can be used. It catches any type of exception.
**Exam Detail:** `catch(...)` should ALWAYS be placed at the very end of the list of catch blocks. Placing it anywhere else will result in a compiler error.

```cpp
#include <iostream>
using namespace std;

int main() {
    try {
        throw "Unknown error!";
    } catch (int e) {
        cout << "Caught int" << endl;
    } catch (...) { // Catch-all block
        cout << "Caught an unspecified exception!" << endl;
    }
    return 0;
}
```

## Control Transfer from `throw` to `catch`
When an exception is thrown:
1. Normal execution stops immediately at the `throw` statement.
2. The compiler searches for a `catch` block in the current scope that matches the exception type.
3. If not found, it "unwinds" the call stack—destroying local objects in the current function—and looks for a handler in the calling function.
4. This continues until a matching `catch` block is found.
5. If no handler is found in the entire program, `std::terminate()` is called, and the program aborts.

```cpp
#include <iostream>
using namespace std;

void funcC() {
    cout << "In funcC, throwing exception" << endl;
    throw runtime_error("Error in funcC");
    cout << "This will not execute" << endl;
}

void funcB() {
    cout << "In funcB" << endl;
    funcC(); // Control transfers out of here
}

void funcA() {
    cout << "In funcA" << endl;
    try {
        funcB();
    } catch (const exception& e) {
        cout << "Caught in funcA: " << e.what() << endl;
    }
}

int main() {
    funcA();
    return 0;
}
```

## Re-throwing Exceptions
An exception caught in a `catch` block can be thrown again using the `throw;` keyword (without specifying an object). This is useful when a catch block can only partially handle the exception and wants an outer handler to also process it.

```cpp
#include <iostream>
using namespace std;

void process() {
    try {
        throw "Critical Failure";
    } catch (const char* e) {
        cout << "Partial handling inside process: " << e << endl;
        throw; // Re-throws the exact same exception object
    }
}

int main() {
    try {
        process();
    } catch (const char* e) {
        cout << "Final handling in main: " << e << endl;
    }
    return 0;
}
```

## Handling Runtime Errors Gracefully
Standard library exceptions (derived from `std::exception`) like `std::runtime_error`, `std::out_of_range`, `std::bad_alloc` should be used instead of basic types for robust systems.

```cpp
#include <iostream>
#include <vector>
#include <stdexcept>

using namespace std;

int main() {
    vector<int> vec = {1, 2, 3};
    try {
        // at() performs bounds checking and throws std::out_of_range
        cout << vec.at(10) << endl; 
    } catch (const out_of_range& e) {
        cerr << "Out of range error: " << e.what() << endl;
    }
    return 0;
}
```

## Custom Exception Classes
You can define your own exception classes by inheriting from `std::exception` (or just making a standard class, though inheriting from `std::exception` is best practice).

### Creating a Simple User-Defined Exception Class
```cpp
#include <iostream>
#include <exception>
#include <string>
using namespace std;

// Custom exception inheriting from std::exception
class BalanceException : public exception {
private:
    string message;
public:
    BalanceException(const string& msg) : message(msg) {}
    
    // Override the what() method
    // const char* because what() returns a C-string
    // noexcept indicates this function will not throw exceptions itself
    const char* what() const noexcept override {
        return message.c_str();
    }
};

class BankAccount {
private:
    double balance;
public:
    BankAccount(double init_balance) : balance(init_balance) {}
    
    void withdraw(double amount) {
        if (amount > balance) {
            throw BalanceException("Insufficient funds!");
        }
        balance -= amount;
        cout << "Withdrawal successful. Remaining balance: " << balance << endl;
    }
};

int main() {
    BankAccount myAccount(100.0);
    
    try {
        myAccount.withdraw(50.0);
        myAccount.withdraw(200.0); // This will throw
    } catch (const BalanceException& e) {
        cerr << "Banking Error: " << e.what() << endl;
    }
    return 0;
}
```
**Exam Memory Hook:** When creating custom exceptions, remember to inherit from `std::exception` and override `const char* what() const noexcept`.
