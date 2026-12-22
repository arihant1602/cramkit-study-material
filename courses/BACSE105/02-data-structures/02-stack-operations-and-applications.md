**Up:** [[BACSE105(DSA)/Syllabus|BACSE105(DSA)]]

# Stack operations and applications: Infix to Postfix, Postfix evaluation

## Introduction to Stacks
A **Stack** is a linear data structure that operates on a strict **Last-In-First-Out (LIFO)** principle. The last element added to the stack will be the first one to be removed. 

Think of a stack of plates in a cafeteria: you can only add a plate to the top, and you can only take a plate off the top.

---

## 1. Core Stack Operations

A stack typically maintains a pointer or index called `Top`, which keeps track of the uppermost element. 

### Push (Insertion)
Adds an element to the top of the stack.
- Check if the stack is full (Overflow).
- If not, increment `Top` and add the element.
- **Time Complexity:** $O(1)$

### Pop (Deletion)
Removes the top element from the stack.
- Check if the stack is empty (Underflow).
- If not, retrieve the element at `Top` and decrement `Top`.
- **Time Complexity:** $O(1)$

### Peek / Top
Returns the value of the top element without removing it.
- **Time Complexity:** $O(1)$

### IsEmpty
Checks if the stack has no elements (`Top == -1`).
- **Time Complexity:** $O(1)$

### C Implementation of Stack

```c
#include <stdio.h>
#include <stdlib.h>
#define MAX 100

int stack[MAX];
int top = -1;

void push(int value) {
    if (top == MAX - 1) {
        printf("Stack Overflow\n");
    } else {
        stack[++top] = value;
    }
}

int pop() {
    if (top == -1) {
        printf("Stack Underflow\n");
        return -1;
    } else {
        return stack[top--];
    }
}

int peek() {
    if (top == -1) {
        printf("Stack is Empty\n");
        return -1;
    } else {
        return stack[top];
    }
}

int isEmpty() {
    return top == -1;
}

int main() {
    push(10);
    push(20);
    printf("Top element: %d\n", peek());
    printf("Popped: %d\n", pop());
    return 0;
}
```

---

## 2. Stack Applications

Stacks are extensively used in computing. Common applications include:
- **Function Call Stack:** Managing function calls and returns in almost all programming languages.
- **Undo/Redo:** Word processors and text editors tracking state.
- **Syntax Parsing:** Compilers checking for balanced parentheses (e.g., `{}`, `[]`, `()`).
- **Expression Conversion and Evaluation:** (Detailed below).

---

## 3. Infix to Postfix Conversion

### Mathematical Expressions
- **Infix:** Operator is between operands (e.g., `A + B`). This is human-readable.
- **Postfix (Reverse Polish Notation):** Operator follows operands (e.g., `A B +`). This is easier for machines to evaluate because it requires no parentheses to dictate precedence.

### The Hierarchy (Precedence)

We need to know who is "stronger" to decide order.

1. **Highest:** `^` (Exponentiation)
    
2. **Medium:** `*` and `/`
    
3. **Lowest:** `+` and `-`
    
4. **Special:** `(` (Forces wait) and `)` (Executes wait)
    



### Algorithm (Using a Stack)
To convert an Infix expression to a Postfix expression:
1. Initialize an empty stack for operators and an empty string for the Postfix output.
2. Scan the Infix expression from left to right:
   - If the scanned character is an **operand** (letter/number), append it to the output.
   - If it's a **Left Parenthesis `(`**, push it to the stack.
   - If it's a **Right Parenthesis `)`**, pop from the stack and append to output until a left parenthesis is encountered. (Pop and discard the `(`).
   - If it's an **Operator**, pop operators from the stack to the output as long as the operator on top of the stack has **greater or equal precedence** than the scanned operator. Then push the scanned operator.
3. Once the expression is fully scanned, pop all remaining operators from the stack and append them to the output.

**Example:** `A + B * C`
- Output: `A B C * +`

### C Implementation of Infix to Postfix

```c
#include <stdio.h>
#include <ctype.h>

int precedence(char op) {
    if (op == '+' || op == '-') return 1;
    if (op == '*' || op == '/') return 2;
    return 0;
}

void infixToPostfix(char* exp) {
    char stack[100];
    int top = -1;
    for (int i = 0; exp[i]; i++) {
        if (isalnum(exp[i])) {
            printf("%c", exp[i]);
        } else if (exp[i] == '(') {
            stack[++top] = exp[i];
        } else if (exp[i] == ')') {
            while (top != -1 && stack[top] != '(')
                printf("%c", stack[top--]);
            top--; // pop '('
        } else {
            while (top != -1 && precedence(stack[top]) >= precedence(exp[i]))
                printf("%c", stack[top--]);
            stack[++top] = exp[i];
        }
    }
    while (top != -1) printf("%c", stack[top--]);
    printf("\n");
}
```

---

## 4. Postfix Evaluation

### Why evaluate Postfix?
Because a postfix expression explicitly dictates the order of operations without the need for parentheses or complex precedence rules.

### Algorithm (Using a Stack)
To evaluate a given Postfix expression:
1. Initialize an empty stack for operands (numbers).
2. Scan the Postfix expression from left to right:
   - If the scanned character is an **operand**, push its value onto the stack.
   - If the scanned character is an **operator** (e.g., `+`, `-`, `*`, `/`):
     - Pop the top two elements from the stack. Let `A` be the top element and `B` be the second top element.
     - Evaluate `B operator A`. (Order matters for `-` and `/`).
     - Push the result back onto the stack.
3. Once the expression is fully scanned, the final result will be the only element left on the stack. Pop and return it.

**Example Evaluation:** `5 3 + 8 2 - *`
1. Push `5`, Push `3`. Stack: `[5, 3]`
2. Read `+`: Pop `3`, Pop `5`. Evaluate `5 + 3 = 8`. Push `8`. Stack: `[8]`
3. Push `8`, Push `2`. Stack: `[8, 8, 2]`
4. Read `-`: Pop `2`, Pop `8`. Evaluate `8 - 2 = 6`. Push `6`. Stack: `[8, 6]`
5. Read `*`: Pop `6`, Pop `8`. Evaluate `8 * 6 = 48`. Push `48`. Stack: `[48]`
6. Result is `48`.

### C Implementation of Postfix Evaluation

```c
#include <stdio.h>
#include <ctype.h>

void evaluatePostfix(char* exp) {
    int stack[100];
    int top = -1;
    for (int i = 0; exp[i]; i++) {
        if (isdigit(exp[i])) {
            stack[++top] = exp[i] - '0';
        } else if (exp[i] == ' ') {
            continue;
        } else {
            int val1 = stack[top--];
            int val2 = stack[top--];
            switch (exp[i]) {
                case '+': stack[++top] = val2 + val1; break;
                case '-': stack[++top] = val2 - val1; break;
                case '*': stack[++top] = val2 * val1; break;
                case '/': stack[++top] = val2 / val1; break;
            }
        }
    }
    printf("Result: %d\n", stack[top]);
}
```