---
title: "Resource Allocation and Queuing Disciplines"
summary: "Taxonomy of allocation, power and fairness metrics, max-min fairness, and FIFO, RED, fair queuing, weighted fair queuing and priority queuing with traces."
---

# Resource Allocation and Queuing Disciplines

Flows compete for two scarce resources inside the network: **link bandwidth** and **router buffer space**. **Resource allocation** decides who gets them. **Congestion control** is what happens when demand exceeds supply.

- A **flow** is a sequence of packets between the same source and destination (host pair or port pair) following a similar route.
- IP routers are **connectionless**, but they can keep temporary **soft state** per flow to treat flows better.

---

## 1. Taxonomy

| Dimension | Option A | Option B |
| --- | --- | --- |
| Where decisions are made | **Router-centric**: routers decide what to forward or drop | **Host-centric**: hosts observe and adjust their rate (TCP) |
| How resources are obtained | **Reservation-based**: ask before sending, admission control may refuse | **Feedback-based**: send and react to explicit or implicit signals |
| How the limit is expressed | **Window-based**: bytes in flight (TCP) | **Rate-based**: bits per second (many streaming and reserved services) |

Typical pairings:

- **Best effort Internet:** host-centric, feedback-based, window-based.
- **QoS networks:** router-centric, reservation-based, rate-based.

---

## 2. Evaluation Criteria: Effectiveness and Power

Two goals pull against each other:

- **High throughput** needs many packets in the network.
- **Low delay** needs short queues.

$$\text{Power} = \frac{\text{Throughput}}{\text{Delay}}$$

The best operating point is the load where power peaks.

- **Below the peak:** the network is under-used.
- **Above the peak:** queues grow and delay rises faster than throughput.

A simple queueing model (M/M/1, service rate 1, load $x$) gives throughput $x$ and delay $1/(1-x)$, so power is $x(1-x)$, which peaks at half load.

```plot
y = x*(1-x)
x: 0, 1
y: 0, 0.3
```

| Load | Power |
| --- | --- |
| 0.25 | 0.1875 |
| 0.50 | 0.2500 |
| 0.75 | 0.1875 |

> [!NOTE]
> The curve shape depends on the traffic model. The idea (an optimum between idle and overloaded) is what matters.

---

## 3. Fairness

### Jain's Fairness Index

For throughputs $x_1, x_2, \dots, x_n$:

$$f = \frac{\left(\sum_{i=1}^{n} x_i\right)^2}{n \sum_{i=1}^{n} x_i^2}, \qquad \frac{1}{n} \le f \le 1$$

$f = 1$ means all equal. $f = 1/n$ means one flow takes everything.

**Worked:** four flows with 8, 4, 2, 2 Mbps.

- Sum = 16, so the numerator is 256.
- Sum of squares = 64 + 16 + 4 + 4 = 88, so the denominator is 4 × 88 = 352.
- $f = 256/352 \approx$ **0.727**.

| Allocation | Index |
| --- | --- |
| 10, 10, 10, 10 | 1.000 |
| 8, 4, 2, 2 | 0.727 |
| 20, 0, 0, 0 | 0.250 |

Scaling every value by the same factor does not change the index.

> [!TIP]
> Equal shares are the simplest meaning of "fair", but it is debatable for paths of different lengths or flows with different needs.

### Max-min fairness

Maximise the smallest share, then the next smallest, and so on. Method (**progressive filling**):

1. Divide the remaining capacity equally among unsatisfied flows.
2. Any flow demanding no more than that share gets exactly its demand.
3. Redistribute the leftover and repeat.

**Worked:** capacity 10, demands A = 2, B = 2.6, C = 4, D = 5.

| Round | Remaining | Equal share | Satisfied |
| --- | --- | --- | --- |
| 1 | 10 | 2.5 | A takes 2 |
| 2 | 8 | 2.667 | B takes 2.6 |
| 3 | 5.4 | 2.7 | none, so C and D get 2.7 each |

