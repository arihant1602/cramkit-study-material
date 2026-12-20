---
title: "C++ Templates"
---

# C++ Templates

## Function Templates
Templates are the foundation of generic programming, which involves writing code in a way that is independent of any particular type. A template is a blueprint or formula for creating a generic class or a function.

### Syntax of a Function Template
The keyword `template` is used followed by a template parameter list inside angle brackets `< >`.

```cpp
template <typename T>
T functionName(T parameter1, T parameter2) {
    // Function body
}
```
**Note for exams:** `class` and `typename` are largely interchangeable in the template parameter list (e.g., `template <class T>`). However, `typename` is considered more modern and clearer when specifying types.

### Generic Types Using `typename T`
`T` is a placeholder for a data type used by the function. When the compiler sees the function being used, it replaces `T` with the actual data type (like `int`, `double`, or user-defined types).

### Template Instantiation
When a compiler encounters a call to a template function, it generates a specific version of that function for the provided data types. This process is called template instantiation. It happens at compile time.

### Simple Examples: `swap()`, `max()`, `min()`, `add()`

**1. `swap()` Function**
```cpp
#include <iostream>
using namespace std;

template <typename T>
void mySwap(T& a, T& b) {
    T temp = a;
    a = b;
    b = temp;
}

int main() {
    int x = 10, y = 20;
    mySwap(x, y); // Instantiates mySwap<int>
    cout << "x: " << x << ", y: " << y << endl;

    double p = 1.1, q = 2.2;
    mySwap(p, q); // Instantiates mySwap<double>
    return 0;
}
```

**2. `max()` and `min()` Functions**
```cpp
template <typename T>
T myMax(T x, T y) {
    return (x > y) ? x : y;
}

template <typename T>
T myMin(T x, T y) {
    return (x < y) ? x : y;
}
```

**3. `add()` Function**
```cpp
template <typename T>
T add(T a, T b) {
    return a + b;
}
// Usage: add<int>(5, 10); or implicitly add(5, 10);
```

---

## Class Templates
Like function templates, class templates are useful when a class defines something that is independent of the data type. Can be used for generic data structures like linked lists, stacks, arrays.

### Creating a Class Template with One Type Parameter
```cpp
template <typename T>
class Box {
private:
    T item;
public:
    Box(T i) : item(i) {}
    T getItem() const;
    void setItem(T i);
};
```

### Member Functions Inside and Outside Class
When defining member functions outside the class template, you must repeat the template declaration and use the scope resolution operator along with the template arguments `<T>`.

```cpp
#include <iostream>
using namespace std;

template <typename T>
class Box {
private:
    T item;
public:
    // Defined inside
    Box(T i) : item(i) {}
    
    // Declaration for outside definition
    T getItem() const;
};

// Defined outside
template <typename T>
T Box<T>::getItem() const {
    return item;
}

int main() {
    Box<int> intBox(123);
    Box<string> strBox("Hello");
    
    cout << intBox.getItem() << endl;
    cout << strBox.getItem() << endl;
    return 0;
}
```
**Exam detail to remember:** For outside definitions, `template <typename T>` must precede the return type, and the class name must include `<T>`, like `Box<T>::`.

---

## Introduction to Type Parameters and Basic Template Specialization

### Meaning of Type Parameter (T)
A type parameter (usually denoted as `T`, `U`, etc.) is a placeholder type. It represents a type that will be specified later when the template is instantiated. It allows the same code to operate on different data types without rewriting it.

### Primary Template vs Specialized Version
Sometimes, a generic template implementation doesn't work for a specific data type (like `char*` or a custom class), or you want a more optimized version for a specific type. 
- **Primary Template:** The generic blueprint for all types.
- **Specialized Template:** A separate implementation provided explicitly for a specific data type.

### Simple Specialization Example
Suppose we have a generic template to print data, but for `char` types, we want to print it differently.

```cpp
#include <iostream>
using namespace std;

// 1. Primary Template
template <typename T>
class Printer {
public:
    void print(T data) {
        cout << "Generic Printer: " << data << endl;
    }
};

// 2. Explicit Specialization for 'char'
// Notice the syntax: template <>
template <>
class Printer<char> {
public:
    void print(char data) {
        cout << "Character Specialized Printer: '" << data << "'" << endl;
    }
};

int main() {
    Printer<int> p1;
    p1.print(42); // Uses primary template

    Printer<string> p2;
    p2.print("Hello"); // Uses primary template

    Printer<char> p3;
    p3.print('A'); // Uses specialized template!
    
    return 0;
}
```
**Exam focus:** Syntax for full specialization requires `template <>` before the class/function, and specifying the specialized type in angle brackets after the class name: `class ClassName<Type>`.
