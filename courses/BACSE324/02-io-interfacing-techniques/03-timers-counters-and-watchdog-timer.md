---
title: "Timers, Counters, and Watchdog Timer"
summary: "Covers hardware timers vs. counters vs. software loops, prescalers/reload/capture/compare, 8051 Timers 0 and 1 (TMOD, TCON, Modes 0–3, Timer 2 note), worked polling and interrupt-driven Embedded C examples, external pulse counting, and Watchdog Timer safety design."
---

Software `for`-loop delays waste 100% of the CPU and drift whenever compiler optimization or crystal frequency changes. **Hardware timers, counters, and watchdog timers** run independently in silicon—giving precise intervals, event counting, and automatic hang recovery.

---

## 1. Timer vs. Counter vs. Software Delay

| Mechanism | Clock Source | CPU Blocked? | Accuracy | Best Use |
| :--- | :--- | :--- | :--- | :--- |
| **Software `for` loop** | CPU executing dummy ops | **Yes (100%)** | Poor (drifts w/ compiler & ISRs) | Quick rough lab blinks only |
| **Hardware Timer** | Internal oscillator ($f_{\text{osc}}/12$ on 8051) | **No** (with ISRs) | High (crystal accuracy) | Periodic ticks, PWM, baud rate, delays |
| **Hardware Counter** | External pulses on pin (`T0`/`T1`) | **No** | Exact edge count | RPM tachometers, conveyor item count |
| **Watchdog Timer (WDT)** | **Independent** RC oscillator | **No** | Rough (ms–s) | Resetting hung/runaway firmware |

### Core Timer Building Blocks

- **Prescaler:** Hardware divider before the counter (`1:2`, `1:8`, `1:64`, `1:256`) that stretches maximum timeout duration.

- **Auto-reload:** Hardware copies a shadow register (`THx` in 8051 Mode 2, `PR2` in PIC) back into the counter on overflow—eliminating software reload jitter!

- **Input Capture:** Latches the live timer count on an external pin edge (measures pulse width or frequency—e.g., ultrasonic echo).

- **Output Compare:** Automatically toggles/sets/clears a pin when the timer matches a compare register (glitch-free hardware PWM).

---

## 2. 8051 Timers 0 and 1 Architecture

Classic 8051 provides two 16-bit up-counting timers: **Timer 0 (`TH0:TL0`)** and **Timer 1 (`TH1:TL1`)**.

- **Clock source rule:** On classic 8051, internal timer clock is **always $f_{\text{osc}} / 12$** (regardless of enhanced derivative machine-cycle speed!).
  - **`12 MHz`:** $f_t = 1.000\text{ MHz}$, tick $T_t = \mathbf{1.000\text{ }\mu\text{s}}$.
  - **`16 MHz`:** $f_t = 1.333\text{ MHz}$, tick $T_t = \mathbf{0.750\text{ }\mu\text{s}}$.
  - **`11.0592 MHz`:** $f_t = 921.6\text{ kHz}$, tick $T_t = \mathbf{1.085069\text{ }\mu\text{s}}$.

### 2.1 `TMOD` (`89H`) — Timer Mode Register *(NOT bit-addressable)*

| Bit 7 | Bit 6 | Bit 5 | Bit 4 | Bit 3 | Bit 2 | Bit 1 | Bit 0 |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| `GATE` | `C/T'` | `M1` | `M0` | `GATE` | `C/T'` | `M1` | `M0` |
| *Timer 1* | *Timer 1* | *Timer 1* | *Timer 1* | *Timer 0* | *Timer 0* | *Timer 0* | *Timer 0* |

- **`GATE`:** `0` = software start/stop via `TRx` only; `1` = requires **both** `TRx = 1` **and** `INTx'` pin HIGH (hardware pulse-width gating!).

- **`C/T'`:** `0` = **Timer** (counts internal $f_{\text{osc}}/12$); `1` = **Counter** (counts `1→0` falling edges on `T0`/`P3.4` or `T1`/`P3.5`).

- **`M1:M0`:** Selects Modes `0–3` (table below).

- **Quick decode examples:** `TMOD = 0x01` (T0 Mode 1), `0x20` (T1 Mode 2), `0x12` (T1 Mode 1 + T0 Mode 2), `0x05` (Counter 0 Mode 1), `0x60` (Counter 1 Mode 2).

### 2.2 `TCON` (`88H`) — Timer Control Register *(Bit-addressable)*

| Bit 7 | Bit 6 | Bit 5 | Bit 4 | Bit 3 | Bit 2 | Bit 1 | Bit 0 |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| `TF1` | `TR1` | `TF0` | `TR0` | `IE1` | `IT1` | `IE0` | `IT0` |

- **`TF1` / `TF0`:** Overflow flag (sets to `1` on roll-over `max → 0`; auto-cleared only when vectoring to ISR, **must clear manually in polling**).

