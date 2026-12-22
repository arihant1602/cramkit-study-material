---
title: "Registers and Shift Registers"
summary: "Parallel load registers, the four shift register types, bidirectional and universal shift registers and a serial input binary counter display."
---

# Registers and Shift Registers

A **register** is a group of flip-flops sharing one clock, storing $n$ bits.

## 1. Register With Load Control

Gating the clock causes timing skew, so a MUX is used instead:

$$D_i = L \cdot I_i + L' \cdot Q_i$$

L = 1 loads the new input, L = 0 keeps the old value.

## 2. Shift Registers

Each flip-flop output feeds the next, so bits move one place per clock.

```mermaid
flowchart LR
    SI["Serial in"] --> Q3["D FF Q3"]
    Q3 --> Q2["D FF Q2"]
    Q2 --> Q1["D FF Q1"]
    Q1 --> Q0["D FF Q0"]
    Q0 --> SO["Serial out"]
```

| Type | Load | Read | Clocks to load + read n bits | Use |
| :--- | :--- | :--- | :---: | :--- |
| SISO | Serial | Serial | $n + (n-1)$ | Delay line |
| SIPO | Serial | Parallel | $n$ | Serial to parallel receiver |
| PISO | Parallel | Serial | $1 + (n-1)$ | Parallel to serial transmitter |
| PIPO | Parallel | Parallel | $1$ | Storage register |

A left shift multiplies an unsigned number by 2. A right shift divides by 2.

## 3. Worked Example 1: Shift Right Trace

Register holds `1011`, serial input 0.

| Clock | Q3 Q2 Q1 Q0 | Bit leaving Q0 |
| :---: | :---: | :---: |
| 0 | 1011 | |
| 1 | 0101 | 1 |
| 2 | 0010 | 1 |
| 3 | 0001 | 0 |
| 4 | 0000 | 1 |

The bits come out LSB first: 1, 1, 0, 1.

## 4. Universal Shift Register

It can hold, shift right, shift left and load. Each stage has a 4-to-1 MUX in front of its D input.

| S1 | S0 | Operation | $D_i$ |
| :---: | :---: | :--- | :--- |
| 0 | 0 | Hold | $Q_i$ |
| 0 | 1 | Shift right | $Q_{i+1}$ (serial input into Q3) |
| 1 | 0 | Shift left | $Q_{i-1}$ (serial input into Q0) |
| 1 | 1 | Parallel load | $I_i$ |

```mermaid
flowchart LR
    H["Qi (hold)"] --> M["4 to 1 MUX"]
    R["Q(i+1) (right)"] --> M
    L["Q(i-1) (left)"] --> M
    P["Ii (load)"] --> M
    S["S1 S0"] --> M
    M --> D["D flip-flop i"]
    D --> Q["Qi"]
    Q -->|"feedback"| H
    CLK["CLK"] --> D
```

A **bidirectional** shift register is the same idea with only the two shift inputs.

## 5. Worked Example 2: Simulate the Universal Register

```python
def clock(q, s, data="0000", sr=0, sl=0):
    """q is a string Q3 Q2 Q1 Q0"""
    if s == "00":
        return q
    if s == "01":
        return str(sr) + q[:-1]
    if s == "10":
        return q[1:] + str(sl)
    return data

q = "0000"
steps = [("11", "load 1010", dict(data="1010")), ("00", "hold", {}),
         ("01", "shift right", {}), ("01", "shift right, SR=1", dict(sr=1)),
         ("10", "shift left", {}), ("10", "shift left, SL=1", dict(sl=1))]
for s, name, kw in steps:
    q = clock(q, s, **kw)
    print(f"S1S0={s}  {name:18s} Q={q}")
```

Output:

```text
S1S0=11  load 1010          Q=1010
S1S0=00  hold               Q=1010
S1S0=01  shift right        Q=0101
S1S0=01  shift right, SR=1  Q=1010
S1S0=10  shift left         Q=0100
S1S0=10  shift left, SL=1   Q=1001
```

## 6. Binary Counter Shown on 8 LEDs Through a SIPO Register

A controller has few pins. A SIPO register (such as a 74HC595) needs only **data**, **shift clock** and **latch**.

Each second: increment the count, send 8 bits **MSB first**, then pulse the latch so all LEDs change together.

```python
def shift_out(value):
    chain = [0] * 8                  # chain[0] is nearest the serial input
    for i in range(7, -1, -1):       # MSB first
        chain = [value >> i & 1] + chain[:-1]
    return chain[::-1]               # LED7 ... LED0

for count in (0, 1, 2, 3, 128, 254, 255, 256):
    leds = shift_out(count % 256)
    print(f"count {count:3d}  LEDs", "".join("#" if b else "." for b in leds))
```

Output:

```text
count   0  LEDs ........
count   1  LEDs .......#
count   2  LEDs ......#.
count   3  LEDs ......##
count 128  LEDs #.......
count 254  LEDs #######.
count 255  LEDs ########
count 256  LEDs ........
```

After 255 the display wraps to 0. A separate output latch stops the LEDs from flickering while bits are travelling.

## 7. Parallel In, Serial Out

A PISO register loads a word in one clock, then shifts it out. A control line $SH/LD'$ selects, per stage:

$$D_i = SH \cdot Q_{i+1} + SH' \cdot I_i$$

```python
def piso(word):
    q = word                         # clock 1: parallel load
    sent = []
    for clock in range(len(word)):
        sent.append(q[-1])           # serial output is the last stage
        print(f"register {q}  output {q[-1]}")
        q = "0" + q[:-1]
    return "".join(sent)

print("serial stream (first bit on the left):", piso("1101"))
```

Output:

```text
register 1101  output 1
register 0110  output 0
register 0011  output 1
register 0001  output 1
serial stream (first bit on the left): 1011
```

A PISO at the sender and a SIPO at the receiver turn 4 or 8 wires into one data wire plus a clock.

## Common Mistakes

- Reversing the direction of "right" and "left". State which end is the MSB.
- Sending LSB first when the wiring expects MSB first.
- Forgetting that SIPO needs n clocks before the word is complete.
- Using a gated clock for load control.

## Exam notes

**Memorise:** the four types and the universal register mode table.

**Likely questions**

- *Clocks to serially load 8 bits?* 8.
- *Design one stage of a universal shift register.* 4-to-1 MUX plus D flip-flop.
- *Use of shift registers?* Serial and parallel conversion, delay, multiply and divide by 2, ring counters.
