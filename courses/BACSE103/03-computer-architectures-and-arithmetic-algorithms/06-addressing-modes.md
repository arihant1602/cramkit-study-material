---
title: "Addressing Modes"
summary: "How an instruction specifies where its operand is, with effective address rules, a worked memory example and ARM forms."
---

# Addressing Modes

An **addressing mode** is the rule that turns the bits of an instruction into an operand. The **effective address (EA)** is the final memory address of the operand.

Why many modes: shorter instructions, access to large memory, support for arrays, pointers, records and relocatable code.

## 1. The Modes

| Mode | Example | Operand | Memory reads for operand |
| :--- | :--- | :--- | :---: |
| Implied | `CLC`, stack `ADD` | Fixed by the opcode | 0 (register) |
| Immediate | `ADD R1, #5` | The constant itself | 0 |
| Register | `ADD R1, R2` | R2 | 0 |
| Direct | `LOAD R1, 500` | M[500] | 1 |
| Indirect | `LOAD R1, @500` | M[M[500]] | 2 |
| Register indirect | `LOAD R1, (R2)` | M[R2] | 1 |
| Displacement | `LOAD R1, 20(R2)` | M[R2 + 20] | 1 |
| Indexed | `LOAD R1, 500(XR)` | M[500 + XR] | 1 |
| Base register | `LOAD R1, 20(BR)` | M[BR + 20] | 1 |
| PC relative | `B +24` | EA = PC + offset | none for a branch |
| Auto increment | `LOAD R1, (R2)+` | M[R2], then R2 increases | 1 |
| Auto decrement | `LOAD R1, -(R2)` | R2 decreases, then M[R2] | 1 |
| Stack | `PUSH`, `POP` | Top of stack | 1 |

- **Indexed:** the constant is the array start, the register is the moving index.
- **Base:** the register is the segment start, the constant is the offset inside it. Good for relocation.
- **PC relative:** code works wherever it is loaded.

## 2. Worked Example 1

Memory: M[399]=450, M[400]=700, M[500]=800, M[600]=900, M[702]=325, M[800]=300. Register R1 = 400, XR = 100. A two word instruction at address 200 has address field 500, so PC = 202 when it executes.

```python
M = {399: 450, 400: 700, 500: 800, 600: 900, 702: 325, 800: 300}
R1, XR, PC, field = 400, 100, 202, 500
modes = [
    ("immediate",         None,        field),
    ("direct",            field,       None),
    ("indirect",          M[field],    None),
    ("indexed",           field + XR,  None),
    ("PC relative",       PC + field,  None),
    ("register",          None,        R1),
    ("register indirect", R1,          None),
    ("autodecrement",     R1 - 1,      None),
]
for name, ea, value in modes:
    print(f"{name:18s} EA={str(ea):5s} operand={M[ea] if ea is not None else value}")
```

Output:

```text
immediate          EA=None  operand=500
direct             EA=500   operand=800
indirect           EA=800   operand=300
indexed            EA=600   operand=900
PC relative        EA=702   operand=325
register           EA=None  operand=400
register indirect  EA=400   operand=700
autodecrement      EA=399   operand=450
```

## 3. Worked Example 2: Summing an Array

Array of 4-byte integers starting at the address in R0.

```asm
        MOV   r2, #0            @ sum
        MOV   r3, #5            @ count
loop:   LDR   r1, [r0], #4      @ post-indexed: load, then r0 += 4
        ADD   r2, r2, r1
        SUBS  r3, r3, #1
        BNE   loop
```

The same load with other ARM forms:

| Instruction | Mode | Address used | r0 afterwards |
| :--- | :--- | :--- | :--- |
| `LDR r1, [r0]` | Register indirect | r0 | unchanged |
| `LDR r1, [r0, #4]` | Offset (displacement) | r0 + 4 | unchanged |
| `LDR r1, [r0, #4]!` | Pre-indexed | r0 + 4 | r0 + 4 |
| `LDR r1, [r0], #4` | Post-indexed | r0 | r0 + 4 |
| `LDR r1, [r0, r2, LSL #2]` | Scaled register offset | r0 + 4 x r2 | unchanged |

## 4. How to Choose

| Need | Mode |
| :--- | :--- |
| Constants | Immediate |
| Local variables | Displacement from SP |
| Pointers | Register indirect |
| Arrays | Indexed or scaled |
| Structure fields | Base plus offset |
| Branches and position independent code | PC relative |

**Range:** a direct address field of k bits reaches only $2^k$ words. Indirect and register modes reach the full address space.

## 5. Worked Example 3: PC Relative Branch Offset

In LEGv8 the branch offset counts **instructions** from the branch itself.

- `CBZ X1, exit` at address 1000, `exit` at 1024: offset $= (1024 - 1000)/4 = 6$.
- `B loop` at 2016, `loop` at 2000: offset $= (2000 - 2016)/4 = -4$.

In 32-bit ARM the offset is measured from the branch address **+ 8**, because of the pipeline: the first case would encode $(1024 - 1008)/4 = 4$.

## 6. Worked Example 4: Addressing an Array Element

Array `A` of 8-byte elements starts at the address held in X22. To fetch `A[8]`, the offset is $8 \times 8 = 64$:

```asm
        LDUR    X9, [X22, #64]      // X9 = A[8]
```

With a variable index i in X19, scale it first:

```asm
        LSL     X10, X19, #3        // X10 = i * 8
        ADD     X10, X10, X22       // X10 = address of A[i]
        LDUR    X9, [X10, #0]       // X9 = A[i]
```

## Common Mistakes

- Using the instruction address instead of the **updated** PC in PC relative mode.
- Confusing immediate `#500` with direct `500`.
- Mixing up pre-indexed (`[r0, #4]!`) and post-indexed (`[r0], #4`).
- Scaling: auto increment moves by the operand size.

## Exam notes

**Memorise:** the table of modes and the EA rule for each.

**Likely questions**

- *Which mode needs two memory reads?* Indirect.
- *Which mode supports relocation?* Base register and PC relative.
- *Difference between indexed and base?* Which part is the constant and which the variable.
