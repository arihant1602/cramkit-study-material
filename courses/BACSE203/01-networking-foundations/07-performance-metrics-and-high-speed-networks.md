---
title: "Performance Metrics and High-Speed Networks"
summary: "Covers bandwidth, throughput, goodput, nodal delay components, traffic intensity and Little's Law, jitter and packet loss, BDP, effective throughput with headers and Stop-and-Wait, optical high-speed networks, RDMA, bufferbloat, and worked numericals."
---

# Performance Metrics and High-Speed Networks

In application programming, *"first make it right, then make it fast"* is wise advice. In networking, **performance must be engineered in from the start**: a distributed database or video call is unusable if packets arrive too slowly or unpredictably. Every performance discussion rests on **two fundamental pillars**: **bandwidth** (how much data per second) and **latency** (how long a trip takes).

---

## 1. Bandwidth, Throughput, Goodput, and Bit Width

| Metric | Unit | Definition | Concrete Example |
| --- | --- | --- | --- |
| **Bandwidth (Link Capacity, $R$ or $B$)** | bps (`Mbps`, `Gbps`) | Theoretical maximum bit rate a physical link can push onto the medium | "A $100\text{ Mbps}$ Ethernet port" |
| **Throughput** | bps | Actual measured bit rate delivered end-to-end (always $\le$ bottleneck capacity); lowered by congestion, protocol overhead, queuing, and OS limits | A $100\text{ Mbps}$ broadband plan achieving $62\text{ Mbps}$ on a speed test |
| **Goodput** | bps | Application-level **useful payload** delivered per second — excludes headers, trailers, retransmissions, and duplicate packets | Raw link runs $100\text{ Mbps}$; after TCP/IP/Ethernet headers & ACKs, goodput is $\approx 92.4\text{ Mbps}$ |
| **Application Bandwidth Requirement** | bps | Rate an app needs to work acceptably: **fixed (CBR)** (constant-rate audio), **variable (VBR)** (adaptive 4K video), or **best-effort** (file download / email) | A video call needing steady $3\text{ Mbps}$ |

> [!WARNING]
> **SI Decimal vs. IEC Binary Units (Check Before Solving Exams!):**
> Networking link rates **always** use **decimal SI powers of 10**: $1\text{ kbps} = 10^3$, $1\text{ Mbps} = 10^6$, $1\text{ Gbps} = 10^9\text{ bps}$.
> File sizes in networking exams (`Module-1.pdf` / Peterson & Davie) usually use **decimal bytes** ($1\text{ MB} = 10^6\text{ B} = 8 \times 10^6\text{ bits}$), whereas OS tools sometimes report **binary IEC** ($1\text{ MiB} = 2^{20}\text{ B} = 1{,}048{,}576\text{ B}$). Always state which convention you use! Notice lowercase `b` = **bits**, uppercase `B` = **bytes** ($1\text{ B} = 8\text{ b}$).

### Physical Width (Duration) of One Bit

Every bit transmitted onto a link occupies a fixed duration in time:

$$T_{\text{bit}} = \frac{1}{\text{Bandwidth } (R)}$$

| Link Bandwidth | $1\text{ Mbps}$ | $2\text{ Mbps}$ | $10\text{ Mbps}$ | $100\text{ Mbps}$ | $500\text{ Mbps}$ | $1\text{ Gbps}$ | $10\text{ Gbps}$ | $100\text{ Gbps}$ |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| **Bit Width $T_{\text{bit}}$** | $1\ \mu\text{s}$ | $0.5\ \mu\text{s}$ | $0.1\ \mu\text{s}$ ($100\text{ ns}$) | $10\text{ ns}$ | $2\text{ ns}$ | $1\text{ ns}$ | $0.1\text{ ns}$ | $0.01\text{ ns}$ ($10\text{ ps}$) |

Higher bandwidth literally packs **narrower bit pulses** into each second!

---

## 2. Latency (Delay) and Its Four Nodal Components

**Latency** is measured strictly in units of **time** (`s`, `ms`, `μs`, `ns`) — *never* in bits per second! At any single router/node hop, a packet experiences **nodal delay**:

$$d_{\text{nodal}} = d_{\text{proc}} + d_{\text{queue}} + d_{\text{trans}} + d_{\text{prop}}$$

*(Note: `Module-1.pdf` and Peterson & Davie group the tiny $d_{\text{proc}}$ into negligible overhead, writing $\text{Latency} = \text{Propagation} + \text{Transmit} + \text{Queue}$, whereas Kurose & Ross explicitly list all four components. Mention both if asked in a theory question!)*

| Component | Formula | Physical Meaning | Depends On | Typical Magnitude |
| --- | --- | --- | --- | --- |
| **Processing Delay ($d_{\text{proc}}$)** | Fixed per node hardware | Checking header/CRC, decrementing TTL, forwarding-table lookup | Router CPU / ASIC speed | $\mu\text{s}$ or less |
| **Queuing Delay ($d_{\text{queue}}$)** | Stochastic (Section 3) | Time waiting inside an output-port buffer queue behind earlier packets | Traffic intensity $\rho$, burstiness, buffer occupancy | $0$ to tens/hundreds of $\text{ms}$ |
| **Transmission (Serialization) Delay ($d_{\text{trans}}$)** | $\dfrac{L}{R}$ | Time to push **all $L$ bits** of a packet onto the outbound wire | Packet length $L$ (bits) and link rate $R$ (bps) | $\mu\text{s}$ to $\text{ms}$ (s for huge files) |
| **Propagation Delay ($d_{\text{prop}}$)** | $\dfrac{d}{s}$ | Time for **one bit** (electromagnetic/optical wave) to traverse physical distance $d$ | Cable length $d$ (m) and wave speed $s$ (m/s) | $\text{ns}$ (LAN) to $\text{ms}$ (WAN/sat) |

### Effective Speed of Light by Medium ($s$)

