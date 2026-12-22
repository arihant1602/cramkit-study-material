---
title: "Ethernet (IEEE 802.3)"
summary: "Covers Ethernet history and physical evolution, complete IEEE 802.3 frame format and decoding, the 64-byte minimum frame derivation, CSMA/CD with jam signal and binary exponential backoff, capture effect, switched full-duplex Ethernet, and MAC address filtering."
---

# Ethernet (IEEE 802.3)

Born at Xerox PARC in 1973 and standardized as **IEEE 802.3**, **Ethernet** grew from a shared coaxial office cable into the undisputed wired LAN and data-center backbone technology of the world. Understanding both classic shared-bus Ethernet (CSMA/CD) and modern switched full-duplex Ethernet explains why Ethernet's frame format looks the way it does today.

---

## 1. History and Physical-Layer Evolution

- **Origin:** Metcalfe & Boggs (1973) adapted ideas from Hawaii's ALOHA radio network onto a shared coaxial bus ("the ether").

- **Naming format:** `<Rate in Mbps><BASE/BROAD><Cable/Range Code>` (e.g., `10BASE-T` = $10\text{ Mbps}$, baseband, twisted pair).

| Standard | Rate | Medium | Max Segment | Topology / Duplex |
| --- | --- | --- | --- | --- |
| **10BASE5** *(Thicknet)* | $10\text{ Mbps}$ | Thick $50\ \Omega$ coax | $500\text{ m}$ | Bus (half-duplex, CSMA/CD) |
| **10BASE2** *(Thinnet)* | $10\text{ Mbps}$ | Thin $50\ \Omega$ coax | $185\text{ m}$ | Bus (half-duplex, CSMA/CD) |
| **10BASE-T** | $10\text{ Mbps}$ | Cat3+ UTP | $100\text{ m}$ | Star via hub/switch |
| **100BASE-TX** *(Fast)* | $100\text{ Mbps}$ | Cat5 UTP (4B/5B+MLT-3) | $100\text{ m}$ | Star (half or full-duplex) |
| **1000BASE-T** *(Gigabit)* | $1\text{ Gbps}$ | Cat5e/Cat6 (all 4 pairs) | $100\text{ m}$ | Star (**full-duplex** standard) |
| **10GBASE-T / SR / LR** | $10\text{ Gbps}$ | Cat6a ($100\text{ m}$) / MMF / SMF ($10\text{ km}$) | Up to $10\text{ km}$ | **Full-duplex only** (no CSMA/CD) |
| **100G / 400G / 800G** | $100\text{–}800\text{ Gbps}$ | Optical fiber / twinax | Up to $40\text{+ km}$ | **Full-duplex only** |

- **Classic Ethernet span rule (10 Mbps):** Up to **4 repeaters** joining 5 segments $\rightarrow$ maximum diameter **$2{,}500\text{ m}$** (single collision domain).

---

## 2. IEEE 802.3 / Ethernet II Frame Format

```text
+----------+-----+----------+----------+----------+-----------------+---------+
| Preamble | SFD | Dst MAC  | Src MAC  | Len/Type |  Data (+ Pad)   |   FCS   |
|   7 B    | 1 B |   6 B    |   6 B    |   2 B    |   46 - 1500 B   |   4 B   |
+----------+-----+----------+----------+----------+-----------------+---------+
  (Phy sync, 8 B)  |<----------- 64 B min to 1518 B max frame -------------->|
```

*(Note: Optional **IEEE 802.1Q VLAN tag** inserts **4 B** between Src MAC and Len/Type, raising max frame to **1,522 B**. Plus a **12 B Interframe Gap (IFG)** of silence follows every frame on the wire.)*

| Field | Size | Value / Purpose |
| --- | --- | --- |
| **Preamble** | $7\text{ B}$ | Alternating `10101010` bytes; receiver locks its clock to sender |
| **SFD** *(Start Frame Delimiter)* | $1\text{ B}$ | `10101011`; signals exact next bit starts Destination MAC |
| **Destination MAC** | $6\text{ B}$ ($48\text{ b}$) | Target NIC address (unicast, multicast, or broadcast) |
| **Source MAC** | $6\text{ B}$ ($48\text{ b}$) | Transmitting NIC's globally unique hardware address |
| **Length / Type** | $2\text{ B}$ | $\le 1500$ (`0x05DC`): payload length (802.3); $\ge 1536$ (`0x0600`): **EtherType** (`0x0800` IPv4, `0x0806` ARP, `0x86DD` IPv6) |
| **Data + Pad** | $46 - 1500\text{ B}$ | Upper-layer packet; zero-padded if $< 46\text{ B}$ to meet 64 B min |
| **FCS** *(CRC-32)* | $4\text{ B}$ ($32\text{ b}$) | CRC-32 over Dst MAC, Src MAC, Len/Type, and Data+Pad (excludes Preamble/SFD) |