- **`TR1` / `TR0`:** Run control (`1` = start counting, `0` = stop).

- **Lower 4 bits (`IE1, IT1, IE0, IT0`):** Control external interrupts `INT1'` and `INT0'`.

### 2.3 All Four Timer Modes (`0–3`)

| Mode | `M1:M0` | Bit Width | Max Count | Max Delay (`12 MHz` / `11.0592 MHz`) | Reload Method | Typical Use |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Mode 0** | `0 0` | **13-bit** (`THx` + `TLx<4:0>`) | $8{,}192$ | `8.192 ms` / `8.889 ms` | Manual | Legacy 8048 compatibility |
| **Mode 1** | `0 1` | **16-bit** (`THx:TLx`) | $65{,}536$ | **`65.536 ms` / `71.111 ms`** | Manual | Precision delays, square waves |
| **Mode 2** | `1 0` | **8-bit auto-reload** (`TLx` from `THx`) | $256$ | `0.256 ms` / `0.278 ms` | **Automatic** | **UART baud rate**, fast waves |
| **Mode 3** | `1 1` | **Split** (`TL0` + `TH0` = two 8-bit) | $256$ each | `0.256 ms` / `0.278 ms` | Manual | Extra timer (T1 halts in Mode 3) |

- **8052 Timer 2 note:** AT89S52/8052 adds a third 16-bit timer (**Timer 2**, `TH2:TL2`, `T2CON = C8H`, capture/auto-reload `RCAP2H:RCAP2L`) ideal for higher baud rates without losing Timer 1.

---

## 3. Reload Formula and Worked Delay Numericals

Because 8051 timers **count UP** and overflow from max to `0`, load the complement of the required ticks $N$:

- **Mode 1 (16-bit):**

  $$N = \frac{T_{\text{delay}}}{T_t}, \qquad \text{Reload} = 65536 - N = \text{FFFFH} - \text{start} + 1$$

- **Mode 2 (8-bit auto-reload):**

  $$\text{THx} = 256 - N \quad (\text{written directly in C/ASM as } -N)$$

### Worked Example 1: Exact `50 ms` Delay at `11.0592 MHz` (Mode 1)

- $T_t = 12 / 11.0592\text{ MHz} = 1.085069\text{ }\mu\text{s}$.

- Required ticks: $N = 50{,}000 / 1.085069 = \mathbf{46{,}080}$ (exact integer!).

- Reload: $65536 - 46080 = 19456 = \mathbf{\text{4C00H}}$ → **`TH0 = 0x4C, TL0 = 0x00`**.

- Repeat 20 times for an exact **`1.000 s`** delay!

*(Same method for `25 ms` → $N = 23{,}040 \implies 65536 - 23040 = 42496 = \mathbf{\text{A600H}}$.)*

### Worked Example 2: `29.55 Hz` Square Wave on `P0.5` at `11.0592 MHz`

*(Matches the calculation pattern used in BACSE324 Assignment 3—note `TH0` SFR address is **`0x8C`**, `TL0 = 0x8A`!)*

- Full period: $T = 1 / 29.55 = 33.84095\text{ ms}$.

- Half-period (50% duty cycle): $T_{\text{half}} = 33.84095 / 2 = \mathbf{16.92047\text{ ms}}$.

- Required ticks: $N = 16920.47 / 1.085069 = 15593.91 \approx \mathbf{15{,}594}$.

- Reload: $65536 - 15594 = 49942 = \mathbf{\text{C316H}}$ → **`TH0 = 0xC3, TL0 = 0x16`**.

### Worked Example 3: `2.5 kHz` Square Wave Using Mode 2 Auto-Reload (`11.0592 MHz`)

- Period: $T = 1 / 2500 = 400\text{ }\mu\text{s} \implies T_{\text{half}} = 200\text{ }\mu\text{s}$.

- Ticks: $N = 200 / 1.085069 = 184.32 \approx \mathbf{184}$ ($\le 256$, fits in Mode 2!).

- Reload: $\text{TH1} = 256 - 184 = 72 = \mathbf{\text{0x48}}$ (or `TH1 = -184`).

- Actual frequency: $1 / (2 \times 184 \times 1.085069\text{ }\mu\text{s}) = \mathbf{2504.35\text{ Hz}}$ (`+0.17%` error).

### Worked Example 4: `1 kHz` Square Wave at `12 MHz` (Mode 1)

- $T_t = 1.000\text{ }\mu\text{s}$, $T_{\text{half}} = 500\text{ }\mu\text{s}$, $N = 500$.

- Reload: $65536 - 500 = 65036 = \mathbf{\text{FE0CH}}$ → **`TH0 = 0xFE, TL0 = 0x0C`**.

