---
title: "Access and Cellular Networks"
summary: "Covers last-mile access networks (dial-up, DSL/ADSL, cable HFC/DOCSIS, FTTH PON/AON with G-PON vs XGS-PON), cellular geometry and frequency reuse N = i^2 + ij + j^2 with worked numericals, RAN/EPC/handoff, 1G to 5G evolution, CBRS, LTE OFDMA PRBs, and 5G waveforms."
---

# Access and Cellular Networks

Once frames leave your home router or smartphone, they must cross the **"last mile"** from your building or street corner to an ISP's Central Office or Head End. Wired homes rely on **access networks** (historically DSL and cable, increasingly **FTTH/PON**), while mobile users rely on **cellular networks** (**4G LTE → 5G NR**).

---

## 1. Wired Last-Mile Access Networks

| Technology | Physical Medium | Shared vs. Dedicated | Typical Speed (Down / Up) | Key Architecture Notes |
| --- | --- | --- | --- | --- |
| **Dial-up** *(legacy)* | Copper PSTN phone line | Dedicated circuit | $\le 56\text{ kbps}$ | Occupies voice band; cannot browse & call together |
| **DSL / ADSL** | Copper phone twisted pair | Dedicated to DSLAM | $10\text{–}100\text{ Mbps}$ / $1\text{–}20\text{ Mbps}$ | FDM splits voice ($<4\text{ kHz}$) from data; distance-limited |
| **G.Fast** | Short copper runs (apartments) | Dedicated short loop | Up to $1\text{ Gbps}$ ($<250\text{ m}$) | Reuses existing indoor copper wiring |
| **Cable (HFC / DOCSIS)** | Fiber to node + Coax to homes | **Shared** coax tree | $100\text{ Mbps} - 1\text{+ Gbps}$ / $20\text{–}100\text{+ Mbps}$ | Head end CMTS coordinates upstream FDM/TDMA/OFDMA |
| **FTTH — AON** *(Active Optical)* | Dedicated fiber per home | Dedicated (powered switch) | $1\text{–}10\text{ Gbps}$ symmetric | Higher power & fiber count per subscriber |
| **FTTH — PON** *(Passive Optical)* | Shared glass tree + splitters | **Shared** (up to 1,024 homes) | $2.5\text{–}10\text{ Gbps}$ shared | Unpowered splitters; dominant modern FTTH |

---

## 2. Passive Optical Networks (PON) Deep Dive

```mermaid
flowchart LR
    BNG["BNG (IP Gateway & Billing)"] --- AGG["Agg Switch"]
    AGG --- OLT["OLT (Central Office)"]
    OLT ---|"Single Feeder Fiber"| SP["Passive Optical Splitter (Unpowered)"]
    SP --> ONU1["ONU 1 (Home A, 2 km)"]
    SP --> ONU2["ONU 2 (Home B, 10 km)"]
    SP --> ONU3["ONU 3 (Home C, 20 km)"]
```

- **Key components:**
  - **OLT (Optical Line Terminal):** Inside the ISP Central Office; sends downstream frames and schedules upstream grants.
  - **Passive Optical Splitters:** Unpowered optical prisms dividing/combining light — **no power, no buffering, no frame parsing** (similar to a classic Ethernet hub!).
  - **ONU (Optical Network Unit):** At the customer's home/office; converts optical pulses to Ethernet/Wi-Fi.
  - **Aggregation Switch & BNG (Broadband Network Gateway):** Combines many OLTs, meters usage for billing, and connects into the IP backbone.

- **Two independent wavelengths solve duplex:**
  - **Downstream (`OLT -> ONUs`):** Optically **broadcast** to *every* ONU on the tree. Each ONU keeps frames matching its ID and drops the rest — **downstream encryption** stops neighbors from eavesdropping!
  - **Upstream (`ONUs -> OLT`):** Homes sit at different distances ($2\text{–}20\text{ km}$), so random bursts would collide at the splitter! Instead, the OLT runs **grant-based TDM**, assigning each ONU exact start times and burst durations (enabling fair sharing or QoS tiers).

