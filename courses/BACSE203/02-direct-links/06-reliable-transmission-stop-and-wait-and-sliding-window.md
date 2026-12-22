---
title: "Reliable Transmission: Stop-and-Wait and Sliding Window"
summary: "Covers ARQ fundamentals, Stop-and-Wait timelines and 1-bit sequence numbers, efficiency derivations, Sliding Window state invariants (SWS/RWS/LAR/LFS/LFR/LAF), Go-Back-N vs Selective Repeat with wrap-around ambiguity proofs, sequence diagrams, comparison table, and worked numericals."
---

# Reliable Transmission: Stop-and-Wait and Sliding Window

Error detection (CRC) catches corrupt frames and drops them — turning bit flips into **lost frames**. To deliver data reliably and in order without drowning a slow receiver, Layer-2 (and Layer-4 TCP) protocols use **Automatic Repeat reQuest (ARQ)** built around **ACKs**, **timeouts**, and **sequence numbers**.

---

## 1. ARQ Fundamentals and Three Sliding-Window Roles

- **ARQ building blocks:**
  - **Acknowledgment (ACK):** Control frame returned by the receiver confirming receipt (often **piggybacked** inside reverse-direction data frames to save bandwidth).
  - **Timeout timer:** Sender retransmits if no ACK arrives within the timeout period.
  - **Sequence number:** Distinguishes new frames from duplicates caused by lost ACKs or premature timeouts.

- **Three distinct roles bundled into Sliding Window (Peterson & Davie):**
  - **1. Reliable delivery:** Recovers lost/corrupt frames via ACKs and timeouts (essential on noisy wireless links; often skipped on reliable fiber/Ethernet).
  - **2. Ordered delivery:** Holds out-of-order arrivals until gaps fill (redundant if the link cannot reorder frames or TCP already reorders end-to-end).
  - **3. Flow control:** Throttles a fast sender so it does not overflow a slower receiver's buffer.

---

## 2. Stop-and-Wait ARQ

**Core rule:** Sender transmits **exactly 1 frame**, starts a timer, and **waits** for its ACK before sending the next frame.

### 2.1 Four Operational Scenarios

```mermaid
sequenceDiagram
    participant S as Sender
    participant R as Receiver

    Note over S,R: 1. Normal Transfer
    S->>R: Frame 0
    R-->>S: ACK 0 (expects 1)

    Note over S,R: 2. Lost Frame
    S-xR: Frame 1 [DROPPED]
    Note over S: Timeout expires -> resend
    S->>R: Frame 1
    R-->>S: ACK 1 (expects 0)

    Note over S,R: 3. Lost ACK (Duplicate!)
    S->>R: Frame 0
    R--xS: ACK 0 [DROPPED]
    Note over S: Timeout -> resend Frame 0
    S->>R: Frame 0 [DUPLICATE]
    Note over R: Seq=0 != expected 1 -> discard!
    R-->>S: ACK 0 (re-ack)

    Note over S,R: 4. Premature Timeout
    S->>R: Frame 1
    Note over S: Timer too short -> resends early
    R-->>S: ACK 1 (delayed)
    S->>R: Frame 1 [DUPLICATE]
    Note over R: Discard dup, re-send ACK 1
```

- **Why a 1-bit alternating sequence number (`0, 1, 0, 1` alternating) suffices:**
  - At most **1 unacknowledged frame** is in flight at any instant.
  - Receiver tracks `expected_seq` (`0` or `1`). Receiving the *opposite* number immediately flags a **duplicate** (caused by lost ACK or premature timeout), so the receiver **discards the duplicate payload** and **re-sends the ACK** to unblock the sender!

### 2.2 Stop-and-Wait Efficiency Derivation

Let $L$ = frame length (bits), $R$ = link rate (bps), $d_{\text{trans}} = L/R$, $d_{\text{prop}} = d/s$, and $a = d_{\text{prop}} / d_{\text{trans}}$ (ignore tiny ACK transmit time and processing):

- **Total cycle time per frame:** $T_{\text{cycle}} = d_{\text{trans}} + 2\,d_{\text{prop}} = d_{\text{trans}}(1 + 2a)$
- **Useful transmission time:** $d_{\text{trans}}$
- **Link utilization (efficiency):**

$$\eta_{\text{SW}} = \frac{d_{\text{trans}}}{d_{\text{trans}} + 2\,d_{\text{prop}}} = \frac{1}{1 + 2a}$$

