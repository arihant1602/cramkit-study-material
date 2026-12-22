---
title: "I2C Protocol"
summary: "Covers the two-wire open-drain I2C bus, pull-up resistor sizing, addressing, frame timing, clock stretching, multi-master arbitration, speed modes, comparison with SPI and UART, and a bit-banged C driver."
---

# I2C Protocol

**I2C** (*Inter-Integrated Circuit*, from Philips, now NXP) connects several chips on one board using just two wires. An MCU uses it to talk to sensors, EEPROMs, real-time clocks and small displays.

- **SDA** carries data and **SCL** carries the clock. All devices also share ground.

- It is **synchronous**, **half-duplex**, **serial** and **MSB first**.

- A **controller** (master) starts transfers and drives the clock. A **target** (slave) answers to its address.

> [!NOTE]
> Newer NXP specifications say *controller* and *target*. Exam papers often say *master* and *slave*. They mean the same.

---

## 1. Electrical Design: Open-Drain and Pull-Ups

Each device can only **pull a line LOW** or **let go**. A resistor to the supply pulls a released line HIGH.

```text
        VDD        VDD
         |          |
        [Rp]       [Rp]
         |          |
SDA -----+----------|-------+-------------+-----
SCL ----------------+-------|--+----------|--+--
                            |  |          |  |
      +------------+      +-+--+-+      +-+--+-+
      | Controller |      | T 1  |      | T 2  |
      | (on both)  |      | 0x50 |      | 0x68 |
      +------------+      +------+      +------+
```

- **Wired-AND:** the line is HIGH only if every device releases it. Any single device can force it LOW.

- Two devices driving different values cannot short the supply to ground.

- This one property gives ACK, clock stretching and arbitration.

### 1.1 Sizing the Pull-Up

The resistor has two limits.

**Lower limit:** the device must still pull the line to a valid LOW without sinking too much current.

$$R_{p(\min)} = \frac{V_{DD} - V_{OL(\max)}}{I_{OL}}$$

**Upper limit:** the bus capacitance $C_b$ must charge fast enough. The line rises as $V(t) = V_{DD}(1 - e^{-t/R_pC_b})$. Rise time is measured from $0.3V_{DD}$ to $0.7V_{DD}$:

$$t_{0.3} = -R_pC_b\ln 0.7, \quad t_{0.7} = -R_pC_b\ln 0.3$$

$$t_r = R_pC_b\ln\frac{0.7}{0.3} = 0.8473\,R_pC_b \implies R_{p(\max)} = \frac{t_r}{0.8473\,C_b}$$

| Mode | Max rise time $t_r$ | $I_{OL}$ used | Max $C_b$ |
|---|---|---|---|
| Standard (100 kHz) | 1000 ns | 3 mA | 400 pF |
| Fast (400 kHz) | 300 ns | 3 mA | 400 pF |
| Fast-mode Plus (1 MHz) | 120 ns | 20 mA | 550 pF |

### 1.2 Worked Example

**Given:** $V_{DD} = 3.3$ V, 400 kHz, $C_b = 100$ pF, $V_{OL} = 0.4$ V.

$$R_{p(\min)} = \frac{3.3 - 0.4}{3\text{ mA}} = 967\ \Omega$$

$$R_{p(\max)} = \frac{300\text{ ns}}{0.8473 \times 100\text{ pF}} = 3.54\text{ k}\Omega$$

Choose **2.2 kΩ**, a standard value inside the window.

| Case | $R_{p(\min)}$ | $R_{p(\max)}$ | Verdict |
|---|---|---|---|
| 100 kHz, 3.3 V, 100 pF | 967 Ω | 11.8 kΩ | 4.7 kΩ works |
| 400 kHz, 3.3 V, 100 pF | 967 Ω | 3.54 kΩ | 4.7 kΩ is **too weak** |
| 400 kHz, 5 V, 400 pF | 1.53 kΩ | 885 Ω | **No valid resistor** |

