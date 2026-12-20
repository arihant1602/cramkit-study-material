---
title: "Iterators and STL Algorithms"
---

# Iterators and STL Algorithms

## Iterators

### Meaning of Iterators
An iterator is an object (like a pointer) that points to an element inside a container. Iterators are used to traverse through elements in containers, reducing the coupling between algorithms and containers. They abstract the process of navigating sequences.

### Using `begin()` and `end()`
- `begin()`: Returns an iterator pointing to the *first element* of the container.
- `end()`: Returns an iterator pointing to the theoretical element *just past the last element* of the container. It does NOT point to the last element itself. This defines a half-open range `[begin, end)`.

### Types of Iterators (Basic Understanding)
C++ specifies five iterator categories based on their capabilities:
1. **Input Iterators:** Can read values (`*it`) and move forward (`++it`). Used for single-pass algorithms.
2. **Output Iterators:** Can write values (`*it = value`) and move forward (`++it`). Used for single-pass output.
3. **Forward Iterators:** Combinations of Input and Output iterators. Can read, write, move forward, and support multi-pass. (e.g., used in `forward_list`).
4. **Bidirectional Iterators:** Can move forward (`++it`) AND backward (`--it`). (e.g., used in `list`, `set`, `map`).
5. **Random Access Iterators:** Can move arbitrarily in constant time (`it + n`, `it[n]`). (e.g., used in `vector`, `deque`, arrays).

### Iterators for Vector, List, Set, Map
```cpp
#include <iostream>
#include <vector>
#include <list>
#include <set>
#include <map>

using namespace std;

int main() {
    // Vector - Random Access Iterator
    vector<int> v = {1, 2, 3};
    for(vector<int>::iterator it = v.begin(); it != v.end(); ++it) {
        cout << *it << " "; // *it dereferences iterator
    }
    
    // List - Bidirectional Iterator
    list<int> l = {4, 5, 6};
    for(list<int>::iterator it = l.begin(); it != l.end(); ++it) {
        cout << *it << " ";
    }
    
    // Set - Bidirectional Iterator (Constant/Const Iterators)
    set<int> s = {7, 8, 9};
    for(set<int>::iterator it = s.begin(); it != s.end(); ++it) {
        // *it = 10; // Error! Set iterators are const. Modifying breaks order.
        cout << *it << " "; 
    }
    
    // Map - Bidirectional Iterator
    map<int, string> m = {{1, "One"}, {2, "Two"}};
    for(map<int, string>::iterator it = m.begin(); it != m.end(); ++it) {
        cout << it->first << ":" << it->second << " "; // Access key/value pair
    }
    return 0;
}
```

---

## Application of Standard STL Algorithms

STL provides a rich set of algorithms that operate on sequences (ranges specified by iterators). To use them, you must include the `<algorithm>` header.

**Note for exams:** Almost all STL algorithms take at least two iterators as parameters: `(start_iterator, end_iterator)`.

### Minimum Set of Algorithms to Teach

**1. `sort()`**
Sorts elements in a range into ascending order. Requires random access iterators (so it works on `vector` and arrays, but NOT `list`).
```cpp
#include <iostream>
#include <vector>
#include <algorithm> // Required for algorithms
using namespace std;

int main() {
    vector<int> v = {50, 10, 40, 20, 30};
    
    // sort(begin, end)
    sort(v.begin(), v.end()); 
    
    // v is now: 10, 20, 30, 40, 50
    for(int x : v) cout << x << " ";
    return 0;
}
```

**2. `reverse()`**
Reverses the order of elements in the range `[first, last)`.
```cpp
#include <iostream>
#include <vector>
#include <algorithm>
using namespace std;

int main() {
    vector<int> v = {1, 2, 3, 4, 5};
    
    // reverse(begin, end)
    reverse(v.begin(), v.end());
    
    // v is now: 5, 4, 3, 2, 1
    for(int x : v) cout << x << " ";
    return 0;
}
```

**3. `find()`**
Searches for an element in the range. Returns an iterator to the first matching element, or `end()` if not found.
```cpp
#include <iostream>
#include <vector>
#include <algorithm>
using namespace std;

int main() {
    vector<int> v = {10, 20, 30, 40};
    
    // find(begin, end, value_to_find)
    auto it = find(v.begin(), v.end(), 30);
    
    if (it != v.end()) {
        cout << "Found: " << *it << endl;
    } else {
        cout << "Not found" << endl;
    }
    return 0;
}
```

**4. `count()`**
Returns the number of elements in the given range that match a specific value.
```cpp
#include <iostream>
#include <vector>
#include <algorithm>
using namespace std;

int main() {
    vector<int> v = {10, 20, 10, 30, 10, 40};
    
    // count(begin, end, value_to_count)
    int myCount = count(v.begin(), v.end(), 10);
    
    cout << "Number of 10s: " << myCount << endl; // Output: 3
    return 0;
}
```

**5. `min_element()` and `max_element()`**
- `min_element()`: Returns an iterator pointing to the smallest element in the range.
- `max_element()`: Returns an iterator pointing to the largest element in the range.
**Exam Detail:** They return iterators, NOT values. You must dereference (`*`) the result to print or use the value.
```cpp
#include <iostream>
#include <vector>
#include <algorithm>
using namespace std;

int main() {
    vector<int> v = {15, 2, 8, 25, 4};
    
    // max_element(begin, end)
    auto maxIt = max_element(v.begin(), v.end());
    
    // min_element(begin, end)
    auto minIt = min_element(v.begin(), v.end());
    
    cout << "Max: " << *maxIt << endl; // Output: 25
    cout << "Min: " << *minIt << endl; // Output: 2
    return 0;
}
```
