---
title: "Embedded Processor Technology"
summary: "General-purpose, single-purpose and application-specific processors, plus DSPs and SoCs, with their trade-offs."
---

# Embedded Processor Technology

## The idea

A "processor" is any digital circuit that computes to perform a task. It does not have to run stored instructions. You can solve a problem by writing software for a ready-made processor, or by building hardware that does only that job. Processor technology is about this choice.

## Definition

**Processor technology** refers to the architecture of the computation engine used to implement the system's functionality. There are three main kinds.

## 1. General-purpose processor

A programmable device for many applications (a microprocessor or microcontroller).

- Has program memory and a general datapath with a register file and ALU.
- The designer only writes software.
- **Advantages:** low NRE, short time to market, high flexibility.
- **Disadvantages:** higher unit cost at large volume, more power, lower speed, larger size.

## 2. Single-purpose processor

A digital circuit designed to run exactly one program. Also called a coprocessor, accelerator or peripheral. A UART, a timer and a JPEG codec are examples.

- No program memory: the control logic is wired in.
- Datapath holds only what the task needs.
- **Advantages:** fast, low power, small, low unit cost at high volume.
- **Disadvantages:** high NRE, long design time, little flexibility.

## 3. Application-specific instruction set processor (ASIP)

A programmable processor tuned for a class of applications such as signal processing or networking. It adds special function units and instructions.

- **Digital signal processor (DSP):** hardware multiply-accumulate (MAC), separate program and data buses, circular addressing. Used for audio, image and communication filtering.
- **Microcontroller:** tuned for control, with peripherals on the chip and bit instructions.

```mermaid
flowchart LR
    subgraph G["General purpose"]
      GC["Controller with IR and PC"] --> GD["Register file and general ALU"]
      GM["Program memory"] --> GC
    end
    subgraph A["Application specific"]
      AC["Controller with IR and PC"] --> AD["Registers, custom units such as MAC"]
      AM["Program memory"] --> AC
    end
    subgraph S["Single purpose"]
      SC["Fixed state machine"] --> SD["Only the registers and operators needed"]
    end
```

## Comparison

| Metric | General purpose | ASIP | Single purpose |
| --- | --- | --- | --- |
| Flexibility | High | Medium | Very low |
| Performance | Low to medium | Medium to high | Highest |
| Power | High | Medium | Lowest |
| NRE and design time | Low | Medium (compiler may be needed) | High |
| Unit cost at high volume | High | Medium | Low |
| Example | Microcontroller | DSP | UART, DMA controller, codec |

## System on chip

Modern products combine all three on one chip: a CPU core runs the application, a DSP handles signals, and single-purpose blocks handle video, encryption and serial ports. Such a chip is a **system on chip (SoC)**. The mix is the outcome of **hardware/software partitioning**.

## Why a microcontroller for real-time embedded work

A general-purpose desktop processor uses caches, deep pipelines and a large operating system, so execution time varies from run to run. A microcontroller offers:

- predictable instruction timing,
- short and fixed interrupt latency,
- timers, ADC, PWM and ports on the chip,
- direct bit set and clear,
- sleep modes and very low cost.

## Worked example: software or hardware?

**Problem:** A device must sum the products of 64 pairs of numbers (one filter output) 8000 times per second. A microcontroller with a 12 MHz machine cycle of 1 microsecond needs 20 cycles for each multiply-add. A DSP performs one multiply-add per 20 ns cycle. Which works?

**Solution**

Required rate: $64 \times 8000 = 512{,}000$ multiply-adds per second. Time available per sample $= 1/8000 = 125$ microseconds.

| Processor | Time per sample | Result |
| --- | --- | --- |
| Microcontroller | $64 \times 20 \times 1 = 1280$ microseconds | Misses the deadline |
| DSP | $64 \times 20$ ns $= 1.28$ microseconds | Meets it with about 1 percent load |

A DSP (an ASIP) or a dedicated filter circuit is required. This is why processor technology is chosen from the workload.

## How functionality gets implemented on each

| Processor kind | You produce | Change later by |
| --- | --- | --- |
| General purpose | C or assembly program | Reflashing |
| ASIP | Program using special instructions | Reflashing |
| Single purpose | Hardware description (VHDL or Verilog) for an FPGA or ASIC | Reprogramming the FPGA; an ASIC needs a new chip |

## Common mistakes

- Thinking "processor" always means something that fetches instructions. A single-purpose processor has none.
- Confusing processor technology (what architecture) with IC technology (how it is made: full custom, semi-custom, programmable logic).
- Saying hardware is always better. At low volume its NRE cannot be recovered.

## Exam notes

**Memorise:** three processor types with one advantage, one disadvantage and one example each; DSP features; reasons to prefer a microcontroller.

**Likely questions**

1. *What is a single-purpose processor?* A circuit built to perform one fixed computation, with no program memory.
2. *Why is a DSP an ASIP?* It is programmable but its datapath and instructions are optimised for signal processing.
3. *Which processor gives the shortest time to market?* The general-purpose processor, since only software is written.
4. *What is an SoC?* One chip containing processor cores, memory, peripherals and accelerators.
