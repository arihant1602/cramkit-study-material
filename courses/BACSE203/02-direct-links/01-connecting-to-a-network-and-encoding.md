---
title: "Connecting to a Network and Encoding"
summary: "Covers the five core Data Link Layer issues, network adaptors and cables, modulation vs encoding, clock recovery and baseline wander, and NRZ, NRZI, Manchester, Differential Manchester, 4B/5B, and AMI/B8ZS encoding with waveforms and worked traces."
---

# Connecting to a Network and Encoding

Getting two machines to trade packets across a raw copper wire, optical fiber, or radio channel is the foundational job of **Layer 2 (Data Link Layer)** and its physical boundary. Before frames can be routed globally, a link must turn abstract binary `0`s and `1`s into clean, recoverable physical signals.

---

## 1. Plain-Language Intuition and Five Core Layer-2 Issues

- **Intuition:** Think of two people tapping Morse code across a wall with flashlights. They must agree on what flashes mean `0`/`1`, where each word starts and ends, how to catch typos, how to resend missed words, and who gets to shine first.

- **Formal scope:** Layer 2 wraps raw Layer-1 signaling inside a node-to-node link service implemented across each host's **Network Interface Card (NIC / adaptor)** and OS device driver.

Every direct link must solve **five core Layer-2 problems**:

- **1. Encoding:** Map binary `0`s and `1`s onto physical signal levels or transitions so the receiver recovers exact bits.

- **2. Framing:** Slice a continuous stream of bits into discrete, recognizable blocks called **frames**.

- **3. Error Detection (and optional Correction):** Append redundant check bits to catch or repair noise-induced bit flips.

- **4. Reliable Delivery:** Use acknowledgments (ACKs) and timeouts when a link is lossy (e.g., wireless).

- **5. Media Access Control (MAC):** Coordinate who transmits when multiple nodes share one medium (e.g., Wi-Fi or classic Ethernet).

---

## 2. Nodes, Links, NICs, and Link Classification

- **Network Adaptor (NIC):** Connects a host's internal system bus to the physical link.
  - **TX path:** Reads frames from host RAM, computes CRC, encodes bits, and drives the wire/radio.
  - **RX path:** Recovers clock, decodes bits, checks destination MAC and CRC, and raises a host interrupt via DMA.

- **Link media:**
  - **Copper wire:** Twisted pair (LANs, DSL) and coaxial cable (cable broadband).
  - **Optical fiber:** Glass strands carrying infrared light (FTTH/PON, SONET backbones).
  - **Free space (air):** Electromagnetic waves (Wi-Fi, Bluetooth, cellular 4G/5G, satellites).

- **Link roles across a network:**

| Link Role | Typical Distance | Dominant Technologies |
| --- | --- | --- |
| **Last-mile access** | $100\text{ m} - 20\text{ km}$ | DSL, G.Fast, HFC cable, PON (FTTH) |
| **LAN (building/campus)** | $1\text{ m} - 1\text{ km}$ | Ethernet (IEEE 802.3), Wi-Fi (IEEE 802.11) |
| **PAN (personal area)** | $1\text{ m} - 10\text{ m}$ | Bluetooth (IEEE 802.15.1), ZigBee |
| **Cellular (wide area)** | $100\text{ m} - 30\text{ km}$ | 4G LTE, 5G NR |
| **Core backbone** | $10\text{ km} - 10{,}000\text{ km}$ | Single-mode fiber, SONET/SDH, DWDM |

---

## 3. Modulation vs. Encoding and Wavelength

- **Modulation (lower physical step):** Varies amplitude, frequency, or phase of an analog carrier wave (or turns an optical laser on/off) to create distinguishable signal states on the medium.

- **Encoding (upper link step):** Assumes modulation gives two (or more) distinguishable levels (e.g., *High* and *Low*) and defines the exact mapping from binary data bits to sequences of those states.

- **Wavelength formula:** Electromagnetic waves travel at the medium's effective speed of light $c_{\text{medium}}$:

$$\lambda = \frac{c_{\text{medium}}}{f}$$