In the last case the minimum exceeds the maximum. Reduce capacitance, slow the clock, or use an active pull-up (current source or bus buffer).

---

## 2. Bus Conditions and Frame Timing

- **START (S):** SDA falls while SCL is HIGH.

- **STOP (P):** SDA rises while SCL is HIGH.

- **Data validity:** SDA changes only while SCL is LOW. It is sampled while SCL is HIGH.

- **ACK:** on the 9th clock the sender releases SDA and the receiver pulls it LOW.

- **NACK:** SDA stays HIGH on the 9th clock. It means no such device, the target cannot accept more, or the controller wants no more data.

- **Repeated START (Sr):** a START without a preceding STOP. The bus stays owned, typically to change from writing to reading.

```text
       START      bit=1   bit=0    ACK     STOP
SCL   -------+   +---+   +---+   +---+  +------
             +---+   +---+   +---+   +--+

SDA   ----+    +-------+                   +---
          +----+       +-------------------+
```

The waveform shows one data 1, one data 0 and the ACK clock. A real address byte has eight bits before the ACK.

### 2.1 Frame Layout

```text
| S | A6 A5 A4 A3 A2 A1 A0 | R/W | ACK | D7 to D0 | ACK | D7 to D0 | NACK | P |
                             0 = write, 1 = read
```

Every byte, including the address byte, takes **9 clocks**.

The first byte on the wire is `(address << 1) | R/W`. For address `0x68`, write is `0xD0` and read is `0xD1`.

### 2.2 Register Read With Repeated START

```mermaid
sequenceDiagram
    participant C as Controller
    participant T as Target 0x68
    C->>T: START
    C->>T: Address 0x68 + W (0xD0)
    T-->>C: ACK
    C->>T: Register number 0x3B
    T-->>C: ACK
    C->>T: Repeated START
    C->>T: Address 0x68 + R (0xD1)
    T-->>C: ACK
    T-->>C: Data byte from 0x3B
    C->>T: ACK (send more)
    T-->>C: Data byte from 0x3C
    C->>T: NACK (last byte)
    C->>T: STOP
```

- A **register write** is shorter: `S, addr+W, A, register, A, data, A, P`.

- **Timing:** the read above uses 5 bytes, so 45 clocks. That is about 450 µs at 100 kHz or 112.5 µs at 400 kHz, ignoring START, STOP and stretching.

---

## 3. Addressing

### 3.1 7-Bit Addresses

7 bits give 128 codes, but 16 are reserved, leaving **112 usable**.

| Address bits | R/W | Hex range | Reserved use |
|---|---|---|---|
| `0000 000` | 0 | `0x00` | General call |
| `0000 000` | 1 | `0x00` | START byte |
| `0000 001` | any | `0x01` | CBUS |
| `0000 010` | any | `0x02` | Other bus format |
| `0000 011` | any | `0x03` | Future use |
| `0000 1XX` | any | `0x04` to `0x07` | High-speed controller code |
| `1111 1XX` | any | `0x7C` to `0x7F` | Device ID (R/W = 1), otherwise future use |
| `1111 0XX` | any | `0x78` to `0x7B` | 10-bit addressing |

Usable range: `0x08` to `0x77`.

### 3.2 10-Bit Addresses

```text
First byte:  1 1 1 1 0 A9 A8 R/W
Second byte: A7 A6 A5 A4 A3 A2 A1 A0
```

- **Example:** address `0x2A5` is `10 1010 0101`. A write sends `0xF4` then `0xA5`.

- **To read:** send both bytes with W, then Sr, then only the first byte with R = 1 (`0xF5`).

- 7-bit and 10-bit devices can share a bus.

---

## 4. Clock Stretching

A slow target may **hold SCL LOW** after the controller releases it.

- The controller releases SCL, then **reads it back**.

- While SCL is still LOW, it waits. It must not count this as a HIGH period.

- Typical reason: the target is finishing an ADC conversion or preparing data.

