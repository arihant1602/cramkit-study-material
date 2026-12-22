---
title: "Regular Expressions and the Username Validator"
summary: "Pattern syntax and the re module, applied to validating leaderboard usernames in an online game."
---

# Regular Expressions and the Username Validator

A **regular expression** (regex) is a small pattern language that describes a set of strings. Python provides it in the `re` module.

---

## 1. Pattern syntax

| Pattern | Matches |
| :---: | :--- |
| `abc` | the literal characters |
| `.` | any character except newline |
| `[abc]` | one of a, b, c |
| `[a-z]` | one character in the range |
| `[^0-9]` | one character **not** in the set |
| `\d` | a digit |
| `\w` | letter, digit or underscore (Unicode by default) |
| `\s` | whitespace |
| `^`, `$` | start, end of string |
| `*` | 0 or more of the previous item |
| `+` | 1 or more |
| `?` | 0 or 1 |
| `{n}`, `{m,n}` | exactly n, between m and n |
| `a\|b` | a or b |
| `( )` | group |

Always write patterns as raw strings: `r"\d+"`.

## 2. Functions in re

| Function | Looks for | Returns |
| :--- | :--- | :--- |
| `re.match` | match at the **start** | match object or `None` |
| `re.search` | match **anywhere** | match object or `None` |
| `re.fullmatch` | the **whole** string | match object or `None` |
| `re.findall` | every match | list |
| `re.sub` | replace matches | new string |
| `re.split` | split at matches | list |

```python
import re

text = "Order A12 costs 450, order B7 costs 90"
print(re.findall(r"\d+", text))
print(re.findall(r"[A-Z]\d+", text))
print(re.match(r"\d+", text))
print(re.search(r"\d+", text).group())
print(re.sub(r"\d", "#", "room 204"))
print(re.split(r"[,;]\s*", "a, b;c,  d"))

m = re.search(r"(\d{2}):(\d{2})", "at 09:45 today")
print(m.group(0), m.group(1), m.group(2), m.start())
```

```text
['12', '450', '7', '90']
['A12', 'B7']
None
12
room ###
['a', 'b', 'c', 'd']
09:45 09 45 3
```

---

## 3. The experiment: Gaming Leaderboard Username Validator

**Rules**

- Must start with a letter (A to Z or a to z).
- Only letters, numbers and underscore.
- Cannot start with a number.
- No other symbols or spaces.
- Length from 5 to 15 characters.

**Input:** one string. **Output:** `valid username` or `Invalid Name`.

### Building the pattern

| Piece | Meaning | Rule covered |
| :--- | :--- | :--- |
| `[A-Za-z]` | one letter | starts with a letter, so not a digit |
| `[A-Za-z0-9_]` | allowed characters | no other symbols or spaces |
| `{4,14}` | 4 to 14 more | total length $1+4 = 5$ to $1+14 = 15$ |

```mermaid
flowchart LR
    S(("start")) --> L["one letter"]
    L --> R["4 to 14 of letter, digit, underscore"]
    R --> E(("end"))
```

### Solution

```python
import re

PATTERN = re.compile(r"[A-Za-z][A-Za-z0-9_]{4,14}")


def validate(username):
    if PATTERN.fullmatch(username):
        return "valid username"
    return "Invalid Name"


for name in ["Player_01", "abc12", "A23456789012345", "abcd",
             "A234567890123456", "1player", "_player", "play er",
             "hero!", "Player_01\n", ""]:
    print(f"{name!r:20} {validate(name)}")
```

```text
'Player_01'          valid username
'abc12'              valid username
'A23456789012345'    valid username
'abcd'               Invalid Name
'A234567890123456'   Invalid Name
'1player'            Invalid Name
'_player'            Invalid Name
'play er'            Invalid Name
'hero!'              Invalid Name
'Player_01\n'        Invalid Name
''                   Invalid Name
```

Lab version:

```python
# not runnable: needs validate() above and a keyboard
print(validate(input()))
```

### Line by line idea

| Code | What it does |
| :--- | :--- |
| `import re` | loads the regex module |
| `re.compile(...)` | builds the pattern once, to reuse it |
| `fullmatch` | the whole username must match, not just part |
| `if PATTERN.fullmatch(...)` | a match object is truthy, `None` is falsy |