- **Worked wavelength checks:**
  - **Voice signal ($300\text{ Hz}$) in copper ($2.0 \times 10^8\text{ m/s}$):** $\lambda = \frac{2.0 \times 10^8}{300} \approx \mathbf{666.7\text{ km}}$.
  - **Wi-Fi ($2.4\text{ GHz}$) in air ($3.0 \times 10^8\text{ m/s}$):** $\lambda = \frac{3.0 \times 10^8}{2.4 \times 10^9} = \mathbf{12.50\text{ cm}}$.
  - **4G LTE ($700\text{ MHz}$) in air:** $\lambda = \frac{3.0 \times 10^8}{700 \times 10^6} = \mathbf{42.86\text{ cm}}$ (long range, penetrates walls).
  - **5G mmWave ($28\text{ GHz}$) in air:** $\lambda = \frac{3.0 \times 10^8}{28 \times 10^9} = \mathbf{10.71\text{ mm}}$ (tiny antennas, huge capacity, weak wall penetration).

---

## 4. Physical Challenges Encoding Must Solve

Transmitting naive voltage pulses fails quickly over real cables for three physical reasons:

- **Attenuation:** Signal amplitude shrinks over distance; receiver must distinguish weak highs from weak lows reliably.

- **Baseline Wander:**
  - Most receivers maintain a **running average** of the incoming signal voltage as their decision threshold (*baseline*).
  - A long string of identical `1`s (all high) or `0`s (all low) drags that average upward or downward toward the signal level.
  - When a normal transition finally occurs, the drifted threshold causes the receiver to misread bits.

- **Clock Drift (Loss of Synchronization):**
  - Sender and receiver clocks tick independently at slightly different crystal frequencies.
  - Receivers re-lock their sampling clock on **signal transitions** (`H -> L` or `L -> H`).
  - A long flat run with zero transitions lets the receiver's clock drift ahead or behind — turning ten `0`s into nine or eleven `0`s!

- **DC Component (DC Balance):**
  - Transformers and AC-coupled links block constant zero-frequency (DC) voltage.
  - A **DC-balanced** encoding averages equal time at High and Low, preventing energy buildup and baseline wander.

---

## 5. Line Encoding Schemes (Complete Breakdown)

All five core syllabus schemes (plus bipolar AMI/B8ZS for completeness) are detailed below.

### 5.1 NRZ (Non-Return to Zero)

- **Rule:**
  - `1` $\rightarrow$ High voltage (`+V`).
  - `0` $\rightarrow$ Low voltage (`-V` or `0`).
  - Signal does *not* return to zero between consecutive bits.

- **Strengths:**
  - Simplest possible hardware.
  - **Efficiency = $100\%$** (1 signal element per bit; bit rate $=$ baud rate).

- **Weaknesses:**
  - Long runs of `1`s **or** long runs of `0`s cause **severe baseline wander** and **clock drift**.
  - Poor DC balance.

---

### 5.2 NRZI (Non-Return to Zero Inverted)

- **Rule (differential):**
  - `1` $\rightarrow$ **Transition** (invert current level: `H -> L` or `L -> H`).
  - `0` $\rightarrow$ **Stay** at the current level (no transition).

- **Strengths:**
  - **Solves consecutive `1`s completely** (every `1` flips the wire, giving a clock edge).
  - **Efficiency = $100\%$**.
  - Immune to wire-polarity reversal (since only *changes* matter).

- **Weaknesses:**
  - Long runs of **`0`s** still stay flat — baseline wander and clock drift remain!

- **Where used:** USB (uses NRZI + bit stuffing) and as the lower stage beneath **4B/5B** (Fast Ethernet `100BASE-TX` uses 4B/5B + NRZI).

---

### 5.3 Manchester Encoding

- **Rule:** Transmits the **XOR of the NRZ data and the clock**, guaranteeing a **mid-bit transition** in every single bit period:
  - *Thomas / Peterson & Davie / G.E. Thomas convention:*
    - `0` $\rightarrow$ **Low-to-High** (`L -> H`) at mid-bit.
    - `1` $\rightarrow$ **High-to-Low** (`H -> L`) at mid-bit.
  - *IEEE 802.3 (10 Mbps Ethernet) convention:* **Opposite polarity** (`0` = `H -> L`, `1` = `L -> H`).

> [!WARNING]
> **Check Your Convention Before Drawing Waveforms:**
> `Module-2.pdf` and Peterson & Davie use `0 = Low-to-High, 1 = High-to-Low`. Classic IEEE 802.3 Ethernet defines the inverse (`1 = Low-to-High, 0 = High-to-Low`). Always write your chosen rule explicitly right above your exam waveform!

- **Strengths:**
  - **Self-clocking:** Every bit has a guaranteed mid-bit transition — zero clock drift.
  - **Zero DC component:** Every bit spends half its time High and half Low — zero baseline wander.

