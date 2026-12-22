---
title: "Multiple Access Protocols"
summary: "Covers the taxonomy of MAC protocols, Pure and Slotted ALOHA throughput derivations with plot graph, 1/non/p-persistent CSMA, CSMA/CD vs CSMA/CA, controlled access (Reservation, Polling, Token Passing), channelization (FDMA, TDMA, CDMA with worked Walsh-code example), and master comparison table."
---

# Multiple Access Protocols

When dozens of laptops, sensors, or phones share a **single broadcast medium** (a Wi-Fi channel, a coax cable, a satellite transponder), simultaneous transmissions collide and destroy each other. **Multiple Access Control (MAC)** protocols decide *who gets to speak, when, and how collisions are avoided or resolved*.

---

## 1. Taxonomy of Multiple Access Protocols

```mermaid
flowchart TB
    MAC["Multiple Access Protocols (MAC)"]
    RA["Random Access (Contention)"]
    CA["Controlled Access (Taking Turns)"]
    CH["Channelization (Partitioning)"]

    MAC --> RA
    MAC --> CA
    MAC --> CH

    RA --> AL["Pure & Slotted ALOHA"]
    RA --> CS["CSMA (1 / non / p-persistent)"]
    RA --> CD["CSMA/CD (Ethernet)"]
    RA --> CW["CSMA/CA (Wi-Fi)"]

    CA --> RS["Reservation"]
    CA --> PL["Polling"]
    CA --> TK["Token Passing"]

    CH --> FD["FDMA"]
    CH --> TD["TDMA"]
    CH --> CM["CDMA (Walsh Codes)"]
```

- **Random Access:** No station owns the link; any station transmits whenever ready and resolves collisions via backoff.

- **Controlled Access:** Stations consult one another (or a master) so only one transmits at a time — zero collisions.

- **Channelization:** Bandwidth is statically divided into orthogonal slices by frequency, time, or spreading code.

---

## 2. Random Access: Pure ALOHA and Slotted ALOHA

Invented at the University of Hawaii (1970) to link island computers by radio.

### 2.1 Pure ALOHA (Unslotted)

- **Rule:** Transmit immediately whenever a frame is ready. If no ACK arrives after timeout, wait a random backoff and resend.

- **Vulnerable time:** Suppose a frame takes $T_{\text{fr}}$ seconds to transmit.
  - A frame starting at $t_0$ collides with **any** frame starting in $(t_0 - T_{\text{fr}},\; t_0 + T_{\text{fr}})$.
  - **Vulnerable window $= 2\,T_{\text{fr}}$**.

- **Throughput derivation:**
  - Let $G$ = average number of frame attempts (new + retransmitted) generated per $T_{\text{fr}}$ (Poisson arrivals).
  - Probability that **0** other frames start during window $2\,T_{\text{fr}}$ is $P_0 = e^{-2G}$.
  - Throughput $S$ = offered load $\times$ success probability:

$$S_{\text{pure}} = G\,e^{-2G}$$

- **Peak throughput:** Set $\frac{dS}{dG} = e^{-2G}(1 - 2G) = 0 \implies G^* = \frac{1}{2}$:

$$S_{\text{max, pure}} = \frac{1}{2}\,e^{-1} \approx \mathbf{0.1839 \;(18.4\%)}$$

---

### 2.2 Slotted ALOHA

- **Rule:** Divide time into synchronized slots of exact length **$T_{\text{fr}}$**. Stations may start transmitting **only at the beginning of a slot**.

- **Vulnerable time:** Cut in **half** $\rightarrow$ **$1\,T_{\text{fr}}$** (only frames starting in the *same* slot collide!).

- **Throughput derivation:**
  - Probability of **0** other frames in the same slot is $e^{-G}$:

$$S_{\text{slotted}} = G\,e^{-G}$$

- **Peak throughput:** Set $\frac{dS}{dG} = e^{-G}(1 - G) = 0 \implies G^* = 1$:

$$S_{\text{max, slotted}} = 1 \cdot e^{-1} \approx \mathbf{0.3679 \;(36.8\%)}$$

