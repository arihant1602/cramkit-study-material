---
title: "Standard Template Library (STL) - Containers"
---

# Standard Template Library (STL) - Containers

The STL (Standard Template Library) provides generic classes and functions. Containers are objects that store data collections.

## 1. Vector (`std::vector`)
A `vector` is a dynamic array. It can grow and shrink in size automatically at the end. Memory is allocated contiguously.
**When to use:** When you need fast random access (indexing), frequent additions/removals at the end, and you know the number of elements in advance or need array-like semantics.

### Creating, Inserting, Deleting, Traversing
- `push_back(val)`: Adds an element to the end.
- `pop_back()`: Removes the last element.
- `size()`: Returns the number of elements.
- `[]` or `at()`: Indexing.

```cpp
#include <iostream>
#include <vector>

using namespace std;

int main() {
    // Create vector
    vector<int> v;
    
    // Insert: push_back()
    v.push_back(10);
    v.push_back(20);
    v.push_back(30);
    
    // Indexing and size()
    cout << "Size: " << v.size() << endl;
    cout << "Element at index 1: " << v[1] << endl;
    
    // Delete: pop_back()
    v.pop_back(); // Removes 30
    
    // Traverse: Range-based loop
    cout << "Range-based traversal: ";
    for (int val : v) {
        cout << val << " ";
    }
    cout << endl;
    
    // Traverse: Iterator
    cout << "Iterator traversal: ";
    for (vector<int>::iterator it = v.begin(); it != v.end(); ++it) {
        cout << *it << " "; // Dereference iterator to get value
    }
    cout << endl;
    
    return 0;
}
```

## 2. List (`std::list`)
A `list` is a doubly-linked list. Elements are not stored in contiguous memory.
**When to use:** When you need frequent insertions and deletions from anywhere (especially middle or front) and do not need fast random access (no `[]` operator).

### Creating, Inserting, Deleting, Traversing
- `push_front(val)`, `push_back(val)`: Insert at beginning/end.
- `insert(iterator, val)`: Insert before the specified iterator.
- `remove(val)`: Removes all elements matching `val`.

```cpp
#include <iostream>
#include <list>

using namespace std;

int main() {
    // Create list
    list<int> l;
    
    // push_front(), push_back()
    l.push_back(20);
    l.push_front(10); // Now it's 10, 20
    l.push_back(30);  // Now it's 10, 20, 30
    
    // Insert at specific position (requires iterator)
    list<int>::iterator it = l.begin();
    ++it; // Move to second element (20)
    l.insert(it, 15); // Inserts 15 before 20. List: 10, 15, 20, 30
    
    // Remove
    l.remove(20); // List: 10, 15, 30
    
    // Bi-directional Traversal using iterators
    cout << "Forward traversal: ";
    for (list<int>::iterator i = l.begin(); i != l.end(); ++i) {
        cout << *i << " ";
    }
    cout << endl;
    
    cout << "Reverse traversal: ";
    for (list<int>::reverse_iterator ri = l.rbegin(); ri != l.rend(); ++ri) {
        cout << *ri << " ";
    }
    cout << endl;
    
    return 0;
}
```

## 3. Set (`std::set`)
A `set` is a container that stores unique elements following a specific order (automatically sorted, usually via a balanced binary search tree like Red-Black tree).
**When to use:** When you need to store unique elements and keep them sorted, and need fast search operations `O(log n)`.

### Unique Elements, Sorting, Insert, Find, Erase
- `insert(val)`: Inserts element (only if it doesn't already exist).
- `find(val)`: Returns iterator to element, or `end()` if not found.
- `erase(val)`: Removes element by value.

```cpp
#include <iostream>
#include <set>

using namespace std;

int main() {
    // Create set
    set<int> s;
    
    // Insert() - Automatic sorting & Unique elements
    s.insert(50);
    s.insert(20);
    s.insert(40);
    s.insert(20); // Duplicate, will be ignored
    
    // Set is now: 20, 40, 50
    
    // Find()
    auto it = s.find(40);
    if (it != s.end()) {
        cout << "Found: " << *it << endl;
    }
    
    // Erase()
    s.erase(50);
    
    // Traverse using Iterator
    cout << "Set contents: ";
    for (set<int>::iterator i = s.begin(); i != s.end(); ++i) {
        cout << *i << " ";
    }
    cout << endl;
    
    return 0;
}
```

## 4. Map (`std::map`)
A `map` is an associative container that stores elements in key-value pairs. Keys are unique and automatically sorted.
**When to use:** When you need a dictionary-like structure linking a key to a value, with fast lookups based on keys `O(log n)`.

### Key-Value Pairs, Insert, Find, Erase, Traversing
- `insert(pair)` or `[]`: Inserts a pair or accesses/modifies by key.
- `find(key)`: Returns iterator to the pair, or `end()` if key not found.
- `erase(key)`: Removes pair by key.

```cpp
#include <iostream>
#include <map>
#include <string>

using namespace std;

int main() {
    // Create map with string keys and int values
    map<string, int> m;
    
    // Insert()
    m.insert(make_pair("Alice", 90));
    m["Bob"] = 85; // Using [] operator
    m["Charlie"] = 92;
    
    // Find()
    map<string, int>::iterator it = m.find("Bob");
    if (it != m.end()) {
        cout << "Bob's score: " << it->second << endl; // 'second' gets value
    }
    
    // Erase()
    m.erase("Alice");
    
    // Traversing map with iterators
    cout << "Map contents:" << endl;
    for (map<string, int>::iterator i = m.begin(); i != m.end(); ++i) {
        // i->first gets the key, i->second gets the value
        cout << i->first << " => " << i->second << endl; 
    }
    
    return 0;
}
```
**Exam Memory Check:**
- Iterators use `->first` and `->second` to access map key/values.
- Sets and Maps are automatically sorted.
- Vectors have fast indexing, Lists have fast mid-insertions.
