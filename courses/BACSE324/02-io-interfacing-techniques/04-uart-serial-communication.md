---
title: "UART Serial Communication"
summary: "Covers serial vs. parallel links, duplex modes, UART framing (LSB-first), baud vs. bit rate and payload throughput, 16× oversampling and clock drift tolerance, 8051 UART registers (SCON, SBUF, PCON.SMOD), exact TH1 baud tables, polling and interrupt Embedded C code, error flags, and RS232/MAX232 level shifting."
---

Moving 8 bits at once over parallel wires becomes expensive, bulky, and skew-prone beyond a few centimeters. **UART** (*Universal Asynchronous Receiver/Transmitter*) sends bytes **one bit at a time** over just two data wires (`TX`, `RX`) plus ground—with **no shared clock line**.

---

## 1. Serial Communication Basics

### 1.1 Serial vs. Parallel Transfer

| Criterion | **Serial** (UART, SPI, I2C) | **Parallel** (8-bit Data Bus) |
| :--- | :--- | :--- |
| **Wires needed** | Few (`1–4` data wires) | Many (`8, 16, 32` + control) |
| **Cost & PCB area** | Low | High |
| **Distance** | Long (meters to km w/ RS232/485) | Very short (cm; clock skew & crosstalk) |
| **Throughput per clock** | 1 bit per clock | $N$ bits per clock |

### 1.2 Synchronous vs. Asynchronous

- **Synchronous (SPI, I2C, USART sync):** Transmitter sends a **dedicated clock wire** alongside data. Higher speed, zero start/stop overhead.

- **Asynchronous (UART):** **No clock wire!** Both ends must agree beforehand on the **baud rate**, frame format, and parity—re-synchronizing on every byte's Start bit.

### 1.3 Duplex Modes

- **Simplex:** One-way only (e.g., radio broadcast, PC → printer).

- **Half-duplex:** Both ways, **one direction at a time** (e.g., walkie-talkie, RS-485).

- **Full-duplex:** Both ways **simultaneously** on separate `TX` and `RX` wires (standard **UART**!).

---

## 2. UART Frame Format, Baud Rate, and Throughput

### 2.1 Anatomy of a Standard Frame (`8N1`)

Line sits **HIGH (`1`, idle/mark)** when no data flows. Every byte wraps in framing bits:

```text
Idle   Start   D0  D1  D2  D3  D4  D5  D6  D7   [Parity]   Stop    Idle
----+       +---+                              +--------+-------+-------
    |   0   | 1 | 0 | 0 | 0 | 0 | 0 | 1 | 0 |  |  opt.  |   1   |  1
    +-------+   +---+---+---+---+---+   +---+  +--------+       +
              <--- ASCII 'A' = 0x41 (LSB first) --->
```

- **Idle (Mark):** Logic `1` (proves the line is intact; stuck `0` triggers a break condition).

- **Start bit (Space):** Always **`0`** (1 bit); falling edge alerts the receiver to begin sampling.

- **Data bits (`5–9`, usually `8`):** Sent **LSB first** (`D0` → `D7`). Example: `'A'` = `0x41` = `01000001` leaves as `1, 0, 0, 0, 0, 0, 1, 0`.

- **Optional Parity bit (`N` / `E` / `O`):**
  - **None (`N`):** Omitted (most common today).
  - **Even (`E`):** Chosen so total `1`s in data + parity is even.
  - **Odd (`O`):** Chosen so total `1`s in data + parity is odd.

- **Stop bit(s):** Always **`1`** (`1`, `1.5`, or `2` bit times); guarantees a HIGH-to-LOW edge for the next Start bit.

### 2.2 Baud Rate vs. Bit Rate & Throughput Numerical

- **Baud rate (symbols/s):** Number of signal transitions per second. For standard binary UART (2 voltage levels, 1 bit/symbol), **$\text{baud rate} = \text{bit rate (bps)}$**.

