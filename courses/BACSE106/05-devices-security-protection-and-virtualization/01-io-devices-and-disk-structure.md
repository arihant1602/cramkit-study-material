---
title: "I-O Device Management and Disk Structure"
summary: "Device controllers and drivers, polling, interrupts and DMA, the kernel I-O subsystem, disk geometry, logical block addressing and access time."
---

# I-O Device Management and Disk Structure

The OS hides very different devices behind common interfaces.

---

## 1. I/O Hardware and Software

A device connects through a **port** or **bus** to a **controller** with registers: status, control, data in, data out. The CPU reaches them by special I/O instructions or **memory mapped I/O**.

```mermaid
flowchart TB
    A["Application"] --> S["Kernel I/O subsystem"]
    S --> D["Device driver"]
    D --> C["Device controller"]
    C --> H["Device"]
    H -->|"interrupt"| D
```

| Technique | Idea |
| :--- | :--- |
| Polling | CPU repeatedly reads the status register |
| Interrupt driven | device signals when ready |
| DMA | controller transfers a block to memory, then interrupts |

### Device classes

| Class | Examples | Access |
| :--- | :--- | :--- |
| Block | disk, SSD | read, write, seek |
| Character | keyboard, serial port | get, put |
| Network | NIC | sockets |

### Kernel I/O services

| Service | Purpose |
| :--- | :--- |
| Scheduling | order requests |
| Buffering | match speeds and transfer sizes |
| Caching | keep copies in faster memory |
| Spooling | queue output for a one-at-a-time device such as a printer |
| Error handling and protection | retry, report, forbid direct I/O by users |

---

## 2. Disk Structure

A hard disk has **platters** with two surfaces. Each surface has concentric **tracks** divided into **sectors**. Tracks at the same radius on all surfaces form a **cylinder**. A **read-write head** on each surface moves together on an arm.

```text
      platter:   ( ( ( sector ) ) )   <- tracks
      cylinder = same track number on every surface
```

The disk is presented as a one dimensional array of **logical blocks**. With classic geometry:

$$LBA = (C \times H + h) \times S + (s - 1)$$

where $H$ is heads per cylinder, $S$ sectors per track, and sectors are numbered from 1.

### Worked example

$H = 4$, $S = 32$. Cylinder 10, head 2, sector 5: $(10 \times 4 + 2) \times 32 + 4 = 1348$.

---

## 3. Access Time

$$T = \text{seek} + \text{rotational latency} + \text{transfer}$$

- **Seek time:** move the arm to the cylinder.
- **Rotational latency:** wait for the sector. Average is half a rotation.
- **Transfer time:** read the data.

### Worked example

7200 rpm, average seek 9 ms, transfer rate 100 MB/s ($10^8$ bytes per second), request of 4096 bytes.

| Part | Calculation | Time |
|:---:|:---:|:---:|
| Seek | given | 9.000 ms |
| Latency | half of 60/7200 s | 4.167 ms |
| Transfer | 4096 / 10^8 s | 0.041 ms |
| Total | sum | 13.208 ms |

Seek and rotation dominate, which is why **scheduling** and **sequential layout** matter.

SSDs have no moving parts, so there is no seek or rotation.

---

## Common Mistakes

- **Using a full rotation for average latency.** Use half.
- **Using RPM directly.** One rotation takes $60/\text{rpm}$ seconds.
- **Confusing track, sector and cylinder.**

---

## Exam notes

**Memorise**

- Access time formula, average latency $= 30/\text{rpm}$ seconds.
- Polling, interrupt, DMA.

**Likely questions**

1. **What is a cylinder?**
   - All tracks at one arm position.

2. **What is spooling?**
   - Holding output for a device that serves one job at a time.

3. **Average rotational latency at 6000 rpm?**
   - 5 ms.

4. **Role of a device driver?**
   - To translate generic requests into controller commands.
