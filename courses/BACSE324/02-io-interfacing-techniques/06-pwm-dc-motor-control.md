---
title: "PWM Control of DC Motor"
summary: "Covers PWM fundamentals, duty cycle and average voltage, frequency selection, why MCUs cannot drive motors directly, L293D/L298N H-bridge truth tables, flyback diode physics, worked 8051/Arduino PWM numericals, servo 50 Hz PWM, and closed-loop PID speed control intuition."
---

Controlling DC motor speed with a series resistor wastes energy as heat. **Pulse Width Modulation (PWM)** switches full supply voltage **ON and OFF rapidly**—the motor's mechanical inertia and inductance average the pulses into smooth, high-efficiency variable speed!

---

## 1. PWM Fundamentals

- **Period ($T$) and Frequency ($f$):** $T = T_{\text{on}} + T_{\text{off}}$, $f = 1 / T$.

- **Duty Cycle ($D$):** Fraction of the period the signal stays HIGH:

  $$D = \frac{T_{\text{on}}}{T_{\text{on}} + T_{\text{off}}} = \frac{T_{\text{on}}}{T}, \qquad D(\%) = \frac{T_{\text{on}}}{T} \times 100\%$$

- **Average Output Voltage:** For fixed amplitude $V_{cc}$:

  $$V_{\text{avg}} = D \cdot V_{cc}$$

### Visual Duty-Cycle Comparison (`V_cc = 12 V`, `f = 1 kHz`, `T = 1000 µs`)

```text
25% (Ton=250 us,  Vavg=3.0 V):  +--+      +--+      +--+
                                |  |      |  |      |  |
                                +  +------+  +------+  +------

50% (Ton=500 us,  Vavg=6.0 V):  +----+    +----+    +----+
                                |    |    |    |    |    |
                                +    +----+    +----+    +----

75% (Ton=750 us,  Vavg=9.0 V):  +------+  +------+  +------+
                                |      |  |      |  |      |
                                +      +--+      +--+      +--
```

| Duty Cycle ($D$) | $T_{\text{on}}$ (`1 kHz`) | $T_{\text{off}}$ (`1 kHz`) | $V_{\text{avg}}$ (`12 V` supply) | Motor Speed |
| :--- | :--- | :--- | :--- | :--- |
| **`25%`** | `250 µs` | `750 µs` | **`3.0 V`** | Slow |
| **`50%`** | `500 µs` | `500 µs` | **`6.0 V`** | Medium |
| **`75%`** | `750 µs` | `250 µs` | **`9.0 V`** | Fast |
| **`100%`** | `1000 µs` | `0 µs` | **`12.0 V`** | Full speed |

### Choosing the Right PWM Frequency

- **Too low (`< 100 Hz`):** Motor stutters/jerks; LEDs visibly flicker.

- **Audible band (`1–16 kHz`):** Smooth motion, **but windings sing with an annoying high-pitched whine**!

- **Ultrasonic sweet spot (`20–25 kHz`):** Silent operation with low current ripple.

- **Too high (`> 50–100 kHz`):** MOSFET switching losses and EMI heat up the driver stage.

---

## 2. Why MCU Pins Cannot Drive Motors Directly

- **Current mismatch:** An 8051/ESP32/Arduino pin sources **`5–25 mA`**; a small DC motor draws **`150 mA–2 A`** (and **3–5× more at stall/startup**!).

- **Voltage mismatch:** Motors run at `6 V–24 V`; MCU pins run at `3.3 V–5 V`.

- **Inductive kickback:** Turning off a spinning coil generates lethal **reverse voltage spikes** (`10s–100s` of volts!) that destroy unprotected CMOS pins.

### 2.1 Flyback (Freewheeling) Diode Physics

A motor coil is an inductor obeying:

$$V = -L\,\frac{di}{dt}$$

- Opening a transistor switch abruptly makes $\dfrac{di}{dt}$ huge and negative → generates a massive positive spike trying to keep current flowing!