*(If ACK transmit time $d_{\text{trans,ACK}}$ is non-negligible, add it to the denominator: $\eta = \frac{d_{\text{trans}}}{d_{\text{trans}} + \text{RTT} + d_{\text{trans,ACK}}}$.)*

- **Key weakness:** Whenever $a \gg 1$ (high speed or long distance), Stop-and-Wait leaves the link **almost entirely idle**!

---

## 3. Sliding Window Concepts and State Invariants

Instead of idling after 1 frame, **Sliding Window** allows up to **$W$ unacknowledged frames** to be in flight simultaneously — **pipelining** data to keep the BDP pipe full!

### 3.1 State Variables (Peterson & Davie Notation)

- **Sender state:**
  - `SWS` = Send Window Size (max unacknowledged frames allowed).
  - `LAR` = **Last Acknowledgment Received**.
  - `LFS` = **Last Frame Sent**.
  - **Sender invariant:**

$$\text{LFS} - \text{LAR} \le \text{SWS}$$

- **Receiver state:**
  - `RWS` = Receive Window Size (max out-of-order frames buffered).
  - `LFR` = **Last Frame Received** (highest contiguous in-order frame).
  - `LAF` = **Largest Acceptable Frame**.
  - **Receiver invariant:**

$$\text{LAF} - \text{LFR} \le \text{RWS}$$

- **Software implementation sketch (`sendSWP` / `deliverSWP`):**
  - Sender protects buffer `sendQ[SWS]` with a counting semaphore `sendWindowNotFull` (initialized to `SWS`), blocking when the window is full and calling `semSignal()` each time an ACK advances `LAR`.
  - Receiver tracks `NFE = LFR + 1` (Next Frame Expected), buffers out-of-order frames inside `recvQ[RWS]`, delivers contiguous runs upward, and emits cumulative ACKs for `NFE - 1`.

### 3.2 Optimal Window Size & Efficiency

Sending $W$ frames back-to-back per cycle gives:

$$\eta = \min\!\left(1,\; \frac{W}{1 + 2a}\right) \qquad \text{Optimal } W^* = \lceil 1 + 2a \rceil \approx \left\lceil \frac{\text{RTT} \cdot R}{L} \right\rceil + 1$$

*(Note: Setting $W = 1$ collapses Sliding Window back into exact Stop-and-Wait!)*

---

## 4. Go-Back-N (GBN) vs. Selective Repeat (SR)

Both are Sliding Window ARQ protocols; they differ in **receiver buffering**, **ACK style**, and **loss recovery**.

### 4.1 Go-Back-N (GBN)

- **Receive window:** **$RWS = 1$** (no out-of-order buffering!).
- **Receiver rule:** Accepts *only* `NFE`; **discards all out-of-order frames** even if error-free, and re-sends a **cumulative ACK** for the last contiguous frame (`LFR`).
- **Sender rule:** Single timer for the **oldest** unacknowledged frame (`base = LAR + 1`). On timeout, **retransmits ALL frames from `base` through `LFS`**!
- **Sequence-number sizing ($k$ bits $\to M = 2^k$ values):**

$$\text{GBN: } \quad N_s \le 2^k - 1 \quad (\text{since } N_r = 1 \implies N_s + 1 \le 2^k)$$

```mermaid
sequenceDiagram
    participant S as Sender (W = 4)
    participant R as Receiver (RWS = 1)

    S->>R: Frame 0
    S->>R: Frame 1
    S-xR: Frame 2 [LOST]
    S->>R: Frame 3 [out-of-order -> DISCARDED]
    R-->>S: ACK 0 (cumul)
    R-->>S: ACK 1 (cumul)
    R-->>S: Dup ACK 1
    Note over S: Timeout on Frame 2 -> GO BACK to 2!
    S->>R: Frame 2 [retransmit]
    S->>R: Frame 3 [retransmit!]
    R-->>S: ACK 2
    R-->>S: ACK 3
```

---

### 4.2 Selective Repeat (SR)

- **Receive window:** **$RWS = SWS$** (buffers out-of-order frames inside window).
- **Receiver rule:** Accepts any valid frame inside `(LFR, LAF]`, stores it in buffer, sends an **individual ACK** for that specific frame, and delivers a contiguous block upward once the gap closes.
- **Sender rule:** Maintains a **logical timer per frame**. On timeout for frame `i`, **retransmits ONLY frame `i`**!
- **Sequence-number sizing ($k$ bits $\to M = 2^k$ values):**