- **Effective payload throughput:** Framing bits add overhead—you only carry 8 data bits inside a 10-, 11-, or 12-bit frame!

  $$\text{Payload (bytes/s)} = \frac{\text{Baud Rate}}{\text{Total Bits per Frame}}, \qquad \text{Efficiency} = \frac{8}{\text{Total Bits per Frame}}$$

- **Worked numerical (`9600` baud, transferring `1,000` payload bytes):**

| Format | Bits / Frame | Payload Rate (B/s) | Efficiency | Time for `1,000` Bytes |
| :--- | :--- | :--- | :--- | :--- |
| **`8N1`** *(1 start, 8 data, 0 parity, 1 stop)* | **10** | `960.0 B/s` | **`80.0%`** | **`1.042 s`** |
| **`8E1`** *(1 start, 8 data, 1 parity, 1 stop)* | **11** | `872.7 B/s` | `72.7%` | `1.146 s` |
| **`8E2`** *(1 start, 8 data, 1 parity, 2 stop)* | **12** | `800.0 B/s` | `66.7%` | `1.250 s` |

---

## 3. 16× Oversampling and Clock Drift Tolerance

Because there is no clock wire, the receiver runs an internal clock at **$16 \times$ the baud rate**:

- **Start-bit verification:** On seeing a falling edge (`1 → 0`), it waits **8 ticks** (center of Start bit) and checks it is still `0`—rejecting short noise glitches!

- **Data sampling:** It then steps forward by **16 ticks** (exact center of each bit) to sample `D0–D7` and the Stop bit, right where voltage is most stable.

- **Clock drift derivation (`10-bit` `8N1` frame):**
  - Receiver samples the Stop bit center at **$9.5$ bit times** after the Start edge.
  - To avoid crossing into the wrong bit, cumulative drift must stay strictly under **$\pm 0.5$ bit times** (minus `±0.5/16` bit start-edge quantization uncertainty):

    $$|\text{Combined Drift}| < \frac{0.5 - 1/32}{9.5} = \mathbf{\pm 4.93\%} \implies \text{each end must hold } \approx \mathbf{\pm 2\%\text{ to }2.4\%}$$

  - That is why a `12 MHz` 8051 crystal (`+8.51%` error at `9600` baud) **always garbles data**!

---

## 4. 8051 UART Architecture and Registers

Classic 8051 integrates one full-duplex UART on **`P3.0` (`RXD`)** and **`P3.1` (`TXD`)**.

### 4.1 `SBUF` (`99H`) — Serial Data Buffer

- Physically **two separate 8-bit registers** sharing the same address `99H`:
  - **Write `SBUF = 'A';`** → loads the **TX** shift register and starts transmission immediately.
  - **Read `x = SBUF;`** → reads the **RX** holding buffer containing the last received byte.

### 4.2 `SCON` (`98H`) — Serial Control Register *(Bit-addressable)*

| Bit 7 | Bit 6 | Bit 5 | Bit 4 | Bit 3 | Bit 2 | Bit 1 | Bit 0 |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **`SM0`** | **`SM1`** | **`SM2`** | **`REN`** | **`TB8`** | **`RB8`** | **`TI`** | **`RI`** |

- **`SM0:SM1`** — selects one of four serial modes:

| `SM0:SM1` | Mode | Frame Width | Baud Rate | Typical Use |
| :--- | :--- | :--- | :--- | :--- |
| `0 0` | **Mode 0** | 8-bit sync shift reg | Fixed $f_{\text{osc}} / 12$ | I/O port expansion |
| `0 1` | **Mode 1** | **10-bit UART** (`8N1`) | **Variable (Timer 1 Mode 2)** | **Standard PC/MCU serial (`SCON = 0x50`)** |
| `1 0` | **Mode 2** | 11-bit (`9` data bits) | Fixed $f_{\text{osc}}/64$ or $/32$ | Multiprocessor links |
| `1 1` | **Mode 3** | 11-bit (`9` data bits) | Variable (Timer 1 Mode 2) | Multiprocessor w/ custom baud |

