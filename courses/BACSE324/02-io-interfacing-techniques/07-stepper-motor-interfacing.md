---
title: "Stepper Motor Interfacing"
summary: "Covers stepper motor principles, step-angle and RPM formulas, motor/driver comparisons (PM/VR/Hybrid, unipolar vs. bipolar, ULN2003 vs. A4988), all three 4-coil excitation tables (wave, full-step, half-step), microstepping, worked numericals, and 8051/Arduino code."
---

A **stepper motor** converts digital pulses into **exact discrete angular steps**. Unlike a DC motor (which spins freely and needs an encoder to track position), a stepper rotates a fixed angle per pulse—giving **open-loop precision positioning** for 3D printers, CNC routers, camera gimbals, and robotics.

---

## 1. Fundamentals and Core Formulas

- **Stator & Rotor:** Stationary **stator** coils are energized in sequence to generate a rotating magnetic field; the toothed **rotor** snaps into alignment with the active stator poles.

- **Step Angle ($\theta_s$) & Steps per Revolution ($N$):**

  $$\theta_s = \frac{360^\circ}{N_{\text{steps/rev}}} \quad \Longleftrightarrow \quad N_{\text{steps/rev}} = \frac{360^\circ}{\theta_s}$$

- **Speed (RPM) ↔ Step Pulse Frequency ($f$, steps/sec):**

  $$f\text{ (steps/s)} = \frac{\text{RPM} \times N_{\text{steps/rev}}}{60}, \qquad T_{\text{step}} = \frac{1}{f}$$

- **Common real-world steppers:**

| Stepper Motor | Full Step Angle | Full Steps / Rev | Half-Step Angle | Half-Steps / Rev |
| :--- | :--- | :--- | :--- | :--- |
| **NEMA 17 (industrial standard)** | **`1.8°`** | **`200`** | `0.9°` | `400` |
| **Basic lab PM stepper** | **`7.5°`** | **`48`** | `3.75°` | `96` |
| **`28BYJ-48` (nominal 64:1 gearbox)** | `~0.1758°` | **`2,048`** | `~0.0879°` | **`4,096`** |

---

## 2. Motor Types and Driver ICs

### 2.1 Rotor Construction Types

| Type | Rotor Design | Step Angle | Holding Torque | Detent Torque (Unpowered) | Typical Use |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Variable Reluctance (VR)** | Soft-iron toothed wheel (no magnet) | `15°–30°` | Low–medium | **None** | Simple legacy positioning |
| **Permanent Magnet (PM)** | Magnetized smooth rotor | `7.5°–15°` | Medium | **Yes** | Cheap toys, `28BYJ-48`, gauges |
| **Hybrid** | Magnetized + fine toothed caps | **`0.9°–1.8°`** | **Highest** | **Yes** | **3D printers, CNC (`NEMA 17`)** |

### 2.2 Unipolar vs. Bipolar Winding & Driver Choice

| Feature | **Unipolar** (5- or 6-wire) | **Bipolar** (4-wire) |
| :--- | :--- | :--- |
| **Coil structure** | Center-tapped coils (2 halves/phase) | Single coils; **current must reverse** |
| **Active copper used** | Only **50%** per phase at a time | **100%** of each coil energized |
| **Torque (same frame size)** | Lower (~`70%` of bipolar) | **Higher (~`30–40%` more torque)** |
| **Driver complexity** | Simple low-side switches (**`ULN2003`**) | Dual H-bridge (**`L293D` / `A4988` / `DRV8825`**) |

- **`ULN2003` Darlington Array (standard 8051/Arduino `28BYJ-48` driver):**
  - **7 inverted NPN Darlington channels**, each rated **`500 mA`**, up to **`50 V`**.
  - **Built-in freewheeling clamp diodes** (connect `COM` pin 9 to motor supply `+V`!).
  - Logic: MCU sends `1` → driver pulls coil end **LOW (`GND`)** to energize it.

- **`A4988` / `DRV8825` (modern bipolar chopper drivers):**
  - Take just **2 MCU pins (`STEP` + `DIR`)**—handles full/half/quarter/`1/16` microstepping and active **current limiting** automatically!

