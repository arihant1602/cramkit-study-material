---
title: "PIC Microcontroller Architecture"
summary: "Harvard RISC design of the PIC16F877A: memory, registers, pipeline, ports, oscillator and peripherals."
---

# PIC Microcontroller Architecture

## The idea

PIC microcontrollers from Microchip are small RISC chips with very few instructions and many built-in peripherals. The mid-range **PIC16F877A** is the usual example.

## Features of the PIC16F877A

| Feature | Value |
| --- | --- |
| CPU | 8 bit data, RISC, 35 instructions |
| Instruction width | 14 bits |
| Program flash | 8K words |
| Data RAM | 368 bytes |
| Data EEPROM | 256 bytes |
| Hardware stack | 8 levels |
| I/O | 33 pins in ports A to E |
| Timers | TMR0 (8 bit), TMR1 (16 bit), TMR2 (8 bit) |
| CCP modules | 2 (capture, compare, PWM) |
| ADC | 10 bit, 8 channels |
| Serial | USART, MSSP (SPI and I2C) |
| Interrupt sources | 15 |
| Other | Watchdog timer, brown-out reset, sleep mode |
| Clock | DC to 20 MHz |
| Package | 40 pin (DIP) |

## Block diagram

```mermaid
flowchart TD
    FL["Program flash 8K x 14"] -->|"14 bit instruction bus"| IR["Instruction register and decoder"]
    PC["Program counter and 8 level stack"] --> FL
    IR --> ALU["ALU with W register"]
    RAM["Data RAM, file registers"] <-->|"8 bit data bus"| ALU
    ALU --> ST["STATUS register"]
    RAM <--> PER["Peripherals: timers, ADC, CCP, USART, MSSP"]
    RAM <--> IO["Ports A to E"]
    OSC["Oscillator, reset, watchdog"] --> IR
```

## Harvard and RISC

- **Harvard:** program and data have separate memories and buses, so an instruction fetch and a data access happen at the same time. The instruction bus (14 bits) can be wider than the data bus (8 bits).
- **RISC:** few simple instructions, mostly one instruction cycle each.

## Pipeline and timing

One instruction cycle is **4 oscillator periods** (Q1 to Q4). While one instruction executes, the next is fetched. A branch flushes the fetched instruction, so GOTO and CALL take 2 cycles.

$$T_{cy} = \frac{4}{f_{osc}}$$

At 20 MHz, $T_{cy} = 200$ ns, giving 5 million instructions per second.

## Memory organisation

- **Program memory:** reset vector 0000H, interrupt vector 0004H, split into pages of 2K words.
- **Data memory:** four banks selected by RP1 and RP0 in STATUS. It holds special function registers and general purpose registers.
- **W register:** the working register, like an accumulator.
- **STATUS:** C (carry), DC (digit carry), Z (zero), power-down and time-out bits, bank select bits.

## Ports and direction

Each port has a **TRIS** register: 1 makes a pin an input, 0 an output (the reverse of what many expect: think "1 looks like I for input, 0 like O for output").

## Oscillator

The oscillator provides the clock that steps the CPU and times the peripherals. Configuration selects:

| Mode | Source | Use |
| --- | --- | --- |
| LP | Low-frequency crystal | Very low power |
| XT | Crystal up to about 4 MHz | General |
| HS | High-speed crystal up to 20 MHz | Speed |
| RC | Resistor and capacitor | Cheap, not accurate |

## Key peripherals

- **ADC:** 10 bit result in ADRESH and ADRESL, channel chosen in ADCON0.
- **CCP:** capture the time of an edge, compare the timer to a value, or produce **PWM** for motor speed and dimming.
- **Watchdog timer:** runs from its own RC oscillator and resets the chip if software does not clear it with CLRWDT.
- **Interrupts:** all go to vector 0004H; software checks flag bits. GIE in INTCON enables them globally.

## Worked example 1: blink an LED

LED on RB0, using the XC8 compiler and a 20 MHz crystal. Configuration bits are set for the HS oscillator with the watchdog off.

```c
#include <xc.h>
#define _XTAL_FREQ 20000000

void main(void)
{
    TRISB = 0xFE;              /* RB0 output, others input */
    while (1) {
        PORTB ^= 0x01;         /* toggle RB0 */
        __delay_ms(500);
    }
}
```

## Worked example 2: ADC step and reading

With a 5 V reference, one step of the 10 bit ADC is $5/1024 = 4.88$ mV. An input of 1.5 V gives $1.5 \times 1024 / 5 = 307.2$, so the result is **307**.

## PIC versus 8051

| Point | 8051 | PIC16F877A |
| --- | --- | --- |
| Instruction set | CISC, about 111 instructions | RISC, 35 |
| Clocks per instruction cycle | 12 | 4 |
| On-chip ADC, PWM | No | Yes |
| Watchdog, EEPROM | No | Yes |
| Stack | In RAM | Separate 8 level hardware stack |
| Interrupt vectors | One per source | One common vector |

## Common mistakes

- Setting TRIS bits the wrong way round.
- Forgetting to select the right register bank in assembly.
- Using one instruction cycle equal to one clock period.
- Calling more than 8 nested subroutines: the hardware stack wraps and loses return addresses.

## Exam notes

**Memorise:** the feature table, Harvard plus RISC, 4 clocks per cycle, TRIS rule, oscillator modes, ADC, CCP, WDT and interrupts.

**Likely questions**

1. *Why is PIC preferred in industrial control?* Rich on-chip peripherals, watchdog and brown-out reset, low power and low cost.
2. *Role of the oscillator?* It supplies the timing for instruction execution and peripherals.
3. *What is PWM used for?* Varying average power to motors and lamps by changing the duty cycle.
4. *Where do interrupts go?* To address 0004H.
