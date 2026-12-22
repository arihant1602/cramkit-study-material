---
title: "Sensor Interfacing"
summary: "Covers sensor taxonomy and performance metrics, analog/digital signal conditioning, interfacing LM35, LDR, DHT11/DHT22, HC-SR04 ultrasonic, PIR, and IR proximity sensors, switch debouncing, calibration, and moving-average filtering with worked numericals and code."
---

A sensor translates a physical variable (temperature, light, distance, motion) into an electrical signal (voltage, resistance, pulse width, or serial packet). Raw sensor outputs are rarely clean enough for an MCU pin—they need **signal conditioning, proper timing protocols, debouncing, and filtering**.

---

## 1. Sensor Taxonomy and Performance Metrics

### 1.1 Classification

- **Active vs. Passive:**
  - **Passive** generates its own signal without excitation power (thermocouple, piezoelectric crystal, PIR pyroelectric).
  - **Active** requires external power/excitation to produce output (LM35, strain gauge, ultrasonic HC-SR04).

- **Analog vs. Digital output:**
  - **Analog:** Continuous voltage/current (LM35, LDR divider, thermistor) → connect to **ADC**.
  - **Digital:** Binary threshold (PIR, IR obstacle module), pulse-width (HC-SR04), or serial protocol (DHT11/22, BME280 over I2C).

### 1.2 Key Datasheet Metrics

| Metric | Crisp Definition |
| :--- | :--- |
| **Sensitivity** | Ratio of output change to input change ($\Delta V_{\text{out}} / \Delta x$, e.g., `10 mV/°C` for LM35) |
| **Resolution** | Smallest detectable change in the measured physical quantity |
| **Accuracy** | Closeness of the reading to the **true** reference value |
| **Precision (Repeatability)** | Consistency of repeated readings under identical conditions (low spread) |
| **Linearity** | Maximum deviation from an ideal straight-line input–output curve |
| **Hysteresis** | Difference in output when approaching a value from **below** vs. **above** |
| **Response Time** | Time for output to settle (typically `90%`) after a step change |
| **Drift** | Slow unwanted shift in output over time or temperature |
| **Range (Span)** | Minimum to maximum measurable value (`max - min`) |
| **SNR** | Ratio of true signal power to noise power (dB) |

- **Accuracy vs. Precision intuition:** Tightly clustered arrows far from the bullseye = **high precision, low accuracy** (fixable via **calibration** offset!); scattered arrows centered around the bullseye = **low precision** (fixable via **averaging/filtering**!).

---

## 2. Signal Conditioning Building Blocks

```mermaid
flowchart LR
    S["Raw Sensor"] --> SC["Bridge / Divider + Amplifier"]
    SC --> LPF["RC Anti-Aliasing LPF"]
    LPF --> ADC["MCU ADC / Comparator / Schmitt"]
```

- **Voltage Divider:** Converts resistive sensors (LDR, thermistor, flex sensor) into voltage:

  $$V_{\text{out}} = V_{cc} \cdot \frac{R_{\text{sensor}}}{R_{\text{fixed}} + R_{\text{sensor}}}$$

- **Wheatstone Bridge:** Detects tiny resistance changes ($\Delta R / R \approx 0.1\%$) in strain gauges and RTDs—cancels common-mode drift and temperature offset.

- **Instrumentation Amplifier (e.g., `INA128`):** Amplifies millivolt differential bridge signals with **high CMRR** (rejects mains noise!) and very high input impedance.

- **RC Low-Pass Anti-Aliasing Filter:** Strips high-frequency noise *before* sampling at $f_s$:

  $$f_c = \frac{1}{2 \pi R C}$$

  - *Worked check:* `R = 10 kΩ`, `C = 100 nF` → $f_c = 1 / (2\pi \times 10^4 \times 10^{-7}) = \mathbf{159.15\text{ Hz}}$.

- **Schmitt Trigger (e.g., `74HC14`):** Adds voltage hysteresis to turn slow, noisy analog edges into crisp single digital transitions (stops false multi-triggers!).

- **Optocoupler (e.g., `PC817`):** LED + phototransistor across an optical barrier—provides **galvanic isolation** protecting low-voltage MCUs from motors, relays, and industrial spikes.