- **Solution:** Place a **flyback diode (e.g., `1N4007` or fast Schottky)** **reverse-biased across the motor** (unidirectional drive) or four clamp diodes (integrated inside `L293D`, external on `L298N`).

- When the switch turns OFF, the diode forward-biases and safely circulates coil current in a closed loop until magnetic energy dissipates!

---

## 3. Bidirectional Control: H-Bridge & `L293D` / `L298N`

A single MOSFET/Darlington transistor (`TIP122`, `IRLZ44N`) spins a motor in **one direction only**. An **H-bridge** arranges four switches around the motor like the letter **`H`** to reverse current polarity—giving **CW, CCW, coast, and brake**!

```mermaid
flowchart TB
    VCC["Motor Supply (Vm: 6-24 V)"] --> S1["SW1 (Top-Left)"]
    VCC --> S3["SW3 (Top-Right)"]
    S1 --> ML["Motor (+)"]
    S3 --> MR["Motor (-)"]
    ML --- MOT["DC Motor"]
    MOT --- MR
    ML --> S2["SW2 (Bottom-Left)"]
    MR --> S4["SW4 (Bottom-Right)"]
    S2 --> GND["Ground (Common w/ MCU GND)"]
    S4 --> GND
```

### 3.1 Bare 4-Switch H-Bridge Truth Table

| `SW1` | `SW2` | `SW3` | `SW4` | Motor Action | Safety |
| :--- | :--- | :--- | :--- | :--- | :--- |
| Open | Open | Open | Open | **Coast / Off** | Safe |
| **Closed** | Open | Open | **Closed** | **Clockwise (CW)** | Safe |
| Open | **Closed** | **Closed** | Open | **Counter-Clockwise (CCW)** | Safe |
| Closed | **Closed** | Any | Any | **SHORT CIRCUIT (`Vcc→GND`!)** | **DESTROYS BRIDGE ("Shoot-through")!** |

### 3.2 Integrated Dual H-Bridge Drivers: `L293D` vs. `L298N`

| Feature | **`L293D`** (16-pin DIP) | **`L298N`** (15-pin Multiwatt) |
| :--- | :--- | :--- |
| **Channels** | Dual H-bridge (2 DC or 1 bipolar stepper) | Dual H-bridge (2 DC or 1 bipolar stepper) |
| **Continuous Current / ch** | **`600 mA`** (`1.2 A` peak) | **`2.0 A`** (`3.0 A` peak, w/ heatsink) |
| **Motor Supply ($V_m$)** | `4.5 V–36 V` | `5 V–46 V` |
| **Built-in Flyback Diodes?** | **Yes** (`D` suffix!) | **No** (modules add external diodes) |
| **Voltage Drop (BJT)** | `~1.4–2.0 V` loss (gets warm) | `~1.8–3.2 V` loss (needs heatsink) |

### 3.3 `L293D` / `L298N` Truth Table (Channel 1)

- Feed **direction** to `IN1`, `IN2` and **PWM speed signal** to **`EN1`**!

| `EN1` (PWM) | `IN1` | `IN2` | Motor Action |
| :--- | :--- | :--- | :--- |
| **`0`** | `X` | `X` | **Coast (Freewheel Stop)** |
| **`1`** | **`1`** | **`0`** | **Forward (CW)** |
| **`1`** | **`0`** | **`1`** | **Reverse (CCW)** |
| **`1`** | `0` | `0` | **Active Brake** (both terminals LOW) |
| **`1`** | `1` | `1` | **Active Brake** (both terminals HIGH) |

- **Power & isolation best practice:** Always power the motor from a **separate battery/supply (`Vm`)** (keep MCU logic on clean `5 V` / `3.3 V`), tie **grounds together** (unless using optocouplers for full galvanic isolation!), and add `100 nF` ceramic + `100 µF` electrolytic decoupling caps near `Vm` to absorb brush noise!

---

## 4. Worked PWM Numericals & Code

### Worked Example 1: 8051 Timer 0 Mode 1 Software PWM (`1 kHz`, `30%` Duty @ `12 MHz`)