- **`SM2`:** Multiprocessor communication enable (keep **`0`** for normal Mode 1).

- **`REN`:** Receiver Enable (`1` = enable receiving on `RXD`).

- **`TB8` / `RB8`:** 9th bit transmitted/received in Modes 2 & 3 (keep `0` in Mode 1).

- **`TI` (Transmit Interrupt Flag):** Set by hardware at the **start of the Stop bit**. **Must be cleared by software!**

- **`RI` (Receive Interrupt Flag):** Set by hardware **halfway through the Stop bit**. **Must be cleared by software!**

### 4.3 `PCON.7` (`SMOD`) and Exact `TH1` Baud-Rate Table

In **Mode 1** with **Timer 1 in Mode 2** (`TMOD = 0x20`, auto-reload):

$$\text{Baud Rate} = \frac{2^{\text{SMOD}}}{32} \times \frac{f_{\text{osc}}}{12 \times (256 - \text{TH1})}$$

At **`f_osc = 11.0592 MHz`**:
- **`SMOD = 0` (default):** Base clock $= 11{,}059{,}200 / (12 \times 32) = \mathbf{28{,}800\text{ Hz}}$.
- **`SMOD = 1` (`PCON |= 0x80`):** Base clock $= 11{,}059{,}200 / (12 \times 16) = \mathbf{57{,}600\text{ Hz}}$.

| Target Baud | `SMOD = 0` (`div`, `TH1`) | `SMOD = 1` (`div`, `TH1`) |
| :--- | :--- | :--- |
| **`1200`** | `24` → `-24` = **`0xE8`** | `48` → `-48` = `0xD0` |
| **`2400`** | `12` → `-12` = **`0xF4`** | `24` → `-24` = `0xE8` |
| **`4800`** | `6` → `-6` = **`0xFA`** | `12` → `-12` = `0xF4` |
| **`9600`** | `3` → `-3` = **`0xFD`** | `6` → `-6` = `0xFA` |
| **`19200`** | *(not exact!)* | `3` → `-3` = **`0xFD`** |
| **`28800`** | `1` → `-1` = `0xFF` | `2` → `-2` = `0xFE` |
| **`57600`** | *(not possible)* | `1` → `-1` = **`0xFF`** |

*(Note: Some older slides informally label `57,600` baud as "56K" — the exact crystal-divided value at `11.0592 MHz`, `SMOD = 1`, `TH1 = 0xFF` is **`57,600` baud** with `0.00%` error!)*

*(Contrast at `12 MHz`, `SMOD = 0`, `9600` baud: $31{,}250 / 3 = 10{,}416.67\text{ baud}$ → **`+8.51%` error**, exceeding UART tolerance!)*

---

## 5. Embedded C Examples (Polling & Interrupt-Driven)

### 5.1 Polling TX + RX (`4800` Baud, `8N1`, `11.0592 MHz` — Echo Server)

```c
#include <reg51.h>

void uart_init_4800(void) {
    TMOD = (TMOD & 0x0F) | 0x20;  /* Timer 1, Mode 2 (8-bit auto-reload) */
    TH1  = 0xFA;                  /* -6 => 28800 / 6 = 4800 baud         */
    TL1  = 0xFA;
    SCON = 0x50;                  /* Mode 1, 8N1, REN = 1                */
    TR1  = 1;                     /* Start baud-rate generator           */
}

void uart_tx_char(unsigned char ch) {
    SBUF = ch;                    /* Load TX buffer; starts shifting     */
    while (TI == 0);              /* Wait until Stop bit begins          */
    TI = 0;                       /* Must clear manually!                */
}

unsigned char uart_rx_char(void) {
    while (RI == 0);              /* Wait for complete incoming byte     */
    RI = 0;                       /* Clear RI before next frame arrives  */
    return SBUF;                  /* Read RX holding buffer              */
}

void main(void) {
    unsigned char rx;
    uart_init_4800();
    uart_tx_char('O');
    uart_tx_char('K');
    while (1) {
        rx = uart_rx_char();      /* Wait for PC keystroke               */
        P1 = rx;                  /* Show received ASCII byte on LEDs    */
        uart_tx_char(rx);         /* Echo back to terminal               */
    }
}
```

