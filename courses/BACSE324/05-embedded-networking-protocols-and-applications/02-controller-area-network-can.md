---
title: "Controller Area Network (CAN)"
summary: "Covers the CAN differential bus, bitwise arbitration, standard and extended frames, bit stuffing and CRC, error handling and fault confinement, CAN FD, bit timing and bus-load numericals."
---

# Controller Area Network (CAN)

**CAN** is a multi-master serial bus designed by Bosch in the 1980s for vehicles, standardised as **ISO 11898**. It replaces many point-to-point wires with one shared twisted pair.

- **Message-based:** a frame carries an **identifier** that names the data, not a destination address. Every node hears every frame and filters what it needs.

- **Priority by identifier:** the lower the ID, the higher the priority.

- **Robust:** differential signalling, five error checks and automatic isolation of faulty nodes.

---

## 1. Physical Layer

```text
    Node 1            Node 2            Node 3
  [ MCU      ]      [ MCU      ]      [ MCU      ]
  [ CAN ctrl ]      [ CAN ctrl ]      [ CAN ctrl ]
  [ Xcvr     ]      [ Xcvr     ]      [ Xcvr     ]
     |   |             |   |             |   |
CAN_H+---|-------------+---|-------------+---|----+
         |                 |                 |    [120 ohm at each end]
CAN_L----+-----------------+-----------------+----+
```

- The **controller** handles framing, arbitration and errors. The **transceiver** (for example TJA1050 or MCP2551) converts TXD and RXD to bus voltages.

- Place **120 Ω** at **both physical ends** only. With power off you should measure about 60 Ω between CAN_H and CAN_L. Termination stops reflections.

| Bus state | Logic | CAN_H | CAN_L | Difference |
|---|---|---|---|---|
| **Dominant** | 0 | about 3.5 V | about 1.5 V | about 2 V |
| **Recessive** | 1 | about 2.5 V | about 2.5 V | about 0 V |

- These are high-speed CAN (ISO 11898-2) levels.

- **Dominant overrides recessive.** This is a wired-AND.

- **Noise immunity:** noise hits both twisted wires almost equally, and the receiver looks only at the difference.

- **Speed against length:** classic CAN reaches 1 Mbit/s at about 40 m, and about 500 m at 125 kbit/s. Each bit must survive a round trip, so longer buses must be slower.

---

## 2. Arbitration (CSMA/CR)

CAN uses **CSMA with Collision Resolution** on the message priority (also written CSMA/CA or CSMA/CD+AMP).

1. A node waits for an idle bus.
2. Nodes that start together send their IDs, MSB first.
3. Each node monitors the bus.
4. A node that sends recessive (1) but reads dominant (0) stops and becomes a receiver.

The winner loses **no time and no bits**. This is why it is called **non-destructive**.

### Worked Trace

Node A sends ID `0x65` and node B sends ID `0x67`.

| ID bit | 10 | 9 | 8 | 7 | 6 | 5 | 4 | 3 | 2 | 1 | 0 |
|---|---|---|---|---|---|---|---|---|---|---|---|
| A (`0x65`) | 0 | 0 | 0 | 0 | 1 | 1 | 0 | 0 | 1 | **0** | 1 |
| B (`0x67`) | 0 | 0 | 0 | 0 | 1 | 1 | 0 | 0 | 1 | **1** | off |
| Bus | 0 | 0 | 0 | 0 | 1 | 1 | 0 | 0 | 1 | **0** | 1 |

At bit 1, B sends 1 and reads 0, so **B loses**. A finishes its frame and B retries afterwards.

- A data frame beats a remote frame with the same ID, because its RTR bit is dominant.

- A standard frame beats an extended frame with the same first 11 bits, because extended frames send recessive SRR and IDE there.

- Two nodes must never send **data frames with the same ID**: arbitration cannot separate them and a bit error follows.

---

## 3. Data Frame

### 3.1 CAN 2.0A (Standard, 11-bit ID)

| Field | Bits | Meaning |
|---|---|---|
| SOF | 1 | Dominant start bit; all nodes synchronise on it |
| Identifier | 11 | Priority and message meaning |
| RTR | 1 | 0 = data, 1 = remote |
| IDE | 1 | 0 = standard format |
| r0 | 1 | Reserved |
| DLC | 4 | Data length code |
| Data | 0 to 64 | 0 to 8 bytes |
| CRC sequence | 15 | Error check |
| CRC delimiter | 1 | Recessive |
| ACK slot | 1 | Transmitter sends 1; receivers that got a good CRC drive 0 |
| ACK delimiter | 1 | Recessive |
| EOF | 7 | Recessive |
| IFS (intermission) | 3 | Gap before the next frame |

- **Arbitration field:** ID and RTR. **Control field:** IDE, r0 and DLC.

