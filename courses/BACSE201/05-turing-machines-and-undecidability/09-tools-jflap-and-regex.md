---
title: "Tools JFLAP and REGEX"
summary: "Using JFLAP to build and test automata and grammars, and using regular expressions with grep and Python, with real output."
---

# Tools: JFLAP and REGEX

---

## 1. JFLAP

**JFLAP** (Java Formal Languages and Automata Package) is a graphical teaching tool from Susan Rodger's group at Duke University. It runs on Java.

> [!WARNING]
> JFLAP was not run while writing these notes. Menu names below are from general knowledge and can differ a little between versions.

### What it covers

| Area | Things you can do |
| :--- | :--- |
| Finite automaton | build, test strings, convert NFA to DFA, minimise, convert to RE or grammar |
| Mealy and Moore machines | build and trace output |
| Pushdown automaton | build, trace with stack shown |
| Turing machine | single and multitape, building blocks |
| Grammar | brute force parsing, LL(1) and SLR tables, CYK, transformations to CNF |
| Regular expression | convert to NFA |
| Pumping lemma | play the adversary game for regular and context free languages |

### Building a DFA (strings ending in 01)

1. Choose **Finite Automaton**.
2. Use the state tool to place `q0`, `q1`, `q2`.
3. Right click a state to mark it **Initial** or **Final**.
4. Use the transition tool to drag between states and type the symbol.
5. **Input** then **Step with Closure** traces one string; **Multiple Run** tests many.
6. **Test** then **Highlight Nondeterminism** checks that it is a DFA.

Expected results for this machine:

| Input | Result |
| :--- | :--- |
| `01` | Accept |
| `1101` | Accept |
| `0110` | Reject |

### Conversions

- **Convert** then **Convert to DFA**, then **Minimize DFA**.
- **Convert** then **Convert FA to RE** performs state elimination step by step.

### JFLAP notation

- In regular expressions union is `+`, star is `*`, and `!` stands for the empty string.
- The empty string is shown as λ by default (ε can be chosen in preferences).

---

## 2. REGEX in Practice

### Syntax summary (extended regular expressions)

| Pattern | Matches |
| :--- | :--- |
| `.` | any one character |
| `[abc]`, `[a-z]`, `[^0-9]` | a set, a range, a negated set |
| `*`, `+`, `?` | zero or more, one or more, optional |
| `{m,n}` | between m and n repetitions |
| `\|` | alternation |
| `( )` | grouping |
| `^`, `$` | start and end of line |

### Worked Example 1: grep

Test file `words.txt`:

```text
cat
caat
ct
x1 = 42
9lives
colour
color
user_id
0101
```

Commands and real output:

```text
$ grep -nE '^ca*t$' words.txt
1:cat
2:caat
3:ct
$ grep -nE '^ca+t$' words.txt
1:cat
2:caat
$ grep -nE 'colou?r' words.txt
6:colour
7:color
$ grep -nE '^[A-Za-z_][A-Za-z0-9_]*$' words.txt
1:cat
2:caat
3:ct
6:colour
7:color
8:user_id
$ grep -nE '^(01){2}$' words.txt
9:0101
```

- `-E` selects extended syntax, `-n` shows line numbers.
- Without `^` and `$`, grep finds a match **anywhere** in the line.

### Worked Example 2: Python re

```python
import re

log = "user=ana id=42 ip=10.0.0.7; user=raj id=7 ip=192.168.1.20"
print(re.findall(r"user=(\w+)", log))
print(re.findall(r"\b(?:\d{1,3}\.){3}\d{1,3}\b", log))
print(re.sub(r"id=\d+", "id=?", log))
print(re.search(r"id=(?P<num>\d+)", log).group("num"))
print(re.findall(r"<.*>", "<a><b>"), re.findall(r"<.*?>", "<a><b>"))
```

```text
['ana', 'raj']
['10.0.0.7', '192.168.1.20']
user=ana id=? ip=10.0.0.7; user=raj id=? ip=192.168.1.20
42
['<a><b>'] ['<a>', '<b>']
```

The last line shows **greedy** `.*` against **lazy** `.*?`.

### Worked Example 3: A Pattern From a Language

Binary strings with an even number of 0s. Textbook form $1^*(01^*01^*)^*$; tool form `^1*(01*01*)*$`.

```python
import re
from itertools import product

pattern = re.compile(r"1*(01*01*)*")
count = wrong = 0
for n in range(9):
    for t in product("01", repeat=n):
        w = "".join(t)
        count += 1
        wrong += bool(pattern.fullmatch(w)) != (w.count("0") % 2 == 0)
print("tested", count, "wrong", wrong)
```

```text
tested 511 wrong 0
```

---

## 3. Textbook and Tool Notation

| Meaning | Textbook | JFLAP | grep -E and Python |
| :--- | :---: | :---: | :---: |
| union | $r + s$ | `r+s` | `r\|s` |
| one or more | $rr^*$ | `rr*` | `r+` |
| empty string | $\varepsilon$ | `!` | empty branch or `?` |

---

## 4. Common Mistakes

- Typing `+` for union in grep, or `|` in JFLAP.
- Forgetting anchors when the **whole** string must match.
- Not escaping `.`, `*` or `(` when meant literally.
- Using greedy quantifiers to match bracketed text.

---

## Exam notes

**Memorise**

- What JFLAP can simulate and convert.
- Differences between textbook and tool notation.

**Likely questions**

1. Regex for a 10 digit number not starting with 0?
   - `^[1-9][0-9]{9}$`.
2. What does `colou?r` match?
   - `color` and `colour`.
3. Which JFLAP option traces input?
   - Step with closure (or fast run).
4. Are tool regexes always regular?
   - No. Backreferences go beyond regular languages.