- **PON standards:**
  - **G-PON (ITU-T G.984):** Standard rate is **`2.488 Gbps` downstream / `1.244 Gbps` upstream** *(note: see warning below)*.
  - **XGS-PON (ITU-T G.9807.1):** **`10 Gbps` symmetric** (next-generation residential and enterprise FTTH).

> [!WARNING]
> **Slide Rate Note:** `Module-2.pdf` and Peterson & Davie casually cite G-PON as **`2.25 Gbps`** (approximate effective payload rate after overhead), whereas the official ITU-T G.984 physical line rate is **`2.488 Gbps` downstream / `1.244 Gbps` upstream**. Know both numbers!

---

## 3. Cellular Network Geometry and Frequency Reuse

Because radio spectrum is scarce and expensive, cellular operators carve a city into **cells** (modeled mathematically as regular **hexagons** — best tessellating shape approximating a circle with no gaps or overlaps) and **reuse the same frequencies** in distant cells!

### 3.1 Cluster Size / Frequency Reuse Factor ($N$)

Group $N$ neighboring cells using *disjoint* frequency sets into one **cluster** (no frequency repeats inside a cluster). Only specific integers produce seamless hexagonal tiling:

$$N = i^2 + i j + j^2 \qquad (i, j \ge 0 \text{ integers})$$

- Valid cluster sizes: $N = 1, 3, 4, 7, 9, 12, 13, 16, \dotsc$ (classic GSM uses **$N = 7$** or **$N = 4$**; LTE/5G often uses **$N = 1$** via OFDM scheduling!).

- **Co-channel reuse ratio ($Q$):** Let $R$ = cell radius and $D$ = distance between centers of nearest co-channel cells (same frequency):

$$Q = \frac{D}{R} = \sqrt{3N}$$

- **Co-channel interference (SIR approximation):** Assuming 6 equidistant first-tier interfering co-channel cells and path-loss exponent $\gamma$ (typically $\gamma = 4$ in urban areas):

$$\frac{S}{I} \approx \frac{(D/R)^\gamma}{6} = \frac{(\sqrt{3N})^\gamma}{6}$$

| Shift $(i, j)$ | Cluster Size $N$ | Reuse Ratio $D/R = \sqrt{3N}$ | Approx. SIR ($\gamma = 4$) | Trade-Off |
| --- | --- | --- | --- | --- |
| $(1, 0)$ | **$1$** | $1.732$ | $1.76\text{ dB}$ | Max capacity (needs interference coordination) |
| $(1, 1)$ | **$3$** | $3.000$ | $11.30\text{ dB}$ | Tight reuse |
| $(2, 0)$ | **$4$** | $3.464$ | $13.80\text{ dB}$ | Good urban balance |
| $(2, 1)$ | **$7$** | **$4.583$** | **$18.66\text{ dB}$** | Classic cellular standard ($>18\text{ dB}$!) |
| $(3, 0)$ | **$9$** | $5.196$ | $20.85\text{ dB}$ | Low interference, fewer channels/cell |
| $(2, 2)$ | **$12$** | $6.000$ | $23.34\text{ dB}$ | Very clean signal, lowest per-cell capacity |

### 3.2 Worked Frequency-Reuse Numerical

**Problem:** A carrier owns $30\text{ MHz}$ of total spectrum. Each full-duplex voice channel uses two $25\text{ kHz}$ bands ($50\text{ kHz}$ total per duplex channel).
1. Find total available duplex channels.
2. Compare channels per cell for $N = 4$ vs. $N = 7$.
3. Which cluster size meets a minimum SIR requirement of $18\text{ dB}$ ($\gamma = 4$)?

