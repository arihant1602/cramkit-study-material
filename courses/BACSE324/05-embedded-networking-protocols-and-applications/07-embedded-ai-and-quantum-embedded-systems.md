---
title: "Embedded AI and Quantum Embedded Systems"
summary: "Covers TinyML deployment, INT8 quantization with worked arithmetic, accelerators, memory and latency budgets, and the classical control architecture of quantum processors."
---

# Embedded AI and Quantum Embedded Systems

---

# Part A: Embedded AI

**Embedded AI** runs trained models **on the device**. **TinyML** is the microcontroller end, with kilobytes of RAM and milliwatts of power.

## 1. Why Infer at the Edge?

| Benefit | Meaning |
|---|---|
| Latency | No network round trip |
| Privacy | Raw audio or images can stay local |
| Bandwidth | Send results, not raw data |
| Offline use | Works without connectivity |
| Energy | Can avoid continuous radio transmission |

The costs are limited memory and compute, some accuracy loss and harder model updates.

---

## 2. Deployment Pipeline

```mermaid
flowchart LR
    D["Collect data"] --> T["Train on PC or cloud"]
    T --> P["Prune or distil"]
    P --> Q["Quantize to INT8"]
    Q --> C["Convert model"]
    C --> R["Run on device runtime"]
    R --> V["Validate accuracy, latency and memory"]
```

- **Pruning** removes unimportant weights or channels. Removing whole channels speeds up plain MCUs; scattered zeros need special kernels to help.

- **Post-training quantization** converts a trained float model. A **representative dataset** sets activation ranges. If accuracy falls too far, use **quantization-aware training**.

- **Runtimes:** **TensorFlow Lite for Microcontrollers** (now also called LiteRT for Microcontrollers) interprets the model using a fixed **tensor arena**. **CMSIS-NN** provides optimised Cortex-M kernels. **ONNX Runtime** is mainly for larger, Linux-class edge devices.

---

## 3. INT8 Quantization Math

The affine mapping is:

$$r = S\,(q - Z), \qquad q = \text{clamp}\left(\text{round}(r/S) + Z,\ -128,\ 127\right)$$

$$S = \frac{r_{max} - r_{min}}{127 - (-128)}, \qquad Z = \text{round}\left(-128 - \frac{r_{min}}{S}\right)$$

The range must include 0, so that zero is exact.

### 3.1 Activations (Asymmetric)

Range $[-1.0, 3.0]$:

$$S = \frac{4}{255} = 0.015686, \qquad Z = \text{round}(-128 + 63.75) = -64$$

| Real $x$ | $q$ | Recovered $S(q-Z)$ | Error |
|---|---|---|---|
| −1.0 | −128 | −1.0039 | 0.0039 |
| 0.0 | −64 | 0.0000 | 0 |
| 0.5 | −32 | 0.5020 | 0.0020 |
| 1.7 | 44 | 1.6941 | 0.0059 |
| 3.0 | 127 | 2.9961 | 0.0039 |
| 3.5 | 127 (clipped) | 2.9961 | 0.5039 |

Inside the range the error is at most about $S/2$, apart from slight effects at the edges from rounding $Z$. Outside it, values clip.

### 3.2 Weights (Symmetric)

Weights $[-0.62, -0.10, 0, 0.25, 0.50]$ use $Z = 0$ and $S_w = 0.62/127 = 0.004882$, giving $q_w = [-127, -20, 0, 51, 102]$.

### 3.3 Integer Dot Product

Inputs $x = [0.5, 1.7, 0, -1, 3]$ quantize to $[-32, 44, -64, -128, 127]$.

$$\text{acc} = \sum (q_x - Z_x)\,q_w = 9994 \quad (\text{stored in int32})$$

With output range $[-2, 2]$ (symmetric, $S_o = 4/255$, $Z_o = 0$):

$$M = \frac{S_x S_w}{S_o} = 0.004882, \qquad q_o = \text{round}(9994 \times M) = 49, \qquad y = 49 S_o = 0.7686$$

The float result is 0.77.

```c
#include <math.h>
#include <stdint.h>
#include <stdio.h>

static int8_t quantize(float x, float scale, int zp)
{
    long q = lroundf(x / scale) + zp;
    if (q > 127) q = 127;
    if (q < -128) q = -128;
    return (int8_t)q;
}

int main(void)
{
    const float x[5] = {0.5f, 1.7f, 0.0f, -1.0f, 3.0f};
    const float w[5] = {-0.62f, -0.1f, 0.0f, 0.25f, 0.5f};
    const float sx = 4.0f / 255.0f, sw = 0.62f / 127.0f, so = 4.0f / 255.0f;
    const int zx = -64, zo = 0;

    int32_t acc = 0;                            /* int32 accumulator */
    for (int i = 0; i < 5; i++) {
        int qx = quantize(x[i], sx, zx);
        int qw = quantize(w[i], sw, 0);         /* symmetric weights */
        acc += (qx - zx) * qw;
    }
    long qo = lroundf((float)acc * (sx * sw / so)) + zo;
    printf("acc=%ld q_out=%ld y=%.4f\n", (long)acc, qo, so * (float)(qo - zo));
    return 0;
}
```