- Firmware should add a **timeout** so a faulty device cannot hang the system.

- Stretching is optional for targets. Some simple controllers or bit-banged drivers ignore it and then fail with such targets.

---

## 5. Multi-Controller Arbitration

Two controllers may see an idle bus and start together.

- Each one compares what it **sends** with what it **reads** on SDA.

- If it releases SDA (sends 1) but reads 0, it has **lost**. It stops driving and may retry after STOP.

- The winner's frame is **not damaged**.

- SCL also combines by wired-AND: the LOW period follows the slowest clock and the HIGH period the fastest. This is **clock synchronisation**.

### 5.1 Worked Trace

Controller A writes to `0x50` (`101 0000`). Controller B writes to `0x48` (`100 1000`).

| Bit | A sends | B sends | SDA on bus | Result |
|---|---|---|---|---|
| A6 | 1 | 1 | 1 | Both continue |
| A5 | 0 | 0 | 0 | Both continue |
| A4 | 1 | 0 | 0 | **A loses** (sent 1, read 0) |
| A3 | off | 1 | 1 | B continues alone |
| A2 | off | 0 | 0 | B |
| A1 | off | 0 | 0 | B |
| A0 | off | 0 | 0 | B |
| R/W | off | 0 | 0 | B |

The lower value wins, because 0 is dominant. If both send the same address, arbitration continues into the data bytes.

---

## 6. Speed Modes

| Mode | Maximum rate | Notes |
|---|---|---|
| Standard (Sm) | 100 kbit/s | Supported by nearly everything |
| Fast (Fm) | 400 kbit/s | Very common |
| Fast-mode Plus (Fm+) | 1 Mbit/s | Stronger drivers (20 mA) |
| High-speed (Hs) | 3.4 Mbit/s | Entered using a controller code; uses current-source pull-up on SCL |
| Ultra Fast (UFm) | 5 Mbit/s | Write only, push-pull, no ACK |

---

## 7. I2C vs SPI vs UART

| Feature | I2C | SPI | UART |
|---|---|---|---|
| Signal wires | 2 | 4 (MOSI, MISO, SCLK, CS) | 2 (TX, RX) |
| Clock | Synchronous | Synchronous | Asynchronous |
| Duplex | Half | Full | Full |
| Device selection | Address | One CS line per device | Point-to-point |
| Acknowledge | Yes | No | No |
| Typical speed | 100 kHz to 1 MHz | Tens of MHz | 9.6 to 115.2 kbit/s |
| Best for | Many slow sensors | Fast flash, displays | Consoles, modules |

---

## 8. Bit-Banged Driver in C

The hardware hooks are board-specific. The protocol logic below was compiled with `gcc -Wall -Wextra` and run on a PC against a simulated bus and target. It has **not** been run on a microcontroller.