### 5.2 Interrupt-Driven UART (`9600` Baud, Vector `0023H` = `interrupt 4`)

- **Important quirk:** **Both `RI` and `TI` share ONE interrupt vector (`0023H`)**! Your ISR must inspect both flags and clear whichever triggered.

```c
#include <reg51.h>

volatile unsigned char last_rx = 0;
volatile bit rx_ready = 0;

void uart_isr(void) interrupt 4 {
    if (RI == 1) {
        RI = 0;                   /* Never auto-cleared by hardware! */
        last_rx = SBUF;
        rx_ready = 1;
    }
    if (TI == 1) {
        TI = 0;                   /* Acknowledge TX completion       */
    }
}

void main(void) {
    TMOD = (TMOD & 0x0F) | 0x20;
    TH1  = 0xFD;                  /* 9600 baud @ 11.0592 MHz, SMOD=0 */
    TL1  = 0xFD;
    SCON = 0x50;
    ES   = 1;                     /* Enable Serial interrupt         */
    EA   = 1;                     /* Enable global interrupts        */
    TR1  = 1;

    while (1) {
        if (rx_ready) {
            rx_ready = 0;
            P1 = last_rx;         /* Process received byte calmly    */
        }
    }
}
```

---

## 6. UART Errors and RS232 / `MAX232` Level Shifting

### 6.1 Common Reception Error Flags *(modern UARTs / ARM / PIC)*

- **Framing Error (`FE`):** Expected Stop bit was `0` instead of `1` — usually caused by **mismatched baud rate** or missing common ground.

- **Overrun Error (`OE`):** A new byte finished arriving before firmware read the previous byte from `SBUF`/`RDR` — **data lost!**

- **Parity Error (`PE`):** Received parity bit disagrees with computed data parity — indicates line noise or bit flip.

### 6.2 Why `MAX232` Is Needed Between 8051 and RS232 *(Preview of Module 5)*

| Logic Level | **MCU TTL / CMOS UART** | **RS232 Standard (DB-9 / DB-25)** |
| :--- | :--- | :--- |
| **Logic `1` (Mark)** | **`+5 V`** (or `+3.3 V`) | **`-3 V` to `-15 V`** *(inverted!)* |
| **Logic `0` (Space)** | **`0 V`** | **`+3 V` to `+15 V`** *(inverted!)* |

- **`MAX232` / `MAX233`:** Charge-pump transceiver IC that converts `0/+5 V` TTL directly into bipolar `±10 V` RS232 levels (inverted!) using **only a single `+5 V` supply** (4 external `1 µF` capacitors on `MAX232`; built-in caps on `MAX233`).

- **Null modem wiring:** To connect two DTE devices directly (e.g., PC ↔ 8051 board), cross **`TXD → RXD`**, **`RXD → TXD`**, and tie **`GND ↔ GND`**!

---

## 7. Common Mistakes and Misconceptions

- **Forgetting to clear `RI` or `TI` inside the `interrupt 4` ISR.**
  - Unlike `TF0`/`TF1`, 8051 **never auto-clears `RI` or `TI`** — leaving either set causes an endless interrupt storm!

- **Connecting `TX` to `TX` and `RX` to `RX` (missing crossover) or forgetting `GND`.**
  - Always wire `TX → RX`, `RX → TX`, and share a common ground reference.

- **Writing `TH1 = 0xFD` on a `12 MHz` crystal.**
  - Produces `10,416.67` baud (`+8.51%` error) → garbled characters! Use `11.0592 MHz`.

- **Thinking `9600` baud transfers `1,200` bytes/sec (`9600 / 8`).**
  - Start + Stop bits take 20% overhead in `8N1` — real throughput is **`960` bytes/sec**, not `1,200`!

