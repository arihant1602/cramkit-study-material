---
title: "NumPy Basics"
summary: "Arrays, shapes, data types, indexing, vectorised arithmetic, boolean masks, axis based aggregation and broadcasting."
---

# NumPy Basics

**NumPy** is the library for numerical arrays in Python. Its main object is the `ndarray`: a grid of values of **one type**.

It is faster than lists because the values sit together in memory and the loops run in compiled code.

---

## 1. Creating arrays

```python
import numpy as np

a = np.array([1, 2, 3])
m = np.array([[1, 2, 3], [4, 5, 6]])
print(a, a.dtype.kind, a.shape)
print(m.shape, m.ndim, m.size)
print(np.zeros((2, 3)))
print(np.arange(0, 10, 3))
print(np.linspace(0, 1, 5))
print(np.arange(6).reshape(2, 3))
```

```text
[1 2 3] i (3,)
(2, 3) 2 6
[[0. 0. 0.]
 [0. 0. 0.]]
[0 3 6 9]
[0.   0.25 0.5  0.75 1.  ]
[[0 1 2]
 [3 4 5]]
```

`shape` is (rows, columns). `dtype.kind` `i` means integer and `f` float.

## 2. Indexing and slicing

```python
import numpy as np

m = np.arange(1, 13).reshape(3, 4)
print(m)
print(m[1, 2])        # row 1, column 2
print(m[0])           # first row
print(m[:, 1])        # second column
print(m[1:, 2:])      # sub block
print(m[-1, -1])
```

```text
[[ 1  2  3  4]
 [ 5  6  7  8]
 [ 9 10 11 12]]
7
[1 2 3 4]
[ 2  6 10]
[[ 7  8]
 [11 12]]
12
```

> [!IMPORTANT]
> A slice is a **view** of the same data. Changing it changes the original. Use `.copy()` for an independent array.

```python
import numpy as np

a = np.array([1, 2, 3, 4])
view = a[:2]
copy = a[:2].copy()
view[0] = 100
copy[1] = 200
print(a, view, copy)
```

```text
[100   2   3   4] [100   2] [  1 200]
```

## 3. Vectorised operations

Arithmetic applies to every element, with no loop.

```python
import numpy as np

x = np.array([1.0, 2.0, 3.0])
y = np.array([10.0, 20.0, 30.0])
print(x + y, x * y, y / x)
print(x ** 2, x + 5)
print(x @ y)                      # dot product
print([1, 2] * 2, np.array([1, 2]) * 2)
```

```text
[11. 22. 33.] [10. 40. 90.] [10. 10. 10.]
[1. 4. 9.] [6. 7. 8.]
140.0
[1, 2, 1, 2] [2 4]
```

A list repeats when multiplied. An array multiplies each element.

## 4. Aggregation and the axis argument

| Call | Result for a 2D array |
| :--- | :--- |
| `m.sum()` | one number |
| `m.sum(axis=0)` | one per **column** (rows collapse) |
| `m.sum(axis=1)` | one per **row** (columns collapse) |

```python
import numpy as np

m = np.array([[1, 0, 1],
              [1, 1, 1]])
print(m.sum(), m.sum(axis=0), m.sum(axis=1))
print(m.mean(axis=0))
print(m.max(), m.argmax(), m.argmin(axis=0))
```

```text
5 [2 1 2] [2 3]
[1.  0.5 1. ]
1 0 [0 0 0]
```

`argmax` and `argmin` return the **position** of the first largest or smallest value.

## 5. Boolean masks

```python
import numpy as np

marks = np.array([82, 35, 67, 91, 40])
mask = marks < 50
print(mask)
print(marks[mask], mask.sum())
print(np.where(mask)[0])
print(np.where(marks < 40, "Fail", "Pass"))
```

```text
[False  True False False  True]
[35 40] 2
[1 4]
['Pass' 'Fail' 'Pass' 'Pass' 'Pass']
```

