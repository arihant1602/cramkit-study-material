---
title: "Adaptive Retransmission, Record Boundaries, Extensions and Performance"
summary: "Original, Karn/Partridge and Jacobson/Karels timeout algorithms with traces, message framing over TCP, TCP options and throughput limits."
---

# Adaptive Retransmission, Record Boundaries, Extensions and Performance

---

## 1. Why a Fixed Timeout Fails

TCP retransmits if no ACK arrives within **RTO** (retransmission timeout). Paths range from a LAN (under 1 ms) to intercontinental or satellite (hundreds of ms), and queueing changes the RTT every second.

- **RTO too small:** unnecessary retransmissions that add load to a busy network.
- **RTO too large:** long idle periods after a real loss.

So TCP **measures** the RTT and adapts.

`SampleRTT` = time from sending a segment to receiving its ACK.

---

## 2. Original Algorithm (EWMA)

$$\text{EstimatedRTT} = \alpha \times \text{EstimatedRTT} + (1 - \alpha) \times \text{SampleRTT}$$

$$\text{TimeOut} = 2 \times \text{EstimatedRTT}$$

- $\alpha$ is typically 0.8 to 0.9. Large $\alpha$ is smooth and slow, small $\alpha$ is reactive and jumpy.
- This is an **exponentially weighted moving average**: old samples fade geometrically.

**Trace:** $\alpha = 0.875$, initial EstimatedRTT = 100 ms.

| SampleRTT (ms) | EstimatedRTT (ms) | TimeOut (ms) |
| --- | --- | --- |
| 120 | 102.50 | 205.00 |
| 150 | 108.44 | 216.88 |
| 110 | 108.63 | 217.27 |
| 200 | 120.05 | 240.11 |

**First step:** 0.875 × 100 + 0.125 × 120 = **102.5**.

**Weakness:** it ignores how much the samples **vary**, and it cannot interpret ACKs of retransmitted data.

---

## 3. Karn/Partridge Algorithm

### The ambiguity problem

If a segment is retransmitted and an ACK then arrives, which transmission does it acknowledge?

```mermaid
sequenceDiagram
    participant S as Sender
    participant R as Receiver
    S->>R: original segment
    S->>R: retransmission after timeout
    R->>S: ACK
    Note over S: ACK for original or retransmission?
```

- Assume original, but it was the retransmission's ACK: SampleRTT is **too large**.
- Assume retransmission, but it was the original's ACK: SampleRTT is **too small**.

### The two rules

1. **Do not take a SampleRTT from a retransmitted segment.**
2. **Exponential backoff:** on each retransmission, double the timeout.

$$\text{TimeOut}_{new} = 2 \times \text{TimeOut}_{old}$$

Example: a timeout of 1 s becomes 2 s, 4 s, 8 s on successive losses of the same segment. A fresh sample from a segment sent only once restores the computed value.

**Why backoff:** timeouts usually mean congestion, so sending less often is the safe response.

---

## 4. Jacobson/Karels Algorithm

**Idea:** include the **variation** of the RTT. If samples are steady, the timeout can sit just above the estimate. If they swing, keep a large margin.

For each new sample, with $\delta = 1/8$, $\mu = 1$, $\phi = 4$:

$$\text{Difference} = \text{SampleRTT} - \text{EstimatedRTT}$$

$$\text{EstimatedRTT} = \text{EstimatedRTT} + \delta \times \text{Difference}$$

$$\text{Deviation} = \text{Deviation} + \delta \times (\lvert \text{Difference} \rvert - \text{Deviation})$$

$$\text{TimeOut} = \mu \times \text{EstimatedRTT} + \phi \times \text{Deviation} = \text{EstimatedRTT} + 4 \times \text{Deviation}$$

Scaling by $1/8$ and 4 lets kernels use shifts instead of floating point.

### Worked 4-sample trace

Initial EstimatedRTT = 100 ms, Deviation = 10 ms. All times in ms.

| # | Sample | Difference | EstimatedRTT | Deviation | TimeOut |
| --- | --- | --- | --- | --- | --- |
| 1 | 120 | +20.00 | 102.50 | 11.25 | 147.50 |
| 2 | 150 | +47.50 | 108.44 | 15.78 | 171.56 |
| 3 | 110 | +1.56 | 108.63 | 14.00 | 164.65 |
| 4 | 200 | +91.37 | 120.05 | 23.67 | 214.75 |

**Sample 1 in full:**

- Difference = 120 − 100 = 20
- EstimatedRTT = 100 + 20/8 = 102.5
- Deviation = 10 + (20 − 10)/8 = 11.25
- TimeOut = 102.5 + 4 × 11.25 = **147.5**

Notice that sample 3 is close to the estimate, so Deviation and TimeOut **fall**.

> [!NOTE]
> The standard used in real stacks (RFC 6298) keeps the same structure but updates the variation with gain 1/4, using the old smoothed RTT. On the first sample `R` it sets SRTT = R and RTTVAR = R/2, so RTO = 3R, and it rounds RTO up to at least 1 s. Use the textbook constants unless a question says otherwise.

**Lab link:** the syllabus experiments ask for Karn/Partridge and Jacobson/Karels. Both together are the usual practical design: Jacobson/Karels computes, Karn decides which samples count.

---

## 5. Record Boundaries

TCP carries a **byte stream** and has no idea where a message ends.

```text
Application writes:   [ 8 bytes ][ 2 bytes ][ 20 bytes ]
Possible reads:       [ 5 ][ 15 bytes ][ 10 bytes ]
```

The application (or a layer above TCP) must **frame** its messages:

