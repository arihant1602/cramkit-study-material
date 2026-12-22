---
title: "TCP Sliding Window and Triggering Transmission"
summary: "Sender and receiver buffer pointers, advertised and effective window, zero-window probes, sequence wrap-around, MSS, silly window syndrome, Nagle and Clark."
---

# TCP Sliding Window and Triggering Transmission

TCP's sliding window does three jobs: **reliable delivery**, **in-order delivery** and **flow control**.

---

## 1. Flow Control vs. Congestion Control

| Aspect | Flow control | Congestion control |
| --- | --- | --- |
| Protects | The **receiver** | The **network** |
| Signal | AdvertisedWindow in the header | Loss, delay or ECN marks |
| Variable | `rwnd` / AdvertisedWindow | `cwnd` / CongestionWindow |
| Scope | One sender and one receiver | All flows sharing a path |

The sender obeys both limits:

$$\text{MaxWindow} = \min(\text{CongestionWindow},\ \text{AdvertisedWindow})$$

This topic concentrates on flow control. Congestion control has its own topic.

---

## 2. Buffers and Pointers

### Sending side

```text
          LastByteAcked      LastByteSent        LastByteWritten
                |                  |                    |
  ---- acked ---+--- sent, unacked -+--- not yet sent ---+--- free ----
```

**Invariants:**

$$\text{LastByteAcked} \le \text{LastByteSent} \le \text{LastByteWritten}$$

- The buffer must hold bytes from `LastByteAcked + 1` to `LastByteWritten`.

### Receiving side

```text
        LastByteRead        NextByteExpected          LastByteRcvd
              |                    |                        |
  --- read ---+-- in order, unread -+--- gaps possible ------+--- free ---
```

**Invariants:**

$$\text{LastByteRead} < \text{NextByteExpected} \le \text{LastByteRcvd} + 1$$

- `NextByteExpected` is one past the last **contiguous** byte.
- Out-of-order bytes are held and not delivered until the gap is filled.

---

## 3. The Window Formulas

### Receiver advertises free space

$$\text{LastByteRcvd} - \text{LastByteRead} \le \text{MaxRcvBuffer}$$

$$\text{AdvertisedWindow} = \text{MaxRcvBuffer} - \big((\text{NextByteExpected} - 1) - \text{LastByteRead}\big)$$

### Sender limits what is in flight

$$\text{LastByteSent} - \text{LastByteAcked} \le \text{AdvertisedWindow}$$

$$\text{EffectiveWindow} = \text{AdvertisedWindow} - (\text{LastByteSent} - \text{LastByteAcked})$$

The sender may send new data only if `EffectiveWindow > 0`.

### Sender also limits the application

$$\text{LastByteWritten} - \text{LastByteAcked} \le \text{MaxSendBuffer}$$

If a write of `y` bytes would break this, TCP **blocks** the writing process:

$$(\text{LastByteWritten} - \text{LastByteAcked}) + y > \text{MaxSendBuffer} \implies \text{block}$$

> [!IMPORTANT]
> The **advertised window shrinks** when the receiving application reads slowly, and **opens** when it reads. ACKs can arrive (data is received) while the window closes (data is not consumed).

---

## 4. Worked Trace

**Setup:** MaxRcvBuffer = 4000 B, MSS = 1000 B, bytes numbered from 1, no loss. ACKs report `Ack = NextByteExpected`.

| Step | Event | LastByteSent | LastByteAcked | LastByteRead | NextByteExpected | AdvertisedWindow | EffectiveWindow |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 0 | Start | 0 | 0 | 0 | 1 | 4000 | 4000 |
| 1 | Send 3 segments | 3000 | 0 | 0 | 1 | 4000 (old) | 1000 |
| 2 | All 3 arrive, ACK 3001 received | 3000 | 3000 | 0 | 3001 | 1000 | 1000 |
| 3 | Send 1 segment | 4000 | 3000 | 0 | 3001 | 1000 (old) | 0 |
| 4 | It arrives, ACK 4001, app has read nothing | 4000 | 4000 | 0 | 4001 | **0** | **0** |
| 5 | App reads 2000 B, window update sent | 4000 | 4000 | 2000 | 4001 | 2000 | 2000 |
| 6 | Send 2 segments, ACK 6001, app idle | 6000 | 6000 | 2000 | 6001 | 0 | 0 |

**Check step 2:** 4000 − ((3001 − 1) − 0) = **1000**.

**Check step 5:** 4000 − ((4001 − 1) − 2000) = **2000**.

---

## 5. Zero Window and the Persist Timer

**The problem (deadlock):**

- The receiver advertises 0, so the sender stops.
- Later the application reads, and the receiver sends a **window update**, which is a pure ACK.
- Pure ACKs are not retransmitted. If it is **lost**, the sender waits forever and the receiver also waits for data.

**The fix:** when the advertised window is 0, the sender starts a **persist timer**. On expiry it sends a **window probe** carrying 1 byte of new data.

- If the window is still 0, the receiver replies with `AdvertisedWindow = 0` and the probe interval backs off.
- If the window has opened, the reply reveals it and transfer resumes.

```mermaid
sequenceDiagram
    participant S as Sender
    participant R as Receiver
    R->>S: ACK, window = 0
    Note over S: start persist timer
    R--xS: window update = 2000 (lost)
    S->>R: window probe, 1 byte
    R->>S: ACK, window = 1999
    S->>R: data resumes
```

This keeps the receiver simple: it only responds, and the **sender** does the probing ("smart sender, simple receiver").

---

## 6. Sequence Wrap-Around

The sequence number is 32 bits, so it wraps after $2^{32}$ bytes (about 4.29 GB).

$$T_{wrap} = \frac{2^{32} \times 8}{\text{Bandwidth}}$$