```mermaid
flowchart LR
    MCU1["8051 (P1.0-P1.3)"] --> ULN["ULN2003 Darlington Array (COM = +Vm)"]
    ULN --> UNI["Unipolar Stepper (5/6-wire)"]
    MCU2["MCU (STEP + DIR)"] --> A49["A4988 / DRV8825 Chopper Driver"]
    A49 --> BIP["Bipolar Stepper (4-wire, e.g., NEMA 17)"]
```

---

## 3. All Three 4-Coil Excitation Sequences

*(Bit mapping for all tables below: **`Coil D = P1.3 (MSB)`**, **`Coil C = P1.2`**, **`Coil B = P1.1`**, **`Coil A = P1.0 (LSB)`**. Reverse row order to spin the opposite direction!)*

### 3.1 Wave Drive (1-Phase ON — 4-Step Sequence)

| Step | `D (P1.3)` | `C (P1.2)` | `B (P1.1)` | `A (P1.0)` | Hex |
| :--- | :---: | :---: | :---: | :---: | :--- |
| **1** | `0` | `0` | `0` | **`1`** | **`0x01`** |
| **2** | `0` | `0` | **`1`** | `0` | **`0x02`** |
| **3** | `0` | **`1`** | `0` | `0` | **`0x04`** |
| **4** | **`1`** | `0` | `0` | `0` | **`0x08`** |

- Only **1 coil** energized per step → **lowest power draw**, **lowest torque**.

### 3.2 Full-Step Drive (2-Phase ON — 4-Step Sequence)

| Step | `D (P1.3)` | `C (P1.2)` | `B (P1.1)` | `A (P1.0)` | Hex |
| :--- | :---: | :---: | :---: | :---: | :--- |
| **1** | `0` | `0` | **`1`** | **`1`** | **`0x03`** |
| **2** | `0` | **`1`** | **`1`** | `0` | **`0x06`** |
| **3** | **`1`** | **`1`** | `0` | `0` | **`0x0C`** |
| **4** | **`1`** | `0` | `0` | **`1`** | **`0x09`** |

- **2 adjacent coils** energized together → rotor locks midway between poles with **`~1.41×` ($\sqrt{2}$) higher torque** than wave drive, at the same step angle!

### 3.3 Half-Step Drive (Alternating 1 & 2 Phases — 8-Step Sequence)

| Step | `D (P1.3)` | `C (P1.2)` | `B (P1.1)` | `A (P1.0)` | Hex | Active Coils |
| :--- | :---: | :---: | :---: | :---: | :--- | :--- |
| **1** | `0` | `0` | `0` | **`1`** | **`0x01`** | A |
| **2** | `0` | `0` | **`1`** | **`1`** | **`0x03`** | A + B |
| **3** | `0` | `0` | **`1`** | `0` | **`0x02`** | B |
| **4** | `0` | **`1`** | **`1`** | `0` | **`0x06`** | B + C |
| **5** | `0` | **`1`** | `0` | `0` | **`0x04`** | C |
| **6** | **`1`** | **`1`** | `0` | `0` | **`0x0C`** | C + D |
| **7** | **`1`** | `0` | `0` | `0` | **`0x08`** | D |
| **8** | **`1`** | `0` | `0` | **`1`** | **`0x09`** | D + A |

- **Doubles angular resolution** (`1.8° → 0.9°`, `200 → 400` steps/rev) and reduces vibration, though torque ripples slightly between 1-coil and 2-coil steps.

### 3.4 Sequence & Microstepping Summary

| Mode | Coils ON | Steps / Cycle | Relative Resolution | Relative Torque | Notes |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Wave Drive** | 1 | 4 | `1×` | **`0.71×`** (lowest) | Saves power; rarely used for loads |
| **Full-Step (2-Phase)** | 2 | 4 | `1×` | **`1.00×`** (max steady) | Standard industrial full-step |
| **Half-Step** | 1 & 2 alt. | 8 | **`2×`** | `~0.71–1.00×` (ripple) | Smoother, twice the precision |
| **Microstepping (`1/16`, `1/32`)** | Sine-modulated PWM | `64+` | **`16×–256×`** | Smooth, lower incremental | Near-silent CNC / 3D printers |

- **Microstepping intuition:** Instead of abrupt full-current switching, a chopper driver sends **sine/cosine PWM currents** ($I_A = I_{\max}\cos\theta$, $I_B = I_{\max}\sin\theta$) into both bipolar coils, holding the rotor cleanly at fractional positions between full steps!

