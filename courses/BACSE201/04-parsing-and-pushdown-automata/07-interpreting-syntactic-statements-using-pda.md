---
title: "Interpreting Syntactic Statements Using PDA"
summary: "Using a stack machine to check nesting, if-else and block structure, to follow expression derivations and to translate and evaluate expressions."
---

# Interpreting Syntactic Statements Using PDA

Programming languages are full of **nested** structure: brackets, blocks, if-else, expressions. A PDA checks them because a stack matches the most recently opened item first.

---

## 1. Worked Example 1: Three Kinds of Brackets

One state `q`: push every opening bracket, pop on the matching closing bracket, and accept (move to `f`) when only $Z_0$ remains.

```python
def check(src):
    pairs = {")": "(", "]": "[", "}": "{"}
    stack = []
    for pos, c in enumerate(src):
        if c in "([{":
            stack.append(c)
        elif c in pairs:
            if not stack or stack.pop() != pairs[c]:
                return f"mismatch at {pos}"
    return "balanced" if not stack else f"unclosed {stack}"

for s in ["a[i] = f(x, (y));", "while (x) { y[0] = 1; }", "{ ( ] }", "( ("]:
    print(repr(s), "->", check(s))
```

```text
'a[i] = f(x, (y));' -> balanced
'while (x) { y[0] = 1; }' -> balanced
'{ ( ] }' -> mismatch at 4
'( (' -> unclosed ['(', '(']
```

Formal trace on `{[()]}`:

| Step | State | Unread input | Stack (top on left) |
| :---: | :---: | :---: | :---: |
| 0 | q | {[()]} | Z0 |
| 1 | q | [()]} | { Z0 |
| 2 | q | ()]} | [ { Z0 |
| 3 | q | )]} | ( [ { Z0 |
| 4 | q | ]} | [ { Z0 |
| 5 | q | } | { Z0 |
| 6 | q | ε | Z0 |
| 7 | f | ε | Z0 |

---

## 2. Worked Example 2: if, else and Blocks

Tokens: `i` = if with condition, `e` = else, `s` = simple statement.

```text
P -> S P | ε
S -> i S E | { P } | s
E -> e S | ε
```

Build the PDA with one state, using **expand** (replace a variable by a body) and **match** (pop a terminal equal to the input). Accept by empty stack, starting with `P`.

| Token string | Statement | Verdict |
| :---: | :---: | :---: |
| `isess` | if (c) s; else s; s; | accept |
| `i{ss}es` | if (c) { s; s; } else s; | accept |
| `es` | else s; with no if | reject |
| `{is` | missing closing brace | reject |
| `iisess` | nested if with one else | accept |

The verdicts came from simulating the PDA; it also agreed with the grammar on every token string up to length 5.

> [!NOTE]
> `iisess` is accepted in more than one way, since the `else` may bind to either `if`. A PDA used as a recogniser only says yes or no. A real parser fixes the choice (nearest `if`).

---

## 3. Worked Example 3: Following a Derivation

The expand and match PDA for a grammar traces a leftmost derivation. For $S \to aSb \mid ab$ (think `begin` and `end` for `a` and `b`):

| Step | State | Unread input | Stack (top on left) |
| :---: | :---: | :---: | :---: |
| 0 | q | aaabbb | S |
| 1 | q | aaabbb | a S b |
| 2 | q | aabbb | S b |
| 3 | q | aabbb | a S b b |
| 4 | q | abbb | S b b |
| 5 | q | abbb | a b b b |
| 6 | q | bbb | b b b |
| 7 | q | bb | b b |
| 8 | q | b | b |
| 9 | q | ε | ε |

At each step the stack shows **what the program still has to contain**.

---

## 4. Worked Example 4: Infix to Postfix (a Translating PDA)

A PDA with output translates as it parses. The stack holds operators waiting for their right operand.

```python
def to_postfix(tokens):
    priority = {"+": 1, "-": 1, "*": 2, "/": 2}
    stack, out = [], []
    for t in tokens:
        if t == "(":
            stack.append(t)
        elif t == ")":
            while stack[-1] != "(":
                out.append(stack.pop())
            stack.pop()
        elif t in priority:
            while stack and stack[-1] != "(" and priority[stack[-1]] >= priority[t]:
                out.append(stack.pop())
            stack.append(t)
        else:
            out.append(t)
    return out + stack[::-1]

def evaluate(postfix):
    stack = []
    for t in postfix:
        if t in "+-*/":
            b, a = stack.pop(), stack.pop()
            stack.append({"+": a + b, "-": a - b, "*": a * b, "/": a / b}[t])
        else:
            stack.append(int(t))
    return stack[0]

for text in ["2 + 3 * 4", "( 2 + 3 ) * 4", "9 - 4 - 2"]:
    p = to_postfix(text.split())
    print(f"{text:15} {' '.join(p):12} = {evaluate(p)}")
```

```text
2 + 3 * 4       2 3 4 * +    = 14
( 2 + 3 ) * 4   2 3 + 4 *    = 20
9 - 4 - 2       9 4 - 2 -    = 3
```

- The `>=` test makes operators of equal priority **left associative**.
- Evaluation of postfix needs only a stack.

---

## 5. What a PDA Cannot Check

| Requirement | Context free? | Checked by |
| :--- | :---: | :--- |
| brackets and blocks nest correctly | yes | parser |
| variable declared before use ($\{wcw\}$) | **no** | semantic analysis |
| number of arguments matches parameters ($a^nb^mc^nd^m$) | **no** | semantic analysis |

So a compiler uses the parser for structure and a **symbol table** for context conditions.

---

## 6. Common Mistakes

- Using one counter for several bracket types: `( ]` would pass.
- Forgetting the final empty stack check.
- Popping from an empty stack without testing.
- Expecting a CFG to enforce declarations.

---

## Exam notes

**Memorise**

- Push on opening, pop on closing, accept when only $Z_0$ is left.
- Expand and match moves.

**Likely questions**

1. Why can a finite automaton not check nesting?
   - The depth is unbounded.
2. What does the stack of an expand and match PDA hold?
   - The unmatched suffix of the leftmost sentential form.
3. Convert `a + b * c - d` to postfix.
   - `a b c * + d -`.