- **Directly wiring RS232 `±12 V` signals to MCU `RXD`.**
  - Destroys the microcontroller pin *and* inverts logic — always insert a `MAX232` (or USB-to-TTL adapter for modern laptops).

---

## 8. Exam Notes

### Memorisation Checklist

- [ ] **Frame (`8N1`):** Idle `1` → Start `0` → 8 data bits (**LSB first**) → Stop `1` (`10` bits total, `80%` efficiency).
- [ ] **Drift tolerance:** `16×` oversampling; combined clock error must stay under **`±4.9%`** (~`±2%` per side).
- [ ] **`SCON` (`98H`):** `SM0 SM1 SM2 REN TB8 RB8 TI RI` → **`0x50`** for Mode 1, `8N1`, RX enabled.
- [ ] **`TMOD = 0x20`:** Timer 1 Mode 2 (8-bit auto-reload); `SMOD` = `PCON.7` (doubles baud rate!).
- [ ] **`11.0592 MHz`, `SMOD = 0` (`28,800 Hz`):** `9600`=`0xFD`, `4800`=`0xFA`, `2400`=`0xF4`, `1200`=`0xE8`; `SMOD=1` (`57,600 Hz`): `19200`=`0xFD`, `57600`=`0xFF`.
- [ ] **Errors:** Framing (`FE`), Overrun (`OE`), Parity (`PE`); **`MAX232`** for TTL↔RS232 (`±3–15 V` inverted!).

### Likely Exam Questions & Crisp Short Answers

1. **Q: Show the exact serial bit sequence transmitted for ASCII `'A'` (`0x41`) in `8N1` format.**
   **A:** `'A' = 0x41 = 01000001₂`. Sending Start (`0`), 8 data bits **LSB-first**, and Stop (`1`) gives: **`0` (Start), `1 0 0 0 0 0 1 0` (D0–D7), `1` (Stop)**.

2. **Q: How many bytes per second can a `9600` baud `8N1` UART link deliver, and why is it not `1,200 B/s`?**
   **A:** Each byte requires **10 bits** (1 Start + 8 Data + 1 Stop), so effective throughput is $9600 / 10 = \mathbf{960\text{ B/s}}$ (`80%` efficiency), not $9600/8 = 1200\text{ B/s}$.

3. **Q: Find `TH1` for `9600` baud (`SMOD = 0`) and `19,200` baud (`SMOD = 1`) at `11.0592 MHz`.**
   **A:** For `SMOD = 0`, base clock is $11.0592\text{ MHz}/384 = 28{,}800\text{ Hz}$, so $256 - \text{TH1} = 28800/9600 = 3 \implies \mathbf{\text{TH1} = \text{0xFD}}$. For `SMOD = 1`, base clock doubles to $57{,}600\text{ Hz}$, so $57600/19200 = 3 \implies \mathbf{\text{TH1} = \text{0xFD}}$ as well!

4. **Q: Why does a UART receiver sample at `16×` the baud rate?**
   **A:** `16×` oversampling verifies the Start bit at its center (8 ticks after the falling edge) to reject glitches, then samples every data and Stop bit near its center (every 16 ticks) for maximum noise margin.

5. **Q: Why is `MAX232` required between an 8051 and a PC RS232 DB-9 port?**
   **A:** RS232 uses **inverted bipolar** levels (`-3 V` to `-15 V` = logic `1`, `+3 V` to `+15 V` = logic `0`), which are incompatible with and would damage `0/+5 V` TTL pins. `MAX232` performs both voltage-level conversion and logic inversion from a single `+5 V` supply.

6. **Q: Explain framing error vs. overrun error in UART.**
   **A:** A **framing error** occurs when the expected Stop bit reads `0` instead of `1` (usually baud mismatch or noise). An **overrun error** occurs when a new byte arrives before software reads the previous byte from the receive buffer, overwriting data.