```c
#include <stdbool.h>
#include <stdint.h>

/* Board-specific hooks: release = let the pull-up take the line HIGH */
void sda_low(void);
void sda_release(void);
bool sda_read(void);
void scl_low(void);
void scl_release(void);
bool scl_read(void);
void i2c_delay(void);               /* half a bit period */

static bool scl_high(void)          /* release SCL, honour clock stretching */
{
    scl_release();
    for (uint16_t n = 0; n < 1000; n++) {
        if (scl_read()) return true;
        i2c_delay();
    }
    return false;                   /* timeout: bus is stuck */
}

static void i2c_start(void)         /* also works as repeated START */
{
    sda_release(); i2c_delay();
    scl_high();    i2c_delay();
    sda_low();     i2c_delay();     /* SDA falls while SCL is HIGH */
    scl_low();
}

static void i2c_stop(void)
{
    sda_low();     i2c_delay();
    scl_high();    i2c_delay();
    sda_release(); i2c_delay();     /* SDA rises while SCL is HIGH */
}

static bool i2c_write(uint8_t byte) /* returns true on ACK */
{
    for (uint8_t mask = 0x80; mask; mask >>= 1) {
        if (byte & mask) sda_release(); else sda_low();
        i2c_delay();
        scl_high(); i2c_delay();
        scl_low();
    }
    sda_release(); i2c_delay();     /* ninth clock: receiver drives ACK */
    scl_high();    i2c_delay();
    bool ack = !sda_read();
    scl_low();
    return ack;
}

static uint8_t i2c_read(bool ack)
{
    uint8_t byte = 0;
    sda_release();
    for (uint8_t i = 0; i < 8; i++) {
        i2c_delay();
        scl_high(); i2c_delay();
        byte = (uint8_t)((byte << 1) | sda_read());
        scl_low();
    }
    if (ack) sda_low(); else sda_release();
    i2c_delay();
    scl_high(); i2c_delay();
    scl_low();
    sda_release();
    return byte;
}

bool i2c_read_reg(uint8_t addr7, uint8_t reg, uint8_t *buf, uint8_t len)
{
    bool ok = false;
    i2c_start();
    if (i2c_write((uint8_t)(addr7 << 1)) && i2c_write(reg)) {
        i2c_start();                              /* repeated START */
        if (i2c_write((uint8_t)((addr7 << 1) | 1))) {
            for (uint8_t i = 0; i < len; i++)
                buf[i] = i2c_read(i + 1 < len);   /* NACK the last byte */
            ok = true;
        }
    }
    i2c_stop();
    return ok;
}
```

**Simulated output** (target at `0x68` holds `0x12`, `0x34` in registers `0x3B`, `0x3C`; address `0x50` is absent):

```text
ok=1 data=12 34
absent ok=0
```

**Key lines:**

- `sda_release()` never drives HIGH. That keeps the open-drain rule.

- `scl_high()` reads SCL back, which implements clock stretching.

- `i2c_read(false)` sends the NACK that ends a read.

- This is a single-controller driver: it does not check for lost arbitration.

With a hardware I2C peripheral, firmware instead writes a control register to issue START, loads a data register, and polls status flags. Register names differ between MCUs, so follow the datasheet.

---

## 9. Common Mistakes

- **Forgetting pull-ups.** The lines can never go HIGH, so nothing works.

- **Mixing up 7-bit and 8-bit addresses.** A datasheet "address `0xD0`" is usually `0x68` shifted left.

- **ACKing the last read byte.** The target keeps driving SDA and STOP may fail.

- **Changing SDA while SCL is HIGH** in a data bit. That is read as START or STOP.

- **Assuming bigger pull-ups are always better.** They save power but slow the rising edge.

- **Two identical chips at the same fixed address.** Use address pins or an I2C multiplexer.

---

## 10. Exam Notes

### Checklist

- [ ] SDA, SCL, open-drain, pull-ups, wired-AND.
- [ ] START, STOP, data validity rule, ACK and NACK.
- [ ] Register read frame with repeated START.
- [ ] 112 usable 7-bit addresses; `11110` prefix for 10-bit.
- [ ] Clock stretching and arbitration.
- [ ] $R_{p(\min)}$ and $R_{p(\max)}$ formulas.
- [ ] 100 k, 400 k, 1 M, 3.4 M.

### Likely Questions

1. **Q: Why does I2C need pull-up resistors?**
   **A:** Outputs are open-drain and can only pull LOW; the resistor provides the HIGH level.

2. **Q: How is START distinguished from data?**
   **A:** SDA changes while SCL is HIGH, which never happens for a data bit.

3. **Q: What happens in arbitration?**
   **A:** A controller that sends 1 but reads 0 withdraws. The other continues without corruption.

4. **Q: Find $R_{p(\max)}$ for 100 kHz and 200 pF.**
   **A:** $1000\text{ ns}/(0.8473 \times 200\text{ pF}) = 5.9$ kΩ.

5. **Q: What is clock stretching?**
   **A:** A target holds SCL LOW to make the controller wait.
