---
title: "Encapsulation, Multiplexing, and Demultiplexing"
summary: "Explains SDU vs PDU, headers and trailers, step-by-step encapsulation and de-encapsulation, overhead calculations, MTU and fragmentation preview, link-level multiplexing schemes, and protocol demux keys."
---

# Encapsulation, Multiplexing, and Demultiplexing

When you click a link in a browser, your computer sends a plain HTTP request across Ethernet or Wi-Fi while simultaneously downloading a file, running a voice call, and checking email — all through a single network card. Two cooperating mechanisms make this possible: **encapsulation** (wrapping each layer's data inside the control metadata of the layer below) and **multiplexing/demultiplexing** (combining many flows onto one shared channel and separating them accurately at the receiver).

---

## 1. Plain-Language Intuition and Formal Definitions (SDU, PCI, PDU)

**Plain-language intuition:** Imagine mailing a birthday card internationally inside a nested set of envelopes:
- First you write the card itself (the **user data**).
- You put the card inside a small envelope labeled with the recipient's name (first **header**).
- The postal clerk puts many small envelopes into a shipping sack with a destination city tag and a tamper seal (outer **header** and **trailer**).
- At the destination, workers peel off the sack, read the small envelope, and finally hand the untouched card to your friend.

**Formal definitions (ISO/OSI terminology):** At any protocol layer $k$:

- **SDU (Service Data Unit):** The raw block of data handed *down* from layer $k+1$ (the upper layer) to layer $k$, requesting delivery. To layer $k$, the SDU is an **opaque payload**.
- **PCI (Protocol Control Information):** The control metadata added by layer $k$ to coordinate with its remote peer — placed at the front as a **header** and/or at the end as a **trailer**.
- **PDU (Protocol Data Unit):** The complete unit produced by layer $k$ and exchanged between peer entities at layer $k$:

$$\text{PDU}_k = \text{Header}_k + \text{SDU}_k + \text{Trailer}_k \quad (\text{where } \text{SDU}_k = \text{PDU}_{k+1})$$

---

## 2. Anatomy of an Encapsulated Message

Every encapsulated unit built by a protocol layer contains up to three parts:

| Part | Position | Size | Purpose | Examples |
| --- | --- | --- | --- | --- |
| **Header** | Front (prepended) | Few bytes to a few dozen bytes | Carries peer-to-peer control info needed *before* processing payload | Source/destination addresses, port numbers, sequence numbers, demux keys, TTL, flags |
| **Payload (Body / SDU)** | Middle | Variable (e.g., 0–1460 B in standard TCP over Ethernet) | The opaque byte sequence received from the layer above | Application message, or upper-layer header + data |
| **Trailer** | End (appended, optional) | Usually 4 bytes | Post-payload verification data; allows **hardware pipelining** | Ethernet Frame Check Sequence (FCS / 32-bit CRC) |

> [!TIP]
> **Why does Ethernet put its CRC error check in a *trailer* instead of the header?**
> If the CRC were in the header, the sender's NIC would have to buffer and scan the *entire* frame before transmitting the first byte. Placing the FCS in a **trailer** lets the NIC compute the CRC on the fly *while* transmitting the payload bits and simply append the 4-byte checksum at the very end!

### Exception to "Opaque Payload"

Most protocols treat the payload strictly as an uninterpreted string of bytes — they neither know nor care whether those bytes represent JSON text, PNG pixels, or floating-point numbers. However, specialized protocols intentionally **transform** the entire payload body before attaching their header:
- **Compression protocols** (e.g., HTTP `gzip` / Brotli) shrink the payload to save bandwidth.
- **Encryption protocols** (e.g., TLS, IPsec ESP) scramble the payload for confidentiality and add an integrity tag/MAC.

---

## 3. Protocol Data Unit (PDU) Names by Layer

Networking engineers name each layer's PDU differently so conversations stay unambiguous:

| OSI Layer | TCP/IP Layer (4-Layer) | Standard PDU Name | Key Addressing / Demux Identifier |
| --- | --- | --- | --- |
| 7 — Application | Application | **Message / Data** | URL, filename, application identifier |
| 6 — Presentation | Application | **Data (encoded/encrypted)** | MIME type, ASN.1 tag |
| 5 — Session | Application | **Data** | Session token / stream ID |
| 4 — Transport | Transport | **Segment** (TCP) or **Datagram** (UDP) *(note 1)* | 16-bit Port Numbers |
| 3 — Network | Internet | **Packet** (or **IP Datagram**) | 32-bit IPv4 / 128-bit IPv6 Address |
| 2 — Data Link | Network Interface | **Frame** | 48-bit MAC Address |
| 1 — Physical | Network Interface | **Bit** (or Symbol) | None (raw signal levels / timings) |

> [!NOTE]
> *Note 1:* Peterson & Davie (the BACSE203 primary textbook) commonly refer to the Transport-layer PDU generically as a **message**, while Kurose & Ross and Forouzan distinguish **segment** (TCP) and **datagram** (UDP). Both conventions are widely accepted; always state the protocol explicitly (e.g., "TCP segment") in exams.

---

## 4. Step-by-Step Encapsulation and De-encapsulation

### 4.1 Encapsulation in a Protocol Graph (RRP over HHP)

Using the protocol graph from Topic 01 (an application using **RRP** over **HHP**):

1. **Application** creates `Application Data` and hands it down to RRP.
2. **RRP** prepends `RRP Header` (containing request ID and application demux key): `RRP Hdr | App Data`.
3. **HHP** treats `RRP Hdr | App Data` as one opaque payload, prepends `HHP Header` (host addresses and upper-protocol key `RRP`), and optionally appends a `Trailer`:

$$\text{Wire Frame} = [\text{HHP Header}] + [\text{RRP Header}] + [\text{Application Data}] + [\text{Trailer}]$$

### 4.2 Full Real-World Encapsulation Flow (HTTP over TCP/IPv4/Ethernet)

```mermaid
flowchart TB
    subgraph Send["Sending Host (Encapsulation — Top to Bottom)"]
        A1["Application: HTTP Message (100 B)"]
        T1["Transport: TCP Hdr (20 B) + HTTP Data (100 B) = 120 B Segment"]
        N1["Network: IPv4 Hdr (20 B) + TCP Segment (120 B) = 140 B Packet"]
        D1["Data Link: Eth Hdr (14 B) + IP Packet (140 B) + FCS (4 B) = 158 B Frame"]
        P1["Physical: Preamble/SFD (8 B) + Frame (158 B) as electrical/optical bits"]
        A1 --> T1 --> N1 --> D1 --> P1
    end

    subgraph Recv["Receiving Host (De-encapsulation — Bottom to Top)"]
        P2["Physical: Receive bits, sync on Preamble/SFD"]
        D2["Data Link: Verify FCS, check MAC, strip 14 B hdr + 4 B FCS"]
        N2["Network: Check IP dst & checksum, strip 20 B IPv4 hdr"]
        T2["Transport: Check port, reassemble order, strip 20 B TCP hdr"]
        A2["Application: Receives exact 100 B HTTP Message"]
        P2 --> D2 --> N2 --> T2 --> A2
    end

    P1 -->|"Physical Medium"| P2
```

### 4.3 Exact Reverse-Order De-encapsulation

At the receiver, layers unwrap the message in the **exact reverse order** it was wrapped:
1. Layer 2 reads the Ethernet header and FCS trailer, checks for bit errors, strips both, and hands the 140-byte payload up.
2. Layer 3 reads the IPv4 header, strips its 20 bytes, and uses the **Protocol field (`6`)** to hand the 120-byte payload up to TCP.
3. Layer 4 reads the TCP header, strips its 20 bytes, and uses the **Destination Port (`80`)** to hand the 100-byte payload to the web server process.

**Crucial invariant:** The receiving application sees the *exact byte-for-byte payload* sent by the transmitting application. Lower-layer headers are completely invisible at the application layer. If a receiver tried to read the TCP header *before* stripping Ethernet and IP headers, it would misinterpret MAC address bytes as port numbers and read garbage!

### 4.4 What Intermediate Devices Inspect

Intermediate devices do **not** run all layers — they only unwrap as far up as they need:

| Intermediate Device | Highest Layer Processed | What It Strips / Inspects | What It Leaves Untouched |
| --- | --- | --- | --- |
| **Repeater / Hub** | Layer 1 (Physical) | Electrical/optical signals only | Entire Ethernet frame and everything inside |
| **Layer-2 Switch** | Layer 2 (Data Link) | Reads Destination/Source MAC, verifies FCS, forwards frame (may add/strip 802.1Q VLAN tag) | IP header, TCP/UDP header, application payload |
| **Router** | Layer 3 (Network) | Strips old L2 frame, reads Destination IP, decrements TTL, updates IPv4 header checksum, looks up next hop, **re-encapsulates** in a *brand-new* L2 frame (new MAC addresses & new FCS) for the next link | TCP/UDP headers and application payload |

> [!IMPORTANT]
> Notice that **MAC addresses change at every router hop** (link-local scope), while **source and destination IP addresses remain unchanged** end-to-end (unless a NAT middlebox intentionally rewrites them!).

---

## 5. Header Overhead and Efficiency Formulas

Because every byte spent on headers and trailers cannot carry user data, we measure **protocol efficiency** $\eta$ and **overhead ratio**:

$$\text{Efficiency } (\eta) = \frac{\text{Application Payload Bytes}}{\text{Total Transmitted Bytes}} \times 100\%$$

$$\text{Overhead (\%)} = \frac{\text{Total Header + Trailer + Pad Bytes}}{\text{Total Transmitted Bytes}} \times 100\% = 100\% - \eta$$

Notice the sharp contrast between **small interactive packets** and **large bulk packets** on standard Ethernet (14 B Ethernet header + 4 B FCS = 18 B; 20 B IPv4 header; 20 B TCP header without options; minimum Ethernet frame = 64 B, requiring a minimum 46 B L2 payload):

| Scenario | App Payload | TCP + IPv4 Hdr | Padding | Eth Hdr + FCS | Total Frame | Frame Efficiency | On-Wire *(+20 B)* | Wire Efficiency |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| **1-byte Telnet keystroke** | $1\text{ B}$ | $40\text{ B}$ | $5\text{ B}$ | $18\text{ B}$ | $64\text{ B}$ | $1.56\%$ | $84\text{ B}$ | $1.19\%$ |
| **HTTP GET request** | $100\text{ B}$ | $40\text{ B}$ | $0\text{ B}$ | $18\text{ B}$ | $158\text{ B}$ | $63.29\%$ | $178\text{ B}$ | $56.18\%$ |
| **Full TCP MSS segment** | $1{,}460\text{ B}$ | $40\text{ B}$ | $0\text{ B}$ | $18\text{ B}$ | $1{,}518\text{ B}$ | $96.18\%$ | $1{,}538\text{ B}$ | $94.93\%$ |

*(On-wire overhead in IEEE 802.3 Ethernet adds a 7-byte Preamble, 1-byte Start Frame Delimiter, and 12-byte Interframe Gap = **20 bytes** of physical-layer framing/spacing per frame. Note also that Linux/modern OSes routinely add the 12-byte TCP Timestamp option, making the TCP header 32 B — in that case a 1-byte keystroke yields a 53-byte IP packet, requiring 0 bytes of padding and producing a 71-byte Ethernet frame.)*

---

## 6. MTU and Fragmentation Preview

Every link-layer technology imposes a **Maximum Transmission Unit (MTU)** — the largest L3 payload (excluding the L2 header and trailer) that a single frame may carry:

| Technology | Typical MTU (bytes) | Frame Overhead Notes |
| --- | --- | --- |
| **IEEE 802.3 Ethernet (Standard)** | $1{,}500\text{ B}$ | Frame = $14 + 1500 + 4 = 1{,}518\text{ B}$ (or $1{,}522\text{ B}$ with 4-byte 802.1Q VLAN tag) |
| **Ethernet Jumbo Frames** | $9{,}000\text{ B}$ | Common inside data centers to cut CPU interrupt & header overhead |
| **IEEE 802.11 Wi-Fi** | $2{,}304\text{ B}$ | Often bridged to Ethernet so OS limits IP packets to $1{,}500\text{ B}$ |
| **PPPoE (DSL broadband)** | $1{,}492\text{ B}$ | Ethernet $1500\text{ B} - 8\text{ B}$ PPPoE/PPP header |
| **IPv6 Minimum Required MTU** | $1{,}280\text{ B}$ | Every IPv6-capable link must support at least $1{,}280\text{ B}$ |

**Derived TCP MSS (Maximum Segment Size):** Over standard Ethernet (`MTU = 1500 B`) with 20 B IPv4 and 20 B TCP headers:

$$\text{MSS} = \text{MTU} - \text{IP Header} - \text{TCP Header} = 1500 - 20 - 20 = 1{,}460\text{ B}$$

**What happens when an IP packet exceeds a link's MTU?**
- **IPv4:** Unless the `Don't Fragment (DF)` flag is set, a router may split the packet into multiple smaller **fragments**, each carrying its own IP header and byte offset; only the *destination host* reassembles them (detailed in Module 3).
- **IPv6:** Routers **never** fragment packets in transit. They drop the oversized packet and send back an `ICMPv6 Packet Too Big` message so the sender learns the **Path MTU** and sends smaller packets from the start.

---

## 7. Multiplexing and Demultiplexing

### 7.1 Plain-Language Intuition and Two Directions

**Multiplexing (mux)** is combining multiple independent data streams onto one shared resource (many-to-one). **Demultiplexing (demux)** is the inverse operation: splitting the combined stream back out to each exact intended recipient (one-to-many).

In computer networks, mux/demux happens in **two distinct places**:

1. **Horizontal (Link-Level) Multiplexing:** Multiple hosts or flows share a single physical wire or optical fiber across switching nodes.
2. **Vertical (Protocol-Graph) Multiplexing:** Inside a single end host:
   - **Upward Multiplexing (Outbound):** Many applications (browser, SSH, game) send through TCP and UDP, which both share **IP**, which shares **one NIC**.
   - **Downward Demultiplexing (Inbound):** Frames arriving at that single NIC are inspected layer by layer and delivered up to the *one* exact protocol and process they belong to.

```mermaid
flowchart TB
    A1["Browser Tab 1"] --> T["TCP"]
    A2["SSH Client"] --> T
    A3["DNS Resolver"] --> U["UDP"]
    T --> IP["IP (Single Network Layer)"]
    U --> IP
    IP --> NIC["Single Network Interface Card (Ethernet / Wi-Fi)"]
```

*(Data flows downward for outbound multiplexing and upward for inbound demultiplexing.)*

---

## 8. Classic Link-Level Multiplexing Schemes

Before diving into protocol-level demux keys, it helps to contrast the four fundamental ways multiple streams share a physical link:

| Scheme | Domain Divided | How Sharing Works | Handles Bursty Data? | Wasted Idle Capacity? | Typical Use Case |
| --- | --- | --- | --- | --- | --- |
| **FDM** (Frequency-Division Mux) | Frequency spectrum (analog) | Assigns each channel its own non-overlapping frequency band separated by **guard bands** | Poorly | Yes (idle band stays empty) | FM/AM radio, cable TV, cellular channels |
| **WDM / DWDM** (Wavelength-Division Mux) | Optical wavelength (light color) | FDM for light: sends dozens to hundreds of laser wavelengths simultaneously down one fiber | Poorly (per wavelength) | Yes (per fixed lambda) | Long-haul & undersea fiber backbones |
| **Synchronous TDM** (Time-Division Mux) | Time (fixed slots) | Divides time into repeating frames of fixed-size slots; stream $i$ always owns slot $i$ even if idle | Poorly | Yes (empty slots waste bandwidth) | Legacy T1/E1 voice lines, SONET/SDH |
| **Statistical (Asynchronous) TDM** | Time (on demand) | Allocates slots *dynamically* only to streams that actually have packets to send; attaches address/label headers | **Excellently** | **No** (idle share goes to busy users) | **Packet-switched networks (Ethernet, IP, Internet)** |

> [!NOTE]
> **Why packet switching relies on Statistical TDM:** Human web browsing and software traffic are extremely bursty — a user stays silent 90% of the time and then bursts megabytes at once. Static FDM or Synchronous TDM reserves bandwidth that sits idle most of the time. Statistical multiplexing lets $N$ bursty users share a link whose capacity is far smaller than $N \times \text{Peak Rate}$ (as long as the sum of *average* rates stays below link capacity).

---

## 9. Demultiplexing Keys

How does a protocol layer know *which* upper-layer module or process should receive an incoming payload? It reads a **demultiplexing key (demux key)** embedded inside its header.

### 9.1 Real-World Demux Keys Across Layers

| Layer / Protocol | Header Field Acting as Demux Key | Bit Width | Example Values |
| --- | --- | --- | --- |
| **Ethernet II (Layer 2)** | `EtherType` | 16 bits | `0x0800` → IPv4, `0x0806` → ARP, `0x86DD` → IPv6, `0x8100` → 802.1Q VLAN tag |
| **IPv4 (Layer 3)** | `Protocol` *(IPv6: `Next Header`)* | 8 bits | `1` → ICMP, `6` → TCP, `17` → UDP, `47` → GRE, `89` → OSPF, `132` → SCTP |
| **UDP (Layer 4)** | `Destination Port` *(with Dst IP)* | 16 bits | `53` → DNS, `67/68` → DHCP, `123` → NTP, `161` → SNMP |
| **TCP (Layer 4)** | Full **4-tuple**: `(Src IP, Src Port, Dst IP, Dst Port)` | $32+16+32+16 = 96\text{ bits}$ | `80` → HTTP, `443` → HTTPS, `22` → SSH, `25` → SMTP |

### 9.2 Step-by-Step Demux Walkthrough (RRP & MSP over HHP)

Suppose Host 1 runs two applications (`App A` and `App B`) over **RRP**, and `App C` over **MSP**. Both RRP and MSP sit on **HHP**:

1. **Sender (Host 1):** When `App A` sends a message, RRP inserts `App A`'s key into the RRP header; HHP inserts `RRP`'s key (say `1`) into the HHP header. When `App C` sends via MSP, HHP inserts `MSP`'s key (say `2`).
2. **Stage 1 Demux (Host 2 HHP):** HHP receives an arriving frame, strips the HHP header, inspects the HHP demux key:
   - Key `1` → deliver payload to **RRP**.
   - Key `2` → deliver payload to **MSP**.
3. **Stage 2 Demux (Host 2 RRP):** RRP strips its header, reads its own demux key, and routes the payload specifically to `App A` (not `App B`).

### 9.3 Why There Is No Universal Demux Key Format

Protocol suites intentionally do *not* mandate one universal demux key format because layers differ wildly in scale and connection state:

1. **Different Field Widths:** Commonly **8 bits** (up to $2^8 = 256$ values — plenty for IP's upper protocols like TCP, UDP, ICMP), **16 bits** (up to $2^{16} = 65{,}536$ values — needed for Ethernet EtherTypes and TCP/UDP ports), or **32 bits** (for massive multi-tenant namespaces like MPLS/VXLAN/tunnel IDs).
2. **Single Key vs. Paired Keys:**
   - *Stateless / connectionless* demux uses a **single key** (for example, IP uses just `Protocol`; UDP identifies a socket using `(Dst IP, Dst Port)`). Thus two different clients sending UDP packets to `10.0.0.5:53` land on the *same* DNS server socket.
   - *Connection-oriented* demux uses a **pair of keys** (source *and* destination — specifically TCP's 4-tuple `(Src IP, Src Port, Dst IP, Dst Port)`). That way, two browser tabs on the same client opening port `54100` and port `54101` to the same server `93.184.216.34:443` get **two completely separate sockets** at the server!

> [!WARNING]
> **Key Registry Collision Problem:** If two independent protocol designers picked the exact same 8-bit IP `Protocol` number (say, `200`), receiving routers and hosts could not tell the two protocols apart. That is why **IANA** centrally registers standardized EtherTypes (with IEEE), IP protocol numbers, and well-known TCP/UDP ports.

---

## 10. Fully Worked Examples

### Example 1: Byte-by-Byte Encapsulation Trace of an HTTP GET Request

**Problem:** An HTTP client sends a $100\text{-byte}$ `GET` request over TCP (no options), IPv4 (no options), and standard Ethernet II (no VLAN tag). Calculate the exact PDU size at each layer, percentage overhead, and efficiency (both frame-level and physical on-wire).

**Solution:**
1. **Application Layer (HTTP):** Payload $= 100\text{ B}$.
2. **Transport Layer (TCP):** Adds $20\text{ B}$ TCP header $\implies$ Segment $= 100 + 20 = 120\text{ B}$.
3. **Network Layer (IPv4):** Adds $20\text{ B}$ IPv4 header $\implies$ Packet $= 120 + 20 = 140\text{ B}$.
4. **Data Link Layer (Ethernet II):** Check minimum payload: $140\text{ B} \ge 46\text{ B}$, so **0 B padding**. Adds $14\text{ B}$ header (6 B dst MAC + 6 B src MAC + 2 B EtherType `0x0800`) and $4\text{ B}$ FCS trailer $\implies$ Frame $= 140 + 14 + 4 = 158\text{ B}$.
   - Total frame overhead $= 20 + 20 + 14 + 4 = 58\text{ B}$.
   - Frame efficiency $= \frac{100}{158} \times 100\% = \mathbf{63.29\%}$ (overhead $= \mathbf{36.71\%}$).
5. **Physical Layer (on wire):** Adds $7\text{ B}$ Preamble + $1\text{ B}$ SFD + $12\text{ B}$ Interframe Gap $= 20\text{ B}$ $\implies$ On-wire equivalent $= 158 + 20 = 178\text{ B}$.
   - On-wire efficiency $= \frac{100}{178} \times 100\% = \mathbf{56.18\%}$.

### Example 2: 1-Byte Interactive Keystroke (Why Padding Exists)

**Problem:** A Telnet user presses a single character (`1 B` payload) over TCP (20 B), IPv4 (20 B), and Ethernet II (`14 B` header, `4 B` FCS, minimum frame `64 B`). Compute padding, total frame bytes, and frame efficiency.

**Solution:**
1. TCP segment $= 1 + 20 = 21\text{ B}$.
2. IPv4 packet $= 21 + 20 = 41\text{ B}$.
3. Ethernet II requires a minimum payload of $64 - 14 - 4 = 46\text{ B}$ (for reliable collision detection in classic CSMA/CD). Since $41 < 46$, Ethernet inserts:
   $$\text{Padding} = 46 - 41 = \mathbf{5\text{ B}}$$
4. Total Ethernet frame $= 14 + 41 + 5 + 4 = \mathbf{64\text{ B}}$ (on wire: $64 + 20 = \mathbf{84\text{ B}}$).
5. Frame efficiency $= \frac{1}{64} \times 100\% = \mathbf{1.56\%}$ (on-wire efficiency $= \frac{1}{84} \times 100\% = \mathbf{1.19\%}$). Almost $99\%$ of link capacity is pure overhead!

### Example 3: Sending a 5,000-Byte Application Message over 1,500-Byte MTU Ethernet

**Problem:** An application sends $5{,}000\text{ B}$ over TCP (20 B header), IPv4 (20 B header), and Ethernet (`MTU = 1500 B`, `14 B` header + `4 B` FCS). How many TCP segments/frames are sent, what are their exact sizes, and what is the total frame efficiency and on-wire efficiency?

**Solution:**
1. **Compute MSS:** $\text{MSS} = 1500 - 20 - 20 = 1{,}460\text{ B}$.
2. **Number of segments:** $\lceil 5000 / 1460 \rceil = \lceil 3.4247 \rceil = \mathbf{4\text{ segments}}$.
   - Segments 1, 2, 3: $1{,}460\text{ B}$ payload each ($3 \times 1{,}460 = 4{,}380\text{ B}$).
   - Segment 4: $5{,}000 - 4{,}380 = \mathbf{620\text{ B}}$ payload.
3. **Check padding on Segment 4:** IPv4 packet size $= 620 + 40 = 660\text{ B} \ge 46\text{ B}$ $\implies$ no padding.
4. **Total frame bytes:**
   - Each full frame: $14 + 20 + 20 + 1460 + 4 = 1{,}518\text{ B}$ ($\times 3 = 4{,}554\text{ B}$).
   - Last frame: $14 + 20 + 20 + 620 + 4 = 678\text{ B}$.
   - Total frame bytes $= 4{,}554 + 678 = \mathbf{5{,}232\text{ B}}$ (equivalently $5{,}000 + 4 \times 58 = 5{,}232\text{ B}$).
5. **Frame efficiency:** $\frac{5000}{5232} \times 100\% = \mathbf{95.57\%}$.
6. **On-wire efficiency** (add $4 \times 20 = 80\text{ B}$ for Preamble/SFD/IFG): $\frac{5000}{5312} \times 100\% = \mathbf{94.13\%}$.

### Example 4: Demultiplexing Incoming Packets at a Busy Server

**Problem:** A server with IP `10.0.0.1` runs an HTTPS web server (`TCP/443`) and a DNS server (`UDP/53`). Three Ethernet frames arrive:
- Frame 1: `EtherType=0x0800`, `IP.Protocol=6`, `Src=(192.0.2.10, 50123)`, `Dst=(10.0.0.1, 443)`
- Frame 2: `EtherType=0x0800`, `IP.Protocol=6`, `Src=(192.0.2.10, 50124)`, `Dst=(10.0.0.1, 443)`
- Frame 3: `EtherType=0x0800`, `IP.Protocol=17`, `Src=(192.0.2.10, 61000)`, `Dst=(10.0.0.1, 53)`

Trace the demux path for all three frames.

**Solution:**
1. **Stage 1 (Ethernet L2):** All three have `EtherType = 0x0800`, so all three pass upward to **IPv4**.
2. **Stage 2 (IPv4 L3):**
   - Frames 1 & 2 have `Protocol = 6` → passed upward to **TCP**.
   - Frame 3 has `Protocol = 17` → passed upward to **UDP**.
3. **Stage 3 (Transport L4):**
   - **TCP** matches by full **4-tuple**: Frame 1 goes to connected socket `(192.0.2.10:50123 -> 10.0.0.1:443)`, and Frame 2 goes to a *different* connected socket `(192.0.2.10:50124 -> 10.0.0.1:443)` — even though both come from the same client IP and hit the same server port `443`!
   - **UDP** matches by **2-tuple** `(Dst IP, Dst Port)` = `(10.0.0.1, 53)`: Frame 3 goes straight to the single listening DNS socket.

### Example 5: Synchronous TDM vs. Statistical TDM Sizing

**Problem:** Four users share one link. Each user bursts at $100\text{ kbps}$ whenever active, and is active only $25\%$ of the time independently.
1. What link rate is required by **Synchronous TDM**?
2. What is the average aggregate demand under **Statistical TDM**?

**Solution:**
1. **Synchronous TDM** permanently reserves a $100\text{ kbps}$ slot for each user even when idle: $4 \times 100 = \mathbf{400\text{ kbps}}$.
2. **Statistical TDM** average aggregate rate: $4 \times (100\text{ kbps} \times 0.25) = \mathbf{100\text{ kbps}}$. A link of e.g. $200\text{ kbps}$ (with small packet buffers to absorb simultaneous bursts) easily handles all four users at **half** the cost of Synchronous TDM!

---

## 11. Common Mistakes and Misconceptions

1. **"An Ethernet frame is limited to 1,500 bytes total."**
   - *Why it tricks students:* Hearing "Ethernet MTU = 1500" constantly.
   - *Reality:* `1,500 B` is the maximum **L3 payload** (IP packet). Adding the 14 B header + 4 B FCS gives **1,518 B** (or **1,522 B** with an 802.1Q VLAN tag).
2. **"Routers never modify any part of a frame/packet."**
   - *Why it tricks students:* Thinking intermediate nodes only pass data upward/downward unchanged.
   - *Reality:* A router *replaces* the entire L2 header and trailer (new source/destination MACs and recalculated FCS) and modifies the IPv4 header (`TTL` decremented by 1, header checksum recomputed).
3. **"TCP demultiplexes incoming segments using only the destination port."**
   - *Why it tricks students:* True for *UDP* (usually 2-tuple `(Dst IP, Dst Port)`), so students generalize it to TCP.
   - *Reality:* Connected TCP sockets are uniquely identified by the **4-tuple** `(Src IP, Src Port, Dst IP, Dst Port)` so one server port (`443`) can serve thousands of simultaneous clients independently.
4. **"Headers are visible inside `recv()` at the receiving application."**
   - *Why it tricks students:* Seeing headers in Wireshark captures.
   - *Reality:* Each layer strips its own header during de-encapsulation. Standard sockets hand the application *only* the untouched application payload. (Only raw sockets / packet sniffers capture lower-layer headers.)
5. **"Ignoring Ethernet minimum padding when calculating 1-byte overhead."**
   - *Why it tricks students:* Computing `1 + 20 + 20 + 18 = 59 B` blindly.
   - *Reality:* Standard Ethernet enforces a **64-byte minimum frame** (46-byte minimum payload), so 5 bytes of padding are inserted, making the frame **64 B** (not 59 B)!

---

## 12. Exam Notes

### Memorisation Checklist

- [ ] $\text{PDU}_k = \text{Header}_k + \text{SDU}_k + \text{Trailer}_k$; $\text{SDU}_k = \text{PDU}_{k+1}$
- [ ] PDU names: Message/Data (L7) → Segment/Datagram (L4) → Packet (L3) → Frame (L2) → Bits (L1)
- [ ] Why trailer? On-the-fly hardware CRC/FCS calculation without buffering whole frame first
- [ ] MAC changes hop-by-hop; IP stays end-to-end (absent NAT)
- [ ] Ethernet II: 14 B hdr + 4 B FCS = 18 B; min payload 46 B (min frame 64 B); max payload/MTU 1500 B (max frame 1518 B; 1522 B w/ VLAN); +20 B physical wire overhead (8 B preamble/SFD + 12 B IFG)
- [ ] TCP MSS over IPv4 Ethernet = $1500 - 20 - 20 = 1460\text{ B}$
- [ ] Mux schemes: FDM, WDM/DWDM, Synchronous TDM (fixed slots, wastes idle), Statistical TDM (dynamic, packet switching)
- [ ] Demux keys: EtherType (16b: `0x0800` IPv4, `0x0806` ARP, `0x86DD` IPv6), IPv4 Protocol (8b: `1` ICMP, `6` TCP, `17` UDP), TCP 4-tuple vs UDP 2-tuple

### Likely Exam Questions & Short Answers

1. **Distinguish between SDU, PCI, and PDU.**
   An SDU is the data passed down from the upper layer (payload); PCI is the control information added by the current layer (header and optional trailer); the PDU is their combination ($\text{PCI} + \text{SDU}$) exchanged with the remote peer layer.
2. **Why does Ethernet append a CRC error check as a *trailer* rather than placing it in the *header*?**
   So the transmitter's network card can compute the CRC progressively as payload bytes stream out onto the wire and append the 4-byte result at the end, eliminating the delay and memory of buffering the entire frame before starting transmission.
3. **Name the demultiplexing keys used by Ethernet, IPv4, UDP, and TCP.**
   Ethernet uses the 16-bit `EtherType`; IPv4 uses the 8-bit `Protocol` field (IPv6 uses `Next Header`); UDP demultiplexes using the destination `(IP, port)` pair; connected TCP uses the full 4-tuple `(src IP, src port, dst IP, dst port)`.
4. **Why is there no single universal demux key format across all protocols?**
   Because layers differ in how many upper entities they distinguish (requiring 8-, 16-, or 32-bit widths) and whether they are connectionless (single destination key) or connection-oriented (pair of source and destination keys to track separate concurrent sessions).
5. **What happens to lower-layer headers as a packet crosses a Layer-3 router?**
   The router strips the incoming Layer-2 frame header/trailer, inspects and updates the Layer-3 IP header (decrements TTL, updates checksum), chooses the outgoing link, and wraps the packet in a brand-new Layer-2 frame with updated MAC addresses and FCS.
6. **Calculate the frame efficiency for sending 1,460 B of TCP payload over IPv4 (20 B) and Ethernet (18 B total overhead).**
   Total frame $= 1460 + 20 + 20 + 18 = 1518\text{ B}$; efficiency $= 1460 / 1518 \times 100\% = 96.18\%$.
7. **Why do packet-switched networks use statistical TDM instead of synchronous TDM?**
   Computer traffic is bursty. Synchronous TDM leaves each node's dedicated slot empty whenever it is idle, whereas statistical TDM dynamically assigns link bandwidth on demand only to active flows carrying packets, maximizing utilization.
8. **How does IPv6 handle a packet larger than the next link's MTU differently from IPv4?**
   Unlike IPv4 routers (which may fragment oversized packets unless `DF=1`), IPv6 routers never fragment packets; they drop the packet and return an `ICMPv6 Packet Too Big` message so the source shrinks its packets via Path MTU Discovery.
