---
title: "Logic Analyzers"
summary: "Covers logic analyzers vs. oscilloscopes/multimeters/protocol analyzers, internal architecture, timing (asynchronous) vs. state (synchronous) modes, triggering and capture-buffer sizing with worked numericals, step-by-step UART/I2C/SPI decoding traces, and common measurement pitfalls."
---

> [!NOTE]
> **Syllabus Alignment:** No Module 3 lecture PDF is present in the course vault; this topic covers embedded logic-analyzer principles as referenced in the official BACSE324 syllabus.

Software debuggers halt the CPU and show you what firmware *thinks* happened. A **logic analyzer** clips onto physical PCB wires and shows you **what actually happened across 8, 16, or 64 digital lines simultaneously—at exact nanosecond timing—without disturbing the target!**

---

## 1. Logic Analyzer vs. Other Bench Instruments

| Feature | **Multimeter** | **Oscilloscope** | **Logic Analyzer** | **Dedicated Protocol Analyzer** |
| :--- | :--- | :--- | :--- | :--- |
| **Signal type** | DC / RMS avg | **True analog voltage vs. time** | **Digital (`0` or `1` only!)** | Packet/frame-level bus data |
| **Channel count** | 1 | `2–4` (typ.) | **`8–64+` channels** | 1 bus (CAN, USB, I2C, BLE) |
| **Shows ringing / droop?** | No | **Yes** | **No** *(thresholded!)* | No |
| **Capture depth** | N/A | Short–medium | **Very deep** (MS–GS) | Continuous streaming |
| **Protocol decoding** | None | Basic add-on | **Built-in** (UART, SPI, I2C, CAN) | **Deep** (errors, stats, inject) |
| **Best use** | Power rails, shorts | Signal integrity, ripple, PWM | **Multi-pin digital timing & debug** | Compliance & traffic stress tests |

- **Practical pairing rule:** Use an **oscilloscope** first if signals look flaky electrically (noise, slow I2C rise times, power droop); use a **logic analyzer** once edges are clean to debug firmware logic, race conditions, and serial packets!

---

## 2. Internal Block Diagram

```mermaid
flowchart LR
    P["Digital Probes (D0-D15 + GND)"] --> CMP["Threshold Comparator (e.g., 1.65 V / 2.5 V)"]
    CMP --> SMPL["Sampler (Int. Timing Clk OR Ext. State Clk)"]
    SMPL --> TRG["Trigger Unit (Edge / Pattern / Glitch / Width)"]
    TRG --> BUF["Capture Buffer RAM (Circular, Pre/Post)"]
    BUF --> PC["Host / Display + Protocol Decoders (UART/SPI/I2C)"]
```

- **Threshold comparator:** Converts every analog input into strictly **`1`** (above $V_{\text{th}}$) or **`0`** (below $V_{\text{th}}$)—e.g., `1.65 V` for `3.3 V` CMOS, `2.5 V` for `5 V` CMOS, `1.4 V` for TTL!

- **Circular capture buffer:** Records continuously while waiting for the trigger; freezes once post-trigger slots fill, preserving **both what caused the bug (pre-trigger)** and **what followed (post-trigger)**!

---

## 3. Timing Mode vs. State Mode

| Criterion | **Timing Mode (Asynchronous)** | **State Mode (Synchronous)** |
| :--- | :--- | :--- |
| **Sample clock source** | **Internal** fast analyzer clock | **External** device clock (`CLK`, `SCK`, `SCL`) |
| **What it captures** | Exact pulse widths, skew, glitches, delays | Exact logic word **valid at each clock edge** |
| **Oversampling rule** | **`4×–10×` fastest signal frequency** | `1×` per external clock edge! |
| **RAM efficiency** | Lower (logs repeated unchanged samples) | **Very high** (logs only on clock transitions) |
| **Best use** | Debugging **UART**, pulse timing, setup/hold | Tracing **parallel buses, SPI, SDRAM, CPU fetches** |

- **Oversampling rule of thumb (timing mode):** Sampling at $f_s = \mathbf{4\times\text{ to }10\times} f_{\text{signal}}$ (far above Nyquist $2\times$!) measures pulse edges accurately without confusing timing jitter! (Example: `9600` baud UART → `≥ 100 kS/s`, typically `1 MS/s`.)

