---
title: "IO Fundamentals, Programmed IO and Interrupts"
summary: "IO interfaces, memory mapped versus isolated IO, handshaking, polling, interrupts and priority schemes."
---

# IO Fundamentals, Programmed IO and Interrupts

Peripherals differ from the CPU in speed, data format and signalling. An **IO interface (module)** sits between them: it decodes addresses, buffers data, reports status and converts signals.

```mermaid
flowchart LR
    CPU["CPU"] <-->|"address, data, control bus"| IF["IO interface: data, status, control registers"]
    IF <--> DEV["Device"]
```

## 1. Addressing IO

| Point | Memory mapped IO | Isolated (port mapped) IO |
| :--- | :--- | :--- |
| Address space | Shared with memory | Separate |
| Instructions | Ordinary LOAD and STORE | IN and OUT |
| Memory space | Some is lost to IO | All available |
| Control line | Not needed | IO or memory signal |
| Used by | ARM | x86 (has both) |

## 2. Asynchronous Transfer

- **Strobe:** one control line says "data is valid". No confirmation.
- **Handshake:** request and acknowledge lines.

```mermaid
sequenceDiagram
    participant S as Source
    participant D as Destination
    S->>D: put data, raise Data Valid
    D->>S: take data, raise Data Accepted
    S->>D: drop Data Valid
    D->>S: drop Data Accepted
```

## 3. Programmed IO (Polling)

The CPU does everything: it repeatedly reads the status register until the device is ready, then moves one item.

```mermaid
flowchart TD
    A["Issue command"] --> B["Read status"]
    B --> C{"Ready?"}
    C -->|"no"| B
    C -->|"yes"| D["Transfer one word"]
    D --> E{"More?"}
    E -->|"yes"| B
    E -->|"no"| F["Done"]
```

Simple, but the CPU is stuck **busy waiting**.

## 4. Interrupt Driven IO

The CPU starts the operation and continues. The device raises an **interrupt** when ready.

1. Device asserts the interrupt request.
2. CPU finishes the current instruction and checks that interrupts are enabled.
3. CPU acknowledges, saves PC and status.
4. CPU loads the address of the **interrupt service routine (ISR)**.
5. ISR saves the registers it uses, transfers data, restores them.
6. Return from interrupt restores status and PC.

| Kind | Source |
| :--- | :--- |
| Hardware maskable | Devices, can be disabled |
| Non maskable | Serious faults such as power failure |
| Software | An instruction (SVC on ARM) |
| Exception | Error inside an instruction |

## 5. Identifying the Device and Priority

| Method | How | Speed and flexibility |
| :--- | :--- | :--- |
| Software polling | One ISR reads each status in priority order | Slow, easy to reorder |
| Daisy chain | Acknowledge passes device to device; the first requester keeps it | Fast, priority fixed by position |
| Priority encoder with mask register | Hardware encodes the highest request | Fastest, flexible |
| Vectored interrupt | Device supplies a vector number that indexes a table of ISR addresses | No searching |

**Non vectored:** jump to one fixed address, then find the source by polling.

```mermaid
flowchart LR
    CPU["CPU"] -->|"INTACK"| D1["Device 1"]
    D1 -->|"pass on"| D2["Device 2"]
    D2 -->|"pass on"| D3["Device 3"]
```

## 6. Worked Example 1: Polling Overhead

A 500 MHz CPU, each poll costs 100 cycles.

- A mouse polled 30 times a second.
- A disk delivering 4 MB/s in 16-byte units, polled once per unit.

```python
clock, cost = 500e6, 100
for name, polls in (("mouse", 30), ("disk", 4e6 / 16)):
    print(f"{name:5s} {polls:9.0f} polls/s  {polls * cost / clock * 100:.4f} % of CPU")
```

Output:

```text
mouse        30 polls/s  0.0006 % of CPU
disk     250000 polls/s  5.0000 % of CPU
```

## 7. Worked Example 2: Interrupt Overhead

Same disk, but active only 5% of the time, with 500 cycles per interrupt. While active there are 250000 interrupts per second, using $250000 \times 500 / 500\,000\,000 = 25\%$ of the CPU, so on average $25\% \times 0.05 = 1.25\%$. Polling would cost 5% **all the time**, since the CPU does not know when the disk is active. For such fast devices DMA is better still.

## 8. Worked Example 3: Priority With a Mask

Four interrupt lines, line 0 highest. A request is served only if its mask bit is 1. Hardware computes request AND mask and a priority encoder picks the winner.

```python
def pick(request, mask):
    active = request & mask
    if not active:
        return None
    return next(i for i in range(4) if active >> i & 1)

for request, mask in ((0b1010, 0b1111), (0b1010, 0b1101), (0b1000, 0b0111)):
    print(f"request={request:04b} mask={mask:04b} -> serve line {pick(request, mask)}")
```

Output:

```text
request=1010 mask=1111 -> serve line 1
request=1010 mask=1101 -> serve line 3
request=1000 mask=0111 -> serve line None
```

The bits are written with line 3 on the left. In the second case line 1 is masked, so line 3 is served. In the third nothing is served and the request stays pending.

**Nested interrupts:** an ISR may re-enable interrupts so that a higher priority device can interrupt it. Each level saves its own PC and status on the stack, and returns in reverse order.

## Common Mistakes

- Saying interrupts have no cost. Saving and restoring state takes time.
- Saying polling is always worse. For a very fast, always busy device it can be cheaper.
- Saying the CPU stops in the middle of an instruction.

## Exam notes

**Memorise:** the interrupt sequence and the two comparison tables.

**Likely questions**

- *Vectored versus polled?* The device identifies itself versus software searches.
- *Drawback of daisy chain?* Far devices can starve.
- *Why is memory mapped IO convenient?* All memory instructions work on devices.