Compiled with `gcc -std=c11 -Wall -Wextra quant.c -lm` and run on a PC: `acc=9994 q_out=49 y=0.7686`. On an MCU, libraries replace the float multiplier $M$ with a fixed-point multiply and shift.

---

## 4. Hardware Acceleration

A neural network is mostly **multiply-accumulate** (MAC) operations.

| Hardware | What it offers |
|---|---|
| Cortex-M4 and M7 DSP | SIMD instructions such as `SMLAD`: two 16-bit MACs per instruction |
| Cortex-M55 with Helium | Vector processing |
| Ethos-U55 and similar **NPUs** | Dedicated MAC arrays beside the MCU |
| **ESP32-S3** | Vector instructions for neural and DSP kernels |
| **Google Edge TPU** (Coral) | INT8 accelerator, rated at 4 TOPS |
| **NVIDIA Jetson** | GPU-based Linux module for heavy vision models |

Peak TOPS is rarely achieved; memory transfer and unsupported layers limit real speed.

---

## 5. Memory, MAC and Latency Budget

**Model (illustrative keyword classifier):** input 49×10×1 INT8; three 3×3 convolutions, stride 2, same padding, with 8, 16 and 32 filters; global average pool; dense layer to 4 classes.

Formulas: $\text{MACs} = K_h K_w C_{in} C_{out} H_{out} W_{out}$ and weights $= K_h K_w C_{in} C_{out}$.

| Layer | Output | MACs | Weights | Biases |
|---|---|---|---|---|
| Conv1 | 25×5×8 | 9,000 | 72 | 8 |
| Conv2 | 13×3×16 | 44,928 | 1,152 | 16 |
| Conv3 | 7×2×32 | 64,512 | 4,608 | 32 |
| Pool | 32 | ignored | 0 | 0 |
| Dense | 4 | 128 | 128 | 4 |
| **Total** | | **118,568** | **5,960** | **60** |

- **Flash for parameters:** INT8 weights plus int32 biases $= 5960 + 240 = 6200$ bytes. Float32 needs 24,080 bytes, about 3.9 times more.

- **Peak activations:** the largest input-plus-output pair is $1000 + 624 = 1624$ bytes.

- The real tensor arena and Flash are **larger**: add runtime code, tensor metadata, scratch buffers and the model file structure. Measure them on target.

**Latency (assumption: 2 cycles per MAC at 80 MHz):**

$$t = \frac{118{,}568 \times 2}{80\times10^6} = 2.96\text{ ms}$$

**Energy (assumption: 10 mA at 3.3 V):** $0.033 \times 2.96\text{ ms} \approx 98$ µJ per inference.

Cycles per MAC vary widely with kernel, layer shape and memory, so benchmark before trusting the figure.

---

# Part B: Quantum Embedded Systems Architecture

> [!NOTE]
> This is an **emerging research area**, not a settled textbook standard. Architectures, numbers and terminology differ between laboratories and vendors. The description below follows superconducting qubit systems.

## 6. Why a Quantum Computer Needs Embedded Systems

A **qubit** can be in a superposition $\alpha\lvert 0\rangle + \beta\lvert 1\rangle$. It cannot control or read itself. Classical real-time hardware must generate precisely timed pulses, digitise the readout and react.

- **$T_1$:** energy relaxation time.

- **$T_2$:** phase coherence time, with $T_2 \le 2T_1$.

For superconducting qubits these are typically tens to hundreds of microseconds.

---

## 7. The Classical-Quantum Stack

```mermaid
flowchart TB
    H["Host computer: algorithm and compiler, 300 K"] --> CC["Control electronics: FPGA, DAC or AWG, ADC, 300 K"]
    CC --> C4["Optional cryo-CMOS control and amplifiers, about 4 K"]
    C4 --> Q["Quantum processor, about 10 to 20 mK"]
    Q --> C4
    C4 --> CC
    CC --> H
```

- A **dilution refrigerator** cools in stages: roughly 50 K, 4 K, about 1 K, 100 mK and then the mixing chamber at 10 to 20 mK.