| Transmission Medium | Effective Speed $s$ | Fraction of Vacuum Speed |
| --- | --- | --- |
| **Vacuum / Free Space** *(air $\approx$ same)* | $3.0 \times 10^8\text{ m/s}$ | $100\%$ |
| **Copper Cable** *(twisted pair / coax)* | $2.3 \times 10^8\text{ m/s}$ | $\approx 77\%$ |
| **Optical Fiber** *(silica glass, $n \approx 1.5$)* | $2.0 \times 10^8\text{ m/s}$ | $\approx 67\%$ |

> [!CAUTION]
> **Classic Exam Mistake:** Do **NOT** plug $3.0 \times 10^8\text{ m/s}$ into every propagation-delay problem! Always check the stated medium — optical fiber is **$33\%$ slower** than vacuum, changing a $1{,}000\text{ km}$ delay from $3.33\text{ ms}$ to **$5.00\text{ ms}$**.

### Round-Trip Time (RTT)

**Round-Trip Time ($\text{RTT}$)** is the time for a tiny probe message to travel from source to destination **and** for a reply to return:

$$\text{RTT} \approx 2 \times d_{\text{prop}} \quad \text{(when links are symmetric and } d_{\text{trans}}, d_{\text{queue}}, d_{\text{proc}} \approx 0\text{)}$$

Practically, tools like `ping` measure live RTT end-to-end (including actual queuing and asymmetric return paths).

### Multi-Hop Store-and-Forward & Pipelining

Most routers use **store-and-forward**: a router must receive the **entire** $L$-bit packet before starting to transmit its first bit onto the next hop.
- For **$N$ identical links** (with $N - 1$ intermediate routers) and **1 packet**:
  $$d_{\text{1 pkt}} = N(d_{\text{trans}} + d_{\text{prop}}) + (N - 1)(d_{\text{proc}} + d_{\text{queue}})$$
- For **$K$ pipelined packets** sent back-to-back across heterogeneous links with bottleneck rate $R_{\min}$ (assuming equal-size packets and no queuing):
  $$d_{K \text{ pkts}} = d_{\text{1 pkt}} + (K - 1)\,\frac{L}{R_{\min}}$$

Pipelining overlaps transmission on hop 1 with hop 2 and hop 3, slashing total delay dramatically compared to sending packets strictly one by one!

---

## 3. Traffic Intensity, Queuing Delay, and Little's Law

### 3.1 Traffic Intensity ($\rho$)

Let $R$ = outbound link rate (bps), $L$ = average packet size (bits), and $a$ = average packet arrival rate (packets/s). The **service rate** is $\mu = R / L$ (packets/s). Define **traffic intensity** (utilization):

$$\rho = \frac{La}{R} = \frac{a}{\mu}$$

| Regime | Behavior of Queuing Delay $d_{\text{queue}}$ |
| --- | --- |
| $\rho \approx 0$ | Arrivals are sparse; packets rarely wait; $d_{\text{queue}} \approx 0$. |
| $0 < \rho < 0.7$ | Small, manageable waits whenever random bursts briefly overlap. |
| $\rho \to 1^-$ | **Explosive non-linear blow-up!** Every tiny burst takes far longer to drain. |
| $\rho > 1$ | Average arrival rate exceeds link capacity: queue grows without bound (infinite delay for infinite buffer) or **overflows and drops packets** (finite buffer)! |

For an idealized **M/M/1 queue** (Poisson arrivals, exponential service times, 1 server):

$$W_q = d_{\text{queue}} = \frac{\rho}{\mu(1 - \rho)}, \qquad W = \frac{1}{\mu(1 - \rho)} = \frac{1}{\mu} + W_q$$

Notice the **normalized total delay** $\frac{W}{1/\mu} = \frac{1}{1 - \rho}$ plotted below as a function of $\rho \in [0, 0.95]$ — it shoots vertically toward infinity as utilization approaches $100\%$!

```plot
x: 0, 0.95
y: 0, 20
y = 1 / (1 - x)
```

*(Rule of thumb for network engineers: keep backbone link utilization below ~70–80% to preserve low queuing latency!)*

### 3.2 Little's Law ($L = \lambda W$)

**Plain-language intuition:** Imagine a coffee shop where $\lambda = 2$ customers arrive every minute and each customer spends an average of $W = 5$ minutes inside (waiting + ordering). On average, how many customers are standing inside the shop at any moment? $2 \times 5 = \mathbf{10}$ customers!

**Formal theorem (John Little, 1961):** For **any** stable queuing system in steady state (regardless of arrival distribution, service distribution, or scheduling discipline!):

$$L = \lambda W$$

- **$L$** (often written $N$ to avoid colliding with packet bit-length $L$): average number of items **in the system** (queue + in-service).
- **$\lambda$**: average effective arrival rate (items/sec) — equals departure rate in steady state.
- **$W$**: average total time an item spends in the system (seconds).

The same law holds for **just the waiting queue**: $L_q = \lambda W_q$.

---

## 4. Jitter and Packet Loss

Two additional metrics matter enormously for interactive media (VoIP, gaming, video calls):

- **Jitter (Delay Variation):** Variability in consecutive packet arrival delays.
  - Simple instantaneous definition: $J_i = |d_i - d_{i-1}|$. (RFC 3550 RTP uses a smoothed estimator: $J \leftarrow J + (|D(i-1,i)| - J)/16$.)
  - *Why it hurts:* Even if average latency is a great $40\text{ ms}$, alternating between $20\text{ ms}$ and $120\text{ ms}$ starves audio/video playback, causing choppy glitches.
  - *Fix:* Receivers add a **de-jitter (playout) buffer** holding packets briefly (e.g., 50 ms) to turn bumpy arrivals into smooth playback — trading extra fixed latency for zero stutter.