- **Weaknesses:**
  - Requires up to **2 transitions per bit** (doubles the required baud rate / analog bandwidth).
  - **Efficiency = $50\%$** (bit rate $= \frac{1}{2} \times$ baud rate).

- **Where used:** Classic 10 Mbps Ethernet (`10BASE-T`, `10BASE5`, `10BASE2`).

---

### 5.4 Differential Manchester Encoding

- **Rule:**
  - **Mid-bit transition:** *Always* present (strictly for clock recovery).
  - **Start-of-bit boundary encodes data:**
    - `0` $\rightarrow$ **Transition** at the start of the bit cell.
    - `1` $\rightarrow$ **No transition** at the start of the bit cell.

- **Strengths:**
  - Self-clocking and DC-balanced (like Manchester).
  - **Polarity-insensitive:** Swapping the `+` and `-` wires does *not* invert the decoded bits!

- **Weaknesses:**
  - **Efficiency = $50\%$** (same doubled baud rate as Manchester).

- **Where used:** Legacy IEEE 802.5 Token Ring LANs.

---

### 5.5 4B/5B Encoding (Paired with NRZI)

- **Design goal:** Keep clock recovery reliable *without* paying Manchester's brutal $50\%$ efficiency tax.

- **Core idea:** Insert extra *bits* (not extra mid-bit clock edges) before sending with **NRZI**:
  - Map every **4-bit data nibble** into a carefully chosen **5-bit code symbol**.
  - Since **NRZI** already guarantees a transition for every `1`, 4B/5B only has to eliminate **long runs of `0`s**.

- **Strict 4B/5B selection rule:** Every valid 5-bit data code contains:
  - **At most 1 leading `0`**, AND
  - **At most 2 trailing `0`s**.
  - **Guarantee:** Concatenating *any* two code words produces **at most $2 + 1 = 3$ consecutive `0`s** on the wire!

- **Efficiency:** 4 data bits carried in 5 signal intervals:

$$\text{Efficiency}_{\text{4B/5B}} = \frac{4}{5} \times 100\% = \mathbf{80\%}$$

*(Used in FDDI and Fast Ethernet `100BASE-FX`; `100BASE-TX` adds MLT-3 on top of 4B/5B. Modern Gigabit/10GbE use **8B/10B** [$80\%$] and **64B/66B** [$97\%$] for even higher efficiency!)*

#### Complete 4B/5B Data Code Table (All 16 Nibbles)

| 4-Bit Data | 5-Bit Code | Lead `0`s | Trail `0`s | 4-Bit Data | 5-Bit Code | Lead `0`s | Trail `0`s |
| --- | --- | --- | --- | --- | --- | --- | --- |
| `0000` | `11110` | 0 | 1 | `1000` | `10010` | 0 | 1 |
| `0001` | `01001` | 1 | 0 | `1001` | `10011` | 0 | 0 |
| `0010` | `10100` | 0 | 2 | `1010` | `10110` | 0 | 1 |
| `0011` | `10101` | 0 | 0 | `1011` | `10111` | 0 | 0 |
| `0100` | `01010` | 1 | 1 | `1100` | `11010` | 0 | 1 |
| `0101` | `01011` | 1 | 0 | `1101` | `11011` | 0 | 0 |
| `0110` | `01110` | 1 | 1 | `1110` | `11100` | 0 | 2 |
| `0111` | `01111` | 1 | 0 | `1111` | `11101` | 0 | 0 |

- **What about the remaining 16 unused 5-bit codes?** ($2^5 = 32$ total minus $16$ data codes):
  - **`11111`:** Idle line (constant transitions under NRZI).
  - **`00000`:** Dead line (no signal / link down).
  - **`00100`:** Halt line.
  - **6 control symbols:** Frame start/end delimiters (e.g., `J`, `K`, `T`, `R`, `S`).
  - **7 invalid codes:** Violate the leading/trailing `0` rule.

---

### 5.6 Brief Context: Bipolar AMI and B8ZS

- **AMI (Alternate Mark Inversion):** Three voltage levels (`+V`, `0`, `-V`).
  - `0` $\rightarrow$ `0 V` (neutral).
  - `1` $\rightarrow$ alternates between `+V` and `-V`.
  - **Benefit:** Perfect DC balance; single-bit error creates a *bipolar violation* (two consecutive same-sign pulses).
  - **Flaw:** Long runs of `0`s still lose clock sync.

