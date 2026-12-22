---
title: "Instruction Set Architecture, Formats and Types"
summary: "What an ISA defines, zero to three address formats, instruction categories, ARM style encodings and RISC versus CISC."
---

# Instruction Set Architecture, Formats and Types

The **instruction set architecture (ISA)** is the contract between software and hardware. It defines:

- data types and sizes
- registers
- instructions and their encoding
- addressing modes
- memory model, exceptions and interrupts

The same ISA can have many implementations (different speed, same programs).

## 1. Instruction Fields

```text
| opcode | addressing mode | operand(s) / address |
```

With a k-bit opcode there are at most $2^k$ operations. More registers or larger addresses need more bits.

## 2. Formats by Number of Addresses

| Format | Meaning | Typical machine |
| :--- | :--- | :--- |
| Three address | `ADD R1, R2, R3` | RISC |
| Two address | `ADD R1, R2` (R1 = R1 + R2) | x86 |
| One address | `ADD X` (AC = AC + M[X]) | Accumulator |
| Zero address | `ADD` (pop two, push sum) | Stack |

### Worked Example 1: X = (A + B) x (C + D)

| Three address | Two address | One address | Zero address |
| :--- | :--- | :--- | :--- |
| `ADD R1,A,B` | `MOV R1,A` | `LOAD A` | `PUSH A` |
| `ADD R2,C,D` | `ADD R1,B` | `ADD B` | `PUSH B` |
| `MUL X,R1,R2` | `MOV R2,C` | `STORE T` | `ADD` |
| | `ADD R2,D` | `LOAD C` | `PUSH C` |
| | `MUL R1,R2` | `ADD D` | `PUSH D` |
| | `MOV X,R1` | `MUL T` | `ADD` |
| | | `STORE X` | `MUL` |
| | | | `POP X` |

Fewer addresses give shorter instructions but more of them.

## 3. Instruction Types

| Type | Examples |
| :--- | :--- |
| Data transfer | LOAD, STORE, MOV, PUSH, POP |
| Arithmetic | ADD, SUB, MUL, DIV, INC |
| Logical and shift | AND, ORR, EOR, LSL, LSR, ROR |
| Control flow | B, B.cond, BL (call), RET |
| Input and output | IN, OUT (or memory mapped LOAD, STORE) |
| System | halt, interrupt enable, supervisor call |

## 4. ARM 64-bit (LEGv8) Formats

The textbook by Patterson and Hennessy uses a subset of ARMv8 called LEGv8. All instructions are 32 bits.

| Format | Fields (bits) | Used by |
| :--- | :--- | :--- |
| R | opcode 11, Rm 5, shamt 6, Rn 5, Rd 5 | ADD, SUB, AND, ORR |
| I | opcode 10, immediate 12, Rn 5, Rd 5 | ADDI, SUBI |
| D | opcode 11, address 9, op2 2, Rn 5, Rt 5 | LDUR, STUR |
| B | opcode 6, address 26 | B |
| CB | opcode 8, address 19, Rt 5 | CBZ, CBNZ |

### Worked Example 2: Encode Two Instructions

`ADD X9, X20, X21` (opcode `10001011000`, Rd = 9, Rn = 20, Rm = 21):

```text
opcode      Rm    shamt  Rn    Rd
10001011000 10101 000000 10100 01001   = 0x8B150289
```

`LDUR X9, [X22, #64]` (opcode `11111000010`):

```text
opcode      address   op2 Rn    Rt
11111000010 001000000 00 10110 01001   = 0xF84402C9
```

## 5. Worked Example 3: Expanding Opcodes

16-bit instructions, 4-bit register or address fields.

- 4-bit opcode with three 4-bit fields: use 15 opcodes (`0000` to `1110`) for three address instructions.
- Opcode `1111` is an escape to an 8-bit opcode with two fields: 16 codes are available. Use 14, keep 2 as escapes.
- Those 2 escapes give $2 \times 16 = 32$ one address instructions.

Total $15 + 14 + 32 = 61$ instructions in one 16-bit format family.

## 6. RISC Versus CISC

| Point | RISC | CISC |
| :--- | :--- | :--- |
| Instructions | Few, simple | Many, complex |
| Length | Fixed | Variable |
| Memory access | Only load and store | Many instructions can |
| Addressing modes | Few | Many |
| Registers | Many | Fewer |
| Control | Usually hardwired | Often microprogrammed |
| Pipelining | Easy | Harder |
| Code size | Larger | Smaller |
| Examples | ARM, RISC-V, MIPS | x86, VAX |

**Performance equation:**

$$\text{CPU time} = \text{instruction count} \times \text{CPI} \times \text{clock period}$$

RISC accepts a higher instruction count to lower CPI and the clock period.

**Design principles (P&H):** simplicity favours regularity; smaller is faster; good design demands good compromises; make the common case fast.

## 7. Worked Example 4: Zero Address Evaluation

A stack machine evaluates the **postfix** form of an expression. $(A+B) \times (C+D)$ is `A B + C D + *`. Take A=2, B=3, C=4, D=6.

```python
values = dict(A=2, B=3, C=4, D=6)
stack = []
for token in "A B + C D + *".split():
    if token in values:
        stack.append(values[token])
        op = "PUSH " + token
    else:
        y, x = stack.pop(), stack.pop()
        stack.append(x + y if token == "+" else x * y)
        op = "ADD" if token == "+" else "MUL"
    print(f"{op:7s} stack = {stack}")
```

Output:

```text
PUSH A  stack = [2]
PUSH B  stack = [2, 3]
ADD     stack = [5]
PUSH C  stack = [5, 4]
PUSH D  stack = [5, 4, 6]
ADD     stack = [5, 10]
MUL     stack = [50]
```

## 8. Worked Example 5: Field Budget

A machine has 24-bit instructions, 64 operations, 32 registers. A two operand instruction with one register and one memory address uses $6 + 5 = 11$ bits for opcode and register, leaving $24 - 11 = 13$ address bits, so $2^{13} = 8192$ locations can be addressed directly.

## Common Mistakes

- Saying a zero address machine has no operands. They are on the stack.
- Saying RISC always has fewer instructions in a program. It usually has more.
- Forgetting that Rd is the **last** field in the R format.

## Exam notes

**Memorise:** the four address formats, LEGv8 field widths, five RISC and CISC differences.

**Likely questions**

- *Write code for an expression in each format.* As in Example 1.
- *Why fixed length instructions?* Simple fetch and decode, easy pipelining.
- *What does the ISA hide?* The implementation.
