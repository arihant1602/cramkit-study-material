---
title: "Memory Design with RAM and ROM Chips"
summary: "Chip pins, expanding word length and capacity, address decoding and building a memory address map."
---

# Memory Design with RAM and ROM Chips

## 1. A Memory Chip

A $2^k \times n$ chip has k address pins, n data pins, **chip select (CS)**, and read and write controls.

| CS | RD | WR | Function | Data bus |
| :---: | :---: | :---: | :--- | :--- |
| 0 | X | X | Not selected | High impedance |
| 1 | 0 | 0 | Idle | High impedance |
| 1 | 1 | 0 | Read | Chip drives data |
| 1 | 0 | 1 | Write | CPU drives data |

A ROM has no WR line. **High impedance** means the output is disconnected, so chips can share one bus.

## 2. Expansion

To build $N' \times W'$ from $N \times W$ chips:

$$\text{chips} = \frac{N'}{N} \times \frac{W'}{W}$$

- **Word length expansion** ($W'/W$ chips side by side): same address and CS, different data lines.
- **Capacity expansion** ($N'/N$ rows): same data lines, a **decoder** on the high address bits picks one row.

## 3. Worked Example 1: 4K x 8 from 1K x 4 RAM

- Chips $= (4K/1K) \times (8/4) = 4 \times 2 = 8$.
- Address bits for 4K: 12. Each chip takes $A_9..A_0$.
- $A_{11}A_{10}$ go to a 2-to-4 decoder, one output per row.

```mermaid
flowchart LR
    A["A11 A10"] --> D["2 to 4 decoder"]
    D -->|"CS0"| R0["Row 0: two 1K x 4 chips"]
    D -->|"CS1"| R1["Row 1: two 1K x 4 chips"]
    D -->|"CS2"| R2["Row 2: two 1K x 4 chips"]
    D -->|"CS3"| R3["Row 3: two 1K x 4 chips"]
    L["A9 to A0"] --> R0
    L --> R1
    L --> R2
    L --> R3
```

In each row one chip drives D7 to D4 and the other D3 to D0.

## 4. Worked Example 2: Address Map with ROM and RAM

A CPU has a 16-bit address bus. Provide 8 KB of ROM from 0000H (one 8K x 8 chip) and 8 KB of RAM after it using 2K x 8 chips.

- RAM chips $= 8/2 = 4$, each using $A_{10}..A_0$.
- ROM uses $A_{12}..A_0$.
- $A_{15}A_{14} = 00$ for all of it. $A_{13}$ chooses ROM (0) or RAM (1). $A_{12}A_{11}$ choose the RAM chip.

```python
ranges = [("ROM", 0x0000, 8192)] + [(f"RAM{i}", 0x2000 + i * 2048, 2048) for i in range(4)]
for name, start, size in ranges:
    end = start + size - 1
    print(f"{name}  {start:04X}H to {end:04X}H   A15..A11 = {start >> 11:05b} to {end >> 11:05b}")
```

Output:

```text
ROM  0000H to 1FFFH   A15..A11 = 00000 to 00011
RAM0  2000H to 27FFH   A15..A11 = 00100 to 00100
RAM1  2800H to 2FFFH   A15..A11 = 00101 to 00101
RAM2  3000H to 37FFH   A15..A11 = 00110 to 00110
RAM3  3800H to 3FFFH   A15..A11 = 00111 to 00111
```

Chip select logic:

$$CS_{ROM} = A_{15}' A_{14}' A_{13}'$$

$$CS_{RAM_i} = A_{15}' A_{14}' A_{13} \cdot (\text{decoder output } i \text{ of } A_{12}A_{11})$$

## 5. Full Versus Partial Decoding

- **Full decoding:** every unused address bit is checked. Each location has one address.
- **Partial decoding:** some bits are ignored. Less logic, but the chip appears at several addresses (**aliasing**). If $A_{15}$ and $A_{14}$ above were ignored, ROM would appear 4 times.

## 6. Internal Organisation

A large chip is arranged as a square array with a **row decoder** and **column decoder**. A $1M \times 1$ chip needs 20 address bits: two 10-to-1024 decoders are far smaller than one 20-to-1048576 decoder. DRAM sends row and column halves over the same pins (RAS and CAS strobes).

## 7. Memory Interleaving

Consecutive addresses are spread over several modules.

| Type | Module chosen by | Benefit |
| :--- | :--- | :--- |
| High order | Upper address bits | Easy expansion |
| Low order | Lower address bits | Consecutive words fetched in parallel |

## 8. Worked Example 3: 2K x 16 from 512 x 8 Chips

- Chips $= (2048/512) \times (16/8) = 4 \times 2 = 8$.
- Total address bits 11: $A_8..A_0$ to every chip, $A_{10}A_9$ to a 2-to-4 decoder.
- In each row one chip holds $D_{15}..D_8$ and the other $D_7..D_0$.

```python
for row in range(4):
    start = row * 512
    print(f"row {row}: A10 A9 = {row:02b}  addresses {start:03X}H to {start + 511:03X}H")
address = 0x5A7
print(f"address {address:03X}H -> row {address >> 9}, location {address & 511} in the chip")
```

Output:

```text
row 0: A10 A9 = 00  addresses 000H to 1FFH
row 1: A10 A9 = 01  addresses 200H to 3FFH
row 2: A10 A9 = 10  addresses 400H to 5FFH
row 3: A10 A9 = 11  addresses 600H to 7FFH
address 5A7H -> row 2, location 423 in the chip
```

## Common Mistakes

- Giving chips in the same row different chip selects.
- Using high address bits inside the chip and low bits for the decoder without intending interleaving.
- Forgetting that the end address is start + size - 1.

## Exam notes

**Memorise:** the chip count formula and the steps: count chips, split address bits, draw decoder, tabulate the map.

**Likely questions**

- *128 x 8 chips for 2K bytes?* 16, with 7 address bits each and a 4-to-16 decoder.
- *Why high impedance?* To share the data bus.
- *What is aliasing?* One location answering to several addresses.
