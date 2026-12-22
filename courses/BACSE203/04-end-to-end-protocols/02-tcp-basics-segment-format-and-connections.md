---
title: "TCP Basics, Segment Format and Connections"
summary: "End-to-end issues, the byte stream service, every TCP header field, the three-way handshake, teardown, TIME_WAIT, the state diagram and SYN floods."
---

# TCP Basics, Segment Format and Connections

**TCP (Transmission Control Protocol)** builds a **reliable, ordered, full-duplex byte stream** between two processes on top of IP, which promises none of those things.

---

## 1. End-to-End Issues

The sliding window on a single link (Module 2) is not enough across an internet.

| Point-to-point link | Across the Internet (TCP) |
| --- | --- |
| Two fixed machines, always "connected" | Needs explicit **connection setup** so both sides create state |
| Nearly fixed RTT | RTT varies widely by path and time, so the timeout must **adapt** |
| Packets arrive in order | Packets can be **reordered** |
| No ancient packets | A delayed packet can **linger** and appear much later (bounded by the MSL) |
| Window sized once for the link | Peers have unknown, differing buffers and speeds, so **flow control** is needed |
| Link capacity is known | Path capacity is unknown and shared, so **congestion control** is needed |

Related problems TCP must handle:

- **Unpredictable delays:** too short a timer retransmits needlessly, too long a timer wastes time.
- **Duplicates:** created by retransmission or by the network.
- **Reordering:** packets take different routes or queues.
- **Sequence wrap-around:** the 32-bit sequence number is eventually reused.
- **Lingering packets:** a segment from an old connection must not be accepted by a new one.

> [!NOTE]
> This is the **end-to-end argument**: a function such as reliability can only be fully provided by the end points. Lower layers may help for performance, but they cannot replace the end-to-end check.

---

## 2. Byte Stream Semantics

- The application **writes** bytes and the peer application **reads** bytes.
- TCP cuts the stream into **segments** of its own choosing.
- **Write boundaries are not preserved.**
- Every byte has a **sequence number**. Acknowledgments count bytes, not segments.
- The stream is **full duplex**: each direction has its own sequence space and window.

```mermaid
flowchart LR
    A["Sending process"] -->|"write bytes"| SB["Send buffer"]
    SB -->|"segments"| NET["IP network"]
    NET -->|"segments"| RB["Receive buffer"]
    RB -->|"read bytes"| B["Receiving process"]
```

**Numbering example:** a 5000 B file whose first byte is numbered 10001, sent as five 1000 B segments.

| Segment | Sequence number | Byte range |
| --- | --- | --- |
| 1 | 10001 | 10001 to 11000 |
| 2 | 11001 | 11001 to 12000 |
| 3 | 12001 | 12001 to 13000 |
| 4 | 13001 | 13001 to 14000 |
| 5 | 14001 | 14001 to 15000 |

The ACK for segment 1 carries **11001**, the next byte expected.

---

## 3. TCP Segment Format (20 to 60 bytes of header)

```text
 0                   1                   2                   3
 0 1 2 3 4 5 6 7 8 9 0 1 2 3 4 5 6 7 8 9 0 1 2 3 4 5 6 7 8 9 0 1
+-------------------------------+-------------------------------+
|          Source Port          |       Destination Port        |
+-------------------------------+-------------------------------+
|                        Sequence Number                        |
+---------------------------------------------------------------+
|                     Acknowledgment Number                     |
+-------+-------+-+-+-+-+-+-+-+-+-------------------------------+
| HLen  | Rsvd  |C|E|U|A|P|R|S|F|       Advertised Window       |
|       |       |W|C|R|C|S|S|Y|I|                               |
|       |       |R|E|G|K|H|T|N|N|                               |
+-------+-------+-+-+-+-+-+-+-+-+-------------------------------+
|           Checksum            |        Urgent Pointer         |
+-------------------------------+-------------------------------+
|                   Options (0 to 40 bytes)                     |
+---------------------------------------------------------------+
|                             Data                              |
+---------------------------------------------------------------+
```

| Field | Width | Purpose |
| --- | --- | --- |
| **Source Port** | 16 bits | Sending process |
| **Destination Port** | 16 bits | Receiving process |
| **Sequence Number** | 32 bits | Number of the **first data byte** in this segment (the ISN when SYN is set) |
| **Acknowledgment Number** | 32 bits | **Next byte expected** from the peer, valid when ACK is set |
| **Header Length (Data Offset)** | 4 bits | Header size in 32-bit words: 5 to 15, that is 20 to 60 B |
| **Reserved** | 4 bits | Set to zero |
| **Flags** | 8 bits | CWR, ECE, URG, ACK, PSH, RST, SYN, FIN |
| **Advertised Window** | 16 bits | Bytes the sender of this segment can currently accept |
| **Checksum** | 16 bits | Pseudo-header (protocol 6), header and data. **Mandatory** |
| **Urgent Pointer** | 16 bits | With URG, marks where urgent data ends |
| **Options** | 0 to 40 B | MSS, window scale, SACK, timestamps, padded to 4 B |

