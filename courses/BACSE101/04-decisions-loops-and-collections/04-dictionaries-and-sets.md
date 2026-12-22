---
title: "Dictionaries and Sets"
summary: "Key to value mappings and unordered unique collections, with counting, grouping and set algebra."
---

# Dictionaries and Sets

- A **dictionary** (`dict`) maps unique **keys** to **values**.
- A **set** holds unique items with no positions.

Both use **hashing**, so finding a key or item takes constant time on average.

---

## 1. Dictionary operations

```python
rate = {"video": 250, "drone": 300}
print(rate["video"])
rate["still"] = 150          # add
rate["video"] = 260          # update
del rate["still"]            # delete
print(rate)
print("drone" in rate, 300 in rate)       # in tests keys
print(rate.get("crane"), rate.get("crane", 0))
for key, value in rate.items():
    print(key, value)
print(list(rate.keys()), list(rate.values()))
```

```text
250
{'video': 260, 'drone': 300}
True False
None 0
video 260
drone 300
['video', 'drone'] [260, 300]
```

| Method | Effect |
| :--- | :--- |
| `d[k]` | value, `KeyError` if missing |
| `d.get(k, default)` | value or default |
| `d.setdefault(k, v)` | get, inserting `v` if missing |
| `d.pop(k)` | remove and return |
| `d.items()`, `keys()`, `values()` | views for looping |

- Keys must be **hashable**: numbers, strings, tuples. A list cannot be a key.
- A dictionary keeps **insertion order**.

```python
try:
    {[1, 2]: "x"}
except TypeError as error:
    print("TypeError:", error)
print({(1, 2): "x"}[(1, 2)])
```

```text
TypeError: cannot use 'list' as a dict key (unhashable type: 'list')
x
```

---

## 2. Counting and grouping

```python
from collections import Counter

word = "mississippi"
freq = {}
for ch in word:
    freq[ch] = freq.get(ch, 0) + 1
print(freq)
print(Counter(word))
print(Counter(word).most_common(2))

by_length = {}
for name in ["rice", "wheat", "maize", "ragi"]:
    by_length.setdefault(len(name), []).append(name)
print(by_length)
print(max(freq, key=freq.get))
```

```text
{'m': 1, 'i': 4, 's': 4, 'p': 2}
Counter({'i': 4, 's': 4, 'p': 2, 'm': 1})
[('i', 4), ('s', 4)]
{4: ['rice', 'ragi'], 5: ['wheat', 'maize']}
i
```

`max(freq, key=freq.get)` returns the **key** with the largest value. On a tie it gives the first one met.

### Dictionary comprehension and sorting by value

```python
marks = {"Asha": 72, "Ravi": 91, "Meena": 64}
print({k: v for k, v in marks.items() if v >= 70})
print(sorted(marks.items(), key=lambda kv: kv[1], reverse=True))
```

```text
{'Asha': 72, 'Ravi': 91}
[('Ravi', 91), ('Asha', 72), ('Meena', 64)]
```

---

## 3. Sets

```python
a = {1, 2, 3, 4}
b = {3, 4, 5}
print(a | b, a & b)
print(a - b, a ^ b)
print({1, 2} <= a, a.issuperset({5}))
s = set("GATTACA")
print(sorted(s), len(s))
s.add("U")
s.discard("Z")          # no error if missing
print(sorted(s))
print(type({}), type(set()))
```

```text
{1, 2, 3, 4, 5} {3, 4}
{1, 2} {1, 2, 5}
True False
['A', 'C', 'G', 'T'] 4
['A', 'C', 'G', 'T', 'U']
<class 'dict'> <class 'set'>
```

| Operation | Symbol | Meaning |
| :--- | :---: | :--- |
| union | `\|` | in either |
| intersection | `&` | in both |
| difference | `-` | in the first only |
| symmetric difference | `^` | in exactly one |

- `{}` is an empty **dict**. An empty set is `set()`.
- Sets have no index, and their printing order for strings can change between runs. Use `sorted()` for stable output.

---

## 4. Choosing a collection

| Type | Ordered | Mutable | Duplicates | Use for |
| :--- | :---: | :---: | :---: | :--- |
| `list` | yes | yes | yes | a sequence you change |
| `tuple` | yes | no | yes | a fixed record |
| `set` | no | yes | no | membership, uniqueness |
| `dict` | insertion | yes | keys no | lookup by name |
| `str` | yes | no | yes | text |

## 5. Worked example: attendance with sets

```python
monday = {"Asha", "Ravi", "Meena"}
tuesday = {"Ravi", "John"}
print("Both days:", sorted(monday & tuesday))
print("Any day:", sorted(monday | tuesday))
print("Missed Tuesday:", sorted(monday - tuesday))
```

```text
Both days: ['Ravi']
Any day: ['Asha', 'John', 'Meena', 'Ravi']
Missed Tuesday: ['Asha', 'Meena']
```

## 6. Worked example: two numbers with a given sum

A dictionary turns a double loop into one pass.

```python
def two_sum(values, target):
    seen = {}
    for i, v in enumerate(values):
        if target - v in seen:
            return seen[target - v], i
        seen[v] = i
    return None

print(two_sum([2, 7, 11, 15], 18))
```

```text
(1, 2)
```

## 7. Nested dictionaries

A value can itself be a dictionary, which suits records looked up by ID.

```python
store = {
    "S1": {"name": "Asha", "marks": [72, 80]},
    "S2": {"name": "Ravi", "marks": [91, 85]},
}
store["S3"] = {"name": "Meena", "marks": []}
store["S3"]["marks"].append(64)
for sid, rec in store.items():
    avg = sum(rec["marks"]) / len(rec["marks"])
    print(sid, rec["name"], f"{avg:.1f}")
```

```text
S1 Asha 76.0
S2 Ravi 88.0
S3 Meena 64.0
```

## 8. Why lookup is fast

- Python computes a number, the **hash**, from the key.
- The hash picks a slot in an internal table.
- Only that slot (and a few others if it is taken) is examined.

So the time does not grow with the number of items, on average. A list must compare items one by one, which grows with length.

| Task | List | Set or dict |
| :--- | :---: | :---: |
| Membership test | $O(n)$ | $O(1)$ average |
| Keeps duplicates | yes | no |
| Access by position | yes | no |

### Frozen sets

A `frozenset` is an immutable set, so it can be a key or a member of another set.

```python
pairs = {frozenset("AT"), frozenset("CG")}
print(frozenset("TA") in pairs, frozenset("AG") in pairs)
```

```text
True False
```

---

## Common mistakes

- Reading a missing key with `d[k]`.
- Changing a dictionary's size while looping over it.
- Using `{}` for an empty set.

## Exam notes

**Memorise**

- Average constant time lookup in `dict` and `set`.
- Set operators `| & - ^`.

**Likely questions**

| Question | Short answer |
| :--- | :--- |
| List against set? | Ordered with duplicates against unordered and unique. |
| Why can a list not be a key? | It is mutable, so it is not hashable. |
| How to count word frequencies? | `d[w] = d.get(w, 0) + 1` or `Counter`. |
| Remove duplicates keeping order? | `list(dict.fromkeys(items))` |
