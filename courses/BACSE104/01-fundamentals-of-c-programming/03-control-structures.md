---
title: "Control Structures"
---

# Control Structures

Control structures determine the flow of execution in a program. By default, execution is sequential.

## 1. Conditional Statements (Decision Making)

### `if` Statement
Executes a block of code only if the specified condition evaluates to true (non-zero).
```c
int x = 10;
if (x > 5) {
    printf("x is greater than 5\n");
}
```
*Forgettable Detail:* If there is only one statement inside the block, the curly braces `{}` are optional, but highly recommended to avoid logic errors during maintenance.

### `if-else` Statement
Provides an alternative path if the condition is false.
```c
int num = 4;
if (num % 2 == 0) {
    printf("Even\n");
} else {
    printf("Odd\n");
}
```

### `else-if` Ladder
Used for multi-way decision-making. Conditions are evaluated from top to bottom. The first true condition executes its block, and the rest are bypassed.
```c
int marks = 85;
if (marks >= 90) {
    printf("Grade A\n");
} else if (marks >= 80) {
    printf("Grade B\n");
} else if (marks >= 70) {
    printf("Grade C\n");
} else {
    printf("Fail\n");
}
```

### `switch` Statement
A multi-way branch statement that tests a variable against a list of constant values (cases).
*   **Rules for `switch`:**
    *   The expression evaluated must yield an **integer** or **character** value. (No floats, strings, or pointers).
    *   `case` labels must be **constant expressions** (e.g., `case 1:`, `case 'A':`). Variable names are not allowed (e.g., `case x:` is a compiler error).
    *   Case labels must be unique within a switch.
    *   The `default` block is optional and executes if no case matches.
    *   Without a `break` statement, execution "falls through" to the next cases until a break or the end of the switch is reached.

```c
char op = '+';
int a = 10, b = 5;

switch (op) {
    case '+':
        printf("%d\n", a + b);
        break; // Exits the switch
    case '-':
        printf("%d\n", a - b);
        break;
    default:
        printf("Invalid operator\n");
}
```
*Fall-through Example (often a pitfall, sometimes intentional):*
```c
int day = 2;
switch(day) {
    case 1:
    case 2:
    case 3:
    case 4:
    case 5:
        printf("Weekday\n");
        break;
    case 6:
    case 7:
        printf("Weekend\n");
        break;
}
```

## 2. Looping Statements (Iteration)

Loops execute a block of code repeatedly as long as a specified condition remains true.

### `while` Loop (Entry-Controlled)
Evaluates the condition *before* executing the loop body. If the condition is initially false, the loop body never executes.
```c
int i = 1;
while (i <= 5) {
    printf("%d ", i);
    i++;
}
```

### `do-while` Loop (Exit-Controlled)
Executes the loop body *first*, then evaluates the condition. The loop body is guaranteed to execute **at least once**, regardless of the initial condition.
*Forgettable Detail:* The `while(condition)` statement must be terminated with a semicolon `;`.
```c
int choice;
do {
    printf("Enter 1 to continue, 0 to stop: ");
    scanf("%d", &choice);
} while (choice != 0); // Semicolon is mandatory here!
```

### `for` Loop (Entry-Controlled)
Combines initialization, condition, and increment/decrement into a single line. Ideal when the number of iterations is known beforehand.
*   **Syntax:** `for (initialization; condition; increment/decrement) { ... }`
```c
for (int i = 0; i < 5; i++) {
    printf("Iteration %d\n", i);
}
```
*   **Execution order:**
    1.  Initialization (executed strictly once).
    2.  Condition check. If false, terminate loop.
    3.  Loop body execution.
    4.  Increment/Decrement.
    5.  Go to step 2.
*   *Tricky Detail:* All three parts of the `for` loop are optional. `for(;;)` creates an infinite loop.

## 3. Jump Statements

Used to unconditionally transfer control within a function.

### `break`
*   Used inside `switch` statements to exit the switch block.
*   Used inside loops (`for`, `while`, `do-while`) to immediately terminate the innermost loop containing it. Control passes to the statement following the loop.
```c
for (int i = 1; i <= 10; i++) {
    if (i == 5) {
        break; // Loop terminates when i is 5. Output: 1 2 3 4
    }
    printf("%d ", i);
}
```

### `continue`
*   Used only inside loops.
*   Skips the remaining statements in the current iteration of the loop body and proceeds directly to the next iteration.
    *   In `while` and `do-while`, it jumps to the condition check.
    *   In a `for` loop, it jumps to the increment/decrement step, *then* the condition check.
```c
for (int i = 1; i <= 5; i++) {
    if (i == 3) {
        continue; // Skips printing 3. Output: 1 2 4 5
    }
    printf("%d ", i);
}
```