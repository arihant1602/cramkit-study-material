---
title: "Analog-to-Digital and Digital-to-Analog Interfacing"
summary: "Explains the ADC sampling/quantization pipeline, Nyquist-Shannon theorem, SNR, ADC architectures with a worked 8-bit SAR trace, 8051 interfacing with ADC0804 and ADC0808/0809, binary-weighted and R-2R DAC derivations, DAC0808 op-amp interfacing, and sine-wave lookup-table Embedded C code."
---

Microcontrollers think only in binary (`0`s and `1`s), while the physical world is continuous (temperature, sound, voltage, speed). **ADCs** convert real-world analog voltages into binary numbers, and **DACs** convert binary numbers back into analog currents or voltages.

---

## 1. The Analog-to-Digital Conversion Pipeline

```mermaid
flowchart LR
    IN["Analog Input x(t)"] --> AAF["Anti-Aliasing LPF"]
    AAF --> SH["Sample & Hold (fs >= 2 fmax)"]
    SH --> Q["Quantizer (2^n Levels)"]
    Q --> ENC["Binary Encoder (n bits)"]
    ENC --> OUT["Digital Code D"]
```

- **Sampling (discretizing time):** Captures the instantaneous voltage at uniform intervals $T_s = 1 / f_s$, using a **Sample-and-Hold (S/H)** capacitor so the voltage stays frozen during conversion.

- **Nyquist–Shannon Sampling Theorem:** To reconstruct a band-limited signal with highest frequency $f_{\max}$ without loss of information:

  $$f_s \ge 2 f_{\max}$$

  - **Aliasing:** Sampling below $2 f_{\max}$ folds high-frequency energy down into fake low-frequency tones that cannot be removed afterward.
  - **Practical rule:** Place an analog **anti-aliasing low-pass filter** before the ADC and sample at **$f_s \approx 5\text{ to }10 \times f_{\max}$** (for example, `44.1 kHz` audio for `20 kHz` hearing).

- **Quantization (discretizing amplitude):** Rounds the held sample onto one of $2^n$ discrete steps for an $n$-bit ADC.

  - **Step size / resolution (LSB weight):**

    $$\Delta = \frac{V_{\text{ref}}^+ - V_{\text{ref}}^-}{2^n}$$

  - **Maximum representable voltage** (code $2^n - 1$): $V_{\max} = V_{\text{ref}} - \Delta$.
  - **Quantization error:** Unavoidable rounding error bounded within $\pm \Delta / 2$ (for ideal mid-tread rounding).
  - **Ideal Signal-to-Quantization-Noise Ratio (SQNR):**

    $$\text{SQNR (dB)} \approx 6.02\,n + 1.76$$

    *(Every +1 bit of resolution doubles the levels and adds **`+6.02 dB`** of dynamic range!)*

- **Digital output code formula** (assuming $V_{\text{ref}}^- = 0\text{ V}$):

  $$D = \left\lfloor \frac{V_{\text{in}}}{\Delta} \right\rfloor = \left\lfloor \frac{V_{\text{in}}}{V_{\text{ref}}} \cdot 2^n \right\rfloor \quad (\text{clamped to } 0 \dots 2^n - 1)$$

  *(Common datasheet note: some textbooks divide by $2^n - 1$; specify your convention clearly in exams—classic `ADC0804`/`ADC0808` use $V_{\text{ref}} / 2^n$.)*

### Quick Resolution Reference ($V_{\text{ref}} = 5.0\text{ V}$)

| Bits ($n$) | Levels ($2^n$) | Step Size ($\Delta = 5/2^n$) | Ideal SQNR | Typical Use |
| :--- | :--- | :--- | :--- | :--- |
| **8-bit** | 256 | `19.53 mV` | `49.92 dB` | Simple lab demos (`ADC0804/0808`) |
| **10-bit** | 1,024 | `4.88 mV` | `61.96 dB` | Arduino Uno, PIC16F877A |
| **12-bit** | 4,096 | `1.22 mV` | `74.00 dB` | ESP32, STM32 control/sensors |
| **16-bit** | 65,536 | `0.076 mV` | `98.08 dB` | Digital audio, precision telemetry |

---

## 2. ADC Architectures Compared