Combine conditions with `&`, `|`, `~` and put each in brackets: `(marks > 40) & (marks < 80)`.

## 6. Broadcasting

Arrays of different shapes combine if, compared from the last dimension, sizes are equal or one of them is 1.

```python
import numpy as np

m = np.array([[1, 2, 3], [4, 5, 6]])
print(m - m.mean(axis=0))                  # shape (2,3) - (3,)
row_mean = m.mean(axis=1, keepdims=True)   # shape (2,1)
print(m - row_mean)
```

```text
[[-1.5 -1.5 -1.5]
 [ 1.5  1.5  1.5]]
[[-1.  0.  1.]
 [-1.  0.  1.]]
```

## 7. Worked example: temperatures

Rows are cities, columns are days.

```python
import numpy as np

t = np.array([[31, 33, 35],
              [24, 22, 26]])
print("city means:", t.mean(axis=1))
print("hottest day index per city:", t.argmax(axis=1))
print("days above 30:", (t > 30).sum(axis=1))
```

```text
city means: [33. 24.]
hottest day index per city: [2 2]
days above 30: [3 0]
```

## 8. Sorting, unique values and statistics

```python
import numpy as np

a = np.array([5, 2, 9, 2, 7])
print(np.sort(a), a.argsort(kind="stable"))
values, counts = np.unique(a, return_counts=True)
print(values, counts)
print(a.mean(), np.median(a), round(float(a.std()), 3))
print(a.cumsum())
```

```text
[2 2 5 7 9] [1 3 0 4 2]
[2 5 7 9] [2 1 1 1]
5.0 5.0 2.757
[ 5  7 16 18 25]
```

- `argsort` gives the **positions** that would sort the array, useful for ranking students or items.
- `std` is the population standard deviation: $\sigma = \sqrt{\frac{1}{n}\sum (x_i - \bar{x})^2}$.

## 9. Stacking and reshaping

```python
import numpy as np

a, b = np.array([1, 2, 3]), np.array([4, 5, 6])
print(np.vstack([a, b]))
print(np.hstack([a, b]))
m = np.arange(6).reshape(2, -1)
print(m.T)
print(m.ravel())
```

```text
[[1 2 3]
 [4 5 6]]
[1 2 3 4 5 6]
[[0 3]
 [1 4]
 [2 5]]
[0 1 2 3 4 5]
```

`-1` in `reshape` means "work out this size". `.T` swaps rows and columns.

---

## 10. How vectorisation works

- A list of numbers stores references to separate Python objects. Adding two lists element by element needs a Python loop that checks each object's type.
- An array stores the raw numbers side by side, all of one `dtype`. One type check is enough, and a compiled loop does the work.

```python
import numpy as np

a = np.array([1, 2, 3])
a[0] = 7.9                 # integer array: the fraction is dropped
print(a)
print(a.astype(float) / 2)
b = np.array([1, 2.5, 3])  # mixed input becomes all float
print(b, b.dtype)
```

```text
[7 2 3]
[3.5 1.  1.5]
[1.  2.5 3. ] float64
```

> [!CAUTION]
> Writing a float into an integer array cuts it silently. Create the array with `dtype=float` when readings can have decimals.

---

## Common mistakes

- Mixing up `axis=0` and `axis=1`.
- Using `and` / `or` on arrays, which raises an error.
- Changing a slice and being surprised that the original changed.

## Exam notes

**Memorise**

- `axis=0` gives column results, `axis=1` gives row results.
- Slices are views.
- `mask.sum()` counts True values.

**Likely questions**

| Question | Short answer |
| :--- | :--- |
| List against ndarray? | Mixed types and no element arithmetic, against one type and vectorised maths. |
| Shape of `np.zeros((30, 24)).sum(axis=1)`? | `(30,)` |
| What is broadcasting? | Stretching a smaller shape to match a larger one in arithmetic. |
| `argmax` against `max`? | Position against value. |