- Total from SOF to EOF is $44 + 8n$ bits for $n$ data bytes, **before stuffing**.

### 3.2 CAN 2.0B (Extended, 29-bit ID)

```text
SOF | ID 28..18 (11) | SRR | IDE=1 | ID 17..0 (18) | RTR | r1 | r0 | DLC | Data | CRC | ACK | EOF
```

- **SRR** (substitute remote request) is recessive.

- Total is $64 + 8n$ bits before stuffing.

---

## 4. Other Frame Types

| Frame | Sent by | Structure | Purpose |
|---|---|---|---|
| **Remote** | A node wanting data | Data frame with RTR = 1 and no data field | Request the message with that ID |
| **Error** | Any node detecting an error | Error flag (6 bits, overlapping up to 12) + 8 recessive delimiter | Destroy the bad frame so everyone discards it |
| **Overload** | A busy receiver | 6 dominant flag + 8 recessive delimiter, sent during the intermission | Delay the next frame |

Data frames and remote frames are separated by the intermission. Error frames start at once, inside the faulty frame.

---

## 5. Bit Stuffing and CRC

### 5.1 Stuffing Rule

After **5 identical bits**, the transmitter inserts **one opposite bit**. Receivers delete it.

- **Why:** CAN uses NRZ coding, so edges are needed for resynchronisation.

- **Where:** from SOF to the end of the CRC sequence. Not in the delimiters, ACK or EOF.

- A stuff bit counts as the first bit of the next run.

```text
Data:     1 1 1 1 1     0 0 0 0      1 1 1 1      0
On wire:  1 1 1 1 1 [0] 0 0 0 0 [1]  1 1 1 1 [0]  0
```

### 5.2 CRC-15

Polynomial:

$$x^{15} + x^{14} + x^{10} + x^8 + x^7 + x^4 + x^3 + 1 \quad (\texttt{0x4599})$$

It is computed over the unstuffed bits from SOF to the end of the data.

**Computed example:** ID `0x123`, DLC = 2, data `AB CD`.

- Bits from SOF to data: $1 + 11 + 3 + 4 + 16 = 35$.
- CRC-15 = `0x7F3C`.
- Stuff bits needed over the 50 bits (35 + 15): **2**.
- Length from SOF to EOF: $44 + 16 + 2 = 62$ bits. With intermission: **65 bits**.

### 5.3 Worst-Case Frame Length

The first stuff bit needs 5 bits, and each later one needs only 4 more. With $g$ stuffable bits, the maximum is $\lfloor (g-1)/4 \rfloor$.

- **Standard:** $g = 34 + 8n$.
- **Extended:** $g = 54 + 8n$.

| Data bytes | Standard, no stuffing | Standard worst + IFS | Extended, no stuffing | Extended worst + IFS |
|---|---|---|---|---|
| 0 | 44 | 55 | 64 | 80 |
| 1 | 52 | 65 | 72 | 90 |
| 2 | 60 | 75 | 80 | 100 |
| 4 | 76 | 95 | 96 | 120 |
| 8 | 108 | **135** | 128 | **160** |

The "no stuffing" columns exclude the 3-bit intermission.

---

## 6. Numericals: Frame Time and Bus Load

**Frame time:** an 8-byte standard frame at 500 kbit/s, worst case:

$$t = \frac{135}{500{,}000} = 270\ \mu\text{s}$$

**Bus load** at 500 kbit/s with periodic messages (worst-case lengths):

| Message | ID | Bytes | Period | Bits | Bits/s |
|---|---|---|---|---|---|
| Engine | `0x0C0` | 8 | 10 ms | 135 | 13,500 |
| ABS | `0x1A0` | 6 | 20 ms | 115 | 5,750 |
| Body | `0x3B0` | 4 | 100 ms | 95 | 950 |
| Diagnostics | `0x500` | 8 | 500 ms | 135 | 270 |

$$\text{Load} = \frac{20{,}470}{500{,}000} = 4.09\%$$

At 125 kbit/s the same traffic loads the bus **16.4%**.

**Payload efficiency:** 64 data bits in a worst-case 135-bit frame is 47.4%, or about 237 kbit/s of useful data at 500 kbit/s.

---

## 7. Error Handling and Fault Confinement

### 7.1 Five Error Checks

| Error | Detected when |
|---|---|
| **Bit** | A transmitter reads a level different from what it sent (not during arbitration or the ACK slot) |
| **Stuff** | 6 identical bits appear in a stuffed region |
| **CRC** | Calculated and received CRC differ |
| **Form** | A fixed-form field (delimiter, EOF) has an illegal bit |
| **ACK** | The transmitter sees no dominant bit in the ACK slot |

After an error frame, the sender **retransmits automatically**.

### 7.2 Error Counters and States

Each node keeps a **TEC** (transmit error counter) and **REC** (receive error counter).

