---
title: "Sorting in Python"
summary: "Built in sorting with keys, stability, and the bubble, insertion and merge sort algorithms with traces."
---

# Sorting in Python

**Sorting** arranges items in order. Python gives you a fast built in sort, and you should know how simple sorting algorithms work.

---

## 1. Built in sorting

```python
data = [29, 10, 14, 37, 13]
print(sorted(data))
print(sorted(data, reverse=True))
print(data)              # unchanged
result = data.sort()     # sorts in place
print(data, result)
```

```text
[10, 13, 14, 29, 37]
[37, 29, 14, 13, 10]
[29, 10, 14, 37, 13]
[10, 13, 14, 29, 37] None
```

- `sorted(x)` returns a new list from any sequence.
- `list.sort()` changes the list and returns `None`.

## 2. Sort keys

A **key** function says what to compare.

```python
rows = [("Asha", 72, 19), ("Ravi", 91, 18), ("Meena", 72, 18)]
print(sorted(rows, key=lambda r: r[1]))
print(sorted(rows, key=lambda r: (-r[1], r[2])))
print(sorted(["b", "A", "c"]), sorted(["b", "A", "c"], key=str.lower))
```

```text
[('Asha', 72, 19), ('Meena', 72, 18), ('Ravi', 91, 18)]
[('Ravi', 91, 18), ('Meena', 72, 18), ('Asha', 72, 19)]
['A', 'b', 'c'] ['A', 'b', 'c']
```

Python's sort is **stable**: items with equal keys keep their original order. A tuple key sorts by the first part, then the second.

---

## 3. Bubble sort

Compare neighbours and swap if out of order. After pass $i$, the largest $i$ items are at the end.

```python
def bubble_sort(a):
    a = a[:]
    for i in range(len(a) - 1):
        swapped = False
        for j in range(len(a) - 1 - i):
            if a[j] > a[j + 1]:
                a[j], a[j + 1] = a[j + 1], a[j]
                swapped = True
        print("pass", i + 1, a)
        if not swapped:
            break
    return a

bubble_sort([29, 10, 14, 37, 13])
```

```text
pass 1 [10, 14, 29, 13, 37]
pass 2 [10, 14, 13, 29, 37]
pass 3 [10, 13, 14, 29, 37]
pass 4 [10, 13, 14, 29, 37]
```

## 4. Insertion sort

Keep the left part sorted and insert each next item into it.

```python
def insertion_sort(a):
    a = a[:]
    for i in range(1, len(a)):
        key, j = a[i], i - 1
        while j >= 0 and a[j] > key:
            a[j + 1] = a[j]
            j -= 1
        a[j + 1] = key
        print("insert", key, a)
    return a

insertion_sort([29, 10, 14, 37, 13])
```

```text
insert 10 [10, 29, 14, 37, 13]
insert 14 [10, 14, 29, 37, 13]
insert 37 [10, 14, 29, 37, 13]
insert 13 [10, 13, 14, 29, 37]
```

## 5. Merge sort

Divide and conquer: sort each half, then **merge** two sorted lists.

```python
def merge_sort(a):
    if len(a) <= 1:
        return a
    mid = len(a) // 2
    left, right = merge_sort(a[:mid]), merge_sort(a[mid:])
    merged, i, j = [], 0, 0
    while i < len(left) and j < len(right):
        if left[i] <= right[j]:
            merged.append(left[i])
            i += 1
        else:
            merged.append(right[j])
            j += 1
    merged += left[i:] + right[j:]
    print("merge", left, right, "->", merged)
    return merged

merge_sort([29, 10, 14, 37, 13])
```

```text
merge [29] [10] -> [10, 29]
merge [37] [13] -> [13, 37]
merge [14] [13, 37] -> [13, 14, 37]
merge [10, 29] [13, 14, 37] -> [10, 13, 14, 29, 37]
```

## 6. Comparison

| Algorithm | Best | Average | Worst | Extra space | Stable |
| :--- | :---: | :---: | :---: | :---: | :---: |
| Bubble (early stop) | $O(n)$ | $O(n^2)$ | $O(n^2)$ | $O(1)$ | yes |
| Insertion | $O(n)$ | $O(n^2)$ | $O(n^2)$ | $O(1)$ | yes |
| Merge | $O(n\log n)$ | $O(n\log n)$ | $O(n\log n)$ | $O(n)$ | yes |
| Built in (Timsort family) | $O(n)$ | $O(n\log n)$ | $O(n\log n)$ | $O(n)$ | yes |

> [!TIP]
> In experiments, use `sorted` with a `key` unless the question asks you to implement an algorithm.

## 7. Worked example: binary insertion with bisect

The `bisect` module keeps a list sorted while adding to it.

```python
import bisect

board = []
for score in [40, 10, 30, 20]:
    bisect.insort(board, score)
    print(board)
print("position for 25:", bisect.bisect_left(board, 25))
```

```text
[40]
[10, 40]
[10, 30, 40]
[10, 20, 30, 40]
position for 25: 2
```

## 8. Counting the work

Count comparisons to see the difference between best and worst input.

```python
def insertion_count(a):
    a, count = a[:], 0
    for i in range(1, len(a)):
        key, j = a[i], i - 1
        while j >= 0:
            count += 1
            if a[j] <= key:
                break
            a[j + 1] = a[j]
            j -= 1
        a[j + 1] = key
    return count

n = 10
print("sorted input:  ", insertion_count(list(range(n))))
print("reversed input:", insertion_count(list(range(n, 0, -1))))
```

```text
sorted input:   9
reversed input: 45
```

Sorted input needs $n - 1$ comparisons. Reversed input needs $n(n-1)/2$.

## 9. Why stability matters

Sort by name first, then by mark. Because the second sort is stable, students with equal marks stay in name order.

```python
rows = [("Ravi", 80), ("Asha", 90), ("Meena", 80), ("Bala", 90)]
rows.sort(key=lambda r: r[0])
rows.sort(key=lambda r: r[1], reverse=True)
print(rows)
```

```text
[('Asha', 90), ('Bala', 90), ('Meena', 80), ('Ravi', 80)]
```

---

## 10. How the merge step works

Keep one finger on the front of each sorted list. Take the smaller item and move that finger.

| Left remaining | Right remaining | Taken | Merged so far |
| :--- | :--- | :---: | :--- |
| 10, 29 | 13, 14, 37 | 10 | 10 |
| 29 | 13, 14, 37 | 13 | 10, 13 |
| 29 | 14, 37 | 14 | 10, 13, 14 |
| 29 | 37 | 29 | 10, 13, 14, 29 |
| none | 37 | 37 | 10, 13, 14, 29, 37 |

Each item is taken once, so merging $n$ items costs $O(n)$. There are about $\log_2 n$ levels of merging, which gives $O(n \log n)$.

---

## Common mistakes

- Writing `a = a.sort()`, which makes `a` equal to `None`.
- Sorting numbers that are still strings, so `"100"` comes before `"9"`.
- Using `<` in the merge step, which loses stability.

## Exam notes

**Memorise**

- `sorted` new list, `sort` in place.
- Stable sort keeps the order of equal keys.
- Merge sort is $O(n\log n)$, bubble and insertion are $O(n^2)$.

**Likely questions**

| Question | Short answer |
| :--- | :--- |
| Sort by the second field descending? | `sorted(rows, key=lambda r: r[1], reverse=True)` |
| Which simple sort suits nearly sorted data? | Insertion sort. |
| How many passes can bubble sort need for n items? | At most $n-1$. |
| What does `key` do? | Gives the value used for comparison. |
