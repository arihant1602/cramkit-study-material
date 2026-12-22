---
title: "Recursion: First Recurring Character"
summary: "Replacing loops with recursion to find the first repeated uppercase letter and the two indices where it appears."
---

# Recursion: First Recurring Character

This experiment asks for recursion **instead of loops**.

---

## 1. Turning a loop into recursion

A loop keeps an index. A recursive function passes the index as a **parameter**.

```python
def total(values, i=0):
    if i == len(values):              # base case: past the end
        return 0
    return values[i] + total(values, i + 1)

print(total([4, 5, 6]))
```

```text
15
```

Two directions of work:

```python
def down(n):
    if n:
        print("before", n)      # on the way down
        down(n - 1)
        print("after", n)       # on the way back

down(2)
```

```text
before 2
before 1
after 1
after 2
```

---

## 2. The experiment

Given a string of uppercase letters A to Z, find the **first character that appears more than once**.

**Return** a dictionary `{char: [first_index, second_index]}`.

**Rules**

- Recursion only, no loops.
- Ignore later repetitions.
- Return `{}` for `None`, the empty string, or no repeat.

**Input:** `"ABCDAB"`. **Output:** `{"A": [0, 4]}`.

"First recurring" means the letter whose **second** occurrence comes earliest, found by reading left to right.

| Index | Letter | Seen before? | Seen so far |
| :---: | :---: | :---: | :--- |
| 0 | A | no | A:0 |
| 1 | B | no | A:0, B:1 |
| 2 | C | no | A:0, B:1, C:2 |
| 3 | D | no | A:0, B:1, C:2, D:3 |
| 4 | A | **yes** | answer A: [0, 4] |

### Solution

```python
import json
import re


def scan(text, i, seen):
    if i == len(text):                  # base case: nothing repeated
        return {}
    ch = text[i]
    if ch in seen:                      # base case: found
        return {ch: [seen[ch], i]}
    seen[ch] = i
    return scan(text, i + 1, seen)


def first_recurring(text):
    if not isinstance(text, str) or not re.fullmatch(r"[A-Z]+", text):
        return {}
    return scan(text, 0, {})


for s in ["ABCDAB", "ABBA", "ABCABC", "ABCDEF", "AA", "", None, "abca", "A1A"]:
    print(f"{s!r:10} {json.dumps(first_recurring(s))}")
```

```text
'ABCDAB'   {"A": [0, 4]}
'ABBA'     {"B": [1, 2]}
'ABCABC'   {"A": [0, 3]}
'ABCDEF'   {}
'AA'       {"A": [0, 1]}
''         {}
None       {}
'abca'     {}
'A1A'      {}
```

`json.dumps` prints double quotes, matching the required output format. Plain `print` would show `{'A': [0, 4]}`.

Lab version:

```python
# not runnable: needs first_recurring() above and a keyboard
import json
print(json.dumps(first_recurring(input().strip().strip('"'))))
```

### Line by line idea

| Code | What it does |
| :--- | :--- |
| `scan(text, i, seen)` | `i` replaces the loop counter, `seen` maps letters to first index |
| `i == len(text)` | reached the end without a repeat |
| `ch in seen` | constant time test |
| `seen[ch] = i` | remember the first position only |
| `isinstance` and `fullmatch` | handles `None`, empty and invalid input |

### Edge cases

- `ABBA`: the answer is **B**, because B repeats at index 2 before A repeats at index 3.
- `AA`: `{"A": [0, 1]}`.
- Lower case and digits are invalid and give `{}`.
- Depth is small: there are only 26 letters, so a repeat must occur by the 27th character. Recursion never goes deeper than 27.

> [!TIP]
> Slicing (`scan(text[1:])`) also works but copies the string on every call and loses the original index.

---

## 3. Second worked example: more recursion on strings

```python
def reverse(s):
    return s if len(s) <= 1 else reverse(s[1:]) + s[0]

def count_char(s, c, i=0):
    if i == len(s):
        return 0
    return (s[i] == c) + count_char(s, c, i + 1)

def is_palindrome(s):
    if len(s) <= 1:
        return True
    return s[0] == s[-1] and is_palindrome(s[1:-1])

print(reverse("ROBOT"))
print(count_char("BANANA", "A"))
print(is_palindrome("LEVEL"), is_palindrome("LEVER"))
```

```text
TOBOR
3
True False
```

## 4. Recursion against iteration

| | Recursion | Loop |
| :--- | :--- | :--- |
| Memory | one stack frame per call | constant |
| Limit | about 1000 deep by default | none |
| Suits | trees, divide and conquer | simple repetition |

## 4. Watching the recursion

Printing on entry shows each call, the index and what has been seen.

```python
def scan(text, i, seen):
    print(f"call i={i} seen={seen}")
    if i == len(text):
        return {}
    if text[i] in seen:
        return {text[i]: [seen[text[i]], i]}
    seen[text[i]] = i
    return scan(text, i + 1, seen)

print(scan("XYZY", 0, {}))
```

```text
call i=0 seen={}
call i=1 seen={'X': 0}
call i=2 seen={'X': 0, 'Y': 1}
call i=3 seen={'X': 0, 'Y': 1, 'Z': 2}
{'Y': [1, 3]}
```

- Each call adds one letter to `seen`, then hands the same dictionary to the next call.
- The fourth call finds `Y` already stored at index 1, so it returns without going further.
- That result is passed back unchanged through the three earlier calls.

## 5. Worked example: validating without regex or loops

`set` and `isinstance` can do the check.

```python
from string import ascii_uppercase

def valid(text):
    return isinstance(text, str) and text != "" and set(text) <= set(ascii_uppercase)

print(valid("ABC"), valid(""), valid(None), valid("AbC"))
```

```text
True False False False
```

---

## 6. Cost of the solution

- Each call does a fixed amount of work: one length test, one dictionary lookup, one insert.
- There is at most one call per character up to the first repeat, so the time is $O(k)$ where $k$ is the position of that repeat.
- The dictionary and the call stack each hold at most 26 letters' worth of entries.
- The regex validation reads the whole string once, so the full function is $O(n)$.

A version that compares each letter with all earlier letters would take $O(n^2)$ comparisons on a long string without repeats. The dictionary removes that inner search. It is the same idea as memoisation: remember what you have already seen instead of looking again.

---

## Common mistakes

- Returning the letter whose **first** occurrence is earliest, which gives A for `ABBA`.
- Forgetting `return` before the recursive call, so the function returns `None`.
- Using a default `seen={}`, which is shared between calls.

## Exam notes

**Memorise**

- Base cases: end of string, or letter already seen.
- Time $O(n)$ with a dictionary.

**Likely questions**

| Question | Short answer |
| :--- | :--- |
| Output for `ABCBA`? | `{"B": [1, 3]}` |
| Why a dictionary? | It stores the first index and tests membership quickly. |
| What is a stack overflow in Python? | `RecursionError` from too many nested calls. |