- **B8ZS (Bipolar with 8-Zero Substitution):** Fixes AMI's `0`-run flaw in North American T1 lines by replacing 8 consecutive `0`s with a deliberate bipolar-violation pattern (`000VB0VB`).

---

## 6. Side-by-Side Encoding Comparison Table

| Scheme | Signal Levels | Clock Recovery | DC Balance / Baseline | Baud vs. Bit Rate | Efficiency | Typical Use |
| --- | --- | --- | --- | --- | --- | --- |
| **NRZ** | 2 | Poor (long `0`s or `1`s) | Poor | $R_s = R_b$ | $100\%$ | Inside short chip/board traces |
| **NRZI** | 2 | Fair (long `0`s fail) | Poor | $R_s = R_b$ | $100\%$ | USB, lower layer of 4B/5B |
| **Manchester** | 2 | **Excellent** (every bit) | **Excellent** | $R_s = 2 R_b$ | **$50\%$** | Legacy 10 Mbps Ethernet |
| **Diff. Manchester** | 2 | **Excellent** (every bit) | **Excellent** | $R_s = 2 R_b$ | **$50\%$** | IEEE 802.5 Token Ring |
| **4B/5B + NRZI** | 2 | **Good** (max 3 zero-run) | Good | $R_s = 1.25 R_b$ | **$80\%$** | FDDI, 100BASE-FX / TX |
| **AMI** | 3 | Fair (long `0`s fail) | **Excellent** | $R_s = R_b$ | $100\%$ *(nominal)* | Legacy T1/E1 (with B8ZS/HDB3) |

---

## 7. Worked Bit-Stream Encoding Trace (`10110010`)

Let `H` = High (`+V`), `L` = Low (`-V`), and assume the line starts at **`L`** before the first bit arrives.

*(Manchester rule used: `0 = L -> H`, `1 = H -> L`. Diff. Manchester rule used: `0 = flip at start`, `1 = stay at start`, always flip mid-bit.)*

```text
Bit index :    1     2     3     4     5     6     7     8
Data bits :    1     0     1     1     0     0     1     0

NRZ       :  +---+     +---------+           +---+
(1=H,0=L) :  |   |     |         |           |   |
          :  |   +-----+         +-----------+   +-----+
             H     L     H     H     L     L     H     L

NRZI      :  +---------+     +---------------+
(1=flip,  :  |         |     |               |
 0=stay,  : -+         +-----+               +-----------+
 start=L) :  H     H     L     H     H     H     L     L

Manch.    :  +-+   +-+ +-+   +-+   +-+   +-+ +-+   +-+
(0=L->H,  :  | |   | | | |   | |   | |   | | | |   | |
 1=H->L)  :  | +---+ +-+ +---+ +---+ +---+ +-+ +---+ +---+
             H L   L H H L   H L   L H   L H H L   L H
```

For quick verification across **all four** line encodings (including Differential Manchester):

| Bit # | Bit | NRZ | NRZI *(start L)* | Manchester *(0=LH, 1=HL)* | Diff. Manchester *(start L, 0=edge)* |
| --- | --- | --- | --- | --- | --- |
| 1 | `1` | `H` | `H` *(flip L→H)* | `H → L` | `L → H` *(no start edge)* |
| 2 | `0` | `L` | `H` *(stay)* | `L → H` | `L → H` *(start edge H→L)* |
| 3 | `1` | `H` | `L` *(flip H→L)* | `H → L` | `H → L` *(no start edge)* |
| 4 | `1` | `H` | `H` *(flip L→H)* | `H → L` | `L → H` *(no start edge)* |
| 5 | `0` | `L` | `H` *(stay)* | `L → H` | `L → H` *(start edge H→L)* |
| 6 | `0` | `L` | `H` *(stay)* | `L → H` | `L → H` *(start edge H→L)* |
| 7 | `1` | `H` | `L` *(flip H→L)* | `H → L` | `H → L` *(no start edge)* |
| 8 | `0` | `L` | `L` *(stay)* | `L → H` | `H → L` *(start edge L→H)* |

### Tracing 4B/5B + NRZI on `10110010`

- **Step 1 (Split into 4-bit nibbles):** `1011` and `0010`.

- **Step 2 (Lookup in 4B/5B table):**
  - `1011` $\rightarrow$ **`10111`**
  - `0010` $\rightarrow$ **`10100`**