### 3.1 Embedded C: Polling vs. Interrupt-Driven Timer 0

**Polling Version (`29.55 Hz` on `P0.5`, `11.0592 MHz`):**

```c
#include <reg51.h>

sbit WAVE_PIN = P0^5;

void delay_half_period(void) {
    TH0 = 0xC3;             /* 65536 - 15594 = 49942 = 0xC316 */
    TL0 = 0x16;
    TR0 = 1;                /* Start Timer 0 */
    while (TF0 == 0);       /* CPU blocked waiting for overflow */
    TR0 = 0;                /* Stop Timer 0 */
    TF0 = 0;                /* Clear manually in polling mode */
}

void main(void) {
    TMOD = (TMOD & 0xF0) | 0x01; /* Timer 0, Mode 1 (preserve T1) */
    WAVE_PIN = 0;
    while (1) {
        WAVE_PIN = !WAVE_PIN;
        delay_half_period();
    }
}
```

**Interrupt-Driven Version (frees CPU for main tasks!):**

```c
#include <reg51.h>

sbit WAVE_PIN = P0^5;

void timer0_isr(void) interrupt 1 {   /* Vector 000BH = interrupt 1 */
    TH0 = 0xC3;             /* Reload immediately for minimal jitter */
    TL0 = 0x16;
    WAVE_PIN = !WAVE_PIN;   /* TF0 auto-cleared by hardware on entry */
}

void main(void) {
    TMOD = (TMOD & 0xF0) | 0x01;
    TH0 = 0xC3;
    TL0 = 0x16;
    ET0 = 1;                /* Enable Timer 0 interrupt */
    EA  = 1;                /* Enable global interrupts */
    TR0 = 1;                /* Start Timer 0 */
    while (1) {
        /* CPU is completely free for sensors, buttons, or UART */
    }
}
```

---

## 4. Event Counter Mode (`C/T' = 1`)

Flipping `C/T' = 1` disconnects the crystal and feeds external **`1 → 0` falling edges** into the timer register.

- **Pins:** Timer 0 counts pulses on **`T0` (`P3.4`)**; Timer 1 counts pulses on **`T1` (`P3.5`)**.

- **Input rule:** Always write **`1`** to `T0`/`T1` latch first so the pin acts as an input!

- **Max input pulse frequency:** Classic 8051 samples `Tx` once per machine cycle; input pulse must stay HIGH ≥ 1 MC and LOW ≥ 1 MC, so max frequency is **$f_{\text{osc}} / 24$** (`500 kHz` @ `12 MHz`).

- **Example — Count 60 pulses per second (Mode 2 auto-reload):**
  - `TMOD = 0x06` (`GATE=0, C/T'=1, M1=1, M0=0` → Counter 0 Mode 2).
  - `TH0 = -60` (`0xC4`) → overflows every 60 falling edges (`1 s` tick from a `60 Hz` source).

- **Example — Free-running 16-bit counter (Mode 1):**
  - `TMOD = 0x05` (Counter 0 Mode 1); `TH0 = 0; TL0 = 0; TR0 = 1;`.
  - Read live count directly from `TH0` and `TL0` (up to `65,535` events!).

---

## 5. Watchdog Timer (WDT)

Real embedded systems run unattended for years. A cosmic-ray bit flip, EMI spike, unhandled null pointer, or stuck `while (flag == 0)` sensor loop can freeze firmware permanently—**unless a Watchdog Timer resets it safely**.

```mermaid
flowchart LR
    RC["Independent Internal RC Osc"] --> WDT["Watchdog Down-Counter"]
    FW["Healthy Main Loop: kick_wdt()"] -.->|"Reloads counter before 0"| WDT
    WDT -->|"Hits 0 (hang detected!)"| RST["Hardware System Reset"]
    RST --> SAFE["Safe Startup + Log Reset Cause"]
```

- **How it works:** A hardware timer clocked by its **own dedicated RC oscillator** counts down toward zero. Healthy firmware periodically **kicks (pets/feeds)** the WDT to reload it. If code hangs, nobody kicks it → counter hits zero → **hard reset**!

- **8051 WDT note:** Classic AT89C51 has **no built-in WDT**; derivatives add one (e.g., **AT89S52** `WDTRST` at `0A6H` fed with `0x1E` then `0xE1`, or **8051Fx PCA Module 4**).

- **Window Watchdog (WWDT):** Rejects kicks that arrive **too late** (system froze) **AND too early** (runaway loop stuck kicking continuously!).

- **Reset-cause diagnostics & Brown-Out Reset (BOR):**
  - Status flags (`STATUS.TO'` on PIC, `RCC_CSR` on STM32, `esp_reset_reason()` on ESP32) tell firmware *why* it booted: power-on, external pin, brown-out dip, or watchdog timeout—crucial for field logging!
  - **BOR** holds the MCU in reset whenever `VDD` drops below safe operating voltage, preventing corrupted Flash/EEPROM writes.