---

## 3. Common Syllabus & Lab Sensors (Detailed Interfacing)

### 3.1 `LM35` Precision Temperature Sensor (Analog)

- **Transfer function:** Linear **`10 mV/°C`** (`0 °C = 0 mV`, `25 °C = 250 mV`, `100 °C = 1.00 V`); range `-55 °C` to `+150 °C` (basic `0–100 °C` single-supply).

- **8051 + `ADC0804`:** Set `Vref/2 = 1.28 V` → full-scale `2.56 V` → **`10 mV/LSB`** → digital byte equals `°C` directly! (Pairs directly with a `16×2` LCD on `P0` with `RS/RW/EN` on `P2.0–P2.2`, converting binary digits via `+ 0x30` ASCII offset!)

- **Arduino Uno (10-bit ADC) numerical (`T = 32 °C` → `320 mV`):**
  - Default `5 V` ref: $\text{ADC} = \text{round}(0.320 / 5 \times 1023) = \mathbf{65}$ (step = `4.88 mV` ≈ `0.49 °C/count`).
  - Internal `1.1 V` ref (`analogReference(INTERNAL)`): $\text{ADC} = \text{round}(0.320 / 1.1 \times 1023) = \mathbf{298}$ (step = **`1.07 mV` ≈ `0.11 °C/count` — `4.5×` better resolution!**).

### 3.2 `LDR` — Light-Dependent Resistor (Photoresistor)

- **Behavior:** Resistance drops dramatically in bright light (`~1 kΩ` bright, `~10 kΩ` room, `~100 kΩ+` dark).

- **Divider numerical ($V_{cc} = 5\text{ V}$, $R_{\text{fixed}} = 10\text{ k}\Omega$, LDR on lower leg to `GND`):**

| Lighting | $R_{\text{LDR}}$ | $V_{\text{out}} = 5 \cdot \frac{R_{\text{LDR}}}{10\text{k} + R_{\text{LDR}}}$ | 10-bit ADC (`0–1023`) |
| :--- | :--- | :--- | :--- |
| **Bright** | `1 kΩ` | `0.455 V` | **`93`** |
| **Room** | `10 kΩ` | `2.500 V` | **`512`** |
| **Dark** | `100 kΩ` | `4.545 V` | **`930`** |

- **Design rule:** Always add hysteresis around your light threshold (e.g., lamp ON if `ADC > 700`, OFF if `ADC < 550`) so passing shadows do not flicker lights!

### 3.3 `DHT11` / `DHT22` (Temperature + Humidity, Proprietary 1-Wire Protocol)

| Spec | **`DHT11`** | **`DHT22` (`AM2302`)** |
| :--- | :--- | :--- |
| **Temperature range / acc.** | `0–50 °C` (±2 °C) | `-40–80 °C` (±0.5 °C) |
| **Humidity range / acc.** | `20–90% RH` (±5%) | `0–100% RH` (±2–5%) |
| **Min sampling interval** | `1 s` | `2 s` |
| **Output** | 40-bit integer bytes | 40-bit tenths-resolution bytes |

- **Single-wire timing protocol (requires `4.7–10 kΩ` pull-up to `VCC`):**
  1. MCU pulls `DATA` **LOW ≥ `18 ms`** (DHT11) / `≥ 1 ms` (DHT22), then releases HIGH for `20–40 µs`.
  2. Sensor acknowledges: `80 µs LOW` + `80 µs HIGH`.
  3. Sensor transmits **40 bits** (5 bytes: `RH_int`, `RH_dec`, `T_int`, `T_dec`, **`Checksum`**):
     - Every bit starts with `50 µs LOW`.
     - **Bit `0`:** followed by **`26–28 µs HIGH`**.
     - **Bit `1`:** followed by **`70 µs HIGH`**.
  4. Verify `Checksum == (byte0 + byte1 + byte2 + byte3) & 0xFF` before trusting the reading!

### 3.4 `HC-SR04` Ultrasonic Distance Sensor

- **Principle:** Time-of-flight of a `40 kHz` sound burst (~`343 m/s` = **`0.0343 cm/µs`** in `20 °C` dry air).