**Solution:**
- **1. Total channels:** $\frac{30 \times 10^6\text{ Hz}}{50 \times 10^3\text{ Hz}} = \mathbf{600\text{ duplex channels}}$.
- **2. Channels per cell:**
  - $N = 4$: $600 / 4 = \mathbf{150\text{ channels/cell}}$.
  - $N = 7$: $\lfloor 600 / 7 \rfloor = \mathbf{85\text{ channels/cell}}$ (5 spare channels left over).
- **3. SIR check ($\gamma = 4$):**
  - $N = 4$: $Q = \sqrt{12} = 3.464 \implies \text{SIR} = \frac{12^2}{6} = 24 \implies 10\log_{10}(24) = \mathbf{13.80\text{ dB}}$ (fails $< 18\text{ dB}$!).
  - $N = 7$: $Q = \sqrt{21} = 4.583 \implies \text{SIR} = \frac{21^2}{6} = 73.5 \implies 10\log_{10}(73.5) = \mathbf{18.66\text{ dB}}$ (**passes** $\ge 18\text{ dB}$!).

---

## 4. Cellular Architecture, Handoff, and Roaming

```mermaid
flowchart LR
    UE["UE (Smartphone)"] <-->|"Radio (RAN)"| ENB["Base Station (eNodeB / gNodeB)"]
    ENB ---|"User Data"| SGW["S-GW / P-GW (EPC Core)"]
    SGW --- NET["Internet"]
    ENB ---|"Control / Handoff"| MME["MME (Mobility Mgmt)"]
    MME --- HSS["HSS (Subscriber DB)"]
```

- **Key LTE / 5G components:**
  - **UE (User Equipment):** Smartphone, tablet, cellular modem.
  - **Base Station (BBU / Tower):** **eNodeB (eNB)** in 4G LTE; **gNodeB (gNB)** in 5G NR (often backhauled over ISP PON!).
  - **MME (Mobility Management Entity):** Control-plane brain tracking UE locations, paging, and handoffs.
  - **HSS (Home Subscriber Server):** Database holding SIM authentication keys, billing, and plans.
  - **S-GW / P-GW:** User-plane gateways forwarding IP traffic between base stations and the Internet.

- **Handoff (Handover):** Moving an active call/session seamlessly from Cell A to Cell B as signal weakens:
  - **Hard Handoff ("break before make"):** Releases Cell A's channel *before* grabbing Cell B's (brief switch; used in FDMA/TDMA & LTE).
  - **Soft Handoff ("make before break"):** Connects briefly to *both* Cell A and Cell B simultaneously before dropping Cell A (used in CDMA/3G).

- **Mobility & Roaming Intuition:**
  - **Home Network / Home Agent (HA):** Your carrier where your permanent identity/IP record lives.
  - **Foreign Network / Foreign Agent (FA):** A visited network assigning a temporary **care-of address** and tunneling packets back via your home network so your calls/sessions keep working anywhere globally.

---

## 5. Evolution of Cellular Generations (1G → 5G)

| Gen | Era | Air Interface / Access | Core Switching | Key Features & Typical Speeds |
| --- | --- | --- | --- | --- |
| **1G** | 1980s | Analog **FDMA** (AMPS) | Circuit-switched | Voice only, insecure, $\sim 2.4\text{ kbps}$ |
| **2G** | 1990s | Digital **TDMA (GSM)** / CDMA | Circuit (+ GPRS/EDGE pkt) | Digital voice, SMS, $\sim 64\text{–}384\text{ kbps}$ |
| **3G** | 2000s | **UMTS / W-CDMA** / CDMA2000 | Circuit + Packet | Mobile web/video, hundreds of kbps to Mbps |
| **4G** | 2010s | **LTE — OFDMA** (SC-FDMA up) | **All-IP (EPC)** | High-speed mobile broadband, HD streaming, VoLTE |
| **5G** | 2020s+ | **5G NR** (multi-waveform OFDMA) | **All-IP 5GC** (cloud-native) | **3GPP Rel 15+**; mmWave, **massive MIMO**, **network slicing**, ultra-low latency |