---

## 4. Worked Numericals

### Worked Example 1: Angle, Steps, and RPM (`1.8°` Stepper)

A `1.8°` hybrid stepper must rotate **`90°`**, then spin continuously at **`60 RPM`**.

- **Steps per rev:** $N = 360^\circ / 1.8^\circ = \mathbf{200\text{ full steps/rev}}$.

- **Steps for `90°`:** $90^\circ / 1.8^\circ = \mathbf{50\text{ full steps}}$ (or `100` half-steps).

- **Step frequency at `60 RPM` (full-step):**
  $$f = \frac{60 \times 200}{60} = \mathbf{200\text{ steps/s}} \implies T_{\text{step}} = \frac{1}{200} = \mathbf{5.00\text{ ms/step}}$$

- **8051 Timer 0 Mode 1 reload for `5.00 ms` @ `11.0592 MHz`:**
  - $N_t = 5000 / 1.085069 = \mathbf{4{,}608}$ exact ticks!
  - Reload $= 65536 - 4608 = 60928 = \mathbf{\text{EE00H}}$ (`TH0 = 0xEE, TL0 = 0x00`).

- **In half-step mode (`0.9°`, `400` steps/rev) at `60 RPM`:**
  $$f = \frac{60 \times 400}{60} = \mathbf{400\text{ steps/s}} \implies T_{\text{step}} = \mathbf{2.50\text{ ms/step}}$$

### Worked Example 2: `7.5°` Lab Stepper at `15 RPM`

- $N = 360^\circ / 7.5^\circ = \mathbf{48\text{ steps/rev}}$.

- $f = \frac{15 \times 48}{60} = \mathbf{12.0\text{ steps/s}} \implies T_{\text{step}} = \frac{1}{12} = \mathbf{83.33\text{ ms/step}}$.

---

## 5. Worked Code Examples

### 5.1 8051 Embedded C (`P1.0–P1.3` → `ULN2003`, Full-Step CW & CCW)

```c
#include <reg51.h>

sbit DIR_SW = P2^7;    /* 0 = Clockwise, 1 = Counter-Clockwise */

/* Full-step 2-phase ON lookup table stored in code ROM */
code unsigned char FULL_STEP[4] = { 0x03, 0x06, 0x0C, 0x09 };

/* Exact 5.00 ms delay at 11.0592 MHz (65536 - 4608 = 0xEE00) */
void delay_5ms(void) {
    TH0 = 0xEE;
    TL0 = 0x00;
    TR0 = 1;
    while (TF0 == 0);
    TR0 = 0;
    TF0 = 0;
}

void main(void) {
    unsigned char idx = 0;
    TMOD = (TMOD & 0xF0) | 0x01;  /* Timer 0, Mode 1 */
    DIR_SW = 1;                   /* Configure input */

    while (1) {
        P1 = (P1 & 0xF0) | FULL_STEP[idx]; /* Preserve P1.4-P1.7 */
        delay_5ms();                       /* 200 steps/s = 60 RPM (1.8 deg) */

        if (DIR_SW == 0) {
            idx = (idx + 1) & 0x03;        /* CW:  0 -> 1 -> 2 -> 3 -> 0 */
        } else {
            idx = (idx - 1) & 0x03;        /* CCW: 0 -> 3 -> 2 -> 1 -> 0 */
        }
    }
}
```

*(Swap `FULL_STEP` for `code unsigned char HALF_STEP[8] = {0x01, 0x03, 0x02, 0x06, 0x04, 0x0C, 0x08, 0x09};` and mask with `& 0x07` to double angular resolution!)*

### 5.2 Arduino Example (`A4988` Bipolar Driver — `STEP` + `DIR`)

```cpp
const uint8_t STEP_PIN = 3;
const uint8_t DIR_PIN  = 4;

void moveSteps(uint16_t steps, bool cw, uint16_t step_delay_us) {
    digitalWrite(DIR_PIN, cw ? HIGH : LOW);
    for (uint16_t i = 0; i < steps; i++) {
        digitalWrite(STEP_PIN, HIGH);
        delayMicroseconds(10);          /* Minimum pulse >= 1 us on A4988 */
        digitalWrite(STEP_PIN, LOW);
        delayMicroseconds(step_delay_us);
    }
}

void setup(void) {
    pinMode(STEP_PIN, OUTPUT);
    pinMode(DIR_PIN, OUTPUT);
}

void loop(void) {
    moveSteps(200, true, 5000);         /* 1 rev CW at ~60 RPM (1.8 deg) */
    delay(500);
    moveSteps(200, false, 5000);        /* 1 rev CCW */
    delay(500);
}
```

