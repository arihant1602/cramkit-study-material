---
title: "TCP and Advanced Congestion Control"
summary: "Congestion collapse, AIMD, slow start, congestion avoidance, fast retransmit and recovery, Tahoe and Reno traces, Vegas, ECN, CUBIC and BBR."
---

# TCP and Advanced Congestion Control

**Congestion control** keeps the total traffic within what the network can carry, using only what each sender can observe.

---

## 1. Congestion Collapse

If senders retransmit aggressively when the network is overloaded:

- Queues fill and packets are dropped.
- Timeouts trigger retransmissions, sometimes of packets that are only delayed.
- Capacity is spent on copies and on packets that are dropped further along.
- **Useful throughput (goodput) falls toward zero** although links are busy.

The Internet saw this in 1986. Jacobson's congestion control (1988) was the response.

| | Flow control | Congestion control |
| --- | --- | --- |
| Protects | Receiver | Network |
| Variable | AdvertisedWindow | **CongestionWindow (cwnd)** |

$$\text{MaxWindow} = \min(\text{cwnd},\ \text{AdvertisedWindow})$$

$$\text{Rate} \approx \frac{\text{MaxWindow}}{\text{RTT}}$$

**Self-clocking:** each returning ACK means a packet has left the network, so another may enter.

Below, `cwnd` is counted in **MSS units**. Real TCP counts bytes.

---

## 2. AIMD

**Additive Increase, Multiplicative Decrease:**

- **No loss:** increase cwnd by about 1 MSS per RTT.
- **Loss:** cut cwnd in half.

Per ACK in byte form:

$$\text{Increment} = \text{MSS} \times \frac{\text{MSS}}{\text{cwnd}}$$

This gives the **sawtooth**:

```mermaid
xychart-beta
    title "AIMD sawtooth"
    x-axis "RTT round" [1,2,3,4,5,6,7,8,9,10,11,12,13,14,15]
    y-axis "cwnd in MSS" 0 --> 22
    line [10,11,12,13,14,15,16,17,18,19,20,10,11,12,13]
```

**Why decrease fast and increase slowly:** too large a window causes compounding damage, while too small a window merely wastes a little capacity.

### Fairness convergence

Two flows share capacity 80. Draw flow 1 on one axis and flow 2 on the other.

- **Additive increase** moves the point at 45 degrees, keeping the **difference** constant.
- **Multiplicative decrease** moves it toward the origin, **halving the difference**.
- Repeating this drives the point to the equal-share line.

| Cycle | Just before loss | Difference |
| --- | --- | --- |
| Start | (10, 50) | 40 |
| 1 | (25, 65) | 40 |
| 2 | (32.5, 52.5) | 20 |
| 3 | (36.25, 46.25) | 10 |
| 4 | (38.13, 43.13) | 5 |
| 8 | (39.88, 40.20) | 0.31 |

(Each flow adds 5 per step until the total exceeds 80, then both halve.) AIAD would keep the difference forever, and MIMD would keep the ratio.

---

## 3. Slow Start

Additive increase from 1 MSS would take far too long to fill a fast pipe.

- Start with a small window (1 MSS in textbooks, up to 10 in current practice).
- Add **1 MSS for every ACK**, so cwnd **doubles every RTT**: 1, 2, 4, 8, 16.
- Stop at the **slow start threshold** `ssthresh`, or on loss.

It is "slow" only compared with sending the whole advertised window at once.

```mermaid
sequenceDiagram
    participant S as Sender
    participant R as Receiver
    S->>R: round 1, 1 segment
    R->>S: 1 ACK
    S->>R: round 2, 2 segments
    R->>S: 2 ACKs
    S->>R: round 3, 4 segments
    R->>S: 4 ACKs
```

---

## 4. Congestion Avoidance

When `cwnd >= ssthresh`, switch to **additive increase**: +1 MSS per RTT.

| Phase | Condition | Growth per RTT |
| --- | --- | --- |
| Slow start | cwnd < ssthresh | Doubles |
| Congestion avoidance | cwnd ≥ ssthresh | +1 MSS |

---

## 5. Detecting Loss

| Signal | What it suggests |
| --- | --- |
| **Timeout** | Nothing is getting through: severe congestion |
| **3 duplicate ACKs** | One segment is missing but later ones arrive: mild congestion |