| Architecture | Speed | Resolution | Cost / Area | Conversion Time | Core Mechanism | Best Use |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Flash (Parallel)** | **Fastest** (GSPS) | Low (`4–8 bit`) | Very high ($2^n - 1$ comparators) | **1 clock** | All thresholds compared simultaneously | Radar, scopes, high-speed RF |
| **SAR** | Fast (`100 k–5 MSPS`) | Medium–high (`8–18 bit`) | Low–medium | **$n$ clocks** | Binary search via internal DAC | **Most MCUs** (`ADC0804/0809`, STM32) |
| **Dual-Slope Integrating** | Slow (`10–100 SPS`) | High (`12–24 bit`) | Low | Fixed slow ramp | Integrates $V_{\text{in}}$, de-integrates $V_{\text{ref}}$ | Digital multimeters (rejects `50/60 Hz`!) |
| **Sigma–Delta ($\Sigma\Delta$)** | Slow–medium | **Highest** (`16–24+ bit`) | Low analog, high DSP | Oversampled | 1-bit oversampling + noise shaping + decimation | Audio codecs, load cells, precision RTDs |

- **Why Dual-Slope kills `50/60 Hz` mains hum:** Choosing integration time as an integer multiple of the mains period (`20 ms` for `50 Hz`, `16.67 ms` for `60 Hz`) averages sinusoidal AC noise mathematically to zero!

### 2.1 Worked Example: 8-Bit SAR Binary-Search Trace

- **Given:** $n = 8$, $V_{\text{ref}} = 5.0\text{ V}$, $V_{\text{in}} = \mathbf{3.25\text{ V}}$, step $\Delta = 5/256 = 19.53125\text{ mV}$.

- **Rule:** Test each bit from **MSB (`b7`) to LSB (`b0`)** by setting it to `1`. Keep it `1` if $V_{\text{in}} \ge V_{\text{DAC}}$; clear it to `0` otherwise.

| Step | Bit Tested | Trial Code (Binary / Dec) | $V_{\text{DAC}} = \frac{\text{trial}}{256} \times 5\text{ V}$ | Is $3.25 \ge V_{\text{DAC}}$? | Kept Register |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **1** | `b7` | `10000000` (128) | `2.50000 V` | Yes | `10000000` |
| **2** | `b6` | `11000000` (192) | `3.75000 V` | No | `10000000` |
| **3** | `b5` | `10100000` (160) | `3.12500 V` | Yes | `10100000` |
| **4** | `b4` | `10110000` (176) | `3.43750 V` | No | `10100000` |
| **5** | `b3` | `10101000` (168) | `3.28125 V` | No | `10100000` |
| **6** | `b2` | `10100100` (164) | `3.20312 V` | Yes | `10100100` |
| **7** | `b1` | `10100110` (166) | `3.24219 V` | Yes | `10100110` |
| **8** | `b0` | `10100111` (167) | `3.26172 V` | No | **`10100110`** |

- **Result:** Digital output = `10100110` = `166` = **`0xA6`** (represents `3.24219 V`; truncation error = **`+7.81 mV`**, well under `19.53 mV`!).

---

## 3. Interfacing `ADC0804` and `ADC0808 / ADC0809` with 8051

Classic 8051 has **no on-chip ADC**, so labs pair it with external 8-bit SAR converters:

| Feature | **`ADC0804`** (20-pin) | **`ADC0808 / ADC0809`** (28-pin) |
| :--- | :--- | :--- |
| **Resolution / Architecture** | 8-bit SAR | 8-bit SAR |
| **Analog Input Channels** | **1 differential** (`Vin(+)`, `Vin(-)`) | **8 single-ended** (`IN0–IN7`) |
| **Channel-Select Pins** | None | `ADD A, ADD B, ADD C` + **`ALE`** latch |
| **Start Conversion** | **`WR'`** (LOW-to-HIGH pulse) | **`START`** (HIGH-to-LOW pulse) |
| **Conversion Complete** | **`INTR'`** (goes LOW when done) | **`EOC`** (goes LOW while busy, **HIGH when done**) |
| **Read Enable** | **`RD'`** (active-LOW) | **`OE`** (active-**HIGH**) |
| **Clock Source** | Internal RC (`R = 10 kΩ, C = 150 pF`) or ext. | **External clock only** (typical `500–640 kHz`) |
| **Reference Scaling** | **`Vref/2`** pin (full-scale = `2 × Vref/2`) | Separate `Vref(+)` and `Vref(-)` pins |

- **Key `ADC0804` step-size trick for `LM35`:**
  - Leave `Vref/2` open → defaults to `2.5 V` → full-scale = `5.0 V`, step = `19.53 mV`.
  - Apply **`Vref/2 = 1.28 V`** → full-scale = `2.56 V`, step = $2.56 / 256 = \mathbf{10.00\text{ mV/LSB}}$!
  - Since `LM35` outputs **`10 mV/°C`**, `35 °C` (`350 mV`) produces digital byte **`35` (`0x23`)** directly—no scaling math needed!