$$\text{SR: } \quad N_s = N_r \le 2^{k - 1} \iff SWS < \frac{\text{MaxSeqNum} + 1}{2} \quad (\text{i.e., } N_s + N_r \le 2^k)$$

```mermaid
sequenceDiagram
    participant S as Sender (W = 4)
    participant R as Receiver (RWS = 4)

    S->>R: Frame 0
    S->>R: Frame 1
    S-xR: Frame 2 [LOST]
    S->>R: Frame 3 [BUFFERED!]
    R-->>S: ACK 0
    R-->>S: ACK 1
    R-->>S: ACK 3 (individual)
    Note over S: Timeout on Frame 2 -> resend ONLY 2!
    S->>R: Frame 2 [retransmit]
    Note over R: Delivers Frame 2 AND buffered Frame 3!
    R-->>S: ACK 2
```

---

### 4.3 Wrap-Around Ambiguity Proof (Why $N_s + N_r \le 2^k$!)

- **Suppose $k = 3$ bits** $\implies 8$ sequence numbers (`0..7`), and test illegal **`SWS = RWS = 7`**:
  - Sender transmits frames **`0, 1, 2, 3, 4, 5, 6`**.
  - **All 7 arrive cleanly!** Receiver accepts them, delivers them, and slides its receive window forward to expect **`[7, 0, 1, 2, 3, 4, 5]`**.
  - **Disaster:** All 7 ACKs are **lost** in the network!
  - Sender times out and retransmits **old Frame `0`**.
  - Receiver checks: *"Is `0` inside my window `[7, 0, 1, 2, 3, 4, 5]`?"* — **YES!**
  - Receiver **silently accepts old Frame `0` as brand-new data!**

- **Same proof for general $N_s + N_r > 2^k$:**
  - The old window (length $N_s$) and the newly advanced receiver window (length $N_r$) overlap inside modulo-$2^k$ space whenever $N_s + N_r > 2^k$.
  - Requiring **$N_s + N_r \le 2^k$** guarantees zero overlap:
    - **GBN ($N_r = 1$):** $N_s \le 2^k - 1$ (e.g., for $k = 3$: max $W = 7$).
    - **SR ($N_s = N_r$):** $N_s = N_r \le 2^{k-1}$ (e.g., for $k = 3$: max $W = 4$!).

> [!NOTE]
> Look closely at strict `<` vs `<=` in textbooks: Peterson & Davie's classic formula writes `SWS < (MaxSeqNum + 1) / 2` (which for 8 values gives `SWS <= 3`, extra safe when frames can reorder arbitrarily in a network), while Kurose & Ross / Forouzan write `SWS <= 2^(k-1)` (`SWS <= 4` for 8 values) for non-reordering links with `RWS = SWS`! State your assumption clearly if asked in an exam.

---

## 5. Three-Way Comparison Table

| Feature | Stop-and-Wait | Go-Back-N (GBN) | Selective Repeat (SR) |
| --- | --- | --- | --- |
| **Send Window ($N_s$)** | $1$ | Up to $2^k - 1$ | Up to $2^{k - 1}$ |
| **Receive Window ($N_r$)** | $1$ | $1$ | Equal to $N_s$ ($\le 2^{k - 1}$) |
| **Min Sequence Bits ($k$)** | $1$ bit (`0, 1`) | $\lceil \log_2(N_s + 1) \rceil$ | $\lceil \log_2(2 N_s) \rceil$ |
| **ACK Type** | Individual (`ACK 0/1`) | **Cumulative** | **Individual** (or SACK) |
| **Out-of-Order Frames** | Not possible | **Discarded** | **Buffered & reordered** |
| **On 1 Lost Frame** | Resends 1 frame | Resends **entire trailing window** | Resends **only lost frame** |
| **Timers at Sender** | 1 | 1 (oldest unACKed) | $N_s$ (per frame) |
| **Efficiency (error-free)** | $\frac{1}{1+2a}$ | $\min\!\left(1, \frac{W}{1+2a}\right)$ | $\min\!\left(1, \frac{W}{1+2a}\right)$ |
| **Complexity / Buffer** | Lowest | Low | High (sorting + per-pkt timers) |
| **Best Use Case** | Simple, tiny-BDP links | Low-error links | High-loss, high-BDP links |