| Method | How it works | Example |
| --- | --- | --- |
| Fixed length | Every record has the same size | Simple sensor records |
| Length prefix | Send size first, then that many bytes | Many binary protocols |
| Delimiter | A special marker ends a record | Lines ending in CR LF in SMTP and HTTP headers |
| Close the connection | End of stream ends the message | HTTP/1.0 response body |

TCP offers two hints only:

- **URG / urgent pointer:** marks a point in the stream (out-of-band signalling).
- **PSH:** hurries delivery. Neither is a reliable record marker.

```python
import struct

def send_msg(sock, data):
    sock.sendall(struct.pack("!I", len(data)) + data)

def recv_exact(sock, n):
    buf = b""
    while len(buf) < n:
        chunk = sock.recv(n - len(buf))
        if not chunk:
            raise ConnectionError("peer closed")
        buf += chunk
    return buf

def recv_msg(sock):
    (size,) = struct.unpack("!I", recv_exact(sock, 4))
    return recv_exact(sock, size)
```

The loop matters because one `recv` call may return fewer bytes than requested.

---

## 6. TCP Extensions (Options)

Options are negotiated in the **SYN** segments. The main specification for window scale and timestamps is RFC 7323, and SACK is in RFC 2018.

| Option | Solves | How |
| --- | --- | --- |
| **Window Scale** | 64 KB window cap | Shift count 0 to 14, window = field × $2^{shift}$, up to about 1 GB |
| **Timestamps** | Accurate RTT samples | Sender stamps each segment and the receiver echoes it |
| **PAWS** | Sequence wrap-around | Reject segments with an older timestamp |
| **SACK** | Cumulative ACK hides what arrived | Receiver lists received blocks so only the holes are resent |
| **MSS** | Fragmentation | Announces the largest segment the host accepts |

**Window scale example:** RTT = 100 ms at 1 Gbps needs 12.5 MB in flight. $12500000 / 65535 \approx 191$, so the smallest shift with $2^{shift} \ge 191$ is **8** (factor 256).

**SACK example:** segments 1 to 5 sent, 2 is lost. Cumulative ACK stays at the start of segment 2, while SACK reports that 3 to 5 arrived. Only segment 2 is resent.

---

## 7. Performance

### Window-limited throughput

At most one window can be delivered per RTT:

$$\text{Throughput} \le \frac{W \times 8}{\text{RTT}}$$

($W$ in bytes, result in bits per second.) With RTT = 100 ms:

| Window | Maximum throughput |
| --- | --- |
| 65535 B (no scaling) | **5.24 Mbps** |
| 65535 × 128 B (shift 7) | 671 Mbps |
| 65535 × 16384 B (shift 14) | about 85.9 Gbps |

A 1 Gbps link with a 64 KB window at 100 ms uses only about 0.5% of capacity.

Overall:

$$\text{Throughput} = \min\left(\text{bandwidth},\ \frac{W \times 8}{\text{RTT}}\right)$$

### Loss-limited throughput (Mathis formula)

For Reno-style congestion avoidance with random loss probability $p$:

$$\text{Throughput} \approx \frac{1.22 \times \text{MSS}}{\text{RTT} \times \sqrt{p}}$$

The constant is $\sqrt{3/2} \approx 1.22$. MSS in bits gives bits per second.

**Worked values:** MSS = 1460 B, RTT = 100 ms.

| Loss rate $p$ | Throughput |
| --- | --- |
| $10^{-2}$ | 1.42 Mbps |
| $10^{-4}$ | 14.2 Mbps |
| $10^{-6}$ | 142 Mbps |

**Lessons:**

- 100 times less loss gives only **10 times** more throughput.
- Reaching 10 Gbps here would need $p \approx 2 \times 10^{-10}$, about one loss in 4.9 billion segments. This is why CUBIC and BBR were developed.

> [!WARNING]
> Mathis is an approximation for long-lived Reno flows with occasional loss, without timeouts or a receive-window limit. It does not describe BBR or CUBIC.

---

## 8. Common Mistakes

- **Mistake 1: Updating EstimatedRTT before computing Difference.** Difference uses the **old** estimate.
- **Mistake 2: Forgetting the absolute value** in the Deviation update.
- **Mistake 3: Sampling RTT from a retransmitted segment.**
- **Mistake 4: Mixing bytes and bits** in the throughput formulas.
- **Mistake 5: Assuming window scale can be switched on mid-connection.** It is agreed only in the SYN exchange.

---

## 9. Exam Notes

### Checklist

- [ ] EWMA formula and TimeOut = 2 × EstimatedRTT
- [ ] Karn: skip retransmitted samples and double the timeout
- [ ] Jacobson/Karels four equations, TimeOut = Est + 4 × Dev
- [ ] Framing methods
- [ ] Window scale, timestamps, PAWS, SACK
- [ ] $W/\text{RTT}$ ceiling and Mathis formula

### Likely Questions

1. **What flaw does Jacobson/Karels fix?**
   The original algorithm ignores RTT variance, so a fixed multiple of the mean is either too tight or too loose.

2. **EstimatedRTT = 200 ms, Deviation = 20 ms, Sample = 280 ms. Find the new TimeOut.**
   Difference = 80, Estimate = 210, Deviation = 20 + (80 − 20)/8 = 27.5, TimeOut = 210 + 110 = **320 ms**.

3. **Why is a length prefix needed over TCP?**
   TCP does not preserve write boundaries.

4. **Maximum throughput with a 32 KiB window and 64 ms RTT?**
   32768 × 8 / 0.064 = **4.096 Mbps**.