- **Timing sequence:**
  1. Drive **`TRIG`** pin HIGH for **`10 µs`**, then LOW.
  2. Sensor emits 8 cycles of `40 kHz` ultrasound and raises **`ECHO`** HIGH until the reflection returns.
  3. Measure HIGH duration $t_{\text{echo}}$ (in `µs`).

- **Distance formula** (divide by **2** because sound travels **to** the target **and back**!):

  $$d\text{ (cm)} = \frac{t_{\text{echo}}\text{ (µs)} \times 0.0343}{2} \approx \frac{t_{\text{echo}}}{58.3}$$

- **Worked numericals:**

| Echo Pulse ($t_{\text{echo}}$) | Exact Distance ($t \times 0.0343 / 2$) | Shortcut ($t / 58$) |
| :--- | :--- | :--- |
| **`580 µs`** | **`9.95 cm`** | `10.00 cm` |
| **`1,166 µs`** | **`20.00 cm`** | `20.10 cm` |
| **`2,332 µs`** | **`39.99 cm`** | `40.21 cm` |
| **`5,831 µs`** | **`100.00 cm`** | `100.53 cm` |

- **Voltage caveat:** `HC-SR04` `ECHO` outputs **`5 V`** — always place a **`1 kΩ` / `2 kΩ` voltage divider** before feeding `ECHO` into a **`3.3 V` ESP32**!

### 3.5 `PIR` Motion & `IR` Proximity Sensors

- **`PIR` (Passive Infrared, e.g., `HC-SR501`):**
  - Detects **changes** in infrared heat radiation across a dual-element pyroelectric sensor + Fresnel lens.
  - Outputs digital `3.3 V` HIGH on motion (adjustable hold time & sensitivity pots; **needs `30–60 s` warm-up** after power-on).

- **`IR` Proximity / Obstacle Module:**
  - Pairs an IR LED + photodiode + **`LM393` comparator** with a potentiometer threshold.
  - Outputs digital LOW when reflected IR exceeds threshold (affected by bright sunlight and matte-black surfaces!).

### 3.6 Arduino Sketch: `HC-SR04` with Timeout Guard

```cpp
const uint8_t TRIG_PIN = 9;
const uint8_t ECHO_PIN = 10;

float readDistanceCm(void) {
    digitalWrite(TRIG_PIN, LOW);
    delayMicroseconds(2);
    digitalWrite(TRIG_PIN, HIGH);
    delayMicroseconds(10);          /* Exact 10 us trigger pulse */
    digitalWrite(TRIG_PIN, LOW);

    /* 30 ms timeout (~5 m max) prevents blocking forever if no echo */
    unsigned long echo_us = pulseIn(ECHO_PIN, HIGH, 30000UL);
    if (echo_us == 0) return -1.0f; /* Out of range sentinel */
    return (echo_us * 0.0343f) / 2.0f;
}

void setup(void) {
    Serial.begin(9600);
    pinMode(TRIG_PIN, OUTPUT);
    pinMode(ECHO_PIN, INPUT);
}

void loop(void) {
    float cm = readDistanceCm();
    if (cm >= 0.0f) {
        Serial.print("Distance: ");
        Serial.print(cm, 1);
        Serial.println(" cm");
    } else {
        Serial.println("Out of range");
    }
    delay(200);
}
```

---

## 4. Switch Debouncing, Calibration, and Noise Filtering

### 4.1 Mechanical Switch Debouncing

Physical button contacts literally **bounce** open and closed for **`5–20 ms`** on each press, fooling a fast MCU into counting 1 press as 8!

- **Hardware debounce:** Series resistor + capacitor RC filter (`τ ≈ 10 ms`) feeding a **Schmitt trigger (`74HC14`)**.

- **Software debounce (non-blocking timer):** Record `millis()` on first edge; accept the new state **only if it stays unchanged for `≥ 20–50 ms`** (far better than `delay(50)` which blocks the whole system!).

### 4.2 Calibration and Moving-Average Filter

- **Two-point linear calibration:** Measure known low ($x_1, y_1$) and high ($x_2, y_2$) standards to remove **offset** ($b$) and **gain** ($m$) errors: $y_{\text{cal}} = m \cdot y_{\text{raw}} + b$.

