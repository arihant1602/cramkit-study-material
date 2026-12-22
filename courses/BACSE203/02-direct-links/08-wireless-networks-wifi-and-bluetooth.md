---
title: "Wireless Networks: Wi-Fi (802.11) and Bluetooth (802.15.1)"
summary: "Covers wireless link challenges, FHSS/DSSS spread spectrum, IEEE 802.11 physical standards (legacy through Wi-Fi 7), BSS/ESS/DS architecture and scanning, CSMA/CA with RTS/CTS/NAV, 4-address 802.11 frames, WEP/WPA2/WPA3, Bluetooth piconets/scatternets, FHSS TDM, SCO/ACL, BLE, and comparison tables."
---

# Wireless Networks: Wi-Fi (802.11) and Bluetooth (802.15.1)

Replacing copper cables with free-space radio creates four harsh realities: **limited battery power**, **high noise and multipath fading**, **unavoidable broadcast interference**, and **open eavesdropping**. Both **Wi-Fi (IEEE 802.11)** and **Bluetooth (IEEE 802.15.1)** share license-exempt radio bands yet solve completely different design goals.

---

## 1. Wireless Fundamentals and Spread Spectrum

- **License-exempt ISM / U-NII bands:** `2.4 GHz`, `5 GHz`, and `6 GHz` require no FCC/government license, subject to strict transmit-power caps and interference rules.

- **Two classic Spread Spectrum techniques (anti-interference):**
  - **FHSS (Frequency-Hopping Spread Spectrum):** Rapidly hops across narrow channels in a pseudo-random pattern synced between sender and receiver (used by **Bluetooth** across **79 channels**).
  - **DSSS (Direct-Sequence Spread Spectrum):** XORs every data bit with a fast **chipping code** (e.g., 11-bit Barker sequence), spreading energy across a wider band to survive narrowband noise (used by legacy **802.11 / 802.11b**).

- **Two wireless topologies & three mobility levels:**
  - **Base-station (infrastructure) mode:** All clients talk through an Access Point (AP) or cell tower.
  - **Ad hoc / Mesh mode:** Peers forward packets directly hop-by-hop with no central AP.
  - **Mobility levels:** (1) Fixed (point-to-point microwave), (2) Within *one* base station (Bluetooth), (3) Seamless roaming *across* base stations (Wi-Fi ESS, cellular).

---

## 2. IEEE 802.11 / Wi-Fi Physical Standards

| Standard | Marketing Name | Band(s) | Modulation / Key Tech | Typical Max PHY Rate |
| --- | --- | --- | --- | --- |
| **802.11 (1997)** | Legacy Wi-Fi | $2.4\text{ GHz}$ | FHSS / DSSS | $2\text{ Mbps}$ |
| **802.11b (1999)** | — | $2.4\text{ GHz}$ | DSSS (CCK) | $11\text{ Mbps}$ |
| **802.11a (1999)** | — | $5\text{ GHz}$ | **OFDM** | $54\text{ Mbps}$ |
| **802.11g (2003)** | — | $2.4\text{ GHz}$ | OFDM (b-compatible) | $54\text{ Mbps}$ |
| **802.11n (2009)** | **Wi-Fi 4** | $2.4 / 5\text{ GHz}$ | OFDM + **MIMO** ($40\text{ MHz}$) | Up to $600\text{ Mbps}$ *(~150/stream)* |
| **802.11ac (2013)** | **Wi-Fi 5** | $5\text{ GHz}$ | 256-QAM + MU-MIMO ($160\text{ MHz}$) | Multi-Gbps *(~433+/stream)* |
| **802.11ax (2019)** | **Wi-Fi 6 / 6E** | $2.4 / 5 / 6\text{ GHz}$ | **OFDMA** + 1024-QAM + TWT | Up to $9.6\text{ Gbps}$ |
| **802.11be (2024)** | **Wi-Fi 7** | $2.4 / 5 / 6\text{ GHz}$ | $320\text{ MHz}$ + 4096-QAM + MLO | Up to $46\text{ Gbps}$ |

- **Channel overlap tip (`2.4 GHz`):** Only channels **`1, 6, 11`** (each $20\text{ MHz}$ wide) are non-overlapping!

---

## 3. Wi-Fi Architecture: BSS, ESS, DS, and Association