---

## 4. Triggering Modes and Pre-/Post-Trigger Buffers

Because a deep capture might contain millions of idle samples, **triggers** tell the analyzer *when* to freeze on the exact bug:

- **Edge trigger:** Rising (`↑`), falling (`↓`), or either edge (e.g., `CS'` drops LOW to start an SPI transaction).

- **Pattern / word trigger:** Fires when multiple channels match a bit pattern simultaneously (e.g., `A[7:0] = 0xFF` AND `WR' = 0`).

- **Pulse-width / duration trigger:** Fires if a pulse is **shorter or longer** than a limit (catches stuck-LOW I2C bus!).

- **Glitch trigger:** Detects razor-thin spikes occurring *between* regular sample ticks.

- **Protocol trigger:** Fires directly on decoded content (e.g., I2C `NACK`, UART byte `0xEE`).

- **Pre-trigger / post-trigger split:** Setting **20% pre / 80% post** shows the exact command leading *into* the trigger plus the full response afterward!

---

## 5. Capture Depth and Memory Numericals

For a fixed sample rate $f_s$ and buffer depth $D$ (samples per channel):

$$T_{\text{window}} = \frac{D}{f_s}, \qquad \text{RAM (bytes)} = D \times \left\lceil \frac{\text{Channels}}{8} \right\rceil$$

*(Higher $f_s$ gives sharper time resolution $\Delta t = 1/f_s$ but **shrinks** capture duration—the classic trade-off!)*

### Worked Example 1: Window from Sample Depth

- Given: $D = 1{,}000{,}000$ samples (`1 MS`), $f_s = 10\text{ MS/s}$.

- Capture window: $T_{\text{window}} = \dfrac{10^6}{10 \times 10^6} = 0.100\text{ s} = \mathbf{100.0\text{ ms}}$ (resolution $\Delta t = 100\text{ ns}$).

### Worked Example 2: Window from Raw Buffer RAM

- Given: **`4 MiB`** RAM (`4,194,304` bytes), **`8` channels** (`1` byte/sample), $f_s = 25\text{ MS/s}$.

- Depth: $D = 4{,}194{,}304 / 1 = 4{,}194{,}304$ samples.

- Window: $T_{\text{window}} = \dfrac{4{,}194{,}304}{25 \times 10^6} = \mathbf{167.77\text{ ms}}$ *(or `160.0 ms` if decimal `4 MB`!)*.

### Worked Example 3: Sizing RAM for a Real SPI Capture

- Goal: Record **`50 ms`** of a **`1 MHz` SPI** bus across **`16` channels** using **`8×` oversampling** ($f_s = 8\text{ MS/s}$).

- Samples needed: $D = 8 \times 10^6 \times 0.050 = \mathbf{400{,}000\text{ samples}}$.

- RAM needed (`16 ch` = `2` bytes/sample): $400{,}000 \times 2 = \mathbf{800{,}000\text{ B}}$ (`781.2 KiB`).

---

## 6. Step-by-Step Protocol Decoding Traces

### 6.1 Decoding UART (`9600` baud, `8N1`, `104.17 µs/bit`)

```text
Time (us):  0   104  208  312  416  520  625  729  833  937  1041
TX line:  --+    +----+----+    +----+         +----+    +------
            | 0  | 1    1  | 0  | 1  | 0    0  | 1  | 0  |  1
            +----+         +----+    +----+----+    +----+
           Start  D0   D1   D2   D3   D4   D5   D6   D7   Stop
```

- **Read LSB first (`D0 → D7`):** `1, 1, 0, 1, 0, 0, 1, 0` → reverse to MSB-first: **`0100 1011`** = **`0x4B`** = ASCII **`'K'`**!

- Check framing: Start = `0` ✅, Stop = `1` ✅ (valid frame!).

### 6.2 Decoding I2C (`START` → Address + R/W → `ACK` → Register → `STOP`)

- **Bus rules:** Data changes while `SCL = LOW`; data is **sampled while `SCL = HIGH`**. `MSB` first!

- **`START`:** `SDA` drops `1 → 0` while `SCL` stays HIGH.

