---
title: "Analog to Digital Converters"
summary: "Sampling, resolution, flash, successive approximation and dual slope ADCs, and ADC0808 interfacing with the 8051."
---

# Analog to Digital Converters

## The idea

The physical world is analog: temperature and pressure change smoothly. A processor understands numbers. An **ADC** measures a voltage and returns a number that represents it.

## Conversion steps

1. **Signal conditioning:** amplify and filter.
2. **Sample and hold:** freeze the value.
3. **Quantise:** pick the nearest level.
4. **Encode:** output a binary code.

**Sampling theorem:** sample at more than twice the highest signal frequency, or high frequencies appear as false low ones (aliasing).

## Key parameters

| Parameter | Meaning |
| --- | --- |
| Resolution | Number of bits $n$; step size $= V_{ref}/2^n$ |
| Output code | $D = \lfloor V_{in} \times 2^n / V_{ref} \rfloor$ |
| Quantisation error | Up to one step for truncation ($\pm$ half step if rounding) |
| Conversion time | Time for one result |
| Accuracy, linearity | Closeness to the ideal line |

### Worked example: resolution

$V_{ref} = 5$ V.

| Bits | Step size | Code for 3.2 V |
| --- | --- | --- |
| 8 | 19.53 mV | $\lfloor 3.2 \times 256/5 \rfloor = 163$ (A3H) |
| 10 | 4.88 mV | $\lfloor 3.2 \times 1024/5 \rfloor = 655$ (28FH) |

## Types of ADC

### Flash

A resistor ladder and $2^n - 1$ comparators work in parallel; a priority encoder gives the code. Fastest, but the hardware doubles with every extra bit (255 comparators for 8 bits).

### Successive approximation (SAR)

A binary search using one comparator and a DAC.

```mermaid
flowchart LR
    V["Vin, sample and hold"] --> C["Comparator"]
    S["SAR logic and register"] --> D["DAC"]
    D --> C
    C -->|"higher or lower"| S
    S --> O["n bit output, end of conversion"]
```

For each bit from MSB: set it to 1; if the DAC output exceeds Vin, reset it to 0, else keep it. An $n$ bit conversion takes $n$ steps.

#### Worked trace: 8 bit, Vref = 5 V, Vin = 3.3 V

| Step | Trial code | DAC volts | Keep bit? |
| --- | --- | --- | --- |
| 1 | 10000000 (128) | 2.500 | Yes |
| 2 | 11000000 (192) | 3.750 | No |
| 3 | 10100000 (160) | 3.125 | Yes |
| 4 | 10110000 (176) | 3.438 | No |
| 5 | 10101000 (168) | 3.281 | Yes |
| 6 | 10101100 (172) | 3.359 | No |
| 7 | 10101010 (170) | 3.320 | No |
| 8 | 10101001 (169) | 3.301 | No |

Result **10101000 = A8H = 168**.

### Dual slope (integrating)

Integrate Vin for a fixed time $T_1$, then discharge with a known reference and count the time $T_2$. Then $V_{in} = V_{ref} \times T_2/T_1$. Slow but accurate and rejects mains noise; used in multimeters.

### Comparison

| Type | Speed | Cost | Accuracy | Use |
| --- | --- | --- | --- | --- |
| Flash | Fastest | High | Low to medium | Oscilloscopes, video |
| SAR | Medium | Low | Good | Microcontroller sensing |
| Dual slope | Slow | Low | High | Meters |
| Sigma delta | Slow to medium | Low | Very high | Audio, weighing |

## Interfacing ADC0808 with the 8051

ADC0808 is an 8 bit SAR converter with 8 analog channels selected by address lines ADD A, B, C. It needs an external clock.

| ADC pin | 8051 pin |
| --- | --- |
| D0 to D7 | P1 |
| ADD A, B, C | P2.0, P2.1, P2.2 |
| ALE | P2.3 |
| START | P2.4 |
| EOC | P2.5 |
| OE | P2.6 |

**Sequence:** select the channel, pulse ALE, pulse START, wait for EOC to go low then high, raise OE, read the data.

```c
#include <reg51.h>

sbit ALE_A = P2^3;
sbit START = P2^4;
sbit EOC   = P2^5;
sbit OE    = P2^6;

unsigned char read_adc(unsigned char ch)
{
    unsigned char d;
    P2 = (P2 & 0xF8) | ch;   /* channel 0 to 7 */
    ALE_A = 1;
    START = 1;
    ALE_A = 0;
    START = 0;               /* conversion starts */
    while (EOC == 1);        /* wait until busy */
    while (EOC == 0);        /* wait until done */
    OE = 1;
    d = P1;
    OE = 0;
    return d;
}

void main(void)
{
    unsigned char s[3], i;
    P1 = 0xFF;               /* data port as input */
    EOC = 1;                 /* EOC pin as input */
    ALE_A = 0; START = 0; OE = 0;
    while (1) {
        for (i = 0; i < 3; i++)
            s[i] = read_adc(i);   /* three sensors on IN0, IN1, IN2 */
        P3 = s[0];
    }
}
```

## Why ADCs matter

Every analog sensor needs one, so they sit at the input of data acquisition, medical monitors, motor control and audio. A **data acquisition system** is: sensors, signal conditioning, multiplexer, sample and hold, ADC, processor, storage or display.

## Common mistakes

- Using $2^n - 1$ and $2^n$ inconsistently. State your formula; many books use $2^n - 1$ for full-scale step.
- Forgetting to set the data port as input.
- Reading data before EOC.
- Skipping the clock for ADC0808.

## Exam notes

**Memorise:** step size formula, three ADC types, SAR steps, ADC0808 handshake.

**Likely questions**

1. *Which ADC is most common in microcontrollers and why?* SAR: good speed with little hardware.
2. *Comparators in a 6 bit flash ADC?* 63.
3. *How is one of several sensors selected?* By the channel address lines of the analog multiplexer.
4. *What is aliasing?* A high frequency seen as a low one due to too slow sampling.
