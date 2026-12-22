---
title: "Quality of Service"
summary: "Application requirements, token and leaky bucket shaping, IntServ with RSVP, DiffServ per-hop behaviours, admission control, policing, MPLS and jitter buffers."
---

# Quality of Service

**Best effort** treats every packet alike. **Quality of Service (QoS)** lets the network give some traffic predictable treatment.

---

## 1. The Four Metrics

| Metric | Meaning |
| --- | --- |
| **Bandwidth** | Sustained data rate |
| **Delay** | Time from sender to receiver |
| **Jitter** | Variation in delay |
| **Loss** | Fraction of packets not delivered |

### Application requirements

| Application | Bandwidth | Delay sensitivity | Jitter sensitivity | Loss tolerance |
| --- | --- | --- | --- | --- |
| Email | Low | Low | Low | None (TCP recovers) |
| Web browsing | Moderate, bursty | Medium | Low | None |
| VoIP | Low (tens of kbps) | **High** (about 150 ms one way) | **High** | Small loss acceptable |
| Streaming video | High | Low to medium (buffered) | Medium | Some |
| Video conferencing | High | **High** | **High** | Some |
| Online gaming | Low | **Very high** | High | Some |

**Classes of application:**

- **Elastic:** works at any rate, just slower (email, file transfer).
- **Real-time:** data is useless if late. Some are **tolerant** of loss, others not. Some can **adapt** their rate or playback point.

---

## 2. Traffic Shaping

A flow is described by its **average rate** and **burstiness**. Shaping makes traffic conform before it enters the network.

### Leaky bucket

- Packets enter a queue (the bucket) and leave at a **constant rate** $r$.
- If the bucket is full, arrivals are dropped.
- Output is smooth, and bursts are never passed on.

### Token bucket

- Tokens arrive at rate $r$ into a bucket of depth $b$.
- Sending $n$ bytes consumes $n$ tokens.
- Unused tokens **accumulate** up to $b$, so an idle flow may later burst.

**Amount sent in any interval of length $T$:**

$$\text{data} \le b + r T$$

**Longest burst at peak rate** $C > r$:

$$t_{burst} = \frac{b}{C - r}, \qquad \text{data in burst} = C \times t_{burst}$$

```mermaid
flowchart LR
    GEN["Tokens at rate r"] --> BUCKET["Bucket, depth b"]
    PKT["Arriving packets"] --> GATE["Gate: enough tokens?"]
    BUCKET --> GATE
    GATE -->|"yes"| OUT["Send"]
    GATE -->|"no"| WAIT["Wait or drop"]
```

| Feature | Leaky bucket | Token bucket |
| --- | --- | --- |
| Output | Constant rate | Average $r$ with bursts up to $b$ |
| Saves up credit when idle | No | Yes |
| Full bucket means | Packets are dropped | Extra tokens are discarded |
| Good for | Strict smoothing | Bursty sources with a bounded average |

---

## 3. Worked Comparison

### Continuous form

A 4 MB burst arrives at once. $r = 2$ MB/s, bucket $b = 1$ MB (initially full), peak line rate $C = 10$ MB/s.

**Leaky bucket** (queue large enough, drains at 2 MB/s): $4/2 =$ **2.0 s**.

**Token bucket:**

- Full speed lasts $t = 1/(10 - 2) = 0.125$ s and sends $10 \times 0.125 = 1.25$ MB.
- The remaining 2.75 MB leaves at 2 MB/s, taking 1.375 s.
- Total = **1.5 s**.

### Slot-by-slot form

Rate 1 packet per slot. Arrivals: 6 packets in slot 0 and 4 in slot 5. Token bucket depth 4 (starts full). Leaky bucket queue capacity 8.

| Slot | Arrive | Token: sent | Token: waiting | Leaky: sent | Leaky: waiting |
| --- | --- | --- | --- | --- | --- |
| 0 | 6 | **4** | 2 | 1 | 5 |
| 1 | 0 | 1 | 1 | 1 | 4 |
| 2 | 0 | 1 | 0 | 1 | 3 |
| 3 | 0 | 0 | 0 | 1 | 2 |
| 4 | 0 | 0 | 0 | 1 | 1 |
| 5 | 4 | **3** | 1 | 1 | 4 |
| 6 | 0 | 1 | 0 | 1 | 3 |
| 7 | 0 | 0 | 0 | 1 | 2 |

The token bucket passes bursts (4, then 3). The leaky bucket stays at 1 per slot.

---

## 4. Integrated Services (IntServ)

**Per-flow reservations** (the fine-grained approach).

**Service classes:**

| Class | Promise |
| --- | --- |
| **Guaranteed service** | Firm upper bound on queuing delay and no loss for conforming packets |
| **Controlled load** | Behaves like a lightly loaded best-effort network, with no numeric guarantee |

**Mechanisms needed:**

- **Flowspec:** a **TSpec** (traffic, a token bucket) and an **RSpec** (the service wanted).
- **Admission control:** can the request be met without breaking existing promises?
- **Resource reservation protocol (RSVP).**
- **Classifier and scheduler** (for example WFQ) in each router.

For a flow with token bucket $(r, b)$ given a WFQ rate $R \ge r$, the fluid-model queuing delay is at most about $b/R$. Example: $b = 100$ kbit and $R = 2$ Mbps gives **50 ms**.

### RSVP