- **`ADC0809` single-channel conversion handshake:**
  1. Place channel index (`000`–`111`) on `ADD C, ADD B, ADD A`.
  2. Pulse **`ALE`** HIGH then LOW (latches channel address into internal MUX).
  3. Pulse **`START`** HIGH then LOW (begins 8-bit SAR conversion).
  4. Wait until **`EOC`** transitions LOW → HIGH (or handle `EOC` via external interrupt!).
  5. Set **`OE = 1`**, read 8-bit byte from data port `D0–D7`, then set **`OE = 0`**.

### 3.1 8051 + `ADC0804` Embedded C (Polling & Interrupt Option)

```c
#include <reg51.h>

sbit ADC_RD   = P1^0;    /* Active-LOW read enable  */
sbit ADC_WR   = P1^1;    /* Active-LOW start write  */
sbit ADC_INTR = P1^2;    /* Active-LOW end-of-conv  */

unsigned char read_adc0804(void) {
    unsigned char val;
    ADC_WR = 0;          /* Pull WR' LOW            */
    ADC_WR = 1;          /* Rising edge starts SAR  */
    while (ADC_INTR == 1); /* Wait for INTR' = LOW  */
    ADC_RD = 0;          /* Enable tri-state output */
    val = P3;            /* Read 8-bit byte from P3 */
    ADC_RD = 1;          /* Release data bus        */
    return val;
}

void main(void) {
    P3 = 0xFF;           /* Configure P3 as input   */
    ADC_INTR = 1;        /* Configure INTR' as input*/
    ADC_RD = 1;
    ADC_WR = 1;

    while (1) {
        unsigned char sample = read_adc0804();
        P2 = sample;     /* Display raw value on P2 */
    }
}
```

- **Interrupt-driven alternative:** Wire `ADC_INTR` to **`INT0'` (`P3.2`)** with `IT0 = 1` (falling-edge), `EX0 = 1`, `EA = 1`. The CPU executes other tasks while the ADC converts, and reads the byte inside `void adc_isr(void) interrupt 0`.

---

## 4. Digital-to-Analog Converter (DAC) Architectures

A DAC turns an $n$-bit binary word $b_{n-1} \dots b_0$ into a proportional analog current or voltage.

### 4.1 Binary-Weighted Resistor DAC

- **Topology:** Each bit switch feeds an inverting op-amp virtual ground through a resistor weighted by powers of 2: $R$ (MSB), $2R$, $4R$, up to $2^{n-1}R$ (LSB), with feedback resistor $R_f$.

- **Output derivation (KCL at virtual ground node $V_- = 0\text{ V}$):**

  $$I_{\text{out}} = \frac{V_{\text{ref}}}{R} \sum_{k=0}^{n-1} \frac{b_k}{2^{n-1-k}}, \qquad V_{\text{out}} = -R_f \cdot I_{\text{out}} = -V_{\text{ref}} \frac{R_f}{R} \left(b_{n-1} + \frac{b_{n-2}}{2} + \frac{b_{n-3}}{4} + \frac{b_{n-4}}{8}\right)$$

  *(Shown for a 4-bit converter; general $n$-bit sum runs $k = 0 \text{ to } n - 1$.)*

- **Fatal drawback:** Requires a massive spread of precision resistors!
  - For 8 bits: $R$ to $128R$ (ratio `128:1`).
  - For 12 bits: $R$ to $2048R$ (ratio `2048:1`) — practically impossible to match on an IC die, causing temperature drift and non-monotonicity.

### 4.2 R-2R Ladder DAC

- **Topology:** Uses **only two resistor values** (`R` and `2R`) regardless of bit count $n$!

- **Thevenin proof (why currents halve cleanly):**
  - Start at the LSB termination: `2R` terminator in parallel with LSB `2R` leg equals **`R`**.
  - Moving right by one node adds series `R`, giving `R + R = 2R`.
  - That `2R` sits in parallel with the next bit's `2R` leg, yielding **`R`** again!
  - By induction, **every node splits incoming current exactly 50/50**.

- **Output derivation (current-mode R-2R into op-amp virtual ground):**
  - Total ladder input current at MSB node: $I_{\text{total}} = V_{\text{ref}} / (2R \parallel 2R) = V_{\text{ref}} / R$.
  - Current splits: $I_{n-1} = V_{\text{ref}}/(2R)$, $I_{n-2} = V_{\text{ref}}/(4R)$, down to $I_0 = V_{\text{ref}}/(2^n R)$.

  $$I_{\text{out}} = \frac{V_{\text{ref}}}{R} \sum_{k=0}^{n-1} \frac{b_k}{2^{n-k}} = I_{\text{ref}} \cdot \frac{D}{2^n}$$

  $$V_{\text{out}} = -I_{\text{out}} \cdot R_f = -V_{\text{ref}} \cdot \frac{R_f}{R} \cdot \frac{D}{2^n}$$

