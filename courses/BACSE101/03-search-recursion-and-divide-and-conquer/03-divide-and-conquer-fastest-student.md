---
title: "Divide and Conquer: The Fastest Student"
summary: "The divide, conquer and combine method, applied to finding the student with the lowest total completion time."
---

# Divide and Conquer: The Fastest Student

**Divide and conquer** solves a problem in three steps.

| Step | Meaning |
| :--- | :--- |
| Divide | split the problem into smaller problems of the same kind |
| Conquer | solve them recursively |
| Combine | join their answers |

---

## 1. Tuples and lists of records

A student record is a pair: name and total time. A **tuple** `("Asha", 42)` is like a list that cannot be changed.

```python
students = [("Asha", 42), ("Ravi", 35)]
name, time = students[1]        # unpacking
print(name, time)
print(students[:1], students[1:])
```

```text
Ravi 35
[('Asha', 42)] [('Ravi', 35)]
```

---

## 2. The experiment: Task Completion Time

Find the student who solved all problems in the shortest **total** time, using divide and conquer.

- **Base case:** one student: that student is the fastest.
- **Divide:** split the list into two halves.
- **Conquer:** find the fastest in each half recursively.
- **Combine:** return the one with the lower total time.

**Input:** a list of students with total completion times. **Output:** the fastest student.

### Solution

```python
def fastest(students, low, high):
    if low == high:                         # base case
        return students[low]
    mid = (low + high) // 2                 # divide
    left = fastest(students, low, mid)      # conquer
    right = fastest(students, mid + 1, high)
    return left if left[1] <= right[1] else right   # combine


def find_fastest(students):
    if not students:
        return None
    return fastest(students, 0, len(students) - 1)


data = [("Asha", 42), ("Ravi", 35), ("Meena", 50), ("John", 31), ("Sara", 38)]
name, time = find_fastest(data)
print(f"Fastest student: {name} ({time} minutes)")
print(find_fastest([("Solo", 10)]))
print(find_fastest([]))
print(find_fastest([("A", 20), ("B", 20)]))
```

```text
Fastest student: John (31 minutes)
('Solo', 10)
None
('A', 20)
```

### The recursion tree

```mermaid
flowchart TD
    A["Asha Ravi Meena John Sara : John 31"] --> B["Asha Ravi Meena : Ravi 35"]
    A --> C["John Sara : John 31"]
    B --> D["Asha Ravi : Ravi 35"]
    B --> E["Meena 50"]
    D --> F["Asha 42"]
    D --> G["Ravi 35"]
    C --> H["John 31"]
    C --> I["Sara 38"]
```

### Line by line idea

| Code | What it does |
| :--- | :--- |
| `low`, `high` | the part of the list being solved, both ends included |
| `low == high` | only one student |
| `mid = (low + high) // 2` | middle position |
| two recursive calls | solve each half |
| `left[1] <= right[1]` | compare times. `<=` keeps the earlier student on a tie |
| `if not students` | guards the empty list, which has no base case |

---

Lab version, reading the number of students, then `name total_time` on each line:

```python
# not runnable: needs find_fastest() above and a keyboard
students = []
for _ in range(int(input())):
    name, time = input().split()
    students.append((name, int(time)))
name, time = find_fastest(students)
print(f"Fastest student: {name} ({time} minutes)")
```

---

## 3. Input with problem times

If each student has a time **per problem**, add them first.

```python
def fastest(items):
    if len(items) == 1:
        return items[0]
    mid = len(items) // 2
    a, b = fastest(items[:mid]), fastest(items[mid:])
    return a if a[1] <= b[1] else b

raw = {"Asha": [12, 20, 10], "Ravi": [15, 9, 11], "Meena": [8, 25, 17]}
totals = [(name, sum(times)) for name, times in raw.items()]
print(totals)
print(fastest(totals))
```

```text
[('Asha', 42), ('Ravi', 35), ('Meena', 50)]
('Ravi', 35)
```

---

## 4. Cost

For $n$ students the running time of the index version is

$$T(n) = 2\,T\!\left(\tfrac{n}{2}\right) + c, \qquad T(1) = c$$

Unrolling for $n = 2^k$: $T(n) = c\,(2n - 1)$, so $T(n) = O(n)$.

- It makes exactly $n-1$ comparisons, the same as a simple loop.
- The recursion depth is about $\log_2 n$.
- The slicing version copies lists, costing $O(n \log n)$ in total.

So divide and conquer is not faster here. Its value is that the two halves are independent and could run in parallel.

## 5. Second worked example: maximum and minimum together

```python
def min_max(a, low, high):
    if low == high:
        return a[low], a[low]
    mid = (low + high) // 2
    lo1, hi1 = min_max(a, low, mid)
    lo2, hi2 = min_max(a, mid + 1, high)
    return min(lo1, lo2), max(hi1, hi2)

values = [42, 35, 50, 31, 38, 47]
print(min_max(values, 0, len(values) - 1))
```

```text
(31, 50)
```

A function returns two values by returning a tuple.

## 6. Following the combine step

For the five student list, the calls finish from the bottom of the tree upward.

```python
def fastest(s, low, high):
    if low == high:
        return s[low]
    mid = (low + high) // 2
    left = fastest(s, low, mid)
    right = fastest(s, mid + 1, high)
    winner = left if left[1] <= right[1] else right
    print(f"indices {low}-{high}: {left[0]} vs {right[0]} -> {winner[0]}")
    return winner

fastest([("Asha", 42), ("Ravi", 35), ("Meena", 50), ("John", 31), ("Sara", 38)], 0, 4)
```

```text
indices 0-1: Asha vs Ravi -> Ravi
indices 0-2: Ravi vs Meena -> Ravi
indices 3-4: John vs Sara -> John
indices 0-4: Ravi vs John -> John
```

- There are 4 comparisons for 5 students, which is $n - 1$.
- The left half is completely solved before the right half starts, because Python runs one call at a time.

## 7. Worked example: binary search

Another divide and conquer method. It needs a **sorted** list and throws away half each time.

```python
def binary_search(a, target, low, high):
    if low > high:
        return -1
    mid = (low + high) // 2
    print("check index", mid, "value", a[mid])
    if a[mid] == target:
        return mid
    if a[mid] < target:
        return binary_search(a, target, mid + 1, high)
    return binary_search(a, target, low, mid - 1)

times = [31, 35, 38, 42, 50, 57, 61]
print("found at", binary_search(times, 50, 0, len(times) - 1))
```

```text
check index 3 value 42
check index 5 value 57
check index 4 value 50
found at 4
```

Its recurrence is $T(n) = T(n/2) + O(1)$, giving $O(\log n)$. It is faster than a scan because one half is **never visited**. In the fastest student problem both halves must be visited, since the data is unsorted.

---

## Common mistakes

- Recursing on `mid` to `high` and `low` to `mid`, which repeats the middle and may never end.
- Forgetting to `return` the combined answer.
- Calling the function on an empty list.

## Exam notes

**Memorise**

- Divide, conquer, combine.
- Recurrence here: $T(n) = 2T(n/2) + O(1) = O(n)$.

**Likely questions**

| Question | Short answer |
| :--- | :--- |
| Name other divide and conquer algorithms. | Merge sort, quick sort, binary search. |
| Base case here? | One student. |
| How are ties handled? | `<=` keeps the student from the left half. |
| Recursion depth for 1024 students? | 11 nested calls, about $\log_2 n + 1$. |
