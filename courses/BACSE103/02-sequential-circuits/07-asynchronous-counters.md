---
title: "Asynchronous Counters"
summary: "Ripple up and down counters, propagation delay limits, decoding glitches and modulus counters made with asynchronous clear."
---

# Asynchronous Counters

A **counter** steps through a fixed sequence of states on clock pulses. The **modulus** is the number of states.

In an **asynchronous (ripple) counter** only the first flip-flop gets the external clock. Each later one is clocked by the output of the one before it.

## 1. 3-bit Ripple Up Counter

All flip-flops are T type with T = 1 (or JK with J = K = 1), **negative edge** triggered.

```mermaid
flowchart LR
    CLK["Clock"] --> F0["T FF Q0"]
    F0 -->|"Q0 as clock"| F1["T FF Q1"]
    F1 -->|"Q1 as clock"| F2["T FF Q2"]
```

- Q0 toggles on every clock pulse.
- Q1 toggles when Q0 falls from 1 to 0.
- Q2 toggles when Q1 falls.

Each output divides the frequency by 2: Q0 is $f/2$, Q1 is $f/4$, Q2 is $f/8$.

| Trigger edge | Clock taken from | Direction |
| :--- | :--- | :--- |
| Negative | Q | Up |
| Negative | Q' | Down |
| Positive | Q' | Up |
| Positive | Q | Down |

## 2. Worked Example 1: Up and Down Trace

```python
def ripple(n, pulses, down=False):
    q = [0] * n
    seq = [0]
    for _ in range(pulses):
        i = 0
        while i < n:
            old = q[i]
            q[i] ^= 1
            # next stage is clocked by a falling edge of Q (up) or Q' (down)
            falling = (old == 0) if down else (old == 1)
            if not falling:
                break
            i += 1
        seq.append(sum(b << k for k, b in enumerate(q)))
    return seq

print("up  ", *ripple(3, 9))
print("down", *ripple(3, 9, down=True))
```

Output:

```text
up   0 1 2 3 4 5 6 7 0 1
down 0 7 6 5 4 3 2 1 0 7
```

## 3. Propagation Delay

A change ripples through the stages one after another. Going from 111 to 000, the last bit settles after $n \times t_{pd}$, showing false states on the way:

$$111 \to 110 \to 100 \to 000$$

For correct reading:

$$f_{max} = \frac{1}{n \, t_{pd}}$$

**Example:** 4 stages with $t_{pd} = 25$ ns gives $1 / 100\text{ ns} = 10$ MHz.

## 4. Worked Example 2: Mod-10 (Decade) Ripple Counter

A decade counter must count 0 to 9. Use 4 stages with an asynchronous CLEAR. State 10 (`1010`) is the first unwanted one, so:

$$\overline{CLR} = (Q_3 Q_1)'$$

A NAND of Q3 and Q1. In the count 0 to 10, the first time both are 1 is at 10.

```python
q, seq = 0, []
for _ in range(13):
    seq.append(q)
    q = (q + 1) % 16
    if q >> 3 & 1 and q >> 1 & 1:    # NAND(Q3, Q1) clears at once
        q = 0
print(*seq)
```

Output:

```text
0 1 2 3 4 5 6 7 8 9 0 1 2
```

State 10 exists for a few nanoseconds before clearing, which produces a short **glitch**.

**General mod-N:** use $n = \lceil \log_2 N \rceil$ flip-flops and NAND the outputs that are 1 in the number N. For mod-6 (110): NAND(Q2, Q1).

**Cascading:** a mod-2 followed by a mod-5 gives mod-10. Moduli multiply.

## 5. Synchronous Versus Asynchronous

| Point | Asynchronous | Synchronous |
| :--- | :--- | :--- |
| Clock | Only first stage | All stages together |
| Delay | Adds up: $n t_{pd}$ | One $t_{pd}$ plus gates |
| Speed | Low | High |
| Hardware | Very simple | Extra gates |
| Glitches | Many | Few |
| Arbitrary sequence | Hard | Easy |

## 6. Worked Example 3: Mod-12 Design and Frequencies

- Flip-flops: $2^3 = 8 < 12 \le 16 = 2^4$, so 4.
- 12 is `1100`, so clear with NAND(Q3, Q2).
- Input 1.2 MHz gives an output of $1.2 / 12 = 0.1$ MHz from Q3.

```python
q, seq, q3 = 0, [], []
for _ in range(24):
    seq.append(q)
    q3.append(q >> 3 & 1)
    q += 1
    if q >> 3 & 1 and q >> 2 & 1:
        q = 0
print(*seq)
print("Q3 =", "".join(map(str, q3)))
```

Output:

```text
0 1 2 3 4 5 6 7 8 9 10 11 0 1 2 3 4 5 6 7 8 9 10 11
Q3 = 000000001111000000001111
```

Q3 is high for 4 of every 12 pulses (states 8 to 11), so its frequency is divided by 12 but its duty cycle is 33%, not 50%.

## Common Mistakes

- Using the wrong edge and getting a down counter.
- Using AND instead of NAND for an active-low clear.
- Choosing N - 1 for the clear decoder. Decode **N** with asynchronous clear.
- Claiming the glitch state is part of the count.

## Exam notes

**Memorise:** the edge and direction table, $f_{max} = 1/(n t_{pd})$, the mod-N reset method.

**Likely questions**

- *Why is it called ripple?* The clock effect passes stage to stage.
- *Flip-flops for mod-60?* 6, since $2^6 = 64$.
- *Output frequency of a mod-16 counter at 32 kHz?* 2 kHz at the MSB.
