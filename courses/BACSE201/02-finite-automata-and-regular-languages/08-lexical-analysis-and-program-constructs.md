---
title: "Lexical Analysis and Program Constructs"
summary: "How a scanner turns characters into tokens using regular expressions and finite automata, with patterns for identifiers, numbers, operators, comments and statements."
---

# Lexical Analysis and Program Constructs

The **lexical analyser** (scanner) is the first phase of a compiler. It reads characters and produces **tokens** for the parser.

```mermaid
flowchart LR
    S["Source characters"] --> L["Lexical analyser"]
    L -->|"tokens"| P["Parser"]
    P -->|"next token request"| L
    L --> T["Symbol table"]
```

---

## 1. Token, Pattern, Lexeme

| Term | Meaning | Example |
| :--- | :--- | :--- |
| Token | category | `ID`, `NUM`, `IF`, `RELOP` |
| Pattern | rule for the category | letter (letter or digit)* |
| Lexeme | the actual characters | `count`, `42`, `<=` |

The scanner also removes white space and comments and tracks line numbers.

---

## 2. Regular Definitions

```text
letter     = [A-Za-z_]
digit      = [0-9]
id         = letter (letter | digit)*
digits     = digit digit*
num        = digits (. digits)? ([Ee] [+-]? digits)?
relop      = < | <= | <> | = | > | >=
ws         = (blank | tab | newline)+
```

---

## 3. Transition Diagrams

### Identifiers

```mermaid
stateDiagram-v2
    direction LR
    [*] --> s0
    s0 --> s1 : letter
    s1 --> s1 : letter, digit
    s1 --> [*]
```

| State | letter | digit | other |
| :--- | :---: | :---: | :---: |
| → s0 | s1 | error | error |
| * s1 | s1 | s1 | stop |

### Unsigned numbers

```mermaid
stateDiagram-v2
    direction LR
    [*] --> n0
    n0 --> n1 : digit
    n1 --> n1 : digit
    n1 --> n2 : point
    n2 --> n3 : digit
    n3 --> n3 : digit
    n1 --> n4 : E
    n3 --> n4 : E
    n4 --> n5 : sign
    n4 --> n6 : digit
    n5 --> n6 : digit
    n6 --> n6 : digit
    n1 --> [*]
    n3 --> [*]
    n6 --> [*]
```

| State | digit | point | E | sign |
| :--- | :---: | :---: | :---: | :---: |
| → n0 | n1 | | | |
| * n1 | n1 | n2 | n4 | |
| n2 | n3 | | | |
| * n3 | n3 | | n4 | |
| n4 | n6 | | | n5 |
| n5 | n6 | | | |
| * n6 | n6 | | | |

Blank entries mean stop.

### Relational operators

| State | `<` | `=` | `>` |
| :--- | :---: | :---: | :---: |
| → r0 | r1 | r4 | r5 |
| * r1 (`<`) | | r2 | r3 |
| * r2 (`<=`) | | | |
| * r3 (`<>`) | | | |
| * r4 (`=`) | | | |
| * r5 (`>`) | | r6 | |
| * r6 (`>=`) | | | |

---

## 4. Two Disambiguation Rules

1. **Longest match** (maximal munch): read as far as possible. `<=` is one token, not `<` then `=`. `iffy` is an identifier, not `if` then `fy`.
2. **Priority:** if two patterns match the same longest lexeme, the rule listed first wins. So keywords are listed before `id`.

When the automaton gets stuck, it goes back to the **last accepting position** (retraction).

---

## 5. How a Scanner Generator Works

1. Write a regular expression for each token.
2. Convert each to an NFA (Thompson).
3. Join them with ε-moves from one new start state.
4. Convert to a DFA (subset construction) and minimise, keeping states of different tokens separate.
5. Drive the DFA over the input with longest match.

LEX does exactly this.

---

## 6. Worked Example 1: A Scanner in Python

