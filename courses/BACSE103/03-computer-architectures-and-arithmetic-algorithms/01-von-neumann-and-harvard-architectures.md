---
title: "Von Neumann and Harvard Architectures"
summary: "The stored program computer, its units and registers, the Von Neumann bottleneck and how Harvard and modified Harvard designs differ."
---

# Von Neumann and Harvard Architectures

**Computer architecture** is what the programmer sees (instructions, registers, addressing). **Computer organisation** is how it is built (datapath, control, memory hardware).

## 1. The Von Neumann Machine

The **stored program concept**: instructions and data are both bit patterns kept in the **same memory**, and the processor fetches instructions one after another.

```mermaid
flowchart LR
    IN["Input unit"] --> MEM["Memory: instructions and data"]
    MEM --> OUT["Output unit"]
    subgraph CPU["CPU"]
        CU["Control unit"]
        ALU["ALU"]
        REG["Registers"]
    end
    MEM <-->|"single address and data bus"| CPU
    CU --> ALU
    REG <--> ALU
```

| Unit | Job |
| :--- | :--- |
| ALU | Arithmetic and logic |
| Control unit | Fetches, decodes, generates control signals |
| Memory | Holds program and data |
| Input and output | Talk to the outside world |

| Register | Holds |
| :--- | :--- |
| PC | Address of the next instruction |
| IR | Instruction being executed |
| MAR | Address sent to memory |
| MBR (MDR) | Data moving to or from memory |
| AC | ALU operand and result |

### System bus

- **Address bus:** one way, CPU to memory. $k$ lines reach $2^k$ locations.
- **Data bus:** two way. Its width is the amount moved per transfer.
- **Control bus:** read, write, clock, interrupt, bus request.

### The bottleneck

One path serves both instructions and data, so the CPU often waits. This limit is the **Von Neumann bottleneck**. It is eased by caches, more registers, pipelining and wider buses.

## 2. Harvard Architecture

Instruction memory and data memory are **separate**, each with its own buses.

```mermaid
flowchart LR
    IM["Instruction memory"] <-->|"instruction bus"| CPU["CPU"]
    CPU <-->|"data bus"| DM["Data memory"]
```

An instruction can be fetched **while** data is read or written.

## 3. Comparison

| Point | Von Neumann | Harvard |
| :--- | :--- | :--- |
| Memory | One shared | Separate instruction and data |
| Buses | One set | Two sets |
| Fetch and data access | Must take turns | Simultaneous |
| Word sizes | Same for both | May differ |
| Hardware cost | Lower | Higher |
| Memory use | Flexible | One side may sit empty |
| Self modifying code | Possible | Hard or impossible |
| Examples | General purpose PCs (at main memory) | DSPs, many microcontrollers such as AVR and PIC |

**Modified Harvard:** split instruction and data caches inside the chip, one unified main memory outside. Most modern processors, including many ARM cores, work this way.

## 4. Worked Example 1: Counting Memory Cycles

A program runs 100 instructions, 30 of which access data. Each memory access takes one cycle, and ignore other delays.

- **Von Neumann:** $100 + 30 = 130$ cycles on the one bus.
- **Harvard:** fetches and data accesses overlap, at best $100$ cycles.
- Speed up of memory traffic: $130 / 100 = 1.3$.

## 5. Worked Example 2: Address and Data Width

A machine has a 16-bit address bus and an 8-bit data bus.

- Addressable locations: $2^{16} = 65536$.
- Memory size: $64K \times 8$ bits = 64 KB.
- A Harvard chip with a 16-bit address for each space can address 64K of code **and** 64K of data.

## 6. Flynn's Classification (context)

| Class | Streams | Example |
| :--- | :--- | :--- |
| SISD | One instruction, one data | Simple uniprocessor |
| SIMD | One instruction, many data | Vector units, GPUs |
| MISD | Many instruction, one data | Rare |
| MIMD | Many instruction, many data | Multicore |

## 7. Worked Example 3: Stored Program in Action

Because code is data, one memory can be read either way. The 16-bit word `0x1940` is the number 6464 if loaded as data, and "LOAD from address 940" if fetched as an instruction on a machine whose top 4 bits are the opcode.

```python
word = 0x1940
print("as data       :", word)
print("as instruction: opcode", word >> 12, "address", format(word & 0xFFF, "03X"))
```

Output:

```text
as data       : 6464
as instruction: opcode 1 address 940
```

The hardware tells them apart only by **when** it reads the word: during fetch it goes to IR, during execute it goes to a data register. This flexibility lets loaders and compilers treat programs as data, and it is also why writing data over code is a security risk.

## Common Mistakes

- Saying Harvard has two CPUs. It has two memories and bus sets.
- Saying Von Neumann cannot use a cache.
- Confusing architecture with organisation.

## Exam notes

**Memorise:** the block diagrams, the register list and the comparison table.

**Likely questions**

- *What is the Von Neumann bottleneck?* Shared path between CPU and memory limits speed.
- *Why do DSPs use Harvard?* They need an instruction and data every cycle.
- *What is modified Harvard?* Separate L1 caches over a unified memory.
