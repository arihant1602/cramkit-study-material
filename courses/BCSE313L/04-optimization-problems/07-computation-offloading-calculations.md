---
title: "Computation Offloading: Latency and Energy Calculations"
summary: "When to offload a task, with time, energy, break-even bandwidth and partial offloading worked out."
---

# Computation Offloading: Latency and Energy Calculations

## The idea in plain language

**Offloading** means sending work from a weak device to a stronger machine. It helps only if **sending the data costs less** than doing the work yourself. This is the most common numerical use of fog optimisation.

## Model

A task needs $C$ CPU cycles and has $D$ bits of input. Device speed $f_l$, fog speed $f_f$, uplink rate $B$. Device power: $P_c$ computing, $P_{tx}$ transmitting, $P_{idle}$ waiting. The small result download is ignored.

| | Time | Device energy |
|---|---|---|
| Local | $T_l = C / f_l$ | $E_l = P_c\, T_l$ |
| Offload | $T_o = D/B + C/f_f$ | $E_o = P_{tx}\, D/B + P_{idle}\, C/f_f$ |

Offload for **speed** if $T_o < T_l$; for **battery** if $E_o < E_l$. The two answers can differ.

## Worked example

$C = 10^9$ cycles, $D = 2$ MB $= 16 \times 10^6$ bits, $f_l = 1$ GHz, $f_f = 8$ GHz, $P_c = 0.9$ W, $P_{tx} = 1.3$ W, $P_{idle} = 0.1$ W.

**Local:** $T_l = 1$ s, $E_l = 0.9$ J.

| Uplink | $D/B$ | $T_o$ | $E_o$ | Verdict |
|---|---|---|---|---|
| 20 Mbps | 0.8 s | 0.925 s | 1.0525 J | Slightly faster, costs more energy |
| 80 Mbps | 0.2 s | 0.325 s | 0.2725 J | Faster and saves energy |

## Break-even bandwidth

**Time:** $\dfrac{16}{B} + 0.125 = 1 \Rightarrow B = 18.29$ Mbps ($B$ in Mbps).

**Energy:** $\dfrac{1.3 \times 16}{B} + 0.0125 = 0.9 \Rightarrow B = 23.44$ Mbps.

Between 18.29 and 23.44 Mbps, offloading is faster but drains more battery.

## The computation to data ratio

Offloading favours tasks with **high cycles per bit**. Speech recognition or optimisation problems (heavy computation, small input) are good candidates; simple filtering of a large video (light computation, huge input) is not.

## Partial offloading

If a fraction $\alpha$ of a divisible task is offloaded and both parts run **in parallel**:

$$T(\alpha) = \max\left((1-\alpha)\,T_l,\; \alpha\, T_o\right)$$

The minimum is where the two are equal: $\alpha^* = T_l / (T_l + T_o)$.

At 20 Mbps: $\alpha^* = 1 / (1 + 0.925) = 0.519$ and $T = 0.481$ s, far better than either all-local (1 s) or all-offload (0.925 s).

```mermaid
flowchart TB
    Q{"Deadline met locally?"} -->|"Yes"| E{"Does offload save energy?"}
    Q -->|"No"| F{"Does offload meet deadline?"}
    E -->|"Yes"| O["Offload"]
    E -->|"No"| L["Run locally"]
    F -->|"Yes"| O
    F -->|"No"| P["Partial offload or reduce quality"]
```

## Other factors

Queuing at the fog node, reliability of the link, mobility during execution, privacy of the data and monetary cost.

## Shared edge server

The formulas above assume the whole fog processor is yours. If $n$ devices share it equally, each gets $f_f / n$. In the example at 80 Mbps with $n = 4$: remote time is $10^9 / (2 \times 10^9) = 0.5$ s, so $T_o = 0.2 + 0.5 = 0.7$ s, still below 1 s. With $n = 8$, remote time is 1 s and $T_o = 1.2$ s, worse than local. Offloading decisions of different users therefore **interact**: what is best for one depends on what the others do. This is why multi-user offloading is usually solved with heuristics or game theory.

## Quick method for an exam

1. Convert data to **bits** and cycles to plain numbers.
2. Compute local time and energy.
3. Compute transfer time, remote time, then offload time and energy.
4. Compare each metric separately and state the decision.

## Common mistakes

- Using bytes with a bits-per-second rate.
- Charging transmit power for the whole offload time.
- Assuming faster always means less energy.

## Exam notes

**Memorise**

- [ ] The four formulas
- [ ] Offload when computation per bit is high and bandwidth good
- [ ] $\alpha^* = T_l/(T_l+T_o)$ for parallel split

**Likely questions**

1. **When is offloading beneficial?**
   When transfer plus remote execution costs less than local execution in the chosen metric.
2. **Compute $T_o$ for 1 MB at 8 Mbps with 0.2 s remote compute.**
   $1 + 0.2 = 1.2$ s.
3. **Why can offloading be faster yet cost more energy?**
   The radio draws more power than the processor.