---

## 6. Fully Worked Numericals

### Numerical 1: Stop-and-Wait on a $1.5\text{ Mbps}$, $45\text{ ms}$ RTT Link

**Problem:** Frame size $= 1\text{ KiB} = 1{,}024\text{ B} = 8{,}192\text{ bits}$, $R = 1.5\text{ Mbps}$, $\text{RTT} = 45\text{ ms}$. Find BDP, Stop-and-Wait throughput, utilization, and optimal window $W^*$.

**Solution:**
- **BDP:** $1.5 \times 10^6 \times 0.045 = \mathbf{67{,}500\text{ bits}} = \mathbf{8.24\text{ KiB}}$ ($8.44\text{ KB}$).
- **Transmit time:** $d_{\text{trans}} = \frac{8{,}192}{1.5 \times 10^6} = \mathbf{5.461\text{ ms}}$.
- **Ratio $a$:** $a = \frac{\text{RTT}/2}{d_{\text{trans}}} = \frac{22.5}{5.461} = \mathbf{4.120}$.
- **Exact Stop-and-Wait efficiency & throughput:**
  $$\eta = \frac{5.461}{5.461 + 45} = \mathbf{10.82\%}, \qquad \text{TP} = \frac{8{,}192}{0.050461} = \mathbf{162.34\text{ kbps}}$$
- **Optimal window to fill pipe:** $W^* = \lceil 1 + 2(4.120) \rceil = \lceil 9.24 \rceil = \mathbf{10\text{ frames}}$.

> [!WARNING]
> **Course-Slide Approximation Note:** `Module-2.pdf` and Peterson & Davie approximate Stop-and-Wait throughput as $L / \text{RTT} = 8{,}192 / 0.045 = \mathbf{182.04\text{ kbps}}$ ($\mathbf{12.14\%}$), omitting $d_{\text{trans}}$ from the denominator. Always show the exact $d_{\text{trans}} + \text{RTT}$ formula and mention the approximation if a question echoes that textbook phrasing!

---

### Numerical 2: Using $\eta = \frac{1}{1+2a}$ Directly

**Problem:** A $1\text{ Mbps}$ link has $d_{\text{prop}} = 12\text{ ms}$ and frame size $L = 4{,}000\text{ bits}$ (negligible ACK time). Find Stop-and-Wait utilization and minimum window $W^*$ for $100\%$ utilization.

**Solution:**
- $d_{\text{trans}} = \frac{4{,}000}{10^6} = \mathbf{4\text{ ms}}$.
- $a = \frac{d_{\text{prop}}}{d_{\text{trans}}} = \frac{12}{4} = \mathbf{3}$.
- **Stop-and-Wait utilization:** $\eta = \frac{1}{1 + 2(3)} = \frac{1}{7} = \mathbf{14.29\%}$.
- **Optimal window:** $W^* = 1 + 2a = \mathbf{7\text{ frames}}$.

---

### Numerical 3: Minimum Sequence-Number Bits for GBN vs. SR

**Problem:** A $10\text{ Mbps}$ link has $\text{RTT} = 50\text{ ms}$ and frame size $L = 1{,}500\text{ B}$ ($12{,}000\text{ bits}$). Find the minimum sequence-number field size $k$ (bits) for **Go-Back-N** and **Selective Repeat** to achieve $100\%$ utilization.

**Solution:**
- $\text{BDP} = 10 \times 10^6 \times 0.050 = 500{,}000\text{ bits}$.
- $d_{\text{trans}} = \frac{12{,}000}{10 \times 10^6} = 1.2\text{ ms}$.
- Minimum window: $W^* = \lceil 500{,}000 / 12{,}000 \rceil + 1 = 42 + 1 = \mathbf{43\text{ frames}}$.
- **Go-Back-N** ($2^k \ge W^* + 1 = 44$): $2^5 = 32 < 44$, $2^6 = 64 \ge 44 \implies k = \mathbf{6\text{ bits}}$.
- **Selective Repeat** ($2^k \ge 2 W^* = 86$): $2^6 = 64 < 86$, $2^7 = 128 \ge 86 \implies k = \mathbf{7\text{ bits}}$.

---