---

## 6. LTE OFDMA Scheduling, 5G Waveforms, and CBRS

### 6.1 Wi-Fi (Contention) vs. LTE (Reservation)

- **Wi-Fi:** Assumes light bursty traffic $\rightarrow$ **CSMA/CA contention** (transmit when idle, back off on collisions).
- **LTE / 5G:** High-density licensed cells $\rightarrow$ **reservation-based OFDMA** (base station strictly assigns non-overlapping time-frequency slices!).

### 6.2 LTE 2-D Resource Grid & Adaptive Feedback

- **OFDMA:** Splits wide channel into orthogonal **$15\text{ kHz}$ subcarriers** (grouped in sets of 12).
- **Resource Element (RE):** 1 subcarrier $\times$ 1 symbol (smallest unit; 16-QAM = 4 b/sym or 64-QAM = 6 b/sym).
- **Physical Resource Block (PRB):** **$7\text{ symbols} \times 12\text{ subcarriers} = \mathbf{84\text{ REs}}$** (minimum scheduler allocation!).
- **Feedback loop:** Every **`1 ms` TTI** (*Transmission Time Interval*), each UE reports its **CQI** (*Channel Quality Indicator*); the eNB dynamically picks modulation and PRB assignments.

### 6.3 5G Flexible Waveform Family (vs. LTE's Single Fixed Waveform)

| Spectrum Tier | Max Channel BW | Subcarrier Spacing | Scheduling Interval | Trade-Off |
| --- | --- | --- | --- | --- |
| **Sub-1 GHz** *(Low-band)* | Up to $50\text{ MHz}$ | $15 / 30\text{ kHz}$ | $0.5 / 0.25\text{ ms}$ | Wide coverage, indoor walls, massive IoT |
| **1–6 GHz** *(Mid-band)* | Up to $100\text{ MHz}$ | $15 / 30 / 60\text{ kHz}$ | $0.5 / 0.25 / 0.125\text{ ms}$ | Balanced speed, coverage, low latency |
| **> 24 GHz** *(mmWave)* | Up to $400\text{ MHz}$ | $60 / 120\text{ kHz}$ | $0.125\text{ ms}$ | Extreme capacity, short LOS range |

- **Vendor scheduling IP:** 3GPP intentionally leaves the PRB scheduling algorithm unstandardized — base-station vendors compete on balancing max throughput (high-CQI users) against fairness and QoS!

- **5G Network Slicing:** Partitions one physical 5G network into isolated virtual networks tailored simultaneously for **eMBB** (high-speed video), **URLLC** (ultra-low-latency autonomous vehicles/surgery), and **mMTC** (billions of low-power IoT sensors).

### 6.4 CBRS (Citizens Broadband Radio Service — 3.5 GHz Shared Spectrum)

Allocates **$150\text{ MHz}$** at $3.5\text{ GHz}$ using a dynamic **three-tier sharing hierarchy** (enabling private campus/enterprise 4G/5G without buying a national license):

- **Tier 1 — Incumbent Access:** Highest priority (naval/military radar, satellite ground stations).
- **Tier 2 — Priority Access Licenses (PAL):** Auctioned protected $10\text{ MHz}$ channels (3-year terms) when incumbents are absent.
- **Tier 3 — General Authorized Access (GAA):** Unlicensed open access coordinated by a **Spectrum Access System (SAS)** database when Tiers 1 & 2 are idle.

---

## 7. Common Mistakes and Misconceptions

- **Mistake 1: Thinking `N = 5` or `N = 6` are valid cellular cluster sizes.**
  - *Fix:* Check $N = i^2 + ij + j^2$ — only $1, 3, 4, 7, 9, 12, 13, \dotsc$ tessellate hexagons cleanly!