**Danger:** if it wraps within one MSL, an old delayed segment can carry a sequence number that looks current. With an assumed MSL of 120 s:

| Link | Bandwidth | Wrap time |
| --- | --- | --- |
| T1 | 1.544 Mbps | about 6.2 hours |
| Ethernet | 10 Mbps | about 57 min |
| Fast Ethernet | 100 Mbps | about 5.7 min |
| Gigabit | 1 Gbps | about **34 s** |
| 10 Gigabit | 10 Gbps | about 3.4 s |
| | 20 Gbps | about **1.7 s** |

From 100 Mbps downwards, wrap time exceeds 120 s. At 1 Gbps and above it does not.

**Fix:** the TCP **timestamp** option with **PAWS** (Protection Against Wrapped Sequences). The receiver rejects a segment whose timestamp is older than the latest accepted one.

### A second limit: keeping the pipe full

The window field is only 16 bits, so at most 65535 B can be unacknowledged. With RTT = 100 ms:

| Bandwidth | Delay × bandwidth product needed |
| --- | --- |
| 10 Mbps | 125 kB |
| 100 Mbps | 1.25 MB |
| 1 Gbps | 12.5 MB |
| 10 Gbps | 125 MB |

All of these exceed 64 KB, so the **window scale** option is required.

---

## 7. Triggering Transmission

When should TCP cut a segment and send it? Three triggers:

1. It has **MSS** bytes ready.
2. The application asks for a **push**.
3. A **timer** fires or an ACK arrives (Nagle, below).

### Maximum Segment Size

MSS is the largest **data** payload, chosen to avoid IP fragmentation:

$$\text{MSS} = \text{MTU} - \text{IP header} - \text{TCP header}$$

For Ethernet: 1500 − 20 − 20 = **1460 B**. Each side announces its MSS in the SYN.

### The PSH flag

- Telnet-like applications call for data to be sent **now**.
- `PSH` tells the receiver to hand the data to the application without waiting for more.
- `PSH` does **not** create record boundaries.

---

## 8. Silly Window Syndrome (SWS)

The window degenerates into many tiny segments: 1 byte of data carrying 40 bytes of IP and TCP headers, which is about 2.4% efficiency (1/41).

**Causes:**

- **Sender side:** the application produces data a few bytes at a time.
- **Receiver side:** the application consumes a few bytes at a time, and the receiver advertises each tiny opening. Once a small segment exists it keeps circulating.

### Sender fix: Nagle's algorithm

```text
when the application has data to send:
    if available data >= MSS and window >= MSS:
        send a full segment
    else if there is unacknowledged data in flight:
        buffer the data until an ACK arrives
    else:
        send all the data now
```

- At most **one** small segment is unacknowledged at a time.
- It is **self-clocking**: fast networks return ACKs quickly and send promptly, slow networks batch more.
- Interactive applications can disable it with the `TCP_NODELAY` socket option.

### Receiver fix: Clark's solution

Do not advertise a small opening. Keep advertising **0** until the free space reaches at least

$$\min(\text{MSS},\ \text{MaxRcvBuffer}/2)$$

### Delayed ACK and its interaction with Nagle

A receiver may delay an ACK (up to 500 ms allowed, often about 40 to 200 ms) hoping to piggyback it, but should ACK at least every second full segment.

**Bad interaction (write, write, read):**

- The sender writes a small header, which is sent at once.
- It writes the small body. Nagle holds it because data is unacknowledged.
- The receiver cannot reply without the body and delays its ACK.
- Both wait until the delayed-ACK timer fires.

**Fix:** combine the writes into one, or set `TCP_NODELAY`.

| Technique | Where | Problem solved |
| --- | --- | --- |
| Nagle | Sender | Many tiny segments from a slow writer |
| Clark | Receiver | Tiny window advertisements |
| Delayed ACK | Receiver | Too many pure ACKs |

---

## 9. Common Mistakes

- **Mistake 1: EffectiveWindow = AdvertisedWindow.** Subtract the bytes already in flight.
- **Mistake 2: Using `LastByteRcvd` in the advertised window when gaps exist.** The Peterson formula uses `NextByteExpected - 1`.
- **Mistake 3: Mixing up Nagle and Clark.** Nagle is the sender, Clark is the receiver.
- **Mistake 4: Saying the receiver sends window probes.** The **sender** does.
- **Mistake 5: Using megabytes and megabits interchangeably** in wrap-around questions.

---

## 10. Exam Notes

### Checklist

- [ ] Sender: LastByteAcked ≤ LastByteSent ≤ LastByteWritten
- [ ] Receiver: LastByteRead < NextByteExpected ≤ LastByteRcvd + 1
- [ ] AdvertisedWindow and EffectiveWindow formulas
- [ ] Persist timer and 1-byte probe
- [ ] Wrap time formula, 34 s at 1 Gbps
- [ ] MSS = MTU − 40 (no options)
- [ ] SWS, Nagle, Clark, delayed ACK

### Likely Questions

1. **MaxRcvBuffer = 8000, LastByteRead = 2000, NextByteExpected = 5001. Advertised window?**
   8000 − (5000 − 2000) = **5000 B**.

2. **With AdvertisedWindow 5000, LastByteSent 9000 and LastByteAcked 7000, find EffectiveWindow.**
   5000 − 2000 = **3000 B**.

3. **Why does the sender probe a zero window?**
   A lost window update would otherwise deadlock the connection.

4. **Compute the wrap time at 2.5 Gbps.**
   $2^{32} \times 8 / (2.5 \times 10^9) \approx$ **13.7 s**.

5. **State Nagle's rule in one sentence.**
   Send a full segment whenever possible, otherwise send a small one only when nothing is unacknowledged.