### Numerical 4: Compact Go-Back-N Trace (Lab Exp 2 Style)

**Parameters:** 7 frames (`0..6`), `W = 4`, Frame `2` dropped once (no subsequent losses).

```text
SEND 0 | SEND 1 | SEND 2 [LOST] | SEND 3
ACK 0 (cumul) -> SEND 4
ACK 1 (cumul) -> SEND 5
TIMEOUT base=2 -> GO BACK TO 2!
SEND 2 | SEND 3 | SEND 4 | SEND 5   (Frames 3, 4, 5 resent unnecessarily!)
ACK 2 (cumul) -> SEND 6
ACK 3 (cumul) -> ACK 4 (cumul) -> ACK 5 (cumul) -> ACK 6 (cumul)
```

- **Total transmissions:** $7 + 4 = \mathbf{11}$ (vs. only **$8$** transmissions under Selective Repeat!).

---

## 7. Common Mistakes and Misconceptions

- **Mistake 1: Using $N_s = 2^k - 1$ for Selective Repeat.**
  - *Fix:* That formula is **only for Go-Back-N** (where $RWS = 1$). Selective Repeat requires **$N_s = N_r \le 2^{k-1}$**.

- **Mistake 2: Dropping frames without re-ACKing when a Stop-and-Wait duplicate arrives.**
  - *Fix:* If the receiver stays silent on a duplicate Frame `0`, the sender loops forever timing out! It must **discard the data AND re-send `ACK 0`**.

- **Mistake 3: Forgetting the factor of 2 in $1 + 2a$.**
  - *Fix:* $a = d_{\text{prop}} / d_{\text{trans}}$ uses **one-way** propagation delay, so a round trip is **$2a$**!

- **Mistake 4: Confusing `flow control` with `error control`.**
  - *Fix:* Flow control stops a fast sender from overflowing a slow receiver's buffer; error control recovers lost/corrupted frames via CRC + ARQ.

---

## 8. Exam Notes

### Memorisation Checklist

- [ ] Stop-and-Wait: 1-bit seq (`0, 1`), $\eta = \frac{1}{1+2a}$ where $a = d_{\text{prop}} / d_{\text{trans}}$
- [ ] Invariants: sender `LFS - LAR <= SWS`, receiver `LAF - LFR <= RWS`
- [ ] Window utilization: $\eta = \min(1, W / (1 + 2a))$; optimal $W^* = \lceil 1 + 2a \rceil$
- [ ] GBN: $RWS = 1$, cumulative ACK, resend whole trailing window, $N_s \le 2^k - 1$
- [ ] SR: $RWS = SWS$, individual ACK, buffer out-of-order, resend only lost frame, $N_s = N_r \le 2^{k-1}$
- [ ] Wrap-around rule: $N_s + N_r \le 2^k$ (so old and new windows never overlap modulo $2^k$)

### Likely Exam Questions & Short Answers

1. **Why is a 1-bit sequence number sufficient for Stop-and-Wait ARQ?**
   Because at most one unacknowledged frame is ever in transit, the receiver only needs to distinguish the *current* frame from a *retransmission* of the immediately preceding frame (`0` vs `1`).

2. **Compare Go-Back-N and Selective Repeat on a satellite link with occasional packet loss.**
   Selective Repeat is vastly superior: GBN discards valid out-of-order frames and resends the entire large window on one loss, wasting huge BDP bandwidth. SR buffers out-of-order frames and retransmits only the missing frame.

3. **Why does Selective Repeat with $k = 3$ sequence bits fail if $SWS = RWS = 7$?**
   If all 7 frames (`0..6`) arrive and all 7 ACKs are lost, the receiver's new window `[7, 0..5]` overlaps the sender's old frame `0`. A timeout retransmission of old frame `0` is mistakenly accepted as brand-new data.

4. **A link has $d_{\text{trans}} = 2\text{ ms}$ and $d_{\text{prop}} = 10\text{ ms}$. Find Stop-and-Wait efficiency and $W^*$.**
   $a = 10/2 = 5 \implies \eta = \frac{1}{1+10} = 9.09\%$; $W^* = 1 + 10 = \mathbf{11\text{ frames}}$.

5. **Name the three distinct roles of a sliding window protocol.**
   (1) Reliable delivery (ARQ), (2) in-order delivery, and (3) flow control (preventing receiver buffer overflow).