- Period $T = 1/1000 = 1000\text{ }\mu\text{s}$; machine cycle $T_{\text{MC}} = 1.000\text{ }\mu\text{s}$.

- **ON time (`30%`):** $T_{\text{on}} = 300\text{ }\mu\text{s} \implies \text{Reload} = 65536 - 300 = 65236 = \mathbf{\text{FED4H}}$.

- **OFF time (`70%`):** $T_{\text{off}} = 700\text{ }\mu\text{s} \implies \text{Reload} = 65536 - 700 = 64836 = \mathbf{\text{FD44H}}$.

```c
#include <reg51.h>

sbit EN1 = P1^0;          /* L293D Enable (PWM speed) */
sbit IN1 = P1^1;          /* Direction pin 1          */
sbit IN2 = P1^2;          /* Direction pin 2          */
sbit DIR_SW = P2^7;       /* 0 = CW, 1 = CCW          */

void t0_delay_reload(unsigned char th, unsigned char tl) {
    TH0 = th;
    TL0 = tl;
    TR0 = 1;
    while (TF0 == 0);
    TR0 = 0;
    TF0 = 0;
}

void main(void) {
    TMOD = (TMOD & 0xF0) | 0x01;  /* Timer 0, Mode 1 (16-bit) */
    DIR_SW = 1;                   /* Configure switch input   */
    EN1 = 0;

    while (1) {
        if (DIR_SW == 0) { IN1 = 1; IN2 = 0; }  /* Clockwise */
        else             { IN1 = 0; IN2 = 1; }  /* Counter-CW */

        EN1 = 1;
        t0_delay_reload(0xFE, 0xD4);  /* 300 us ON  (30% duty) */
        EN1 = 0;
        t0_delay_reload(0xFD, 0x44);  /* 700 us OFF (70% duty) */
    }
}
```

### Worked Example 2: Arduino `analogWrite()` & ESP32 `LEDC`

- **Arduino Uno (8-bit PWM, `0–255`):** `analogWrite(ENA, 191)` → $D = 191 / 255 = \mathbf{74.9\%} \implies V_{\text{avg}} = 0.749 \times 5\text{ V} = \mathbf{3.75\text{ V}}$.

- **ESP32 LEDC (hardware PWM):** Supports up to **16 channels**, configurable frequency (e.g., `20 kHz` silent motor drive!) and resolution (`8–16` bit).

---

## 5. Servo Motor PWM Preview & Closed-Loop PID Intuition

### 5.1 Hobby Servo PWM (`50 Hz`, `20 ms` Period)

Unlike DC motors (where duty cycle controls **speed**), a hobby servo compares pulse width inside a closed-loop potentiometer controller to set **exact angle (`0°–180°`)**!

| Target Angle | Pulse Width ($T_{\text{on}}$) | Duty Cycle ($T_{\text{on}} / 20\text{ ms}$) |
| :--- | :--- | :--- |
| **`0°`** | **`1.00 ms`** | `5.00%` |
| **`45°`** | `1.25 ms` | `6.25%` |
| **`90°`** *(center)* | **`1.50 ms`** | **`7.50%`** |
| **`135°`** | `1.75 ms` | `8.75%` |
| **`180°`** | **`2.00 ms`** | `10.00%` |

- *(Formula: $T_{\text{on}} = 1.0 + \frac{\theta}{180^\circ}\text{ ms}$; some cheap servos span `0.5–2.5 ms` — always calibrate physical end-stops!)*

### 5.2 Closed-Loop PID Speed Control (Intuition)

Open-loop PWM sets *voltage*, not *speed* — when a robot climbs a ramp, the motor slows down under load! Adding an encoder creates a **closed-loop PID controller**:

$$u(t) = K_p\,e(t) + K_i \int e(t)\,dt + K_d\,\frac{de(t)}{dt}, \qquad e(t) = \omega_{\text{target}} - \omega_{\text{measured}}$$

- **`P` (Proportional):** Reacts to **present** error (faster response, small steady-state droop).