### Golden Rules vs. Anti-Patterns for WDT Kicking

- **Good — Kick once in the main loop (or supervisor task):** Use task-health flags so the WDT is kicked *only* when every critical task checked in on time.

- **Bad — Kicking inside a Timer ISR!** Even if `main()` deadlocks completely, the Timer ISR keeps firing and happily petting the watchdog—**defeating the WDT completely!**

- **Bad — Kicking inside a blocking `while` wait:** Hides infinite sensor-hang bugs forever.

---

## 6. Common Mistakes and Misconceptions

- **Overwriting the whole `TMOD` register when configuring one timer.**
  - Use `TMOD = (TMOD & 0xF0) | 0x01;` (for T0) or `(TMOD & 0x0F) | 0x20;` (for T1) when both timers are used together!

- **Confusing `TH0` address (`0x8C`) with `TL1` (`0x8B`).**
  - Order is `TL0 = 8AH`, `TL1 = 8BH`, `TH0 = 8CH`, `TH1 = 8DH`.

- **Forgetting `TF0 = 0` in polling mode.**
  - Hardware clears `TFx` only on ISR vector entry; polling code skips all future delays if you forget.

- **Expecting a single 8051 Mode 1 timer to generate a `500 ms` delay directly.**
  - Max Mode 1 delay is `71.111 ms` (`11.0592 MHz`). Always loop smaller exact chunks (e.g., `10 × 50 ms`).

- **Using the *same* crystal clock to drive a watchdog.**
  - If the main crystal fails, the WDT dies with it! A reliable WDT runs on an **independent internal RC oscillator**.

---

## 7. Exam Notes

### Memorisation Checklist

- [ ] **8051 timer clock:** always $f_{\text{osc}} / 12$ (`1.000 μs` @ `12 MHz`, `1.085 μs` @ `11.0592 MHz`).
- [ ] **`TMOD` (`89H`):** `[GATE C/T' M1 M0]` for T1 | T0; **`TCON` (`88H`):** `TF1 TR1 TF0 TR0 IE1 IT1 IE0 IT0`.
- [ ] **Modes:** `0` = 13-bit, **`1` = 16-bit**, **`2` = 8-bit auto-reload**, `3` = split T0.
- [ ] **Reload:** Mode 1 = `65536 - N`; Mode 2 = `256 - N` (`-N`).
- [ ] **Counter mode:** `C/T' = 1`, falling edges on `P3.4 (T0)` / `P3.5 (T1)`, max rate $f_{\text{osc}} / 24$.
- [ ] **WDT:** independent RC clock, kicks from healthy main loop (**never** inside a blind Timer ISR!), window WDT catches both early & late kicks.

### Likely Exam Questions & Crisp Short Answers

1. **Q: Differentiate between Timer 0 Mode 1 and Mode 2 in the 8051.**
   **A:** **Mode 1** is a 16-bit non-auto-reload timer (max `65,536` ticks, `71.1 ms` @ `11.0592 MHz`) requiring software reload of `TH0:TL0` on every overflow. **Mode 2** is an 8-bit auto-reload timer (max `256` ticks) where `TH0` automatically reloads `TL0` on overflow, giving zero-jitter periodic rates ideal for UART baud generation.

2. **Q: Calculate `TH0` and `TL0` for a `50 ms` delay using Timer 0 Mode 1 at `11.0592 MHz`.**
   **A:** $T_t = 12 / 11.0592\text{ MHz} = 1.085069\text{ }\mu\text{s}$. Ticks $N = 50{,}000 / 1.085069 = 46{,}080$. Reload $= 65536 - 46080 = 19456 = \mathbf{\text{4C00H}}$ (`TH0 = 0x4C, TL0 = 0x00`).

3. **Q: What is the function of the `GATE` bit in `TMOD`?**
   **A:** When `GATE = 0`, the timer runs solely under software control (`TRx = 1`). When `GATE = 1`, the timer runs only when `TRx = 1` **and** the external `INTx'` pin is held HIGH—enabling hardware pulse-width measurement.

4. **Q: Why should you never kick a watchdog timer inside a periodic timer ISR?**
   **A:** Because a hardware timer interrupt can continue executing even when the main application loop is deadlocked or stuck in an infinite wait. Kicking inside the ISR masks the hang and prevents the watchdog from performing its recovery reset.

5. **Q: What is the maximum external pulse frequency an 8051 counter (`12 MHz` crystal) can reliably count?**
   **A:** **`500 kHz`** ($f_{\text{osc}} / 24$), because the 8051 samples `T0`/`T1` once per machine cycle (`12` clocks) and needs at least 1 MC HIGH and 1 MC LOW to detect each falling edge.
