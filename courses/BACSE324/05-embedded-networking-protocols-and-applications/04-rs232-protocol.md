---
title: "RS-232 Protocol"
summary: "Covers TIA/EIA-232 voltage levels, DB-9 pinout, DTE and DCE, null modem wiring, hardware and software flow control, MAX232 level shifting, distance limits, and comparison with RS-422 and RS-485."
---

# RS-232 Protocol

**RS-232** (formally **TIA/EIA-232**) is a standard for **serial, point-to-point, full-duplex** links between two devices.

- It defines **voltages, signals and connector use**.

- It does not itself define the byte format. In practice it carries **asynchronous UART frames** (start, data, parity, stop).

- It is **single-ended**: every signal is measured against a shared ground.

---

## 1. Voltage Levels

RS-232 logic is **bipolar** and **inverted** compared with TTL or CMOS.

| Meaning | Logic | RS-232 at receiver | 5 V UART pin | 3.3 V UART pin |
|---|---|---|---|---|
| **Mark** (idle, stop bit) | 1 | **−3 V to −15 V** | about 5 V | about 3.3 V |
| **Space** (start bit) | 0 | **+3 V to +15 V** | about 0 V | about 0 V |
| Undefined | none | −3 V to +3 V | | |

- A driver must produce at least about ±5 V into the load, leaving a 2 V noise margin.

- **Control lines** (RTS, CTS, DTR and others) are **asserted (ON) when positive** and OFF when negative.

> [!CAUTION]
> Never connect an RS-232 port directly to a 3.3 V or 5 V MCU UART pin. The voltages can destroy the MCU, and the logic is inverted anyway.

---

## 2. DB-9 (DE-9) Pinout

Pin names are written from the **DTE** point of view.

| Pin | Signal | Full name | Direction at DTE | Purpose |
|---|---|---|---|---|
| 1 | DCD | Data Carrier Detect | Input | Modem has a carrier |
| 2 | RXD | Received Data | Input | Data into DTE |
| 3 | TXD | Transmitted Data | Output | Data out of DTE |
| 4 | DTR | Data Terminal Ready | Output | DTE is ready |
| 5 | GND | Signal Ground | Common | Voltage reference |
| 6 | DSR | Data Set Ready | Input | DCE is ready |
| 7 | RTS | Request To Send | Output | Flow control |
| 8 | CTS | Clear To Send | Input | Flow control |
| 9 | RI | Ring Indicator | Input | Telephone ringing |

- A minimal link needs only **TXD, RXD and GND**.

---

## 3. DTE, DCE and the Null Modem

- **DTE** (Data Terminal Equipment): the end that uses the data, such as a PC. Usually a male DB-9.

- **DCE** (Data Communication Equipment): the link equipment, such as a modem. Usually female.

- **DTE to DCE:** straight-through cable, pin 2 to 2 and 3 to 3.

- **DTE to DTE:** both would transmit on pin 3, so a **null modem** (crossover) is needed.

```text
   DTE A                     DTE B
   2 RXD  <----------------  3 TXD
   3 TXD  ---------------->  2 RXD
   5 GND  -----------------  5 GND
   7 RTS  ---------------->  8 CTS
   8 CTS  <----------------  7 RTS
   4 DTR  ---------------->  6 DSR  (often also 1 DCD)
   6 DSR  <----------------  4 DTR
```

---

## 4. Flow Control

Flow control stops a fast sender from overflowing a slow receiver.

### 4.1 Hardware Flow Control (RTS/CTS)

```mermaid
sequenceDiagram
    participant S as Sender
    participant R as Receiver
    S->>R: RTS asserted
    R-->>S: CTS asserted (ready)
    S->>R: Data bytes
    R-->>S: CTS removed (buffer nearly full)
    Note over S: Pause transmission
    R-->>S: CTS asserted again
    S->>R: Remaining data
    S->>R: RTS removed (finished)
```

- This is the classic request-and-grant handshake.

- Many modern devices use the pair symmetrically: each side asserts its RTS to mean "I can receive", which drives the other side's CTS.

### 4.2 Software Flow Control (XON/XOFF)

- The receiver sends **XOFF** (`0x13`) to pause and **XON** (`0x11`) to resume.

| Feature | RTS/CTS | XON/XOFF |
|---|---|---|
| Extra wires | Two | None |
| Reaction | Fast | Delayed by transmission time |
| Binary data | Safe | Unsafe unless control bytes are escaped |

---

## 5. MAX232 and MAX3232 Level Shifters

The chip does two jobs: **changes voltage** and **inverts logic**.

- **MAX232:** single 5 V supply.

- **MAX3232:** 3.0 to 5.5 V supply, so it suits 3.3 V MCUs.

- Internal **charge pumps** with external capacitors make the positive and negative rails. One doubles the supply, the other inverts it.

