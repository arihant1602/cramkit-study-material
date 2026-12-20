---
title: "Static Members and Constant Functions"
---

# Static Members and Constant Functions

## Static Members

In C++, the `static` keyword applied to class members changes their lifecycle and scope. Static members belong to the **class itself**, rather than to any specific object (instance) of the class. 

### Static Data Members
A static data member is a variable that is shared by all objects of the class. 

**Key Characteristics (Exam Focus):**
1. **Shared Memory:** No matter how many objects of the class are created, there is only ONE copy of the static data member. All objects share this single instance.
2. **Initialization:** A static data member is allocated memory and initialized to zero by default when the first object is created (or earlier, during program startup). 
3. **Declaration vs. Definition:** 
   - It MUST be declared inside the class.
   - It MUST be defined explicitly outside the class (using the scope resolution operator `::`). Without the external definition, you will get an "undefined reference" linker error.

**Why is it used?**
- To maintain a **global state** specific to the class.
- Classic use case: **Counting objects** to know how many instances of a class currently exist.

```cpp
#include <iostream>
using namespace std;

class User {
private:
    int id;
public:
    // Declaration of static member
    static int userCount;

    User() {
        userCount++; // Increment count when an object is created
        id = userCount;
    }
    
    ~User() {
        userCount--; // Decrement count when an object is destroyed
    }
};

// MANDATORY: Definition of static data member outside the class
// Memory is allocated here.
int User::userCount = 0; 

int main() {
    cout << "Initial count: " << User::userCount << endl; // Accessible via Class Name
    
    User u1;
    User u2;
    cout << "Count after 2 objects: " << User::userCount << endl; // Prints 2
    
    {
        User u3; // Local scope object
        cout << "Count inside block: " << User::userCount << endl; // Prints 3
    } // u3 is destroyed here
    
    cout << "Count after block: " << User::userCount << endl; // Prints 2
    return 0;
}
```

### Static Member Functions
A static member function is a function that also belongs to the class itself, not to any object.

**Key Characteristics (Exam Focus):**
1. **Invocation:** Can be called without creating any object of the class, using the class name and the scope resolution operator (`ClassName::functionName()`). They can also be called using an object, but it's not standard practice.
2. **Access Restrictions:** A static member function can ONLY access **other static data members** and **static member functions**. It CANNOT access non-static data members or non-static member functions directly.
3. **No `this` pointer:** Because a static function doesn't belong to any specific object, it does not have a `this` pointer. This is why it cannot access non-static members (which require a specific object's state).

```cpp
class MathUtility {
private:
    static int callCount; // static data
    int x;                // non-static data

public:
    static int add(int a, int b) {
        callCount++;
        // x = 10; // ERROR! Cannot access non-static member 'x' in static function
        return a + b;
    }
    
    static int getCallCount() {
        return callCount;
    }
};

// Defining the static variable outside
int MathUtility::callCount = 0;

int main() {
    // Calling static functions directly using the Class Name
    int sum = MathUtility::add(5, 7);
    cout << "Sum: " << sum << endl;
    cout << "Total calls: " << MathUtility::getCallCount() << endl;
    return 0;
}
```

---

## Constant Member Functions

### Meaning of `const` After Member Function
When a member function is declared with the `const` keyword placed after the function's parameter list, it becomes a **Constant Member Function**. 

**Definition:** A constant member function guarantees that it will **not modify the state** of the object it is called on. It provides read-only access to the object's data members.

**Syntax:**
```cpp
returnType functionName(parameters) const {
    // Cannot modify any non-static data members here
}
```

### When to Use Them
1. **Accessor/Getter Methods:** Whenever a function's sole purpose is to retrieve or display data (e.g., `getName()`, `getAge()`, `printDetails()`), it should be marked as `const`. 
2. **Working with `const` Objects:** If an object is instantiated as a constant (e.g., `const MyClass obj;`), it can ONLY call `const` member functions. Calling a non-const member function on a const object results in a compiler error. This ensures absolute state safety.

### Demonstrate Read-Only Access
```cpp
#include <iostream>
using namespace std;

class Sensor {
private:
    int temperature;

public:
    Sensor(int temp) : temperature(temp) {}

    // Constant member function: Promises not to alter any member
    int getTemperature() const {
        // temperature++; // COMPILER ERROR: Cannot assign to non-static data member within const member function
        return temperature;
    }

    // Non-constant member function: Modifies state
    void setTemperature(int temp) {
        temperature = temp;
    }
    
    void display() const {
        cout << "Temp: " << temperature << endl;
    }
};

int main() {
    Sensor s1(25);
    s1.setTemperature(30); // Valid
    s1.display();          // Valid

    // Creating a constant object
    const Sensor s2(15);
    // s2.setTemperature(20); // ERROR! Cannot call a non-const function on a const object.
    
    int currentTemp = s2.getTemperature(); // Valid! getTemperature is a const function.
    s2.display();                          // Valid! display is a const function.
    
    return 0;
}
```

**Forgettable Detail (Exam Trap):** A `const` member function can still modify a data member IF that data member is declared with the `mutable` keyword. However, usually, `const` strictly prevents modification. Also, `const` functions CAN modify static data members, because static members don't belong to the object's instance state.