- A transmit error usually adds 8 to TEC. A receive error usually adds 1 to REC (8 in some severe cases).

- Successful frames decrease the counters, so an occasional error is forgiven.

```mermaid
stateDiagram-v2
    [*] --> ErrorActive
    ErrorActive --> ErrorPassive : TEC or REC above 127
    ErrorPassive --> ErrorActive : both 127 or below
    ErrorPassive --> BusOff : TEC above 255
    BusOff --> ErrorActive : 128 x 11 recessive bits, then reset counters
```

| State | Behaviour |
|---|---|
| **Error Active** | Normal; sends **dominant** error flags |
| **Error Passive** | Sends **recessive** error flags, so it cannot destroy others' frames; waits an extra 8 bits before transmitting again |
| **Bus Off** | Stops driving the bus completely |

**Example:** a node with a broken transmitter adds 8 per failed attempt. It becomes passive after 16 failures (TEC = 128) and bus-off after 32 (TEC = 256), assuming no successes and the ordinary counting rules.

> [!NOTE]
> A lone node with nobody to acknowledge it becomes error passive but does not reach bus-off from ACK errors alone, because of a special exception in the counting rules.

---

## 8. Bit Timing

Each bit is split into **time quanta** ($T_q$).

```text
| SYNC_SEG |  PROP_SEG  | PHASE_SEG1 | PHASE_SEG2 |
|   1 Tq   |                        ^             |
                               sample point
```

$$T_q = \frac{BRP}{f_{clk}}, \quad N = \frac{t_{bit}}{T_q} = 1 + TSEG1 + TSEG2, \quad \text{Sample point} = \frac{1 + TSEG1}{N}$$

Here TSEG1 = PROP_SEG + PHASE_SEG1 and TSEG2 = PHASE_SEG2.

**Worked example:** 500 kbit/s, 16 MHz clock, BRP = 2.

- $T_q = 2 / 16\text{ MHz} = 125$ ns.
- $N = 2000 / 125 = 16$.
- For an 87.5% sample point: $1 + TSEG1 = 14$, so **TSEG1 = 13** and **TSEG2 = 2**.

Nodes resynchronise on edges by stretching PHASE_SEG1 or shortening PHASE_SEG2, by at most **SJW** quanta. BRP register encodings often store value minus one, so check the datasheet.

---

## 9. CAN FD

**CAN with Flexible Data-rate** upgrades the classic frame.

- Payload up to **64 bytes** instead of 8.

- **BRS** (bit rate switch): the data phase runs faster, commonly 2 to 5 Mbit/s, with up to 8 Mbit/s on suitable hardware. Arbitration stays at the slower nominal rate.

- **FDF** bit marks the FD format. **ESI** reports the sender's error state.

- Stronger CRC (17 or 21 bits).

- No remote frames.

- Classic-only controllers cannot share a bus with FD frames: they raise errors.

| Feature | Classic CAN | CAN FD | LIN |
|---|---|---|---|
| Max data | 8 B | 64 B | 8 B |
| Max rate | 1 Mbit/s | Faster data phase | 20 kbit/s |
| Access | Multi-master | Multi-master | Single master |
| Use | Powertrain, chassis | High-data ECUs, flashing | Windows, mirrors, seats |

---

## 10. Common Mistakes

- **"Higher ID means higher priority."** It is the reverse.

- **Termination at every node.** Only the two ends get 120 Ω.

- **Saying the ACK comes from the intended receiver.** Any node with a correct CRC acknowledges, so ACK does not prove the right node used the data.

- **Ignoring stuff bits** in timing calculations.

- **Stuffing the EOF.** EOF is deliberately unstuffed.

- **Treating dominant as 1.** Dominant is logic 0.

---

## 11. Exam Notes

### Checklist

- [ ] Differential pair, 120 Ω at both ends, dominant 0.
- [ ] Arbitration trace; lowest ID wins.
- [ ] Standard and extended frame fields.
- [ ] Stuffing after 5; CRC-15.
- [ ] Five error types; TEC, REC; active, passive, bus-off.
- [ ] Worst case: 135 bits (standard, 8 bytes).

### Likely Questions

1. **Q: Why is CAN arbitration non-destructive?**
   **A:** Dominant overrides recessive, so the winner's bits are unchanged and losers simply stop.

2. **Q: Which wins, ID `0x100` or `0x0FF`?**
   **A:** `0x0FF`, the lower value.

3. **Q: When does a node go bus-off?**
   **A:** When TEC exceeds 255.

4. **Q: Why is bit stuffing used?**
   **A:** To guarantee edges for resynchronisation in NRZ coding.

5. **Q: Minimum time for an 8-byte standard frame at 1 Mbit/s without stuffing, including intermission?**
   **A:** $(108 + 3)$ bits, so 111 µs.