- **Step 3 (Concatenate):** **`1011110100`** (10 symbols for 8 data bits $\rightarrow \frac{8}{10} = 80\%$ efficiency).
  - Longest run of consecutive `0`s = **2** (guaranteed $\le 3$ across *any* nibble boundary).

- **Step 4 (Apply NRZI, starting at `L`):**
  - `1→H`, `0→H`, `1→L`, `1→H`, `1→L`, `1→H`, `0→H`, `1→L`, `0→L`, `0→L`
  - **Result:** **`H H L H L H H L L L`** (transitions happen on 6 of 10 bit boundaries — clock stays tightly locked!).

---

## 8. Common Mistakes and Misconceptions

- **Mistake 1: Assuming NRZI fixes runs of `0`s.**
  - *Why it tricks students:* Remembering "NRZI fixes runs" without checking *which* bit triggers the flip.
  - *Fix:* In standard NRZI, `1` flips and `0` stays flat — long runs of **`0`s** still kill clock sync. That is exactly why 4B/5B restricts consecutive `0`s!

- **Mistake 2: Forgetting to specify the Manchester polarity convention.**
  - *Fix:* Peterson & Davie use `0 = L→H, 1 = H→L`, while IEEE 802.3 uses `0 = H→L, 1 = L→H`. Always state your rule explicitly.

- **Mistake 3: Calling 4B/5B "$80\%$ efficient because of mid-bit transitions."**
  - *Fix:* 4B/5B has **no** forced mid-bit transitions. Its $20\%$ overhead comes strictly from encoding **4 data bits into 5 code bits** ($\frac{4}{5} = 80\%$).

- **Mistake 4: Thinking baud rate can never be smaller than bit rate.**
  - *Fix:* For 2-level encoding, $R_b \le R_s$. For **multilevel modulation** (e.g., 16-QAM or 64-QAM), $R_b = R_s \log_2 M > R_s$.

---

## 9. Exam Notes

### Memorisation Checklist

- [ ] 5 Layer-2 issues: *encoding, framing, error detection, reliable delivery, MAC*
- [ ] Modulation (analog carrier state) vs. Encoding (bits $\to$ discrete signals)
- [ ] Baseline wander (running-average threshold shifts) + clock drift (no transitions)
- [ ] NRZ ($100\%$, fails on `0`s & `1`s) vs. NRZI ($100\%$, fails on `0`s only)
- [ ] Manchester ($50\%$, mid-bit edge, DC-balanced) vs. Diff. Manchester ($50\%$, polarity-immune)
- [ ] 4B/5B rule: **$\le 1$ leading `0`, $\le 2$ trailing `0`s** $\Rightarrow$ max **3 consecutive `0`s**; **$80\%$** efficiency with NRZI
- [ ] Unused 4B/5B codes: `11111` (idle), `00000` (dead), `00100` (halt), 6 control symbols, 7 invalid
- [ ] Wavelength: $\lambda = c_{\text{medium}} / f$

### Likely Exam Questions & Short Answers

1. **Why do long runs of identical bits corrupt NRZ reception?**
   They prevent clock transitions (causing *clock drift*, miscounting bits) and shift the receiver's running-average voltage threshold toward the repeated level (*baseline wander*).

2. **Why is Manchester encoding only $50\%$ efficient, and what does it gain in return?**
   Each bit requires two half-bit signal intervals (doubling the baud rate relative to bit rate), yielding $50\%$ efficiency. In return, it guarantees a mid-bit transition on every bit (self-clocking) and maintains zero DC average.

3. **State the 4B/5B code selection rule and explain why it pairs specifically with NRZI.**
   Every 5-bit code has at most 1 leading `0` and at most 2 trailing `0`s, bounding consecutive `0`s to at most 3 across any boundary. Because NRZI already produces transitions on every `1`, only runs of `0`s needed bounding — yielding $80\%$ efficiency.

4. **Contrast Differential Manchester with standard Manchester encoding.**
   Both have mandatory mid-bit transitions for clocking and $50\%$ efficiency. Standard Manchester encodes bits in the *direction* of the mid-bit edge; Differential Manchester encodes `0`/`1` by the presence/absence of a *start-of-bit* transition, making it immune to swapped wires.

5. **Calculate the wavelength of a $28\text{ GHz}$ 5G mmWave signal in free space.**
   $\lambda = \frac{3.0 \times 10^8\text{ m/s}}{28 \times 10^9\text{ Hz}} \approx 10.71\text{ mm}$.