- **Mistake 2: Assuming PON upstream works by collision-based CSMA/CD.**
  - *Fix:* Homes sit at varying distances behind passive splitters; upstream uses **OLT grant-based TDM** (zero collisions), while downstream broadcasts encrypted frames on a *separate wavelength*.

- **Mistake 3: Confusing hard handoff and soft handoff.**
  - *Fix:* **Hard** = *break-before-make* (1 cell at a time); **Soft** = *make-before-break* (temporarily linked to 2+ cells).

- **Mistake 4: Thinking 5G replaces all low/mid bands with mmWave.**
  - *Fix:* mmWave (`>24 GHz`) has huge speed but tiny range and weak wall penetration; real 5G combines Sub-1 GHz (coverage), mid-band (workhorse), and mmWave (dense hotspots).

---

## 8. Exam Notes

### Memorisation Checklist

- [ ] Access media: DSL (dedicated copper), HFC/DOCSIS (shared coax), FTTH/PON (shared passive fiber tree)
- [ ] PON: OLT (CO), passive splitter (unpowered), ONU (home), BNG (IP gateway); downstream broadcast + encryption, upstream grant-based TDM
- [ ] G-PON (`2.488/1.244 Gbps` ITU-T; slide notes `2.25 Gbps`) vs. XGS-PON (`10 Gbps` symmetric)
- [ ] Hex reuse: $N = i^2 + ij + j^2$, $D/R = \sqrt{3N}$, $\text{SIR} \approx (\sqrt{3N})^\gamma / 6$
- [ ] Cellular components: UE, eNodeB/gNodeB, MME (control/handoff), HSS (DB), S/PGW (user plane)
- [ ] Generations: 1G (analog FDMA), 2G (GSM TDMA), 3G (W-CDMA), 4G (LTE OFDMA all-IP), 5G (NR Rel 15+, mmWave, mMIMO, slicing)
- [ ] LTE grid: $15\text{ kHz}$ subcarriers; PRB = $7 \times 12 = 84$ REs; $1\text{ ms}$ TTI + CQI feedback
- [ ] CBRS 3 tiers: Incumbent (T1) > PAL (T2) > GAA (T3, SAS-coordinated)

### Likely Exam Questions & Short Answers

1. **Why must a PON encrypt downstream frames and use grant-based TDM upstream?**
   Passive splitters broadcast downstream light to *every* ONU on the tree, so encryption stops neighbors from reading each other's traffic. Upstream, varying ONU distances ($2\text{–}20\text{ km}$) would cause collisions at the splitter, so the OLT issues exact TDM transmit grants.

2. **For $N = 7$ hexagonal frequency reuse with $\gamma = 4$, compute $D/R$ and approximate SIR (dB).**
   $D/R = \sqrt{21} \approx 4.583$; $\text{SIR} \approx 21^2 / 6 = 73.5 \implies 10\log_{10}(73.5) \approx 18.66\text{ dB}$.

3. **Contrast contention-based Wi-Fi access with reservation-based LTE OFDMA access.**
   Wi-Fi assumes lightly loaded local networks and lets stations transmit opportunistically using CSMA/CA backoff. LTE serves heavily loaded wide-area cells and uses the base station to explicitly schedule non-overlapping PRBs per `1 ms` TTI using UE CQI feedback.

4. **Name the three tiers of CBRS spectrum sharing in priority order.**
   (1) Incumbent Access (naval radar/satellite), (2) Priority Access Licenses (PAL — auctioned 10 MHz blocks), and (3) General Authorized Access (GAA — open unlicensed coordinated via a Spectrum Access System).

5. **Distinguish between hard handoff and soft handoff.**
   In *hard handoff* ("break-before-make"), the UE disconnects from the old base station before connecting to the new one. In *soft handoff* ("make-before-break"), the UE maintains simultaneous links with both base stations briefly before releasing the old one.