- **Cooling power shrinks sharply** with temperature: of the order of a watt at 4 K but only microwatts to tens of microwatts near 20 mK.

- **Drive path:** an FPGA sequences pulses, DACs or **arbitrary waveform generators** create envelopes, and mixers or direct RF synthesis produce microwave pulses (commonly a few GHz).

- **Readout path:** a microwave tone probes a resonator; the reply is amplified, digitised and **demodulated**.

### 7.1 Readout Demodulation

Multiply the digitised signal by cosine and sine references and average:

$$I = \frac{2}{N}\sum v[n]\cos(\omega n T_s), \qquad Q = -\frac{2}{N}\sum v[n]\sin(\omega n T_s)$$

For a unit 100 MHz tone sampled at 1 GS/s over 200 samples, a phase of 30° gives $(I, Q) = (0.866, 0.500)$; a phase of 120° gives $(-0.500, 0.866)$. The FPGA classifies each point in the IQ plane as state 0 or 1.

---

## 8. Error Correction and Latency

**Quantum error correction (QEC)** spreads one logical qubit over many physical qubits. Stabiliser measurements give a **syndrome**, and a classical **decoder** infers the likely errors.

For a rotated **surface code** of distance $d$: $d^2$ data qubits and $d^2 - 1$ measurement qubits.

| $d$ | Physical qubits | Syndrome bits per cycle | Rate at 1 µs cycle |
|---|---|---|---|
| 3 | 17 | 8 | 8 Mbit/s |
| 5 | 49 | 24 | 24 Mbit/s |
| 7 | 97 | 48 | 48 Mbit/s |
| 25 | 1,249 | 624 | 624 Mbit/s |

**Latency budgets:**

- **Fast conditional feedback** (measure, decide, apply a gate) is targeted **below about 1 µs**: readout, transfer, logic and pulse output must all fit.

- **Decoding** must keep up with the syndrome rate on average, or a backlog grows without limit. Its latency matters most when a later operation depends on the result.

> [!WARNING]
> The "under 1 µs" figure is a design target for feedback, not a universal requirement for all decoding. Reported decoder latencies of tens of microseconds exist with cycle times near 1 µs. The temperature, cooling and coherence numbers here are orders of magnitude from general knowledge, not checked against a specific current source.

**Why delay hurts:** with a simple exponential model, idle decay probability is $1 - e^{-t/T_1}$. For $T_1 = 100$ µs:

| Delay | Decay probability |
|---|---|
| 0.5 µs | 0.50% |
| 1 µs | 1.00% |
| 10 µs | 9.52% |

---

## 9. Key Challenges

- **Heat:** every cable and circuit adds load to a limited cooling budget.

- **Wiring density:** coax lines per qubit do not scale to very large counts; multiplexed readout and cryo-CMOS help.

- **Cryo-CMOS power:** a 1 W budget shared by 1,000 qubits is only **1 mW each**.

- **Decoherence and gate errors** limit circuit depth.

- **Deterministic timing:** nanosecond synchronisation across many channels.

- **Calibration drift** needs continuous recalibration.

---

## 10. Common Mistakes

- **Thinking TinyML trains on the MCU.** It usually only infers there.

- **Forgetting the zero point** in the integer arithmetic.

- **Accumulating in int8.** Use int32.

- **Confusing Flash and SRAM:** weights sit in Flash, activations in SRAM.

- **Placing all quantum electronics at millikelvin.** Most sits at room temperature.

- **"A quantum computer replaces the classical one."** It acts as an accelerator under classical control.

---

## 11. Exam Notes

### Checklist

- [ ] Reasons for edge inference and the pipeline.
- [ ] $r = S(q - Z)$, scale and zero-point formulas.
- [ ] MAC, Flash and SRAM budgeting.
- [ ] Quantum stack with temperatures.
- [ ] Pulse generation, readout, QEC feedback, challenges.

### Likely Questions

1. **Q: Find scale and zero point for range $[0, 6]$ in INT8.**
   **A:** $S = 6/255 = 0.02353$, $Z = -128$.

2. **Q: What does INT8 quantization save?**
   **A:** Weights take a quarter of float32 storage, and integer SIMD reduces time and energy.

3. **Q: Why is cryo-CMOS studied?**
   **A:** To move control closer to qubits and cut cabling, within a tight power budget.

4. **Q: Why must a QEC decoder be fast?**
   **A:** Syndromes arrive every cycle; a slow decoder builds a backlog while qubits decohere.

5. **Q: Name the SRAM item that dominates a TinyML runtime.**
   **A:** The tensor arena holding activations and scratch buffers.
