---
title: "Controller Area Network (CAN)"
summary: "CAN bus architecture, standard and extended frames, arbitration, bit stuffing, error handling and automotive use."
---

# Controller Area Network (CAN)

## The idea

A car has many electronic control units (ECUs): engine, brakes, airbags, doors. Wiring each pair would need kilometres of cable. **CAN** (Bosch, ISO 11898) lets all of them share one twisted pair and makes sure the most urgent message goes first.

## Features

- Multi master, broadcast, **message based** (an identifier names the content, not a destination).
- Differential two wire bus: CANH and CANL, 120 ohm terminator at each end.
- Up to **1 Mbit/s** (about 40 m at full speed; longer at lower rates).
- Non-destructive priority arbitration.
- Strong error detection and automatic retransmission.

## Architecture

```mermaid
flowchart LR
    T1["120 ohm"] --- BUS["CANH and CANL twisted pair"]
    BUS --- T2["120 ohm"]
    BUS --- A["Node: transceiver"]
    BUS --- B["Node: transceiver"]
    A --- AC["CAN controller"] --- AM["Microcontroller with sensors and actuators"]
    B --- BC["CAN controller"] --- BM["Microcontroller"]
```

| Layer | Done by |
| --- | --- |
| Application | Microcontroller software |
| Data link: framing, arbitration, errors | CAN controller |
| Physical: voltage levels | Transceiver |

**Levels:** **dominant** = logic 0 (CANH and CANL differ by about 2 V); **recessive** = logic 1 (both near 2.5 V). Dominant overrides recessive.

## Frame types

Data, remote (request), error and overload frames.

## Data frame

```text
Standard: SOF | ID(11) | RTR | IDE | r0 | DLC(4) | Data(0-64) | CRC(15) | del | ACK | del | EOF(7)
Extended: SOF | ID(11) | SRR | IDE | ID(18) | RTR | r1 r0 | DLC(4) | Data(0-64) | CRC(15) | del | ACK | del | EOF(7)
```

Followed by a 3 bit intermission.

| Point | Standard (2.0A) | Extended (2.0B) |
| --- | --- | --- |
| Identifier | 11 bits, 2048 values | 29 bits, about 537 million |
| IDE bit | Dominant | Recessive |
| Frame bits, 8 data bytes (no stuffing, no intermission) | 108 | 128 |
| Effect | Less overhead, lower latency | Larger networks and structured IDs (used by J1939), slightly slower |

A standard frame wins arbitration against an extended frame with the same leading 11 bits.

## Arbitration

All nodes that want to send start together and transmit their identifier MSB first while listening. A node that sends recessive (1) but reads dominant (0) stops and becomes a receiver. So the **lowest identifier has the highest priority**, and the winner's frame is not damaged.

### Worked example 1

Node A sends ID 65AH, node B sends 63FH.

```text
bit:      1 2 3 4 5 6 7 8 9 10 11
65AH:     1 1 0 0 1 0 1 1 0 1  0
63FH:     1 1 0 0 0 1 1 1 1 1  1
```

They differ first at bit 5: B sends 0, A sends 1. **A loses and B continues.** A retries after B's frame.

## Bit stuffing

After five equal bits the sender inserts one opposite bit, so receivers stay synchronised. It applies from SOF to the end of the CRC.

### Worked example 2: frame time

Standard frame with $n$ data bytes: $44 + 8n$ bits, plus 3 for intermission. Worst case stuff bits $= \lfloor (34 + 8n - 1)/4 \rfloor$.

For $n = 8$: $108 + 3 = 111$ bits, plus 24 stuff bits $= 135$ bits. At 500 kbit/s that is **270 microseconds**.

Payload efficiency is $64/135 = 47$ percent. For $n = 1$ it is only $8/65 = 12$ percent.

## Error handling

| Check | Detects |
| --- | --- |
| Bit monitoring | Sent bit differs from the bus |
| Bit stuffing | Six equal bits |
| CRC | Corrupted data |
| Form | Illegal value in a fixed field |
| Acknowledge | No node acknowledged |

A node that detects an error sends an **error frame** and the message is resent. Error counters move a faulty node from **error active** to **error passive** to **bus off**, so it cannot jam the network.

## Limitations

- Only 8 data bytes per classic frame (**CAN FD** allows 64 at higher data rates).
- At most 1 Mbit/s, and speed falls with length.
- Low priority messages can be starved under heavy load.
- No built-in encryption or sender authentication, so an intruder on the bus can spoof messages.
- No guaranteed time slots (TTCAN and FlexRay address this).

Real effect: a camera image of 100 KB would need $102400/8 = 12800$ frames, about 3.5 s at 500 kbit/s. Video therefore uses automotive Ethernet.

## Design example: vehicle body network

| Message | ID (hex) | Priority | Period |
| --- | --- | --- | --- |
| Steering angle | 050 | Highest | 10 ms |
| Wiper command | 200 | Medium | 100 ms |
| Window command | 300 | Low | on event |
| Air conditioning and lights | 400 | Lowest | 500 ms |

```mermaid
flowchart LR
    S["Steering ECU"] --- BUS["CAN bus"]
    W["Wiper ECU"] --- BUS
    D["Door and window ECU"] --- BUS
    H["Climate and light ECU"] --- BUS
    G["Gateway to engine bus and diagnostics"] --- BUS
```

Each node's loop: read inputs, send on change or period; on reception, accept by ID filter, act on actuators.

## I2C versus CAN

| Point | I2C | CAN |
| --- | --- | --- |
| Range | On a board | Across a vehicle or machine |
| Signal | Single ended with clock | Differential, no clock line |
| Selection | Slave address | Message identifier |
| Priority | Arbitration only | Core feature |
| Errors | ACK only | Five mechanisms |

## Common mistakes

- Saying CAN frames carry a destination address.
- Saying a higher ID means higher priority.
- Forgetting termination resistors.
- Confusing the controller with the transceiver.

## Exam notes

**Memorise:** frame fields, dominant and recessive, arbitration, five error checks, limitations.

**Likely questions**

1. *Which wins, 100H or 0FFH?* 0FFH.
2. *Why differential signalling?* Noise affects both wires equally and cancels.
3. *Maximum classic data?* 8 bytes.
4. *Purpose of the ACK slot?* At least one receiver confirms correct reception.
