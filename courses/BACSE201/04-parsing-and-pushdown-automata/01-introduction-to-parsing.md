---
title: "Introduction to Parsing"
summary: "What a parser does, top down and bottom up strategies, handles, the families of parsers and a complete recursive descent parser."
---

# Introduction to Parsing

**Parsing** (syntax analysis) takes a string of tokens and a grammar, and either builds a **parse tree** or reports a syntax error.

```mermaid
flowchart LR
    L["Lexical analyser"] -->|"tokens"| P["Parser"]
    P -->|"parse tree"| S["Semantic analysis"]
```

---

## 1. Two Directions

| Point | Top down | Bottom up |
| :--- | :--- | :--- |
| Builds the tree | from the root to the leaves | from the leaves to the root |
| Derivation traced | leftmost | rightmost, in reverse |
| Main action | **predict** a production | **shift** and **reduce** |
| Examples | recursive descent, LL(1) | LR(0), SLR(1), LALR(1), LR(1) |
| Left recursion | not allowed | fine |
| Power | smaller class | larger class |

### Name decoding

- **LL(1):** scan **L**eft to right, **L**eftmost derivation, **1** symbol of lookahead.
- **SLR(1):** **S**imple **L**eft to right, **R**ightmost derivation in reverse, 1 lookahead.

```mermaid
flowchart TD
    P["Parsers"] --> T["Top down"]
    P --> B["Bottom up"]
    T --> RD["Recursive descent with backtracking"]
    T --> PR["Predictive LL(1)"]
    B --> LR["LR family: LR(0), SLR, LALR, LR(1)"]
    B --> OP["Operator precedence"]
```

---

## 2. Worked Example 1: Same String, Two Directions

Grammar: $S \to aABe$, $A \to Abc \mid b$, $B \to d$. String `abbcde`.

**Top down** (leftmost derivation):

$$S \Rightarrow aABe \Rightarrow aAbcBe \Rightarrow abbcBe \Rightarrow abbcde$$

**Bottom up** (reductions):

| Current string | Handle | Reduce by |
| :--- | :--- | :--- |
| `abbcde` | `b` (position 2) | $A \to b$ |
| `aAbcde` | `Abc` | $A \to Abc$ |
| `aAde` | `d` | $B \to d$ |
| `aABe` | `aABe` | $S \to aABe$ |
| `S` | | done |

Read upwards, the reductions are the **rightmost** derivation $S \Rightarrow aABe \Rightarrow aAde \Rightarrow aAbcde \Rightarrow abbcde$.

---

## 3. Handles

A **handle** is a substring that matches a production body **and** whose reduction is one step of a reverse rightmost derivation.

In `aAbcde` the second `b` also matches $A \to b$, but reducing it gives `aAAcde`, which can never reach $S$. So it is not a handle.

In an unambiguous grammar every right sentential form has exactly one handle.

---

## 4. Shift Reduce Parsing

Uses a stack and four actions.

| Action | Meaning |
| :--- | :--- |
| shift | push the next input token |
| reduce | replace a handle on top of the stack by the left side |
| accept | start symbol on the stack, input used up |
| error | no action possible |

**Conflicts:** shift/reduce and reduce/reduce. The SLR method decides using states and FOLLOW sets.

---

## 5. Worked Example 2: Recursive Descent

One function per variable. The grammar is the expression grammar with left recursion removed; the loops play the part of $E'$ and $T'$, and keep left associativity.

```python
def parse(tokens):
    tokens = tokens + ["$"]
    pos = 0

    def match(t):
        nonlocal pos
        if tokens[pos] != t:
            raise SyntaxError(f"expected {t}, got {tokens[pos]} at {pos}")
        pos += 1

    def E():
        node = T()
        while tokens[pos] == "+":
            match("+")
            node = ("+", node, T())
        return node

    def T():
        node = F()
        while tokens[pos] == "*":
            match("*")
            node = ("*", node, F())
        return node

    def F():
        if tokens[pos] == "(":
            match("(")
            node = E()
            match(")")
            return node
        name = tokens[pos]
        match("id")
        return name

    tree = E()
    match("$")
    return tree

for text in ["id + id * id", "( id + id ) * id", "id + * id"]:
    try:
        print(text, "=>", parse(text.split()))
    except SyntaxError as err:
        print(text, "=> error:", err)
```

```text
id + id * id => ('+', 'id', ('*', 'id', 'id'))
( id + id ) * id => ('*', ('+', 'id', 'id'), 'id')
id + * id => error: expected id, got * at 2
```

---

## 6. What a Good Parser Should Do

- Report errors at the **earliest** point (LL and LR parsers have the **viable prefix property**).
- Recover and continue: **panic mode** skips tokens to a synchronising token such as `;`.
- Run in linear time. General methods such as CYK need $O(n^3)$, so compilers use restricted grammar classes.

---

## 7. Common Mistakes

- Saying bottom up uses the leftmost derivation. It is rightmost in reverse.
- Reducing any matching substring instead of the handle.
- Writing recursive descent from a left recursive grammar: infinite recursion.
- Forgetting to check for end of input after parsing the start symbol.

---

## Exam notes

**Memorise**

- The two directions and their derivations.
- Meaning of LL(1), SLR(1), handle, shift, reduce.

**Likely questions**

1. Difference between parse tree and derivation?
   - A derivation is a sequence of steps; the tree forgets the order.
2. Which is more powerful, LL(1) or SLR(1)?
   - Neither contains the other in all cases, but LR(1) includes every LL(1) grammar, and SLR handles many common grammars (such as left recursive ones) that LL(1) cannot.
3. What is panic mode recovery?
   - Discard input until a synchronising token is found.