- **$N$-point moving average (FIR smoothing):** Cuts random white noise variance by factor $N$ (SNR improves by $\sqrt{N}$!):

  $$y[k] = \frac{1}{N} \sum_{i=0}^{N-1} x[k - i]$$

  - Typical choice: $N = 8$ or $16$ (powers of 2 allow a single fast right-shift `>> 3` or `>> 4` instead of slow division on 8-bit MCUs!).

---

## 5. Common Mistakes and Misconceptions

- **Forgetting to divide `HC-SR04` round-trip echo time by `2`.**
  - Gives double the true distance!

- **Calling `pulseIn()` with no timeout.**
  - Default timeout is `1 full second` (freezes real-time loops whenever no object reflects).

- **Connecting `DHT11`/`DHT22` without a pull-up resistor or polling faster than `1–2 s`.**
  - Open-drain 1-wire data stays stuck LOW or returns stale/checksum-failed reads.

- **Treating "precision" and "accuracy" as synonyms.**
  - A sensor reading `27.1, 27.1, 27.1 °C` in a `25.0 °C` room is **precise**, not **accurate** (needs offset calibration!).

- **Ignoring contact bounce on interrupt-driven buttons.**
  - One button click triggers the external interrupt 5–10 times in 10 ms!

---

## 6. Exam Notes

### Memorisation Checklist

- [ ] **Metrics:** Sensitivity, resolution, accuracy vs. precision, linearity, hysteresis, response time, drift, SNR.
- [ ] **Conditioning:** Voltage divider, Wheatstone bridge, instrumentation amp (high CMRR), RC LPF ($f_c = 1/(2\pi RC)$), Schmitt trigger, optocoupler.
- [ ] **`LM35`:** `10 mV/°C`; `ADC0804` `Vref/2 = 1.28 V`; Arduino `INTERNAL 1.1 V` ref boosts resolution `4.5×`.
- [ ] **`DHT11/22`:** 1-wire, 40-bit (`RH`, `T`, checksum); `26–28 µs` = `0`, `70 µs` = `1`.
- [ ] **`HC-SR04`:** `10 µs` `TRIG`, $d = (t \times 0.0343)/2 \approx t/58\text{ cm}$, `5 V → 3.3 V` divider for ESP32!
- [ ] **Debouncing (`5–20 ms` bounce):** RC + Schmitt trigger OR non-blocking timer check.
- [ ] **Filtering:** Moving average (power-of-2 window $N = 8, 16$ avoids division!).

### Likely Exam Questions & Crisp Short Answers

1. **Q: Differentiate between accuracy and precision using a sensor example.**
   **A:** **Accuracy** is how close readings are to the true value; **precision** is how tightly repeated readings cluster together. A thermometer consistently reading `37.2, 37.2, 37.3 °C` in `35.0 °C` water is **highly precise** but **inaccurate** (offset error of `+2.2 °C`).

2. **Q: An `HC-SR04` outputs a `1,750 µs` echo pulse at `20 °C`. Calculate the target distance.**
   **A:** $d = \frac{1750 \times 0.0343}{2} = \mathbf{30.01\text{ cm}}$ (approx. $1750/58 = 30.17\text{ cm}$).

3. **Q: Why is a Wheatstone bridge paired with an instrumentation amplifier for strain gauges?**
   **A:** Strain gauges produce tiny millivolt resistance changes buried in temperature drift and mains noise. The bridge converts small $\Delta R$ to a differential voltage while canceling common drift, and the instrumentation amplifier boosts it with **high CMRR** and high input impedance.

4. **Q: How does a `DHT11` distinguish logic `0` from logic `1` on a single data wire?**
   **A:** Every bit begins with a `50 µs` LOW slot; a subsequent HIGH pulse of **`26–28 µs`** encodes **`0`**, whereas **`70 µs`** HIGH encodes **`1`**.

5. **Q: Why must mechanical switches be debounced, and how do you debounce without blocking the CPU?**
   **A:** Springy metal contacts chatter for `5–20 ms` per press, producing multiple false edges. Non-blocking software debouncing timestamps the first transition and accepts the new state only after it remains stable for `≥ 20–50 ms` without calling `delay()`.
