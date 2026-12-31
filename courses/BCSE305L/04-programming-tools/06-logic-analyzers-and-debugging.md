---
title: "Logic Analysers and Debugging Tools"
summary: "How logic analysers work, state and timing modes, comparison with oscilloscopes, and ICE, JTAG and software debugging."
---

# Logic Analysers and Debugging Tools

## The idea

A program can be logically right and still fail because a signal arrives late or a chip select never goes low. You then need to see the wires. A **logic analyser** records many digital signals together over time.

## How it works

```mermaid
flowchart LR
    P["Probes, 8 to hundreds of channels"] --> C["Threshold comparators"]
    C --> S["Sampler clocked internally or by the target"]
    S --> M["Capture memory"]
    T["Trigger logic"] --> M
    M --> D["Display: waveforms, hex, decoded protocols"]
```

Each input is turned into 0 or 1 by comparing with a threshold. Samples are stored in a circular memory. A **trigger** (a pattern or edge, for example address 2000H with WR low) decides which part to keep, including what happened **before** it.

## Two modes

| Mode | Sample clock | Shows | Use |
| --- | --- | --- | --- |
| Timing | Analyser's own fast clock | Waveforms and time between edges | Glitches, setup and hold, bus timing |
| State | Clock from the target | Values at each clock | Program flow, bus contents |

## Logic analyser versus oscilloscope

| Point | Logic analyser | Oscilloscope |
| --- | --- | --- |
| Channels | Many | 2 to 8 |
| Shows | Only 0 and 1 | Actual voltage shape |
| Triggering | Complex patterns, protocol | Mainly level and edge |
| Best for | Buses and protocols | Noise, ringing, analog faults |

## Worked example: capture depth

An analyser samples at 100 MS/s with 1 M samples per channel.

- Time resolution $= 10$ ns.
- Capture window $= 10^6 / 10^8 = 10$ ms.

To check a 9600 baud UART (bit time 104.2 microseconds), 100 MS/s is far more than needed: 1 MS/s gives about 104 samples per bit and a 1 s window. Choose the lowest rate that still resolves the signal, at least 4 times the signal frequency.

## Debugging tools

| Tool | What it gives | Limit |
| --- | --- | --- |
| Print over serial, LED toggling | Simple tracing | Changes timing |
| Simulator | Step, breakpoints, registers without hardware | Peripherals and timing only modelled |
| Monitor (ROM) program | Load and inspect over serial | Uses target resources |
| **ICE** (in-circuit emulator) | Replaces the CPU with a probe; full real-time control and trace | Costly |
| **ICD** and JTAG or SWD | Breakpoints and memory access using on-chip debug logic | Limited number of hardware breakpoints |
| Oscilloscope, logic analyser | External signals | No view of internal variables |
| Profiler | Where time is spent | Adds overhead |

**JTAG** (IEEE 1149.1) has TCK, TMS, TDI, TDO and optional TRST. It was designed for board testing (boundary scan) and is also used for debugging and programming.

## Debugging challenges

Faults that depend on timing may vanish when observed (the "Heisenbug"). Use non-intrusive methods: a spare pin toggled at key points and watched on the analyser.

### Worked example: finding interrupt latency

Feed the interrupt request into channel 0. Make the first statement of the handler set a spare pin, on channel 1. The time between the two edges is the latency. On an 8051 at 12 MHz expect roughly 3 to 9 microseconds, depending on the instruction in progress (plus the vector jump).

## ICE based debugging in a product

For a medical pump, an ICE lets you stop at the dosing calculation, inspect the sensor value, change it to test the alarm path and record a trace of the last instructions before a fault.

## Common mistakes

- Sampling too slowly and seeing false pulses (aliasing).
- No ground connection for the probes.
- Using an analyser to judge voltage levels.
- Leaving debug printing inside an interrupt handler.

## Exam notes

**Memorise:** block diagram, timing versus state mode, analyser versus oscilloscope, ICE versus JTAG.

**Likely questions**

1. *What is a logic analyser?* An instrument that captures and displays many digital signals against time.
2. *What is a trigger?* The condition that decides what part of the data is kept.
3. *Why is ICE useful?* It gives visibility and control while the system runs on real hardware.
4. *Which tool shows signal ringing?* An oscilloscope.
