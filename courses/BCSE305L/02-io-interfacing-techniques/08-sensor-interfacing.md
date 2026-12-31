---
title: "Sensor Interfacing"
summary: "Sensor types and characteristics, and interfacing of switches, temperature, ultrasonic, PIR and other sensors with the 8051."
---

# Sensor Interfacing

## The idea

A **sensor** converts a physical quantity into an electrical signal. A **transducer** is the general term for converting one form of energy into another.

## Classification

| Basis | Types |
| --- | --- |
| Output | Digital (switch, PIR), analog (LM35, LDR), pulse or serial (ultrasonic, DHT) |
| Power | Active (generates signal: thermocouple), passive (needs excitation: thermistor) |

## Characteristics

| Characteristic | Meaning |
| --- | --- |
| Range | Smallest to largest input |
| Sensitivity | Output change per unit input |
| Accuracy | Closeness to true value |
| Precision (repeatability) | Closeness of repeated readings |
| Resolution | Smallest detectable change |
| Linearity | Deviation from a straight line |
| Response time | Delay to follow a change |

## Common sensors

| Sensor | Measures | Output | Typical figure |
| --- | --- | --- | --- |
| LM35 | Temperature | Analog | 10 mV per degree Celsius |
| Thermistor | Temperature | Resistance | Non-linear |
| LDR | Light | Resistance | Falls with light |
| PIR | Moving warm body | Digital | Few metres |
| HC-SR04 | Distance | Pulse width | 2 cm to 400 cm |
| IR pair | Object, line | Digital or analog | Short range |
| Soil moisture | Water content | Analog | |
| MQ series | Gases | Analog | |
| DHT11 | Humidity, temperature | Serial digital | |
| Load cell | Force, weight | mV bridge | Needs amplifier |
| Accelerometer, gyroscope | Motion | I2C or SPI | |
| Pressure sensor | Pressure | Analog or I2C | |

## Interfacing chain

```mermaid
flowchart LR
    S["Sensor"] --> C["Amplify and filter"] --> A["ADC if analog"] --> M["8051"] --> O["Display or actuator"]
```

## Switch or door sensor

Connect to a port pin with a pull-up and write 1 to the pin. Mechanical contacts **bounce**, so re-read after about 20 ms.

### Worked program: home alarm

Door sensor on P1.0, window sensor on P1.1 (1 means open), siren on P2.0. Sound a 500 Hz tone for 200 ms when either opens (12 MHz).

A 500 Hz wave has a 1 ms half period: load $65536 - 1000 = FC18H$. 200 half periods give 200 ms.

```text
        ORG 0000H
        MOV TMOD,#01H       ; Timer 0, mode 1
        CLR P2.0            ; buzzer quiet
MAIN:   JB P1.0,ALARM       ; door open?
        JB P1.1,ALARM       ; window open?
        SJMP MAIN

ALARM:  MOV R2,#200         ; 200 half periods of 1 ms = 200 ms
TONE:   CPL P2.0
        ACALL DELAY1
        DJNZ R2,TONE
        CLR P2.0
        SJMP MAIN

DELAY1: MOV TH0,#0FCH       ; 65536 - 1000 = FC18H
        MOV TL0,#18H
        SETB TR0
HERE:   JNB TF0,HERE
        CLR TR0
        CLR TF0
        RET
        END
```

## Temperature with LM35

LM35 gives 10 mV per degree. With an ADC0804 whose Vref/2 pin is set to 1.28 V, the full scale is 2.56 V and one step is 10 mV, so **the ADC reading equals the temperature in degrees Celsius**. A reading of 1FH (31) means 31 degrees.

## Ultrasonic distance with HC-SR04

1. Send a pulse of at least 10 microseconds on **TRIG**.
2. The module emits a 40 kHz burst.
3. **ECHO** goes high for the round-trip time.
4. Distance $= \dfrac{t \times 34300}{2}$ cm, with $t$ in seconds.

```c
#include <reg51.h>
#include <intrins.h>

sbit TRIG = P2^0;
sbit ECHO = P2^1;

void main(void)
{
    unsigned int count;
    float cm;
    TMOD = 0x01;
    ECHO = 1;                       /* input */
    TRIG = 0;
    while (1) {
        TH0 = 0; TL0 = 0;
        TRIG = 1;
        _nop_(); _nop_(); _nop_(); _nop_(); _nop_(); _nop_();
        _nop_(); _nop_(); _nop_(); _nop_(); _nop_(); _nop_();
        TRIG = 0;                   /* at least 10 us high */
        while (ECHO == 0);
        TR0 = 1;
        while (ECHO == 1);
        TR0 = 0;
        count = ((unsigned int)TH0 << 8) | TL0;
        cm = count * 1.085 * 0.01715;   /* 11.0592 MHz */
        P1 = (unsigned char)cm;
    }
}
```

**Calculation:** count = 1200 gives $t = 1200 \times 1.085 = 1302$ microseconds, distance $= 1302 \times 10^{-6} \times 17150 = 22.3$ cm.

The divide by 2 is needed because sound travels to the object and back. A robot or parking assistant beeps faster as this value falls. A real product adds a timeout in case no echo returns.

## PIR motion sensor

It outputs high when a warm body moves. Read it like a switch:

```c
#include <reg51.h>
sbit PIR = P1^2;
sbit LAMP = P1^3;

void main(void)
{
    PIR = 1;
    while (1) LAMP = PIR;
}
```

## Using sensors in navigation

A simple autonomous vehicle uses ultrasonic or IR sensors at front and sides. If the front distance falls below a threshold it stops, compares the side distances and turns to the clearer side.

## Common mistakes

- Connecting an analog sensor directly to an 8051 port; the 8051 has no ADC.
- Ignoring debounce.
- Forgetting the factor 2 in ultrasonic distance.
- Confusing accuracy with resolution.

## Exam notes

**Memorise:** characteristics, LM35 scale, HC-SR04 steps and formula, debounce.

**Likely questions**

1. *Active versus passive sensor?* Active produces its own signal; passive needs external excitation.
2. *How is distance found by ultrasound?* From the echo time: speed of sound times time divided by 2.
3. *What conditioning does a load cell need?* Amplification with an instrumentation amplifier, then ADC.
4. *Which sensor detects human presence?* PIR.