**Result:** 2, 2.6, 2.7, 2.7 (total 10).

---

## 4. Queuing Disciplines

A router output port has two separate decisions:

- **Scheduling:** which packet is sent next.
- **Drop policy:** which packet is discarded when buffers fill.

---

## 5. FIFO with Tail Drop

- **FIFO:** send in arrival order.
- **Tail drop:** if the queue is full, discard the arriving packet.

| Advantages | Problems |
| --- | --- |
| Very simple and fast | No isolation: an aggressive flow takes most of the buffer and link |
| Widely used | Relies on hosts to control congestion |
| | Large buffers add delay (**bufferbloat**) |
| | Drops arrive in bursts, so many TCP flows back off together (**global synchronisation**) |

---

## 6. RED (Random Early Detection)

RED drops (or ECN-marks) a few packets **before** the queue is full, to signal congestion early and to desynchronise flows.

### Average queue length (EWMA)

$$\text{AvgLen} = (1 - w) \times \text{AvgLen} + w \times \text{SampleLen}$$

The average filters out short bursts.

### Decision rule

| Condition | Action |
| --- | --- |
| AvgLen ≤ MinThreshold | Enqueue |
| MinThreshold < AvgLen < MaxThreshold | Drop with probability $P$ |
| AvgLen ≥ MaxThreshold | Drop |

$$\text{TempP} = \text{MaxP} \times \frac{\text{AvgLen} - \text{MinThreshold}}{\text{MaxThreshold} - \text{MinThreshold}}$$

$$P = \frac{\text{TempP}}{1 - \text{count} \times \text{TempP}}$$

`count` is the number of packets queued since the last drop while in the middle region. It spreads drops more evenly.

**Worked:** MinThreshold = 5, MaxThreshold = 15, MaxP = 0.02.

| AvgLen | count | TempP | $P$ |
| --- | --- | --- | --- |
| 10 | 0 | 0.010 | 0.0100 |
| 10 | 50 | 0.010 | 0.0200 |
| 14 | 0 | 0.018 | 0.0180 |

**Properties:** the chance of a drop is roughly proportional to a flow's share of traffic, so heavier senders are hit more often.

---

## 7. Fair Queuing (FQ)

Keep **one queue per flow** and serve them so each gets an equal share. A flow that sends too much only lengthens **its own** queue.

Plain round robin over packets is unfair when packet sizes differ. The ideal is **bit-by-bit round robin** (the fluid model called **GPS**, Generalised Processor Sharing): one bit from each active flow per round. Real routers cannot interleave bits, so they approximate it.

### Packet-by-packet FQ

For packet $i$ of a flow:

$$F_i = \max(F_{i-1}, A_i) + P_i$$

- $P_i$: packet length (transmission time in bit-rounds).
- $A_i$: arrival time measured on the **virtual clock** (round number).
- $F_{i-1}$: finish tag of the previous packet in the same flow.

**Send the waiting packet with the smallest $F$.** Transmission is **non-preemptive**.

> [!IMPORTANT]
> The virtual clock is not real time. With $N$ active flows on a unit-rate link it advances at rate $1/N$.

### Worked trace 1: all packets queued at time 0

Link rate 1 unit per time unit. Flow A has two packets of 100, flow B one of 250, flow C three of 60.

| Packet | $F_{i-1}$ | $P_i$ | $F_i$ |
| --- | --- | --- | --- |
| A1 | 0 | 100 | 100 |
| A2 | 100 | 100 | 200 |
| B1 | 0 | 250 | 250 |
| C1 | 0 | 60 | 60 |
| C2 | 60 | 60 | 120 |
| C3 | 120 | 60 | 180 |

**Order by $F$:** C1, A1, C2, C3, A2, B1.

| Packet | Starts | Ends |
| --- | --- | --- |
| C1 | 0 | 60 |
| A1 | 60 | 160 |
| C2 | 160 | 220 |
| C3 | 220 | 280 |
| A2 | 280 | 380 |
| B1 | 380 | 630 |