*(Doubles Pure ALOHA's capacity, at the cost of requiring global slot clock synchronization!)*

### 2.3 ALOHA Throughput Plot ($S$ vs. Offered Load $G$)

Compare **Slotted ALOHA** ($y = x e^{-x}$, peak `0.368` at `x = 1.0`) and **Pure ALOHA** ($y = x e^{-2x}$, peak `0.184` at `x = 0.5`):

```plot
x: 0, 4
y: 0, 0.42
y = x * exp(-x)
y = x * exp(-2 * x)
```

- **Worked numerical:** A $200\text{ kbps}$ ALOHA channel carries $200\text{-bit}$ frames ($T_{\text{fr}} = 1\text{ ms} \implies 1{,}000\text{ frames/s}$ capacity).
  - **Pure ALOHA max:** $1{,}000 \times 0.1839 \approx \mathbf{183.9\text{ frames/s}}$ ($36.8\text{ kbps}$).
  - **Slotted ALOHA max:** $1{,}000 \times 0.3679 \approx \mathbf{367.9\text{ frames/s}}$ ($73.6\text{ kbps}$).

---

## 3. CSMA Persistence Strategies ("Listen Before Talking")

**CSMA** (*Carrier Sense Multiple Access*) cuts collisions dramatically by sensing the channel *before* sending. (Collisions still happen because of **propagation delay**: B starts before A's wave reaches B!)

| Variant | If Channel Is Idle | If Channel Is Busy | Key Trade-Off |
| --- | --- | --- | --- |
| **1-Persistent** | Transmit immediately ($p = 1$) | Wait continuously until idle, then send with $p = 1$ | High collision risk when 2+ stations wait; used in Ethernet |
| **Non-Persistent** | Transmit immediately | Back off a **random** time, then sense again | Lower collisions; higher idle delay / wasted wait |
| **$p$-Persistent** *(slotted)* | Send with prob $p$; defer 1 slot with $1 - p$ | Wait until idle, then apply rule at slot edges | Balances delay vs. collisions (e.g., $p = 1/N$ for $N$ waiters) |

---

## 4. CSMA/CD vs. CSMA/CA

| Aspect | CSMA/CD *(Collision Detection)* | CSMA/CA *(Collision Avoidance)* |
| --- | --- | --- |
| **Core motto** | "Listen *while* talking" | "Reserve & dodge *before* talking" |
| **Where used** | Classic half-duplex wired Ethernet (802.3) | Wireless Wi-Fi (IEEE 802.11) |
| **Can sense collisions while TX?** | **Yes** (wired voltage spike) | **No** (own radio drowns weak incoming wave!) |
| **Key mechanisms** | Abort + 32-bit jam + BEB backoff | **IFS** (`DIFS`/`SIFS`), random backoff, explicit **ACK**, optional **RTS/CTS** + **NAV** |
| **Handles hidden/exposed nodes?** | Not needed (single wire) | **Yes** (via RTS/CTS virtual carrier sense) |

### Why Wireless Needs CSMA/CA (Two Geometry Problems)

- **Hidden Terminal Problem:**
  - Nodes `A` and `C` both reach `B`, but **cannot hear each other**.
  - `A` sends to `B`. `C` senses the air as idle and also sends to `B` $\rightarrow$ **collision at `B`!**
  - **Fix (RTS/CTS):** `A` sends short **RTS** (with duration); `B` replies **CTS** (repeating duration). `C` hears `CTS` and sets its **NAV** (*Network Allocation Vector*) countdown timer, staying silent until `DATA + ACK` completes!

- **Exposed Terminal Problem:**
  - `B` sends to `A` (`A <- B   C -> D`). `C` hears `B` and **needlessly delays** sending to `D`, even though `C -> D` would *not* collide at `A`!

- **Interframe Spaces:**
  - **SIFS** (*Short IFS*): shortest gap — high-priority replies (`CTS`, `ACK`) always win the air first.
  - **DIFS** (*Distributed IFS*): longer gap — new `DATA` frames must wait DIFS + random backoff before transmitting.

---

## 5. Controlled Access (Taking Turns — Collision-Free)

- **Reservation:**
  - Time is divided into intervals; each interval starts with a short **reservation mini-slot frame** (1 bit per station).
  - Stations raise their bit to reserve a data slot, then transmit in strict reserved order — zero data collisions!

- **Polling (Master / Primary–Secondary):**
  - Central controller invites each secondary sequentially (**POLL** frame to send, **SELECT** frame to receive).
  - **Drawbacks:** Polling overhead on idle nodes; **controller is a SPOF**.

- **Token Passing (Ring / Logical Ring):**
  - A special control frame (the **token**) circulates station to station.
  - Hold token = permission to transmit; finish and release token to next neighbor.
  - **Strengths:** Fair, deterministic max wait, zero collisions under heavy load (used in legacy Token Ring / FDDI).
  - **Drawbacks:** Lost/duplicate token recovery needed; ring maintenance latency.

---

## 6. Channelization: FDMA, TDMA, and CDMA

### 6.1 FDMA & TDMA

- **FDMA (Frequency-Division Multiple Access):** Splits spectrum into non-overlapping frequency bands separated by **guard bands** (e.g., AM/FM radio, 1G cellular). Idle band stays wasted.

- **TDMA (Time-Division Multiple Access):** All stations use the full frequency band, taking turns in fixed repeating **time slots** separated by **guard times** (e.g., 2G GSM). Requires tight clock sync; idle slot stays wasted.

### 6.2 CDMA (Code-Division Multiple Access)

- **Core intuition:** Imagine 10 people talking in the **exact same room at the exact same time** — each pair speaking a *different language*. Your brain tunes into your partner's language and treats everyone else as harmless background murmur!

- **Math (Walsh / Chipping Codes):**
  - Assign each station $i$ a unique **orthogonal bipolar chip vector** $C_i$ of length $m$ (elements $\in \{+1, -1\}$).
  - **Orthogonality property:**

$$C_i \cdot C_j = \begin{cases} m & \text{if } i = j \\ 0 & \text{if } i \ne j \end{cases}$$

  - **Bit encoding:** Send bit `1` as **$+C_i$**, bit `0` as **$-C_i$**, silent as **`0`**.
  - **Superposition on channel:** Linear sum of all stations: $D = \sum_i d_i C_i$.
  - **Decoding Station $j$:** Take inner product and divide by $m$:

$$\frac{D \cdot C_j}{m} = \begin{cases} +1 & \implies \text{sent bit } \mathbf{1} \\ -1 & \implies \text{sent bit } \mathbf{0} \\ 0 & \implies \text{station was silent} \end{cases}$$

### Worked 4-Station CDMA Example (Python-Verified)

- **Assigned orthogonal Walsh codes ($m = 4$):**
  - `A`: $C_1 = [+1, +1, +1, +1]$
  - `B`: $C_2 = [+1, -1, +1, -1]$
  - `C`: $C_3 = [+1, +1, -1, -1]$
  - `D`: $C_4 = [+1, -1, -1, +1]$

- **Inputs this bit interval:** `A = 1 (+1)`, `B = 0 (-1)`, `C = silent (0)`, `D = 1 (+1)`.

- **Encode & sum on shared channel:**
  - `A`: $[+1, +1, +1, +1]$
  - `B`: $[-1, +1, -1, +1]$
  - `C`: $[0, 0, 0, 0]$
  - `D`: $[+1, -1, -1, +1]$
  - **Composite signal $D$:** $[+1, +1, -1, +3]$.

- **Decode every station at receiver ($\frac{D \cdot C_i}{4}$):**
  - **Station A:** $\frac{(1)(1)+(1)(1)+(-1)(1)+(3)(1)}{4} = \frac{4}{4} = \mathbf{+1 \implies \text{bit } 1}$
  - **Station B:** $\frac{(1)(1)+(1)(-1)+(-1)(1)+(3)(-1)}{4} = \frac{-4}{4} = \mathbf{-1 \implies \text{bit } 0}$
  - **Station C:** $\frac{(1)(1)+(1)(1)+(-1)(-1)+(3)(-1)}{4} = \frac{0}{4} = \mathbf{0 \implies \text{silent}}$
  - **Station D:** $\frac{(1)(1)+(1)(-1)+(-1)(-1)+(3)(1)}{4} = \frac{4}{4} = \mathbf{+1 \implies \text{bit } 1}$

---

## 7. Master MAC Comparison Table

| Protocol | Category | Max Efficiency / Behavior | Collisions? | Handles Bursty Traffic? | Sync Needed? | Typical Use |
| --- | --- | --- | --- | --- | --- | --- |
| **Pure ALOHA** | Random | **$18.4\%$** ($G = 0.5$) | Yes | Good (light load) | No | Early radio / RFID |
| **Slotted ALOHA** | Random | **$36.8\%$** ($G = 1.0$) | Yes | Good (light load) | Slot clock | Satellite / cellular RACH |
| **CSMA/CD** | Random | High (low $a$) | Yes (detected) | Excellent | No | Legacy wired Ethernet |
| **CSMA/CA** | Random | Moderate–High | Minimized (ACK) | Good | No | Wi-Fi (IEEE 802.11) |
| **Polling** | Controlled | High (small overhead) | **No** | Moderate | Master-driven | Legacy multipoint, Bluetooth |
| **Token Passing** | Controlled | Very high (heavy load) | **No** | Moderate | Token | Token Ring, FDDI |
| **FDMA / TDMA** | Channelization | $100\%$ if all busy | **No** | Poor (idle wasted) | TDMA: Yes | Radio, GSM (2G) |
| **CDMA** | Channelization | High (soft capacity limit) | **No** (orthog.) | Moderate | Chip clock | 3G (UMTS/CDMA2000), GPS |

---

## 8. Common Mistakes and Misconceptions

- **Mistake 1: Swapping Pure and Slotted ALOHA formulas.**
  - *Fix:* **Pure** has the **$2\times$ wider** vulnerable period $\rightarrow Ge^{-2G}$ (peak **$18.4\%$** at $G = 0.5$). **Slotted** has **$1\times$** $\rightarrow Ge^{-G}$ (peak **$36.8\%$** at $G = 1.0$).

- **Mistake 2: Thinking CSMA eliminates collisions completely.**
  - *Fix:* Non-zero **propagation delay** lets station B hear an idle line *after* A already started sending.

- **Mistake 3: Forgetting to divide by $m$ when decoding CDMA.**
  - *Fix:* $C_i \cdot C_i = m$ (chip count), so always compute $(D \cdot C_i) / m$ to recover `+1`, `-1`, or `0`.

- **Mistake 4: Thinking `RTS/CTS` completely eliminates collisions in Wi-Fi.**
  - *Fix:* Two hidden stations can still collide while sending short **RTS** frames simultaneously — though losing a tiny RTS costs far less than losing a large `DATA` frame!

---

## 9. Exam Notes

### Memorisation Checklist

- [ ] 3 MAC classes: *Random Access*, *Controlled Access*, *Channelization*
- [ ] Pure ALOHA: vulnerable $2T_{\text{fr}}$, $S = Ge^{-2G}$, max **$18.4\%$** ($G = 0.5$)
- [ ] Slotted ALOHA: vulnerable $T_{\text{fr}}$, $S = Ge^{-G}$, max **$36.8\%$** ($G = 1.0$)
- [ ] CSMA variants: 1-persistent, non-persistent, $p$-persistent
- [ ] CSMA/CD (wired, listen while TX) vs CSMA/CA (wireless, RTS/CTS, NAV, SIFS < DIFS)
- [ ] Hidden node (`A -> B <- C`, solved by CTS/NAV) vs Exposed node (`A <- B  C -> D`)
- [ ] CDMA: orthogonal Walsh codes ($C_i \cdot C_j = 0$, $C_i \cdot C_i = m$); decode = $(D \cdot C_i) / m$

### Likely Exam Questions & Short Answers

1. **Derive the maximum throughput of Pure ALOHA and Slotted ALOHA.**
   Pure ALOHA has vulnerable window $2T_{\text{fr}} \implies S = Ge^{-2G}$; setting $dS/dG = 0$ gives $G = 0.5$, $S_{\max} = \frac{1}{2e} \approx 18.4\%$. Slotted ALOHA halves the window to $T_{\text{fr}} \implies S = Ge^{-G}$, max at $G = 1$, $S_{\max} = \frac{1}{e} \approx 36.8\%$.

2. **Explain the hidden terminal problem and how RTS/CTS resolves it.**
   `A` and `C` both reach `B` but not each other; `C` thinks the medium is idle while `A` sends to `B`, causing collisions at `B`. When `A` sends `RTS` and `B` replies `CTS`, `C` hears `CTS` and sets its NAV timer to stay silent for the entire `DATA + ACK` exchange.

3. **Why is SIFS shorter than DIFS in IEEE 802.11?**
   So ongoing high-priority control responses (`CTS`, `ACK`) always seize the channel before any new station waiting DIFS can start competing, completing the current exchange cleanly.

4. **Decode Station B (`[+1, -1, +1, -1]`) from composite CDMA signal `[+1, +1, -1, +3]`.**
   Inner product $= (1)(1) + (1)(-1) + (-1)(1) + (3)(-1) = -4$; divide by $m = 4 \implies -1 \implies$ Station B sent bit **`0`**.

5. **Classify ALOHA, Token Ring, Polling, and CDMA into the three MAC categories.**
   ALOHA = Random Access; Token Ring & Polling = Controlled Access (Taking Turns); CDMA = Channelization.