- **Address byte:** `1 1 0 1 0 0 0` (`7-bit = 0x68`, e.g., MPU-6050 / DS1307!) + `R/W' = 0` (Write) → wire byte **`0xD0`**.

- **9th clock (`ACK`):** Slave pulls `SDA = LOW (0)` → acknowledged! (If `HIGH`, `NACK` = wrong address, missing pull-up, or unpowered sensor.)

- **Data byte:** e.g., `0x00` + `ACK (0)`.

- **`STOP`:** `SDA` rises `0 → 1` while `SCL` stays HIGH.

### 6.3 Decoding SPI (Mode 0: `CPOL = 0, CPHA = 0`, `MSB` First)

- **`CS'` falls `1 → 0`:** Selects slave.

- **`SCK` idles `0` (`CPOL = 0`)**, samples `MOSI`/`MISO` on **rising edge (`↑`, `CPHA = 0`)**.

- **8 rising edges read on `MOSI`:** `1, 0, 0, 1, 1, 1, 1, 1` → **`0x9F`** (classic JEDEC Flash ID command!).

- **`CS'` rises `0 → 1`:** Ends transaction.

---

## 7. Common Pitfalls

- **Wrong logic threshold:** Leaving analyzer at `5 V` TTL threshold while probing `1.8 V` logic shows a flat line of `0`s!

- **Missing ground clip (or long daisy-chained ground wire):** Produces ringing, crosstalk, and bogus decoded bytes. Always connect **analyzer GND to board GND**!

- **Undersampling (aliasing):** Capturing a `10 MHz` SPI clock at `5 MS/s` invents fake lower-frequency edges—always use **`4×–10×` oversampling** in timing mode!

- **Capacitive probe loading:** Attaching long unbuffered clips to high-speed crystal or fragile I2C lines can detune oscillators or distort edges.

- **Assuming "all `1`s / clean decode" proves electrical health:** Logic analyzers hide slow RC rise times, marginal `2.1 V` highs, and supply bounce—verify suspect pins on an **oscilloscope**.

---

## 8. Exam Notes

### Memorisation Checklist

- [ ] **LA vs. Scope:** many digital channels + deep buffer + decoders vs. few analog channels + true voltage/noise view.
- [ ] **Modes:** **Timing** (async internal clock, `4×–10×` oversample) vs. **State** (sync external clock).
- [ ] **Triggers:** edge, pattern, pulse-width, glitch, protocol; circular **pre-/post-trigger** buffer.
- [ ] **Formula:** $T_{\text{window}} = D / f_s$; RAM $= D \times \lceil \text{ch}/8 \rceil$.
- [ ] **Bit orders:** **UART = LSB-first**; **I2C & SPI = MSB-first**.

### Likely Exam Questions & Crisp Short Answers

1. **Q: Differentiate between Timing mode and State mode on a logic analyzer.**
   **A:** **Timing mode** samples asynchronously with a fast *internal* clock (`4×–10×` signal speed) to reveal delays, pulse widths, and glitches. **State mode** samples synchronously on the *target's external clock edge* to record valid logic words with minimal memory.

2. **Q: Why can a logic analyzer not replace an oscilloscope?**
   **A:** A logic analyzer thresholds every input into binary `0` or `1`, hiding analog issues such as voltage droop, ringing, overshoot, ground bounce, and slow RC rise times.

3. **Q: Calculate the capture duration of a 16-channel, `2 MiB` buffer analyzer running at `20 MS/s`.**
   **A:** 16 channels = `2` bytes/sample, so depth $D = 2{,}097{,}152 / 2 = 1{,}048{,}576$ samples. Window $= 1{,}048{,}576 / (20 \times 10^6) = \mathbf{52.43\text{ ms}}$.

4. **Q: Explain the purpose of pre-trigger capture in a circular buffer.**
   **A:** By continuously overwriting a circular RAM buffer until the trigger fires, the analyzer retains samples recorded *before* the fault event—letting engineers inspect the exact sequence that caused a crash or NACK.

5. **Q: On an I2C capture, `SDA` reads `11010000` followed by `SDA = 1` on the 9th clock. What happened?**
   **A:** The master addressed **`0x68`** (`1101000₂`) for **Write (`0`)**, and received a **`NACK` (`1`)**—no slave acknowledged (wrong address, bad wiring, missing power, or missing pull-up).
