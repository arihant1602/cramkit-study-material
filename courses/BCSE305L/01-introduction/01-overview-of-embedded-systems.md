---
title: "Overview of Embedded Systems"
summary: "What an embedded system is, its parts, characteristics, classification and how it differs from a desktop computer."
---

# Overview of Embedded Systems

## The idea

A washing machine, a car's airbag unit, a smart watch and an ATM all contain a computer. You do not think of them as computers because each does one job and hides the processor inside a larger product. That hidden computer is an embedded system.

## Definition

An **embedded system** is a computing system built into a larger product to perform a dedicated function (or a small set of functions), usually under limits on cost, size, power and response time.

Three words in that definition carry marks: **dedicated**, **constrained** and **reactive** (it responds to events in its surroundings).

## Parts of an embedded system

```mermaid
flowchart LR
    S["Sensors"] --> ADC["Signal conditioning and ADC"]
    ADC --> P["Processor or microcontroller"]
    M["Memory: ROM and RAM"] <--> P
    T["Timers, counters, watchdog"] <--> P
    P --> DAC["DAC, PWM, drivers"]
    DAC --> A["Actuators"]
    P <--> C["Communication: UART, I2C, CAN, wireless"]
    U["User interface: keys, LCD, LEDs"] <--> P
    PS["Power supply, clock, reset"] --> P
```

| Part | Role |
| --- | --- |
| Processor | Runs the control program |
| ROM or flash | Holds the program (firmware) and constants |
| RAM | Holds variables and the stack |
| Sensors and input circuits | Turn physical quantities into data |
| Actuators and output circuits | Turn decisions into physical action |
| Communication interfaces | Exchange data with other devices |
| Software | Application code, drivers and, in larger systems, an RTOS |

## Characteristics

1. **Single functioned:** runs one program repeatedly. A microwave controller will not run a word processor.
2. **Tightly constrained:** low unit cost, small size, low power, enough speed.
3. **Reactive and real time:** must react to inputs, often within a deadline.
4. **Hardware and software co-designed:** both are chosen together for the job.
5. **Reliable and long-lived:** expected to run for years without a manual restart.

## Embedded system versus desktop computer

| Point | Desktop computer | Embedded system |
| --- | --- | --- |
| Purpose | General purpose | Dedicated |
| Processor | Powerful microprocessor | Microcontroller, DSP, ASIC or SoC |
| Memory | Gigabytes, disk or SSD | Bytes to megabytes, flash |
| Software | Full OS, user installs programs | Fixed firmware, bare metal or RTOS |
| Interface | Keyboard, mouse, screen | Sensors, switches, small displays, or none |
| Design goal | Average performance | Cost, power, size, predictability |
| Failure effect | Inconvenience | Can endanger life or equipment |

## Microprocessor versus microcontroller

| Point | Microprocessor | Microcontroller |
| --- | --- | --- |
| On chip | CPU only (plus cache) | CPU, ROM, RAM, I/O ports, timers, serial port |
| External parts | Many | Very few |
| Cost and power | Higher | Lower |
| Board size | Large | Small |
| Typical use | PCs, servers | Appliances, control, sensing |
| Bit operations | Limited | Strong (for example the 8051) |

## Classification

Three common ways to classify, often asked together.

**By performance and complexity**

| Class | Processor | Software | Example |
| --- | --- | --- | --- |
| Small scale | 8 or 16 bit microcontroller | Simple loop in C or assembly | Electronic toy, remote control |
| Medium scale | 16 or 32 bit, DSP | C with an RTOS | ATM, router |
| Sophisticated | Multiple processors, SoC, ASIC, FPGA | Complex, hardware/software co-design | Smartphone, self-driving unit |

**By functional requirement:** stand-alone (digital camera), real time (airbag), networked (smart meter), mobile (fitness band).

**By timing strictness:** hard, firm and soft real time (covered in the real-time module).

## Worked example: identify the parts

**Problem:** A room fan must speed up as the temperature rises and show the temperature on a display. List the embedded system parts and state its class.

**Solution:**

| Need | Part chosen |
| --- | --- |
| Measure temperature | LM35 sensor and an 8-bit ADC |
| Decide speed | 8051-class microcontroller |
| Drive the fan | PWM output, driver transistor, DC motor |
| Show value | 16x2 LCD |
| Program storage | On-chip flash |

Control logic: below 25 degrees Celsius the fan is off; 25 to 30 runs at 50 percent duty; above 30 runs at 100 percent. It is small scale, stand-alone, soft real time (a delay of a second does no harm).

## Common mistakes

- Calling any device with a chip a general computer. The test is whether the user can freely change its function.
- Saying embedded systems are always small. A car or an aircraft holds very large embedded software spread across many processors.
- Saying all embedded systems are real time. A digital picture frame has no meaningful deadline.
- Drawing a block diagram without sensors, actuators or power. Examiners expect the input, processing and output chain.

## Exam notes

**Memorise:** the definition; five characteristics; the block diagram; the desktop comparison; microprocessor versus microcontroller; three classifications.

**Likely questions**

1. *Why is a desktop PC not an embedded system?* It is general purpose: the user installs any program, and it is not built into a larger product for a fixed task.
2. *Give two examples each of small and sophisticated embedded systems.* Small: remote control, digital thermometer. Sophisticated: smartphone, engine and driver assistance unit.
3. *What makes a system reactive?* It continuously senses its environment and responds to events, rather than computing one answer and stopping.
4. *Why are microcontrollers preferred over microprocessors in embedded work?* Memory and peripherals are on the chip, which lowers cost, board area and power and improves reliability.