### Why Ethernet Needs 48-Bit Addresses (vs. PPP/HDLC)

- **PPP / HDLC:** Point-to-point links have only **two endpoints** — a frame sent by A can only go to B.
- **Ethernet:** Designed as a **shared multi-access medium** — many NICs see every frame, so explicit Source and Destination MAC addresses are mandatory.

### Worked Frame Decoding Example

Given frame: `Dest: FF:FF:FF:FF:FF:FF | Src: 00:1A:2B:3C:4D:5E | Type: 0x0800 | Data: 46 B | FCS: 4 B`

- **Cast mode:** `FF:FF:FF:FF:FF:FF` (all `1`s) $\rightarrow$ **Broadcast** frame accepted by *every* NIC on the LAN.
- **Sender:** NIC whose burned-in address is `00:1A:2B:3C:4D:5E` (OUI `00:1A:2B` = manufacturer prefix).
- **Upper protocol:** `0x0800` $\ge 0x0600$ $\rightarrow$ **EtherType = IPv4**.
- **Frame length:** $6 + 6 + 2 + 46 + 4 = \mathbf{64\text{ B}}$ (hits exact minimum with **0 B padding**).

---

## 3. MAC Addressing and NIC Filtering

A 48-bit MAC address consists of a **24-bit OUI** (Organizationally Unique Identifier, assigned by IEEE to vendors) and a **24-bit NIC-specific suffix**.

- **First transmitted byte's LSB (the I/G bit):** `0` = **unicast**, `1` = **multicast / broadcast**.

| Filter Mode | Matches Which Frames? | Action by NIC |
| --- | --- | --- |
| **Unicast** | Exact match to NIC's own 48-bit MAC | Deliver to host OS |
| **Broadcast** | `FF:FF:FF:FF:FF:FF` (all 48 bits `1`) | Deliver to **every** host OS on LAN |
| **Multicast** | Group addresses host joined (I/G bit = `1`) | Deliver only if subscribed |
| **Promiscuous Mode** | **All** frames passing on wire | Used by sniffers (Wireshark/`tcpdump`) |

---

## 4. Minimum 64-Byte Frame Size Derivation (CSMA/CD Proof)

Classic shared Ethernet uses **CSMA/CD** (*Carrier Sense Multiple Access with Collision Detection*). A sender **must still be transmitting** when a worst-case collision signal returns from the opposite end of the network — otherwise it falsely thinks the frame succeeded!

```mermaid
sequenceDiagram
    participant A as Station A (x = 0 m)
    participant B as Station B (x = 2500 m)

    Note over A: t = 0: A starts sending frame
    A->>B: First bit travels across bus (takes d)
    Note over B: t = d - eps: B senses idle, starts sending
    Note over B: Collision happens immediately at B
    B-->>A: Jam signal travels back to A (takes d)
    Note over A: t = 2d: A finally detects collision
```

- **Proof:**
  - Suppose Stations $A$ and $B$ sit at opposite ends of a max-span $2{,}500\text{ m}$ Ethernet with one-way propagation delay $d$.
  - $A$ starts transmitting at $t = 0$. At $t = d - \epsilon$, $A$'s first bit hasn't reached $B$ yet, so $B$ senses idle and begins transmitting.
  - Collision occurs instantly at $B$, but $B$'s collided wave takes another $d$ seconds to travel back to $A$, reaching $A$ at **$t = 2d$**.
  - **Condition for guaranteed detection:** Frame transmission duration $T_{\text{trans}} \ge 2d$:

$$\frac{L_{\min}}{R} \ge 2d \implies L_{\min} \ge 2d \times R$$

- **Numerical check (10 Mbps classic Ethernet):**
  - Round-trip delay across $2{,}500\text{ m}$ coax ($2.0 \times 10^8\text{ m/s}$ gives $25\ \mu\text{s}$ pure wire delay) **plus** 4 repeaters & transceivers $\implies$ standardized **slot time** $2d = \mathbf{51.2\ \mu\text{s}}$.
  - At $R = 10\text{ Mbps} = 10^7\text{ bps}$:

$$L_{\min} = 10^7 \times 51.2 \times 10^{-6} = \mathbf{512\text{ bits} = 64\text{ bytes}}$$

- **Minimum payload:** Subtract header ($6+6+2 = 14\text{ B}$) and FCS ($4\text{ B}$):

$$\text{Payload}_{\min} = 64 - 14 - 4 = \mathbf{46\text{ bytes}}$$

- **Why Fast Ethernet ($100\text{ Mbps}$) shrunk the max hub diameter:** Keeping $L_{\min} = 512\text{ bits}$ at $10\times$ speed drops slot time to **$5.12\ \mu\text{s}$**, slashing max repeater diameter from $2{,}500\text{ m}$ to **$\approx 205\text{ m}$**! (And at $1\text{ Gbps}+$, switches replace hubs entirely.)

---

## 5. CSMA/CD Algorithm and Binary Exponential Backoff

### 5.1 Step-by-Step CSMA/CD Operation (1-Persistent)

- **1. Carrier Sense ("listen before talking"):**
  - If channel is **idle** (and has been quiet for the $9.6\ \mu\text{s}$ IFG at 10 Mbps) $\rightarrow$ transmit immediately (**probability $1$**).
  - If channel is **busy** $\rightarrow$ keep listening until it turns idle, wait IFG, then transmit immediately (**1-persistent**).

- **2. Collision Detection ("listen while talking"):**
  - Monitor wire voltage while sending. If a collision distorts the signal:
    - **Abort** frame data immediately.
    - Send a **32-bit Jam Signal** so every other node definitely detects the collision.
    - Together with the 64-bit Preamble+SFD, this creates a minimum **96-bit burst** (**runt frame** — discarded by all receivers as too short).

- **3. Binary Exponential Backoff (BEB):**
  - On the **$n$-th consecutive collision** for this frame:
    - Set $m = \min(n, 10)$.
    - Pick a uniformly random integer $k \in \{0, 1, \dots, 2^m - 1\}$.
    - Wait **$k \times \text{slot time}$** ($k \times 51.2\ \mu\text{s}$ at 10 Mbps).
  - **Retry limit:** If still colliding after **16 attempts** ($n = 16$), abort and report a transmit error upward.

### 5.2 Backoff Range Table (at $10\text{ Mbps}$, slot $= 51.2\ \mu\text{s}$)

| Collision # ($n$) | $m = \min(n, 10)$ | Possible $k$ Values | Max Wait ($k_{\max} \times 51.2\ \mu\text{s}$) | Expected Avg. Wait |
| --- | --- | --- | --- | --- |
| $1$ | $1$ | $\{0, 1\}$ | $51.2\ \mu\text{s}$ | $25.6\ \mu\text{s}$ |
| $2$ | $2$ | $\{0, 1, 2, 3\}$ | $153.6\ \mu\text{s}$ | $76.8\ \mu\text{s}$ |
| $3$ | $3$ | $\{0, \dots, 7\}$ | $358.4\ \mu\text{s}$ | $179.2\ \mu\text{s}$ |
| $4$ | $4$ | $\{0, \dots, 15\}$ | $768.0\ \mu\text{s}$ | $384.0\ \mu\text{s}$ |
| $10$ *(cap)* | $10$ | $\{0, \dots, 1023\}$ | $52{,}377.6\ \mu\text{s}$ ($\approx 52.4\text{ ms}$) | $26{,}188.8\ \mu\text{s}$ ($\approx 26.2\text{ ms}$) |

### 5.3 Capture Effect (Subtle Fairness Flaw)

- **What happens:** Suppose Station A and Station B repeatedly collide. If A wins round 1 (`k=0` while B draws `k=1`), A resets its collision counter to $0$ while B keeps escalating its backoff range!
- **Result:** For the next burst, A can repeatedly grab the wire while B suffers growing waits (**capture effect**).

---

## 6. How Switches Eliminated Collisions

- **Classic Hub (Layer 1):** Shares **1 collision domain** across all ports — half-duplex only, CSMA/CD mandatory, aggregate throughput capped below link speed under load.

- **Modern Switch (Layer 2):**
  - Gives every port a **dedicated point-to-point link** (its own isolated collision domain).
  - Buffers incoming frames and forwards them solely out the destination MAC's port using a learned **MAC forwarding table**.
  - Runs **full-duplex** (separate TX and RX wire pairs / echo cancellation): sender and receiver transmit simultaneously with **zero collisions** — **CSMA/CD is completely disabled** on modern Gigabit/10GbE+ Ethernet!