### Fast retransmit

A receiver sends a duplicate ACK for each out-of-order segment. After **3 duplicates** (4 identical ACKs in total) the sender retransmits the missing segment **without waiting for the timer**.

Three is used so that mild reordering does not trigger a retransmission.

### Fast recovery (Reno)

- ssthresh = cwnd / 2
- cwnd = ssthresh + 3 (the three duplicates mean three packets left the network)
- Each further duplicate ACK adds 1 MSS.
- When a new ACK arrives, set cwnd = ssthresh and continue with congestion avoidance.

---

## 6. Tahoe vs. Reno

| Event | Tahoe | Reno |
| --- | --- | --- |
| 3 duplicate ACKs | ssthresh = cwnd/2, **cwnd = 1**, slow start | ssthresh = cwnd/2, **cwnd = ssthresh**, fast recovery |
| Timeout | ssthresh = cwnd/2, cwnd = 1, slow start | Same as Tahoe |
| Fast retransmit | Yes | Yes |
| Fast recovery | No | Yes |

### Round-by-round trace

**Assumptions:** initial cwnd = 1, ssthresh = 16, **3 duplicate ACKs in round 9**, **timeout in round 16**. cwnd and ssthresh are the values during that round. Slow start is capped at ssthresh, halving rounds down, and Reno's temporary +3 inflation is not shown.

| Round | Tahoe cwnd / ssthresh | Phase | Reno cwnd / ssthresh | Phase |
| --- | --- | --- | --- | --- |
| 1 | 1 / 16 | SS | 1 / 16 | SS |
| 2 | 2 / 16 | SS | 2 / 16 | SS |
| 3 | 4 / 16 | SS | 4 / 16 | SS |
| 4 | 8 / 16 | SS | 8 / 16 | SS |
| 5 | 16 / 16 | CA | 16 / 16 | CA |
| 6 | 17 / 16 | CA | 17 / 16 | CA |
| 7 | 18 / 16 | CA | 18 / 16 | CA |
| 8 | 19 / 16 | CA | 19 / 16 | CA |
| 9 | 20 / 16, **3 dup ACKs** | CA | 20 / 16, **3 dup ACKs** | CA |
| 10 | 1 / 10 | SS | 10 / 10 | CA |
| 11 | 2 / 10 | SS | 11 / 10 | CA |
| 12 | 4 / 10 | SS | 12 / 10 | CA |
| 13 | 8 / 10 | SS | 13 / 10 | CA |
| 14 | 10 / 10 | CA | 14 / 10 | CA |
| 15 | 11 / 10 | CA | 15 / 10 | CA |
| 16 | 12 / 10, **timeout** | CA | 16 / 10, **timeout** | CA |
| 17 | 1 / 6 | SS | 1 / 8 | SS |
| 18 | 2 / 6 | SS | 2 / 8 | SS |
| 19 | 4 / 6 | SS | 4 / 8 | SS |
| 20 | 6 / 6 | CA | 8 / 8 | CA |
| 21 | 7 / 6 | CA | 9 / 8 | CA |
| 22 | 8 / 6 | CA | 10 / 8 | CA |

**Total segments in 22 rounds:** Tahoe **181**, Reno **230**.

The first line below is Tahoe, the second Reno (they overlap for rounds 1 to 9).

```mermaid
xychart-beta
    title "Tahoe and Reno cwnd"
    x-axis "round" [1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22]
    y-axis "cwnd in MSS" 0 --> 22
    line [1,2,4,8,16,17,18,19,20,1,2,4,8,10,11,12,1,2,4,6,7,8]
    line [1,2,4,8,16,17,18,19,20,10,11,12,13,14,15,16,1,2,4,8,9,10]
```

> [!NOTE]
> **NewReno** and **SACK** improve recovery when several segments are lost from the same window, where basic Reno often ends up in a timeout.

---

## 7. Advanced: Congestion Avoidance Before Loss

Reno **causes** loss to find the limit. Alternatives try to detect congestion earlier.

### TCP Vegas (delay-based)

$$\text{Expected} = \frac{\text{cwnd}}{\text{BaseRTT}}, \qquad \text{Actual} = \frac{\text{cwnd}}{\text{RTT}}$$

$$\text{Diff} = (\text{Expected} - \text{Actual}) \times \text{BaseRTT}$$

