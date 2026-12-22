---
title: "Direct Memory Access"
summary: "The DMA controller, the bus handshake, burst, cycle stealing and transparent modes and the CPU overhead calculations."
---

# Direct Memory Access

With programmed or interrupt IO every word passes through the CPU. **DMA** lets a dedicated **DMA controller (DMAC)** move a block directly between a device and memory.

## 1. Controller Registers

| Register | Holds |
| :--- | :--- |
| Address | Next memory address |
| Word count | Words still to move |
| Control | Direction, mode, start |
| Status | Done, error |

```mermaid
flowchart LR
    CPU["CPU"] -->|"setup registers"| DMAC["DMA controller"]
    DEV["Device"] -->|"DREQ"| DMAC
    DMAC -->|"DACK"| DEV
    DMAC -->|"Bus Request"| CPU
    CPU -->|"Bus Grant"| DMAC
    DMAC -->|"address and control"| MEM["Memory"]
    DEV <-->|"data bus"| MEM
    DMAC -->|"interrupt when done"| CPU
```

## 2. The Sequence

```mermaid
sequenceDiagram
    participant D as Device
    participant C as DMAC
    participant P as CPU
    participant M as Memory
    P->>C: write address, count, control
    D->>C: DMA request
    C->>P: bus request
    P->>C: bus grant, CPU releases buses
    C->>D: DMA acknowledge
    D->>M: transfer words, address from DMAC
    C->>P: release bus, interrupt when count is 0
```

The request and grant lines are often called **HOLD** and **HLDA**.

## 3. Transfer Modes

| Mode | Behaviour | Effect on CPU | Use |
| :--- | :--- | :--- | :--- |
| Burst (block) | Keeps the bus for the whole block | Blocked from the bus until done | Disks |
| Cycle stealing | One word, then returns the bus | Slightly slowed | Slower devices |
| Transparent | Uses only cycles when the CPU does not need the bus | No slowing | Lowest throughput |

The CPU can keep executing from its cache even while the DMAC holds the bus.

**Fly-by** transfers move data device to memory in one bus cycle; **two cycle** transfers read into the DMAC then write.

## 4. Worked Example 1: CPU Overhead

A 500 MHz CPU; disk at 4 MB/s ($4 \times 10^6$ B/s) moving 8 KB (8192 B) blocks. DMA setup costs 1000 cycles and the completion interrupt 500 cycles.

```python
clock, rate, block = 500e6, 4e6, 8192
blocks = rate / block
used = blocks * (1000 + 500)
print(f"{blocks:.2f} blocks/s, {used:.0f} cycles/s, {used / clock * 100:.3f} % of CPU")
```

Output:

```text
488.28 blocks/s, 732422 cycles/s, 0.146 % of CPU
```

Compare with polling the same disk (5%).

## 5. Worked Example 2: Cycle Stealing and Burst

A device sends 9600 bytes per second. The memory cycle is 1 microsecond and each byte steals one cycle.

- Cycles stolen per second: 9600, that is 9.6 ms of bus time.
- Slowdown: $9600 / 1\,000\,000 = 0.96\%$.
- A burst of 4096 bytes would hold the bus for $4096$ microseconds $\approx 4.1$ ms at a stretch, if the data were already buffered.

## 6. Issues

- **Cache coherence:** DMA writes memory while the cache holds old data. Fix by invalidating or flushing lines, or with bus snooping.
- **Virtual memory:** pages being transferred must stay pinned, and addresses must be physical (or translated by an IOMMU).
- **IO processor (channel):** a DMA controller that can run its own IO programs.

## Comparison of IO Methods

| Method | CPU role | Interrupts | Best for |
| :--- | :--- | :--- | :--- |
| Programmed | Moves every word, polls | None | Simple, predictable |
| Interrupt driven | Moves every word | One per word | Slow devices |
| DMA | Setup only | One per block | Bulk transfers |

## 6. Worked Example 3: Interrupt IO Versus DMA

Move 1024 words. Each interrupt costs 200 cycles. DMA costs 1000 cycles of setup plus one 200 cycle interrupt.

```python
words, per_interrupt, setup = 1024, 200, 1000
interrupt_io = words * per_interrupt
dma = setup + per_interrupt
print("interrupt driven:", interrupt_io, "cycles")
print("DMA             :", dma, "cycles")
print(f"ratio           : {interrupt_io / dma:.1f}")
for n in (1, 6, 7):
    print(f"{n} words: interrupt {n * per_interrupt}, DMA {dma}")
```

Output:

```text
interrupt driven: 204800 cycles
DMA             : 1200 cycles
ratio           : 170.7
1 words: interrupt 200, DMA 1200
6 words: interrupt 1200, DMA 1200
7 words: interrupt 1400, DMA 1200
```

DMA pays off only when the block is large enough to cover its setup cost: here from 7 words upward (6 words is a tie).

## Common Mistakes

- Saying DMA uses no bus. It competes with the CPU for it.
- Saying cycle stealing interrupts the program. No state is saved; the CPU just waits a cycle.
- Forgetting the completion interrupt.

## Exam notes

**Memorise:** the registers, the handshake and the three modes.

**Likely questions**

- *Burst versus cycle stealing?* Whole block at once versus one word per bus grant.
- *Who generates addresses during DMA?* The DMAC.
- *Why is DMA faster?* No instruction fetches per word.