- *(Note: Broadcast frames like ARP still reach all ports in the same VLAN, so a switch splits **collision domains** per port, NOT the **broadcast domain** — routers split broadcast domains!)*

---

## 7. Common Mistakes and Misconceptions

- **Mistake 1: Including Preamble + SFD in the 64-byte minimum or 1,518-byte maximum frame count.**
  - *Fix:* The 64–1,518 B range covers **Dst MAC through FCS**. Preamble (7 B) + SFD (1 B) = 8 B and IFG (12 B) are physical-layer framing outside those counts.

- **Mistake 2: Thinking CRC-32 covers the Preamble and SFD.**
  - *Fix:* CRC-32 starts at **Destination MAC** and ends right after **Data + Pad**.

- **Mistake 3: Thinking modern Gigabit Ethernet still runs CSMA/CD.**
  - *Fix:* Switched full-duplex links cannot collide; CSMA/CD exists only for legacy half-duplex hubs/coax (and `10GbE+` forbids half-duplex entirely).

- **Mistake 4: Confusing the backoff cap ($n = 10$) with the abort limit ($n = 16$).**
  - *Fix:* Window growth **freezes** at $2^{10}-1 = 1{,}023$ slots on collision 10; the NIC keeps retrying with that max window through attempt **16**, then gives up.

---

## 8. Exam Notes

### Memorisation Checklist

- [ ] Frame: Preamble (7 B) + SFD (1 B `10101011`) + Dst MAC (6 B) + Src MAC (6 B) + Len/Type (2 B) + Data/Pad (46–1500 B) + FCS (4 B)
- [ ] Frame size: **64 B min, 1,518 B max** (+4 B for 802.1Q VLAN $\to 1{,}522\text{ B}$); IFG = 12 B
- [ ] Length vs Type: $\le 1500$ = Length; $\ge 1536$ (`0x0600`) = EtherType (`0x0800` IPv4, `0x0806` ARP, `0x86DD` IPv6)
- [ ] Minimum frame proof: $L_{\min} = 2d \times R = 51.2\ \mu\text{s} \times 10\text{ Mbps} = 512\text{ b} = 64\text{ B} \implies 46\text{ B}$ min payload
- [ ] Jam signal = **32 bits**; runt frame = **96 bits** (64b preamble + 32b jam)
- [ ] BEB: $k \in [0, 2^{\min(n,10)} - 1]$, wait $k \times 51.2\ \mu\text{s}$, abort after **16** tries
- [ ] Hub = 1 collision domain; Switch = 1 collision domain **per port** (still 1 broadcast domain per VLAN)

### Likely Exam Questions & Short Answers

1. **Prove why classic 10 Mbps Ethernet requires a 64-byte (512-bit) minimum frame size.**
   To guarantee collision detection between two stations at opposite ends of a $2{,}500\text{ m}$ LAN (round-trip slot time $2d = 51.2\ \mu\text{s}$), a station must still be transmitting when the returning collision arrives: $L_{\min} = R \times 2d = 10^7 \times 51.2 \times 10^{-6} = 512\text{ bits} = 64\text{ B}$ (leaving $46\text{ B}$ minimum payload after subtracting $14\text{ B}$ header and $4\text{ B}$ FCS).

2. **Why does Ethernet require Source/Destination MAC addresses while PPP and HDLC do not?**
   Classic Ethernet is a shared multi-access LAN with many hosts seeing every frame, requiring 48-bit MACs to identify sender and intended receiver(s). PPP and HDLC are point-to-point links with only two endpoints.

3. **What is a runt frame in CSMA/CD, and what is the purpose of the 32-bit jam signal?**
   When a collision is detected, the sender aborts data and broadcasts a 32-bit jam signal so every other node recognizes the collision clearly. Combined with the 64-bit preamble, it forms a 96-bit *runt frame* that receivers discard.

4. **After the 3rd consecutive collision on a 10 Mbps Ethernet link, what are the possible backoff delays?**
   $k \in \{0, 1, 2, 3, 4, 5, 6, 7\}$, so wait $= k \times 51.2\ \mu\text{s}$ (ranging from $0\ \mu\text{s}$ to $358.4\ \mu\text{s}$).

5. **Why does switched full-duplex Ethernet eliminate CSMA/CD?**
   Each device connects via a dedicated point-to-point link with separate TX and RX paths to a buffering switch, preventing simultaneous signals from colliding on the wire.