```mermaid
flowchart LR
    subgraph ESS["ESS (Extended Service Set — Shared SSID)"]
        subgraph BSS1["BSS 1 (AP 1)"]
            C1["Laptop A"] <--> AP1["AP 1"]
        end
        subgraph BSS2["BSS 2 (AP 2)"]
            C2["Phone B"] <--> AP2["AP 2"]
        end
        AP1 --- DS["Distribution System (Wired Ethernet Backbone)"]
        AP2 --- DS
        DS --- RT["Router to Internet"]
    end
```

- **BSS (Basic Service Set):** One AP plus its associated wireless clients (identified by a 48-bit **BSSID** = AP's MAC).

- **DS (Distribution System):** Wired Layer-2 backbone (usually Ethernet) linking multiple APs together.

- **ESS (Extended Service Set):** Multiple BSSs joined via a DS sharing one human-readable **SSID** (enabling seamless Wi-Fi roaming!).

- **Scanning & Association (how a phone joins Wi-Fi):**
  - **Passive scanning:** Client listens quietly for periodic **Beacon** frames broadcast by APs (typically every $100\text{ ms}$).
  - **Active scanning:** Client broadcasts **Probe Request**; nearby APs reply with **Probe Response**.
  - **Join:** Client exchanges **Authentication** + **Association Request / Response** frames with the chosen AP.

---

## 4. Wi-Fi MAC: CSMA/CA, RTS/CTS, and 4-Address Frame

### 4.1 CSMA/CA Flow Summary

- Sense medium; if idle for **DIFS**, pick random backoff and transmit (unlike wired Ethernet, **no collision detection** while transmitting!).
- Wait for explicit **ACK** after **SIFS** (missing ACK $\implies$ double contention window and retry).
- For large frames (above `RTS Threshold`), exchange short **RTS $\to$ CTS** first; overheard **Duration** field sets every neighbor's **NAV** timer (*virtual carrier sense*), suppressing hidden terminals.

### 4.2 Why IEEE 802.11 Uses FOUR MAC Addresses

A Wi-Fi frame often crosses *both* the air link **and** the wired Distribution System (DS), so the **immediate wireless hop** can differ from the **original source / final destination**! Two 1-bit header flags — **`To DS`** and **`From DS`** — tell hardware how to interpret `Addr1–Addr4`:

| `To DS` | `From DS` | Scenario | `Addr1` (RX) | `Addr2` (TX) | `Addr3` | `Addr4` |
| --- | --- | --- | --- | --- | --- | --- |
| `0` | `0` | **Ad hoc (IBSS)** — STA → STA directly | DA (final dst) | SA (orig src) | BSSID | *(unused)* |
| `0` | `1` | **Downlink** — AP → STA | DA (final dst) | BSSID (AP) | SA (orig src) | *(unused)* |
| `1` | `0` | **Uplink** — STA → AP | BSSID (AP) | SA (orig src) | DA (final dst) | *(unused)* |
| `1` | `1` | **WDS / Mesh Bridge** — AP → AP | **RA** (next AP) | **TA** (prev AP) | **DA** (final dst) | **SA** (orig src) |

> [!WARNING]
> **Textbook vs. IEEE Standard Note:**
> `Module-2.pdf` (following Peterson & Davie) simplifies the `ToDS=1, FromDS=1` wording as `Addr1 = ultimate dst, Addr2 = immediate sender, Addr3 = intermediate AP, Addr4 = original source`. In the official **IEEE 802.11 standard**, `Addr1` is always the **Receiver Address (RA)**, `Addr2` is the **Transmitter Address (TA)**, `Addr3` is the **Final Destination (DA)**, and `Addr4` is the **Original Source (SA)**. Know both so you score accurately regardless of grading key!

---

## 5. Wi-Fi Security Evolution

| Standard | Cipher / Key Exchange | Security Status |
| --- | --- | --- |
| **WEP** *(1997)* | RC4 + tiny 24-bit IV (static key) | **Completely broken** (crackable in seconds) |
| **WPA** *(2003)* | TKIP (patched RC4, interim fix) | **Deprecated / insecure** |
| **WPA2** *(2004, 802.11i)* | **AES-CCMP** + 4-way handshake (PSK or 802.1X) | Widely deployed; strong with good passphrase |
| **WPA3** *(2018)* | **SAE** (Dragonfly) + AES-GCMP + Forward Secrecy | **Current best**; blocks offline dictionary attacks |

---

## 6. Bluetooth (IEEE 802.15.1) — Personal Area Network

Designed by the Bluetooth SIG for short-range ($\sim 10\text{ m}$), ultra-cheap, low-power cable replacement (headsets, mice, keyboards, wearables) inside the **$2.4\text{ GHz}$ ISM** band.

### 6.1 Piconet and Scatternet Topology

- **Piconet** (basic Bluetooth unit):
  - **1 Master** + up to **7 active Slaves** (3-bit active member address `AM_ADDR`, `0` = broadcast).
  - Up to **255 parked devices** in ultra-low-power sleep (must be unparked by master to transmit).
  - **Strict communication rule:** Master ↔ Slave **only** — slaves *never* talk directly to other slaves!

- **Scatternet:** Two or more overlapping piconets linked by a **bridge node** (e.g., master of piconet 1 serving as a slave in piconet 2, time-sharing between them).

```mermaid
flowchart TB
    subgraph P1["Piconet 1"]
        M1["Master 1"] --- S1["Slave A"]
        M1 --- S2["Slave B"]
        M1 --- BR["Bridge (Slave in P1 / Master in P2)"]
    end

    subgraph P2["Piconet 2"]
        BR --- S3["Slave C"]
        BR --- S4["Slave D"]
    end
```

### 6.2 FHSS + Master-Controlled TDM

- **Frequency hopping:** Classic Bluetooth hops across **79 channels** ($1\text{ MHz}$ wide each, `2.402–2.480 GHz`) at **1,600 hops/second**!
  - Dwell time per slot: $\frac{1}{1{,}600\text{ s}^{-1}} = \mathbf{625\ \mu\text{s}}$.

- **TDM slot rule:**
  - **Even/Master slots:** *Only* the **master** transmits (addressing one slave).
  - **Odd/Slave slots:** *Only* the specific slave addressed in the immediately preceding master slot may reply!
  - Multi-slot packets span **1, 3, or 5 consecutive slots** (staying on one frequency until the packet finishes, then hopping).

### 6.3 Link Types & Bluetooth Protocol Stack

- **Two link types:**
  - **SCO** (*Synchronous Connection-Oriented*): Reserved periodic slots for real-time **voice** (symmetric, low latency, no retransmission).
  - **ACL** (*Asynchronous Connectionless*): Best-effort packet-switched **data** (asymmetric, uses ARQ retransmissions).

- **Core protocol stack (bottom → top):**
  - **Radio / Baseband:** 2.4 GHz FHSS, piconet timing, SCO/ACL framing.
  - **LMP** (*Link Manager Protocol*): Pairing, encryption, power modes.
  - **L2CAP** (*Logical Link Control & Adaptation*): Multiplexing, segmentation/reassembly.
  - **RFCOMM** (emulated serial RS-232 port) & **SDP** (*Service Discovery Protocol*).

### 6.4 Bluetooth Classic vs. Bluetooth Low Energy (BLE)

| Feature | Bluetooth Classic (BR/EDR) | Bluetooth Low Energy (BLE, 4.0+) |
| --- | --- | --- |
| **Channels** | **79** channels ($1\text{ MHz}$ wide) | **40** channels ($2\text{ MHz}$ wide; 3 advertising) |
| **Throughput** | $\sim 1\text{–}3\text{ Mbps}$ | $\le 1\text{–}2\text{ Mbps}$ (short bursts) |
| **Power draw** | Low (days on rechargeable battery) | **Ultra-low** (months–years on coin cell) |
| **Best for** | Continuous audio streaming (A2DP) | Fitness bands, beacons, smart locks, IoT |

---

## 7. Comparison: Wi-Fi vs. Bluetooth vs. ZigBee

| Feature | Wi-Fi (IEEE 802.11) | Bluetooth (IEEE 802.15.1) | ZigBee (IEEE 802.15.4) |
| --- | --- | --- | --- |
| **Network scope** | WLAN (buildings, homes) | WPAN (around one person) | Low-rate IoT sensor PAN |
| **Typical range** | $\sim 50\text{–}100\text{ m}$ | $\sim 10\text{ m}$ *(up to 100 m Class 1)* | $\sim 10\text{–}100\text{ m}$ *(mesh extends)* |
| **Data rate** | $54\text{ Mbps} - 9.6\text{ Gbps+}$ | $\sim 1\text{–}3\text{ Mbps}$ | $\le 250\text{ kbps}$ |
| **MAC method** | CSMA/CA (contention) | Master-controlled TDM + FHSS | CSMA/CA or beacon-enabled |
| **Topology** | Star (AP/BSS) / ESS / Mesh | Piconet (1M + 7S) / Scatternet | Mesh / Star / Tree |
| **Power consumption** | High | Low–Ultra-low (BLE) | Ultra-low (multi-year battery) |
| **Primary use** | High-speed Internet access | Peripherals, audio, wearables | Smart lighting, industrial sensors |

---

## 8. Common Mistakes and Misconceptions

- **Mistake 1: Thinking Bluetooth slaves can talk directly to each other.**
  - *Fix:* All traffic in a piconet goes through the **master** (`slave A -> master -> slave B`).

- **Mistake 2: Mixing up Bluetooth Classic's 79 channels with BLE's 40 channels.**
  - *Fix:* Classic = **79 × 1 MHz** @ 1,600 hops/s ($625\ \mu\text{s}$ slot). BLE = **40 × 2 MHz**.

- **Mistake 3: Calling WEP or TKIP "secure enough" for modern Wi-Fi.**
  - *Fix:* Both are broken; use **WPA2 (AES-CCMP)** or **WPA3 (SAE)**.

- **Mistake 4: Thinking an AP acts as a Layer-3 router.**
  - *Fix:* A pure Access Point is a **Layer-2 bridge** connecting wireless 802.11 frames to wired 802.3 Ethernet inside the DS.

---

## 9. Exam Notes

### Memorisation Checklist

- [ ] FHSS (Bluetooth 79 channels) vs. DSSS (early 802.11/b); OFDM (a/g/n/ac), OFDMA (ax/be)
- [ ] Wi-Fi gen names: `n` = Wi-Fi 4, `ac` = Wi-Fi 5, `ax` = Wi-Fi 6/6E, `be` = Wi-Fi 7
- [ ] BSS (1 AP), DS (wired backbone), ESS (multiple APs sharing SSID); passive (Beacon) vs. active (Probe) scan
- [ ] 802.11 4-address frame controlled by `To DS` / `From DS`
- [ ] Security progression: WEP (broken) $\to$ WPA/TKIP $\to$ WPA2 (AES-CCMP) $\to$ WPA3 (SAE)
- [ ] Bluetooth: **1 master + 7 active slaves** (+255 parked); scatternet; **79 channels, 1,600 hops/s, $625\ \mu\text{s}$ slots**
- [ ] Bluetooth links: **SCO** (voice, reserved slots) vs **ACL** (data, ARQ); stack: Baseband, LMP, L2CAP, RFCOMM, SDP

### Likely Exam Questions & Short Answers

1. **Why is Bluetooth preferred over Wi-Fi for a wireless keyboard or mouse?**
   Bluetooth offers far lower power consumption (months on small batteries), simpler master-controlled collision-free pairing, low component cost, and adequate throughput (~1–2 Mbps) for short ~10 m peripheral links.

2. **Explain passive vs. active scanning in IEEE 802.11.**
   In *passive scanning*, the client listens across channels for periodic AP **Beacon** frames. In *active scanning*, the client broadcasts **Probe Request** frames and APs answer with **Probe Response** frames before association.

3. **Why does IEEE 802.11 allow up to four MAC addresses in a frame header instead of two?**
   Because frames traverse both wireless hops and a wired Distribution System (DS) linking APs, the immediate radio sender/receiver (`TA`/`RA`) can differ from the original source and final destination (`SA`/`DA`).

4. **How many active slaves can join one Bluetooth piconet, and how is slot access scheduled?**
   Up to **7 active slaves** (plus 255 parked) under 1 master. Time is split into $625\ \mu\text{s}$ FHSS slots: the master transmits on master slots and only the slave addressed in that slot may reply on the immediately following slave slot.

5. **Distinguish between SCO and ACL links in Bluetooth.**
   *SCO* reserves periodic slots for real-time voice with fixed delay and no retransmissions. *ACL* carries packet-switched data best-effort on remaining slots using ARQ retransmissions for reliability.