> [!NOTE]
> Older texts show a 6-bit reserved field and 6 flags. RFC 3168 took two reserved bits for CWR and ECE, leaving 4 reserved bits (RFC 9293).

### The flags

| Flag | Meaning |
| --- | --- |
| **SYN** | Synchronise sequence numbers, opens a connection |
| **ACK** | The acknowledgment number is valid (set on every segment after the first SYN, except some RSTs) |
| **FIN** | The sender has no more data, closes its direction |
| **RST** | Abort the connection, or reject an invalid segment |
| **PSH** | Deliver buffered data to the application promptly |
| **URG** | Urgent data present, see the Urgent Pointer |
| **ECE** | ECN-Echo: the receiver saw a congestion mark |
| **CWR** | Congestion Window Reduced: sender's reply to ECE |

**SYN and FIN each consume one sequence number**, so they can be acknowledged. A pure ACK consumes none.

**Header length example:** HLen = 8 means 8 × 4 = 32 B of header, so 12 B of options. In a 1500 B IP packet with a 20 B IP header, data = 1500 − 20 − 32 = **1448 B**.

---

## 4. Connection Establishment: Three-Way Handshake

The two sides must agree on **starting sequence numbers** and exchange options.

```mermaid
sequenceDiagram
    participant C as Client (active open)
    participant S as Server (passive open)
    Note over S: LISTEN
    C->>S: SYN, Seq = x
    Note over C: SYN_SENT
    S->>C: SYN + ACK, Seq = y, Ack = x+1
    Note over S: SYN_RCVD
    C->>S: ACK, Seq = x+1, Ack = y+1
    Note over C,S: ESTABLISHED
```

- **Step 1:** client chooses initial sequence number `x`.
- **Step 2:** server chooses `y` and acknowledges `x+1`.
- **Step 3:** client acknowledges `y+1`. This segment may carry data.

### Why not start at sequence number 0?

- A delayed segment from an **earlier incarnation** of the same 4-tuple could be accepted as new data.
- An off-path attacker who can predict the ISN can **inject or spoof** segments.
- Therefore the ISN is chosen from a clock-driven value plus a keyed hash of the 4-tuple (RFC 6528).

### Why three messages and not two?

With only two messages the server could not confirm that the client received `y`. An old duplicate SYN would also create a half-open connection that the client never asked for.

**Numeric example:** `x = 1000`, `y = 5000`.

| Segment | Seq | Ack | Flags |
| --- | --- | --- | --- |
| Client to server | 1000 | not set | SYN |
| Server to client | 5000 | 1001 | SYN, ACK |
| Client to server | 1001 | 5001 | ACK |

If the client now sends 200 B, the segment has Seq 1001 and the server replies Ack **1201**.

---

## 5. Connection Termination: Four-Way Teardown

Each direction is closed **independently**, which allows a **half-close**.

```mermaid
sequenceDiagram
    participant A as Active closer
    participant B as Passive closer
    A->>B: FIN, Seq = u
    Note over A: FIN_WAIT_1
    B->>A: ACK, Ack = u+1
    Note over B: CLOSE_WAIT
    Note over A: FIN_WAIT_2
    B->>A: data may still flow
    B->>A: FIN, Seq = w
    Note over B: LAST_ACK
    A->>B: ACK, Ack = w+1
    Note over A: TIME_WAIT for 2 x MSL
    Note over B: CLOSED
```

If the passive side has nothing left to send, its ACK and FIN can be combined, giving three segments.

### TIME_WAIT and 2 × MSL

**MSL (Maximum Segment Lifetime)** is the longest a segment is assumed to survive in the network. RFC 793 suggests 2 minutes, and real systems often use 30 to 60 seconds.

The **active closer** waits 2 × MSL for two reasons:

- **The final ACK may be lost.** The peer then retransmits FIN, and the closer must still be there to ACK it. One MSL covers the ACK going out, one covers the FIN coming back.
- **Old duplicates must die out** before the same 4-tuple is reused.

> [!TIP]
> A busy server that closes first collects many TIME_WAIT sockets. This is expected behaviour, not a leak.

### Reset

**RST** ends a connection immediately, with no TIME_WAIT for the sender and possible loss of unread data. It is sent, for example, when a SYN arrives for a closed port.

---

## 6. Simultaneous Open and Close

**Simultaneous open:** both sides send SYN to each other at the same moment.