### 4.3 Binary-Weighted vs. R-2R Ladder

| Feature | Binary-Weighted Resistor | R-2R Ladder |
| :--- | :--- | :--- |
| **Unique resistor values needed** | $n$ distinct values ($R$ to $2^{n-1}R$) | **Only 2 values** (`R` and `2R`) |
| **Resistance ratio (12-bit)** | `2048 : 1` (hard to manufacture) | **`2 : 1`** (trivial on silicon!) |
| **Temperature tracking** | Poor (different resistor sizes) | Excellent (uniform matched resistors) |
| **Scalability to 8–16 bits** | Impractical beyond ~4 bits | Standard in real ICs (`DAC0808`) |

---

## 5. `DAC0808` Interfacing with 8051

**`DAC0808`** is an 8-bit **R-2R current-output DAC** (not voltage-output!). It outputs a proportional sink current $I_{\text{out}}$, so an **op-amp current-to-voltage (I-to-V) converter** is mandatory to get voltage.

```mermaid
flowchart LR
    MCU["8051 Port P1 (D0-D7)"] --> DAC["DAC0808 (Iref = Vref / Rref)"]
    DAC -->|"Iout"| OP["Op-Amp I-to-V Converter (Rf)"]
    OP --> OUT["Analog Vout = Iout * Rf"]
```

- **Current formula:**

  $$I_{\text{out}} = I_{\text{ref}} \cdot \left(\frac{D}{256}\right), \qquad I_{\text{ref}} = \frac{V_{\text{ref}}}{R_{\text{ref}}}$$

  - Typical datasheet setup: $V_{\text{ref}} = 10\text{ V}$, $R_{\text{ref}} = 5\text{ k}\Omega \implies I_{\text{ref}} = \mathbf{2.00\text{ mA}}$, and $R_f = 5\text{ k}\Omega$.
  - Output voltage magnitude: $|V_{\text{out}}| = I_{\text{out}} \times R_f$.

### 5.1 Worked Example: `DAC0808` Values & 12-Sample Sine Table

| Digital Code `D` (Hex / Dec) | $I_{\text{out}} = 2\text{ mA} \times (D / 256)$ | $|V_{\text{out}}| = I_{\text{out}} \times 5\text{ k}\Omega$ |
| :--- | :--- | :--- |
| `0x00` (0) | `0.0000 mA` | `0.000 V` |
| `0x80` (128) | `1.0000 mA` | `5.000 V` |
| `0xC0` (192) | `1.5000 mA` | `7.500 V` |
| `0xFF` (255) | `1.9922 mA` | `9.961 V` |

- **12-sample sine wave** ($V_{\text{out}} = 5 + 5\sin\theta$, $\theta = 0^\circ$ to $330^\circ$ in $30^\circ$ steps; $\text{code} = \text{round}(V_{\text{out}} \times 255 / 10)$):
  - `0°`: `5.000 V` → `128` (`0x80`)
  - `30°`: `7.500 V` → `191` (`0xBF`)
  - `60°`: `9.330 V` → `238` (`0xEE`)
  - `90°`: `10.000 V` → `255` (`0xFF`)
  - `120°`: `9.330 V` → `238` (`0xEE`)
  - `150°`: `7.500 V` → `191` (`0xBF`)
  - `180°`: `5.000 V` → `128` (`0x80`)
  - `210°`: `2.500 V` → `64` (`0x40`)
  - `240°`: `0.670 V` → `17` (`0x11`)
  - `270°`: `0.000 V` → `0` (`0x00`)
  - `300°`: `0.670 V` → `17` (`0x11`)
  - `330°`: `2.500 V` → `64` (`0x40`)

### 5.2 8051 `DAC0808` Sine-Wave Generator (Embedded C)

```c
#include <reg51.h>

/* 12-point sine table stored in code ROM to save internal RAM */
code unsigned char SINE_LUT[12] = {
    128, 191, 238, 255, 238, 191,
    128,  64,  17,   0,  17,  64
};

void main(void) {
    unsigned char i;
    while (1) {
        for (i = 0; i < 12; i++) {
            P1 = SINE_LUT[i];   /* Output sample to DAC0808 inputs */
        }
    }
}
```

- **Ramp / sawtooth:** Replace `for` body with `P1 = x++;` (`0 → 255 → 0`).