```mermaid
sequenceDiagram
    participant S as Sender
    participant R1 as Router 1
    participant R2 as Router 2
    participant D as Receiver
    S->>R1: PATH (TSpec)
    R1->>R2: PATH
    R2->>D: PATH
    D->>R2: RESV (reservation request)
    R2->>R1: RESV
    R1->>S: RESV
```

- **Receiver-initiated**, so it scales to multicast with different receivers.
- **Soft state:** reservations expire unless refreshed, which handles failures and route changes.
- RSVP signals reservations. It does not route packets.

**Limit:** every router on the path keeps state and schedules **per flow**. With very many flows in core routers this does not scale.

---

## 5. Differentiated Services (DiffServ)

Mark packets into a **small number of classes**, and let routers treat each class in a defined way.

### DSCP field

The old IPv4 ToS byte (IPv6 Traffic Class) is split into **6 bits DSCP** and **2 bits ECN**. 6 bits allow 64 code points.

### Per-Hop Behaviours (PHB)

| PHB | DSCP | Treatment |
| --- | --- | --- |
| **Default** | 0 | Best effort |
| **EF** (Expedited Forwarding) | 46 (`101110`) | Low delay, low jitter, low loss, served first and rate-limited |
| **AF** (Assured Forwarding) | AF11 to AF43 | 4 classes, each with 3 drop precedences |

**AF naming:** AF$xy$ with class $x$ (1 to 4) and drop precedence $y$ (1 to 3):

$$\text{DSCP} = 8x + 2y$$

| Name | DSCP | Bits |
| --- | --- | --- |
| AF11 | 10 | `001010` |
| AF23 | 22 | `010110` |
| AF41 | 34 | `100010` |
| AF42 | 36 | `100100` |

Higher $y$ is dropped **first** within a class (for example with weighted RED). A higher class number does not automatically mean better service.

### Edge and core

```mermaid
flowchart LR
    H["Hosts"] --> E1["Edge router: classify, mark, police, shape"]
    E1 --> C1["Core router: forward by DSCP only"]
    C1 --> C2["Core router"]
    C2 --> E2["Egress edge router"]
```

Complex work is done at the **edge**, and the **core** keeps only a few queues. This is why DiffServ scales.

---

## 6. IntServ vs. DiffServ

| Aspect | IntServ | DiffServ |
| --- | --- | --- |
| Granularity | Per flow | Per class (aggregate) |
| Signalling | RSVP | None needed per flow |
| Router state | Per flow | Few classes |
| Guarantee | Strong, end to end | Relative, per hop |
| Admission control | Per flow at each router | Usually by agreement (SLA) at the edge |
| Scalability | Poor in the core | Good |
| Deployment | Limited | Common inside provider and enterprise networks |

---

## 7. Admission Control, Policing and Shaping

- **Admission control:** decides **whether to accept** a new reservation.
- **Policing:** checks that traffic obeys its contract. Excess is **dropped or re-marked** immediately.
- **Shaping:** **delays** excess traffic in a buffer until it conforms.

| | Policing | Shaping |
| --- | --- | --- |
| Excess traffic | Dropped or marked | Queued |
| Adds delay | No | Yes |
| Typical place | Network ingress | Sender or egress |

---

## 8. MPLS and RTP Jitter Buffers

### MPLS

- Packets carry a short **label** and follow a pre-set **label switched path**.
- A 3-bit **Traffic Class** field in the label can indicate the DiffServ treatment.
- **Traffic engineering** can steer flows onto paths with spare capacity.

### RTP and the playout buffer

**RTP** (over UDP) adds **sequence numbers** and **timestamps**. It does not itself reserve resources or guarantee timing.

The receiver **delays playback** so that late packets can still be used:

$$\text{playout time} = \text{send time} + \text{playback delay}$$

**Example:** packets sent every 20 ms have network delays of 40, 55, 45 and 90 ms. With a playback delay of 60 ms the first three play on time, and the fourth is **late and discarded**. A 100 ms delay saves it but makes conversation less responsive.

---

## 9. Common Mistakes

- **Mistake 1: Swapping the buckets.** Token bucket allows bursts, leaky bucket does not.
- **Mistake 2: Using $b$ as the maximum burst at peak rate.** Tokens keep arriving, so the burst is $C b/(C - r)$.
- **Mistake 3: Saying DiffServ reserves resources per flow.**
- **Mistake 4: Thinking QoS creates bandwidth.** It only decides who gets it.
- **Mistake 5: Saying RSVP reservations are made by the sender.** The **receiver** sends RESV.

---

## 10. Exam Notes

### Checklist

- [ ] Bandwidth, delay, jitter, loss
- [ ] Token bucket bound $b + rT$ and burst time $b/(C - r)$
- [ ] IntServ: Guaranteed, Controlled load, RSVP PATH and RESV, soft state
- [ ] DiffServ: 6-bit DSCP, EF = 46, AF = $8x + 2y$
- [ ] Edge does classification, core forwards by class
- [ ] Policing drops, shaping delays

### Likely Questions

1. **Token bucket with $r = 1$ Mbps and $b = 2$ Mbit on a 6 Mbps link: maximum burst duration?**
   $2/(6 - 1) =$ **0.4 s**, sending 2.4 Mbit.

2. **Why does IntServ not scale?**
   Core routers would need reservation state and scheduling for every flow.

3. **What is the DSCP of AF31?**
   $8 \times 3 + 2 \times 1 =$ **26** (`011010`).

4. **What is a jitter buffer?**
   A receiver buffer that delays playout to hide variation in packet delay.