- Each goes `SYN_SENT` to `SYN_RCVD` on receiving the other SYN, sends SYN+ACK, then reaches `ESTABLISHED`.
- The result is **one** connection, not two.

**Simultaneous close:** both send FIN before seeing the other one.

- Each goes `FIN_WAIT_1` to `CLOSING` (on receiving FIN and ACKing it) and then to `TIME_WAIT` when its own FIN is ACKed.

---

## 7. State Transition Diagram (11 states)

Labels are written as "event / action".

```mermaid
stateDiagram-v2
    [*] --> CLOSED
    CLOSED --> LISTEN : passive open
    CLOSED --> SYN_SENT : active open / send SYN
    LISTEN --> SYN_RCVD : SYN / send SYN+ACK
    LISTEN --> SYN_SENT : send data / send SYN
    LISTEN --> CLOSED : close
    SYN_SENT --> SYN_RCVD : SYN / send SYN+ACK
    SYN_SENT --> ESTABLISHED : SYN+ACK / send ACK
    SYN_SENT --> CLOSED : close
    SYN_RCVD --> ESTABLISHED : ACK
    SYN_RCVD --> FIN_WAIT_1 : close / send FIN
    ESTABLISHED --> FIN_WAIT_1 : close / send FIN
    ESTABLISHED --> CLOSE_WAIT : FIN / send ACK
    FIN_WAIT_1 --> FIN_WAIT_2 : ACK
    FIN_WAIT_1 --> CLOSING : FIN / send ACK
    FIN_WAIT_1 --> TIME_WAIT : FIN+ACK / send ACK
    FIN_WAIT_2 --> TIME_WAIT : FIN / send ACK
    CLOSING --> TIME_WAIT : ACK
    CLOSE_WAIT --> LAST_ACK : close / send FIN
    LAST_ACK --> CLOSED : ACK
    TIME_WAIT --> CLOSED : 2 x MSL timeout
```

| State | Meaning |
| --- | --- |
| CLOSED | No connection |
| LISTEN | Server waiting for SYN |
| SYN_SENT | SYN sent, waiting for reply |
| SYN_RCVD | SYN received and SYN+ACK sent |
| ESTABLISHED | Data transfer |
| FIN_WAIT_1 | Own FIN sent, not yet ACKed |
| FIN_WAIT_2 | Own FIN ACKed, waiting for peer FIN |
| CLOSE_WAIT | Peer closed, application has not yet closed |
| CLOSING | Both sent FIN, waiting for ACK |
| LAST_ACK | Waiting for ACK of the passive side's FIN |
| TIME_WAIT | Waiting 2 × MSL |

---

## 8. SYN Flood (preview)

An attacker sends many SYNs, often with **spoofed source addresses**, and never completes the handshake.

- The server allocates state in `SYN_RCVD` for each one.
- The backlog queue fills and legitimate clients are refused.

**Defences:**

- **SYN cookies:** encode connection details into the server ISN and store nothing until the final ACK returns a valid cookie.
- Larger backlog, shorter SYN_RCVD timeout, rate limiting and firewalls.

SCTP solves this inside its protocol design with a signed cookie (see the SCTP topic).

---

## 9. Common Mistakes

- **Mistake 1: Ack = last byte received.** It is the **next byte expected**.
- **Mistake 2: Forgetting that SYN and FIN consume a sequence number.**
- **Mistake 3: Putting TIME_WAIT on the passive closer.** It belongs to the side that closed first (or both in a simultaneous close).
- **Mistake 4: Confusing flow control window with congestion window.** The header carries only the advertised (receive) window.
- **Mistake 5: Assuming one write equals one segment.**

---

## 10. Exam Notes

### Checklist

- [ ] Header 20 to 60 B, HLen counts 4-byte words
- [ ] Flags: CWR, ECE, URG, ACK, PSH, RST, SYN, FIN
- [ ] Handshake: SYN(x), SYN+ACK(y, x+1), ACK(y+1)
- [ ] Teardown: FIN, ACK, FIN, ACK and TIME_WAIT = 2 × MSL
- [ ] 11 states and the passive and active paths
- [ ] SYN flood fills the half-open queue, SYN cookies defend

### Likely Questions

1. **Why does TCP use a random initial sequence number?**
   To avoid accepting stale segments from an earlier connection and to make spoofing hard.

2. **Client ISN is 300 and it sends 500 B after the handshake. What Ack does the server return?**
   Data starts at 301 and ends at 800, so Ack = **801**.

3. **Why is TIME_WAIT needed?**
   To retransmit the final ACK if it was lost and to let old segments expire.

4. **Which states does a server pass through when the client closes first?**
   ESTABLISHED, CLOSE_WAIT, LAST_ACK, CLOSED.

5. **What does HLen = 15 mean?**
   60 B header, which is 40 B of options.