Under FIFO with arrival order A1, A2, B1, C1, C2, C3, the small C packets would have waited behind 450 units of traffic.

### Worked trace 2: a late arrival

At time 0: A1 (200), B1 (100), B2 (100). At time 100: C1 (50).

- From 0 to 100 two flows are active, so virtual time reaches $100/2 = 50$. Hence $A_{C1} = 50$.
- $F_{C1} = \max(0, 50) + 50 = 100$.

| Packet | $F$ |
| --- | --- |
| A1 | 200 |
| B1 | 100 |
| B2 | 200 |
| C1 | 100 |

**Service order:** B1 (0 to 100), C1 (100 to 150), A1 (150 to 350), B2 (350 to 450). A1 and B2 tie at 200, broken here by arrival order.

C1 jumps ahead of earlier packets, but it could not interrupt B1 once transmission had started.

**Properties:**

- **Work-conserving:** the link never idles while any queue has packets.
- With $n$ active flows, each is guaranteed about $1/n$ of the link.
- An unused share is split among the others.
- Cost: per-flow state and sorting.

---

## 8. Weighted Fair Queuing (WFQ)

Give each flow a weight $w$. A flow receives bandwidth in proportion:

$$\text{share}_k = \frac{w_k}{\sum_{\text{active } j} w_j} \times C$$

$$F_i = \max(F_{i-1}, A_i) + \frac{P_i}{w}$$

**Worked:** weights A = 3, B = 2, C = 1. All arrive at time 0, each packet has length 100. A has 3 packets, B has 2, C has 1.

| Packet | $F$ |
| --- | --- |
| A1, A2, A3 | 33.3, 66.7, 100 |
| B1, B2 | 50, 100 |
| C1 | 100 |

**Order:** A1, B1, A2, A3, B2, C1 (ties at 100 broken by flow name). In the first 600 time units A sends 300, B 200 and C 100: the ratio **3 : 2 : 1**.

---

## 9. Priority Queuing

- Several FIFO queues, one per priority class (often chosen from the DSCP field).
- Always serve the **highest non-empty** queue.

**Caveat: starvation.** A steady high-priority stream can block low-priority traffic forever. Remedies: rate-limit the high class, or use WFQ between classes. Control traffic such as routing updates is a sensible high-priority use.

---

## 10. Comparison

| Discipline | Flow isolation | Complexity | Main weakness |
| --- | --- | --- | --- |
| FIFO + tail drop | None | Very low | Unfair, synchronisation |
| RED | Weak | Low | Parameter tuning |
| Priority | Between classes | Low | Starvation |
| FQ | Strong | Higher | Per-flow state |
| WFQ | Strong with weights | Higher | Per-flow state |

---

## 11. Common Mistakes

- **Mistake 1: Ordering by arrival time in FQ** instead of finish tag.
- **Mistake 2: Using real time as $A_i$** for late arrivals.
- **Mistake 3: Preempting a packet** that is being transmitted.
- **Mistake 4: Saying RED uses the instantaneous queue length.** It uses the average.
- **Mistake 5: Squaring the sum in the denominator of Jain's index.** The denominator is $n$ times the sum of squares.

---

## 12. Exam Notes

### Checklist

- [ ] Three taxonomy axes
- [ ] Power = Throughput / Delay
- [ ] Jain index formula and range
- [ ] Max-min progressive filling
- [ ] RED thresholds, EWMA and probability
- [ ] $F_i = \max(F_{i-1}, A_i) + P_i$ and the weighted form

### Likely Questions

1. **Why is FIFO unfair?**
   A flow gets service in proportion to how much it puts in the queue.

2. **Find Jain's index for 6, 3, 3.**
   $12^2 / (3 \times 54) = 144/162 \approx$ **0.889**.

3. **How does RED avoid global synchronisation?**
   It drops packets randomly and early, so flows reduce their rates at different times.

4. **What does a weight of 2 mean in WFQ?**
   While backlogged, the flow receives twice the bandwidth of a weight-1 flow.
