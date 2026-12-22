---
title: "Stacks and Subroutines in ARM"
summary: "Stack types, PUSH and POP, calling with BL and returning, parameter passing, register saving, nested and recursive calls."
---

# Stacks and Subroutines in ARM

## 1. The Stack

A **stack** is a Last In First Out region of memory, tracked by **SP (R13)**.

| Type | SP points to | Grows | Push | Pop |
| :--- | :--- | :--- | :--- | :--- |
| Full descending (ARM standard) | Last item | Downward | STMDB (STMFD) | LDMIA (LDMFD) |
| Empty descending | Next free | Downward | STMDA (STMED) | LDMIB (LDMED) |
| Full ascending | Last item | Upward | STMIB (STMFA) | LDMDA (LDMFA) |
| Empty ascending | Next free | Upward | STMIA (STMEA) | LDMDB (LDMEA) |

`PUSH {r4, lr}` is `STMDB sp!, {r4, lr}`. `POP {r4, pc}` is `LDMIA sp!, {r4, pc}`.

The **lowest numbered register** always goes to the lowest address, whatever order you write.

### Worked Example 1

SP = 0x1000, r0 = 1, r1 = 2, r2 = 3. Execute `PUSH {r0-r2}`.

| Address | Content |
| :---: | :--- |
| 0x0FFC | 3 (r2) |
| 0x0FF8 | 2 (r1) |
| 0x0FF4 | 1 (r0), new SP |

Then `POP {r3-r5}` gives r3 = 1, r4 = 2, r5 = 3 and SP = 0x1000.

## 2. Subroutines

A **subroutine** is reusable code that returns to its caller.

- `BL func`: LR = address of the next instruction, PC = func.
- Return: `BX lr`, or pop the saved LR into PC.

A **leaf** function calls nothing, so LR stays valid. A **non-leaf** function must **push LR**, or the inner `BL` destroys it.

## 3. Calling Convention (AAPCS)

| Registers | Rule |
| :--- | :--- |
| r0 to r3 | Arguments; r0 returns the result; caller saved |
| r4 to r11 | Callee must preserve |
| r12 | Scratch |
| sp | 8 byte aligned at public function calls |
| Extra arguments | On the stack |

**By value** passes the number. **By reference** passes the address, so the callee can change the original.

## 4. Worked Example 2: Nested Call

Compute $a^2 + b^2$.

```asm
main:       MOV     r0, #3
            MOV     r1, #4
            BL      sumsq           @ r0 = 25
stop:       B       stop

sumsq:      PUSH    {r4, lr}        @ non-leaf: save LR
            MOV     r4, r1          @ keep b safe
            BL      square          @ r0 = a*a
            MOV     r1, r4
            MOV     r4, r0          @ r4 = a*a
            MOV     r0, r1
            BL      square          @ r0 = b*b
            ADD     r0, r0, r4
            POP     {r4, pc}        @ restore and return

square:     MUL     r12, r0, r0     @ leaf
            MOV     r0, r12
            BX      lr
```

```mermaid
sequenceDiagram
    participant M as main
    participant S as sumsq
    participant Q as square
    M->>S: BL sumsq (3, 4)
    S->>Q: BL square (3)
    Q->>S: BX lr with 9
    S->>Q: BL square (4)
    Q->>S: BX lr with 16
    S->>M: POP pc with 25
```

## 5. Worked Example 3: Recursive Factorial

```asm
@ argument n in r0, result in r0
fact:       CMP     r0, #1
            MOVLE   r0, #1
            BXLE    lr              @ base case
            PUSH    {r4, lr}
            MOV     r4, r0          @ remember n
            SUB     r0, r0, #1
            BL      fact            @ r0 = (n-1)!
            MUL     r0, r4, r0      @ n * (n-1)!
            POP     {r4, pc}
```

Stack use for `fact(4)`, simulated:

```python
def fact(n, depth=0):
    if n <= 1:
        print("  " * depth + f"n={n}: base case returns 1, stack {8 * depth} bytes")
        return 1
    print("  " * depth + f"n={n}: push r4 and lr")
    r = n * fact(n - 1, depth + 1)
    print("  " * depth + f"n={n}: returns {r}, pop")
    return r

fact(4)
```

Output:

```text
n=4: push r4 and lr
  n=3: push r4 and lr
    n=2: push r4 and lr
      n=1: base case returns 1, stack 24 bytes
    n=2: returns 2, pop
  n=3: returns 6, pop
n=4: returns 24, pop
```

Each level uses 8 bytes, so depth costs memory. Too deep a recursion causes **stack overflow**.

## 6. Stack Frame

A function's stack area holds saved registers, the return address, locals and outgoing arguments. Reserve locals with `SUB sp, sp, #16` and release them with `ADD sp, sp, #16` before popping.

## 7. Worked Example 4: Pass by Reference

Swap two words in memory. The arguments are **addresses**.

```asm
        .data
x:      .word   5
y:      .word   9
        .text
main:   LDR     r0, =x
        LDR     r1, =y
        BL      swap            @ x = 9, y = 5
stop:   B       stop

swap:   LDR     r2, [r0]
        LDR     r3, [r1]
        STR     r3, [r0]
        STR     r2, [r1]
        BX      lr              @ leaf, nothing to save
```

## 8. Worked Example 5: A Fifth Argument

The first four arguments go in r0 to r3; the fifth goes on the stack.

```asm
        MOV     r0, #1
        MOV     r1, #2
        MOV     r2, #3
        MOV     r3, #4
        MOV     r12, #5
        SUB     sp, sp, #8      @ 8 bytes keeps the stack aligned
        STR     r12, [sp]       @ fifth argument goes at [sp]
        BL      add5            @ r0 = 15
        ADD     sp, sp, #8      @ caller removes it
stop:   B       stop

add5:   ADD     r0, r0, r1
        ADD     r0, r0, r2
        ADD     r0, r0, r3
        LDR     r1, [sp]        @ fetch the fifth argument
        ADD     r0, r0, r1
        BX      lr
```

## Common Mistakes

- Not saving LR in a non-leaf function (the return loops for ever).
- Pushes and pops that do not balance.
- Using r4 to r11 without saving them.
- Assuming `PUSH {r2, r0}` stores r2 first.

## Exam notes

**Memorise:** PUSH and POP equivalents, BL behaviour, AAPCS register roles.

**Likely questions**

- *Which stack does ARM use by convention?* Full descending.
- *Why is a stack needed for nested calls?* One LR cannot hold several return addresses.
- *How does a subroutine return?* `BX lr` or `POP {..., pc}`.
