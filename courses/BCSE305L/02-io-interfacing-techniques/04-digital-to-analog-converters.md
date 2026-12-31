---
title: "Digital to Analog Converters"
summary: "Weighted resistor and R-2R ladder DACs with a worked output calculation and 8051 waveform generation."
---

# Digital to Analog Converters

## The idea

A **DAC** turns a binary number into a voltage or current proportional to it, so a processor can drive speakers, set motor speed references or make waveforms.

For an $n$ bit DAC with input value $D$:

$$V_{out} = V_{ref} \times \frac{D}{2^n}$$

Step size $= V_{ref}/2^n$; full-scale output $= V_{ref}(2^n - 1)/2^n$. An inverting op-amp stage gives the same magnitude with a negative sign.

## Binary weighted resistor DAC

Each bit switches a resistor into an op-amp summing junction. The MSB uses $R$, the next $2R$, then $4R$, $8R$.

$$V_{out} = -V_{ref}\,\frac{R_f}{R}\left(b_{n-1} + \frac{b_{n-2}}{2} + \dots + \frac{b_0}{2^{n-1}}\right)$$

Problem: an 8 bit converter needs resistors from $R$ to $128R$, all accurately matched.

## R-2R ladder DAC

Only two resistor values, $R$ and $2R$.

```text
      2R        R            R
 GND-/\/\-+---/\/\---+---/\/\---+-----> output (to buffer)
          |          |          |
          2R         2R         2R
          |          |          |
          b0         b1         b2 (MSB)
       (each switch connects to Vref for 1, ground for 0)
```

**Why it works:** looking left from any node, the resistance is always $2R$. So at each node current splits equally, and each bit's contribution is halved for every step away from the output. Superposition then gives

$$V_{out} = V_{ref}\left(\frac{b_2}{2} + \frac{b_1}{4} + \frac{b_0}{8}\right)$$

### Worked example: 3 bit, Vref = 5 V, input 110

$$V_{out} = 5 \times \left(\tfrac12 + \tfrac14 + 0\right) = 3.75\ \text{V}$$

Check: $5 \times 6/8 = 3.75$ V. Step size $= 0.625$ V, full scale $= 4.375$ V.

| Input | Output (V) | Input | Output (V) |
| --- | --- | --- | --- |
| 000 | 0.000 | 100 | 2.500 |
| 001 | 0.625 | 101 | 3.125 |
| 010 | 1.250 | 110 | 3.750 |
| 011 | 1.875 | 111 | 4.375 |

## Comparison

| Point | Weighted resistor | R-2R ladder |
| --- | --- | --- |
| Resistor values | $n$ different | 2 |
| Matching and IC fabrication | Hard | Easy |
| Accuracy at high bits | Poor | Good |
| Resistor count | $n$ | about $2n$ |

R-2R is preferred because matching two values is far easier than matching a $128{:}1$ spread.

**Other parameters:** resolution, settling time, linearity, monotonicity (output never falls when the code rises).

## Interfacing DAC0808 to the 8051

DAC0808 is an 8 bit R-2R current-output DAC. P1 drives its data inputs (MSB to A1 pin). An op-amp such as a 741 converts current to voltage.

```mermaid
flowchart LR
    M["8051 port P1"] -->|"8 bits"| D["DAC0808"]
    R["Reference current"] --> D
    D -->|"Iout"| O["Op-amp current to voltage"]
    O --> A["Analog output"]
```

With the usual 5 V, full-scale-near-5 V circuit, $V_{out} \approx 5 \times D/256$, so D = 128 gives 2.5 V.

### Program: triangular and sawtooth waves

```c
#include <reg51.h>

void main(void)
{
    unsigned char v;
    while (1) {
        for (v = 0; v < 255; v++) P1 = v;    /* rising edge */
        for (v = 255; v > 0; v--) P1 = v;    /* falling edge */
    }
}
```

A sawtooth needs only the rising loop. A square wave writes 00H and FFH with a delay between. A sine wave uses a lookup table, for example $128 + 127\sin\theta$ at 30 degree steps:

```c
#include <reg51.h>

code unsigned char sine[12] =
    {128, 192, 238, 255, 238, 192, 128, 65, 18, 1, 18, 65};

void main(void)
{
    unsigned char i;
    while (1)
        for (i = 0; i < 12; i++) P1 = sine[i];
}
```

## Where DACs are needed

Audio playback, function generators, motor drive references, medical pumps, display brightness.

## Common mistakes

- Using $2^n - 1$ in place of $2^n$ for the R-2R output.
- Forgetting the op-amp buffer, so the load disturbs the ladder.
- Treating the MSB as the node farthest from the output.
- Assuming the sign: an inverting circuit gives a negative voltage.

## Exam notes

**Memorise:** output formula, both circuits, why R-2R wins, DAC0808 connection.

**Likely questions**

1. *Output of a 4 bit DAC, Vref 8 V, input 1010?* $8 \times 10/16 = 5$ V.
2. *Resolution of an 8 bit DAC with 5 V?* 19.53 mV.
3. *Two types of DAC?* Weighted resistor and R-2R ladder.
4. *What is settling time?* Time for the output to reach and stay near its new value.