- A MAX232 has two drivers and two receivers.

- Classic MAX232 uses capacitors of about 1 µF; check the datasheet of the variant you use.

```text
MCU TXD (P3.1) ---> T1IN   MAX232   T1OUT ---> DB-9 pin 2 or 3
MCU RXD (P3.0) <--- R1OUT  MAX232   R1IN  <--- DB-9 pin 3 or 2
MCU GND ------------------------------------- DB-9 pin 5
```

- Which DB-9 pin takes T1OUT depends on the role: a board wired as **DCE** drives pin 2; a board wired as **DTE** drives pin 3.

### 5.1 8051 Transmit Example

Illustrative code (not run on hardware). It assumes an 11.0592 MHz crystal and 9600 baud, 8N1.

```c
#include <reg51.h>

void uart_init(void)
{
    TMOD = (TMOD & 0x0F) | 0x20;   /* Timer 1, mode 2 (auto-reload) */
    TH1  = 0xFD;                   /* 9600 baud, SMOD = 0 */
    SCON = 0x50;                   /* mode 1, receiver enabled */
    TR1  = 1;
}

void uart_send(char c)
{
    SBUF = c;
    while (!TI) { }
    TI = 0;
}
```

$$\text{Baud} = \frac{2^{SMOD}}{32} \times \frac{11.0592\times10^6}{12 \times (256 - TH1)}$$

With `TH1 = 0xFD` this gives exactly **9600**; setting SMOD = 1 gives **19200**.

---

## 6. Distance and Speed

- A common rule is **about 15 m (50 ft) at up to 19.2 kbit/s**.

- The real limit is **cable capacitance**: the standard allows about 2500 pF. Low-capacitance cable can go further, and higher rates need shorter cables.

- The standard itself targets rates up to 20 kbit/s. Modern transceivers commonly run at 115.2 kbit/s or more over short cables.

**Timing:** one bit at 9600 is 104.17 µs; at 115200 it is 8.68 µs. With 8N1 framing, 9600 baud carries 960 bytes/s, so 1024 bytes take 1.07 s.

---

## 7. RS-232 vs RS-422 vs RS-485

| Feature | RS-232 | RS-422 | RS-485 |
|---|---|---|---|
| Signalling | Single-ended | Differential | Differential |
| Topology | Point-to-point | One driver, up to 10 receivers | Multipoint bus |
| Nodes | 2 | 1 + 10 | 32 unit loads (more with low-load transceivers) |
| Duplex | Full | Full (separate pairs) | Half (2-wire) or full (4-wire) |
| Max length | About 15 m | About 1200 m | About 1200 m |
| Max rate | Low (about 20 kbit/s by the standard) | 10 Mbit/s | 10 Mbit/s or more |
| Noise immunity | Low | High | High |

The maximum rate and maximum length of RS-422 or RS-485 cannot be had together.

### 7.1 RS-485 and Modbus

- **RS-485** is only the electrical layer. **Modbus RTU** is a protocol commonly carried on it.

- One master polls slaves by address. Only one device may drive the pair at a time, so firmware must switch the transceiver's **driver enable**.

- Terminate both ends (typically 120 Ω) and add bias resistors so the idle bus reads as a defined level.

---

## 8. Common Mistakes

- **Treating +12 V as logic 1.** It is logic 0.

- **Swapping TXD and RXD** or using a straight cable between two DTEs.

- **Omitting ground.** Single-ended signals then have no reference.

- **Using a 5 V-only MAX232 on a 3.3 V board** and feeding 5 V logic into the MCU.

- **Mismatched baud or frame format.**

- **Calling RS-232 a bus.** It is point-to-point.

---

## 9. Exam Notes

### Checklist

- [ ] Mark −3 to −15 V = 1; space +3 to +15 V = 0.
- [ ] All nine DB-9 pins.
- [ ] DTE, DCE, null modem crossover.
- [ ] RTS/CTS and XON (`0x11`) / XOFF (`0x13`).
- [ ] MAX232 charge pump and inversion.
- [ ] RS-232, 422, 485 comparison.

### Likely Questions

1. **Q: Why is a MAX232 needed?**
   **A:** To convert between MCU logic levels and inverted bipolar RS-232 levels.

2. **Q: When is a null modem used?**
   **A:** To connect two DTE devices by crossing transmit and receive (and handshake) lines.

3. **Q: Why does RS-485 reach farther than RS-232?**
   **A:** Differential signalling rejects common-mode noise and ground offset.

4. **Q: What voltage is on an idle RS-232 TXD line?**
   **A:** A negative (mark) level, between −3 V and −15 V at the receiver.

5. **Q: Which pins form the minimum link?**
   **A:** 2 (RXD), 3 (TXD) and 5 (GND).
