---
title: "Strings and String Methods"
summary: "Indexing, slicing, immutability and the string methods used to split, clean, search and rebuild text."
---

# Strings and String Methods

A **string** (`str`) is an ordered, **immutable** sequence of characters. Ordered means each character has a position. Immutable means it cannot be changed after creation.

---

## 1. Creating strings

```python
a = 'single'
b = "double"
c = """three quotes
span lines"""
print(a, b)
print(c)
print("tab\there", r"raw\there")
print(len("Python"), "ab" * 3, "Py" + "thon")
```

```text
single double
three quotes
span lines
tab	here raw\there
6 ababab Python
```

`\n` is a new line and `\t` a tab. An `r` prefix (raw string) keeps backslashes as they are, which is useful for regular expressions.

---

## 2. Indexing and slicing

```text
 characters   P   Y   T   H   O   N
 index        0   1   2   3   4   5
 negative    -6  -5  -4  -3  -2  -1
```

`s[start:stop:step]` takes characters from `start` up to, but not including, `stop`.

```python
s = "PYTHON"
print(s[0], s[-1])
print(s[1:4], s[:3], s[3:])
print(s[::2], s[::-1])
print(repr(s[10:20]))

try:
    s[10]
except IndexError as error:
    print("IndexError:", error)

try:
    s[0] = "J"
except TypeError as error:
    print("TypeError:", error)

s = "J" + s[1:]     # build a new string instead
print(s)
```

```text
P N
YTH PYT HON
PTO NOHTYP
''
IndexError: string index out of range
TypeError: 'str' object does not support item assignment
JYTHON
```

> [!TIP]
> A slice never raises an error when out of range. A single index does.

---

## 3. Methods you must know

Every method returns a **new** value. The original string stays the same.

| Method | Purpose |
| :--- | :--- |
| `upper()`, `lower()`, `title()` | change case |
| `strip()`, `lstrip()`, `rstrip()` | remove spaces at the ends |
| `split(sep)` | string to list |
| `sep.join(list)` | list to string |
| `find(x)` | first position, or `-1` |
| `index(x)` | first position, or error |
| `count(x)` | non-overlapping occurrences |
| `replace(old, new)` | substitute all |
| `startswith(x)`, `endswith(x)` | test ends |
| `isalpha()`, `isdigit()`, `isalnum()`, `isupper()`, `isspace()` | test content |

```python
line = "  30.5 32.1   29.8  "
print(line.split())
print(line.split(" ")[:5])
print(repr(line.strip()))
print("-".join(["2026", "12", "22"]))

word = "banana"
print(word.find("na"), word.find("x"), word.count("ana"))
print(word.replace("a", "A"), word)
print("Abc123".isalnum(), "abc_1".isalnum(), "".isdigit())
print(ord("A"), ord("a"), chr(66))
```

```text
['30.5', '32.1', '29.8']
['', '', '30.5', '32.1', '']
'30.5 32.1   29.8'
2026-12-22
2 -1 1
bAnAnA banana
True False False
65 97 B
```

- `split()` with no argument splits on **any run** of whitespace and drops empty pieces.
- `split(" ")` splits on every single space, so extra spaces give empty strings.
- `"banana".count("ana")` is 1, because the two matches overlap.

---

## 4. Looping over a string

```python
text = "Hello World 2026"
vowels = digits = spaces = 0
for ch in text:
    if ch.lower() in "aeiou":
        vowels += 1
    elif ch.isdigit():
        digits += 1
    elif ch.isspace():
        spaces += 1
print(vowels, digits, spaces)
```

```text
3 4 2
```

## 5. Worked example: palindrome

A **palindrome** reads the same both ways, ignoring case and punctuation.

```python
def is_palindrome(text):
    clean = "".join(ch.lower() for ch in text if ch.isalnum())
    return clean == clean[::-1]

for t in ["Madam", "A man, a plan, a canal: Panama", "Python"]:
    print(f"{t!r} -> {is_palindrome(t)}")
```

```text
'Madam' -> True
'A man, a plan, a canal: Panama' -> True
'Python' -> False
```

## 6. Worked example: Caesar cipher

Shift every letter by $k$ places, wrapping after Z:

$$c = (p + k) \bmod 26$$

```python
def caesar(text, k):
    out = []
    for ch in text:
        if ch.isupper():
            out.append(chr((ord(ch) - ord("A") + k) % 26 + ord("A")))
        elif ch.islower():
            out.append(chr((ord(ch) - ord("a") + k) % 26 + ord("a")))
        else:
            out.append(ch)
    return "".join(out)

secret = caesar("Zebra 9!", 3)
print(secret)
print(caesar(secret, -3))
```

```text
Cheud 9!
Zebra 9!
```

---

## 7. Worked example: word and letter report

A sentence is split into words, then each word is examined.

```python
sentence = "the drone delivers the parcel to the warehouse"
words = sentence.split()
print(len(words), "words,", len(sentence), "characters")
longest = max(words, key=len)
print("longest:", longest)
print("'the' appears", words.count("the"), "times")
unique = []
for w in words:
    if w not in unique:
        unique.append(w)
print(" ".join(unique))
print(" ".join(w.capitalize() for w in unique))
print(" ".join(words[::-1]))
```

```text
8 words, 46 characters
longest: warehouse
'the' appears 3 times
the drone delivers parcel to warehouse
The Drone Delivers Parcel To Warehouse
warehouse the to parcel the delivers drone the
```

Notes on the code:

- `max(words, key=len)` compares lengths and returns the first longest word.
- `words.count` counts whole items of the list. `sentence.count("the")` would also count "the" inside a longer word.
- `[::-1]` reverses the **order of words**, not the letters.

## 8. Aligning text

Reports in the lab often need neat columns.

```python
rows = [("Rice", 1100.0), ("Maize", 1040.5)]
print("Crop".ljust(8) + "Subsidy".rjust(10))
for crop, amount in rows:
    print(f"{crop:<8}{amount:>10.2f}")
print("LAB".center(11, "-"))
print("7".zfill(3))
```

```text
Crop       Subsidy
Rice       1100.00
Maize      1040.50
----LAB----
007
```

| Method | Effect |
| :--- | :--- |
| `ljust(w)` | pad on the right |
| `rjust(w)` | pad on the left |
| `center(w, c)` | centre with fill character `c` |
| `zfill(w)` | pad with zeros on the left |

### Immutability in one picture

`s = s + "x"` does not change the old string. It builds a new one and moves the name `s` to it. Any other name that referred to the old string still sees the old text.

```python
s = "ab"
t = s
s += "c"
print(s, t)
```

```text
abc ab
```

---

## Common mistakes

- Calling `s.upper()` and expecting `s` to change. Write `s = s.upper()`.
- Using `find` as a truth value. A match at position 0 is falsy, and "not found" (`-1`) is truthy. Use `x in s`.
- Building a long string with `+=` in a loop. Collect pieces in a list and `join` once.

## Exam notes

**Memorise**

- Strings are immutable.
- `s[::-1]` reverses.
- `split` gives a list, `join` takes a list of strings.

**Likely questions**

| Question | Short answer |
| :--- | :--- |
| `"PYTHON"[1:4]`? | `YTH` |
| `find` against `index`? | `find` returns -1 when absent, `index` raises `ValueError`. |
| Why is `s[0] = "x"` an error? | Strings are immutable. |
| How do you count vowels? | Loop and test `ch.lower() in "aeiou"`. |
