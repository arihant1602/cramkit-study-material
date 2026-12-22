---
title: "Introduction to Microcontrollers"
summary: "Microprocessor versus microcontroller, internal blocks, GPIO with LEDs and buttons, a simple calculator and Bluetooth over UART."
---

# Introduction to Microcontrollers

A **microprocessor** is a CPU on a chip; memory and IO are added outside. A **microcontroller (MCU)** puts CPU, memory and peripherals on **one chip** for a dedicated control job.

## 1. Comparison

| Point | Microprocessor | Microcontroller |
| :--- | :--- | :--- |
| On chip | CPU (plus cache) | CPU, RAM, flash, timers, IO ports |
| Purpose | General computing | Embedded control |
| Cost and power | Higher | Lower |
| Clock | GHz | MHz to hundreds of MHz |
| Software | Operating system and many programs | One firmware, maybe a small RTOS |
| Examples | Core i7, Cortex-A in phones | 8051, PIC, AVR, ARM Cortex-M |

## 2. Inside an MCU

```mermaid
flowchart LR
    CPU["CPU core"] <--> BUS["On chip bus"]
    BUS <--> FL["Flash: program"]
    BUS <--> RAM["SRAM: data"]
    BUS <--> GPIO["GPIO ports"]
    BUS <--> TIM["Timers and PWM"]
    BUS <--> ADC["ADC and DAC"]
    BUS <--> COM["UART, SPI, I2C"]
    INT["Interrupt controller"] --> CPU
    CLK["Clock and reset"] --> CPU
```

Selection factors: word size, speed, memory, peripherals, power, package, tools and cost.

## 3. GPIO: LED and Button

**General purpose input output** pins are controlled by memory mapped registers:

- **Direction** register: input or output.
- **Output data** register: level driven.
- **Input data** register: level read.

Wiring:

- LED: pin, series resistor, LED, ground.
- Button: pin to ground, with a **pull-up** resistor. Released reads 1, pressed reads 0.

$$R = \frac{V_{pin} - V_{LED}}{I} = \frac{5 - 2}{0.01} = 300 \ \Omega$$

A mechanical button **bounces** for a few milliseconds, so accept a change only after it stays stable.

This C program simulates the registers so it runs on a PC. Each press toggles the LED.

```c
#include <stdio.h>
#include <stdint.h>

#define LED_PIN 0
#define BTN_PIN 1

int main(void) {
    uint8_t dir = 0, out = 0, in = 0xFF;
    dir |= 1u << LED_PIN;                 /* LED pin is an output */

    /* raw button samples, one per 5 ms: 1 = released, 0 = pressed */
    const int raw[] = {1,1,0,1,0,0,0,0,1,0,1,1,1,1,0,0,0,0,1,1,1};
    int stable = 1, count = 0;

    for (size_t t = 0; t < sizeof raw / sizeof raw[0]; t++) {
        in = raw[t] ? (in | (1u << BTN_PIN)) : (in & ~(1u << BTN_PIN));
        int sample = (in >> BTN_PIN) & 1;
        count = (sample != stable) ? count + 1 : 0;
        if (count == 3) {                 /* same new level 3 times */
            stable = sample;
            count = 0;
            if (stable == 0) {
                out ^= 1u << LED_PIN;
                printf("t=%2zu ms=%3zu press, LED %s (dir=%u out=%u)\n",
                       t, t * 5, (out & 1) ? "ON" : "OFF", dir, out);
            }
        }
    }
    return 0;
}
```

Output:

```text
t= 6 ms= 30 press, LED ON (dir=1 out=1)
t=16 ms= 80 press, LED OFF (dir=1 out=0)
```

The same idea on an Arduino board:

```cpp
// not runnable: needs an Arduino board
const int LED = 13, BTN = 2;
void setup() {
  pinMode(LED, OUTPUT);
  pinMode(BTN, INPUT_PULLUP);
}
void loop() {
  digitalWrite(LED, digitalRead(BTN) == LOW ? HIGH : LOW);
}
```

## 4. A Simple Calculator

Keypad (GPIO matrix) gives operands and operator, the CPU computes, a display shows the result. A 4 x 4 keypad needs only 8 pins: drive one row low at a time and read the columns.

```c
#include <stdio.h>

static int calc(int a, char op, int b, int *ok) {
    *ok = 1;
    switch (op) {
    case '+': return a + b;
    case '-': return a - b;
    case '*': return a * b;
    case '/': if (b != 0) return a / b; break;
    }
    *ok = 0;
    return 0;
}

int main(void) {
    const struct { int a; char op; int b; } t[] =
        {{12, '+', 7}, {5, '-', 9}, {6, '*', 8}, {17, '/', 5}, {4, '/', 0}};
    for (int i = 0; i < 5; i++) {
        int ok, r = calc(t[i].a, t[i].op, t[i].b, &ok);
        if (ok) printf("%d %c %d = %d\n", t[i].a, t[i].op, t[i].b, r);
        else    printf("%d %c %d = error\n", t[i].a, t[i].op, t[i].b);
    }
    return 0;
}
```

Output:

```text
12 + 7 = 19
5 - 9 = -4
6 * 8 = 48
17 / 5 = 3
4 / 0 = error
```

## 5. Bluetooth Through UART

A module such as **HC-05** turns a serial port into a wireless link.

| HC-05 pin | Connect to |
| :--- | :--- |
| VCC, GND | Supply and ground |
| TXD | MCU RX |
| RXD | MCU TX (through a divider if the MCU uses 5 V, since RXD expects 3.3 V) |

Default data mode setting is commonly 9600 baud. AT command mode is used for configuration.

**UART frame:** idle high, one start bit (0), 8 data bits **LSB first**, optional parity, stop bit (1). Both ends must use the same baud rate. There is no clock line.

```c
#include <stdio.h>

int main(void) {
    const char *msg = "Hi";
    for (const char *p = msg; *p; p++) {
        unsigned char c = (unsigned char)*p;
        printf("'%c' = 0x%02X  frame: 0 ", c, c);
        for (int i = 0; i < 8; i++) printf("%d", (c >> i) & 1);
        printf(" 1\n");
    }
    printf("time per byte at 9600 baud: %.3f ms\n", 10.0 / 9600 * 1000);
    return 0;
}
```

Output:

```text
'H' = 0x48  frame: 0 00010010 1
'i' = 0x69  frame: 0 10010110 1
time per byte at 9600 baud: 1.042 ms
```

```cpp
// not runnable: Arduino sketch, HC-05 on pins 10 (RX) and 11 (TX)
#include <SoftwareSerial.h>
SoftwareSerial bt(10, 11);
void setup() { Serial.begin(9600); bt.begin(9600); }
void loop() {
  if (bt.available())     Serial.write(bt.read());   // phone to serial window
  if (Serial.available()) bt.write(Serial.read());   // serial window to phone
}
```

## Common Mistakes

- Connecting an LED without a resistor.
- Leaving an input floating (no pull-up or pull-down).
- Wiring TX to TX.
- Using different baud rates at the two ends.

## Exam notes

**Memorise:** the comparison table, MCU block diagram, UART frame.

**Likely questions**

- *Why a microcontroller in a washing machine?* Cheap, low power, everything on one chip.
- *Purpose of pull-up?* Gives a defined level when the switch is open.
- *Bits sent per byte with 8N1?* 10.
