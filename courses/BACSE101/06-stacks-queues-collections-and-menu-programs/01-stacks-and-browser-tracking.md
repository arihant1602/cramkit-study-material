---
title: "Stacks and Browser Tracking"
summary: "The last in first out stack, built from a Python list, applied to a browser back and forward navigation simulator."
---

# Stacks and Browser Tracking

A **stack** is a collection where the last item added is the first removed: **LIFO**, last in, first out. Think of a pile of plates.

---

## 1. Stack operations with a list

| Operation | Python | Cost |
| :--- | :--- | :--- |
| push | `s.append(x)` | constant |
| pop | `s.pop()` | constant |
| peek at top | `s[-1]` | constant |
| is empty | `not s` | constant |

```python
s = []
for x in ["A", "B", "C"]:
    s.append(x)
    print("push", x, s)
print("top", s[-1])
while s:
    print("pop", s.pop(), s)
```

```text
push A ['A']
push B ['A', 'B']
push C ['A', 'B', 'C']
top C
pop C ['A', 'B']
pop B ['A']
pop A []
```

Popping an empty list raises `IndexError`, so check first.

## 2. Worked example: balanced brackets

```python
def balanced(text):
    pairs = {")": "(", "]": "[", "}": "{"}
    stack = []
    for ch in text:
        if ch in "([{":
            stack.append(ch)
        elif ch in pairs:
            if not stack or stack.pop() != pairs[ch]:
                return False
    return not stack

for t in ["a[(b+c)*d]", "(]", "((", ""]:
    print(repr(t), balanced(t))
```

```text
'a[(b+c)*d]' True
'(]' False
'((' False
'' True
```

---

## 3. The experiment: Browser Tracking

A browser keeps two stacks.

- **Visit** a page: push the current page on the back stack, **clear** the forward stack.
- **Back:** push the current page on the forward stack, pop from the back stack.
- **Forward:** push the current page on the back stack, pop from the forward stack.

```mermaid
flowchart LR
    B["back stack"] -- "BACK pops" --> C(("current page"))
    C -- "BACK pushes old page" --> F["forward stack"]
    F -- "FORWARD pops" --> C
    C -- "FORWARD pushes old page" --> B
```

**Input:** `N`, then `N` URLs, then commands `BACK`, `FORWARD`, `VISIT url`, `EXIT`.

**Output:** current page after each operation, both stacks, a message when back or forward is not possible, and `Browser session ended` on exit.

> [!NOTE]
> The statement describes the current page as sitting on the back stack. We keep it in a separate variable `current`. The behaviour is the same and the code is clearer. The command `VISIT` is read as `VISIT url`.

### Solution

```python
class Browser:
    def __init__(self):
        self.back_stack = []
        self.forward_stack = []
        self.current = None

    def visit(self, url):
        if self.current is not None:
            self.back_stack.append(self.current)
        self.current = url
        self.forward_stack.clear()

    def back(self):
        if not self.back_stack:
            print("No page to go back to")
            return
        self.forward_stack.append(self.current)
        self.current = self.back_stack.pop()

    def forward(self):
        if not self.forward_stack:
            print("No page to go forward to")
            return
        self.back_stack.append(self.current)
        self.current = self.forward_stack.pop()

    def show(self):
        print("Current page:", self.current)
        print("Back stack:", self.back_stack,
              "| Forward stack:", self.forward_stack)


def run(initial_urls, commands):
    browser = Browser()
    for url in initial_urls:
        browser.visit(url)
        browser.show()
    for line in commands:
        parts = line.split()
        command = parts[0].upper() if parts else ""
        print(">", line)
        if command == "EXIT":
            print("Browser session ended")
            break
        elif command == "BACK":
            browser.back()
        elif command == "FORWARD":
            browser.forward()
        elif command == "VISIT" and len(parts) == 2:
            browser.visit(parts[1])
        else:
            print("Invalid command")
        browser.show()


run(["a.com", "b.com", "c.com"],
    ["BACK", "BACK", "BACK", "FORWARD", "VISIT d.com", "FORWARD", "EXIT"])
```

```text
Current page: a.com
Back stack: [] | Forward stack: []
Current page: b.com
Back stack: ['a.com'] | Forward stack: []
Current page: c.com
Back stack: ['a.com', 'b.com'] | Forward stack: []
> BACK
Current page: b.com
Back stack: ['a.com'] | Forward stack: ['c.com']
> BACK
Current page: a.com
Back stack: [] | Forward stack: ['c.com', 'b.com']
> BACK
No page to go back to
Current page: a.com
Back stack: [] | Forward stack: ['c.com', 'b.com']
> FORWARD
Current page: b.com
Back stack: ['a.com'] | Forward stack: ['c.com']
> VISIT d.com
Current page: d.com
Back stack: ['a.com', 'b.com'] | Forward stack: []
> FORWARD
No page to go forward to
Current page: d.com
Back stack: ['a.com', 'b.com'] | Forward stack: []
> EXIT
Browser session ended
```

Lab version:

```python
# not runnable: needs run() above and a keyboard
urls = [input().strip() for _ in range(int(input()))]

def typed():
    while True:
        yield input().strip()

run(urls, typed())
```

### Line by line idea

| Code | What it does |
| :--- | :--- |
| `class Browser` | groups the data (two stacks, current page) with the actions |
| `__init__` | runs when the object is created |
| `self` | the particular browser being used |
| `forward_stack.clear()` | a new visit destroys forward history |
| `if not self.back_stack` | guards against popping an empty stack |
| `line.split()` | separates `VISIT` from the URL |

### Classes in one minute

A **class** is a template. An **object** is one instance of it. Functions inside a class are **methods**.

### Edge cases

- `BACK` on the first page, or `FORWARD` with no history: a message, nothing changes.
- `VISIT` after going back: forward history is lost.
- `N = 0`: current page is `None` until a `VISIT`.
- Unknown command or missing URL: `Invalid command`.
- Commands are accepted in any case.

## 4. Second worked example: undo and redo

The same two stack pattern runs an editor.

```python
text, undo, redo = "", [], []
for action, arg in [("type", "Hi"), ("type", " there"), ("undo", None), ("redo", None)]:
    if action == "type":
        undo.append(text)
        text += arg
        redo.clear()
    elif action == "undo" and undo:
        redo.append(text)
        text = undo.pop()
    elif action == "redo" and redo:
        undo.append(text)
        text = redo.pop()
    print(action, repr(text))
```

```text
type 'Hi'
type 'Hi there'
undo 'Hi'
redo 'Hi there'
```

## 5. State table for a short session

| Action | Back stack | Current | Forward stack |
| :--- | :--- | :--- | :--- |
| visit A | empty | A | empty |
| visit B | A | B | empty |
| visit C | A, B | C | empty |
| back | A | B | C |
| back | empty | A | C, B |
| forward | A | B | C |
| visit D | A, B | D | empty |

Stacks are written bottom first, so the rightmost item is the next to be popped.

**Invariant:** reading the back stack, then the current page, then the forward stack from top to bottom always gives the history in order. This is a good thing to state in a viva.

---

## Common mistakes

- Using `pop(0)`, which takes from the bottom.
- Forgetting to clear the forward stack on a visit.
- Popping before checking for empty.

## Exam notes

**Memorise**

- LIFO. `append` to push, `pop` to pop.
- Visit clears forward history.

**Likely questions**

| Question | Short answer |
| :--- | :--- |
| Applications of stacks? | Function calls, undo, browser history, bracket matching. |
| Why two stacks? | One holds where you came from, the other where you can return to. |
| What happens to forward history on a new visit? | It is cleared. |