`Diff` estimates the packets this flow has sitting in queues.

- Diff < $\alpha$: increase cwnd by 1.
- Diff > $\beta$: decrease cwnd by 1.
- Otherwise: hold.

**Worked:** cwnd = 20, BaseRTT = 100 ms, $\alpha = 2$, $\beta = 4$.

| RTT | Diff (packets) | Action |
| --- | --- | --- |
| 105 ms | 0.95 | Increase |
| 115 ms | 2.61 | Hold |
| 140 ms | 5.71 | Decrease |

**Weakness:** loss-based flows fill the queue and Vegas backs off, so it gets less than its share when they compete.

### ECN (Explicit Congestion Notification)

The router **marks** instead of dropping.

| ECN bits in IP header | Meaning |
| --- | --- |
| 00 | Not ECN-capable |
| 01 or 10 | ECN-capable transport |
| 11 | Congestion Experienced (CE) |

1. A congested router sets CE (usually with RED or a similar policy).
2. The receiver sets **ECE** in its ACKs.
3. The sender reduces cwnd as for a loss and sets **CWR** to confirm.

Benefit: a congestion signal with no packet loss and no retransmission.

---

## 8. CUBIC and BBR (high bandwidth-delay paths)

Reno adds only 1 MSS per RTT, so recovering a window of thousands of segments takes a very long time.

### TCP CUBIC (default in Linux)

Window as a function of **time since the last loss**:

$$W(t) = C (t - K)^3 + W_{max}, \qquad K = \sqrt[3]{\frac{W_{max}(1 - \beta)}{C}}$$

With $C = 0.4$, $\beta = 0.7$ and $W_{max} = 100$: $K \approx 4.22$ s.

| $t$ (s) | $W(t)$ |
| --- | --- |
| 0 | 70 |
| 2 | 95.6 |
| 4.22 | 100 |
| 6 | 102.3 |
| 8 | 121.7 |

- **Concave** approach to the old maximum, a **plateau** near it, then **convex** probing beyond.
- Growth depends on time rather than RTT, which is fairer to long-RTT flows.

### BBR

Model-based, from Google. It estimates:

- **Bottleneck bandwidth** (maximum recent delivery rate).
- **Minimum RTT** (round-trip propagation delay).

It **paces** packets at about the bottleneck rate and keeps about one bandwidth-delay product in flight, probing periodically for more. It does not treat every loss as congestion.

> [!WARNING]
> BBR has several versions with different loss and ECN handling, and fairness against CUBIC has been an issue. Treat the description above as the general idea.

| Algorithm | Congestion signal |
| --- | --- |
| Tahoe, Reno, CUBIC | Loss (and ECN) |
| Vegas | Delay |
| BBR | Measured rate and RTT model |

---

## 9. Common Mistakes

- **Mistake 1: Thinking slow start grows linearly.** It is exponential per RTT.
- **Mistake 2: Setting cwnd = 1 after 3 duplicate ACKs in Reno.** Only Tahoe does.
- **Mistake 3: Confusing 3 duplicate ACKs with 3 ACKs.** It is the original plus three duplicates.
- **Mistake 4: Overshooting ssthresh** in slow start (8 doubles to 10, not 16, when ssthresh = 10).
- **Mistake 5: Halving ssthresh instead of cwnd.** The new ssthresh is half the **current window**.

---

## 10. Exam Notes

### Checklist

- [ ] MaxWindow = min(cwnd, rwnd)
- [ ] AIMD, sawtooth and fairness argument
- [ ] Slow start, ssthresh, congestion avoidance
- [ ] Fast retransmit and fast recovery
- [ ] Tahoe vs. Reno table and a trace
- [ ] Vegas, ECN, CUBIC, BBR in one line each

### Likely Questions

1. **cwnd = 24 and a timeout occurs. New values?**
   ssthresh = 12, cwnd = 1, slow start.

2. **Same, but with 3 duplicate ACKs under Reno?**
   ssthresh = 12, cwnd = 12 after recovery (15 during fast recovery).

3. **Starting at cwnd = 1 with ssthresh = 8, what is cwnd in round 6?**
   1, 2, 4, 8, 9, **10**.

4. **Why is a timeout treated more harshly?**
   No ACKs are arriving, so the sender has lost its ACK clock and the path may be badly congested.