### Edge cases

- Lengths 5 and 15 are accepted, 4 and 16 rejected.
- A leading underscore is rejected: it is allowed **inside**, not as the first character.
- A space anywhere, including at the end, is rejected. Do **not** call `strip()` first unless your lab says so.
- An empty string is rejected.

> [!WARNING]
> `re.match(r"^...$", name)` accepts a name with one trailing newline, because `$` also matches just before a final newline. `fullmatch` does not. Also avoid `\w` here: in Python it matches letters from other alphabets, such as `é`.

```python
import re
p = r"^[A-Za-z][A-Za-z0-9_]{4,14}$"
print(bool(re.match(p, "Player\n")), bool(re.fullmatch(p, "Player\n")))
print(bool(re.fullmatch(r"\w{5,15}", "héros")))
```

```text
True False
True
```

### The same check without regex

Useful to show what the pattern does.

```python
import string

def validate_plain(name):
    allowed = string.ascii_letters + string.digits + "_"
    if not 5 <= len(name) <= 15:
        return "Invalid Name"
    if name[0] not in string.ascii_letters:
        return "Invalid Name"
    for ch in name:
        if ch not in allowed:
            return "Invalid Name"
    return "valid username"

for n in ["Player_01", "1player", "abc"]:
    print(n, "->", validate_plain(n))
```

```text
Player_01 -> valid username
1player -> Invalid Name
abc -> Invalid Name
```

---

## 4. Second worked example: email and phone checks

These are simplified teaching patterns, not full standards.

```python
import re

email = re.compile(r"[\w.+-]+@[\w-]+(\.[\w-]+)+")
phone = re.compile(r"[6-9]\d{9}")

for s in ["student@example.com", "bad@site", "a.b+c@uni.ac.in"]:
    print(s, bool(email.fullmatch(s)))
for s in ["9876543210", "12345", "5876543210"]:
    print(s, bool(phone.fullmatch(s)))
```

```text
student@example.com True
bad@site False
a.b+c@uni.ac.in True
9876543210 True
12345 False
5876543210 False
```

## 5. How matching works

Read the pattern left to right, consuming characters of the text.

| Text | Step that fails | Result |
| :--- | :--- | :--- |
| `Ravi_7` | none: `R` is the first letter, `avi_7` is 5 more | valid |
| `7Ravi` | first set needs a letter, sees `7` | invalid |
| `Ra vi7` | the space is in neither set | invalid |
| `Ravi` | only 3 characters after `R`, at least 4 needed | invalid |

Quantifiers are **greedy**: they take as much as they can, then give back if the rest of the pattern needs it. Adding `?` makes them **lazy**.

```python
import re
tag = "<a><b>"
print(re.findall(r"<.+>", tag))
print(re.findall(r"<.+?>", tag))
```

```text
['<a><b>']
['<a>', '<b>']
```

### Groups with names

```python
import re
m = re.fullmatch(r"(?P<user>[A-Za-z]\w*)#(?P<tag>\d{4})", "Nova#0420")
print(m.group("user"), m.group("tag"))
print(m.groupdict())
```

```text
Nova 0420
{'user': 'Nova', 'tag': '0420'}
```

---

## Common mistakes

- Using `search` for validation, which accepts `"!!hello!!"` for a letters pattern.
- Writing `{5,15}` after the first letter, which allows 16 characters.
- Writing `[A-z]`, which also includes `[ \ ] ^ _` and the backquote.
- Putting a space inside braces: `{4, 14}` is read as literal text.

## Exam notes

**Memorise**

- Username pattern: `[A-Za-z][A-Za-z0-9_]{4,14}` with `fullmatch`.
- `*` 0 or more, `+` 1 or more, `?` 0 or 1.
- `match` start, `search` anywhere, `fullmatch` whole.

**Likely questions**

| Question | Short answer |
| :--- | :--- |
| `match` against `search`? | `match` only at the start, `search` anywhere. |
| What does `\d{3}-\d{4}` match? | Three digits, hyphen, four digits. |
| Why raw strings? | So backslashes reach the regex engine unchanged. |
| What does `[^aeiou]` match? | Any one character that is not a lowercase vowel. |