- **Triangle wave:** Increment `0 → 255`, then decrement `255 → 0`.

- **Smoothing:** Follow the op-amp output with a simple RC low-pass filter to smooth out staircase steps.

---

## 6. Common Mistakes and Misconceptions

- **Forgetting the op-amp I-to-V stage on `DAC0808`.**
  - `DAC0808` outputs **current**, not voltage—reading pin 4 (`Iout`) directly without `R_f` + op-amp yields tiny/distorted signals.

- **Sampling at *exactly* $2 f_{\max}$ in practice.**
  - Nyquist requires $f_s > 2 f_{\max}$ strictly in real systems because practical anti-aliasing filters have gradual roll-off; always oversample (`5–10×`).

- **Mixing up `ADC0804` (`INTR'` active-LOW, `RD'` active-LOW) with `ADC0808/0809` (`EOC` goes HIGH when done, `OE` active-HIGH).**
  - Polling `while (EOC == 1)` on `ADC0809` hangs forever or reads garbage before conversion completes!

- **Omitting `code` keyword in Keil C51 for large sine lookup tables.**
  - Without `code`, the array eats precious bytes out of the 8051's tiny `128 B` internal RAM.

---

## 7. Exam Notes

### Memorisation Checklist

- [ ] **Nyquist:** $f_s \ge 2 f_{\max}$ (prevent aliasing); **Step:** $\Delta = V_{\text{ref}} / 2^n$; **Error:** $\pm \Delta/2$; **SQNR:** $6.02n + 1.76\text{ dB}$.
- [ ] **ADC types:** Flash (fastest, $2^n-1$ comparators), SAR ($n$ clocks, MCU workhorse), Dual-Slope (rejects `50/60 Hz`), Sigma–Delta (highest resolution).
- [ ] **`ADC0804`:** 1-ch, `WR'` start, `INTR'` LOW done, `RD'` LOW read; `Vref/2 = 1.28 V` → `10 mV/step` for `LM35`.
- [ ] **`ADC0808/0809`:** 8-ch, `ADD A–C` + `ALE`, `START` pulse, `EOC` HIGH done, `OE` HIGH read.
- [ ] **DACs:** Binary-weighted (huge $2^{n-1}:1$ ratio) vs. **R-2R** (only `R` and `2R`!).
- [ ] **`DAC0808`:** current output $I_{\text{out}} = I_{\text{ref}}(D/256)$; needs op-amp I-to-V converter.

### Likely Exam Questions & Crisp Short Answers

1. **Q: State the Nyquist–Shannon sampling theorem and explain aliasing.**
   **A:** A band-limited signal with maximum frequency $f_{\max}$ must be sampled at $f_s \ge 2 f_{\max}$ to allow exact reconstruction. Sampling slower causes **aliasing**, where high-frequency components fold into indistinguishable false low-frequency signals.

2. **Q: Why is the R-2R ladder preferred over a binary-weighted resistor DAC?**
   **A:** A binary-weighted DAC needs $n$ resistors spanning a $2^{n-1}:1$ ratio (e.g., `2048:1` for 12-bit), making precision matching and temperature tracking impractical. An R-2R ladder needs **only two values (`R` and `2R`)** for any resolution.

3. **Q: Calculate step size and ideal SQNR for a 12-bit ADC with $V_{\text{ref}} = 5\text{ V}$.**
   **A:** $\Delta = 5 / 2^{12} = 5 / 4096 = \mathbf{1.22\text{ mV}}$, and $\text{SQNR} = 6.02(12) + 1.76 = \mathbf{74.00\text{ dB}}$.

4. **Q: Why must `Vref/2` on `ADC0804` be set to `1.28 V` when interfacing an `LM35` temperature sensor?**
   **A:** Full-scale input of `ADC0804` is $2 \times (V_{\text{ref}}/2) = 2.56\text{ V}$. Dividing by $256$ levels gives **`10 mV/LSB`**, matching the `LM35` sensitivity (`10 mV/°C`) so the ADC output directly equals temperature in `°C`.

5. **Q: Why does a dual-slope integrating ADC reject `50 Hz` power-line noise?**
   **A:** Integrating the input over an exact multiple of the `50 Hz` period (`20 ms`) cancels the positive and negative halves of the sinusoidal interference, driving its net contribution to zero.

6. **Q: Why is an op-amp required at the output of `DAC0808`?**
   **A:** `DAC0808` is a current-output DAC ($I_{\text{out}} = I_{\text{ref}} \cdot D/256$); an op-amp configured as a current-to-voltage (I-to-V) converter transforms that current into a usable voltage $V_{\text{out}} = I_{\text{out}} R_f$.