- **Packet Loss:** Fraction of sent packets that never reach the destination:
  $$\text{Packet Loss Rate} = \frac{\text{Packets Lost}}{\text{Packets Sent}} \times 100\%$$
  *Causes:* Router **buffer overflow** (congestion drops), corrupted bits failing CRC/FCS, wireless interference/fading, expired IP TTL (routing loops), or physical link failures.

---

## 5. Latency-Bound vs. Bandwidth-Bound Transfers

For a request–response download of size $S = \text{TransferSize}$ (bits) across a channel with bandwidth $B$ (bps) and round-trip time $\text{RTT}$ (assuming negligible queuing):

$$\text{TransferTime} = \text{RTT} + \frac{S}{B} = \text{RTT} + d_{\text{trans}}$$

$$\text{Effective Throughput} = \frac{S}{\text{TransferTime}} = \frac{S}{\text{RTT} + \frac{S}{B}} = B \cdot \left(\frac{d_{\text{trans}}}{\text{RTT} + d_{\text{trans}}}\right)$$

Let $x = \frac{d_{\text{trans}}}{\text{RTT}} = \frac{S}{\text{RTT} \cdot B}$ (transfer size expressed as a multiple of the pipe's RTT×B volume!). Then **normalized bandwidth efficiency** $\frac{\text{EffThroughput}}{B} = \frac{x}{1 + x}$:

```plot
x: 0, 10
y: 0, 1
y = x / (1 + x)
```

Look closely at the curve:
- **Small transfer ($x \ll 1$, Latency-Bound):** Sending a $1\text{-byte}$ ping or keystroke across a continent ($\text{RTT} = 100\text{ ms}$). Transmit time is $8\ \mu\text{s}$ at $1\text{ Mbps}$ and $0.08\ \mu\text{s}$ at $100\text{ Mbps}$ — total response time is $\approx 100\text{ ms}$ **either way**. Upgrading link speed barely helps!
- **Balanced ($x = 1$):** Transfer size equals **1 pipe volume** ($\text{RTT} \cdot B$); effective throughput is **exactly $50\%$** of raw bandwidth!
- **Large transfer ($x \gg 1$, Bandwidth-Bound):** Fetching a $25\text{ MB}$ ($200\text{ Mb}$) image over a $10\text{ Mbps}$ link takes $d_{\text{trans}} = 20\text{ s}$. Total time is $20.001\text{ s}$ at $\text{RTT} = 1\text{ ms}$ vs. $20.1\text{ s}$ at $\text{RTT} = 100\text{ ms}$ — **bandwidth completely dominates**! As $S \to \infty$, effective throughput asymptotically approaches $B$.

---

## 6. Delay–Bandwidth Product (BDP)

**Pipe analogy:** Picture a network link as a hollow water pipe:
- **Latency (Delay or RTT)** = the **length** of the pipe.
- **Bandwidth ($B$)** = the **cross-sectional area (diameter)** of the pipe.
- **Delay × Bandwidth Product (BDP)** = the **internal volume** of the pipe — the maximum number of bits that can be **"in flight"** (already sent into the wire, not yet arrived or acknowledged) at any single instant!

$$\text{BDP}_{\text{one-way}} = d_{\text{prop}} \times B \qquad \text{BDP}_{\text{RTT}} = \text{RTT} \times B$$

**Operational significance:** $\text{RTT} \times B$ tells you **how many bits a sender must keep unacknowledged in flight** (its sliding window size) to keep the pipe $100\%$ full — or equivalently, how many extra bits keep pouring out of the pipe *after* the receiver says "STOP!" before the sender reacts.

### BDP Across Real-World Networks

| Link Type | Bandwidth ($B$) | One-Way Distance | RTT | $\text{RTT} \times B$ (Bits) | Bytes in Flight | Implication |
| --- | --- | --- | --- | --- | --- | --- |
| **Wireless LAN** | $54\text{ Mbps}$ | $50\text{ m}$ (air) | $0.33\ \mu\text{s}$ | $18\text{ bits}$ | $2.25\text{ B}$ | Negligible pipe volume; tiny window suffices |
| **Cross-Country Fiber** | $10\text{ Gbps}$ | $4{,}000\text{ km}$ (fiber) | $40\text{ ms}$ | $400\text{ Mb}$ | $50.0\text{ MB}$ | Huge window required to saturate fiber |
| **Satellite *(simplified slide table)*** | $1\text{ Gbps}$ | $35{,}000\text{ km}$ | $230\text{ ms}$ | $230\text{ Mb}$ | $28.75\text{ MB}$ | Enormous pipe volume driven by distance |
| **GEO Satellite *(true bent-pipe)*** | $1\text{ Gbps}$ | $2 \times 35{,}786\text{ km}$ one-way | $477\text{ ms}$ | $477\text{ Mb}$ | $59.64\text{ MB}$ | Actual Earth→GEO→Earth→GEO→Earth minimum! |

> [!WARNING]
> **Two Course-Material Accuracy Notes (Worth Knowing!):**
> 1. **Classic Lecture Slide Arithmetic Typo:** In the `Module-1.pdf` slide computing BDP for a $45\text{ Mbps}$ link with one-way latency $50\text{ ms}$ ($\text{RTT} = 100\text{ ms}$), one-way BDP is $0.05 \times 45\text{ Mb} = \mathbf{2.25\text{ Mb}} = 281.25\text{ KB}$ ($\approx 274.66\text{ KiB}$). Using RTT ($0.10\text{ s}$), the **exact** product is $0.10 \times 45\text{ Mb} = \mathbf{4.5\text{ Mb}} = 562.5\text{ KB}$ ($\approx 549.32\text{ KiB}$) — *NOT* the `5.5 × 10⁶ bits ≈ 671 KB` typo printed on the slide!
> 2. **GEO Satellite Distance:** Textbook tables sometimes list $35{,}000\text{ km}$ as one-way distance ($\text{RTT} \approx 230\text{ ms}$). Physically, a real bent-pipe geostationary link travels *up* ($35{,}786\text{ km}$) and *down* ($35{,}786\text{ km}$) just to go **one way** ($\approx 239\text{ ms}$), so a full round-trip with reply traverses $4 \times 35{,}786 \approx 143{,}144\text{ km}$ ($\approx 477\text{ ms}$ minimum propagation RTT, often `500–600 ms` in practice!). Always follow the exact distance/delay given in an exam question.

---

## 7. Effective Throughput with Headers, ACKs, and Stop-and-Wait Preview

### 7.1 Header & ACK Overhead (Goodput Ceiling)

If each frame carries $L_{\text{payload}}$ useful bits plus $L_{\text{hdr}}$ total overhead bits (including L2/L3/L4 headers, trailer, preamble, and IFG), and a receiver returns an ACK frame of $L_{\text{ACK}}$ wire bits every $k$ data frames:

$$\text{Max Goodput} = R \cdot \frac{k \cdot L_{\text{payload}}}{k \cdot (L_{\text{payload}} + L_{\text{hdr}}) + L_{\text{ACK}}}$$

### 7.2 Stop-and-Wait Utilization (Preview of Module 2)

Suppose a sender transmits one $L$-bit frame, then **sits idle** waiting for the ACK before sending the next frame. Define $a = \frac{d_{\text{prop}}}{d_{\text{trans}}}$ (the ratio of propagation delay to frame transmission time):

$$U_{\text{Stop-and-Wait}} = \frac{d_{\text{trans}}}{d_{\text{trans}} + 2\,d_{\text{prop}} + d_{\text{trans,ACK}}} \approx \frac{1}{1 + 2a} \quad (\text{when } d_{\text{trans,ACK}} \approx 0)$$

- **Pipelining with Sliding Window ($W$ frames in flight):** Sending $W$ frames per RTT raises utilization linearly until the pipe is full:
  $$U = \min\!\left(1,\; \frac{W}{1 + 2a}\right) \implies W^* = \lceil 1 + 2a \rceil \approx \left\lceil \frac{\text{RTT} \cdot R}{L} \right\rceil + 1$$

This formula connects **Module 1's BDP** directly to **Module 2's sliding window** and **Module 4's TCP window scaling**!

---

## 8. High-Speed Networks

### 8.1 Evolution of Link Speeds — What Changes vs. What Doesn't

| Era | Typical LAN / Backbone Ethernet Standard | Bit Width $T_{\text{bit}}$ |
| --- | --- | --- |
| 1980s | $10\text{ Mbps}$ (Classic Ethernet) | $100\text{ ns}$ |
| 1995 | $100\text{ Mbps}$ (Fast Ethernet) | $10\text{ ns}$ |
| 1998–2000s | $1\text{ Gbps}$ (Gigabit Ethernet) | $1\text{ ns}$ |
| 2002–2010s | $10\text{ Gbps}$ (10GbE) | $0.1\text{ ns}$ |
| 2010–2020s | $40\text{ Gbps}$ / $100\text{ Gbps}$ | $25\text{ ps}$ / $10\text{ ps}$ |
| 2020s+ | $400\text{ Gbps}$ / $800\text{ Gbps}$ / $1.6\text{ Tbps}$ (AI clusters & core) | $2.5\text{ ps}$ / $1.25\text{ ps}$ / $0.625\text{ ps}$ |

**What changes:** Bandwidth has grown by **over $100{,}000\times$**!
**What does NOT change:** The **speed of light is fixed by physics!** A transcontinental fiber RTT stays stubbornly around $40\text{–}100\text{ ms}$ regardless of whether the link is $1\text{ Mbps}$ or $100\text{ Gbps}$.

### 8.2 Why Latency Dominates Protocol Design at High Speeds

Compare transferring a **$1\text{ MB}$ ($8\text{ Mb}$) file** across two networks that both share $\text{RTT} = 100\text{ ms}$:

| Metric | $1\text{ Mbps}$ Link ($\text{RTT} = 100\text{ ms}$) | $1\text{ Gbps}$ Link ($\text{RTT} = 100\text{ ms}$) |
| --- | --- | --- |
| **$\text{RTT} \times B$ (Pipe Volume)** | $100\text{ kb} = 12.5\text{ KB}$ | $100\text{ Mb} = \mathbf{12.5\text{ MB}}$ |
| **Transmit Time $d_{\text{trans}}$** | $8.0\text{ s} = \mathbf{80\text{ RTTs}}$ | $8.0\text{ ms} = \mathbf{0.08\text{ RTT}}$ ($\frac{1}{12.5}\text{ RTT}$) |
| **Fraction of File per RTT** | $1.25\%$ per RTT | Entire file fits **12.5 times** inside 1 RTT! |
| **Mental Model** | Behaves like a **continuous stream** | Behaves like a **single packet** |
| **Total Time & Eff. Throughput** | $8.1\text{ s}$ ($0.99\text{ Mbps}$) | $108\text{ ms}$ (**$74.07\text{ Mbps}$**, only $7.4\%$ of 1 Gbps!) |

> [!IMPORTANT]
> **The Relative Penalty Shift:** Going from `100 RTTs` to `101 RTTs` slows a transfer by only **$1\%$**. Going from `1 RTT` to `2 RTTs` **doubles total transfer time ($100\%$ penalty)**! That is why modern high-speed protocols (TLS 1.3 `0-RTT`/`1-RTT`, HTTP/3 + QUIC, TCP Fast Open) obsess over eliminating extra round trips!

### 8.3 Long Fat Networks (LFNs)

Networks with a massive $\text{RTT} \times B$ product are called **Long Fat Networks (LFNs)** (RFC 1323 / RFC 7323), playfully nicknamed **"elephants"** because of the huge volume of data inside the pipe. Traditional 16-bit TCP receive windows cap in-flight data at $65{,}535\text{ B}$ — starving a `100 Gbps, 50 ms` fiber to just **$10.5\text{ Mbps}$** ($0.01\%$ utilization)! Modern solutions include:
- **TCP Window Scaling (RFC 7323):** Shifts the 16-bit window up to $14$ bits ($65{,}535 \times 2^{14} \approx 1.07\text{ GB}$ in flight!).
- **PAWS** (Protection Against Wrapped Sequence Numbers) & **Timestamps**: prevents old 32-bit TCP sequence numbers from wrapping and confusing new data at multi-Gbps speeds.
- **SACK** (Selective Acknowledgments) and modern congestion control (**CUBIC**, **BBR**).

### 8.4 Optical Networking: SONET/SDH and WDM/DWDM

To carry Tbps across countries and oceans, telecom backbones rely on standardized optical layers:

- **SONET / SDH** (*Synchronous Optical Network* [North America] / *Synchronous Digital Hierarchy* [ITU-T global]): Synchronous TDM optical framing standards designed for ultra-reliable voice/data transport with dual-ring $<50\text{ ms}$ automatic failover:

| SONET (Optical / Electrical) | SDH Equivalent | Line Rate |
| --- | --- | --- |
| OC-1 / STS-1 | — | $51.84\text{ Mbps}$ |
| OC-3 / STS-3 | STM-1 | $155.52\text{ Mbps}$ |
| OC-12 / STS-12 | STM-4 | $622.08\text{ Mbps}$ |
| OC-48 / STS-48 | STM-16 | $2.488\text{ Gbps}$ |
| OC-192 / STS-192 | STM-64 | $9.953\text{ Gbps}$ |
| OC-768 / STS-768 | STM-256 | $39.813\text{ Gbps}$ |

- **WDM & DWDM (Wavelength-Division Multiplexing / Dense WDM):** Sends **many distinct laser wavelengths ("colors")** down a *single* single-mode optical fiber simultaneously in the low-loss `1550 nm` C-band (like FDM for light!). Modern **DWDM** packs dozens to over 100 tightly spaced channels (e.g., 50 GHz spacing), each running `100–800 Gbps`, delivering **tens of Tbps per single glass fiber**! Optical amplifiers (**EDFAs** — Erbium-Doped Fiber Amplifiers) boost all colors simultaneously *entirely in the optical domain* without converting back to electricity.

### 8.5 Modern High-Speed Datacenter Concepts: Offloading, RDMA, and Bufferbloat

1. **Hardware Offloading (TSO/GSO, LRO/GRO, SmartNICs/DPUs):** At $100\text{ Gbps}$, full-sized 1,500 B packets arrive every **$120\text{ ns}$** (and minimum 64 B frames every **$6.72\text{ ns}$** on-wire!). NICs offload checksums, TCP segmentation (**TSO**), receive coalescing (**LRO**), and TLS encryption directly onto silicon ASICs.
2. **RDMA (Remote Direct Memory Access):** Lets one server's application read/write directly into another server's RAM **bypassing the OS kernel and CPU** (*zero-copy, kernel-bypass*), slashing tail latency from tens of microseconds down to **$1\text{–}3\ \mu\text{s}$**! Technologies: **InfiniBand**, **RoCEv2** (RDMA over Converged Ethernet), **iWARP** (over TCP).
3. **Bufferbloat:** When routers/modems deploy *excessively large*, unmanaged packet buffers, TCP keeps filling those giant buffers until they stay permanently full during bulk uploads — silently turning a snappy $20\text{ ms}$ connection into a sluggish **$500\text{ ms}\text{–}2\text{ s}$** lag spike! Fixed by **Active Queue Management (AQM)** algorithms (**CoDel**, **FQ-CoDel**, **PIE**) that keep standing queues tiny by dropping/marking packets early before buffers bloat.

---

## 9. Fully Worked Numericals (8 Complete Problems)

### Numerical 1: Complete Dataset vs. 1-Byte Control Message Analysis

**Problem:** A client requests a **$2\text{ MB}$** ($2 \times 10^6\text{ B}$) research dataset and also sends a **$1\text{-byte}$** control ACK over a **$4{,}000\text{ km}$** optical fiber link ($c_{\text{fiber}} = 2.0 \times 10^8\text{ m/s}$) running at **$500\text{ Mbps}$** with zero queuing delay. Find:
1. Temporal width of one bit,
2. One-way propagation delay and RTT,
3. $\text{RTT} \times B$ product in bits, MB, and MiB,
4. Transmit time, total transfer time, and effective throughput for the $2\text{ MB}$ dataset,
5. Response time for the $1\text{-byte}$ control message, and why effective throughput differs from $500\text{ Mbps}$.

**Solution:**
1. **Bit width:**
   $$T_{\text{bit}} = \frac{1}{500 \times 10^6\text{ bps}} = 2 \times 10^{-9}\text{ s} = \mathbf{2\text{ ns}}$$
2. **Propagation delay & RTT:**
   $$d_{\text{prop}} = \frac{4{,}000 \times 10^3\text{ m}}{2.0 \times 10^8\text{ m/s}} = 0.02\text{ s} = \mathbf{20\text{ ms}}, \qquad \text{RTT} = 2 \times 20\text{ ms} = \mathbf{40\text{ ms}}$$
3. **$\text{RTT} \times B$ product:**
   - Bits: $0.04\text{ s} \times 500 \times 10^6\text{ bps} = \mathbf{20 \times 10^6\text{ bits} = 20\text{ Mb}}$.
   - Decimal MB: $\frac{20 \times 10^6}{8 \times 10^6} = \mathbf{2.5\text{ MB}}$.
   - Binary MiB: $\frac{20 \times 10^6}{8 \times 1024^2} \approx \mathbf{2.384\text{ MiB}}$.
4. **$2\text{ MB}$ dataset ($S = 2 \times 10^6 \times 8 = 16 \times 10^6\text{ bits}$):**
   - Transmit time: $d_{\text{trans}} = \frac{16 \times 10^6}{500 \times 10^6} = 0.032\text{ s} = \mathbf{32\text{ ms}}$.
   - Total transfer time: $40\text{ ms} + 32\text{ ms} = \mathbf{72\text{ ms} = 0.072\text{ s}}$.
   - Effective throughput: $\frac{16 \times 10^6\text{ bits}}{0.072\text{ s}} = \mathbf{222.22\text{ Mbps}}$ ($44.44\%$ of raw bandwidth!).
   - *Why lower than $500\text{ Mbps}$?* Because $\text{EffTP} = B \cdot \frac{d_{\text{trans}}}{\text{RTT} + d_{\text{trans}}} = 500 \times \frac{32}{72} = 222.22\text{ Mbps}$: the dataset ($2\text{ MB}$) is smaller than one pipe volume ($2.5\text{ MB}$), so the fixed $40\text{ ms}$ RTT consumes $55.6\%$ of the transaction time!
5. **$1\text{-byte}$ ($8\text{-bit}$) control message:**
   $$d_{\text{trans,1B}} = \frac{8}{500 \times 10^6} = 16\text{ ns} = 0.000016\text{ ms}$$
   $$\text{ResponseTime}_{1\text{B}} = 40\text{ ms} + 0.000016\text{ ms} \approx \mathbf{40.00\text{ ms}} \quad (\text{purely latency-bound!})$$

### Numerical 2: $500\text{ KB}$ Web Page on a $500\text{ Mbps}$ Link

**Problem:** Fetch a $500\text{ KB}$ ($500 \times 10^3\text{ B}$) web page over a $500\text{ Mbps}$ link with $\text{RTT} = 60\text{ ms}$. Find TransferTime and effective throughput.

**Solution:**
- $S = 500 \times 10^3 \times 8 = 4 \times 10^6\text{ bits} = 4\text{ Mb}$.
- $d_{\text{trans}} = \frac{4 \times 10^6}{500 \times 10^6} = \mathbf{8\text{ ms}}$.
- $\text{TransferTime} = 60\text{ ms} + 8\text{ ms} = \mathbf{68\text{ ms}}$.
- $\text{EffThroughput} = \frac{4 \times 10^6}{0.068} = \mathbf{58.82\text{ Mbps}}$ — only **$11.76\%$** of the $500\text{ Mbps}$ link!

### Numerical 3: Satellite Link Delay–Bandwidth Product

**Problem:** A satellite link has a one-way propagation delay of $270\text{ ms}$ and bandwidth $2\text{ Mbps}$. Compute the $\text{RTT} \times B$ product in bits, decimal KB, and binary KiB, and state how many bits the sender must transmit before pausing to keep the pipe full.

**Solution:**
- $\text{RTT} = 2 \times 270\text{ ms} = 540\text{ ms} = 0.54\text{ s}$.
- $\text{RTT} \times B = 0.54 \times 2 \times 10^6 = \mathbf{1{,}080{,}000\text{ bits} = 1{,}080\text{ kb}}$.
- Decimal KB: $\frac{1{,}080{,}000}{8 \times 1{,}000} = \mathbf{135.0\text{ KB}}$ (binary KiB: $\frac{1{,}080{,}000}{8 \times 1{,}024} = \mathbf{131.84\text{ KiB}}$).
- To keep the satellite pipe $100\%$ busy, the sender must keep **$1{,}080{,}000\text{ bits}$ ($135\text{ KB}$)** in flight before waiting for an ACK!

### Numerical 4: Multi-Hop Store-and-Forward & Pipelining

**Problem:** Host A connects to Host B through **2 intermediate routers** (3 fiber links, each $1{,}000\text{ km}$ long, $R = 10\text{ Mbps}$, $c_{\text{fiber}} = 2.0 \times 10^8\text{ m/s}$). Each router takes $d_{\text{proc}} = 0.5\text{ ms}$; queuing is zero. Packet size $L = 1{,}000\text{ B}$ ($8{,}000\text{ bits}$). Find the total delay for (a) **1 packet**, (b) **5 pipelined packets**, and (c) contrast with 5 unpipelined packets.

**Solution:**
- Per-link $d_{\text{trans}} = \frac{8{,}000}{10 \times 10^6} = \mathbf{0.8\text{ ms}}$.
- Per-link $d_{\text{prop}} = \frac{1{,}000 \times 10^3}{2.0 \times 10^8} = \mathbf{5.0\text{ ms}}$.
- **(a) 1 packet:** 3 transmissions + 3 propagations + 2 router processings:
  $$d_{\text{1 pkt}} = 3(0.8 + 5.0) + 2(0.5) = 17.4 + 1.0 = \mathbf{18.4\text{ ms}}$$
- **(b) 5 pipelined packets:** Packet 1 arrives at $18.4\text{ ms}$; packets 2, 3, 4, 5 follow spaced by $d_{\text{trans}} = 0.8\text{ ms}$:
  $$d_{\text{5 pkts}} = 18.4 + 4(0.8) = \mathbf{21.6\text{ ms}}$$
- **(c) Unpipelined (wait for arrival before sending next):** $5 \times 18.4 = \mathbf{92.0\text{ ms}}$ — pipelining makes the transfer **$4.26\times$ faster**!

### Numerical 5: Traffic Intensity, M/M/1 Queuing Delay & Little's Law

**Problem:** An outbound $10\text{ Mbps}$ router interface serves exponentially sized packets averaging $L = 1{,}000\text{ B}$ ($8{,}000\text{ bits}$). Compute mean queuing delay ($W_q$), total time ($W$), and average packets in queue ($L_q$) and in system ($N$) for $\rho = 0.50$, $0.80$, and $0.95$.

**Solution:**
Service rate $\mu = \frac{R}{L} = \frac{10 \times 10^6}{8{,}000} = 1{,}250\text{ pkt/s}$ (mean service time $1/\mu = 0.8\text{ ms}$).

| Utilization ($\rho$) | Arrival Rate $\lambda = \rho \mu$ | Wait in Queue $W_q = \frac{\rho}{\mu(1-\rho)}$ | Total Delay $W = \frac{1}{\mu(1-\rho)}$ | Avg. in Queue $L_q = \lambda W_q$ | Avg. in System $N = \lambda W$ |
| --- | --- | --- | --- | --- | --- |
| $0.50$ | $625.0\text{ pkt/s}$ | $0.80\text{ ms}$ | $1.60\text{ ms}$ | $0.50\text{ pkts}$ | $1.00\text{ pkts}$ |
| $0.80$ | $1{,}000.0\text{ pkt/s}$ | $3.20\text{ ms}$ | $4.00\text{ ms}$ | $3.20\text{ pkts}$ | $4.00\text{ pkts}$ |
| $0.95$ | $1{,}187.5\text{ pkt/s}$ | **$15.20\text{ ms}$** | **$16.00\text{ ms}$** | **$18.05\text{ pkts}$** | **$19.00\text{ pkts}$** |

Notice moving $\rho$ from $0.80$ to $0.95$ (only $+18.75\%$ more traffic!) multiplies queuing delay by **$4.75\times$** and queue occupancy by **$5.64\times$**! Notice Little's Law matches every row identically ($N = \frac{\rho}{1-\rho} = \lambda W$).

### Numerical 6: Stop-and-Wait Collapse on a High-Speed Fiber

**Problem:** A sender uses Stop-and-Wait with $1{,}500\text{ B}$ frames ($12{,}000\text{ bits}$) on a **$10\text{ Gbps}$**, $4{,}000\text{ km}$ cross-country fiber ($\text{RTT} = 40\text{ ms}$, $d_{\text{prop}} = 20\text{ ms}$). Ignore ACK transmit time. Find utilization, achieved throughput, and the minimum sliding window $W^*$ to achieve $100\%$ utilization.

**Solution:**
1. $d_{\text{trans}} = \frac{12{,}000}{10 \times 10^9} = 1.2\ \mu\text{s} = 0.0012\text{ ms}$.
2. $a = \frac{d_{\text{prop}}}{d_{\text{trans}}} = \frac{20}{0.0012} = 16{,}666.\overline{6}$.
3. Stop-and-Wait utilization:
   $$U = \frac{1}{1 + 2a} = \frac{1}{33{,}334.\overline{3}} \approx \mathbf{0.00300\%}$$
   Achieved rate: $0.00003 \times 10\text{ Gbps} = \mathbf{300\text{ kbps}}$ — wasting $99.997\%$ of a 10 Gbps fiber!
4. Minimum pipelined window:
   $$W^* = \lceil 1 + 2a \rceil = \mathbf{33{,}335\text{ frames}} \quad (\approx 50.00\text{ MB in flight!})$$

### Numerical 7: Goodput with Headers and Delayed ACKs

**Problem:** A $100\text{ Mbps}$ Ethernet link transfers full TCP segments (`1,460 B` payload, `1,538 B` on-wire including IP/TCP/Eth/FCS/preamble/IFG). The receiver sends one delayed ACK (`64 B` min frame + `20 B` wire overhead = `84 B` on-wire) for every **2 data frames**. Compute maximum goodput (ignoring propagation wait).

**Solution:**
- Useful payload per cycle (2 frames): $2 \times 1{,}460 = 2{,}920\text{ B}$.
- Total wire bytes per cycle (sharing link half-duplex conservatively, or counting total bits across link): $2 \times 1{,}538 + 84 = 3{,}160\text{ B}$.
- Efficiency $= \frac{2{,}920}{3{,}160} = \mathbf{92.41\%} \implies \text{Max Goodput} = \mathbf{92.41\text{ Mbps}}$.

### Numerical 8: TCP 16-Bit Window Bottleneck on a 100 Gbps LFN

**Problem:** A $100\text{ Gbps}$ backbone has $\text{RTT} = 50\text{ ms}$.
1. Compute its BDP in bits and MB.
2. What is the maximum throughput achievable with a classic unscaled 16-bit TCP window ($65{,}535\text{ B}$)?
3. What minimum RFC 7323 window scale shift count $s$ (multiplying window by $2^s$) is needed to saturate the link?

**Solution:**
1. $\text{BDP} = 0.050\text{ s} \times 100 \times 10^9\text{ bps} = \mathbf{5.0\text{ Gb}} = \frac{5 \times 10^9}{8 \times 10^6} = \mathbf{625\text{ MB}}$.
2. Max throughput without scaling:
   $$\frac{65{,}535 \times 8\text{ bits}}{0.050\text{ s}} = \mathbf{10.49\text{ Mbps}} \quad (\text{only } 0.0105\%\text{ of } 100\text{ Gbps!})$$
3. Required multiplier: $\frac{625 \times 10^6}{65{,}535} \approx 9{,}536.9 \implies s = \lceil \log_2(9{,}536.9) \rceil = \mathbf{14}$ ($2^{14} = 16{,}384$, giving max window $65{,}535 \times 16{,}384 = 1.074\text{ GB} = 1.000\text{ GiB}$ — the exact maximum shift allowed by RFC 7323!).

---

## 10. Common Mistakes and Misconceptions

1. **"Confusing transmission delay ($L/R$) with propagation delay ($d/s$)."**
   - *Fix:* Transmission delay is *"how long it takes the **whole train** to leave the station"* ($L/R$); propagation delay is *"how long the **engine** takes to travel down the track to the next city"* ($d/s$).
2. **"Buying a 1 Gbps ISP plan will slash my gaming ping from 80 ms to 8 ms."**
   - *Fix:* Ping is **latency** (dominated by propagation distance + routing + queuing), not bandwidth! For tiny 20–100 B game packets, upgrading bandwidth leaves propagation delay completely unchanged.
3. **"Forgetting to multiply bytes by 8 when dividing by bps."**
   - *Fix:* Always convert `MB -> Mb` ($\times 8$) before dividing by `Mbps`!
4. **"Plugging $3 \times 10^8\text{ m/s}$ into fiber or copper problems."**
   - *Fix:* Fiber $= 2.0 \times 10^8\text{ m/s}$, copper $= 2.3 \times 10^8\text{ m/s}$, vacuum/air $= 3.0 \times 10^8\text{ m/s}$.
5. **"Assuming doubling buffer size always improves network performance."**
   - *Fix:* Oversized unmanaged buffers cause **bufferbloat** — skyrocketing queuing latency under load without increasing throughput.

---

## 11. Exam Notes

### Memorisation Checklist

- [ ] Bandwidth (theoretical capacity) vs. Throughput (measured) vs. Goodput (useful app payload)
- [ ] Bit width $T_{\text{bit}} = 1/R$ ($1\text{ Mbps} \to 1\ \mu\text{s}$; $1\text{ Gbps} \to 1\text{ ns}$; $100\text{ Gbps} \to 10\text{ ps}$)
- [ ] Nodal delay: $d_{\text{nodal}} = d_{\text{proc}} + d_{\text{queue}} + d_{\text{trans}} + d_{\text{prop}}$; $d_{\text{trans}} = L/R$; $d_{\text{prop}} = d/s$
- [ ] Speed of light: vacuum $3.0 \times 10^8$, copper $2.3 \times 10^8$, fiber $2.0 \times 10^8\text{ m/s}$
- [ ] Traffic intensity $\rho = La/R$; M/M/1: $W_q = \frac{\rho}{\mu(1-\rho)}$, $W = \frac{1}{\mu(1-\rho)}$; **Little's Law:** $L = \lambda W$
- [ ] Total transfer time $= \text{RTT} + S/B$; EffThroughput $= \frac{S}{\text{RTT} + S/B}$
- [ ] Delay–Bandwidth Product: $\text{BDP} = \text{RTT} \times B$ (pipe volume = bits in flight)
- [ ] Stop-and-Wait $U = \frac{1}{1+2a}$ ($a = d_{\text{prop}}/d_{\text{trans}}$); Window $W^* = \lceil 1 + 2a \rceil$
- [ ] High-speed shift: $B$ scales endlessly, $c$ is fixed → minimize RTTs; $1\text{ MB}$ = stream at 1 Mbps (80 RTTs) vs. 1 packet at 1 Gbps ($\frac{1}{12.5}$ RTT)
- [ ] SONET/SDH (OC-3/STM-1 $155.52\text{ Mbps}$, OC-192 $9.953\text{ Gbps}$), DWDM (many wavelengths per fiber + EDFA), RDMA (kernel-bypass, zero-copy), Bufferbloat (fixed by CoDel/FQ-CoDel)

### Likely Exam Questions & Short Answers

1. **Distinguish between bandwidth, throughput, and goodput.**
   *Bandwidth* is the theoretical maximum transmission rate of a link (bps); *throughput* is the actual total bit rate achieved in practice; *goodput* is the rate of *useful application payload* delivered (excluding headers, retransmissions, and duplicates).
2. **Explain the difference between transmission delay and propagation delay with formulas.**
   *Transmission delay* ($L/R$) is the time to push all $L$ bits of a packet onto the link at rate $R$. *Propagation delay* ($d/s$) is the time for one bit's signal to travel distance $d$ through a medium at speed $s$.
3. **Why does upgrading from 100 Mbps to 1 Gbps barely help a 1-byte ping or small keystroke across a continent?**
   Such transfers are *latency-bound*: transmit delay drops from $0.08\ \mu\text{s}$ to $0.008\ \mu\text{s}$, while the speed-of-light propagation RTT ($\approx 40\text{–}100\text{ ms}$) stays completely unchanged and dominates total response time.
4. **What does the Delay × Bandwidth Product physically represent, and why is it critical for satellite/fiber links?**
   Using the pipe analogy, $\text{RTT} \times B$ is the volume of bits "in flight" inside the channel. A sender must maintain at least this many unacknowledged bits in its window to keep the link fully utilized without idling.
5. **State Little's Law and identify each term.**
   $L = \lambda W$: the average number of items in a stable queuing system ($L$) equals the average arrival rate ($\lambda$) multiplied by the average time each item spends in the system ($W$), valid for any arrival/service distribution.
6. **Why does queuing delay explode as traffic intensity $\rho = La/R$ approaches $1$?**
   Because random packet bursts temporarily push instantaneous arrivals above service capacity, leaving queues with almost zero spare headroom ($\mu - a \to 0$) to drain; in M/M/1, delay scales as $\frac{1}{1-\rho} \to \infty$.
7. **Why does a 1 MB file behave like a "stream" on a 1 Mbps link but like a "packet" on a 1 Gbps link (both at 100 ms RTT)?**
   At $1\text{ Mbps}$, transmitting $1\text{ MB}$ ($8\text{ Mb}$) takes $8\text{ s} = 80\text{ RTTs}$ ($1.25\%$ per RTT — continuous stream). At $1\text{ Gbps}$ ($\text{BDP} = 12.5\text{ MB}$), it transmits in $8\text{ ms} = \frac{1}{12.5}\text{ RTT}$ — a small fraction of a single round trip.
8. **Explain DWDM and bufferbloat in one sentence each.**
   *DWDM* transmits dozens to hundreds of distinct laser wavelengths simultaneously over a single optical fiber to achieve multi-Tbps capacity; *bufferbloat* is excessive latency caused by oversized, unmanaged router/modem queues staying full under load (mitigated by AQM such as FQ-CoDel).