- **`I` (Integral):** Eliminates **past accumulated** error (removes steady-state droop under heavy load).

- **`D` (Derivative):** Predicts **future** error trend (damps overshoot and oscillation).

---

## 6. Common Mistakes and Misconceptions

- **Connecting a DC motor straight to an MCU GPIO pin.**
  - Overcurrent + inductive spikes permanently fry the pin or reset the entire board!

- **Omitting flyback diodes (especially with `L298N` bare IC or discrete MOSFET).**
  - First turn-off spikes $V = -L\,di/dt$ and destroys the driver transistor.

- **Forgetting to tie motor supply `GND` and MCU `GND` together.**
  - PWM and direction inputs float with no return path; the motor behaves erratically.

- **Using the same `50 Hz` servo formula (`1–2 ms`) to drive a raw DC motor (or vice versa).**
  - Servos read **pulse width** (`1–2 ms` in `20 ms`) as *angle*; DC motors respond to **duty cycle %** (`0–100%`) as *speed*.

- **Reversing motor direction instantaneously at `100%` PWM.**
  - Massive surge current ("plugging") stresses gears and browns out the battery—ramp PWM down briefly first!

---

## 7. Exam Notes

### Memorisation Checklist

- [ ] **PWM formulas:** $D = T_{\text{on}}/T$, $V_{\text{avg}} = D \cdot V_{cc}$; silent frequency = **`20–25 kHz`**.
- [ ] **Flyback diode:** protects against inductive kickback $V = -L\,di/dt$.
- [ ] **`L293D` vs. `L298N`:** `0.6 A` + built-in diodes vs. `2.0 A` + external diodes.
- [ ] **`L293D` truth table:** `EN=0` coast; `EN=1`: `10` CW, `01` CCW, `00`/`11` active brake.
- [ ] **Servo PWM:** **`50 Hz` (`20 ms`)**, `1.0 ms` (`0°`), `1.5 ms` (`90°`), `2.0 ms` (`180°`).
- [ ] **PID:** `P` = present, `I` = removes steady-state error, `D` = damps overshoot.

### Likely Exam Questions & Crisp Short Answers

1. **Q: Calculate `Ton`, `Toff`, and average voltage for a `2 kHz`, `60%` duty-cycle PWM driving a `12 V` DC motor.**
   **A:** $T = 1/2000 = 500\text{ }\mu\text{s}$. $T_{\text{on}} = 0.60 \times 500 = \mathbf{300\text{ }\mu\text{s}}$, $T_{\text{off}} = \mathbf{200\text{ }\mu\text{s}}$, and $V_{\text{avg}} = 0.60 \times 12 = \mathbf{7.2\text{ V}}$.

2. **Q: Why is a flyback diode connected in parallel (reverse-biased) across a DC motor or relay coil?**
   **A:** Interrupting current through an inductor creates a large reverse voltage spike ($V = -L\,di/dt$) that can destroy the switching transistor or MCU. The flyback diode conducts during turn-off, providing a safe closed loop for the coil current to decay.

3. **Q: What is "shoot-through" in a bare 4-switch H-bridge?**
   **A:** Closing both the top and bottom switches on the **same side** of the H-bridge simultaneously (e.g., `SW1` + `SW2`) creates a direct short circuit from $V_m$ to `GND`, destroying the transistors.

4. **Q: How does a servo motor's PWM signal differ from a DC motor's speed-control PWM?**
   **A:** A **DC motor** responds to average voltage set by duty cycle (`0–100%`, typically `1–25 kHz`). A **hobby servo** expects a fixed **`50 Hz` (`20 ms`)** frame where the absolute pulse width (**`1.0–2.0 ms`**, only `5–10%` duty!) commands target shaft **angle (`0°–180°`)**.

5. **Q: Why is `20 kHz` commonly preferred over `2 kHz` for PWM motor drives?**
   **A:** `2 kHz` sits squarely inside human hearing, causing motor windings to vibrate with an audible whine. `20 kHz` pushes switching noise above human hearing while remaining low enough to avoid excessive MOSFET switching losses.
