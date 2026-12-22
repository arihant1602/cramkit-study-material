---
title: "Timing Sequences, Ring and Johnson Counters"
summary: "Generating timing signals with ring counters, Johnson counters and counter plus decoder circuits, and finding the maximum clock frequency."
---

# Timing Sequences, Ring and Johnson Counters

A control unit must do things **in order**. A **timing sequence** is a set of signals $T_0, T_1, T_2, \ldots$ that become 1 one after another, each for one clock period.

```text
CLK  _|‾|_|‾|_|‾|_|‾|_|‾|_|‾|_
T0   ‾‾‾‾|___________|‾‾‾‾|____
T1   ____|‾‾‾‾|___________|‾‾‾‾
T2   _________|‾‾‾‾|___________
T3   ______________|‾‾‾‾|______
```

## 1. Ring Counter

A circular shift register holding a single 1. Feedback: $D_0 = Q_{n-1}$.

- $n$ flip-flops give $n$ states.
- Each output is already a timing signal: **no decoder**.
- Must be preset to 1000 at start.

## 2. Johnson (Twisted Ring) Counter

The **complemented** last output is fed back: $D_0 = Q_{n-1}'$.

- $n$ flip-flops give $2n$ states.
- Each state is decoded by a **2-input** AND gate.

## 3. Worked Example 1: Both Sequences

```python
def run(n, start, twisted):
    q = list(start)
    seq = []
    for _ in range(2 * n if twisted else n):
        seq.append("".join(map(str, q)))
        feed = 1 - q[-1] if twisted else q[-1]
        q = [feed] + q[:-1]
    return seq, "".join(map(str, q))

print("ring   ", *run(4, [1, 0, 0, 0], False)[0])
seq, back = run(4, [0, 0, 0, 0], True)
print("johnson", *seq, " returns to", back)
```

Output:

```text
ring    1000 0100 0010 0001
johnson 0000 1000 1100 1110 1111 0111 0011 0001  returns to 0000
```

### Johnson decoding

With flip-flops written A B C E (A receives the feedback):

| State ABCE | Decode term |
| :---: | :---: |
| 0000 | $A'E'$ |
| 1000 | $AB'$ |
| 1100 | $BC'$ |
| 1110 | $CE'$ |
| 1111 | $AE$ |
| 0111 | $A'B$ |
| 0011 | $B'C$ |
| 0001 | $C'E$ |

> [!WARNING]
> A 4-bit Johnson counter has 8 unused states that form a second loop. It needs a self-start correction or a reset.

## 4. Sequence Counter With Decoder

A $k$-bit binary counter plus a $k$-to-$2^k$ decoder gives $2^k$ timing signals.

```mermaid
flowchart LR
    CLK["CLK"] --> C["2-bit counter"]
    CLR["Clear"] --> C
    C --> D["2 to 4 decoder"]
    D --> T["T0 T1 T2 T3"]
```

A **clear** input ends a short sequence early, for example when an instruction needs only three steps.

| Method | Flip-flops for 8 signals | Decoding gates |
| :--- | :---: | :--- |
| Ring | 8 | None |
| Johnson | 4 | Eight 2-input ANDs |
| Binary + decoder | 3 | Eight 3-input ANDs |

## 5. Worked Example 2: Maximum Clock Frequency

Between two clock edges data must leave one flip-flop, pass the logic and be ready before the next edge:

$$T_{clk} \ge t_{pcq} + t_{pd} + t_{su}$$

With $t_{pcq} = 40$ ns, $t_{pd} = 30$ ns and $t_{su} = 10$ ns: $T_{clk} \ge 80$ ns, so $f_{max} = 12.5$ MHz.

**Hold condition** (independent of the clock period):

$$t_{ccq} + t_{cd} \ge t_h$$

where $t_{ccq}$ and $t_{cd}$ are the **shortest** delays.

## 6. Drawing a Timing Diagram

1. Draw the clock.
2. Mark the active edges.
3. At each edge read inputs **just before** the edge.
4. Change outputs just after the edge.

## 7. Worked Example 3: Where Unused States Go

A 4-bit ring or Johnson counter disturbed by noise may enter an unused state. Trace all 16 states to find every loop.

```python
def loops(twisted):
    seen, found = set(), []
    for start in range(16):
        s, path = start, []
        while s not in path and s not in seen:
            path.append(s)
            feed = (s & 1) ^ int(twisted)
            s = (feed << 3) | (s >> 1)
        if s in path:
            found.append([format(v, "04b") for v in path[path.index(s):]])
        seen.update(path)
    return found

for name, t in (("ring", False), ("johnson", True)):
    for loop in loops(t):
        print(f"{name:7s}", *loop)
```

Output:

```text
ring    0000
ring    0001 1000 0100 0010
ring    0011 1001 1100 0110
ring    0101 1010
ring    0111 1011 1101 1110
ring    1111
johnson 0000 1000 1100 1110 1111 0111 0011 0001
johnson 0010 1001 0100 1010 1101 0110 1011 0101
```

The ring counter has only one loop with a single 1. The others (no ones, two, three or four ones) are wrong sequences it can stay in forever. The Johnson counter has its valid loop and one unwanted loop of 8 states.

## Common Mistakes

- Saying a Johnson counter has $n$ states. It has $2n$.
- Forgetting to preset the ring counter (all zeros stays all zeros).
- Putting hold time into the maximum frequency formula.

## Exam notes

**Memorise:** state counts ($n$, $2n$, $2^n$), feedback connections, $T_{min}$ formula.

**Likely questions**

- *States of a 5-bit Johnson counter?* 10.
- *Why use a ring counter?* Decoder free, glitch free timing signals.
- *How is a timing sequence made from a binary counter?* Feed it to a decoder.