```python
import re

RULES = [
    ("COMMENT", r"/\*([^*]|\*+[^*/])*\*+/"),
    ("WS",      r"\s+"),
    ("IF",      r"if(?![A-Za-z0-9_])"),
    ("ELSE",    r"else(?![A-Za-z0-9_])"),
    ("NUM",     r"\d+(\.\d+)?([Ee][+-]?\d+)?"),
    ("ID",      r"[A-Za-z_]\w*"),
    ("RELOP",   r"<=|>=|<>|<|>|=="),
    ("ASSIGN",  r"="),
    ("OP",      r"[+\-*/]"),
    ("PUNCT",   r"[();{}]"),
]

def scan(src):
    pos = 0
    while pos < len(src):
        for name, pattern in RULES:
            m = re.compile(pattern).match(src, pos)
            if m:
                if name not in ("WS", "COMMENT"):
                    yield name, m.group()
                pos = m.end()
                break
        else:
            raise SyntaxError(f"bad character {src[pos]!r} at {pos}")

code = "if (iffy <= 2.5e3) x = x + 1; /* step ** */ else y = 0;"
for token in scan(code):
    print(token)
```

```text
('IF', 'if')
('PUNCT', '(')
('ID', 'iffy')
('RELOP', '<=')
('NUM', '2.5e3')
('PUNCT', ')')
('ID', 'x')
('ASSIGN', '=')
('ID', 'x')
('OP', '+')
('NUM', '1')
('PUNCT', ';')
('ELSE', 'else')
('ID', 'y')
('ASSIGN', '=')
('NUM', '0')
('PUNCT', ';')
```

`re` tries alternatives in order, so longer operators such as `<=` are written before `<`.

---

## 7. Program Constructs as Regular Expressions

Here `L` = letter, `D` = digit, `I` = `L(L+D)*`.

| Construct | Regular expression |
| :--- | :--- |
| Integer constant | `D D*` |
| Declaration `int a, b;` | `int I (, I)* ;` |
| Simple assignment | `I = (I + D D*) ((+ \| - \| * \| /) (I + D D*))* ;` |
| Line comment | `// [^\n]*` |
| Block comment | `/\*([^*]\|\*+[^*/])*\*+/` |
| String literal | `"([^"\\\n]\|\\.)*"` |
| Character constant | `'([^'\\\n]\|\\.)'` |

### Worked Example 2: The Block Comment

| Piece | Meaning |
| :--- | :--- |
| `/\*` | opening |
| `[^*]` | any non-star character |
| `\*+[^*/]` | a run of stars not followed by `/` |
| `\*+/` | the closing run of stars and the slash |

The naive `/\*.*\*/` is wrong: it runs from the first opening to the **last** closing in the line.

### Worked Example 3: Where Regular Expressions Stop

| Construct | Regular? | Why |
| :--- | :---: | :--- |
| identifiers, numbers, comments | yes | no counting |
| flat `if ( id relop id ) id = id ;` | yes | fixed shape |
| nested parentheses | **no** | must count without limit |
| nested `if` inside `if` with braces | **no** | matching braces |

This is why compilers use a **scanner for regular parts** and a **parser (context free grammar) for nested parts**.

---

## 8. Common Mistakes

- Putting `ID` before keywords.
- Forgetting longest match, so `<=` splits.
- Using a greedy `.*` for comments or strings.
- Expecting the scanner to report a missing bracket. That is the parser's job.

---

## Exam notes

**Memorise**

- Token, pattern, lexeme.
- Longest match and first rule priority.
- Scanner pipeline: RE, NFA, DFA, minimal DFA.

**Likely questions**

1. Count the tokens in `count = count + 1;`
   - Six: `count`, `=`, `count`, `+`, `1`, `;`.
2. Why separate lexical analysis from parsing?
   - Simpler design, faster scanning, cleaner grammar.
3. RE for an identifier that must not end in `_`?
   - `L ((L + D)* (A + D))?` where `A` is a letter other than `_`, and `L` includes `_`.
4. What is a lexical error?
   - Input no pattern matches, such as a stray `@` in C.