---

## 6. Common Mistakes and Misconceptions

- **Leaving `ULN2003` pin 9 (`COM`) floating.**
  - `COM` connects the internal flyback diodes to `+Vm`; leaving it open defeats inductive spike protection!

- **Trying to spin a stepper too fast from standstill (missing steps!).**
  - Stepper torque drops sharply at high speed—always **accelerate/ramp** step frequency instead of jumping instantaneously to maximum RPM.

- **Sending wave/full-step patterns directly to an `A4988` driver.**
  - `A4988` expects **`STEP` pulses + `DIR` level**, not 4 coil bits!

- **Forgetting that steppers draw full holding current even when stationary.**
  - Unlike DC motors, steppers stay **warm when stopped** unless you de-energize/disable the driver (losing holding torque!).

- **Using `P0` without pull-ups or overlooking bitmasking `(P1 & 0xF0)`.**
  - Note: some labs wire coils to `P0.0–P0.3` (ensure pull-ups are fitted!); masking preserves unrelated upper port pins.

---

## 7. Exam Notes

### Memorisation Checklist

- [ ] **Formulas:** $\theta_s = 360^\circ / N$; $f = \text{RPM} \cdot N / 60$; $T_{\text{step}} = 1/f$.
- [ ] **Motor types:** VR (no magnet), PM (`7.5°–15°`), **Hybrid (`1.8°`, highest torque)**.
- [ ] **Unipolar vs. Bipolar:** `ULN2003` (`500 mA` Darlington + diodes, `COM = +Vm`) vs. `L293D`/`A4988` (higher torque, 100% coil use).
- [ ] **4-coil hex tables (`D C B A`):**
  - Wave: **`0x01, 0x02, 0x04, 0x08`**
  - Full-step (2-phase): **`0x03, 0x06, 0x0C, 0x09`**
  - Half-step: **`0x01, 0x03, 0x02, 0x06, 0x04, 0x0C, 0x08, 0x09`**
- [ ] **Microstepping:** sine/cosine PWM currents split full steps smoothly.

### Likely Exam Questions & Crisp Short Answers

1. **Q: A `1.8°` stepper rotates at `30 RPM`. Find steps per revolution, steps for `72°`, and step frequency.**
   **A:** $N = 360 / 1.8 = \mathbf{200\text{ steps/rev}}$. For `72°`: $72 / 1.8 = \mathbf{40\text{ steps}}$. Frequency: $f = (30 \times 200)/60 = \mathbf{100\text{ steps/s}}$ (`10 ms/step`).

2. **Q: Compare wave drive, full-step (2-phase), and half-step excitation.**
   **A:** **Wave drive** energizes 1 coil/step (lowest power, lowest torque). **Full-step 2-phase** energizes 2 adjacent coils/step (`~1.41×` higher torque, same resolution). **Half-step** alternates 1 and 2 coils across 8 states (doubles resolution, smoother motion, slight torque ripple).

3. **Q: Why is `ULN2003` used between an 8051 and a unipolar stepper motor?**
   **A:** 8051 pins cannot supply motor coil currents (~`100–500 mA`) or withstand inductive kickback. `ULN2003` provides 7 high-current (`500 mA`, `50 V`) Darlington drivers **with built-in flyback clamp diodes** (`COM` tied to `+Vm`).

4. **Q: Why do bipolar stepper motors produce more torque than identically sized unipolar motors?**
   **A:** Bipolar motors energize **100%** of each phase winding at once (reversing current via an H-bridge), whereas unipolar motors use a center tap and energize only **half** of each coil at any instant.

5. **Q: Explain how microstepping works and its main benefit.**
   **A:** Microstepping modulates the two coil currents sinusoidally ($I_A = I_{\max}\cos\theta$, $I_B = I_{\max}\sin\theta$) via PWM chopper drivers to position the rotor smoothly between full steps—greatly improving resolution while slashing vibration and acoustic noise.
