---
title: "ARM Instruction Set"
summary: "Data processing with the barrel shifter, condition codes, load and store forms, branches and complete small programs."
---

# ARM Instruction Set

This topic uses 32-bit ARM assembly in GNU style: labels end with `:` and comments start with `@`.

General form:

```asm
        ADDEQS  r0, r1, r2, LSL #2   @ operation, condition EQ, set flags S
```

## 1. Data Processing

| Instruction | Operation |
| :--- | :--- |
| `ADD Rd, Rn, Op2` | Rd = Rn + Op2 |
| `ADC` | Rn + Op2 + C |
| `SUB` | Rn - Op2 |
| `SBC` | Rn - Op2 - (1 - C) |
| `RSB` | Op2 - Rn |
| `AND`, `ORR`, `EOR` | Bitwise AND, OR, XOR |
| `BIC` | Rn AND NOT Op2 (clear bits) |
| `MOV`, `MVN` | Copy, copy inverted |
| `CMP`, `CMN` | Flags of Rn - Op2, Rn + Op2 |
| `TST`, `TEQ` | Flags of Rn AND Op2, Rn XOR Op2 |
| `MUL Rd, Rm, Rs` | Low 32 bits of Rm x Rs |
| `MLA Rd, Rm, Rs, Rn` | Rm x Rs + Rn |

**Operand2** is an immediate (an 8-bit value rotated right by an even amount) or a register with an optional shift: `LSL`, `LSR`, `ASR`, `ROR`.

Only instructions with **S** (and the compare and test group) change the flags.

## 2. Condition Codes

| Suffix | Meaning | Flags |
| :--- | :--- | :--- |
| EQ, NE | Equal, not equal | Z = 1, Z = 0 |
| CS/HS, CC/LO | Unsigned higher or same, lower | C = 1, C = 0 |
| MI, PL | Negative, positive or zero | N = 1, N = 0 |
| HI, LS | Unsigned higher, lower or same | C=1 and Z=0; C=0 or Z=1 |
| GE, LT | Signed greater or equal, less | N = V, N != V |
| GT, LE | Signed greater, less or equal | Z=0 and N=V; Z=1 or N!=V |

## 3. Data Transfer

| Instruction | Meaning |
| :--- | :--- |
| `LDR r0, [r1]` | Load word |
| `LDRB`, `LDRH` | Load byte or halfword, zero extended |
| `STR r0, [r1, #4]` | Store word at r1 + 4 |
| `LDR r0, [r1], #4` | Post-indexed |
| `LDR r0, [r1, #4]!` | Pre-indexed with write back |
| `LDR r0, =value` | Pseudo instruction: load any 32-bit constant or address |
| `LDMIA r0!, {r1-r4}` | Load several registers |
| `STMDB sp!, {r4, lr}` | Store several (push) |

## 4. Branch

| Instruction | Meaning |
| :--- | :--- |
| `B label` | Jump |
| `BL label` | Call: LR = return address |
| `BX lr` | Branch to address in register (return) |
| `BNE`, `BGT` | Conditional jumps |

## 5. Worked Example 1: Largest of Three

```asm
        MOV     r0, #25
        MOV     r1, #60
        MOV     r2, #42
        MOV     r3, r0          @ r3 = largest so far
        CMP     r1, r3
        MOVGT   r3, r1
        CMP     r2, r3
        MOVGT   r3, r2          @ r3 = 60
stop:   B       stop
```

## 6. Worked Example 2: Sum of an Array

```asm
        .data
arr:    .word   5, 12, -3, 8, 20
        .text
        LDR     r0, =arr
        MOV     r1, #5          @ count
        MOV     r2, #0          @ sum
loop:   LDR     r3, [r0], #4
        ADD     r2, r2, r3
        SUBS    r1, r1, #1
        BNE     loop            @ r2 = 42
stop:   B       stop
```

## 7. Worked Example 3: GCD With Conditional Execution

```asm
        MOV     r0, #48
        MOV     r1, #18
gcd:    CMP     r0, r1
        SUBGT   r0, r0, r1
        SUBLT   r1, r1, r0
        BNE     gcd             @ r0 = r1 = 6
stop:   B       stop
```

The SUB instructions have no S, so the flags from CMP survive until BNE. No forward branches are needed.

| Pass | r0 | r1 | Action |
| :---: | :---: | :---: | :--- |
| 1 | 48 | 18 | r0 = 30 |
| 2 | 30 | 18 | r0 = 12 |
| 3 | 12 | 18 | r1 = 6 |
| 4 | 12 | 6 | r0 = 6 |
| 5 | 6 | 6 | Equal, exit |

## 8. Cross Check of the Three Programs

```python
x, y, z = 25, 60, 42
print(max(x, y, z), sum([5, 12, -3, 8, 20]))
a, b = 48, 18
while True:
    print(a, b)
    if a == b:
        break
    if a > b:
        a -= b
    else:
        b -= a
```

Output:

```text
60 42
48 18
30 18
12 18
12 6
6 6
```

## 9. Shifter Tricks

```asm
        ADD     r0, r1, r1, LSL #2   @ r0 = 5 * r1
        RSB     r0, r1, r1, LSL #3   @ r0 = 7 * r1
        MOV     r0, r1, ASR #2       @ signed r1 / 4, rounding down
        AND     r0, r1, #0xFF        @ keep low byte
        ORR     r0, r0, #0x80        @ set bit 7
        BIC     r0, r0, #0x01        @ clear bit 0
```

## 10. Worked Example 4: Count the Set Bits

```asm
        LDR     r0, =0xB7       @ 1011 0111
        MOV     r1, #0          @ count
next:   MOVS    r0, r0, LSR #1  @ shifted out bit goes to C, sets Z
        ADC     r1, r1, #0      @ add the carry
        BNE     next            @ r1 = 6
stop:   B       stop
```

`ADC` does not change the flags, so `BNE` still tests the result of `MOVS`.

```python
x, count = 0xB7, 0
while True:
    carry, x = x & 1, x >> 1
    count += carry
    print(f"r0={x:08b} carry={carry} count={count}")
    if x == 0:
        break
```

Output:

```text
r0=01011011 carry=1 count=1
r0=00101101 carry=1 count=2
r0=00010110 carry=1 count=3
r0=00001011 carry=0 count=3
r0=00000101 carry=1 count=4
r0=00000010 carry=1 count=5
r0=00000001 carry=0 count=5
r0=00000000 carry=1 count=6
```

## Common Mistakes

- Expecting `ADD` to set flags. Use `ADDS`.
- Writing `LDR r0, [#1000]`. An address must be in a register or a label.
- Using `MOV r0, #0x12345678`. Not encodable; use `LDR r0, =0x12345678`.
- Using signed conditions (GT) for unsigned data (HI).
- Writing `MUL` with an immediate operand.

## Exam notes

**Memorise:** the data processing list, condition suffixes, indexing forms.

**Likely questions**

- *Difference between CMP and SUBS?* CMP discards the result.
- *Multiply by 9 without MUL.* `ADD r0, r1, r1, LSL #3`.
- *What does BIC do?* Clears the bits set in the mask.
